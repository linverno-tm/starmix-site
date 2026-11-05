# starmix.uz — eski sayt auditi (05.11.2026)

Dalillar: `audit/lighthouse/eski-mobil.json`, `audit/skrinshot/eski-*.jpg`, `manba/eski-sahifalar/` (hamma sahifaning HTML nusxasi).

## Qisqa xulosa
Sayt Django + Bootstrap shablonida qurilgan (ANATA studiyasi). Kontent bor, lekin sayt **juda sekin**, ichida **shablondan qolgan yolg'on matnlar** bor, ijtimoiy tarmoq havolalari esa **begona akkauntlarga** olib boradi.

## Sahifalar va kontent
| Bo'lim | Holat |
|---|---|
| Bosh sahifa | 6 ta banner-slayder, 16 ta toifa, «Yangi kelganlar», «Haftaning top sotuvlari», hamkorlar karuseli |
| Toifalar | 16 ta toifa, 50+ kichik bo'lim |
| Mahsulotlar | 448 ta (ID 1–453; 4 tasi server xatosi 500 beradi: 156, 160, 163, 165) |
| Rasmlar | 527 ta mahsulot rasmi (600×600), faqat 29 ta mahsulotda 1 tadan ko'p rasm |
| Tavsif / xususiyat | tavsif 294 ta (uz), xususiyatlar 246 ta (uz); qolganida bo'sh |
| Narx | faqat 28 ta mahsulotda narx bor, qolganida «$0» ko'rinadi |
| Yangiliklar (blog) | **bo'sh** — sarlavha bor, maqola yo'q |
| Biz haqimizda | yaxshi matn + 9 ta surat; ostida **«Jennifer Lawrence, Co Founder, Lorem ipsum…»** shablon kartochkalari (yashirilmagan HTML) |
| Aloqa | 3 do'kon, Google xarita, forma |

## Topilgan xatolar
**Kontent va ishonch**
- Afzalliklar blokida shablon matni qolgan: «Bepul yetkazish — **(qanchadur)** buyurtmalarga», «для заказов выше **(сумма)**», «30 kunlik qaytarish», «24/7 aloqa» (aslida ish vaqti 08:00–18:00).
- Instagram havolasi `instagram.com/starmixtools` — **akkaunt mavjud emas**. Haqiqiysi: @starmixuz (15K).
- Facebook havolasi `facebook.com/starmix` — **ispaniyalik DJ sahifasi**. Haqiqiysi: /starmixtools.
- YouTube havolasi `www.youtube.com/@starmixtools` — `https://` yo'q, shuning uchun nisbiy manzil bo'lib **ochilmaydi**.
- Telegram havolasi `tg://resolve?domain=@starmixtools` — kompyuterda ishlamaydi; asosiy kanal esa @starmixuz.
- Mahsulot sahifasidagi «O'xshash mahsulotlar»da **hamma kartochka joriy mahsulot nomi** bilan chiqadi (masalan, 24 ta kartochkada «EF-Nova»).
- Mahsulot rasmi `alt="Chicken swinesha"` (shablondan qolgan).
- 26 ta mahsulotdagi «Video» havolasi `t.me/starmixtools/…` — shaxsiy akkaunt postlari, **ochilmaydi**; qolganlarida «None».
- «den» nomli sinov mahsuloti ($3553) katalogda turibdi.
- Toifa nomlarida imlo xatolari: «Poishing», «Ultrasonc», «Vakkum», «Печи для плавление», «O HAC», «Smillar products».
- 86 ta mahsulotning inglizcha nomi «None».

**Tezlik (Lighthouse, telefon)**
- Performance **9/100**, LCP **33,8 s** (me'yor ≤ 2,5 s), CLS **1,0** (me'yor ≤ 0,1), TBT 1 030 ms.
- Bosh sahifa yuklanishi **8,2 MB**, HTML'ning o'zi **337 KB**.
- 21 ta JS fayli (jQuery 2.2.4, Bootstrap 3, owl-carousel, datetimepicker, minicolors…), 20+ CSS fayli.
- Sahifa `#loader` bilan to'liq yuklanmaguncha yashirin turadi — foydalanuvchi bo'sh ekranni ko'radi.

**SEO**
- `<html lang="en">`, lekin matn rus/o'zbekcha; uchala til bitta sahifada `class="uz/ru/en"` bilan almashtiriladi — qidiruv tizimi tillarni ajrata olmaydi, hreflang yo'q.
- Hech bir sahifada `<h1>` yo'q (bosh, aloqa, biz haqimizda).
- `robots.txt` va `sitemap.xml` yo'q (ikkalasi 200 qaytaradi, lekin ichida HTML).
- Mavjud bo'lmagan sahifa ham **200** qaytaradi (soft 404): `/product/9999/`, `/.env`, `/.git/HEAD`.
- OG rasmi `static.tildacdn.com`'dan (boshqa platforma, eski).

**Mobil va qulaylik (Accessibility 62/100)**
- `user-scalable=no, maximum-scale=1` — telefonda kattalashtirib bo'lmaydi.
- Tugma va havolalarning nomi yo'q, kontrast yetarli emas, sarlavhalar tartibi buzilgan, `select`ning label'i yo'q.
- Telefonda birinchi ekranni katta banner va karusel egallaydi; telefon raqami 998988887808 ko'rinishida, formatsiz.

**Xavfsizlik**
- `/admin/` ochiq (Django admin login sahifasi internetga ko'rinadi).
- jQuery 2.2.4 — ma'lum XSS zaifliklari bor (CVE-2020-11022/11023).
- Yo'q sarlavhalar: `Content-Security-Policy`, `Strict-Transport-Security`, `Permissions-Policy`. Bor: X-Frame-Options, nosniff, Referrer-Policy, COOP.
- nginx 1.18.0 versiyasi sarlavhada ochiq.
- Aloqa formasi server javobini tekshirmaydi: xato bo'lsa ham «yuborildi» deydi.
- SSL: Let's Encrypt, 03.01.2027 gacha amal qiladi (avto-yangilanishini tekshirish kerak).

## Xaritalardagi muammolar (ochiq manbalardan)
- Google Maps'da asosiy filial («STARMIX Shuxrat») **«Butunlay yopilgan»** deb belgilangan — egasi Google Business'da tuzatishi kerak.
- Yandex'da «Star jewelry» — 5,0 (64 baho); 2GIS'da 4 filial, jumladan **Shirin ko'chasi 9a** (saytda yo'q — tasdiqlash kerak).

## Yangi saytda nima qilindi
- Hamma 447 mahsulot (sinov yozuvisiz), 16 toifa, rasmlar va xususiyatlar ko'chirildi; har mahsulotning alohida sahifasi bor (uz + ru = 934 sahifa).
- Shablon matnlari olib tashlandi; afzalliklar faqat «Biz haqimizda»dagi haqiqiy faktlardan («pasport» bloki).
- Ijtimoiy havolalar haqiqiy akkauntlarga tuzatildi.
- Narx ko'rsatilmaydi («$0» o'rniga «narx va mavjudligini aniqlang» + qo'ng'iroq / Telegram).
- Toifa nomlaridagi imlo xatolari tuzatildi.
- Tezlik, SEO, xavfsizlik bo'yicha natijalar: `audit/SOLISHTIRISH.md`.
