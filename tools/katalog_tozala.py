"""Eski starmix.uz sahifalaridan (keshlangan HTML) toza katalog yasaydi -> manba/katalog.json.

Ishlatish: python tools/katalog_tozala.py <kesh-papka> <rasm-manifest.json>
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = Path(sys.argv[1])
MANIFEST = json.loads(Path(sys.argv[2]).read_text(encoding='utf-8'))
img_by_url = {u.replace('https://www.starmix.uz', ''): f'{g}/{fn}' for u, g, fn, size in MANIFEST if isinstance(size, int)}

# Eski saytdagi toifa nomlaridagi imlo xatolari (mazmun o'zgarmaydi)
FIX = {
    'Poishing': 'Polishing', 'Ultrasonc cleaners': 'Ultrasonic cleaners',
    'Vakkum nasos va kompressor': 'Vakuum nasos va kompressor',
    'Печи для плавление': 'Печи для плавки', 'Tarozlar': 'Tarozilar',
    'Payka': 'Lazer payka', 'Gips': 'Gips', 'Smillar': 'Similar',
}

# Toifa: slug, bosh sahifadagi tartib
CATS = {
    1: 'quyish', 2: 'mum', 4: 'press-valsovka', 5: 'polirovka', 6: 'gravirovka', 7: 'tozalash',
    8: 'qoplama', 9: 'lazer-payka', 10: 'dastgoh', 11: 'analizator', 12: '3d-printer',
    13: 'vakuum', 14: 'lazer-gravirovka', 15: 'affinaj', 16: 'pechlar', 17: 'tarozilar',
}


def clean(s):
    s = re.sub(r'(?s)<[^>]+>', ' ', s or '')
    s = html.unescape(s).replace('\xa0', ' ')
    return re.sub(r'\s+', ' ', s).strip(' /')


def lines(fragment):
    if not fragment:
        return []
    f = re.sub(r'(?i)<br\s*/?>|</li>|</p>|</tr>|</h\d>', '\n', fragment)
    out = []
    for ln in f.split('\n'):
        t = clean(ln)
        if t and t.lower() not in ('none', '-', '.'):
            out.append(t)
    return out


def tri(block, tag='span'):
    d = {}
    for lang in ('uz', 'ru', 'en'):
        m = re.search(rf'<{tag}[^>]*class="[^"]*\b{lang}\b[^"]*"[^>]*>(.*?)</{tag}>', block, re.S)
        v = clean(m.group(1)) if m else ''
        d[lang] = FIX.get(v, v) if v != 'None' else ''
    return d


def slugify(s):
    s = s.lower()
    tr = dict(zip('абвгдеёжзийклмнопрстуфхцчшщъыьэюя',
                  ['a','b','v','g','d','e','yo','zh','z','i','y','k','l','m','n','o','p','r','s','t','u','f','h','ts','ch','sh','sch','','y','','e','yu','ya']))
    s = ''.join(tr.get(c, c) for c in s)
    s = re.sub(r"[ʻʼ'‘’`]", '', s)
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:60] or 'mahsulot'


products = []
for fp in sorted(PAGES.glob('product_*.html'), key=lambda p: int(p.stem.split('_')[1])):
    pid = int(fp.stem.split('_')[1])
    s = fp.read_text(encoding='utf-8')
    main = s.split('<!-- Related Products -->')[0]
    m = re.search(r'class="title-product">(.*?)</div>', main, re.S)
    if not m:
        continue
    name = tri(m.group(1), 'h1')
    if not (name['ru'] or name['uz']):
        continue
    cat = sub = None
    bc = re.search(r'<ul class="breadcrumb">(.*?)</ul>', main, re.S)
    for href, inner in re.findall(r'<li><a href="([^"]*)">(.*?)</a></li>', bc.group(1) if bc else '', re.S):
        if href.startswith('/category/subcategory/'):
            sub = {'id': int(href.strip('/').split('/')[-1]), **tri(inner)}
        elif href.startswith('/category/'):
            cat = int(href.strip('/').split('/')[-1])
    left = main.split('class="content-product-right')[0]
    imgs = [img_by_url[u] for u in dict.fromkeys(re.findall(r'(/media/[^"\']+\.(?:png|jpe?g|webp|gif))', left, re.I)) if u in img_by_url]
    tabs = main.split('<!-- Product Tabs -->')[-1]
    cards = re.findall(r'<div class="card card-body">(.*?)</div>\s*</div>', tabs, re.S)
    video = ''
    vm = re.search(r'<a[^>]*href="([^"]*)"[^>]*>\s*<h4[^>]*>\s*Video', tabs, re.S)
    if vm and vm.group(1).strip().lower() not in ('', 'none'):
        video = vm.group(1).strip()

    def three(c):
        return {l: lines((re.search(rf'<div class="{l}">(.*?)</div>', c, re.S) or [None, ''])[1]) for l in ('uz', 'ru', 'en')}

    desc = three(cards[1]) if len(cards) > 2 else {}
    specs = three(cards[2]) if len(cards) > 2 else {}
    if not imgs or cat not in CATS:
        continue
    base = name['ru'] or name['uz']
    products.append({
        'id': pid, 'slug': f'{pid}-{slugify(name["uz"] or base)}', 'name': name, 'cat': cat,
        'sub': sub, 'images': imgs, 'video': video, 'desc': desc, 'specs': specs,
    })

# Toifalar
home = (PAGES / 'index.html').read_text(encoding='utf-8')
cats = []
for cid, slug in CATS.items():
    s = (PAGES / f'category_{cid}.html').read_text(encoding='utf-8')
    m = re.search(rf'<a[^>]*href="/category/{cid}/"[^>]*>\s*(<span class="uz">.*?)</a>', home, re.S)
    nm = tri(m.group(1)) if m else {}
    subs = [{'id': int(a), **tri(b)} for a, b in re.findall(r'href="/category/subcategory/(\d+)/">(.*?)</a>', s, re.S)]
    items = [p for p in products if p['cat'] == cid]
    cats.append({'id': cid, 'slug': slug, 'name': nm, 'subs': [x for x in subs if any(p['sub'] and p['sub']['id'] == x['id'] for p in items)],
                 'count': len(items), 'image': f'categories/cat{cid:02d}' })

out = ROOT / 'manba' / 'katalog.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps({'categories': cats, 'products': products}, ensure_ascii=False, indent=1), encoding='utf-8')
print('mahsulot', len(products), 'toifa', len(cats), 'tavsif(uz)', sum(bool(p['desc'].get('uz')) for p in products),
      'xususiyat(uz)', sum(bool(p['specs'].get('uz')) for p in products), 'video', sum(bool(p['video']) for p in products))
