"""Manba rasmlarini sayt uchun WebP'ga o'giradi: public/img/... va rasm o'lchamlari ro'yxati (src/rasm-meta.json).

Ishlatish: python tools/rasmlar.py
"""
import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'manba' / 'eski-rasmlar'
OUT = ROOT / 'public' / 'img'
meta = {}


def save(im, dest, width, q=80):
    dest.parent.mkdir(parents=True, exist_ok=True)
    im = im.copy()
    if im.width > width:
        im.thumbnail((width, width * 4), Image.LANCZOS)
    im.save(dest, 'WEBP', quality=q, method=6)
    return im.size


def load(fp):
    im = Image.open(fp)
    im = ImageOps.exif_transpose(im)
    if im.mode in ('P', 'LA', 'L'):
        im = im.convert('RGBA')
    return im


def transparent(im):
    if im.mode != 'RGBA':
        return False
    a = im.getchannel('A')
    lo, _ = a.getextrema()
    if lo > 10:
        return False
    # chetlari shaffofmi — demak buyum kesib olingan
    w, h = im.size
    edge = [a.getpixel((x, y)) for x in (0, w - 1) for y in range(0, h, max(1, h // 20))]
    return sum(1 for v in edge if v < 20) > len(edge) * 0.7


for fp in sorted((SRC / 'products').iterdir()):
    im = load(fp)
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGB')
    key = f'products/{fp.name}'
    stem = fp.stem
    s1 = save(im, OUT / 'p' / f'{stem}.webp', 640)
    save(im, OUT / 'p' / f'{stem}-s.webp', 320, 78)
    meta[key] = {'src': f'img/p/{stem}.webp', 'small': f'img/p/{stem}-s.webp', 'w': s1[0], 'h': s1[1], 'cut': transparent(im)}

for group, width in (('categories', 640), ('office', 1200), ('slider', 1600)):
    for fp in sorted((SRC / group).iterdir()):
        im = load(fp)
        if group != 'categories' and im.mode == 'RGBA':
            bg = Image.new('RGB', im.size, 'white')
            bg.paste(im, mask=im.getchannel('A'))
            im = bg
        stem = fp.stem if group != 'slider' else f'banner{len([k for k in meta if k.startswith("slider/")]) + 1}'
        s1 = save(im, OUT / group[:3] / f'{stem}.webp', width, 82)
        meta[f'{group}/{fp.name}'] = {'src': f'img/{group[:3]}/{stem}.webp', 'w': s1[0], 'h': s1[1]}

(ROOT / 'src').mkdir(exist_ok=True)
(ROOT / 'src' / 'rasm-meta.json').write_text(json.dumps(meta, ensure_ascii=False, indent=0), encoding='utf-8')
total = sum(f.stat().st_size for f in OUT.rglob('*.webp'))
print('rasm', len(meta), 'kesilgan', sum(1 for v in meta.values() if v.get('cut')), 'MB', round(total / 1e6, 1))
