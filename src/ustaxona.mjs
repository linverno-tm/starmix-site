// «Ustaxonangizni yig'ing» va 3D ko'rinish ma'lumotlari.
// types: qaysi ustaxona turiga kiradi; opts: katalog ID'lari (birinchisi — standart); def: tur bo'yicha boshqa standart.

export const WORKSHOP = {
  types: [
    { id: 'kichik', face: 129, name: { uz: 'Kichik ustaxona', ru: 'Небольшая мастерская' }, lead: { uz: '1–2 usta: ta’mirlash, payka, buyurtma bo‘yicha ish', ru: '1–2 мастера: ремонт, пайка, работа на заказ' } },
    { id: 'quyish', face: 2, name: { uz: 'Quyish ustaxonasi', ru: 'Литейная мастерская' }, lead: { uz: 'mum modeldan quyish va seriyali buyumlar', ru: 'литьё по восковым моделям и серийные изделия' } },
    { id: 'zavod', face: 443, name: { uz: 'Ishlab chiqarish', ru: 'Производство' }, lead: { uz: '3D modeldan tayyor buyumgacha to‘liq sikl', ru: 'полный цикл: от 3D-модели до готового изделия' } },
  ],
  stages: [
    { id: 'joy', name: { uz: 'Ish joyi', ru: 'Рабочее место' }, roles: [
      { id: 'verstak', types: 'kichik quyish zavod', opts: [88, 359], name: { uz: 'Zargarlik verstagi', ru: 'Ювелирный верстак' }, why: { uz: 'har bir ish shu yerda boshlanadi', ru: 'здесь начинается любая работа' } },
      { id: 'motor', types: 'kichik quyish zavod', opts: [129, 128, 132], def: { zavod: 128 }, name: { uz: 'Mikromotor (bormashina)', ru: 'Микромотор (бормашина)' }, why: { uz: 'arralash, teshish, silliqlash', ru: 'пиление, сверление, шлифовка' } },
      { id: 'egov', types: 'kichik quyish zavod', opts: [119, 115], name: { uz: 'Egov va nadfillar', ru: 'Напильники и надфили' }, why: { uz: 'Vallorbe — Shveytsariya sifati', ru: 'Vallorbe — швейцарское качество' } },
      { id: 'lobzik', types: 'kichik quyish', opts: [111, 109], name: { uz: 'Lobzik', ru: 'Лобзик' }, why: { uz: 'metallni qo‘lda kesish', ru: 'ручная распиловка металла' } },
      { id: 'lupa', types: 'kichik quyish zavod', opts: [179, 136, 344], def: { zavod: 344, quyish: 136 }, name: { uz: 'Lupa yoki mikroskop', ru: 'Лупа или микроскоп' }, why: { uz: 'mayda ish va toshlarni o‘rnatish', ru: 'мелкая работа и закрепка камней' } },
      { id: 'tarozi', types: 'kichik quyish zavod', opts: [336, 396, 406], def: { zavod: 396 }, name: { uz: 'Zargarlik tarozisi', ru: 'Ювелирные весы' }, why: { uz: 'metallni grammigacha hisoblash', ru: 'точный учёт металла' } },
    ] },
    { id: 'mum', name: { uz: 'Model va mum', ru: 'Модель и воск' }, roles: [
      { id: 'printer', types: 'zavod', opts: [443, 448], name: { uz: 'Mum 3D printeri', ru: '3D-принтер по воску' }, why: { uz: 'kompyuter modelidan aniq mum nusxa', ru: 'точная восковка из 3D-модели' } },
      { id: 'vulkan', types: 'quyish zavod', opts: [18, 20], name: { uz: 'Vulkanizator', ru: 'Вулканизатор' }, why: { uz: 'rezina qolip tayyorlash', ru: 'изготовление резиновых форм' } },
      { id: 'injektor', types: 'quyish zavod', opts: [15, 14, 17], def: { zavod: 14 }, name: { uz: 'Mum injektori', ru: 'Восковой инжектор' }, why: { uz: 'qolipdan bir xil mum modellar', ru: 'одинаковые восковки из формы' } },
      { id: 'mumpayka', types: 'quyish zavod', opts: [3, 4], name: { uz: 'Mum paykasi', ru: 'Восковой паяльник' }, why: { uz: 'mum modellarni «yolka»ga yig‘ish', ru: 'сборка восковок в «ёлку»' } },
    ] },
    { id: 'quyish', name: { uz: 'Quyish va eritish', ru: 'Литьё и плавка' }, roles: [
      { id: 'mikser', types: 'quyish zavod', opts: [21, 348], name: { uz: 'Vakuum gips mikseri', ru: 'Вакуумный миксер для гипса' }, why: { uz: 'gipsda havo pufakchalari qolmaydi', ru: 'гипс без пузырьков воздуха' } },
      { id: 'gips', types: 'quyish zavod', opts: [30, 29], name: { uz: 'Quyish gipsi', ru: 'Формовочная масса' }, why: { uz: 'toza va silliq quyma', ru: 'чистая и гладкая отливка' } },
      { id: 'opok', types: 'quyish zavod', opts: [215, 218, 221], name: { uz: 'Opoklar', ru: 'Опоки' }, why: { uz: 'gips qolip uchun po‘lat silindr', ru: 'стальной цилиндр для формы' } },
      { id: 'mufel', types: 'quyish zavod', opts: [205, 204], name: { uz: 'Mufel pech', ru: 'Муфельная печь' }, why: { uz: 'mumni chiqarib, opokni qizdirish', ru: 'вытопка воска и прокалка опок' } },
      { id: 'quyma', types: 'quyish zavod', opts: [450, 2, 1], def: { zavod: 2 }, name: { uz: 'Quyish mashinasi', ru: 'Литейная машина' }, why: { uz: 'vakuum bilan quyish — g‘ovaksiz buyum', ru: 'вакуумное литьё без пористости' } },
      { id: 'eritish', types: 'kichik quyish zavod', opts: [206, 201, 202], def: { quyish: 201, zavod: 202 }, name: { uz: 'Eritish pechi', ru: 'Плавильная печь' }, why: { uz: 'oltin va kumushni eritish', ru: 'плавка золота и серебра' } },
      { id: 'ligatura', types: 'quyish zavod', opts: [234, 229], name: { uz: 'Ligatura', ru: 'Лигатура' }, why: { uz: 'kerakli proba va rang', ru: 'нужная проба и цвет' } },
      { id: 'nasos', types: 'quyish zavod', opts: [197, 195], name: { uz: 'Vakuum nasos', ru: 'Вакуумный насос' }, why: { uz: 'mikser va quyish uchun vakuum', ru: 'вакуум для миксера и литья' } },
    ] },
    { id: 'shakl', name: { uz: 'Shakl berish va payka', ru: 'Формовка и пайка' }, roles: [
      { id: 'vals', types: 'kichik quyish zavod', opts: [190, 192, 116], def: { zavod: 116, quyish: 192 }, name: { uz: 'Valsovka (vals)', ru: 'Вальцы' }, why: { uz: 'sim va list yasash', ru: 'прокат проволоки и листа' } },
      { id: 'press', types: 'zavod', opts: [96], name: { uz: 'Press', ru: 'Пресс' }, why: { uz: 'shtamplash va seriya', ru: 'штамповка и серия' } },
      { id: 'lazer', types: 'kichik quyish zavod', opts: [301, 412, 423], def: { quyish: 412, zavod: 423 }, name: { uz: 'Lazer payka', ru: 'Лазерная пайка' }, why: { uz: 'toshga tegmasdan aniq payka', ru: 'точная пайка без нагрева камней' } },
      { id: 'chang', types: 'kichik quyish zavod', opts: [171, 170], def: { zavod: 170 }, name: { uz: 'Chang va tutun tortgich', ru: 'Дымоуловитель' }, why: { uz: 'ustaning sog‘lig‘i uchun', ru: 'для здоровья мастера' } },
    ] },
    { id: 'pardoz', name: { uz: 'Pardoz va tozalash', ru: 'Финишная обработка' }, roles: [
      { id: 'galtovka', types: 'kichik quyish zavod', opts: [121, 240, 391, 449], def: { quyish: 240, zavod: 391 }, name: { uz: 'Galtovka', ru: 'Галтовка' }, why: { uz: 'yuzlab buyumni birdan yaltiratadi', ru: 'полирует сотни изделий разом' } },
      { id: 'polmotor', types: 'kichik quyish zavod', opts: [133, 130], name: { uz: 'Polirovka motori', ru: 'Полировочный мотор' }, why: { uz: 'oxirgi oyna yaltiroqlik', ru: 'финальный зеркальный блеск' } },
      { id: 'pasta', types: 'kichik quyish zavod', opts: [306, 290], name: { uz: 'Polirovka pastasi', ru: 'Полировочная паста' }, why: { uz: 'Menzerna (Germaniya)', ru: 'Menzerna (Германия)' } },
      { id: 'ultra', types: 'kichik quyish zavod', opts: [52, 54, 56], def: { quyish: 54, zavod: 56 }, name: { uz: 'Ultratovush vannasi', ru: 'Ультразвуковая ванна' }, why: { uz: 'pastadan va kirdan tozalash', ru: 'очистка от пасты и грязи' } },
      { id: 'bug', types: 'kichik quyish zavod', opts: [59, 61, 446], def: { quyish: 61, zavod: 446 }, name: { uz: 'Bug‘li yuvish', ru: 'Пароструйная мойка' }, why: { uz: 'yakuniy toza yaltiroqlik', ru: 'финальная чистота' } },
      { id: 'qoplama', types: 'kichik zavod', opts: [71, 70], def: { zavod: 70 }, name: { uz: 'Galvanik qoplama', ru: 'Гальваническое покрытие' }, why: { uz: 'rodiy, oltin suvi', ru: 'родирование, золочение' } },
    ] },
    { id: 'nazorat', name: { uz: 'Bezak va nazorat', ru: 'Декор и контроль' }, roles: [
      { id: 'gravir', types: 'quyish zavod', opts: [176, 175, 400], def: { zavod: 175 }, name: { uz: 'Lazer gravirovka', ru: 'Лазерная гравировка' }, why: { uz: 'proba, logo va yozuvlar', ru: 'проба, логотип, надписи' } },
      { id: 'tester', types: 'kichik quyish', opts: [441, 440], name: { uz: 'Olmos testeri', ru: 'Тестер бриллиантов' }, why: { uz: 'toshni bir soniyada tekshirish', ru: 'проверка камня за секунду' } },
      { id: 'analizator', types: 'zavod', opts: [403, 447, 402], name: { uz: 'Metall analizatori', ru: 'Анализатор металла' }, why: { uz: 'probani buzmasdan aniqlash', ru: 'проба без повреждения изделия' } },
      { id: 'affinaj', types: 'zavod', opts: [353], name: { uz: 'Affinaj qurilmasi', ru: 'Установка аффинажа' }, why: { uz: 'qirindidan toza metall olish', ru: 'чистый металл из лома и опилок' } },
    ] },
  ],
  t: {
    uz: {
      nav: 'Ustaxona yig‘ish', title: 'Ustaxonangizni yig‘ing',
      lead: 'Ustaxona turini tanlang — kerakli uskunalar ro‘yxati tayyor. Keraksizini olib tashlang, modelini almashtiring va ro‘yxatni bizga yuboring: narxi va mavjudligini aytamiz.',
      step1: 'Qanday ustaxona?', step2: 'Uskunalar ro‘yxati', items: 'ta uskuna', other: 'Variantlar', open: 'Batafsil', include: 'Ro‘yxatda',
      listTitle: 'Sizning ro‘yxatingiz', jump: 'Ro‘yxatni yuborish', empty: 'Ro‘yxat bo‘sh — kamida bitta uskunani belgilang.',
      send: 'Telegram orqali yuborish', sendHint: 'Telegram ochiladi — STARMIX chatini (@starmixtools_bot) tanlang.', copy: 'Ro‘yxatni nusxalash', copied: 'Nusxalandi ✓', call: 'Qo‘ng‘iroq qilish',
      msgHead: 'Assalomu alaykum! Shu uskunalarning narxi va mavjudligini bilmoqchiman',
      homeTitle: 'Ustaxonangizni bir daqiqada yig‘ing', homeLead: 'Kichik ustaxona, quyish sexi yoki to‘liq ishlab chiqarish — turini tanlang, kerakli uskunalar ro‘yxatini oling va bizga yuboring.', homeCta: 'Ro‘yxatni tuzish',
      desc: 'Zargarlik ustaxonasi uchun uskunalar ro‘yxatini tuzing: kichik ustaxona, quyish sexi yoki ishlab chiqarish. STARMIX katalogidagi haqiqiy uskunalar.',
    },
    ru: {
      nav: 'Собрать мастерскую', title: 'Соберите свою мастерскую',
      lead: 'Выберите тип мастерской — список оборудования готов. Уберите лишнее, поменяйте модели и отправьте список нам: подскажем цену и наличие.',
      step1: 'Какая мастерская?', step2: 'Список оборудования', items: 'позиций', other: 'Варианты', open: 'Подробнее', include: 'В списке',
      listTitle: 'Ваш список', jump: 'Отправить список', empty: 'Список пуст — отметьте хотя бы одну позицию.',
      send: 'Отправить в Telegram', sendHint: 'Откроется Telegram — выберите чат STARMIX (@starmixtools_bot).', copy: 'Скопировать список', copied: 'Скопировано ✓', call: 'Позвонить',
      msgHead: 'Здравствуйте! Хочу узнать цену и наличие этого оборудования',
      homeTitle: 'Соберите мастерскую за минуту', homeLead: 'Небольшая мастерская, литейный участок или полный цикл — выберите тип, получите список оборудования и отправьте его нам.', homeCta: 'Составить список',
      desc: 'Составьте список оборудования для ювелирной мастерской: небольшая мастерская, литейный участок или производство. Реальное оборудование из каталога STARMIX.',
    },
  },
};

// 3D ko'rinish (Sketchfab, CC BY — muallif ko'rsatilishi shart)
export const MODELS3D = {
  t: {
    uz: { title: 'Uskunani 3D’da aylantirib ko‘ring', lead: 'Sichqoncha yoki barmoq bilan aylantiring, yaqinlashtiring.', load: '3D model yuklanmoqda…', play: '3D’da aylantirish', open: 'Katalogda ko‘rish', build: 'Ustaxona yig‘uvchiga o‘tish', credit: '3D model' },
    ru: { title: 'Покрутите оборудование в 3D', lead: 'Вращайте мышкой или пальцем, приближайте.', load: 'Загружаем 3D-модель…', play: 'Покрутить в 3D', open: 'Смотреть в каталоге', build: 'Открыть конструктор мастерской', credit: '3D-модель' },
  },
  items: [
    { id: 'mikroskop', file: '3d/mikroskop.glb', poster: 'img/3d/mikroskop.webp', product: 136, name: { uz: 'Stereo mikroskop', ru: 'Стереомикроскоп' }, note: { uz: 'Toshlarni o‘rnatish, gravirovka va sifat nazorati uchun.', ru: 'Для закрепки камней, гравировки и контроля качества.' }, credit: { title: 'Stereo Microscope', author: 'Touati_Fellouh', url: 'https://sketchfab.com/3d-models/stereo-microscope-9d9b102e11334a42bbe8e7901285e111' } },
    { id: 'uzuk', file: '3d/uzuk.glb', poster: 'img/3d/uzuk.webp', name: { uz: 'Brilliantli uzuk', ru: 'Кольцо с бриллиантом' }, note: { uz: 'Shunday buyum uchun qaysi uskunalar kerak — ustaxona yig‘uvchida.', ru: 'Какое оборудование нужно для такого изделия — в конструкторе мастерской.' }, credit: { title: 'Ring, Gold with Diamond', author: 'LucasNeves', url: 'https://sketchfab.com/3d-models/ring-gold-with-diamond-5a03949eea904d6989f87aaf5d172722' } },
  ],
};
