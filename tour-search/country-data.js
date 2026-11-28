(function () {
  'use strict';

  const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&fm=jpg`;

  window.TURON_COUNTRIES = {
    maldives: {
      code: 'maldives',
      heroImg: U('1590523277543-a94d2e4eb00b', 1200),
      ru: {
        name: 'Мальдивы',
        heading: 'Туры на Мальдивы из Ташкента',
        lead: 'Архипелаг в Индийском океане, где один остров — это один резорт с приватным пляжем и домашним рифом. Подбираем перелёт, трансфер катером или гидросамолётом и оптимальный план питания.',
        facts: [
          { k: 'Виза (гражданам РУз)', v: 'Бесплатно по прилёту до 30 дней' },
          { k: 'Перелёт из Ташкента', v: '~6 ч прямой или со стыковкой' },
          { k: 'Лучший сезон', v: 'Ноябрь — апрель (+29…+31 °C)' },
          { k: 'Время и валюта', v: 'UTC+5 (как в Ташкенте) · USD' }
        ],
        resortsTitle: 'Какой формат отдыха выбрать',
        resorts: [
          {
            name: 'Резорты 5* с виллами над водой',
            tag: 'Медовый месяц и уединение',
            desc: 'Приватные лагуны, прямой спуск в океан с террасы и высокий уровень гастрономии. Идеально для пар и особых дат.',
            img: U('1620065487644-1080510335f5', 700),
            filters: { stars: 5 },
            cta: 'Отели 5* на Мальдивах →'
          },
          {
            name: 'Семейные острова «Всё включено»',
            tag: 'С детьми без лишних трат',
            desc: 'Пологий песчаный вход, детские клубы и понятный бюджет: питание и напитки на острове уже включены в пакет.',
            img: U('1514282401047-d79a71a590e8', 700),
            filters: { meal: 'AI' },
            cta: 'Туры All Inclusive →'
          },
          {
            name: 'Уютные острова 4* рядом с Мале',
            tag: 'Быстрый трансфер на катере',
            desc: '20–45 минут на скоростном катере от аэропорта без дорогого гидросамолёта. Те же белоснежные пляжи и рифы за разумный бюджет.',
            img: U('1573843981267-be1999ff37cd', 700),
            filters: { stars: 4 },
            cta: 'Смотреть отели 4* →'
          }
        ],
        seasons: [
          { name: 'Зима (дек — фев)', temp: '+30 °C · вода +28 °C', note: 'Пик сухого сезона, спокойный океан и максимум солнца.' },
          { name: 'Весна (мар — май)', temp: '+31 °C · вода +29 °C', note: 'Отличная погода до конца апреля, с мая падают цены.' },
          { name: 'Лето (июн — авг)', temp: '+30 °C · вода +28 °C', note: 'Краткие тропические дожди, зато скидки на резорты 5* до 30–40%.' },
          { name: 'Осень (сен — ноя)', temp: '+29 °C · вода +28 °C', note: 'С конца октября возвращается сухой сезон, комфортный снорклинг.' }
        ],
        tips: [
          { t: 'Въезд без визы заранее', d: 'Гражданам Узбекистана штамп на 30 дней ставят бесплатно в аэропорту Мале. За 96 часов до вылета заполняется онлайн-декларация IMUGA — помогаем с оформлением.' },
          { t: 'Обращайте внимание на тип трансфера', d: 'До ближних атоллов везёт катер (20–50 мин, дешевле), до дальних — гидросамолёт или внутренний рейс. Мы всегда считаем финальную цену с трансфером.' },
          { t: 'Выгоднее брать HB, FB или All Inclusive', d: 'На острове-резорте нет посторонних кафе, поэтому завтраки (BB) часто обходятся дороже на месте, чем сразу взять полупансион или «всё включено».' },
          { t: 'Разницы во времени нет', d: 'На Мальдивах тот же часовой пояс UTC+5, что в Ташкенте — нет акклиматизации и сбоя режима даже с маленькими детьми.' }
        ]
      },
      uz: {
        name: 'Maldiv orollari',
        heading: 'Toshkentdan Maldiv orollariga turlar',
        lead: 'Hind okeanidagi arxipelag: har bir orol — xususiy plyajli rezort va jonli marjon rifi. Parvoz, kater yoki gidrosamolyot transferi va qulay ovqatlanish rejasini birga tanlaymiz.',
        facts: [
          { k: 'Viza (O‘zbekiston fuqarolari)', v: 'Yetib borganda 30 kungacha bepul' },
          { k: 'Toshkentdan parvoz', v: '~6 soat to‘g‘ridan-to‘g‘ri yoki ulanish bilan' },
          { k: 'Eng yaxshi mavsum', v: 'Noyabr — aprel (+29…+31 °C)' },
          { k: 'Vaqt va valyuta', v: 'UTC+5 (Toshkent bilan bir xil) · USD' }
        ],
        resortsTitle: 'Qaysi dam olish formatini tanlash kerak',
        resorts: [
          {
            name: 'Suv ustidagi villali 5* rezortlar',
            tag: 'Asal oyi va sokinlik',
            desc: 'Xususiy lagunalar, terrasadanoq okeanga tushish va yuqori darajadagi restoranlar. Juftliklar uchun ideal.',
            img: U('1620065487644-1080510335f5', 700),
            filters: { stars: 5 },
            cta: '5* mehmonxonalarni ko‘rish →'
          },
          {
            name: 'Oilaviy «All Inclusive» orollari',
            tag: 'Bolalar bilan qulay byudjet',
            desc: 'Yumshoq qumli plyaj, bolalar klublari va oldindan aniq xarajat: ovqatlanish va ichimliklar paketga kiradi.',
            img: U('1514282401047-d79a71a590e8', 700),
            filters: { meal: 'AI' },
            cta: 'All Inclusive turlar →'
          },
          {
            name: 'Male yaqinidagi 4* orollar',
            tag: 'Tezkor kater transferi',
            desc: 'Aeroportdan 20–45 daqiqada tezyurar katerda yetib borasiz — qimmat gidrosamolyotsiz ham o‘sha oppoq plyajlar.',
            img: U('1573843981267-be1999ff37cd', 700),
            filters: { stars: 4 },
            cta: '4* mehmonxonalarni ko‘rish →'
          }
        ],
        seasons: [
          { name: 'Qish (dek — fev)', temp: '+30 °C · suv +28 °C', note: 'Quruq mavsum cho‘qqisi, sokin okean va quyoshli ob-havo.' },
          { name: 'Bahor (mar — may)', temp: '+31 °C · suv +29 °C', note: 'Aprel oxirigacha zo‘r ob-havo, maydan narxlar pasayadi.' },
          { name: 'Yoz (iyun — avg)', temp: '+30 °C · suv +28 °C', note: 'Qisqa yomg‘irlar bo‘lishi mumkin, lekin 5* rezortlarda katta chegirmalar.' },
          { name: 'Kuz (sen — noy)', temp: '+29 °C · suv +28 °C', note: 'Oktabr oxiridan quruq mavsum boshlanadi.' }
        ],
        tips: [
          { t: 'Oldindan viza shart emas', d: 'O‘zbekiston fuqarolariga Male aeroportida 30 kungacha bepul shtamp qo‘yiladi. Uchishdan oldin IMUGA deklaratsiyasini to‘ldirishda yordam beramiz.' },
          { t: 'Transfer turini hisobga oling', d: 'Yaqin atollarga kater (arzonroq), uzoqlariga gidrosamolyot qatnaydi. Biz har doim transfer bilan yakuniy narxni hisoblaymiz.' },
          { t: 'HB, FB yoki All Inclusive qulayroq', d: 'Orol-rezortda tashqi kafe bo‘lmaydi, shuning uchun yarim pansion yoki «barchasi ichida» olish ko‘pincha foydaliroq.' },
          { t: 'Vaqt farqi yo‘q', d: 'Maldiv va Toshkent bir xil UTC+5 mintaqasida — bolalar bilan ham moslashish oson.' }
        ]
      }
    },

    uae: {
      code: 'uae',
      heroImg: U('1590273089302-ebbc53986b6e', 1200),
      ru: {
        name: 'ОАЭ',
        heading: 'Туры в ОАЭ из Ташкента',
        lead: 'Всего 3,5 часа прямого перелёта — и вы у тёплого залива. Городские отели в Дубае, спокойные пляжи Абу-Даби, семейные резорты Рас-эль-Хаймы и бюджетная Шарджа.',
        facts: [
          { k: 'Виза (гражданам РУз)', v: 'Без визы до 30 дней' },
          { k: 'Перелёт из Ташкента', v: '~3 ч 30 мин, ежедневно напрямую' },
          { k: 'Лучший сезон', v: 'Октябрь — апрель (+24…+32 °C)' },
          { k: 'Время и валюта', v: '−1 ч от Ташкента · AED / USD' }
        ],
        resortsTitle: 'Какой эмират выбрать',
        resorts: [
          {
            name: 'Дубай',
            tag: 'Мегаполис, пляжи и шопинг',
            desc: 'Марина, Пальма Джумейра и Даунтаун: небоскрёбы, крупнейшие моллы, аквапарки и рестораны со всего мира.',
            img: U('1512453979798-5ea266f8880c', 700),
            filters: { resorts: ['Дубай'] },
            cta: 'Отели в Дубае →'
          },
          {
            name: 'Абу-Даби',
            tag: 'Семьи, парки и пляжи Саадият',
            desc: 'Белоснежный песок острова Саадият, Лувр, мечеть шейха Зайда и парки острова Яс (Ferrari World, Warner Bros., SeaWorld).',
            img: U('1590273089302-ebbc53986b6e', 700),
            filters: { resorts: ['Абу-Даби'] },
            cta: 'Отели в Абу-Даби →'
          },
          {
            name: 'Рас-эль-Хайма',
            tag: 'Спокойный пляжный All Inclusive',
            desc: 'Просторные курортные отели 5* на первой линии с детскими клубами, зелёной территорией и ценами ниже дубайских.',
            img: U('1582672060674-bc2bd808a8b5', 700),
            filters: { resorts: ['Рас-эль-Хайма'] },
            cta: 'Отели в Рас-эль-Хайме →'
          },
          {
            name: 'Шарджа',
            tag: 'Выгодные цены в 20 мин от Дубая',
            desc: 'Хорошие пляжные отели 4*–5* по ощутимо более низкой цене, при этом до центра Дубая легко доехать на такси или трансфере.',
            img: U('1690812331387-f6eff3c2aa18', 700),
            filters: { resorts: ['Шарджа'] },
            cta: 'Отели в Шардже →'
          }
        ],
        seasons: [
          { name: 'Зима (дек — фев)', temp: '+24…+26 °C · вода +21 °C', note: 'Идеально для прогулок, парков и шопинга; бассейны с подогревом.' },
          { name: 'Весна (мар — май)', temp: '+28…+35 °C · вода +25 °C', note: 'Тёплое море и комфортное солнце, высокий пляжный сезон.' },
          { name: 'Лето (июн — авг)', temp: '+40…+43 °C · вода +32 °C', note: 'Очень жарко днём, но максимальные скидки на отели 5* и моллы.' },
          { name: 'Осень (сен — ноя)', temp: '+30…+36 °C · вода +28 °C', note: 'С середины октября начинается самый комфортный бархатный сезон.' }
        ],
        tips: [
          { t: 'Без визы для граждан РУз', d: 'С 2024 года граждане Узбекистана въезжают в ОАЭ без визы на срок до 30 дней — нужен действующий загранпаспорт (срок действия от 6 месяцев).' },
          { t: 'Туристический налог Tourism Dirham', d: 'В Дубае и Рас-эль-Хайме при заселении оплачивается городской сбор (обычно 10–20 AED за номер в сутки) — предупреждаем о сумме заранее.' },
          { t: 'Городской vs пляжный отель', d: 'Городские отели в Аль-Барше или Дейре стоят заметно дешевле и часто возят гостей бесплатным шаттлом на пляж и в моллы.' },
          { t: 'Удобно даже на 4–5 ночей', d: 'Короткий прямой перелёт из Ташкента позволяет слетать в ОАЭ даже на длинные выходные или школьные каникулы.' }
        ]
      },
      uz: {
        name: 'BAA',
        heading: 'Toshkentdan BAAga turlar',
        lead: 'Atigi 3,5 soatlik to‘g‘ridan-to‘g‘ri parvoz — va siz iliq dengiz bo‘yidasiz. Dubay shahar mehmonxonalari, Abu-Dabi plyajlari, oilaviy Ras-al-Xayma va hamyonbop Sharja.',
        facts: [
          { k: 'Viza (O‘zbekiston fuqarolari)', v: '30 kungacha vizasiz' },
          { k: 'Toshkentdan parvoz', v: '~3 soat 30 daqiqa, har kuni' },
          { k: 'Eng yaxshi mavsum', v: 'Oktabr — aprel (+24…+32 °C)' },
          { k: 'Vaqt va valyuta', v: 'Toshkentdan −1 soat · AED / USD' }
        ],
        resortsTitle: 'Qaysi amirlikni tanlash kerak',
        resorts: [
          {
            name: 'Dubay',
            tag: 'Megapolis, plyajlar va shoping',
            desc: 'Marina, Palma Jumeyra va Dauntaun: osmono‘par binolar, yirik mollar, akvaparklar va restoranlar.',
            img: U('1512453979798-5ea266f8880c', 700),
            filters: { resorts: ['Дубай'] },
            cta: 'Dubay mehmonxonalari →'
          },
          {
            name: 'Abu-Dabi',
            tag: 'Oilalar, bog‘lar va Saadiyat plyaji',
            desc: 'Saadiyat orolining oppoq qumi, Luvr, Shayx Zayd masjidi va Yas istirohat bog‘lari (Ferrari World, SeaWorld).',
            img: U('1590273089302-ebbc53986b6e', 700),
            filters: { resorts: ['Абу-Даби'] },
            cta: 'Abu-Dabi mehmonxonalari →'
          },
          {
            name: 'Ras-al-Xayma',
            tag: 'Sokin plyajli All Inclusive',
            desc: 'Birinchi qatorda bolalar klublari va yashil hududga ega keng 5* rezortlar, narxi Dubaynikidan qulayroq.',
            img: U('1582672060674-bc2bd808a8b5', 700),
            filters: { resorts: ['Рас-эль-Хайма'] },
            cta: 'Ras-al-Xayma mehmonxonalari →'
          },
          {
            name: 'Sharja',
            tag: 'Dubaydan 20 daqiqada qulay narx',
            desc: 'Ancha arzon narxdagi yaxshi 4*–5* plyaj mehmonxonalari, Dubay markaziga tez yetib borish mumkin.',
            img: U('1690812331387-f6eff3c2aa18', 700),
            filters: { resorts: ['Шарджа'] },
            cta: 'Sharja mehmonxonalari →'
          }
        ],
        seasons: [
          { name: 'Qish (dek — fev)', temp: '+24…+26 °C · suv +21 °C', note: 'Sayr, bog‘lar va shoping uchun ajoyib; basseynlar isitiladi.' },
          { name: 'Bahor (mar — may)', temp: '+28…+35 °C · suv +25 °C', note: 'Iliq dengiz va yoqimli quyosh, plyaj mavsumi.' },
          { name: 'Yoz (iyun — avg)', temp: '+40…+43 °C · suv +32 °C', note: 'Kunduzi issiq, ammo 5* mehmonxonalarda katta chegirmalar.' },
          { name: 'Kuz (sen — noy)', temp: '+30…+36 °C · suv +28 °C', note: 'Oktabr o‘rtasidan eng qulay mavsum boshlanadi.' }
        ],
        tips: [
          { t: 'O‘zbekiston fuqarolari uchun vizasiz', d: '30 kungacha vizasiz kirish — kamida 6 oy amal qiladigan xorijga chiqish pasporti kerak.' },
          { t: 'Tourism Dirham solig‘i', d: 'Dubay va Ras-al-Xaymada joylashishda kunlik shahar yig‘imi olinadi (10–20 AED) — oldindan aytib o‘tamiz.' },
          { t: 'Shahar yoki plyaj mehmonxonasi', d: 'Shahar mehmonxonalari arzonroq bo‘lib, ko‘pincha plyaj va mollarga bepul transfer beradi.' },
          { t: '4–5 tunga ham juda qulay', d: 'Qisqa to‘g‘ridan-to‘g‘ri parvoz tufayli hatto qisqa ta’tilda ham borish oson.' }
        ]
      }
    },

    thailand: {
      code: 'thailand',
      heroImg: U('1704873318644-4cd456da5fc8', 1200),
      ru: {
        name: 'Таиланд',
        heading: 'Туры в Таиланд из Ташкента',
        lead: 'Главное зимнее направление с тропическими пляжами, морскими экскурсиями на острова, свежими морепродуктами и огромным выбором отелей — от уютных 3* до вилл 5*.',
        facts: [
          { k: 'Виза (гражданам РУз)', v: 'Без визы до 60 дней (+ карта TDAC)' },
          { k: 'Перелёт из Ташкента', v: '~6 ч 30 мин напрямую на Пхукет / Бангкок' },
          { k: 'Лучший сезон', v: 'Ноябрь — апрель (Пхукет), май — сен (Самуи)' },
          { k: 'Время и валюта', v: '+2 ч к Ташкенту · THB / USD' }
        ],
        resortsTitle: 'Какой курорт Таиланда выбрать',
        resorts: [
          {
            name: 'Пхукет',
            tag: 'Лучшие пляжи и экскурсии на острова',
            desc: 'Карон и Ката для семей, Банг Тао для спокойного 5*, Патонг для активного отдыха. Удобные выезды на Пхи-Пхи и Симиланы.',
            img: U('1589394815804-964ed0be2eb5', 700),
            filters: { resorts: ['Пхукет'] },
            cta: 'Отели на Пхукете →'
          },
          {
            name: 'Паттайя',
            tag: 'Доступные цены и близость к Бангкоку',
            desc: 'Большой выбор бюджетных отелей, ночные рынки, парк Нонг Нуч, зоопарк Кхао Кхео и лодки на чистый остров Ко Лан.',
            img: U('1506665531195-3566af2b4dfa', 700),
            filters: { resorts: ['Паттайя'] },
            cta: 'Отели в Паттайе →'
          },
          {
            name: 'Самуи',
            tag: 'Идеально с мая по сентябрь',
            desc: 'Уютный зелёный остров без высоток и суеты. Когда на Пхукете волны и дожди, на Самуи сухо и спокойно.',
            img: U('1537956965359-7573183d1f57', 700),
            filters: { resorts: ['Самуи'] },
            cta: 'Отели на Самуи →'
          },
          {
            name: 'Краби',
            tag: 'Скалы, лагуны и природа',
            desc: 'Живописные известняковые утёсы, пляж Рейли и тихая атмосфера для тех, кто любит природу и морские прогулки.',
            img: U('1552465011-b4e21bf6e79a', 700),
            filters: { resorts: ['Краби'] },
            cta: 'Отели в Краби →'
          }
        ],
        seasons: [
          { name: 'Зима (дек — фев)', temp: '+30…+32 °C · вода +28 °C', note: 'Идеальный сухой сезон на Пхукете, в Краби и Паттайе.' },
          { name: 'Весна (мар — май)', temp: '+32…+34 °C · вода +29 °C', note: 'Очень тепло, в апреле тайский Новый год Сонгкран.' },
          { name: 'Лето (июн — авг)', temp: '+30 °C · вода +28 °C', note: 'На Пхукете волны и скидки; на Самуи — сухой высокий сезон.' },
          { name: 'Осень (сен — ноя)', temp: '+29…+31 °C · вода +28 °C', note: 'С ноября море на Пхукете успокаивается, старт высокого сезона.' }
        ],
        tips: [
          { t: 'Без визы до 60 дней', d: 'Гражданам Узбекистана виза не нужна. За 72 часа до прилёта заполняется бесплатная цифровая карта прибытия TDAC — присылаем инструкцию и помогаем заполнить.' },
          { t: 'В Таиланде чаще берут завтраки (BB)', d: 'Вокруг отелей множество недорогих кафе, рынков фруктов и морепродуктов — поэтому «всё включено» здесь редко нужно.' },
          { t: 'Выбирайте район Пхукета под свой ритм', d: 'Патонг — шумно и весело; Карон и Ката — чистые широкие пляжи и семьи; Банг Тао и Камала — тишина и резорты 5*.' },
          { t: 'Новые купюры USD', d: 'В обменниках Таиланда лучший курс дают за крупные купюры \$50 и \$100 нового образца без надписей и штампов.' }
        ]
      },
      uz: {
        name: 'Tailand',
        heading: 'Toshkentdan Tailandga turlar',
        lead: 'Qishki eng mashhur tropik yo‘nalish: oppoq plyajlar, orollarga dengiz sayohatlari, yangi dengiz taomlari va 3* dan 5* villalargacha keng tanlov.',
        facts: [
          { k: 'Viza (O‘zbekiston fuqarolari)', v: '60 kungacha vizasiz (+ TDAC kartasi)' },
          { k: 'Toshkentdan parvoz', v: '~6 soat 30 daqiqa (Pxuket / Bangkok)' },
          { k: 'Eng yaxshi mavsum', v: 'Noyabr — aprel (Pxuket), may — sen (Samui)' },
          { k: 'Vaqt va valyuta', v: 'Toshkentdan +2 soat · THB / USD' }
        ],
        resortsTitle: 'Tailandning qaysi kurortini tanlash kerak',
        resorts: [
          {
            name: 'Pxuket',
            tag: 'Eng yaxshi plyajlar va orollar',
            desc: 'Oilalar uchun Karon va Kata, sokin 5* uchun Bang Tao, faol dam olish uchun Patong. Pxi-Pxi va Similan yaqin.',
            img: U('1589394815804-964ed0be2eb5', 700),
            filters: { resorts: ['Пхукет'] },
            cta: 'Pxuket mehmonxonalari →'
          },
          {
            name: 'Pattaya',
            tag: 'Hamyonbop narxlar va Bangkokka yaqin',
            desc: 'Arzon mehmonxonalar, tungi bozorlar, Nong Nuch bog‘i, Kxao Kxeo hayvonot bog‘i va toza Ko Lan oroli.',
            img: U('1506665531195-3566af2b4dfa', 700),
            filters: { resorts: ['Паттайя'] },
            cta: 'Pattaya mehmonxonalari →'
          },
          {
            name: 'Samui',
            tag: 'Maydan sentabrgacha ideal',
            desc: 'Yashil va sokin orol. Pxuketda yozda to‘lqinlar bo‘lganda, Samuida ob-havo quruq va tinch bo‘ladi.',
            img: U('1537956965359-7573183d1f57', 700),
            filters: { resorts: ['Самуи'] },
            cta: 'Samui mehmonxonalari →'
          },
          {
            name: 'Krabi',
            tag: 'Qoyalar, lagunalar va tabiat',
            desc: 'Go‘zal qoyali qirg‘oqlar, Reyli plyaji va tabiatni sevuvchilar uchun sokin muhit.',
            img: U('1552465011-b4e21bf6e79a', 700),
            filters: { resorts: ['Краби'] },
            cta: 'Krabi mehmonxonalari →'
          }
        ],
        seasons: [
          { name: 'Qish (dek — fev)', temp: '+30…+32 °C · suv +28 °C', note: 'Pxuket, Krabi va Pattayada eng qulay quruq mavsum.' },
          { name: 'Bahor (mar — may)', temp: '+32…+34 °C · suv +29 °C', note: 'Juda issiq va quyoshli, aprelda Songkran bayrami.' },
          { name: 'Yoz (iyun — avg)', temp: '+30 °C · suv +28 °C', note: 'Pxuketda chegirmalar; Samuida quruq mavsum.' },
          { name: 'Kuz (sen — noy)', temp: '+29…+31 °C · suv +28 °C', note: 'Noyabrdan Pxuketda dengiz tinchlanadi.' }
        ],
        tips: [
          { t: '60 kungacha vizasiz', d: 'O‘zbekiston fuqarolari uchun viza kerak emas. Uchishdan oldin bepul TDAC raqamli kartasi to‘ldiriladi.' },
          { t: 'Nonushta (BB) olish kifoya', d: 'Mehmonxonalar atrofida arzon kafe, meva bozorlari va dengiz taomlari juda ko‘p.' },
          { t: 'Pxuket tumanini didingizga qarab tanlang', d: 'Patong — jonli hayot; Karon va Kata — oilaviy plyajlar; Bang Tao — sokin 5* rezortlar.' },
          { t: 'Yangi namunadagi USD oling', d: 'Tailand ayirboshlash shoxobchalarida \$50 va \$100 lik yangi kupyuralar yaxshiroq kursda almashtiriladi.' }
        ]
      }
    },

    turkey: {
      code: 'turkey',
      heroImg: U('1654162148114-a04db0a49616', 1200),
      ru: {
        name: 'Турция',
        heading: 'Туры в Турцию из Ташкента',
        lead: 'Лидер семейного отдыха по системе Ultra All Inclusive на Средиземном и Эгейском морях, плюс круглогодичный Стамбул для прогулок, гастрономии и шопинга.',
        blogHref: 'blog/turtsiya-viza.html',
        blogLabel: 'Читать подробные правила въезда в Турцию →',
        facts: [
          { k: 'Виза (гражданам РУз)', v: 'Без визы до 90 дней (в 180 дней)' },
          { k: 'Перелёт из Ташкента', v: '~5 ч напрямую (Анталья, Стамбул, Бодрум)' },
          { k: 'Лучший сезон', v: 'Май — октябрь (пляж), Стамбул — весь год' },
          { k: 'Время и валюта', v: '−2 ч от Ташкента · TRY / USD / EUR' }
        ],
        resortsTitle: 'Какой курорт Турции выбрать',
        resorts: [
          {
            name: 'Белек',
            tag: 'Премиальный семейный Ultra All Inclusive',
            desc: 'Широкие песчаные пляжи, сосновые рощи, большие территории отелей 5*, аквапарки и сильные детские клубы. 30–40 мин от аэропорта.',
            img: U('1676477242103-552c19a3e935', 700),
            filters: { resorts: ['Белек'] },
            cta: 'Отели в Белеке →'
          },
          {
            name: 'Кемер',
            tag: 'Горы, сосны и прозрачная вода',
            desc: 'Живописное побережье у подножия Таврских гор, галечные пляжи с кристально чистым морем и более мягкая жара летом.',
            img: U('1598977123118-4e30ba3c4f5b', 700),
            filters: { resorts: ['Кемер'] },
            cta: 'Отели в Кемере →'
          },
          {
            name: 'Стамбул',
            tag: 'Круглый год: история, Босфор и шопинг',
            desc: 'Идеален на 4–6 ночей в любое время года: Султанахмет, круизы по Босфору, гастрономия, рынки и аутлеты.',
            img: U('1524231757912-21f4fe3a7200', 700),
            filters: { resorts: ['Стамбул'] },
            cta: 'Отели в Стамбуле →'
          },
          {
            name: 'Бодрум',
            tag: 'Эгейское море и стильные бухты',
            desc: 'Белые домики, яхтенные марины, бирюзовые бухты и приятный свежий бриз даже в разгар июля и августа.',
            img: U('1654162148114-a04db0a49616', 700),
            filters: { resorts: ['Бодрум'] },
            cta: 'Отели в Бодруме →'
          }
        ],
        seasons: [
          { name: 'Зима (дек — фев)', temp: '+10…+16 °C · Стамбул / Анталья', note: 'Сезон Стамбула, Каппадокии и выгодных СПА-отелей с тёплыми бассейнами.' },
          { name: 'Весна (мар — май)', temp: '+20…+27 °C · вода +21 °C', note: 'С мая открывается полноценный пляжный сезон и идеальный Стамбул.' },
          { name: 'Лето (июн — авг)', temp: '+31…+36 °C · вода +27 °C', note: 'Главный семейный пляжный сезон, работают все аквапарки и концерты.' },
          { name: 'Осень (сен — ноя)', temp: '+23…+30 °C · вода +25 °C', note: 'Бархатный сезон в сентябре–октябре: тёплое море без палящей жары.' }
        ],
        tips: [
          { t: 'Без визы до 90 дней', d: 'Граждане Узбекистана могут находиться в Турции без визы до 90 дней за каждые 180 дней — достаточно загранпаспорта.' },
          { t: 'Раннее бронирование экономит 20–30%', d: 'Топовые семейные отели Белека, Кемера и Сиде разбирают за 2–3 месяца до лета — выгоднее бронировать заранее.' },
          { t: 'Пляж: песок или галька', d: 'За пологим песком для малышей — в Белек, Сиде и Лару (Анталья); за горными видами и прозрачной водой — в Кемер и Фетхие.' },
          { t: 'Зимой тоже есть зачем лететь', d: 'С ноября по апрель прямые рейсы в Стамбул и Анталью стоят заметно дешевле, а в 5* Антальи работают подогреваемые бассейны и хамамы.' }
        ]
      },
      uz: {
        name: 'Turkiya',
        heading: 'Toshkentdan Turkiyaga turlar',
        lead: 'O‘rta yer va Egey dengizlarida oilaviy Ultra All Inclusive yetakchisi hamda yil bo‘yi sayr, gastronomiya va shoping uchun betakror Istanbul.',
        blogHref: 'blog/turtsiya-viza-uz.html',
        blogLabel: 'Turkiyaga kirish qoidalari haqida batafsil →',
        facts: [
          { k: 'Viza (O‘zbekiston fuqarolari)', v: '180 kunda 90 kungacha vizasiz' },
          { k: 'Toshkentdan parvoz', v: '~5 soat (Antaliya, Istanbul, Bodrum)' },
          { k: 'Eng yaxshi mavsum', v: 'May — oktabr (plyaj), Istanbul — yil bo‘yi' },
          { k: 'Vaqt va valyuta', v: 'Toshkentdan −2 soat · TRY / USD / EUR' }
        ],
        resortsTitle: 'Turkiyaning qaysi kurortini tanlash kerak',
        resorts: [
          {
            name: 'Belek',
            tag: 'Oilaviy premium Ultra All Inclusive',
            desc: 'Keng qumli plyajlar, qarag‘ayzorlar, katta 5* mehmonxonalar, akvaparklar va kuchli bolalar klublari.',
            img: U('1676477242103-552c19a3e935', 700),
            filters: { resorts: ['Белек'] },
            cta: 'Belek mehmonxonalari →'
          },
          {
            name: 'Kemer',
            tag: 'Tog‘lar, qarag‘aylar va tiniq suv',
            desc: 'Tavr tog‘lari etagidagi go‘zal qirg‘oq, shaffof dengiz va yozda yumshoqroq havo.',
            img: U('1598977123118-4e30ba3c4f5b', 700),
            filters: { resorts: ['Кемер'] },
            cta: 'Kemer mehmonxonalari →'
          },
          {
            name: 'Istanbul',
            tag: 'Yil bo‘yi: tarix, Bosfor va shoping',
            desc: 'Istalgan faslda 4–6 tunga ideal: Sultonahmad, Bosfor sayri, turk oshxonasi va yirik savdo markazlari.',
            img: U('1524231757912-21f4fe3a7200', 700),
            filters: { resorts: ['Стамбул'] },
            cta: 'Istanbul mehmonxonalari →'
          },
          {
            name: 'Bodrum',
            tag: 'Egey dengizi va go‘zal ko‘rfazlar',
            desc: 'Oppoq uylar, yaxtalar, firuza ko‘rfazlar va iyul–avgustda ham salqin dengiz shabadasi.',
            img: U('1654162148114-a04db0a49616', 700),
            filters: { resorts: ['Бодрум'] },
            cta: 'Bodrum mehmonxonalari →'
          }
        ],
        seasons: [
          { name: 'Qish (dek — fev)', temp: '+10…+16 °C', note: 'Istanbul, Kapadokiya va isitiladigan basseynli SPA-mehmonxonalar mavsumi.' },
          { name: 'Bahor (mar — may)', temp: '+20…+27 °C · suv +21 °C', note: 'Maydan plyaj mavsumi ochiladi, Istanbulda ajoyib ob-havo.' },
          { name: 'Yoz (iyun — avg)', temp: '+31…+36 °C · suv +27 °C', note: 'Asosiy oilaviy plyaj mavsumi, barcha akvaparklar ishlaydi.' },
          { name: 'Kuz (sen — noy)', temp: '+23…+30 °C · suv +25 °C', note: 'Sentabr–oktabrda dengiz iliq, jazirama issiq yo‘q.' }
        ],
        tips: [
          { t: '90 kungacha vizasiz', d: 'O‘zbekiston fuqarolari 180 kun ichida 90 kungacha vizasiz bo‘lishi mumkin — pasport kifoya.' },
          { t: 'Erta bron qilish 20–30% tejaydi', d: 'Belek va Kemerdagi eng yaxshi oilaviy mehmonxonalar yozdan 2–3 oy oldin to‘lib qoladi.' },
          { t: 'Qum yoki shag‘al plyaj', d: 'Kichik bolalar uchun yumshoq qum — Belek, Side va Lara; tog‘ manzarasi va tiniq suv — Kemer.' },
          { t: 'Qishda ham qulay', d: 'Noyabrdan aprelgacha Istanbul va Antaliyaga reyslar ancha arzon bo‘ladi.' }
        ]
      }
    },

    egypt: {
      code: 'egypt',
      heroImg: U('1642012609270-71e97d38e602', 1200),
      ru: {
        name: 'Египет',
        heading: 'Туры в Египет из Ташкента',
        lead: 'Тёплое Красное море круглый год, живые коралловые рифы прямо у пляжа отеля и один из самых доступных форматов отдыха по системе All Inclusive.',
        facts: [
          { k: 'Виза (гражданам РУз)', v: 'Шарм: «Синайский штамп» 15 дн. / виза' },
          { k: 'Перелёт из Ташкента', v: '~5 ч 30 мин прямым чартером в Шарм' },
          { k: 'Лучший сезон', v: 'Октябрь — май (зимой море +23…+25 °C)' },
          { k: 'Время и валюта', v: '−3 ч от Ташкента · EGP / USD' }
        ],
        resortsTitle: 'Какой курорт Египта выбрать',
        resorts: [
          {
            name: 'Шарм-эль-Шейх',
            tag: 'Прямые рейсы из Ташкента и рифы',
            desc: 'Главный курорт Синая: безветренные бухты (Наама-Бей, Шаркс-Бей, Хадаба), кораллы у берега и живой центр Soho Square.',
            img: U('1665643956022-ee053e925743', 700),
            filters: { resorts: ['Шарм-эль-Шейх'] },
            cta: 'Отели в Шарм-эль-Шейхе →'
          },
          {
            name: 'Хургада',
            tag: 'Пологий песчаный вход для детей',
            desc: 'Широкие песчаные пляжи без длинных понтонов, большие аквапарки и удобный выезд на экскурсии в Луксор и Каир.',
            img: U('1642012609270-71e97d38e602', 700),
            filters: { resorts: ['Хургада'] },
            cta: 'Отели в Хургаде →'
          },
          {
            name: 'Макади Бей',
            tag: 'Спокойные закрытые резорты 5*',
            desc: 'Уютная бухта к югу от Хургады с хорошим сервисом, чистым рифом и отелями для тихого семейного отдыха.',
            img: U('1539768942893-daf53e448371', 700),
            filters: { resorts: ['Макади Бей'] },
            cta: 'Отели в Макади Бей →'
          }
        ],
        seasons: [
          { name: 'Зима (дек — фев)', temp: '+22…+25 °C · вода +23 °C', note: 'Выбирайте безветренные бухты Шарма (Наама, Шаркс, Хадаба) и тёплый бассейн.' },
          { name: 'Весна (мар — май)', temp: '+27…+32 °C · вода +25 °C', note: 'Один из лучших периодов года: тепло, сухо и комфортное море.' },
          { name: 'Лето (июн — авг)', temp: '+36…+40 °C · вода +28 °C', note: 'Сухая жара переносится легче тропиков, но на солнце жарко днём.' },
          { name: 'Осень (сен — ноя)', temp: '+28…+34 °C · вода +27 °C', note: 'Идеальный бархатный сезон — самое тёплое море и мягкое солнце.' }
        ],
        tips: [
          { t: 'Синайский штамп vs виза', d: 'При прилёте в Шарм-эль-Шейх до 15 дней ставят бесплатный «Синайский штамп» (без выезда с полуострова). Для Каира/Хургады подскажем актуальные правила визы.' },
          { t: 'Зимой важна правильная бухта', d: 'В Набк-Бей зимой ветрено, а в Наама-Бей, Шаркс-Бей и Рас-Ум-эль-Сид (Хадаба) тихо и тепло — подбираем отель с учётом ветров.' },
          { t: 'Понтон или песок', d: 'В Шарме много отелей с коралловым рифом и заходом с понтона (берите маску!). Если едете с малышом — подберём отель с расчищенной песчаной лагуной.' },
          { t: 'Экскурсии в пустыню и Рас-Мохаммед', d: 'Морские прогулки к Белому острову и сафари на квадроциклах — главные впечатления помимо пляжа.' }
        ]
      },
      uz: {
        name: 'Misr',
        heading: 'Toshkentdan Misrga turlar',
        lead: 'Yil bo‘yi iliq Qizil dengiz, mehmonxona plyajidayoq jonli marjon riflari va eng hamyonbop All Inclusive dam olish formatlaridan biri.',
        facts: [
          { k: 'Viza (O‘zbekiston fuqarolari)', v: 'Sharm: 15 kunlik Sinay shtampi / viza' },
          { k: 'Toshkentdan parvoz', v: '~5 soat 30 daqiqa to‘g‘ridan-to‘g‘ri Sharmga' },
          { k: 'Eng yaxshi mavsum', v: 'Oktabr — may (qishda dengiz +23…+25 °C)' },
          { k: 'Vaqt va valyuta', v: 'Toshkentdan −3 soat · EGP / USD' }
        ],
        resortsTitle: 'Misrning qaysi kurortini tanlash kerak',
        resorts: [
          {
            name: 'Sharm al-Shayx',
            tag: 'Toshkentdan to‘g‘ridan-to‘g‘ri reys va riflar',
            desc: 'Sinayning bosh kurorti: shamolsiz ko‘rfazlar (Naama-Bey, Sharks-Bey, Xadaba), marjonlar va Soho Square.',
            img: U('1665643956022-ee053e925743', 700),
            filters: { resorts: ['Шарм-эль-Шейх'] },
            cta: 'Sharm al-Shayx mehmonxonalari →'
          },
          {
            name: 'Hurgada',
            tag: 'Bolalar uchun yumshoq qumli plyaj',
            desc: 'Pontonsiz keng qumli plyajlar, katta akvaparklar hamda Luksor va Qohiraga ekskursiyalar.',
            img: U('1642012609270-71e97d38e602', 700),
            filters: { resorts: ['Хургада'] },
            cta: 'Hurgada mehmonxonalari →'
          },
          {
            name: 'Makadi Bey',
            tag: 'Sokin oilaviy 5* rezortlar',
            desc: 'Hurgada janubidagi shinam ko‘rfaz: yaxshi xizmat, toza rif va osoyishta oilaviy muhit.',
            img: U('1539768942893-daf53e448371', 700),
            filters: { resorts: ['Макади Бей'] },
            cta: 'Makadi Bey mehmonxonalari →'
          }
        ],
        seasons: [
          { name: 'Qish (dek — fev)', temp: '+22…+25 °C · suv +23 °C', note: 'Sharmning shamolsiz ko‘rfazlari va isitiladigan basseynli mehmonxonalarni tanlang.' },
          { name: 'Bahor (mar — may)', temp: '+27…+32 °C · suv +25 °C', note: 'Eng yaxshi mavsumlardan biri: iliq, quruq va yoqimli dengiz.' },
          { name: 'Yoz (iyun — avg)', temp: '+36…+40 °C · suv +28 °C', note: 'Quruq issiq, kunduzi soyada dam olish ma’qul.' },
          { name: 'Kuz (sen — noy)', temp: '+28…+34 °C · suv +27 °C', note: 'Dengiz eng iliq va quyosh yumshoq bo‘ladigan davr.' }
        ],
        tips: [
          { t: 'Sinay shtampi va viza', d: 'Sharm al-Shayxda 15 kungacha bepul Sinay shtampi qo‘yiladi (Sinay doirasida). Qohira/Hurgada uchun vizada yordam beramiz.' },
          { t: 'Qishda ko‘rfaz muhim', d: 'Nabk-Beyda qishda shamol bo‘ladi, Naama-Bey, Sharks-Bey va Xadaba esa iliq va sokin.' },
          { t: 'Ponton yoki qumli kirish', d: 'Sharmda marjon riflari ko‘p (maska oling!). Kichik bolalar uchun qumli lagunali mehmonxona tanlab beramiz.' },
          { t: 'Sahro va Ras-Muhammad', d: 'Oq orolga dengiz sayri va kvadrotsiklda safari — eng yorqin taassurotlar.' }
        ]
      }
    },

    vietnam: {
      code: 'vietnam',
      heroImg: U('1559627717-bdb2d005a87e', 1200),
      ru: {
        name: 'Вьетнам',
        heading: 'Туры во Вьетнам из Ташкента',
        lead: 'Белоснежные пляжи, новые современные отели 5* по разумной цене, парки развлечений VinWonders, свежайшие морепродукты и прямые чартеры из Ташкента.',
        facts: [
          { k: 'Виза (гражданам РУз)', v: 'Фукуок — без визы 30 дн. · Нячанг — e-Visa' },
          { k: 'Перелёт из Ташкента', v: '~6 ч 30 мин напрямую (Фукуок, Нячанг)' },
          { k: 'Лучший сезон', v: 'Фукуок: ноя — апр · Нячанг: фев — сен' },
          { k: 'Время и валюта', v: '+2 ч к Ташкенту · VND / USD' }
        ],
        resortsTitle: 'Какой курорт Вьетнама выбрать',
        resorts: [
          {
            name: 'Фукуок',
            tag: 'Без визы до 30 дней · зима — весна',
            desc: 'Тропический остров с мягким белым песком, закатами, крупнейшим сафари-парком, VinWonders и самой длинной канатной дорогой над морем.',
            img: U('1732243395944-cb3ff9311091', 700),
            filters: { resorts: ['Фукуок'] },
            cta: 'Отели на Фукуоке →'
          },
          {
            name: 'Нячанг',
            tag: 'Городской ритм, СПА и Vinpearl · лето',
            desc: 'Оживлённая набережная, десятки кафе с морепродуктами, грязелечебницы, остров развлечений VinWonders и отличный выбор отелей 4*–5*.',
            img: U('1559627717-bdb2d005a87e', 700),
            filters: { resorts: ['Нячанг'] },
            cta: 'Отели в Нячанге →'
          },
          {
            name: 'Камрань',
            tag: 'Новые пляжные резорты 5* у аэропорта',
            desc: '10–15 минут от аэропорта, пустынные широкие пляжи и свежие отели мировых сетей (Movenpick, Radisson, Alma, Selectum) для спокойного отдыха.',
            img: U('1528127269322-539801943592', 700),
            filters: { resorts: ['Камрань'] },
            cta: 'Отели в Камрани →'
          }
        ],
        seasons: [
          { name: 'Зима (дек — фев)', temp: '+28…+30 °C (Фукуок)', note: 'Пик идеальной сухой погоды на Фукуоке; в Нячанге возможны волны.' },
          { name: 'Весна (мар — май)', temp: '+30…+32 °C · вода +28 °C', note: 'Отличная погода и на Фукуоке (до апреля), и в Нячанге/Камрани.' },
          { name: 'Лето (июн — авг)', temp: '+31…+33 °C (Нячанг)', note: 'Лучшее время для Нячанга и Камрани: спокойное чистое море.' },
          { name: 'Осень (сен — ноя)', temp: '+28…+30 °C', note: 'Переходный сезон; с ноября снова стартует сухой сезон на Фукуоке.' }
        ],
        tips: [
          { t: 'Фукуок без визы, Нячанг — e-Visa', d: 'При прямом перелёте на Фукуок виза до 30 дней не нужна. Для Нячанга и материка оформляем электронную визу (e-Visa) вместе с туром.' },
          { t: 'Можно отдыхать круглый год', d: 'Зимой и весной летим на Фукуок, весной и летом — в Нячанг и Камрань, всегда попадая в сухой сезон.' },
          { t: 'Отличное соотношение цены 5*', d: 'Новые виллы и 5* отели во Вьетнаме часто стоят на 25–40% дешевле аналогов в ОАЭ или на Мальдивах.' },
          { t: 'С детьми — в VinWonders и сафари', d: 'Парки развлечений Vinpearl на Фукуоке и в Нячанге — одни из лучших в Юго-Восточной Азии.' }
        ]
      },
      uz: {
        name: 'Vetnam',
        heading: 'Toshkentdan Vetnamga turlar',
        lead: 'Oppoq plyajlar, qulay narxdagi yangi 5* mehmonxonalar, VinWonders istirohat bog‘lari, yangi dengiz taomlari va Toshkentdan to‘g‘ridan-to‘g‘ri charterlar.',
        facts: [
          { k: 'Viza (O‘zbekiston fuqarolari)', v: 'Fukuok — 30 kun vizasiz · Nyachang — e-Visa' },
          { k: 'Toshkentdan parvoz', v: '~6 soat 30 daqiqa (Fukuok, Nyachang)' },
          { k: 'Eng yaxshi mavsum', v: 'Fukuok: noy — apr · Nyachang: fev — sen' },
          { k: 'Vaqt va valyuta', v: 'Toshkentdan +2 soat · VND / USD' }
        ],
        resortsTitle: 'Vetnamning qaysi kurortini tanlash kerak',
        resorts: [
          {
            name: 'Fukuok',
            tag: '30 kungacha vizasiz · qish — bahor',
            desc: 'Oppoq qumli tropik orol, safari-park, VinWonders bog‘i va dengiz ustidagi eng uzun kanat yo‘li.',
            img: U('1732243395944-cb3ff9311091', 700),
            filters: { resorts: ['Фукуок'] },
            cta: 'Fukuok mehmonxonalari →'
          },
          {
            name: 'Nyachang',
            tag: 'Shahar ritmi, SPA va Vinpearl · yoz',
            desc: 'Jonli sohil, dengiz taomlari restoranlari, VinWonders oroli va 4*–5* mehmonxonalar keng tanlovi.',
            img: U('1559627717-bdb2d005a87e', 700),
            filters: { resorts: ['Нячанг'] },
            cta: 'Nyachang mehmonxonalari →'
          },
          {
            name: 'Kamran',
            tag: 'Aeroport yaqinidagi yangi 5* rezortlar',
            desc: 'Aeroportdan 10–15 daqiqa, keng sokin plyajlar va zamonaviy xalqaro 5* mehmonxonalar.',
            img: U('1528127269322-539801943592', 700),
            filters: { resorts: ['Камрань'] },
            cta: 'Kamran mehmonxonalari →'
          }
        ],
        seasons: [
          { name: 'Qish (dek — fev)', temp: '+28…+30 °C (Fukuok)', note: 'Fukuokda eng yaxshi quruq mavsum.' },
          { name: 'Bahor (mar — may)', temp: '+30…+32 °C · suv +28 °C', note: 'Fukuok (aprelgacha) va Nyachang/Kamran uchun ajoyib.' },
          { name: 'Yoz (iyun — avg)', temp: '+31…+33 °C (Nyachang)', note: 'Nyachang va Kamranda dengiz tinch va tiniq.' },
          { name: 'Kuz (sen — noy)', temp: '+28…+30 °C', note: 'Noyabrdan Fukuokda yana quruq mavsum boshlanadi.' }
        ],
        tips: [
          { t: 'Fukuok vizasiz, Nyachang — e-Visa', d: 'Fukuokka to‘g‘ridan-to‘g‘ri reys bilan 30 kungacha vizasiz. Nyachang uchun e-Visa tur bilan birga rasmiylashtiriladi.' },
          { t: 'Yil bo‘yi dam olish mumkin', d: 'Qish va bahorda Fukuok, bahor va yozda Nyachang/Kamran.' },
          { t: '5* mehmonxonalar narxi qulay', d: 'Yangi 5* rezortlar BAA yoki Maldivga qaraganda ancha hamyonbop.' },
          { t: 'Bolalar uchun VinWonders va safari', d: 'Janubi-Sharqiy Osiyodagi eng yirik istirohat bog‘laridan biri.' }
        ]
      }
    }
  };
})();
