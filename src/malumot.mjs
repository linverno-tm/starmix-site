// Kompaniya rekvizitlari va sayt matnlari (uz/ru). Manbalar: manba/MALUMOT.md
// Kompaniya ochilgan yil: 2022 yilgi saytda «16+ yil» deyilgan. Tajriba yili shundan avtomatik hisoblanadi.
export const FOUNDED = 2006;

export const SITE = {
  name: 'STARMIX',
  origin: 'https://linverno-tm.github.io',
  base: '/starmix-site/',
  email: 'info@starmix.uz',
  phones: [
    { tel: '+998988887808', label: '+998 98 888 78 08' },
    { tel: '+998988886808', label: '+998 98 888 68 08' },
  ],
  hours: '08:00–18:00',
  social: {
    telegram: 'https://t.me/starmixuz',
    bot: 'https://t.me/starmixtools_bot',
    instagram: 'https://www.instagram.com/starmixuz/',
    youtube: 'https://www.youtube.com/@starmixtools',
    facebook: 'https://www.facebook.com/starmixtools',
  },
  socialStats: { instagram: '15K', telegram: '2K', youtube: '3,2K' },
  geo: { lat: 41.27938, lng: 69.19639 },
};

export const BRANCHES = [
  {
    id: 'asboblar', phone: 0, lat: 41.27938, lng: 69.19639,
    yandex: 'https://yandex.uz/maps/org/star_jewelry/178035226473/',
    name: { uz: 'Asboblar do‘koni', ru: 'Магазин инструментов' },
    addr: { uz: 'Uchtepa tumani, Chilonzor 11-mavze, 13-uy', ru: 'Учтепинский р-н, Чиланзар, 11-квартал, дом 13' },
    note: { uz: 'Mo‘ljal: «Shuhrat» chorrahasi', ru: 'Ориентир: перекрёсток «Шухрат»' },
  },
  {
    id: 'mum', phone: 1, lat: 41.27856, lng: 69.19633,
    yandex: 'https://yandex.uz/maps/?ll=69.19633%2C41.27856&z=17&pt=69.19633,41.27856',
    name: { uz: 'Mum va toshlar do‘koni', ru: 'Магазин воска и камней' },
    addr: { uz: 'Uchtepa tumani, Chilonzor 11-mavze, 12-uy', ru: 'Учтепинский р-н, Чиланзар, 11-квартал, дом 12' },
    note: { uz: 'Asboblar do‘konining yonida', ru: 'Рядом с магазином инструментов' },
  },
  {
    id: 'uskunalar', phone: 0, lat: 41.27464, lng: 69.22158,
    yandex: 'https://yandex.uz/maps/org/star/112404391017/',
    name: { uz: 'Uskunalar do‘koni', ru: 'Магазин оборудования' },
    addr: { uz: 'Chilonzor tumani, Cho‘ponota ko‘chasi, 10A', ru: 'Чиланзарский р-н, ул. Чапаната, 10А' },
    note: { uz: 'Katta uskunalar shourumi', ru: 'Шоурум крупного оборудования' },
  },
  {
    id: 'shirin', phone: 0, lat: 41.276366, lng: 69.1852,
    yandex: 'https://yandex.uz/maps/?ll=69.1852%2C41.276366&z=17&pt=69.1852,41.276366',
    name: { uz: 'Shirin ko‘chasidagi do‘kon', ru: 'Магазин на улице Ширин' },
    addr: { uz: 'Uchtepa tumani, Shirin ko‘chasi, 9A', ru: 'Учтепинский р-н, ул. Ширин, 9А' },
    note: { uz: '1-qavat', ru: '1 этаж' },
  },
];

// Hero «lupa»sidagi mahsulotlar (eski sayt ID'lari)
export const HERO_IDS = [2, 423, 402, 443, 113, 76];

export const VIDEOS = [
  { id: 'xt-yBs8EvS8', t: { uz: 'Metalanalizator: Fischer Goldscope', ru: 'Металлоанализатор Fischer Goldscope' } },
  { id: 'zabeBa-XfVs', t: { uz: 'Quyish apparatlari: ochiq va yopiq tizim', ru: 'Литейные аппараты: открытая и закрытая система' } },
  { id: 'CfS2oOghqC4', t: { uz: 'FlashForge WaxJet: mum 3D printeri', ru: 'FlashForge WaxJet: 3D-принтер по воску' } },
  { id: 'd3qfIjQxXbg', t: { uz: '585 proba necha karat?', ru: '585 проба — это сколько карат?' } },
];

// Bosh sahifadagi ustaxona suratlari (manba/eski-rasmlar/office)
export const PHOTOS = [
  { f: 'office/IMG_7328.jpeg', a: { uz: 'Master-klass: OROTIG lazer payka', ru: 'Мастер-класс: лазерная пайка OROTIG' } },
  { f: 'office/photo_8_2024-07-10_10-46-05.jpeg', a: { uz: 'OTEC galtovkasi namoyishi', ru: 'Демонстрация галтовки OTEC' } },
  { f: 'office/IMG_5539.jpeg', a: { uz: 'Fischer analizatori bilan ishlash', ru: 'Работа с анализатором Fischer' } },
  { f: 'office/photo_2021-06-17_09-_xytdCkP.jpeg', a: { uz: 'Shourumda seminar', ru: 'Семинар в шоуруме' } },
  { f: 'office/IMG_7336.jpeg', a: { uz: 'Zargarlar uchun amaliy dars', ru: 'Практическое занятие для ювелиров' } },
  { f: 'office/photo_2020-09-30_16-_sOHTvlR.jpeg', a: { uz: 'STARMIX do‘koni kirishi', ru: 'Вход в магазин STARMIX' } },
];

export const T = {
  uz: {
    lang: 'uz', locale: 'uz_UZ', other: 'ru', otherLabel: 'Русский', otherShort: 'RU',
    skip: 'Asosiy qismga o‘tish',
    nav: { catalog: 'Katalog', partners: 'Hamkorlar', about: 'Biz haqimizda', contacts: 'Aloqa' },
    menu: 'Menyu', close: 'Yopish', search: 'Mahsulot qidirish', searchPh: 'Masalan: lazer payka, Fischer, gips',
    call: 'Qo‘ng‘iroq qilish', callShort: 'Qo‘ng‘iroq', reset: 'Filtrni tozalash', write: 'Telegram’da yozish', toCatalog: 'Katalogni ochish',
    metaTitle: 'STARMIX — zargarlik asbob-uskunalari Toshkentda',
    metaDesc: `Zargarlik ustaxonasi uchun uskuna, asbob va sarf materiallari: quyish, polirovka, lazer payka, analizatorlar. Toshkentda ${BRANCHES.length} ta do‘kon, O‘zbekiston bo‘ylab yetkazish.`,
    heroTitle: 'Zargarlik ustaxonasi uchun hamma narsa',
    heroLead: 'Quyish apparatidan tortib egovgacha — 500 dan ortiq uskuna va asbob Toshkentdagi do‘konlarimizda.',
    lensHint: 'Uskunani tanlang',
    catsTitle: 'Ustaxonaning har bir ishi uchun',
    catsLead: '16 bo‘lim — ishlab chiqarish jarayoni tartibida.',
    items: (n) => `${n} ta mahsulot`,
    partnersTitle: 'Rasmiy hamkorlarimiz',
    partnersLead: 'Germaniya, Italiya, Shveytsariya, AQSh, Turkiya va Koreyadagi ishlab chiqaruvchilar uskunalarini to‘g‘ridan-to‘g‘ri olib kelamiz.',
    brandProducts: 'Mahsulotlari',
    passportTitle: 'STARMIX pasporti',
    passportLead: 'Uskunadagi kabi — faqat raqamlar va faktlar.',
    passport: [
      ['Tajriba', { since: FOUNDED, unit: 'yil' }, 'zargarlik uskunalarini yetkazib berish'],
      ['Assortiment', '500+', 'turdagi uskuna, asbob va material'],
      ['Toshkent bo‘ylab', 'Shu kuni', 'do‘konda bor mahsulot buyurtma kuni yetkaziladi'],
      ['O‘zbekiston bo‘ylab', '1 kun', 'viloyatlarga yetkazish muddati'],
      ['Chetdan buyurtma', '≤ 20 ish kuni', 'katalogda yo‘q uskunani alohida olib kelamiz'],
      ['Do‘konlar', `${BRANCHES.length} ta`, 'har kuni 08:00–18:00, Toshkent'],
    ],
    lifeTitle: 'Ustaxona hayoti',
    lifeLead: 'Ishlab chiqaruvchilar bilan master-klasslar, seminarlar va uskuna namoyishlari.',
    videosTitle: 'Videoobzorlar',
    watch: 'YouTube’da ko‘rish',
    socialTitle: 'Bizni kuzatib boring',
    socialLead: 'Yangi uskunalar, obzorlar va aksiyalar avval shu yerda chiqadi.',
    followers: 'obunachi',
    contactsTitle: 'Do‘konlarimiz',
    contactsLead: 'Har kuni 08:00 dan 18:00 gacha. Kelishdan oldin qo‘ng‘iroq qilsangiz, uskunani tayyorlab qo‘yamiz.',
    route: 'Yo‘nalish',
    mapYandex: 'Yandex xarita', mapGoogle: 'Google xarita', map2gis: '2GIS',
    footerAbout: 'Zargarlik asbob-uskunalari va materiallari. Toshkent, O‘zbekiston.',
    rights: 'Barcha huquqlar himoyalangan.',
    catalogTitle: 'Katalog', catalogLead: '448 ta mahsulot, 16 bo‘lim. Nomi, model yoki brend bo‘yicha qidiring.',
    all: 'Hammasi', found: (n) => `${n} ta topildi`, nothing: 'Hech narsa topilmadi. So‘zni qisqartiring yoki bo‘limni tanlang.',
    more: 'Yana ko‘rsatish',
    home: 'Bosh sahifa',
    inStock: 'Do‘konda bor',
    priceAsk: 'Narxi va mavjudligini aniqlang',
    priceNote: 'Narx valyuta kursi va komplektatsiyaga bog‘liq — qo‘ng‘iroq qiling yoki yozing, 10 daqiqada javob beramiz.',
    order: 'Buyurtma berish',
    desc: 'Tavsif', specs: 'Xususiyatlari', related: 'Shu bo‘limdan',
    sub: 'Kichik bo‘limlar',
    ruNote: 'Tavsif rus tilida',
    photo: (i, n) => `Rasm ${i} / ${n}`,
    aboutTitle: 'Biz haqimizda',
    aboutText: [
      'STARMIX zargarlik buyumlari ishlab chiqaruvchilar uchun yuqori texnologiyali uskunalarni yetkazib beradi. Assortimentda nemis Fischer metall analizatoridan italyan OROTIG lazer paykasigacha 500 dan ortiq mahsulot bor.',
      'Biz mamlakatdagi yirik rasmiy distribyutorlardanmiz. Katalogda yo‘q uskunani chet eldan alohida buyurtma qilish mumkin — 20 ish kunidan oshmaydi.',
      `Toshkentda ${BRANCHES.length} ta do‘konimiz bor. Do‘konda bor mahsulot shahar bo‘ylab buyurtma kuni, O‘zbekiston bo‘ylab 1 kunda yetkaziladi.`,
    ],
    notFound: 'Sahifa topilmadi', notFoundText: 'Havola eskirgan bo‘lishi mumkin. Katalogdan qidirib ko‘ring.',
    orderMsg: (name) => `Assalomu alaykum! Saytdan yozyapman: «${name}» haqida narx va mavjudligini bilmoqchiman.`,
    telegramChannel: 'Telegram kanal',
  },
  ru: {
    lang: 'ru', locale: 'ru_RU', other: 'uz', otherLabel: 'O‘zbekcha', otherShort: 'UZ',
    skip: 'Перейти к содержанию',
    nav: { catalog: 'Каталог', partners: 'Партнёры', about: 'О нас', contacts: 'Контакты' },
    menu: 'Меню', close: 'Закрыть', search: 'Поиск товаров', searchPh: 'Например: лазерная пайка, Fischer, гипс',
    call: 'Позвонить', callShort: 'Позвонить', reset: 'Сбросить фильтр', write: 'Написать в Telegram', toCatalog: 'Открыть каталог',
    metaTitle: 'STARMIX — ювелирные инструменты и оборудование в Ташкенте',
    metaDesc: `Оборудование, инструменты и расходные материалы для ювелирной мастерской: литьё, полировка, лазерная пайка, анализаторы. ${BRANCHES.length} магазина в Ташкенте, доставка по Узбекистану.`,
    heroTitle: 'Всё для ювелирной мастерской',
    heroLead: 'От литейной машины до напильника — более 500 видов оборудования и инструментов в наших магазинах в Ташкенте.',
    lensHint: 'Выберите оборудование',
    catsTitle: 'Для каждой операции в мастерской',
    catsLead: '16 разделов — в порядке производственного процесса.',
    items: (n) => `${n} ${plural(n, 'товар', 'товара', 'товаров')}`,
    partnersTitle: 'Наши официальные партнёры',
    partnersLead: 'Везём оборудование напрямую от производителей из Германии, Италии, Швейцарии, США, Турции и Кореи.',
    brandProducts: 'Товары бренда',
    passportTitle: 'Паспорт STARMIX',
    passportLead: 'Как у оборудования — только цифры и факты.',
    passport: [
      ['Опыт', { since: FOUNDED, unit: 'лет' }, 'поставок ювелирного оборудования'],
      ['Ассортимент', '500+', 'видов оборудования, инструментов и материалов'],
      ['По Ташкенту', 'В тот же день', 'товар из наличия доставим в день заказа'],
      ['По Узбекистану', '1 день', 'срок доставки в регионы'],
      ['Заказ из-за рубежа', '≤ 20 раб. дней', 'привезём оборудование, которого нет в каталоге'],
      ['Магазины', `${BRANCHES.length}`, 'ежедневно 08:00–18:00, Ташкент'],
    ],
    lifeTitle: 'Жизнь мастерской',
    lifeLead: 'Мастер-классы с производителями, семинары и демонстрации оборудования.',
    videosTitle: 'Видеообзоры',
    watch: 'Смотреть на YouTube',
    socialTitle: 'Следите за нами',
    socialLead: 'Новинки, обзоры и акции появляются здесь в первую очередь.',
    followers: 'подписчиков',
    contactsTitle: 'Наши магазины',
    contactsLead: 'Ежедневно с 08:00 до 18:00. Позвоните перед визитом — подготовим оборудование к показу.',
    route: 'Маршрут',
    mapYandex: 'Яндекс Карты', mapGoogle: 'Google Карты', map2gis: '2GIS',
    footerAbout: 'Ювелирные инструменты, оборудование и материалы. Ташкент, Узбекистан.',
    rights: 'Все права защищены.',
    catalogTitle: 'Каталог', catalogLead: '448 товаров в 16 разделах. Ищите по названию, модели или бренду.',
    all: 'Все', found: (n) => `Найдено: ${n}`, nothing: 'Ничего не найдено. Сократите запрос или выберите раздел.',
    more: 'Показать ещё',
    home: 'Главная',
    inStock: 'В наличии',
    priceAsk: 'Уточните цену и наличие',
    priceNote: 'Цена зависит от курса и комплектации — позвоните или напишите, ответим за 10 минут.',
    order: 'Заказать',
    desc: 'Описание', specs: 'Характеристики', related: 'Из этого раздела',
    sub: 'Подразделы',
    ruNote: '',
    photo: (i, n) => `Фото ${i} из ${n}`,
    aboutTitle: 'О нас',
    aboutText: [
      'STARMIX поставляет высокотехнологичное оборудование для производителей ювелирных изделий. В ассортименте более 500 наименований — от немецкого металлоанализатора Fischer до итальянской лазерной пайки OROTIG.',
      'Мы — один из крупнейших официальных дистрибьюторов в стране. Оборудование, которого нет в каталоге, можно заказать из-за рубежа — не более 20 рабочих дней.',
      `В Ташкенте работают ${BRANCHES.length} наших магазина. Товар из наличия доставляем по городу в день заказа, по Узбекистану — за 1 день.`,
    ],
    notFound: 'Страница не найдена', notFoundText: 'Возможно, ссылка устарела. Попробуйте найти товар в каталоге.',
    orderMsg: (name) => `Здравствуйте! Пишу с сайта: хочу узнать цену и наличие «${name}».`,
    telegramChannel: 'Telegram-канал',
  },
};

function plural(n, one, few, many) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return few;
  return many;
}

// Toifa nomlari: eski saytdagi nomlar, imlo xatolari tuzatilgan
export const CAT_NAMES = {
  quyish: { uz: 'Quyish tizimi', ru: 'Литейная система' },
  mum: { uz: 'Mum tizimi', ru: 'Восковая система' },
  'press-valsovka': { uz: 'Press va valsovka', ru: 'Пресс и вальцовка' },
  polirovka: { uz: 'Polirovka va galtovka', ru: 'Полировка и галтовка' },
  gravirovka: { uz: 'Gravirovka', ru: 'Гравировка' },
  tozalash: { uz: 'Tozalash uskunalari', ru: 'Мойка и очистка' },
  qoplama: { uz: 'Qoplamalar', ru: 'Покрытие' },
  'lazer-payka': { uz: 'Lazer payka', ru: 'Лазерная пайка' },
  dastgoh: { uz: 'Dastgoh asboblari', ru: 'Инструменты для верстака' },
  analizator: { uz: 'Analizatorlar', ru: 'Анализаторы' },
  '3d-printer': { uz: '3D printerlar', ru: '3D-принтеры' },
  vakuum: { uz: 'Vakuum nasos va kompressor', ru: 'Вакуумный насос и компрессор' },
  'lazer-gravirovka': { uz: 'Lazer gravirovka', ru: 'Лазерная гравировка' },
  affinaj: { uz: 'Qimmatbaho metallarni tozalash', ru: 'Аффинаж драгметаллов' },
  pechlar: { uz: 'Eritish pechlari', ru: 'Печи для плавки' },
  tarozilar: { uz: 'Tarozilar', ru: 'Весы' },
};

// Ishlab chiqarish jarayoni tartibi: model → quyish → ishlov → tekshiruv
export const CAT_ORDER = ['3d-printer', 'mum', 'quyish', 'vakuum', 'pechlar', 'press-valsovka', 'dastgoh',
  'polirovka', 'tozalash', 'qoplama', 'lazer-payka', 'gravirovka', 'lazer-gravirovka', 'analizator', 'tarozilar', 'affinaj'];

// Toifa kartochkasi uchun «yuz» mahsulot (eski toifa rasmlari past sifatli bo'lgani uchun)
export const CAT_FACE = {
  quyish: 2, mum: 14, 'press-valsovka': 113, polirovka: 391, gravirovka: 87, tozalash: null, qoplama: 70,
  'lazer-payka': 423, dastgoh: null, analizator: 402, '3d-printer': 443, vakuum: null, 'lazer-gravirovka': null,
  affinaj: null, pechlar: 169, tarozilar: null,
};
