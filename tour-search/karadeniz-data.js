// Данные авторского тура «Загадочный Karadeniz» (RU / UZ) — 2 маршрута по официальным программам
(() => {
  const UI = {
    ru: {
      pageTitle: 'Загадочный Karadeniz — авторский тур из Ташкента · Turon Tour',
      crumbTour: 'Авторский тур',
      heroCtaPrimary: 'Узнать даты и стоимость ↓',
      heroCtaSecondary: 'Написать в Telegram',
      factsLabels: ['Формат и длительность', 'Перелёт из Ташкента', 'Базовые отели', 'Граница и визы'],
      highlightsTitle: 'Что увидите в поездке',
      highlightsSub: 'Две страны, три региона и главные точки побережья и гор Причерноморья',
      itineraryTitle: 'Программа тура по дням',
      itinerarySub: 'Выберите направление маршрута — оба варианта включают все ключевые локации, но в разном порядке и с разным расписанием рейсов',
      optionalLabel: 'По желанию',
      itineraryNote: '* Дата и время экскурсий могут измениться в зависимости от погодных условий, изменения расписания рейса или других обстоятельств.',
      compareTitle: 'Какой маршрут выбрать',
      compareSub: 'Оба маршрута длятся 8 дней / 7 ночей и охватывают одни и те же главные локации',
      includedTitle: 'Что входит и что важно знать',
      includedHead: 'Входит в программу',
      extraHead: 'Дополнительно по желанию и на месте',
      faqTitle: 'Частые вопросы по туру',
      reqTitle: 'Узнать ближайшие даты и стоимость',
      reqSub: 'Даты заездов и актуальная цена зависят от рейса и сезона. Отметьте параметры за 20 секунд — соберём готовое сообщение для менеджера в Telegram.',
      reqRouteLabel: 'Какой маршрут интересен',
      reqWhenLabel: 'Когда планируете поездку',
      reqPeopleLabel: 'Сколько человек едет',
      reqNotesLabel: 'Дополнительные пожелания (необязательно)',
      reqPreviewLabel: 'Готовое сообщение менеджеру',
      reqSendBtn: 'Отправить запрос в Telegram →',
      reqCopyBtn: 'Скопировать текст',
      reqCopied: 'Скопировано',
      reqCallNote: 'Или позвоните напрямую:',
      switchRouteBtn: 'Открыть программу этого маршрута',
      activeRouteBadge: 'Выбран сейчас',
      routes: {
        'rize-batumi': {
          tab: 'Ризе + Батуми',
          tabMeta: 'Старт в Трабзоне · финал в Батуми',
          heroKicker: 'Групповой экскурсионный тур · 8 дней / 7 ночей',
          title: 'Загадочный Karadeniz: Ризе + Батуми',
          lead: 'Сначала насыщенные горы турецкого Причерноморья — озеро Узунгёль, крепость Зилкале, плато Айдер и чайные склоны Ризе. Затем переезд через границу к Чёрному морю в Батуми, водопад Махунцети и ужин в грузинской семье.',
          photo: 'img/au-rize.webp',
          photoAlt: 'Чайные склоны и горные долины Ризе в турецком Причерноморье',
          photoBadge: 'Ташкент → Трабзон · Батуми → Ташкент',
          facts: [
            '8 дней / 7 ночей · Групповой экскурсионный тур',
            'Ташкент → Трабзон (прилёт 17:45) · Батуми → Ташкент (вылет 00:20)',
            'Rhisos Gold Hotel Rize + отель в Батуми · завтраки включены',
            'Без визы для граждан РУз · переезд через границу ~3–4 ч'
          ],
          days: [
            {
              day: 'День 1',
              place: 'Турция · Трабзон → Ризе',
              title: 'Прилёт в Трабзон, трансфер в Ризе и знакомство с городом',
              items: [
                'Перелёт Ташкент — Трабзон (ориентировочное время прилёта — 17:45).',
                'Встреча группы в аэропорту и трансфер в отель Rhisos Gold Hotel Rize, заселение и отдых после дороги.',
                'Спокойный вечерний ритм перед насыщенной программой следующих дней.'
              ],
              optional: 'Вечерняя прогулка по набережной Чёрного моря и центральным улицам Ризе, ужин в ресторане традиционной турецкой кухни.'
            },
            {
              day: 'День 2',
              place: 'Турция · Узунгёль и Трабзон',
              title: 'Горное озеро Узунгёль, пещера Карача и Torul Cam Teras',
              items: [
                'Завтрак в отеле и выезд к горному озеру Узунгёль: прогулка вдоль берега, свободное время для фото, турецкий чай в местных кафе и сувениры.',
                'Переезд в сторону Трабзона с двумя остановками по пути: природная пещера Карача (сталактиты и сталагмиты) и стеклянная смотровая площадка Torul Cam Teras с панорамой гор.',
                'Вечером — шоппинг в торговом центре Forum AVM или прогулка по центру Трабзона, затем возвращение в отель.'
              ],
              optional: ''
            },
            {
              day: 'День 3',
              place: 'Турция · Айдер Яйласы',
              title: 'Крепость Зилкале, водопад Паловит и горное плато Айдер',
              items: [
                'Завтрак и выезд в горный регион Айдер Яйласы по дороге среди чайных плантаций, густых лесов и горных рек.',
                'Средневековая крепость Zilkale на вершине скалы с панорамным видом на ущелье.',
                'Водопад Palovit — один из самых мощных в регионе, окружённый горными тропами и зеленью.',
                'Горное плато Айдер Яйласы (~1350 м над уровнем моря): свежий горный воздух, прогулки и отдых на природе.'
              ],
              optional: 'Подъём на гору Хусер — панорамные виды над облаками и закат.'
            },
            {
              day: 'День 4',
              place: 'Турция · Ризе',
              title: 'Свободный день в Ризе и чайные плантации',
              items: [
                'Завтрак в отеле и свободный день в своём ритме.',
                'Идеи на день: шоппинг на рынках и в торговых центрах Ризе (турецкий текстиль, сладости, специи, чай), прогулка по набережной Чёрного моря и локальные рестораны.',
                'Возвращение в отель и отдых перед переездом в Грузию.'
              ],
              optional: 'Смотровая площадка Duatepe с видом на Ризе и море; знаменитые чайные плантации Ceceva Bahcesi с фотозонами и дегустацией турецкого чая.'
            },
            {
              day: 'День 5',
              place: 'Граница · Ризе → Батуми',
              title: 'Переезд в Грузию и вечерний Батуми',
              items: [
                'Завтрак и выезд из Ризе в Батуми вдоль побережья Чёрного моря и горных перевалов (~3–4 ч в пути с прохождением границы и остановками для отдыха и фото).',
                'Прибытие в Батуми, размещение в отеле и короткий отдых.',
                'Вечерняя прогулка по городу: танцующие фонтаны, морская набережная, площадь Европы и улочки старого города.'
              ],
              optional: 'Ужин в ресторане грузинской кухни или на знаменитом Рыбном рынке на набережной (за доплату).'
            },
            {
              day: 'День 6',
              place: 'Грузия · Махунцети и Гонио',
              title: 'Водопад Махунцети, крепость Гонио и ужин в грузинской семье',
              items: [
                'Завтрак в отеле. В обед — свободный выбор: настоящая грузинская кухня в центре Батуми или привычные узбекские блюда в ресторане «Caravan».',
                'Выездная экскурсия за пределы города: исторический Мост царицы Тамары, водопад Махунцети и древнеримская крепость Гонио-Апсарос.',
                'Вечером — ужин в Махунцети в гостеприимной грузинской семье с панорамой гор: подаются халяльные блюда, звучит национальная музыка и проходят традиционные танцы.',
                'Возвращение и ночь в отеле в Батуми.'
              ],
              optional: 'Для любителей активного отдыха — зиплайн и локальные развлечения в Махунцети.'
            },
            {
              day: 'День 7',
              place: 'Грузия · Батуми',
              title: 'Свободный день у Чёрного моря',
              items: [
                'Завтрак в отеле и целый день для отдыха в атмосфере Батуми.',
                'Рекомендуем прогулку по набережной, визит в знаменитый Батумский ботанический сад, фотопрогулку по старому городу и к Башне Алфавита.',
                'Шоппинг: местные лавки со сладостями, сувенирами, одеждой, кафе с хинкали, хачапури и кофе.'
              ],
              optional: 'Посещение Батумского дельфинария (за доплату).'
            },
            {
              day: 'День 8',
              place: 'Грузия · Батуми → Ташкент',
              title: 'Последняя прогулка по Батуми и обратный перелёт',
              items: [
                'Завтрак в отеле, свободное время для последних прогулок, сувениров и фотосессий.',
                'Вечером трансфер в аэропорт Батуми и регистрация на обратный рейс Батуми — Ташкент (ориентировочный вылет — 00:20).',
                'Прибытие в Ташкент, завершение программы.'
              ],
              optional: ''
            }
          ]
        },
        'batumi-rize': {
          tab: 'Батуми + Ризе',
          tabMeta: 'Старт в Батуми · финал в Трабзоне',
          heroKicker: 'Групповой экскурсионный тур · 8 дней / 7 ночей',
          title: 'Загадочный Karadeniz: Батуми + Ризе',
          lead: 'Сначала море и гостеприимный Батуми — отель Batumi View Luxury, водопад Махунцети, халяльный ужин в грузинской семье и два свободных дня на побережье. Затем переезд в турецкое Причерноморье: озеро Узунгёль, Зилкале и горное плато Айдер.',
          photo: 'img/au-batumi.webp',
          photoAlt: 'Набережная Чёрного моря и панорама Батуми',
          photoBadge: 'Ташкент → Батуми · Трабзон → Ташкент',
          facts: [
            '8 дней / 7 ночей · Групповой экскурсионный тур',
            'Ташкент → Батуми (прилёт 23:20) · Трабзон → Ташкент (вылет 18:45)',
            'Batumi View Luxury + отель в Ризе · завтраки включены',
            'Без визы для граждан РУз · переезд через границу ~3–4 ч'
          ],
          days: [
            {
              day: 'День 1',
              place: 'Грузия · Батуми',
              title: 'Прилёт в Батуми и заселение в Batumi View Luxury',
              items: [
                'Перелёт Ташкент — Батуми (ориентировочное время прилёта — 23:20).',
                'Встреча группы в аэропорту Батуми, трансфер в отель Batumi View Luxury, заселение и отдых.'
              ],
              optional: 'Короткая прогулка по ночному Батуми или поздний ужин в одном из ресторанов грузинской кухни.'
            },
            {
              day: 'День 2',
              place: 'Грузия · Махунцети и Гонио',
              title: 'Водопад Махунцети, крепость Гонио и ужин в грузинской семье',
              items: [
                'Завтрак в отеле с видом на город или море. На обед можно выбрать грузинскую кухню в центре Батуми или узбекские блюда в ресторане «Caravan».',
                'После обеда — экскурсия за город: Мост царицы Тамары, водопад Махунцети и древнеримская крепость Гонио-Апсарос.',
                'Вечером — ужин в Махунцети в грузинской семье с панорамным видом на горы: халяльные блюда, национальная музыка и традиционные танцы.',
                'Возвращение в отель в Батуми.'
              ],
              optional: 'Зиплайн и активные развлечения в ущелье Махунцети.'
            },
            {
              day: 'Дни 3–4',
              place: 'Грузия · Батуми',
              title: 'Два свободных дня в Батуми у Чёрного моря',
              items: [
                'Завтраки в отеле и два спокойных дня для прогулок, отдыха у моря и знакомства с городом без спешки.',
                'Рекомендуем набережную, Ботанический сад, старый город, Башню Алфавита и вечерние огни площади Европы.',
                'Шоппинг в торговых центрах и местных лавках (сладости, сувениры, одежда) и кафе с хинкали, хачапури и кофе.'
              ],
              optional: 'Посещение Батумского дельфинария (за доплату).'
            },
            {
              day: 'День 5',
              place: 'Граница · Батуми → Ризе',
              title: 'Переезд в Турцию и вечерний Ризе',
              items: [
                'Завтрак в отеле и выезд из Батуми в сторону Ризе по живописным перевалам и побережью Чёрного моря (~3–4 ч с прохождением границы и остановками).',
                'Прибытие в Ризе, размещение в отеле и небольшой отдых.',
                'Вечерняя прогулка по набережной и центральным улицам Ризе — первое знакомство с турецким Причерноморьем.'
              ],
              optional: 'Ужин в местных ресторанах традиционной турецкой кухни.'
            },
            {
              day: 'День 6',
              place: 'Турция · Узунгёль и Трабзон',
              title: 'Горное озеро Узунгёль, пещера Карача и Torul Cam Teras',
              items: [
                'Завтрак в отеле и выезд к озеру Узунгёль: прогулка вдоль берега, фотосессии, турецкий чай и сувенирные лавки.',
                'Переезд в сторону Трабзона с экскурсиями по дороге: пещера Карача со сталактитами и сталагмитами и стеклянная смотровая Torul Cam Teras.',
                'Вечером — шоппинг в Forum AVM или прогулка по центру Трабзона, возвращение в отель.'
              ],
              optional: ''
            },
            {
              day: 'День 7',
              place: 'Турция · Айдер Яйласы',
              title: 'Крепость Зилкале, водопад Паловит и горное плато Айдер',
              items: [
                'Завтрак и выезд в горный регион Айдер Яйласы через чайные плантации, леса и горные реки.',
                'Средневековая крепость Zilkale на скале и мощный водопад Palovit в окружении горных троп.',
                'Подъём на горное плато Айдер Яйласы (~1350 м над уровнем моря) — прохлада гор, свежий воздух и отдых на природе.'
              ],
              optional: 'Подъём на гору Хусер — панорамные виды над облаками и закат.'
            },
            {
              day: 'День 8',
              place: 'Турция · Трабзон → Ташкент',
              title: 'Свободное утро и обратный рейс из Трабзона',
              items: [
                'Завтрак в отеле и свободное время для отдыха и сборов.',
                'Выселение из отеля, трансфер в аэропорт Трабзона и регистрация на рейс Трабзон — Ташкент (ориентировочный вылет — 18:45).',
                'Прибытие в Ташкент, завершение турпрограммы.'
              ],
              optional: ''
            }
          ]
        }
      },
      highlights: [
        {
          img: 'img/au-trabzon.webp',
          place: 'Трабзон · Турция',
          title: 'Озеро Узунгёль',
          text: 'Горное озеро среди хвойных склонов, прогулка вдоль воды, турецкий чай и сувенирные улочки.'
        },
        {
          img: 'img/kar-ayder.webp',
          place: 'Ризе · 1350 м',
          title: 'Плато Айдер и гора Хусер',
          text: 'Альпийское плато с прохладным горным воздухом, зелёными долинами и закатом над облаками на Хусере.'
        },
        {
          img: 'img/kar-zilkale.webp',
          place: 'Ризе · Турция',
          title: 'Крепость Зилкале и водопад Паловит',
          text: 'Средневековая крепость на отвесной скале над ущельем и один из самых мощных водопадов региона.'
        },
        {
          img: 'img/kar-makhuntseti.webp',
          place: 'Аджария · Грузия',
          title: 'Махунцети и ужин в грузинской семье',
          text: 'Мост царицы Тамары, водопад, крепость Гонио и вечернее халяльное застолье с музыкой и танцами.'
        },
        {
          img: 'img/kar-batumi-walk.webp',
          place: 'Батуми · Грузия',
          title: 'Набережная, старый город и Ботанический сад',
          text: 'Танцующие фонтаны, площадь Европы, Башня Алфавита и свободное время у Чёрного моря.'
        },
        {
          img: 'img/au-rize.webp',
          place: 'Трабзон и Ризе',
          title: 'Карача, Torul Cam Teras и чайные сады',
          text: 'Пещера со сталактитами, стеклянная смотровая площадка и чайные плантации Чечева по желанию.'
        }
      ],
      compareCards: [
        {
          id: 'rize-batumi',
          name: 'Маршрут 1: Ризе + Батуми',
          tag: 'Сначала горы → потом море',
          points: [
            'Дневной прилёт в Трабзон (17:45) — без ночного заселения.',
            'Отдельный свободный день в Ризе (удобно съездить в Duatepe и чайные сады Чечева).',
            'Финал тура на море в Батуми и свободный день перед обратным вылетом (00:20).'
          ]
        },
        {
          id: 'batumi-rize',
          name: 'Маршрут 2: Батуми + Ризе',
          tag: 'Сначала море → потом горы',
          points: [
            'Старт в Батуми в отеле Batumi View Luxury и сразу 2 свободных дня на побережье.',
            'Экскурсии в Узунгёль, Зилкале и Айдер идут во второй половине поездки как яркий финал.',
            'Удобный вечерний обратный рейс из Трабзона в 18:45 (без ночного вылета).'
          ]
        }
      ],
      included: [
        'Перелёты из Ташкента и обратно по маршруту тура',
        'Все групповые трансферы (аэропорты, экскурсии и переезд между Турцией и Грузией)',
        'Проживание 7 ночей в отелях по программе с ежедневными завтраками',
        'Основные экскурсии: Узунгёль, пещера Карача, Torul Cam Teras, Зилкале, Паловит, Айдер Яйласы, Мост царицы Тамары, Махунцети и крепость Гонио-Апсарос',
        'Традиционный ужин в грузинской семье в Махунцети (халяльные блюда, музыка и танцы)'
      ],
      extra: [
        'Дополнительные экскурсии по желанию: подъём на гору Хусер, Duatepe, чайные плантации Ceceva Bahcesi, Дельфинарий в Батуми, зиплайн',
        'Обеды и ужины в свободное время (в Батуми легко пообедать и грузинской, и узбекской кухней в ресторане «Caravan»)',
        'Личные расходы и шоппинг (Forum AVM в Трабзоне, рынки Ризе и Батуми)',
        'Точные даты выездов, стоимость и состав тарифа подтверждаются менеджером под выбранную дату'
      ],
      faqs: [
        {
          q: 'Нужна ли виза гражданам Узбекистана для этой поездки?',
          a: 'Нет. И Турция, и Грузия безвизовые для граждан Республики Узбекистан. Нужен только действующий загранпаспорт. Переход наземной границы между Ризе и Батуми проходит организованно с группой.'
        },
        {
          q: 'Есть ли халяльное питание по маршруту?',
          a: 'Да. В турецкой части (Ризе, Трабзон, Узунгёль) халяльная кухня доступна повсеместно. В Грузии на традиционном ужине в семье в Махунцети подаются халяльные блюда, а в центре Батуми есть узбекский ресторан «Caravan».'
        },
        {
          q: 'Сколько длится переезд между Турцией и Грузией?',
          a: 'Около 3–4 часов вдоль побережья Чёрного моря и горных перевалов с учётом паспортного контроля на границе и остановок на отдых и фото.'
        },
        {
          q: 'Почему на странице нет фиксированной цены?',
          a: 'Это групповой тур с конкретными датами заездов, и стоимость зависит от сезона и текущего авиатарифа. Напишите в Telegram — менеджер сразу пришлёт ближайшие даты, цену и свободные места.'
        }
      ],
      reqOptions: {
        route: ['Ризе + Батуми', 'Батуми + Ризе', 'Помогите выбрать маршрут'],
        when: ['Ближайший заезд', 'В следующем месяце', 'Весна / Лето', 'Осень'],
        people: ['1 человек', '2 человека', '3–4 человека', 'Семья / компания 5+'],
        notes: ['Хочу на гору Хусер', 'Чайные сады Чечева', 'Семейное размещение', 'Уточнить программу и отели']
      },
      buildMessage(s) {
        const lines = [
          'Здравствуйте! Интересует авторский тур «Загадочный Karadeniz» (8 дней / 7 ночей).',
          `Маршрут: ${s.route}`,
          `Когда планируем: ${s.when}`,
          `Количество человек: ${s.people}`
        ];
        if (s.notes.length) lines.push(`Пожелания: ${s.notes.join(', ')}`);
        lines.push('Подскажите, пожалуйста, ближайшие даты заездов и актуальную стоимость.');
        return lines.join('\n');
      }
    },
    uz: {
      pageTitle: 'Sirli Karadeniz — Toshkentdan mualliflik guruh turi · Turon Tour',
      crumbTour: 'Mualliflik turi',
      heroCtaPrimary: 'Sanalar va narxni bilish ↓',
      heroCtaSecondary: 'Telegramda yozish',
      factsLabels: ['Format va davomiyligi', 'Toshkentdan parvoz', 'Asosiy mehmonxonalar', 'Chegara va viza'],
      highlightsTitle: 'Sayohatda nimalarni ko‘rasiz',
      highlightsSub: 'Ikki davlat, uchta hudud va Qora dengiz hamda tog‘larning eng chiroyli manzillari',
      itineraryTitle: 'Kunma-kun tur dasturi',
      itinerarySub: 'Yo‘nalish tartibini tanlang — har ikki variantda asosiy manzillar bir xil, faqat ketma-ketlik va reys vaqtlari farq qiladi',
      optionalLabel: 'Istakka ko‘ra',
      itineraryNote: '* Ekskursiyalar sanasi va vaqti ob-havo sharoiti, reys jadvali o‘zgarishi yoki boshqa holatlarga qarab o‘zgarishi mumkin.',
      compareTitle: 'Qaysi marshrutni tanlash qulay',
      compareSub: 'Har ikki marshrut 8 kun / 7 kecha davom etadi va barcha asosiy manzillarni qamrab oladi',
      includedTitle: 'Dasturga nimalar kiradi va nimani bilish muhim',
      includedHead: 'Dasturga kiritilgan',
      extraHead: 'Qo‘shimcha va joyida (istakka ko‘ra)',
      faqTitle: 'Tur bo‘yicha ko‘p beriladigan savollar',
      reqTitle: 'Yaqin sanalar va narxni aniqlash',
      reqSub: 'Safar sanalari va aniq narx mavsum hamda reysga bog‘liq. 20 soniyada parametrlarni belgilang — Telegramdagi menejer uchun tayyor xabar yig‘ib beramiz.',
      reqRouteLabel: 'Qaysi marshrut qiziqtiryapti',
      reqWhenLabel: 'Qachon borishni rejalashtiryapsiz',
      reqPeopleLabel: 'Necha kishi boradi',
      reqNotesLabel: 'Qo‘shimcha istaklar (majburiy emas)',
      reqPreviewLabel: 'Menejer uchun tayyor xabar',
      reqSendBtn: 'Telegramga so‘rov yuborish →',
      reqCopyBtn: 'Matnni nusxalash',
      reqCopied: 'Nusxalandi',
      reqCallNote: 'Yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling:',
      switchRouteBtn: 'Shu marshrut dasturini ochish',
      activeRouteBadge: 'Hozir tanlangan',
      routes: {
        'rize-batumi': {
          tab: 'Rize + Batumi',
          tabMeta: 'Trabzondan boshlanadi · Batumida yakunlanadi',
          heroKicker: 'Guruhli ekskursiya turi · 8 kun / 7 kecha',
          title: 'Sirli Karadeniz: Rize + Batumi',
          lead: 'Avval Turkiyaning Qora dengiz tog‘lari — Uzungo‘l ko‘li, Zilkale qal’asi, Ayder yaylasi va Rize choy yonbag‘irlari. So‘ng chegara orqali Gruziyaning Batumi shahriga o‘tish, Maxuntseti sharsharasi va gruzin oilasida kechki ovqat.',
          photo: 'img/au-rize.webp',
          photoAlt: 'Turkiya Qora dengiz mintaqasidagi Rize choy yonbag‘irlari va tog‘ vodiylari',
          photoBadge: 'Toshkent → Trabzon · Batumi → Toshkent',
          facts: [
            '8 kun / 7 kecha · Guruhli ekskursiya turi',
            'Toshkent → Trabzon (qo‘nish 17:45) · Batumi → Toshkent (uchish 00:20)',
            'Rhisos Gold Hotel Rize + Batumidagi mehmonxona · nonushta kiritilgan',
            'O‘zbekiston fuqarolari uchun vizasiz · chegara orqali yo‘l ~3–4 soat'
          ],
          days: [
            {
              day: '1-kun',
              place: 'Turkiya · Trabzon → Rize',
              title: 'Trabzonga qo‘nish, Rizega transfer va shahar bilan tanishuv',
              items: [
                'Toshkent — Trabzon parvozi (taxminiy qo‘nish vaqti — 17:45).',
                'Aeroportda guruhni kutib olish va Rhisos Gold Hotel Rize mehmonxonasiga transfer, joylashish va yo‘ldan so‘ng dam olish.',
                'Keyingi kunlarning boy dasturi oldidan sokin kechki ritm.'
              ],
              optional: 'Kechki Rize bo‘ylab sayr (Qora dengiz sohilbo‘yi va markaziy ko‘chalar), an’anaviy turk taomlari restoranida kechki ovqat.'
            },
            {
              day: '2-kun',
              place: 'Turkiya · Uzungo‘l va Trabzon',
              title: 'Uzungo‘l tog‘ ko‘li, Karacha g‘ori va Torul Cam Teras',
              items: [
                'Mehmonxonada nonushta va Uzungo‘l tog‘ ko‘liga yo‘l: ko‘l bo‘yida sayr, suratga tushish, mahalliy kafelarda turk choyi va suvenirlar.',
                'Trabzon tomon yo‘lda ikki ekskursiya: stalaktit va stalagmitli Karacha g‘ori hamda tog‘ manzarali shisha tomosha maydoni Torul Cam Teras.',
                'Kechqurun Forum AVM savdo markazida xarid yoki Trabzon markazida sayr, so‘ng mehmonxonaga qaytish.'
              ],
              optional: ''
            },
            {
              day: '3-kun',
              place: 'Turkiya · Ayder Yaylasi',
              title: 'Zilkale qal’asi, Palovit sharsharasi va Ayder tog‘ platosi',
              items: [
                'Nonushtadan so‘ng choy plantatsiyalari, qalin o‘rmonlar va tog‘ daryolari bo‘ylab Ayder Yaylasi hududiga chiqish.',
                'Qoya cho‘qqisida joylashgan o‘rta asr Zilkale qal’asi va dara manzarasi.',
                'Mintaqaning eng kuchli va chiroyli sharsharalaridan biri — Palovit sharsharasi.',
                'Dengiz sathidan ~1350 m balandlikdagi mashhur Ayder Yaylasi tog‘ platosi: salqin havo va tabiat qo‘ynida hordiq.'
              ],
              optional: 'Huser tog‘iga ko‘tarilish — bulutlar ustidagi manzara va quyosh botishi.'
            },
            {
              day: '4-kun',
              place: 'Turkiya · Rize',
              title: 'Rizeda erkin kun va choy plantatsiyalari',
              items: [
                'Mehmonxonada nonushta va o‘z ritmingizda erkin kun.',
                'Kun uchun g‘oyalar: Rize bozorlari va savdo markazlarida xarid (turk tekstili, shirinliklar, ziravorlar, choy), Qora dengiz sohilida sayr va mahalliy kafe-restoranlar.',
                'Mehmonxonaga qaytish va Gruziyaga yo‘l oldidan dam olish.'
              ],
              optional: 'Rize va dengiz manzarali Duatepe tomosha maydoni; fotozonalar va turk choyi degustatsiyasi bilan mashhur Ceceva Bahcesi choy plantatsiyalari.'
            },
            {
              day: '5-kun',
              place: 'Chegara · Rize → Batumi',
              title: 'Gruziyaga o‘tish va kechki Batumi',
              items: [
                'Nonushtadan so‘ng Rizedan Batumi tomon tog‘ dovonlari va Qora dengiz sohili bo‘ylab yo‘l (~3–4 soat, pasport nazorati va to‘xtashlar bilan).',
                'Batumiga yetib kelish, mehmonxonaga joylashish va qisqa hordiq.',
                'Kechki shahar sayri: raqsga tushuvchi favvoralar, dengiz sohilbo‘yi, Yevropa maydoni va eski shahar ko‘chalari.'
              ],
              optional: 'Gruzin oshxonasi restoranida yoki sohilbo‘yidagi mashhur Baliq bozorida kechki ovqat (qo‘shimcha haq evaziga).'
            },
            {
              day: '6-kun',
              place: 'Gruziya · Maxuntseti va Gonio',
              title: 'Maxuntseti sharsharasi, Gonio qal’asi va gruzin oilasida kechki ovqat',
              items: [
                'Mehmonxonada nonushta. Tushlikka Batumi markazida gruzin taomlari yoki «Caravan» restoranida o‘zbek milliy taomlarini tanlash mumkin.',
                'Tushlikdan so‘ng shahar tashqarisiga ekskursiya: tarixiy Malika Tamara ko‘prigi, Maxuntseti sharsharasi va qadimgi Rim davridagi Gonio-Apsaros qal’asi.',
                'Kechqurun Maxuntsetida tog‘ manzarali mehmondo‘st gruzin oilasida kechki ovqat: halol taomlar, milliy musiqa va an’anaviy raqslar.',
                'Batumidagi mehmonxonaga qaytish va tunash.'
              ],
              optional: 'Faol dam olish ishqibozlari uchun Maxuntsetida ziplayn va boshqa ko‘ngilochar mashg‘ulotlar.'
            },
            {
              day: '7-kun',
              place: 'Gruziya · Batumi',
              title: 'Qora dengiz bo‘yida erkin kun',
              items: [
                'Mehmonxonada nonushta va Batumi muhitidan zavqlanish uchun to‘liq erkin kun.',
                'Dengiz sohilida sayr, dunyoga mashhur Batumi botanika bog‘i, eski shahar va Alifbo minorasiga fotosayrni tavsiya qilamiz.',
                'Savdo markazlari, bozorlar va do‘konlarda xarid, xinkali, xachapuri va qahva tatib ko‘rish.'
              ],
              optional: 'Batumi delfinariysiga tashrif (qo‘shimcha haq evaziga).'
            },
            {
              day: '8-kun',
              place: 'Gruziya · Batumi → Toshkent',
              title: 'Batumida so‘nggi sayr va Toshkentga qaytish',
              items: [
                'Mehmonxonada nonushta, so‘nggi sayrlar, suvenirlar va fotosessiya uchun erkin vaqt.',
                'Kechqurun aeroportga transfer va Batumi — Toshkent reysiga ro‘yxatdan o‘tish (taxminiy uchish vaqti — 00:20).',
                'Toshkentga yetib kelish, dastur yakuni.'
              ],
              optional: ''
            }
          ]
        },
        'batumi-rize': {
          tab: 'Batumi + Rize',
          tabMeta: 'Batumidan boshlanadi · Trabzonda yakunlanadi',
          heroKicker: 'Guruhli ekskursiya turi · 8 kun / 7 kecha',
          title: 'Sirli Karadeniz: Batumi + Rize',
          lead: 'Avval dengiz va mehmondo‘st Batumi — Batumi View Luxury mehmonxonasi, Maxuntseti sharsharasi, gruzin oilasida halol kechki ovqat va sohilbo‘yida ikki erkin kun. So‘ng Turkiyaning tog‘li hududlari: Uzungo‘l ko‘li, Zilkale va Ayder yaylasi.',
          photo: 'img/au-batumi.webp',
          photoAlt: 'Qora dengiz sohili va Batumi shahri manzarasi',
          photoBadge: 'Toshkent → Batumi · Trabzon → Toshkent',
          facts: [
            '8 kun / 7 kecha · Guruhli ekskursiya turi',
            'Toshkent → Batumi (qo‘nish 23:20) · Trabzon → Toshkent (uchish 18:45)',
            'Batumi View Luxury + Rizedagi mehmonxona · nonushta kiritilgan',
            'O‘zbekiston fuqarolari uchun vizasiz · chegara orqali yo‘l ~3–4 soat'
          ],
          days: [
            {
              day: '1-kun',
              place: 'Gruziya · Batumi',
              title: 'Batumiga qo‘nish va Batumi View Luxury mehmonxonasiga joylashish',
              items: [
                'Toshkent — Batumi parvozi (taxminiy qo‘nish vaqti — 23:20).',
                'Batumi aeroportida guruhni kutib olish, Batumi View Luxury mehmonxonasiga transfer va dam olish.'
              ],
              optional: 'Tungi Batumi bo‘ylab sayr yoki gruzin oshxonasi restoranida kechki ovqat.'
            },
            {
              day: '2-kun',
              place: 'Gruziya · Maxuntseti va Gonio',
              title: 'Maxuntseti sharsharasi, Gonio qal’asi va gruzin oilasida kechki ovqat',
              items: [
                'Mehmonxonada nonushta. Tushlik uchun Batumi markazidagi gruzin taomlari yoki «Caravan» restoranidagi o‘zbek taomlari.',
                'Tushlikdan so‘ng shahar tashqarisiga ekskursiya: Malika Tamara ko‘prigi, Maxuntseti sharsharasi va qadimgi Rim qal’asi Gonio-Apsaros.',
                'Kechqurun Maxuntsetida tog‘ manzarali gruzin oilasida kechki ovqat: halol taomlar, milliy musiqa va an’anaviy raqslar.',
                'Batumidagi mehmonxonaga qaytish.'
              ],
              optional: 'Maxuntsetida ziplayn va faol dam olish mashg‘ulotlari.'
            },
            {
              day: '3–4-kunlar',
              place: 'Gruziya · Batumi',
              title: 'Qora dengiz bo‘yida ikki erkin kun',
              items: [
                'Mehmonxonada nonushtalar va shoshilmasdan shahar hamda dengiz muhitidan bahramand bo‘lish uchun ikki erkin kun.',
                'Sohilbo‘yi sayri, Botanika bog‘i, eski shahar, Alifbo minorasi va Yevropa maydoni.',
                'Savdo markazlari va mahalliy do‘konlarda xarid, xinkali, xachapuri, qahva va shirinliklar.'
              ],
              optional: 'Batumi delfinariysiga tashrif (qo‘shimcha haq evaziga).'
            },
            {
              day: '5-kun',
              place: 'Chegara · Batumi → Rize',
              title: 'Turkiyaga o‘tish va kechki Rize',
              items: [
                'Nonushtadan so‘ng Batumidan Rize tomon tog‘ dovonlari va Qora dengiz sohili bo‘ylab yo‘l (~3–4 soat, chegara nazorati va to‘xtashlar bilan).',
                'Rizega yetib kelish, mehmonxonaga joylashish va qisqa dam olish.',
                'Kechki Rize sohilbo‘yi va markaziy ko‘chalari bo‘ylab tanishuv sayri.'
              ],
              optional: 'An’anaviy turk taomlari restoranida kechki ovqat.'
            },
            {
              day: '6-kun',
              place: 'Turkiya · Uzungo‘l va Trabzon',
              title: 'Uzungo‘l tog‘ ko‘li, Karacha g‘ori va Torul Cam Teras',
              items: [
                'Nonushta va Uzungo‘l ko‘liga chiqish: ko‘l bo‘yida sayr, fotosessiya, turk choyi va suvenirlar.',
                'Trabzon tomon yo‘lda Karacha g‘ori (stalaktit va stalagmitlar) hamda shisha tomosha maydoni Torul Cam Teras ekskursiyalari.',
                'Kechqurun Forum AVMda xarid yoki Trabzon markazida sayr, mehmonxonaga qaytish.'
              ],
              optional: ''
            },
            {
              day: '7-kun',
              place: 'Turkiya · Ayder Yaylasi',
              title: 'Zilkale qal’asi, Palovit sharsharasi va Ayder tog‘ platosi',
              items: [
                'Nonushta va choy plantatsiyalari hamda o‘rmonlar orqali Ayder Yaylasi tog‘ hududiga chiqish.',
                'Qoya ustidagi o‘rta asr Zilkale qal’asi va kuchli Palovit sharsharasi.',
                '~1350 m balandlikdagi Ayder Yaylasi platosida tog‘ salqinligi va tabiat qo‘ynida hordiq.'
              ],
              optional: 'Huser tog‘iga ko‘tarilish — bulutlar ustidagi manzara va quyosh botishi.'
            },
            {
              day: '8-kun',
              place: 'Turkiya · Trabzon → Toshkent',
              title: 'Erkin tong va Trabzondan qaytish reysi',
              items: [
                'Mehmonxonada nonushta va dam olish uchun erkin vaqt.',
                'Mehmonxonadan chiqish, Trabzon aeroportiga transfer va Trabzon — Toshkent reysiga ro‘yxatdan o‘tish (taxminiy uchish vaqti — 18:45).',
                'Toshkentga qaytish, tur dasturi yakuni.'
              ],
              optional: ''
            }
          ]
        }
      },
      highlights: [
        {
          img: 'img/au-trabzon.webp',
          place: 'Trabzon · Turkiya',
          title: 'Uzungo‘l ko‘li',
          text: 'Ignabargli tog‘ yonbag‘irlari orasidagi tog‘ ko‘li, sohil sayri, turk choyi va suvenir ko‘chalari.'
        },
        {
          img: 'img/kar-ayder.webp',
          place: 'Rize · 1350 m',
          title: 'Ayder platosi va Huser tog‘i',
          text: 'Salqin tog‘ havosi, yashil vodiylar va Huserda bulutlar ustidagi quyosh botishi.'
        },
        {
          img: 'img/kar-zilkale.webp',
          place: 'Rize · Turkiya',
          title: 'Zilkale qal’asi va Palovit sharsharasi',
          text: 'Dara ustidagi tik qoyada joylashgan o‘rta asr qal’asi va mintaqaning kuchli tog‘ sharsharasi.'
        },
        {
          img: 'img/kar-makhuntseti.webp',
          place: 'Ajariya · Gruziya',
          title: 'Maxuntseti va gruzin oilasida kechki ovqat',
          text: 'Malika Tamara ko‘prigi, sharshara, Gonio qal’asi va musiqa-raqs bilan halol dasturxon.'
        },
        {
          img: 'img/kar-batumi-walk.webp',
          place: 'Batumi · Gruziya',
          title: 'Sohilbo‘yi, eski shahar va Botanika bog‘i',
          text: 'Raqsga tushuvchi favvoralar, Yevropa maydoni, Alifbo minorasi va Qora dengiz bo‘yida erkin vaqt.'
        },
        {
          img: 'img/au-rize.webp',
          place: 'Trabzon va Rize',
          title: 'Karacha, Torul Cam Teras va choy bog‘lari',
          text: 'Stalaktitli g‘or, shisha tomosha maydoni va istakka ko‘ra Ceceva choy plantatsiyalari.'
        }
      ],
      compareCards: [
        {
          id: 'rize-batumi',
          name: '1-marshrut: Rize + Batumi',
          tag: 'Avval tog‘lar → keyin dengiz',
          points: [
            'Trabzonga kunduzgi qo‘nish (17:45) — tungi joylashuvsiz qulay start.',
            'Rizeda alohida erkin kun (Duatepe va Ceceva choy bog‘lariga chiqish qulay).',
            'Sayohat yakuni Batumi dengiz bo‘yida, qaytish reysi 00:20 da.'
          ]
        },
        {
          id: 'batumi-rize',
          name: '2-marshrut: Batumi + Rize',
          tag: 'Avval dengiz → keyin tog‘lar',
          points: [
            'Batumida Batumi View Luxury mehmonxonasidan boshlanadi va sohilbo‘yida 2 erkin kun bor.',
            'Uzungo‘l, Zilkale va Ayder ekskursiyalari safarning ikkinchi yarmida yorqin yakun bo‘ladi.',
            'Trabzondan qulay kechki qaytish reysi — 18:45 (tungi parvozsiz).'
          ]
        }
      ],
      included: [
        'Toshkentdan borish va qaytish aviachiptalari',
        'Barcha guruh transferlari (aeroportlar, ekskursiyalar hamda Turkiya va Gruziya o‘rtasidagi yo‘l)',
        'Dastur bo‘yicha mehmonxonalarda 7 kecha yashash va kundalik nonushtalar',
        'Asosiy ekskursiyalar: Uzungo‘l, Karacha g‘ori, Torul Cam Teras, Zilkale, Palovit, Ayder Yaylasi, Malika Tamara ko‘prigi, Maxuntseti va Gonio-Apsaros qal’asi',
        'Maxuntsetida gruzin oilasida an’anaviy kechki ovqat (halol taomlar, milliy musiqa va raqslar)'
      ],
      extra: [
        'Istakka ko‘ra qo‘shimcha ekskursiyalar: Huser tog‘i, Duatepe, Ceceva Bahcesi choy plantatsiyalari, Batumi delfinariysi, ziplayn',
        'Erkin vaqtdagi tushlik va kechki ovqatlar (Batumida gruzin taomlari ham, «Caravan» restoranida o‘zbek taomlari ham bor)',
        'Shaxsiy xarajatlar va xaridlar (Trabzondagi Forum AVM, Rize va Batumi bozorlari)',
        'Aniq jo‘nash sanalari, narx va tarif tarkibi tanlangan sana bo‘yicha menejer tomonidan tasdiqlanadi'
      ],
      faqs: [
        {
          q: 'O‘zbekiston fuqarolari uchun viza kerakmi?',
          a: 'Yo‘q. Turkiya ham, Gruziya ham O‘zbekiston fuqarolari uchun vizasiz. Faqat amal qiluvchi xorijga chiqish pasporti kerak. Rize va Batumi o‘rtasidagi chegaradan guruh bilan birga uyushgan holda o‘tiladi.'
        },
        {
          q: 'Marshrut bo‘ylab halol ovqatlanish bormi?',
          a: 'Ha. Turkiya qismida (Rize, Trabzon, Uzungo‘l) halol taomlar hamma joyda mavjud. Gruziyada esa Maxuntsetidagi an’anaviy kechki ovqatda halol taomlar tortiladi, Batumi markazida esa «Caravan» o‘zbek restorani bor.'
        },
        {
          q: 'Turkiya va Gruziya o‘rtasidagi yo‘l qancha vaqt oladi?',
          a: 'Chegaradagi pasport nazorati hamda dam olish va fotosurat uchun to‘xtashlar bilan birga Qora dengiz sohili va tog‘ dovonlari bo‘ylab taxminan 3–4 soat.'
        },
        {
          q: 'Nega sahifada qat’iy narx yozilmagan?',
          a: 'Bu aniq sanalarga bog‘langan guruh turi bo‘lib, narx mavsum va joriy aviatarifga qarab o‘zgaradi. Telegramga yozing — menejer yaqin sanalar, narx va bo‘sh joylarni darhol yuboradi.'
        }
      ],
      reqOptions: {
        route: ['Rize + Batumi', 'Batumi + Rize', 'Marshrut tanlashda yordam bering'],
        when: ['Eng yaqin sana', 'Keyingi oyda', 'Bahor / Yoz', 'Kuz'],
        people: ['1 kishi', '2 kishi', '3–4 kishi', 'Oila / guruh 5+'],
        notes: ['Huser tog‘iga chiqmoqchiman', 'Ceceva choy bog‘lari', 'Oilaviy xona', 'Dastur va mehmonxonalarni aniqlash']
      },
      buildMessage(s) {
        const lines = [
          'Assalomu alaykum! «Sirli Karadeniz» mualliflik turi (8 kun / 7 kecha) bo‘yicha ma’lumot olmoqchi edim.',
          `Marshrut: ${s.route}`,
          `Rejalashtirilgan vaqt: ${s.when}`,
          `Kishilar soni: ${s.people}`
        ];
        if (s.notes.length) lines.push(`Qo‘shimcha istaklar: ${s.notes.join(', ')}`);
        lines.push('Yaqin safar sanalari va dolzarb narxini aytib bera olasizmi?');
        return lines.join('\n');
      }
    }
  };

  window.TURON_KARADENIZ = {
    order: ['rize-batumi', 'batumi-rize'],
    telegram: 'https://t.me/Aziza_Turon_tour',
    phone: '+998 71 200 09 09',
    phoneHref: 'tel:+998712000909',
    UI
  };
})();
