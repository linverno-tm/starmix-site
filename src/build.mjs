// STARMIX statik sayt yig'uvchisi: node src/build.mjs  → dist/starmix-site/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, BRANCHES, HERO_IDS, VIDEOS, PHOTOS, T, CAT_NAMES, CAT_ORDER, CAT_FACE } from './malumot.mjs';
import { WORKSHOP, MODELS3D } from './ustaxona.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'dist', SITE.base.replaceAll('/', ''));
const B = SITE.base;
const VERSION = Date.now().toString(36);

const katalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'manba/katalog.json'), 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/rasm-meta.json'), 'utf8'));
const partners = loadPartners();

// ---------- yordamchilar ----------
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (o, lang) => (o && (o[lang] || o.ru || o.uz)) || '';
const pre = (lang) => (lang === 'uz' ? B : `${B}ru/`);
const url = (lang, p = '') => pre(lang) + p;
const abs = (u) => SITE.origin + u;
const img = (key) => meta[key];
const pimg = (p, i = 0) => meta[p.images[i]];
function write(rel, html) {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

// ---------- ma'lumotni tayyorlash ----------
const cats = CAT_ORDER.map((slug) => {
  const c = katalog.categories.find((x) => x.slug === slug);
  return { ...c, name: CAT_NAMES[slug] };
}).filter((c) => c.count > 0);
const catBySlug = Object.fromEntries(cats.map((c) => [c.slug, c]));
const catById = Object.fromEntries(cats.map((c) => [c.id, c]));

const BRAND_RX = {
  fischer: /fischer|goldscope|xdv/i, sunstone: /sunstone|orion/i, osborn: /osborn/i, vallorbe: /vallorbe/i,
  durston: /durston|durtson/i, certus: /certus/i, teknosil: /teknosil/i, otec: /\botec\b/i, stuccler: /stuccler/i,
  meisinger: /meisinger/i, 'euro-tecniche': /euro ?tecni/i, orotig: /orotig|evo[ -]?x|lynx/i, saeshin: /saeshin/i,
  superbmelt: /superb ?melt/i, guvenis: /g[uü]veni[sş]/i, bulunmaz: /bulunmaz/i, topcast: /top ?cast/i,
  flashforge: /flash ?forge|waxjet/i, 'so-tec': /so-?tec/i, cimo: /\bcimo\b/i, 'riace-wax': /riace/i, menzerna: /menzerna/i, skymen: /skymen/i,
};

// Tajriba yili: build paytida hisoblanadi, sahifada sayt.js joriy yil bo'yicha yangilaydi
const ruYears = (n) => (n % 10 === 1 && n % 100 !== 11 ? 'год' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'года' : 'лет');
const yearsText = (since, unit) => { const n = new Date().getFullYear() - since; return `${n} ${unit === 'yil' ? 'yil' : ruYears(n)}`; };
const plateVal = (v) => (typeof v === 'object' ? `<strong data-since="${v.since}" data-unit="${v.unit}">${yearsText(v.since, v.unit)}</strong>` : `<strong>${v}</strong>`);

// «den» — eski saytdagi sinov yozuvi
const JUNK = new Set([35]);
// Eski saytdagi chala/xato tarjima qilingan nomlar (uz, ru); slug ham yangilanadi
const NAME_FIX = {
  2: ["TopCast TVC10D quyish mashinasi"], 24: ['Heraeus ligaturasi'], 36: ['Grafit tigel'], 37: ['Keramik tigel'],
  39: ['Quyish pechi (spiralli)'], 41: ['Spiralli quyish pechi'], 69: ['Galvanika kukuni', 'Порошок для гальваники'],
  82: ['Anka va punzellar (CP-21A)'], 88: ['Zargarlik verstagi'], 99: ["Tekstolit bolg'a", 'Текстолитовый молоток'],
  108: ['Pinset'], 112: ['Sirkul'], 122: ['Stol qisqichi (tiski)'], 138: ["Yong'oq po'chog'i (galtovka uchun)", 'Орех (для галтовки)'],
  142: ["Po'lat sharchalar (galtovka uchun)", 'Шарики (для галтовки)'], 143: ['Galtovka simi', 'Проволока для галтовки'],
  164: ['Kompressor 5×8'], 179: ['Yoritgichli stol lupasi'], 263: ["Polirovka cho'tkasi", 'Щетка для полировки'],
  286: ['Kigiz (turlari)'], 311: ['3D lazer gravirovka dastgohi'], 387: ['Rangli metallar granulyatsiya qurilmasi'],
  388: ['Chiller (sovutgich)'], 424: ['Tosh yopishtirish yelimi', 'Клей для камней'],
};
const translit = (s) => s.toLowerCase().replace(/[ʻʼ'‘’`]/g, '').replace(/×/g, 'x').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const p of katalog.products) {
  const f = NAME_FIX[p.id];
  if (!f) continue;
  p.name = { ...p.name, uz: f[0], ...(f[1] ? { ru: f[1] } : {}) };
  p.slug = `${p.id}-${translit(f[0])}`;
}
const products = katalog.products.filter((p) => catById[p.cat] && !JUNK.has(p.id)).map((p) => {
  const hay = [p.name.uz, p.name.ru, p.name.en, ...(p.desc.ru || []), ...(p.specs.ru || []), ...(p.specs.uz || [])].join(' ');
  const brands = Object.entries(BRAND_RX).filter(([, rx]) => rx.test(hay)).map(([s]) => s);
  return { ...p, catSlug: catById[p.cat].slug, brands };
});
const byId = Object.fromEntries(products.map((p) => [p.id, p]));
for (const c of cats) { c.items = products.filter((p) => p.cat === c.id); c.count = c.items.length; }
for (const b of partners) b.count = products.filter((p) => p.brands.includes(b.slug)).length;

function loadPartners() {
  // Hamkorlar: manba/hamkorlar/hamkorlar.json (rasmiy logolar) + eski saytdagi logo zaxira sifatida
  const OLD = { durston: '4', 'euro-tecniche': 'euro_tecni_GfRVa2Q', gold: 'gpld_logo', oro: 'oro_logo_DlmsxJW', saeshin: 'saeshin_logo', cimo: 'cimo' };
  const NAMES = {
    fischer: 'Helmut Fischer', sunstone: 'Sunstone', osborn: 'Osborn', vallorbe: 'Vallorbe', durston: 'Durston', certus: 'Certus', teknosil: 'Teknosil',
    otec: 'OTEC', stuccler: 'Stuccler', meisinger: 'Meisinger', 'euro-tecniche': 'Euro Tecniche', orotig: 'OROTIG', gold: 'GOLD', oro: 'ORO',
    saeshin: 'Saeshin', superbmelt: 'SuperbMelt', guvenis: 'Güveniş', bulunmaz: 'Bulunmaz', topcast: 'TopCast', flashforge: 'FlashForge',
    'so-tec': 'SO-TEC', cimo: 'CIMO', 'riace-wax': 'Riace Wax', menzerna: 'Menzerna', skymen: 'Skymen',
  };
  const COUNTRY = {
    Germany: { uz: 'Germaniya', ru: 'Германия' }, USA: { uz: 'AQSh', ru: 'США' }, 'USA / Germany': { uz: 'AQSh / Germaniya', ru: 'США / Германия' },
    Switzerland: { uz: 'Shveytsariya', ru: 'Швейцария' }, 'United Kingdom': { uz: 'Buyuk Britaniya', ru: 'Великобритания' }, Turkey: { uz: 'Turkiya', ru: 'Турция' },
    China: { uz: 'Xitoy', ru: 'Китай' }, Italy: { uz: 'Italiya', ru: 'Италия' }, 'South Korea': { uz: 'Janubiy Koreya', ru: 'Южная Корея' },
  };
  const dir = path.join(ROOT, 'manba/hamkorlar');
  const cut = path.join(dir, 'kesilgan');
  const list = JSON.parse(fs.readFileSync(path.join(dir, 'hamkorlar.json'), 'utf8'));
  const outDir = path.join(ROOT, 'public/img/brand');
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  return list.map((f) => {
    const slug = f.slug;
    let src = null;
    if (f.logo_file) {
      const ext = path.extname(f.logo_file).toLowerCase();
      src = ext === '.svg' ? path.join(dir, f.logo_file) : path.join(cut, `${path.parse(f.logo_file).name}.png`);
    } else if (OLD[slug]) {
      src = path.join(cut, `eski-${OLD[slug]}.png`);
    }
    if (!src || !fs.existsSync(src)) return null;
    const file = `brand/${slug}${path.extname(src)}`;
    fs.copyFileSync(src, path.join(ROOT, 'public/img', file));
    const country = COUNTRY[f.country] || null;
    return { slug, name: NAMES[slug] || f.name, site: f.site || '', country, what: { uz: f.what_uz || '', ru: f.what_ru || '' }, file, hq: Boolean(f.logo_file) };
  }).filter(Boolean);
}

// ---------- komponentlar ----------
const ICON = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.2 1.8 11.7c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2zM17.1 5.8a1.1 1.1 0 1 0 0 2.3 1.1 1.1 0 0 0 0-2.3zM12 2.6c-2.6 0-2.9 0-3.9.1-3.5.2-5.3 1.9-5.4 5.4-.1 1-.1 1.3-.1 3.9s0 2.9.1 3.9c.2 3.5 1.9 5.3 5.4 5.4 1 .1 1.3.1 3.9.1s2.9 0 3.9-.1c3.5-.2 5.3-1.9 5.4-5.4.1-1 .1-1.3.1-3.9s0-2.9-.1-3.9c-.2-3.5-1.9-5.3-5.4-5.4-1-.1-1.3-.1-3.9-.1zm0 1.7c2.5 0 2.8 0 3.8.1 2.6.1 3.8 1.4 3.9 3.9.1 1 .1 1.3.1 3.8s0 2.8-.1 3.8c-.1 2.5-1.3 3.8-3.9 3.9-1 .1-1.3.1-3.8.1s-2.8 0-3.8-.1c-2.6-.1-3.8-1.4-3.9-3.9-.1-1-.1-1.3-.1-3.8s0-2.8.1-3.8C4.4 5.6 5.6 4.4 8.2 4.4c1-.1 1.3-.1 3.8-.1z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.4 21.9v-8h2.7l.4-3.1h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.6v3.1h2.7v8z"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 3a7.5 7.5 0 0 1 6 12l4.7 4.8-1.4 1.4-4.8-4.7A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/></svg>',
  cube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3zM5 9.7l6 3.4v6.6l-6-3.4V9.7zm8 10v-6.6l6-3.4v6.6l-6 3.4z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
};

// Logodagi tishli g'ildirak motivi — lupa gardishi
function gearRing(teeth = 30) {
  // logodagidek ochiq «C» g'ildirak: o'ng-yuqorida yulduzcha uchun bo'shliq
  const r0 = 196, r1 = 204, r2 = 226, cx = 250, gapFrom = -78, gapTo = 18; // gradus
  const P = (r, deg) => { const a = (deg * Math.PI) / 180; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cx + r * Math.sin(a)).toFixed(1)}`; };
  const step = 360 / teeth, parts = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step - 180;
    const norm = ((a + 540) % 360) - 180;
    if (norm > gapFrom - step * 0.4 && norm < gapTo) continue;
    const w = step * 0.27;
    parts.push(`M${P(r1, a - w)} L${P(r2, a - w * 0.72)} L${P(r2, a + w * 0.72)} L${P(r1, a + w)} Z`);
  }
  const arcStart = gapTo, arcEnd = gapFrom + 360;
  const ring = (r) => `M${P(r, arcStart)} A${r} ${r} 0 1 1 ${P(r, arcEnd)}`;
  return `<svg class="gear" viewBox="0 0 500 500" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="1" x2="0.4" y2="0"><stop offset="0" stop-color="#004372"/><stop offset="1" stop-color="#2a74bd"/></linearGradient></defs><path fill="url(#g1)" d="${parts.join('')}"/><path d="${ring(r0 + 4)}" fill="none" stroke="url(#g1)" stroke-width="18" stroke-linecap="round"/></svg>`;
}

const sparkSvg = '<svg class="spark" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0 22.4 17.6 40 20 22.4 22.4 20 40 17.6 22.4 0 20 17.6 17.6z"/></svg>';

function picture(m, alt, { cls = '', lazy = true, sizes = '(min-width: 1100px) 300px, (min-width: 700px) 30vw, 46vw', priority = false } = {}) {
  if (!m) return '';
  const srcset = m.small ? ` srcset="${B}${m.small} 320w, ${B}${m.src} ${m.w}w" sizes="${sizes}"` : '';
  return `<img${cls ? ` class="${cls}"` : ''} src="${B}${m.src}"${srcset} width="${m.w}" height="${m.h}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ''}${priority ? ' fetchpriority="high"' : ''} decoding="async">`;
}

function card(p, lang, opts = {}) {
  const name = pick(p.name, lang);
  return `<li class="card"${opts.sub ? ` data-sub="${p.sub?.id ?? ''}"` : ''}><a href="${url(lang, `mahsulot/${p.slug}/`)}">
<span class="card__img">${picture(pimg(p), '', { lazy: opts.lazy !== false })}</span>
<span class="card__name">${esc(name)}</span><span class="card__cat">${esc(pick(catById[p.cat].name, lang))}</span></a></li>`;
}

function header(lang, alt) {
  const t = T[lang];
  const nav = [['katalog/', t.nav.catalog], ['ustaxona/', WORKSHOP.t[lang].nav], ['#hamkorlar', t.nav.partners], ['biz-haqimizda/', t.nav.about], ['aloqa/', t.nav.contacts]];
  const href = (h) => (h.startsWith('#') ? url(lang, '') + h : url(lang, h));
  return `<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div class="top__in wrap">
<a class="brand" href="${url(lang)}"><img src="${B}img/logo.png" width="587" height="184" alt="STARMIX — ${t.home}"></a>
<nav class="nav" aria-label="${t.menu}"><ul>${nav.filter(([h]) => h !== '#hamkorlar').map(([h, l]) => `<li><a href="${href(h)}">${l}</a></li>`).join('')}</ul></nav>
<form class="hsearch" action="${url(lang, 'katalog/')}" role="search" data-suggest><label class="sr" for="hq">${t.search}</label><input id="hq" name="q" type="search" placeholder="${esc(t.searchPh)}" autocomplete="off" enterkeyhint="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="hq-list"><button type="submit" aria-label="${t.search}">${ICON.search}</button><ul class="sug" id="hq-list" role="listbox" aria-label="${t.search}" hidden></ul></form>
<a class="top__tel" href="tel:${SITE.phones[0].tel}">${ICON.phone}<span>${SITE.phones[0].label}</span></a>
<a class="lang" href="${alt}" hreflang="${t.other}" lang="${t.other}" aria-label="${t.otherLabel}">${t.otherShort}</a>
<button class="burger" type="button" popovertarget="mnav" aria-label="${t.menu}">${ICON.menu}</button>
</div></header>
<div id="mnav" class="mnav" popover>
<div class="mnav__head"><img src="${B}img/logo.png" width="587" height="184" alt="" class="mnav__logo"><button type="button" popovertarget="mnav" popovertargetaction="hide" aria-label="${t.close}">${ICON.close}</button></div>
<form action="${url(lang, 'katalog/')}" role="search" class="mnav__search" data-suggest><label class="sr" for="mq">${t.search}</label><input id="mq" name="q" type="search" placeholder="${esc(t.searchPh)}" autocomplete="off" enterkeyhint="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="mq-list"><button type="submit" aria-label="${t.search}">${ICON.search}</button><ul class="sug" id="mq-list" role="listbox" aria-label="${t.search}" hidden></ul></form>
<ul class="mnav__links">${nav.map(([h, l]) => `<li><a href="${href(h)}">${l}</a></li>`).join('')}</ul>
<div class="mnav__cats">${cats.map((c) => `<a href="${url(lang, `katalog/${c.slug}/`)}">${esc(c.name[lang])}</a>`).join('')}</div>
<p class="mnav__tel">${SITE.phones.map((p) => `<a href="tel:${p.tel}">${p.label}</a>`).join('')}</p>
</div>`;
}

function socialLinks(cls = 'soc') {
  return `<ul class="${cls}">
<li><a href="${SITE.social.telegram}" rel="noopener" aria-label="Telegram @starmixuz">${ICON.telegram}</a></li>
<li><a href="${SITE.social.instagram}" rel="noopener" aria-label="Instagram @starmixuz">${ICON.instagram}</a></li>
<li><a href="${SITE.social.youtube}" rel="noopener" aria-label="YouTube @starmixtools">${ICON.youtube}</a></li>
<li><a href="${SITE.social.facebook}" rel="noopener" aria-label="Facebook starmixtools">${ICON.facebook}</a></li></ul>`;
}

function footer(lang) {
  const t = T[lang];
  return `<footer class="foot"><div class="wrap foot__in">
<div class="foot__brand"><span class="foot__logo"><img src="${B}img/logo.png" width="587" height="184" alt="STARMIX" loading="lazy"></span><p>${t.footerAbout}</p>${socialLinks()}</div>
<div><h2>${t.nav.catalog}</h2><ul>${cats.slice(0, 8).map((c) => `<li><a href="${url(lang, `katalog/${c.slug}/`)}">${esc(c.name[lang])}</a></li>`).join('')}</ul></div>
<div><h2>&#8203;</h2><ul>${cats.slice(8).map((c) => `<li><a href="${url(lang, `katalog/${c.slug}/`)}">${esc(c.name[lang])}</a></li>`).join('')}</ul></div>
<div><h2>${t.nav.contacts}</h2><ul class="foot__contact">${SITE.phones.map((p) => `<li><a href="tel:${p.tel}">${p.label}</a></li>`).join('')}
<li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li>${esc(BRANCHES[0].addr[lang])}</li><li>${SITE.hours}</li></ul></div>
</div><div class="wrap foot__low"><span>© ${new Date().getFullYear()} STARMIX. ${t.rights}</span><a href="${url(lang, 'biz-haqimizda/')}">${t.nav.about}</a></div></footer>
<nav class="dock" aria-label="${t.call}">
<a href="tel:${SITE.phones[0].tel}" class="dock__main">${ICON.phone}<span>${t.callShort}</span></a>
<a href="${SITE.social.bot}" rel="noopener">${ICON.telegram}<span>Telegram</span></a>
<a href="${url(lang, 'katalog/')}">${ICON.grid}<span>${t.nav.catalog}</span></a></nav>`;
}

function layout({ lang, path: p, altPath, title, desc, body, jsonld = [], ogImage = 'img/og.jpg', bodyClass = '' }) {
  const t = T[lang];
  const self = url(lang, p);
  const other = url(t.other, altPath ?? p);
  const uzU = lang === 'uz' ? self : other, ruU = lang === 'ru' ? self : other;
  // style-src xeshi — model-viewer 4.0.0 ichki (shadow) uslubi; usiz haqiqiy videokartada 3D birinchi kadrda qotadi.
  // model-viewer yangilansa xesh ham yangilanadi (scratchpad: check3d STYLES).
  const csp = "default-src 'self'; img-src 'self' https://i.ytimg.com data: blob:; style-src 'self' 'sha256-yhlpZVZMy2vXExwTGihUWVSrOxyhMuvj+Ygg7pyBWek='; script-src 'self'; font-src 'self'; connect-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests";
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(self)}">
<link rel="alternate" hreflang="uz" href="${abs(uzU)}"><link rel="alternate" hreflang="ru" href="${abs(ruU)}"><link rel="alternate" hreflang="x-default" href="${abs(uzU)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="STARMIX"><meta property="og:locale" content="${t.locale}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${abs(self)}"><meta property="og:image" content="${abs(B + ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#004372">
<link rel="icon" href="${B}img/favicon.png" type="image/png"><link rel="apple-touch-icon" href="${B}img/apple-touch-icon.png">
<link rel="preload" href="${B}fonts/rubik-lat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${B}css/sayt.css?v=${VERSION}">
<script src="${B}js/sayt.js?v=${VERSION}" defer></script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${bodyClass}" data-base="${B}" data-lang="${lang}">
${header(lang, other)}
<main id="main">
${body}
</main>
${footer(lang)}
</body>
</html>`;
}

// ---------- sahifalar ----------
function orgLd(lang) {
  return {
    '@context': 'https://schema.org', '@type': 'Store', name: 'STARMIX', url: abs(url(lang)), logo: abs(`${B}img/logo.png`), image: abs(`${B}img/og.jpg`),
    email: SITE.email, telephone: SITE.phones[0].tel, priceRange: '$$',
    sameAs: [SITE.social.telegram, SITE.social.instagram, SITE.social.youtube, SITE.social.facebook],
    openingHours: 'Mo-Su 08:00-18:00',
    address: { '@type': 'PostalAddress', streetAddress: BRANCHES[0].addr[lang], addressLocality: lang === 'uz' ? 'Toshkent' : 'Ташкент', addressCountry: 'UZ' },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    department: BRANCHES.map((b) => ({ '@type': 'Store', name: `STARMIX — ${b.name[lang]}`, telephone: SITE.phones[b.phone].tel,
      address: { '@type': 'PostalAddress', streetAddress: b.addr[lang], addressLocality: lang === 'uz' ? 'Toshkent' : 'Ташкент', addressCountry: 'UZ' },
      geo: { '@type': 'GeoCoordinates', latitude: b.lat, longitude: b.lng } })),
  };
}

function crumbs(lang, items) {
  const t = T[lang];
  const all = [[t.home, url(lang)], ...items];
  return {
    html: `<nav class="crumbs" aria-label="breadcrumb"><ol>${all.map(([l, u], i) => (i === all.length - 1 ? `<li aria-current="page">${esc(l)}</li>` : `<li><a href="${u}">${esc(l)}</a></li>`)).join('')}</ol></nav>`,
    ld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([l, u], i) => ({ '@type': 'ListItem', position: i + 1, name: l, item: abs(u) })) },
  };
}

function branchCards(lang) {
  const t = T[lang];
  return `<ul class="shops">${BRANCHES.map((b, i) => `<li class="shop">
<span class="shop__n" aria-hidden="true">${ICON.pin}</span>
<h3>${esc(b.name[lang])}</h3><p class="shop__addr">${esc(b.addr[lang])}</p><p class="shop__note">${esc(b.note[lang])}</p>
<p class="shop__tel"><a href="tel:${SITE.phones[b.phone].tel}">${ICON.phone}${SITE.phones[b.phone].label}</a></p>
<p class="shop__maps"><a href="${b.yandex}" rel="noopener">${t.mapYandex}</a><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${b.lat},${b.lng}" rel="noopener">${t.mapGoogle}</a><a href="https://2gis.uz/tashkent/geo/${b.lng},${b.lat}" rel="noopener">${t.map2gis}</a></p>
</li>`).join('')}</ul>`;
}

function partnersBlock(lang, { full = false } = {}) {
  const t = T[lang];
  return `<ul class="brands${full ? ' brands--full' : ''}">${partners.map((b) => {
    const logo = `<img src="${B}img/${b.file}" alt="" loading="lazy" decoding="async">`;
    const inner = `<span class="brand-tile__logo">${logo}</span><span class="brand-tile__name">${esc(b.name)}${b.country ? `<small>${esc(b.country[lang])}</small>` : ''}</span>${full && b.what[lang] ? `<span class="brand-tile__what">${esc(b.what[lang])}</span>` : ''}${b.count ? `<span class="brand-tile__count">${t.items(b.count)}</span>` : ''}`;
    return `<li class="brand-tile">${b.count ? `<a href="${url(lang, `katalog/?brand=${b.slug}`)}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
  }).join('')}</ul>`;
}

function home(lang) {
  const t = T[lang];
  const hero = HERO_IDS.map((id) => byId[id]).filter(Boolean);
  const first = hero[0];
  const lens = `<div class="lens" data-lens>
${gearRing()}
<div class="lens__glass"><a class="lens__link" href="${url(lang, `mahsulot/${first.slug}/`)}">${picture(pimg(first), pick(first.name, lang), { lazy: false, priority: true, cls: 'lens__img', sizes: '(min-width: 900px) 420px, 72vw' })}</a></div>
${sparkSvg}
<p class="lens__cap" aria-live="polite"><a href="${url(lang, `mahsulot/${first.slug}/`)}">${esc(pick(first.name, lang))}</a><span>${esc(pick(catById[first.cat].name, lang))}</span></p>
</div>
<div class="picker" role="group" aria-label="${t.lensHint}">${hero.map((p, i) => `<button type="button" class="picker__b" aria-pressed="${i === 0}" data-i="${i}" data-href="${url(lang, `mahsulot/${p.slug}/`)}" data-src="${B}${pimg(p).src}" data-name="${esc(pick(p.name, lang))}" data-cat="${esc(pick(catById[p.cat].name, lang))}" aria-label="${esc(pick(p.name, lang))}">${`<img src="${B}${pimg(p).small}" width="${pimg(p).w}" height="${pimg(p).h}" alt="" decoding="async">`}</button>`).join('')}</div>`;

  const catTiles = cats.map((c, i) => {
    const face = CAT_FACE[c.slug] ? byId[CAT_FACE[c.slug]] : c.items[0];
    const strip = c.items.filter((p) => p !== face).slice(0, 3);
    return `<li class="cat cat--${i < 4 ? 'big' : 'std'}"><a href="${url(lang, `katalog/${c.slug}/`)}">
<span class="cat__img">${picture(pimg(face), '', { sizes: '(min-width: 1100px) 360px, 50vw' })}</span>
<span class="cat__txt"><span class="cat__name">${esc(c.name[lang])}</span><span class="cat__count">${t.items(c.count)}</span></span>
${i < 4 ? `<span class="cat__strip" aria-hidden="true">${strip.map((p) => picture({ ...pimg(p), src: pimg(p).small }, '', { sizes: '72px' })).join('')}</span>` : ''}
</a></li>`;
  }).join('');

  const body = `
<section class="hero"><div class="wrap hero__in">
<div class="hero__txt">
<h1>${t.heroTitle}</h1>
<p class="lead">${t.heroLead}</p>
<p class="cta"><a class="btn btn--primary" href="tel:${SITE.phones[0].tel}">${ICON.phone}${t.call}</a><a class="btn btn--line" href="${url(lang, 'katalog/')}">${t.toCatalog}</a></p>
<p class="hero__hours">${ICON.pin}${esc(BRANCHES[0].addr[lang])} · ${SITE.hours}</p>
</div>
<div class="hero__vis">${lens}</div>
</div></section>

<section class="sec cats-sec" aria-labelledby="h-cats"><div class="wrap">
<div class="sec__head"><h2 id="h-cats">${t.catsTitle}</h2><p>${t.catsLead}</p></div>
<ul class="cats">${catTiles}</ul>
</div></section>

${wsTeaser(lang)}

<section class="sec passport-sec" aria-labelledby="h-pass"><div class="wrap passport-wrap">
<div class="sec__head sec__head--light"><h2 id="h-pass">${t.passportTitle}</h2><p>${t.passportLead}</p></div>
<dl class="plate">${t.passport.map(([k, v, d]) => `<div class="plate__row"><dt>${k}</dt><dd>${plateVal(v)}<span>${d}</span></dd></div>`).join('')}</dl>
</div></section>

${m3dBlock(lang)}

<section class="sec" id="hamkorlar" aria-labelledby="h-brands"><div class="wrap">
<div class="sec__head"><h2 id="h-brands">${t.partnersTitle}</h2><p>${t.partnersLead}</p></div>
${partnersBlock(lang)}
</div></section>

<section class="sec life-sec" aria-labelledby="h-life"><div class="wrap">
<div class="sec__head"><h2 id="h-life">${t.lifeTitle}</h2><p>${t.lifeLead}</p></div>
<ul class="mosaic">${PHOTOS.map((ph, i) => `<li class="mosaic__i mosaic__i--${i}"><figure>${picture(img(ph.f), ph.a[lang], { sizes: '(min-width: 900px) 33vw, 100vw' })}<figcaption>${esc(ph.a[lang])}</figcaption></figure></li>`).join('')}</ul>
<h3 class="sub-h">${t.videosTitle}</h3>
<ul class="videos">${VIDEOS.map((v) => `<li><a href="https://www.youtube.com/watch?v=${v.id}" rel="noopener"><span class="videos__th"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" width="480" height="360" alt="" loading="lazy" decoding="async"><span class="videos__play">${ICON.play}</span></span><span class="videos__t">${esc(v.t[lang])}</span></a></li>`).join('')}</ul>
</div></section>

<section class="sec social-sec" aria-labelledby="h-soc"><div class="wrap social">
<div><h2 id="h-soc">${t.socialTitle}</h2><p>${t.socialLead}</p></div>
<ul class="social__list">
<li><a href="${SITE.social.instagram}" rel="noopener">${ICON.instagram}<span><b>@starmixuz</b><small>Instagram · ${SITE.socialStats.instagram} ${t.followers}</small></span></a></li>
<li><a href="${SITE.social.telegram}" rel="noopener">${ICON.telegram}<span><b>@starmixuz</b><small>${t.telegramChannel} · ${SITE.socialStats.telegram} ${t.followers}</small></span></a></li>
<li><a href="${SITE.social.youtube}" rel="noopener">${ICON.youtube}<span><b>@starmixtools</b><small>YouTube · ${SITE.socialStats.youtube} ${t.followers}</small></span></a></li>
<li><a href="${SITE.social.facebook}" rel="noopener">${ICON.facebook}<span><b>starmixtools</b><small>Facebook</small></span></a></li>
</ul></div></section>

<section class="sec" id="aloqa" aria-labelledby="h-shops"><div class="wrap">
<div class="sec__head"><h2 id="h-shops">${t.contactsTitle}</h2><p>${t.contactsLead}</p></div>
${branchCards(lang)}
</div></section>`;
  return layout({ lang, path: '', title: t.metaTitle, desc: t.metaDesc, body, jsonld: [orgLd(lang)], bodyClass: 'is-home' });
}

function catalogPage(lang) {
  const t = T[lang];
  const c = crumbs(lang, [[t.catalogTitle, url(lang, 'katalog/')]]);
  const body = `<div class="wrap page">${c.html}
<div class="page__head"><h1>${t.catalogTitle}</h1><p>${t.catalogLead.replace('448', String(products.length))}</p></div>
<div class="finder" data-finder data-index="${B}data/katalog-${lang}.json" data-brands="${esc(JSON.stringify(Object.fromEntries(partners.map((x) => [x.slug, x.name]))))}">
<form class="finder__bar" role="search" action="${url(lang, 'katalog/')}"><label class="sr" for="fq">${t.search}</label><span class="finder__ic">${ICON.search}</span><input id="fq" name="q" type="search" placeholder="${esc(t.searchPh)}" autocomplete="off" enterkeyhint="search"></form>
<div class="chips" role="group" aria-label="${t.nav.catalog}"><button type="button" class="chip" data-cat="" aria-pressed="true">${t.all}</button>${cats.map((x) => `<button type="button" class="chip" data-cat="${x.slug}" aria-pressed="false">${esc(x.name[lang])}</button>`).join('')}</div>
<p class="finder__status" role="status"><span data-status></span> <button type="button" class="finder__clear" data-clear hidden>${t.reset}</button></p>
<ul class="grid" data-results>${products.slice(0, 24).map((p) => card(p, lang)).join('')}</ul>
<p class="finder__more"><button type="button" class="btn btn--line" data-more hidden>${t.more}</button></p>
<template data-tpl-empty><p class="empty">${t.nothing}</p></template>
</div>
<noscript><ul class="grid">${cats.map((x) => `<li><a href="${url(lang, `katalog/${x.slug}/`)}">${esc(x.name[lang])}</a></li>`).join('')}</ul></noscript>
</div>`;
  return layout({ lang, path: 'katalog/', title: `${t.catalogTitle} — STARMIX`, desc: t.catalogLead, body, jsonld: [c.ld] });
}

function categoryPage(lang, cat) {
  const t = T[lang];
  const name = cat.name[lang];
  const c = crumbs(lang, [[t.catalogTitle, url(lang, 'katalog/')], [name, url(lang, `katalog/${cat.slug}/`)]]);
  const subs = cat.subs.filter((s) => s[lang] || s.ru);
  const body = `<div class="wrap page">${c.html}
<div class="page__head"><h1>${esc(name)}</h1><p>${t.items(cat.count)}</p></div>
${subs.length > 1 ? `<div class="chips" role="group" aria-label="${t.sub}" data-subchips><button type="button" class="chip" data-sub="" aria-pressed="true">${t.all}</button>${subs.map((s) => `<button type="button" class="chip" data-sub="${s.id}" aria-pressed="false">${esc(pick(s, lang))}</button>`).join('')}</div>` : ''}
<ul class="grid" data-subgrid>${cat.items.map((p, i) => card(p, lang, { sub: true, lazy: i > 7 })).join('')}</ul>
<nav class="othercats" aria-label="${t.nav.catalog}"><ul>${cats.filter((x) => x !== cat).map((x) => `<li><a href="${url(lang, `katalog/${x.slug}/`)}">${esc(x.name[lang])} <span>${x.count}</span></a></li>`).join('')}</ul></nav>
</div>`;
  return layout({ lang, path: `katalog/${cat.slug}/`, title: `${name} — STARMIX`, desc: `${name}: ${cat.items.slice(0, 6).map((p) => pick(p.name, lang)).join(', ')}. ${t.metaDesc}`.slice(0, 158), body, jsonld: [c.ld] });
}

function specList(rows, lang, srcLang) {
  const items = rows.map((r) => {
    const m = r.match(/^([^:]{2,48}):\s*(.+)$/);
    return m ? `<div><dt>${esc(m[1])}</dt><dd>${esc(m[2])}</dd></div>` : `<div class="wide"><dd>${esc(r)}</dd></div>`;
  });
  return `<dl class="specs"${srcLang !== lang ? ` lang="${srcLang}"` : ''}>${items.join('')}</dl>`;
}

function productPage(lang, p) {
  const t = T[lang];
  const name = pick(p.name, lang);
  const cat = catById[p.cat];
  const c = crumbs(lang, [[t.catalogTitle, url(lang, 'katalog/')], [cat.name[lang], url(lang, `katalog/${cat.slug}/`)], [name, url(lang, `mahsulot/${p.slug}/`)]]);
  const descLang = p.desc[lang]?.length ? lang : (p.desc.ru?.length ? 'ru' : (p.desc.uz?.length ? 'uz' : null));
  const specLang = p.specs[lang]?.length ? lang : (p.specs.ru?.length ? 'ru' : (p.specs.uz?.length ? 'uz' : null));
  const desc = descLang ? p.desc[descLang] : [];
  const specs = specLang ? p.specs[specLang] : [];
  const related = [...products.filter((x) => x !== p && x.sub && p.sub && x.sub.id === p.sub.id), ...cat.items.filter((x) => x !== p && !(x.sub && p.sub && x.sub.id === p.sub.id))].slice(0, 8);
  const imgs = p.images.map((k) => meta[k]).filter(Boolean);
  const gallery = `<div class="gal" data-gallery>
<button type="button" class="gal__main" data-zoom aria-label="${esc(name)} — ${t.photo(1, imgs.length)}">${picture(imgs[0], name, { lazy: false, priority: true, sizes: '(min-width: 900px) 560px, 92vw' })}</button>
${imgs.length > 1 ? `<div class="gal__thumbs">${imgs.map((m, i) => `<button type="button" aria-pressed="${i === 0}" data-src="${B}${m.src}" aria-label="${t.photo(i + 1, imgs.length)}">${picture({ ...m, src: m.small || m.src }, '', { sizes: '80px' })}</button>`).join('')}</div>` : ''}
<dialog class="zoom" data-zoomdlg closedby="any" aria-label="${esc(name)}"><form method="dialog"><button class="zoom__x" aria-label="${t.close}">${ICON.close}</button></form><img src="${B}${imgs[0].src}" alt="${esc(name)}" width="${imgs[0].w}" height="${imgs[0].h}"></dialog>
</div>`;
  const firstLine = desc[0] || specs.slice(0, 3).join('; ');
  const ld = {
    '@context': 'https://schema.org', '@type': 'Product', name, image: imgs.map((m) => abs(B + m.src)), category: cat.name[lang],
    description: (desc.join(' ') || specs.join('; ')).slice(0, 500) || name, sku: `SM-${p.id}`,
    ...(p.brands[0] ? { brand: { '@type': 'Brand', name: partners.find((b) => b.slug === p.brands[0])?.name } } : {}),
  };
  const body = `<div class="wrap page">${c.html}
<article class="prod">
${gallery}
<div class="prod__info">
<p class="prod__cat"><a href="${url(lang, `katalog/${cat.slug}/`)}">${esc(cat.name[lang])}</a>${p.sub && pick(p.sub, lang) ? ` / ${esc(pick(p.sub, lang))}` : ''}</p>
<h1>${esc(name)}</h1>
${p.name.ru && p.name.ru !== name && lang === 'uz' ? `<p class="prod__alt" lang="ru">${esc(p.name.ru)}</p>` : ''}
<p class="prod__stock"><span class="dot" aria-hidden="true"></span>${t.inStock}</p>
<div class="ask"><p class="ask__t">${t.priceAsk}</p><p class="ask__n">${t.priceNote}</p>
<p class="cta"><a class="btn btn--primary" href="tel:${SITE.phones[0].tel}">${ICON.phone}${t.call}</a><a class="btn btn--line" href="${SITE.social.bot}" rel="noopener" data-order="${esc(t.orderMsg(name))}">${ICON.telegram}${t.write}</a></p>
<p class="ask__tel">${SITE.phones.map((x) => `<a href="tel:${x.tel}">${x.label}</a>`).join('')}</p></div>
${desc.length ? `<section class="prod__sec"><h2>${t.desc}</h2><div class="prose"${descLang !== lang ? ` lang="${descLang}"` : ''}>${desc.map((d) => `<p>${esc(d)}</p>`).join('')}</div></section>` : ''}
${specs.length ? `<section class="prod__sec"><h2>${t.specs}</h2>${specList(specs, lang, specLang)}</section>` : ''}
</div>
</article>
${related.length ? `<section class="sec sec--tight"><h2 class="sub-h">${t.related}</h2><ul class="grid grid--row">${related.map((x) => card(x, lang)).join('')}</ul></section>` : ''}
</div>`;
  const descMeta = `${name} — ${firstLine}`.replace(/\s+/g, ' ').slice(0, 155);
  return layout({ lang, path: `mahsulot/${p.slug}/`, title: `${name} — STARMIX`, desc: descMeta, body, jsonld: [ld, c.ld], ogImage: imgs[0].src });
}

function aboutPage(lang) {
  const t = T[lang];
  const c = crumbs(lang, [[t.aboutTitle, url(lang, 'biz-haqimizda/')]]);
  const office = Object.keys(meta).filter((k) => k.startsWith('office/'));
  const body = `<div class="wrap page">${c.html}
<div class="about">
<div class="page__head"><h1>${t.aboutTitle}</h1>${t.aboutText.map((x, i) => `<p${i === 0 ? ' class="lead"' : ''}>${x}</p>`).join('')}</div>
<dl class="plate plate--light">${t.passport.map(([k, v, d]) => `<div class="plate__row"><dt>${k}</dt><dd>${plateVal(v)}<span>${d}</span></dd></div>`).join('')}</dl>
</div>
<h2 class="sub-h">${t.lifeTitle}</h2>
<ul class="album">${office.map((k) => `<li>${picture(meta[k], 'STARMIX', { sizes: '(min-width: 900px) 33vw, 50vw' })}</li>`).join('')}</ul>
<h2 class="sub-h" id="hamkorlar">${t.partnersTitle}</h2>
${partnersBlock(lang, { full: true })}
</div>`;
  return layout({ lang, path: 'biz-haqimizda/', title: `${t.aboutTitle} — STARMIX`, desc: t.aboutText[0].slice(0, 158), body, jsonld: [orgLd(lang), c.ld] });
}

function contactsPage(lang) {
  const t = T[lang];
  const c = crumbs(lang, [[t.nav.contacts, url(lang, 'aloqa/')]]);
  const body = `<div class="wrap page">${c.html}
<div class="page__head"><h1>${t.contactsTitle}</h1><p>${t.contactsLead}</p></div>
${branchCards(lang)}
<div class="reach">
<a class="reach__i" href="tel:${SITE.phones[0].tel}">${ICON.phone}<span><b>${SITE.phones[0].label}</b><small>${t.call}</small></span></a>
<a class="reach__i" href="tel:${SITE.phones[1].tel}">${ICON.phone}<span><b>${SITE.phones[1].label}</b><small>${t.call}</small></span></a>
<a class="reach__i" href="${SITE.social.bot}" rel="noopener">${ICON.telegram}<span><b>@starmixtools_bot</b><small>${t.write}</small></span></a>
<a class="reach__i" href="mailto:${SITE.email}">@<span><b>${SITE.email}</b><small>E-mail</small></span></a>
</div>
<h2 class="sub-h">${t.socialTitle}</h2>${socialLinks('soc soc--big')}
</div>`;
  return layout({ lang, path: 'aloqa/', title: `${t.nav.contacts} — STARMIX`, desc: `${t.contactsTitle}: ${BRANCHES.map((b) => b.addr[lang]).join('; ')}. ${SITE.phones[0].label}`.slice(0, 158), body, jsonld: [orgLd(lang), c.ld] });
}

function notFound() {
  const t = T.uz, r = T.ru;
  const body = `<div class="wrap page nf"><h1>404</h1><p><b>${t.notFound}.</b> ${t.notFoundText}</p><p lang="ru"><b>${r.notFound}.</b> ${r.notFoundText}</p>
<form class="finder__bar" action="${url('uz', 'katalog/')}" role="search"><label class="sr" for="nq">${t.search}</label><span class="finder__ic">${ICON.search}</span><input id="nq" name="q" type="search" placeholder="${esc(t.searchPh)}"></form>
<p class="cta"><a class="btn btn--primary" href="${url('uz')}">${t.home}</a><a class="btn btn--line" href="${url('uz', 'katalog/')}">${t.catalogTitle}</a></p></div>`;
  return layout({ lang: 'uz', path: '404.html', title: '404 — STARMIX', desc: t.notFoundText, body });
}

// ---------- Ustaxona yig'uvchi ----------
const wsTypesOf = (r) => r.types.split(' ');
const wsDefault = (r, type) => (r.def && r.def[type]) || r.opts[0];
const wsCount = (type) => WORKSHOP.stages.flatMap((s) => s.roles).filter((r) => wsTypesOf(r).includes(type)).length;
function wsTypeCards(lang, { asLinks = false } = {}) {
  const w = WORKSHOP.t[lang];
  return WORKSHOP.types.map((ty, i) => {
    const face = byId[ty.face];
    const inner = `<span class="wtype__img">${picture(pimg(face), '', { sizes: '180px' })}</span><span class="wtype__name">${esc(ty.name[lang])}</span><span class="wtype__lead">${esc(ty.lead[lang])}</span><span class="wtype__n">${wsCount(ty.id)} ${w.items}</span>`;
    return asLinks
      ? `<li><a class="wtype" href="${url(lang, `ustaxona/?t=${ty.id}`)}">${inner}</a></li>`
      : `<label class="wtype"><input type="radio" name="t" value="${ty.id}"${i === 0 ? ' checked' : ''} class="wtype__r">${inner}</label>`;
  }).join('');
}
function wsRole(lang, r, type) {
  const w = WORKSHOP.t[lang];
  const p = byId[wsDefault(r, type)];
  const opts = r.opts.length > 1
    ? `<div class="wrole__opts" role="group" aria-label="${esc(`${w.other}: ${r.name[lang]}`)}">${r.opts.map((id) => {
      const o = byId[id]; const m = pimg(o); const n = esc(pick(o.name, lang));
      return `<button type="button" class="wopt" aria-pressed="${id === p.id}" data-id="${id}" data-name="${n}" data-href="${url(lang, `mahsulot/${o.slug}/`)}" data-src="${B}${m.small}" title="${n}"><img src="${B}${m.small}" width="${m.w}" height="${m.h}" alt="${n}" loading="lazy" decoding="async"></button>`;
    }).join('')}</div>`
    : '';
  return `<li class="wrole" data-role="${r.id}" data-types="${r.types}" data-def="${esc(JSON.stringify(r.def || {}))}" data-opt0="${r.opts[0]}" data-rname="${esc(r.name[lang])}">
<label class="wrole__inc"><input type="checkbox" checked aria-label="${esc(`${w.include}: ${r.name[lang]}`)}"></label>
<a class="wrole__img" href="${url(lang, `mahsulot/${p.slug}/`)}" tabindex="-1" aria-hidden="true"><img src="${B}${pimg(p).small}" width="${pimg(p).w}" height="${pimg(p).h}" alt="" loading="lazy" decoding="async"></a>
<div class="wrole__txt"><span class="wrole__role">${esc(r.name[lang])}</span><a class="wrole__name" href="${url(lang, `mahsulot/${p.slug}/`)}">${esc(pick(p.name, lang))}</a><span class="wrole__why">${esc(r.why[lang])}</span>${opts}</div>
</li>`;
}
function workshopPage(lang) {
  const w = WORKSHOP.t[lang];
  const c = crumbs(lang, [[w.title, url(lang, 'ustaxona/')]]);
  const first = WORKSHOP.types[0].id;
  const stages = WORKSHOP.stages.map((st) => {
    const types = [...new Set(st.roles.flatMap(wsTypesOf))].join(' ');
    return `<section class="wstage" data-types="${types}" aria-labelledby="ws-${st.id}"><h3 id="ws-${st.id}">${esc(st.name[lang])}</h3><ul class="wstage__list">${st.roles.map((r) => wsRole(lang, r, first)).join('')}</ul></section>`;
  }).join('');
  const typeNames = Object.fromEntries(WORKSHOP.types.map((ty) => [ty.id, ty.name[lang]]));
  const body = `<div class="wrap page ws" data-ws data-names="${esc(JSON.stringify(typeNames))}" data-msg="${esc(w.msgHead)}" data-copied="${esc(w.copied)}" data-page="${abs(url(lang, 'ustaxona/'))}">${c.html}
<div class="page__head"><h1>${w.title}</h1><p>${w.lead}</p></div>
<fieldset class="ws__types"><legend class="ws__step">${w.step1}</legend><div class="wtypes">${wsTypeCards(lang)}</div></fieldset>
<div class="ws__body">
<div class="ws__list"><h2 class="ws__step">${w.step2}</h2>${stages}</div>
<aside class="ws__sum" aria-labelledby="ws-sum-h"><div class="ws__card">
<h2 id="ws-sum-h">${w.listTitle}</h2>
<p class="ws__count"><b data-total>${wsCount(first)}</b> ${w.items}</p>
<ol class="ws__ol" data-sumlist></ol><p class="ws__empty" data-empty hidden>${w.empty}</p>
<a class="btn btn--primary ws__send" data-send href="${SITE.social.bot}" rel="noopener">${ICON.telegram}<span>${w.send}</span></a>
<p class="ws__hint">${w.sendHint}</p>
<div class="ws__more"><button type="button" class="btn btn--line" data-copy>${w.copy}</button><a class="btn btn--line" href="tel:${SITE.phones[0].tel}">${ICON.phone}<span>${w.call}</span></a></div>
<p class="ws__copied" data-copymsg role="status"></p>
</div></aside>
</div>
<a class="ws__jump" href="#ws-sum-h"><b data-total2>${wsCount(first)}</b> ${w.items} — ${w.jump}</a>
</div>`;
  return layout({ lang, path: 'ustaxona/', title: `${w.title} — STARMIX`, desc: w.desc, body, jsonld: [orgLd(lang), c.ld], bodyClass: 'is-ws' });
}
function wsTeaser(lang) {
  const w = WORKSHOP.t[lang];
  return `<section class="sec ws-teaser" aria-labelledby="h-ws"><div class="wrap">
<div class="sec__head"><h2 id="h-ws">${w.homeTitle}</h2><p>${w.homeLead}</p></div>
<ul class="wtypes wtypes--links">${wsTypeCards(lang, { asLinks: true })}</ul>
<p class="cta"><a class="btn btn--primary" href="${url(lang, 'ustaxona/')}">${w.homeCta}</a></p>
</div></section>`;
}
function m3dBlock(lang) {
  const m = MODELS3D.t[lang];
  const first = MODELS3D.items[0];
  const link = (it) => (it.product ? { href: url(lang, `mahsulot/${byId[it.product].slug}/`), label: m.open } : { href: url(lang, 'ustaxona/'), label: m.build });
  const credit = (it) => `${m.credit}: «${it.credit.title}» — ${it.credit.author}, CC BY`;
  return `<section class="sec m3d-sec" aria-labelledby="h-3d"><div class="wrap m3d">
<div class="m3d__stage" data-m3d data-viewer="${B}js/model-viewer.min.js">
<img class="m3d__poster" data-m3d-poster src="${B}${first.poster}" width="900" height="900" alt="${esc(first.name[lang])}" loading="lazy" decoding="async">
<model-viewer class="m3d__mv" alt="${esc(first.name[lang])}" camera-controls auto-rotate auto-rotate-delay="0" rotation-per-second="14deg" shadow-intensity="0.8" shadow-softness="0.8" exposure="1.05" environment-image="neutral" touch-action="pan-y" interaction-prompt="auto" interaction-prompt-threshold="2500"></model-viewer>
<button type="button" class="m3d__play" data-m3d-play>${ICON.cube}<span>${m.play}</span></button>
<p class="m3d__ph" data-m3d-ph>${gearRing(24)}<span>${m.load}</span></p>
</div>
<div class="m3d__side">
<h2 id="h-3d">${m.title}</h2><p>${m.lead}</p>
<div class="m3d__tabs" role="group" aria-label="${esc(m.title)}">${MODELS3D.items.map((it, i) => { const l = link(it); return `<button type="button" class="m3d__tab" aria-pressed="${i === 0}" data-src="${B}${it.file}" data-poster="${B}${it.poster}" data-name="${esc(it.name[lang])}" data-note="${esc(it.note[lang])}" data-href="${l.href}" data-label="${esc(l.label)}" data-credit="${esc(credit(it))}" data-credit-url="${it.credit.url}">${esc(it.name[lang])}</button>`; }).join('')}</div>
<p class="m3d__note" data-m3d-note>${esc(first.note[lang])}</p>
<p><a class="btn btn--line" data-m3d-link href="${link(first).href}">${link(first).label}</a></p>
<p class="m3d__credit"><a data-m3d-credit href="${first.credit.url}" rel="noopener">${esc(credit(first))}</a></p>
</div>
</div></section>`;
}

// ---------- yig'ish ----------
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), OUT, { recursive: true });
fs.cpSync(path.join(ROOT, 'src/sayt.css'), path.join(OUT, 'css/sayt.css'));
fs.mkdirSync(path.join(OUT, 'js'), { recursive: true });
fs.cpSync(path.join(ROOT, 'src/sayt.js'), path.join(OUT, 'js/sayt.js'));

const urls = [];
for (const lang of ['uz', 'ru']) {
  const pfx = lang === 'uz' ? '' : 'ru/';
  const put = (p, html) => { write(pfx + p + (p.endsWith('.html') ? '' : 'index.html'), html); if (!p.endsWith('.html')) urls.push(url(lang, p)); };
  put('', home(lang));
  put('katalog/', catalogPage(lang));
  for (const c of cats) put(`katalog/${c.slug}/`, categoryPage(lang, c));
  for (const p of products) put(`mahsulot/${p.slug}/`, productPage(lang, p));
  put('biz-haqimizda/', aboutPage(lang));
  put('aloqa/', contactsPage(lang));
  put('ustaxona/', workshopPage(lang));
  // qidiruv indeksi
  const index = products.map((p) => ({
    i: p.id, s: p.slug, n: pick(p.name, lang), a: [p.name.uz, p.name.ru, p.name.en].filter(Boolean).join(' '),
    c: p.catSlug, cn: catById[p.cat].name[lang], b: p.brands, m: pimg(p).small, w: pimg(p).w, h: pimg(p).h,
  }));
  write(`data/katalog-${lang}.json`, JSON.stringify(index));
}
write('404.html', notFound());
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${abs(B + 'sitemap.xml')}\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${abs(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'dist/.nojekyll'), '');
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(`tayyor: ${urls.length} sahifa, ${products.length} mahsulot, ${partners.length} hamkor (${partners.filter((b) => b.hq).length} sifatli logo) → ${OUT}`);
