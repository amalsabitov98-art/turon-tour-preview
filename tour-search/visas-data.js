(function () {
  'use strict';

  const U = (id, w = 1100) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&fm=jpg`;

  window.TURON_VISAS = {
    order: ['schengen', 'usa', 'uk', 'canada', 'japan', 'evisa'],

    items: {
      schengen: {
        code: 'schengen',
        img: 'img/vz-paris.webp',
        ru: {
          tab: 'Шенген',
          heading: 'Шенгенская виза из Ташкента',
          lead: 'Поможем выбрать страну подачи под ваш маршрут, собрать пакет без лишних ошибок, записаться в визовый центр в Ташкенте и подготовить бронирования.',
          blogHref: 'blog/shengen-viza.html',
          blogLabel: 'Подробный гид по Шенгену: сбор, сроки и источники →',
          facts: [
            { k: 'Консульский сбор', v: '90 € взрослый · 45 € дети 6–12 лет (+ сервисный сбор ВЦ)' },
            { k: 'Срок рассмотрения', v: 'Обычно 15 дней (при проверке — до 45 дней)' },
            { k: 'Подача в Ташкенте', v: 'Лично с биометрией (VFS Global, TLScontact, BLS или посольство)' },
            { k: 'Когда начинать', v: 'За 1,5–3 месяца до поездки (запись в ВЦ разбирают заранее)' }
          ],
          docs: [
            'Загранпаспорт (действует минимум 3 мес. после возвращения, 2 чистые страницы)',
            'Справка с места работы с должностью и зарплатой (или документы ИП/бизнеса)',
            'Выписка с банковского счёта и движение средств за 3–6 месяцев',
            'Медицинская страховка на весь срок поездки (покрытие от 30 000 €)',
            'Маршрутный лист: брони авиабилетов и отелей по всем дням',
            'Копии свидетельства о браке / рождении детей и старых шенгенских виз (если есть)'
          ],
          steps: [
            { t: 'Определяем страну подачи', d: 'Если в маршруте несколько стран, подаваться нужно в ту, где больше всего ночей (или в страну первого въезда при равном сроке).' },
            { t: 'Собираем и проверяем документы', d: 'Заполняем анкету, готовим маршрутный план, страховку и переводы — проверяем каждую справку до визита.' },
            { t: 'Ловим слот и записываем в Ташкенте', d: 'Подсказываем, какой визовый центр обслуживает выбранную страну, и помогаем с записью.' },
            { t: 'Подача и получение паспорта', d: 'Вы сдаёте документы и отпечатки пальцев по готовому комплекту и забираете паспорт после решения консульства.' }
          ],
          faq: [
            { q: 'Нужно ли выкупать невозвратные авиабилеты до получения визы?', a: 'Нет. Для подачи достаточно корректных бронирований перелёта и отелей, которые совпадают с маршрутом в анкете — мы помогаем их подготовить.' },
            { q: 'Какой остаток на счёте обычно нужен?', a: 'Сумма зависит от страны и длительности поездки (ориентир — от 70–100 € на день пребывания плюс покрытие перелёта и отелей). Важен не только остаток, но и живое движение средств за 3–6 месяцев.' },
            { q: 'Можно ли податься, если раньше не было шенгенских виз?', a: 'Да. В таком случае особенно важно показать понятный туристический маршрут, стабильный доход в Узбекистане и связь с домом.' },
            { q: 'Сколько стоят услуги сопровождения Turon Tour?', a: 'Стоимость зависит от страны, состава семьи и объёма подготовки (анкета, переводы, запись). Менеджер назовёт точную сумму после разбора вашего кейса — скрытых доплат нет.' }
          ]
        },
        uz: {
          tab: 'Shengen',
          heading: 'Toshkentdan Shengen vizasi',
          lead: 'Marshrutga mos davlatni tanlash, hujjatlarni xatosiz jamlash, Toshkentdagi viza markaziga yozilish va bronlarni tayyorlashda yordam beramiz.',
          blogHref: 'blog/shengen-viza-uz.html',
          blogLabel: 'Shengen vizasi bo‘yicha batafsil qo‘llanma →',
          facts: [
            { k: 'Konsullik yig‘imi', v: '90 € kattalar · 45 € bolalar 6–12 yosh (+ viza markazi xizmati)' },
            { k: 'Ko‘rib chiqish muddati', v: 'Odatda 15 kun (qo‘shimcha tekshiruvda 45 kungacha)' },
            { k: 'Toshkentda topshirish', v: 'Shaxsan biometriya bilan (VFS Global, TLScontact, BLS yoki elchixona)' },
            { k: 'Qachon boshlash kerak', v: 'Safardan 1,5–3 oy oldin (navbatlar oldindan to‘ladi)' }
          ],
          docs: [
            'Xorijga chiqish pasporti (qaytishdan keyin kamida 3 oy amal qilishi kerak)',
            'Ish joyidan ma’lumotnoma (lavozim va maosh) yoki YaTT/biznes hujjatlari',
            'Bank hisobvarag‘idan ko‘chirma va 3–6 oylik pul aylanmasi',
            'Tibbiy sug‘urta (kamida 30 000 € qoplama bilan)',
            'Safar marshruti: aviachipta va mehmonxona bronlari',
            'Nikoh / bolalar tug‘ilganlik guvohnomasi va avvalgi vizalar nusxasi (bo‘lsa)'
          ],
          steps: [
            { t: 'Topshirish davlatini aniqlaymiz', d: 'Safarda bir nechta davlat bo‘lsa, eng ko‘p tun qolinadigan davlat elchixonasiga topshiriladi.' },
            { t: 'Hujjatlarni tekshiramiz va tayyorlaymiz', d: 'Anketani to‘ldiramiz, marshrut, sug‘urta va tarjimalarni tayyorlab beramiz.' },
            { t: 'Toshkentda navbatga yozilish', d: 'Tanlangan davlat uchun qaysi viza markazi ishlashini aytamiz va yozilishda ko‘maklashamiz.' },
            { t: 'Topshirish va pasportni olish', d: 'Tayyor to‘plam bilan hujjat va barmoq izlarini topshirasiz hamda qarordan so‘ng pasportni olasiz.' }
          ],
          faq: [
            { q: 'Vizadan oldin qaytarilmaydigan chipta sotib olish shartmi?', a: 'Yo‘q. Topshirish uchun anketadagi sanalarga mos to‘g‘ri aviachipta va mehmonxona bronlari yetarli.' },
            { q: 'Bank hisobida qancha mablag‘ bo‘lishi kerak?', a: 'Davlat va kunlar soniga bog‘liq (odatda kuniga 70–100 € dan + chipta va mehmonxona xarajati). 3–6 oylik pul aylanmasi ham muhim.' },
            { q: 'Avval Shengen vizasi bo‘lmagan bo‘lsa ham topshirsa bo‘ladimi?', a: 'Ha. Bunday holatda tushunarli safar rejasi va O‘zbekistondagi barqaror daromadni ko‘rsatish muhim.' },
            { q: 'Turon Tour xizmati qancha turadi?', a: 'Narx davlat, oila a’zolari soni va tayyorgarlik hajmiga qarab aytiladi. Menejer holatingizni ko‘rib aniq narxni bildiradi.' }
          ]
        }
      },

      usa: {
        code: 'usa',
        img: 'img/vz-newyork.webp',
        ru: {
          tab: 'США',
          heading: 'Виза в США (B1/B2) из Ташкента',
          lead: 'Гостевая и туристическая виза B1/B2: грамотно заполним анкету DS-160 без противоречий, поможем с записью в посольство США в Ташкенте и проведём репетицию собеседования.',
          facts: [
            { k: 'Консульский сбор', v: '$185 (оплачивается в посольстве / через систему записи)' },
            { k: 'Формат подачи', v: 'Анкета DS-160 + личное собеседование в посольстве США' },
            { k: 'Решение', v: 'Обычно сообщают сразу на собеседовании' },
            { k: 'Когда начинать', v: 'Заранее — время ожидания записи зависит от свободных слотов' }
          ],
          docs: [
            'Действующий загранпаспорт и старые паспорта с прошлыми поездками',
            'Данные для подробной анкеты DS-160 (образование, работа, поездки за 5 лет)',
            'Цифровое фото 5×5 см по требованиям посольства США',
            'Справка с работы / документы на бизнес (для подтверждения связей с домом)',
            'Документы о семье и имуществе (берут с собой на случай вопроса офицера)',
            'Приглашение или маршрут поездки (если едете к родным, на выставку или в тур)'
          ],
          steps: [
            { t: 'Разбор кейса до заполнения анкеты', d: 'Оцениваем вашу историю поездок, работу и цель визита, чтобы выстроить честную и логичную позицию.' },
            { t: 'Точное заполнение DS-160', d: 'Почти всё решение консула строится на анкете DS-160 — заполняем её без ошибок, несостыковок и лишних формулировок.' },
            { t: 'Запись на собеседование в Ташкенте', d: 'Регистрируем личный кабинет, помогаем с оплатой сбора и подбором ближайшего доступного слота.' },
            { t: 'Подготовка к интервью с консулом', d: 'Прогоняем реальные вопросы офицера по вашему профилю, чтобы вы чувствовали себя спокойно и уверенно.' }
          ],
          faq: [
            { q: 'Нужно ли нести на собеседование большую папку справок?', a: 'Консул в первую очередь смотрит анкету DS-160 и слушает ваши ответы. Справки о работе и финансах стоит взять с собой, но показывать только если офицер попросит.' },
            { q: 'Если уже был отказ в визе США, стоит ли подаваться снова?', a: 'Имеет смысл, если изменились обстоятельства (доход, новые поездки в другие страны, статус) или прошлый раз была слабо заполнена анкета. Разберём конкретно ваш случай.' },
            { q: 'На каком языке проходит собеседование в Ташкенте?', a: 'На выбор заявителя: на русском, узбекском или английском языке — это указывается заранее.' },
            { q: 'Даёте ли вы гарантию получения визы США?', a: 'Ни одно честное агентство не может гарантировать решение консула. Наша задача — убрать ошибки в DS-160 и подготовить вас так, чтобы кейс выглядел максимально убедительно.' }
          ]
        },
        uz: {
          tab: 'AQSh',
          heading: 'Toshkentdan AQSh vizasi (B1/B2)',
          lead: 'Turizm va mehmon vizasi (B1/B2): DS-160 anketasini xatosiz to‘ldiramiz, Toshkentdagi AQSh elchixonasiga suhbatga yozilishda yordam beramiz va suhbatga tayyorlaymiz.',
          facts: [
            { k: 'Konsullik yig‘imi', v: '$185 (elchixona / yozilish tizimi orqali to‘lanadi)' },
            { k: 'Topshirish tartibi', v: 'DS-160 anketasi + AQSh elchixonasida shaxsiy suhbat' },
            { k: 'Qaror muddati', v: 'Odatda suhbatning o‘zida ma’lum qilinadi' },
            { k: 'Qachon boshlash kerak', v: 'Oldindan — navbat muddati bo‘sh slotlarga bog‘liq' }
          ],
          docs: [
            'Amaldagi xorijga chiqish pasporti va avvalgi safarlar bo‘lgan pasportlar',
            'DS-160 anketasi uchun ma’lumotlar (ta’lim, ish, 5 yillik sayohatlar)',
            'AQSh elchixonasi talabiga mos 5×5 sm raqamli fotosurat',
            'Ish joyidan ma’lumotnoma yoki biznes hujjatlari',
            'Oila va mulk hujjatlari (ofitser so‘rasa ko‘rsatish uchun)',
            'Taklifnoma yoki safar marshruti (mehmon, ko‘rgazma yoki turizm bo‘lsa)'
          ],
          steps: [
            { t: 'Anketadan oldin holatingizni tahlil qilamiz', d: 'Sayohat tarixi, ish va safar maqsadingizni ko‘rib chiqib, aniq va izchil pozitsiya tuzamiz.' },
            { t: 'DS-160 anketasini aniq to‘ldiramiz', d: 'Konsul qarorining katta qismi DS-160 ga tayanadi — xato va ziddiyatlarsiz tayyorlaymiz.' },
            { t: 'Toshkentda suhbatga yozilish', d: 'Shaxsiy kabinet ochish, yig‘im va yaqin sanani tanlashda yordam beramiz.' },
            { t: 'Konsul bilan suhbatga tayyorgarlik', d: 'Profilingiz bo‘yicha real savollarni mashq qilamiz, shunda suhbatda o‘zingizni erkin his qilasiz.' }
          ],
          faq: [
            { q: 'Suhbatga ko‘p qog‘oz hujjat olib borish shartmi?', a: 'Konsul avvalo DS-160 va javoblaringizga qaraydi. Ish va moliya ma’lumotnomalarini o‘zingiz bilan oling, lekin faqat so‘ralsa ko‘rsating.' },
            { q: 'Avval rad javobi bo‘lgan bo‘lsa yana topshirsa bo‘ladimi?', a: 'Agar sharoit o‘zgargan bo‘lsa (daromad, yangi sayohatlar) yoki oldingi anketa zaif to‘ldirilgan bo‘lsa — ha. Holatingizni birga ko‘rib chiqamiz.' },
            { q: 'Toshkentda suhbat qaysi tilda o‘tadi?', a: 'Tanlovingizga ko‘ra o‘zbek, rus yoki ingliz tilida.' },
            { q: 'Viza chiqishiga 100% kafolat berasizmi?', a: 'Qarorni faqat konsul qabul qiladi. Biz DS-160 dagi xatolarni bartaraf qilamiz va sizni suhbatga puxta tayyorlaymiz.' }
          ]
        }
      },

      uk: {
        code: 'uk',
        img: 'img/vz-london-thames.jpg',
        ru: {
          tab: 'Великобритания',
          heading: 'Виза в Великобританию из Ташкента',
          lead: 'Standard Visitor Visa (туризм, гости, бизнес): британское консульство не проводит собеседований — всё решает чистота анкеты, финансовая логика и переводы на английский.',
          facts: [
            { k: 'Консульский сбор', v: 'от £127 (Standard Visitor до 6 мес., оплата онлайн)' },
            { k: 'Срок рассмотрения', v: 'Обычно ~3 недели после сдачи биометрии' },
            { k: 'Подача в Ташкенте', v: 'Онлайн-заявка + загрузка переводов + биометрия в ВЦ' },
            { k: 'Особенность', v: 'Все документы не на английском требуют заверенного перевода' }
          ],
          docs: [
            'Действующий загранпаспорт и копии старых виз (Шенген, США и др.)',
            'Справка с работы с доходом, должностью и датами отпуска + перевод на англ.',
            'Выписка из банка за 6 месяцев с понятным происхождением средств',
            'Подтверждение дохода (выписки о зарплате, налоговые / документы ИП)',
            'Маршрут поездки, брони отелей или письмо-приглашение от принимающей стороны',
            'Документы о семейных и имущественных связях в Узбекистане (с переводом)'
          ],
          steps: [
            { t: 'Финансовый аудит кейса', d: 'Для Великобритании критично, чтобы цифры в справке с работы совпадали с поступлениями в банковской выписке — проверяем это заранее.' },
            { t: 'Онлайн-анкета GOV.UK и переводы', d: 'Заполняем подробную анкету на английском и организуем корректный перевод всех справок.' },
            { t: 'Загрузка документов и запись в ВЦ', d: 'Формируем структурированный цифровой пакет и записываем на сдачу биометрии в Ташкенте.' },
            { t: 'Сопровождение до получения паспорта', d: 'Отслеживаем статус рассмотрения и уведомляем о готовности.' }
          ],
          faq: [
            { q: 'Почему в британской визе так важна банковская выписка?', a: 'Офицеры UKVI проверяют не просто остаток, а соответствие ваших ежемесячных доходов и расходов. Резкие необъяснимые пополнения перед подачей часто вызывают вопросы.' },
            { q: 'Нужно ли личное собеседование?', a: 'Для туристической визы собеседование обычно не требуется — в визовом центре в Ташкенте вы только сдаёте отпечатки пальцев и фото.' },
            { q: 'Подойдёт ли перевод на английский без нотариуса?', a: 'По правилам UKVI перевод должен содержать подтверждение точности, дату, имя и контакты переводчика/бюро. Мы готовим переводы строго по этому стандарту.' },
            { q: 'Можно ли получить визу сразу на 2 года?', a: 'Да, но если это первая британская виза, обычно разумнее начинать с полугодовой (6 months Standard Visitor).' }
          ]
        },
        uz: {
          tab: 'Buyuk Britaniya',
          heading: 'Toshkentdan Buyuk Britaniya vizasi',
          lead: 'Standard Visitor Visa (turizm, mehmon, biznes): Britaniya elchixonasida suhbat bo‘lmaydi — qarorni anketaning aniqligi, moliyaviy mantiq va ingliz tilidagi tarjimalar hal qiladi.',
          facts: [
            { k: 'Konsullik yig‘imi', v: '£127 dan (6 oygacha Standard Visitor, onlayn to‘lov)' },
            { k: 'Ko‘rib chiqish muddati', v: 'Biometriyadan so‘ng odatda ~3 hafta' },
            { k: 'Toshkentda topshirish', v: 'Onlayn ariza + tarjimalar yuklash + viza markazida biometriya' },
            { k: 'Muhim jihati', v: 'Ingliz tilida bo‘lmagan barcha hujjatlar tarjima qilinishi shart' }
          ],
          docs: [
            'Xorijga chiqish pasporti va avvalgi vizalar nusxasi',
            'Ish joyidan ma’lumotnoma (maosh, lavozim, ta’til sanalari) + inglizcha tarjima',
            '6 oylik bank ko‘chirmasi (mablag‘ manbasi tushunarli bo‘lishi kerak)',
            'Daromad tasdig‘i (maosh tushumlari yoki YaTT/soliq hujjatlari)',
            'Safar rejasi, mehmonxona broni yoki taklifnoma',
            'O‘zbekistondagi oila va mulk hujjatlari (tarjimasi bilan)'
          ],
          steps: [
            { t: 'Moliyaviy hujjatlar auditi', d: 'Buyuk Britaniya uchun ish joyidagi maosh bank ko‘chirmasidagi tushumlarga mos kelishi juda muhim — oldindan tekshiramiz.' },
            { t: 'GOV.UK anketasi va tarjimalar', d: 'Ingliz tilidagi batafsil arizani to‘ldiramiz va barcha hujjatlarni talab bo‘yicha tarjima qilamiz.' },
            { t: 'Yuklash va biometriyaga yozilish', d: 'Hujjatlar to‘plamini yuklaymiz va Toshkentdagi viza markaziga yozamiz.' },
            { t: 'Pasport tayyor bo‘lguncha kuzatuv', d: 'Ariza holatini kuzatamiz va tayyor bo‘lganda xabar beramiz.' }
          ],
          faq: [
            { q: 'Nega bank ko‘chirmasi bu qadar muhim?', a: 'UKVI ofitserlari faqat qoldiqni emas, oylik daromad va xarajatlar mantiqini tekshiradi.' },
            { q: 'Suhbat bo‘ladimi?', a: 'Odatda yo‘q — viza markazida faqat barmoq izi va surat topshiriladi.' },
            { q: 'Tarjima qanday standartda bo‘lishi kerak?', a: 'UKVI talabiga ko‘ra tarjimada tarjimon/byuro tasdig‘i, sana va aloqa ma’lumotlari bo‘lishi shart.' },
            { q: 'Darhol 2 yillik viza olsa bo‘ladimi?', a: 'Agar birinchi marta topshirayotgan bo‘lsangiz, odatda 6 oylik vizadan boshlash ma’qul.' }
          ]
        }
      },

      canada: {
        code: 'canada',
        img: 'img/vz-toronto.webp',
        ru: {
          tab: 'Канада',
          heading: 'Виза в Канаду из Ташкента',
          lead: 'Гостевая и туристическая виза (TRV): подаётся полностью онлайн через портал IRCC, а биометрию сдают в визовом центре VFS Global. Часто выдают до конца срока действия паспорта.',
          facts: [
            { k: 'Сборы IRCC', v: '100 CAD сбор + 85 CAD биометрия (оплата картой онлайн)' },
            { k: 'Формат подачи', v: 'Полностью онлайн (IRCC) + биометрия в визовом центре' },
            { k: 'Срок действия', v: 'Часто мультивиза до окончания срока паспорта (до 10 лет)' },
            { k: 'Когда начинать', v: 'За 2–4 месяца до поездки (сроки IRCC меняются по сезону)' }
          ],
          docs: [
            'Действующий загранпаспорт и сканы всех страниц с визами и штампами',
            'Справка с работы / документы на бизнес + перевод на английский',
            'Банковская выписка за 4–6 месяцев, подтверждающая средства на поездку',
            'Подробный план поездки (Letter of Explanation) и брони отелей',
            'Документы о семье (форма IMM 5645) и связях с Узбекистаном',
            'Приглашение от родственников/друзей в Канаде (если поездка в гости)'
          ],
          steps: [
            { t: 'Анализ профиля и стратегии', d: 'Проверяем визовую историю (наличие Шенгена/США/UK заметно усиливает заявку) и подбираем сильный перечень документов.' },
            { t: 'Подготовка форм IRCC и Letter of Explanation', d: 'Заполняем анкеты, переводим справки на английский и пишем ясное сопроводительное письмо офицеру.' },
            { t: 'Онлайн-подача и сдача биометрии', d: 'Отправляем пакет через портал IRCC и записываем вас на сдачу биометрии после получения письма BIL.' },
            { t: 'Отправка паспорта на вклейку визы', d: 'После одобрения организуем передачу паспорта в визовый центр для вклейки визы.' }
          ],
          faq: [
            { q: 'Есть ли собеседование на визу в Канаду?', a: 'Как правило, нет — канадский офицер принимает решение по онлайн-документам и сопроводительному письму.' },
            { q: 'Где сдаётся биометрия?', a: 'После онлайн-подачи приходит письмо (Biometric Instruction Letter), с которым нужно сдать отпечатки и фото в аккредитованном центре VFS Global.' },
            { q: 'Правда ли, что визу дают до конца паспорта?', a: 'Да, при одобрении Канада часто выдаёт многократную визу вплоть до срока окончания вашего паспорта, поэтому лучше подаваться с «свежим» паспортом.' },
            { q: 'Можно ли податься в Канаду с «чистым» паспортом?', a: 'Податься можно, но требования к финансовым и семейным связям с родиной будут выше — заранее честно оценим перспективы на консультации.' }
          ]
        },
        uz: {
          tab: 'Kanada',
          heading: 'Toshkentdan Kanada vizasi',
          lead: 'Turizm va mehmon vizasi (TRV): to‘liq onlayn IRCC portali orqali topshiriladi, biometriya VFS Global markazida olinadi. Ko‘pincha pasport muddati tugaguncha beriladi.',
          facts: [
            { k: 'IRCC yig‘imlari', v: '100 CAD ariza + 85 CAD biometriya (onlayn to‘lov)' },
            { k: 'Topshirish tartibi', v: 'To‘liq onlayn (IRCC) + viza markazida biometriya' },
            { k: 'Amal qilish muddati', v: 'Ko‘pincha pasport muddatigacha ko‘p martalik viza' },
            { k: 'Qachon boshlash kerak', v: 'Safardan 2–4 oy oldin' }
          ],
          docs: [
            'Xorijga chiqish pasporti va barcha viza/shtampli sahifalar skani',
            'Ish joyidan ma’lumotnoma yoki biznes hujjatlari + inglizcha tarjima',
            '4–6 oylik bank ko‘chirmasi',
            'Safar rejasi (Letter of Explanation) va mehmonxona bronlari',
            'Oila haqida ma’lumot (IMM 5645) va O‘zbekistondagi mulk/aloqalar',
            'Kanadadan taklifnoma (mehmon safari bo‘lsa)'
          ],
          steps: [
            { t: 'Profil va strategiya tahlili', d: 'Sayohat tarixi (Shengen/AQSh/UK vizalari arizani kuchaytiradi) va hujjatlar ro‘yxatini ko‘rib chiqamiz.' },
            { t: 'IRCC anketalari va tushuntirish xati', d: 'Anketalarni to‘ldiramiz, tarjimalar va aniq Letter of Explanation tayyorlaymiz.' },
            { t: 'Onlayn topshirish va biometriya', d: 'IRCC orqali yuboramiz va BIL xati kelgach VFS Global ga biometriyaga yozamiz.' },
            { t: 'Pasportga viza yopishtirish', d: 'Tasdiqlangach pasportni viza markaziga topshirish jarayonida yordam beramiz.' }
          ],
          faq: [
            { q: 'Kanada vizasida suhbat bo‘ladimi?', a: 'Odatda yo‘q — qaror onlayn hujjatlar asosida qabul qilinadi.' },
            { q: 'Biometriya qayerda topshiriladi?', a: 'Onlayn topshirishdan so‘ng keladigan BIL xati bilan VFS Global markazida.' },
            { q: 'Viza pasport muddati oxirigacha beriladimi?', a: 'Ko‘pincha ha — shuning uchun amal qilish muddati uzoqroq pasport bilan topshirgan ma’qul.' },
            { q: 'Bo‘sh pasport bilan topshirsa bo‘ladimi?', a: 'Mumkin, lekin moliya va vatandagi aloqalar kuchli ko‘rsatilishi kerak.' }
          ]
        }
      },

      japan: {
        code: 'japan',
        img: U('1493976040374-85c8e12f0c0e', 1100),
        ru: {
          tab: 'Япония',
          heading: 'Виза в Японию из Ташкента',
          lead: 'Одно из самых выгодных направлений для граждан Узбекистана: консульский сбор за японскую визу составляет $0, а подача проходит прямо в посольстве Японии в Ташкенте.',
          facts: [
            { k: 'Консульский сбор', v: '$0 (бесплатно для граждан Узбекистана)' },
            { k: 'Срок рассмотрения', v: 'Обычно 5–10 рабочих дней после подачи' },
            { k: 'Подача в Ташкенте', v: 'Посольство Японии в Ташкенте (по записи)' },
            { k: 'Ключевое требование', v: 'Чёткий маршрут по дням (Schedule of Stay) + брони отелей' }
          ],
          docs: [
            'Действующий загранпаспорт и копия внутреннего паспорта / ID-карты',
            'Заполненная визовая анкета и 2 фото 4,5×4,5 см (или 3,5×4,5 см)',
            'Подробная программа пребывания по дням (Schedule of Stay) на английском',
            'Брони авиабилетов и отелей по каждому городу (Токио, Киото, Осака и др.)',
            'Справка с места работы с указанием должности и зарплаты',
            'Выписка из банка с достаточным остатком на поездку'
          ],
          steps: [
            { t: 'Составляем реалистичный маршрут по Японии', d: 'Посольство внимательно проверяет программу по дням — расписываем логичный маршрут (Токио, Киото, Осака, Фудзи) с реальными отелями.' },
            { t: 'Готовим полный пакет документов', d: 'Заполняем анкету, Schedule of Stay и проверяем справки с работы и банка.' },
            { t: 'Подача в посольство Японии в Ташкенте', d: 'Подсказываем порядок записи и сдачи пакета — консульский сбор для граждан РУз равен нулю.' },
            { t: 'Получение визы и подбор перелёта', d: 'После выхода паспорта можем сразу забронировать удобный перелёт из Ташкента и отели по маршруту.' }
          ],
          faq: [
            { q: 'Правда ли, что консульский сбор для граждан Узбекистана — $0?', a: 'Да, по двустороннему соглашению граждане Узбекистана освобождены от уплаты консульского сбора за японскую визу.' },
            { q: 'Нужен ли гарант в Японии для туристической визы?', a: 'Нет, для самостоятельной туристической поездки достаточно подтвердить собственные финансы, работу и программу пребывания.' },
            { q: 'Когда лучше подавать документы на сакуру или осенние клёны?', a: 'На весну (март–апрель) и осень (ноябрь) спрос максимальный — лучше обращаться за 1,5–2 месяца до вылета.' },
            { q: 'Обязательно ли выкупать билеты до визы?', a: 'Достаточно брони авиабилетов и отелей, которые совпадают с вашим Schedule of Stay.' }
          ]
        },
        uz: {
          tab: 'Yaponiya',
          heading: 'Toshkentdan Yaponiya vizasi',
          lead: 'O‘zbekiston fuqarolari uchun eng qulay yo‘nalishlardan biri: Yaponiya vizasi uchun konsullik yig‘imi $0, hujjatlar esa Toshkentdagi Yaponiya elchixonasiga topshiriladi.',
          facts: [
            { k: 'Konsullik yig‘imi', v: '$0 (O‘zbekiston fuqarolari uchun bepul)' },
            { k: 'Ko‘rib chiqish muddati', v: 'Topshirilgandan so‘ng odatda 5–10 ish kuni' },
            { k: 'Toshkentda topshirish', v: 'Toshkentdagi Yaponiya elchixonasi' },
            { k: 'Asosiy talab', v: 'Kunma-kun safar rejasi (Schedule of Stay) + mehmonxona bronlari' }
          ],
          docs: [
            'Xorijga chiqish pasporti va ID-karta nusxasi',
            'To‘ldirilgan viza anketasi va fotosurat',
            'Ingliz tilida kunma-kun safar dasturi (Schedule of Stay)',
            'Har bir shahar bo‘yicha aviachipta va mehmonxona bronlari (Tokio, Kioto, Osaka)',
            'Ish joyidan lavozim va maosh ko‘rsatilgan ma’lumotnoma',
            'Safar xarajatini qoplaydigan bank ko‘chirmasi'
          ],
          steps: [
            { t: 'Mantiqiy safar marshrutini tuzamiz', d: 'Elchixona kunlik dasturni sinchiklab tekshiradi — Tokio, Kioto, Osaka bo‘yicha real reja tayyorlaymiz.' },
            { t: 'Hujjatlar to‘plamini tayyorlaymiz', d: 'Anketa, Schedule of Stay va ish/bank ma’lumotnomalarini tekshiramiz.' },
            { t: 'Toshkentdagi Yaponiya elchixonasiga topshirish', d: 'Qabul tartibini tushuntiramiz — O‘zbekiston fuqarolari uchun konsullik yig‘imi bepul.' },
            { t: 'Viza va turni yakunlash', d: 'Viza chiqqach Toshkentdan qulay reys va mehmonxonalarni bron qilib beramiz.' }
          ],
          faq: [
            { q: 'Konsullik yig‘imi rostdan ham $0 mi?', a: 'Ha, ikki tomonlama kelishuvga ko‘ra O‘zbekiston fuqarolari Yaponiya vizasi yig‘imidan ozod.' },
            { q: 'Yaponiyada kafil (garant) kerakmi?', a: 'Turizm uchun shaxsiy moliyaviy ta’minot, ish ma’lumotnomasi va kunlik dastur kifoya.' },
            { q: 'Sakura mavsumi uchun qachon topshirish kerak?', a: 'Bahor (mart–aprel) va kuz (noyabr) mavsumlarida uchishdan 1,5–2 oy oldin boshlagan ma’qul.' },
            { q: 'Chiptani oldindan sotib olish shartmi?', a: 'Yo‘q, Schedule of Stay ga mos chipta va mehmonxona broni yetarli.' }
          ]
        }
      },

      evisa: {
        code: 'evisa',
        img: U('1525625293386-3f8f99389edd', 1100),
        ru: {
          tab: 'Электронные визы (e-Visa)',
          heading: 'Электронные визы (e-Visa) онлайн',
          lead: 'Оформление без похода в посольство и очередей: вы присылаете фото паспорта в Telegram, а готовую электронную визу мы отправляем вам в PDF.',
          facts: [
            { k: 'Формат', v: '100% дистанционно — без визита в посольство и биометрии' },
            { k: 'Срок оформления', v: 'В среднем от 2 до 5 рабочих дней' },
            { k: 'Доступные страны', v: 'Сингапур, Саудовская Аравия, Вьетнам (материк), Индия' },
            { k: 'Что нужно от вас', v: 'Скан загранпаспорта, фото на светлом фоне и даты поездки' }
          ],
          evisaCountries: [
            {
              name: 'Сингапур',
              meta: '3–5 рабочих дней · электронная виза PDF',
              desc: 'Часто оформляем вместе с туром в Малайзию или на Бали. Без визита в посольство.',
              tg: 'Здравствуйте! Интересует электронная виза в Сингапур (из Ташкента). Подскажите сроки и стоимость.'
            },
            {
              name: 'Вьетнам (материк)',
              meta: '3–5 рабочих дней · для Нячанга, Дананга, Ханоя',
              desc: 'На остров Фукуок виза не нужна, а для Нячанга и материкового Вьетнама оформим e-Visa вместе с туром или отдельно.',
              tg: 'Здравствуйте! Нужна электронная виза (e-Visa) во Вьетнам. Подскажите сроки и стоимость.'
            },
            {
              name: 'Саудовская Аравия',
              meta: '1–4 рабочих дня · туризм / поездки в Джидду и Эр-Рияд',
              desc: 'Поможем с оформлением электронной визы для туристических поездок, мероприятий или стыковок.',
              tg: 'Здравствуйте! Интересует электронная виза в Саудовскую Аравию. Подскажите условия и стоимость.'
            },
            {
              name: 'Индия (e-Visa)',
              meta: '2–4 рабочих дня · туризм, Гоа, Дели, аюрведа',
              desc: 'Быстрое заполнение официальной анкеты e-Tourist Visa без ошибок в фото и данных паспорта.',
              tg: 'Здравствуйте! Нужна электронная виза (e-Visa) в Индию. Подскажите сроки и стоимость.'
            }
          ],
          docs: [
            'Чёткий цветной скан главной страницы загранпаспорта (срок действия от 6 мес.)',
            'Цифровое фото на светлом фоне (можно сделать на телефон — подскажем формат)',
            'Примерные даты поездки и город прилёта',
            'Бронь отеля и перелёта (если ещё нет — подготовим)'
          ],
          steps: [
            { t: 'Отправляете скан паспорта в Telegram', d: 'Проверяем срок действия паспорта и уточняем цель и даты поездки.' },
            { t: 'Заполняем и подаём заявку онлайн', d: 'Берём на себя анкету, корректную обрезку фото и оплату госпошлины международной картой.' },
            { t: 'Контролируем статус до выхода', d: 'Отслеживаем рассмотрение в официальной системе миграции.' },
            { t: 'Присылаем готовую визу в PDF', d: 'Остаётся распечатать лист e-Visa или сохранить в телефоне перед вылетом.' }
          ],
          faq: [
            { q: 'Нужно ли отдавать оригинал паспорта?', a: 'Нет. Для электронных виз нужен только скан главной страницы загранпаспорта — паспорт всё время остаётся у вас.' },
            { q: 'Как оплачивается госпошлина, если у меня нет валютной карты?', a: 'Оплату зарубежного сбора мы берём на себя — вы рассчитываетесь с агентством удобным способом в Ташкенте.' },
            { q: 'Нужна ли виза во Вьетнам, если я лечу только на Фукуок?', a: 'При прямом перелёте на остров Фукуок гражданам Узбекистана виза до 30 дней не требуется. e-Visa нужна для Нячанга, Камрани, Дананга и Ханоя.' },
            { q: 'За сколько дней лучше подаваться на e-Visa?', a: 'Рекомендуем обращаться минимум за 10–14 дней до вылета, чтобы был запас на выходные и праздники принимающей страны.' }
          ]
        },
        uz: {
          tab: 'Elektron vizalar (e-Visa)',
          heading: 'Elektron vizalar (e-Visa) onlayn',
          lead: 'Elchixonaga bormasdan va navbatsiz rasmiylashtirish: Telegramda pasport suratini yuborasiz, tayyor elektron vizani PDF ko‘rinishida qaytaramiz.',
          facts: [
            { k: 'Format', v: '100% masofaviy — elchixona va biometriyasiz' },
            { k: 'Muddat', v: 'O‘rtacha 2 dan 5 ish kunigacha' },
            { k: 'Mavjud davlatlar', v: 'Singapur, Saudiya Arabistoni, Vetnam (materik), Hindiston' },
            { k: 'Sizdan nima kerak', v: 'Xorijga chiqish pasporti skani, oq fondagi surat va sanalar' }
          ],
          evisaCountries: [
            {
              name: 'Singapur',
              meta: '3–5 ish kuni · PDF elektron viza',
              desc: 'Ko‘pincha Malayziya yoki Bali sayohati bilan birga rasmiylashtiramiz.',
              tg: 'Assalomu alaykum! Singapurga elektron viza qiziqtiryapti. Muddati va narxini ayta olasizmi?'
            },
            {
              name: 'Vetnam (materik)',
              meta: '3–5 ish kuni · Nyachang, Danang, Xanoy uchun',
              desc: 'Fukuok oroliga viza shart emas, Nyachang va materik uchun e-Visa rasmiylashtirib beramiz.',
              tg: 'Assalomu alaykum! Vetnamga elektron viza (e-Visa) kerak. Muddati va narxini ayta olasizmi?'
            },
            {
              name: 'Saudiya Arabistoni',
              meta: '1–4 ish kuni · turizm / Jidda va Ar-Riyod',
              desc: 'Turistik safar va tadbirlar uchun elektron vizani tez rasmiylashtiramiz.',
              tg: 'Assalomu alaykum! Saudiya Arabistoniga elektron viza shartlari va narxini bilmoqchi edim.'
            },
            {
              name: 'Hindiston (e-Visa)',
              meta: '2–4 ish kuni · turizm, Goa, Dehli',
              desc: 'Rasmiy e-Tourist Visa anketasini xatosiz to‘ldirish va topshirish.',
              tg: 'Assalomu alaykum! Hindistonga elektron viza (e-Visa) kerak. Muddati va narxini ayta olasizmi?'
            }
          ],
          docs: [
            'Xorijga chiqish pasporti asosiy sahifasining aniq skani (kamida 6 oy amal qilishi kerak)',
            'Oq fondagi raqamli fotosurat (telefondan ham bo‘ladi — talabni aytamiz)',
            'Taxminiy uchish sanalari va shahar',
            'Mehmonxona va chipta broni (hali bo‘lmasa tayyorlab beramiz)'
          ],
          steps: [
            { t: 'Telegramda pasport skanini yuborasiz', d: 'Pasport muddatini va safar sanalarini tekshiramiz.' },
            { t: 'Onlayn anketa va to‘lovni bajaramiz', d: 'Anketa to‘ldirish, suratni moslash va xalqaro karta orqali to‘lovni o‘z zimmamizga olamiz.' },
            { t: 'Ariza holatini kuzatamiz', d: 'Rasmiy migratsiya tizimida jarayonni nazorat qilamiz.' },
            { t: 'Tayyor PDF vizani yuboramiz', d: 'Uchishdan oldin telefonda saqlash yoki chop etish kifoya.' }
          ],
          faq: [
            { q: 'Pasportning asl nusxasini topshirish kerakmi?', a: 'Yo‘q. Faqat pasport skani kerak — pasportingiz o‘zingizda qoladi.' },
            { q: 'Menda valyuta kartasi bo‘lmasa yig‘im qanday to‘lanadi?', a: 'Xorijiy yig‘imni biz to‘laymiz — siz Toshkentda o‘zingizga qulay usulda hisob-kitob qilasiz.' },
            { q: 'Faqat Fukuokka uchsam Vetnam vizasi kerakmi?', a: 'Fukuokka to‘g‘ridan-to‘g‘ri reys bilan 30 kungacha vizasiz. e-Visa Nyachang va materik uchun kerak.' },
            { q: 'Qancha oldin murojaat qilish kerak?', a: 'Bayram va dam olish kunlarini hisobga olib, uchishdan kamida 10–14 kun oldin murojaat qilgan ma’qul.' }
          ]
        }
      }
    }
  };
})();
