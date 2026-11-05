# Eski va yangi sayt — solishtirish (05.11.2026)

Yangi sayt: https://linverno-tm.github.io/starmix-site/ (GitHub Pages, sinov manzili; domen o'zgartirilmagan).
Skrinshotlar: `audit/skrinshot/solishtirish-desktop.jpg`, `solishtirish-mobil.jpg`, hamda `eski-*` / `yangi-*` (to'liq sahifa, 1440 va 390 px).

## Lighthouse (telefon)
| Ko'rsatkich | Eski starmix.uz | Yangi sayt |
|---|---|---|
| Performance | 9 | 98 |
| Accessibility | 62 | 99 |
| Best Practices | — | 100 |
| SEO | 92 | 100 |
| LCP (asosiy rasm chiqishi) | 33,8 s | 2,3 s |
| CLS (sahifa sakrashi) | 1,0 | 0 |
| Bosh sahifa hajmi | 8,2 MB | ~0,4 MB |
| JS kutubxonalar | 21 fayl (jQuery 2.2.4 va b.) | 1 kichik fayl, kutubxonasiz |

Kompyuterda (desktop) yangi sayt: 100 / 100 / 100 / 100. Eski saytni desktop rejimida Lighthouse ochib ham ololmadi (NO_NAVSTART).
Dalillar: `audit/lighthouse/*.json`.

## Nima o'zgardi
| Eski | Yangi |
|---|---|
| Uch til bitta sahifada, `lang="en"` | uz va ru alohida sahifalar, hreflang, canonical, sitemap, robots |
| `<h1>` yo'q, soft 404 | har sahifada bitta h1, haqiqiy 404 |
| Shablon matnlari: «(qanchadur)», «Jennifer Lawrence», «Chicken swinesha» | faqat haqiqiy faktlar: «STARMIX pasporti» |
| Instagram/Facebook/YouTube/Telegram havolalari noto'g'ri | @starmixuz (Instagram, Telegram), @starmixtools (YouTube), /starmixtools (Facebook), @starmixtools_bot |
| «$0» narxlar | «narx va mavjudligini aniqlang» + qo'ng'iroq / Telegram |
| O'xshash mahsulotlarda hamma nom bir xil | to'g'ri o'xshash mahsulotlar, toifa va brend bo'yicha |
| Katalogda qidiruv sekin (server) | bir zumda qidiruv, toifa va brend filtri, URL'da saqlanadi |
| Telefonda kattalashtirish taqiqlangan | kattalashtirish ochiq, pastda doimiy «Qo'ng'iroq / Telegram / Katalog» paneli |
| Hamkorlar — kichik xira logolar karuselda | 25 brend, rasmiy logolar (19 tasi vektor/yuqori sifat), mamlakat va mahsulot soni |
| Toifa va mahsulot nomlarida xatolar | tuzatilgan (masalan «Matn» → «Tekstolit bolg'a») |
| Admin panel ochiq, CSP yo'q | statik sayt: admin yo'q, CSP bor, tashqi skript yo'q |

## Ochiq qolgan savollar (egasi uchun)
`manba/MALUMOT.md` oxirida: buyurtma Telegram manzili, Shirin 9a, narxlar, «16+ yil», Google'dagi «yopilgan» belgisi. 6 brendning (Durston, Euro Tecniche, CIMO, Saeshin, GOLD, ORO) rasmiy logosi topilmadi — eski saytdagi logo ishlatilgan.
GitHub Pages O'zbekistondan biroz sekin ochilishi mumkin; doimiy joy uchun Cloudflare Pages yoki o'z serveri tavsiya etiladi (egasi qarori).
