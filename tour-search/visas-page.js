(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const uz = document.documentElement.lang === 'uz' || params.get('lang') === 'uz';
  const t = (ru, other) => (uz ? other : ru);
  const id = name => document.getElementById(name);
  const DATA = window.TURON_VISAS;
  if (!DATA) return;

  const ORDER = DATA.order;
  const ITEMS = DATA.items;
  const MANAGER_TG = 'https://t.me/Aziza_Turon_tour';

  const QUIZ_OPTIONS = uz
    ? {
        purpose: ['Turizm', 'Mehmonga / qarindoshlarga', 'Biznes / konferensiya'],
        timing: ['Yaqin 1–2 oyda', '3–6 oydan keyin', 'Hali rejalashtiryapman'],
        history: ['Avval vizalar bo‘lgan', 'Birinchi marta topshiraman', 'Avval rad javobi bo‘lgan']
      }
    : {
        purpose: ['Туризм', 'В гости / к родным', 'Бизнес / конференция'],
        timing: ['В ближайшие 1–2 мес.', 'Через 3–6 месяцев', 'Пока выбираю даты'],
        history: ['Были визы за 5 лет', 'Подаюсь впервые', 'Был отказ']
      };

  const initialDir = (params.get('direction') || 'schengen').toLowerCase();
  let activeCode = Object.hasOwn(ITEMS, initialDir) ? initialDir : 'schengen';
  const checkedDocs = {};
  const quiz = {
    direction: activeCode,
    purpose: 0,
    timing: 0,
    history: 0
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function tgUrl(text) {
    const u = new URL(MANAGER_TG);
    u.searchParams.set('text', text);
    return u.href;
  }

  function pageHref(code, targetUz) {
    const file = targetUz ? 'visas-uz' : 'visas';
    return `${file}?direction=${encodeURIComponent(code)}`;
  }

  // Язык
  document.documentElement.lang = t('ru', 'uz');
  if (uz) {
    for (const node of document.querySelectorAll('[data-uz]')) node.textContent = node.dataset.uz;
    for (const node of document.querySelectorAll('[data-home]')) {
      node.href = node.getAttribute('href').replace(/^(?:\.\/|site\.html)/, 'site-uz');
    }
    for (const node of document.querySelectorAll('[data-uz-href]')) node.href = node.dataset.uzHref;
  }

  const langLink = id('language');
  const stripEl = id('v-strip-list');
  const crumbEl = id('v-crumb-name');
  const titleEl = id('v-title');
  const leadEl = id('v-lead');
  const factsEl = id('v-facts');
  const heroTgEl = id('v-hero-tg');
  const blogEl = id('v-blog-link');
  const heroImgEl = id('v-hero-img');

  const evisaSec = id('v-evisa-sec');
  const evisaGrid = id('v-evisa-grid');
  const checkCountEl = id('v-check-count');
  const checkListEl = id('v-check-list');
  const checkTgEl = id('v-check-tg');
  const stepsEl = id('v-steps');
  const faqEl = id('v-faq');

  const qDirWrap = id('vq-dir');
  const qPurposeWrap = id('vq-purpose');
  const qTimingWrap = id('vq-timing');
  const qHistoryWrap = id('vq-history');
  const qAdviceEl = id('vq-advice');
  const qTgEl = id('vq-tg');

  function updateChecklistSummary() {
    const d = uz ? ITEMS[activeCode].uz : ITEMS[activeCode].ru;
    const set = checkedDocs[activeCode] || new Set();
    const total = d.docs.length;
    const done = set.size;
    checkCountEl.textContent = t(`Готово: ${done} из ${total}`, `Tayyor: ${done} / ${total}`);

    const missing = d.docs.filter((_, i) => !set.has(i));
    const msg = uz
      ? (done > 0
          ? `Assalomu alaykum! ${d.tab} vizasi bo‘yicha yordam kerak. Hujjatlardan ${done}/${total} tasi tayyor. Yordam kerak bo‘lgan bandlar: ${missing.length ? missing.slice(0, 3).join('; ') : 'hammasini tekshirish va topshirish'}.`
          : `Assalomu alaykum! ${d.tab} vizasi uchun hujjatlar to‘plash va topshirish bo‘yicha maslahat olmoqchi edim.`)
      : (done > 0
          ? `Здравствуйте! Нужна помощь с визой (${d.tab}). Из списка уже готово ${done} из ${total}. Нужна помощь с: ${missing.length ? missing.slice(0, 3).join('; ') : 'проверкой пакета и подачей'}.`
          : `Здравствуйте! Нужна консультация по документам и подаче на визу (${d.tab}) из Ташкента.`);
    checkTgEl.href = tgUrl(msg);
  }

  function renderAdviceAndQuizLink() {
    const dirItem = ITEMS[quiz.direction] || ITEMS.schengen;
    const dirLabel = uz ? dirItem.uz.tab : dirItem.ru.tab;
    const purposeText = QUIZ_OPTIONS.purpose[quiz.purpose];
    const timingText = QUIZ_OPTIONS.timing[quiz.timing];
    const historyText = QUIZ_OPTIONS.history[quiz.history];

    let advice = '';
    if (quiz.direction === 'evisa') {
      advice = t(
        `<strong>Электронная виза (${dirLabel}):</strong> оформляется онлайн за 2–5 рабочих дней без визита в посольство — достаточно отправить скан паспорта.`,
        `<strong>Elektron viza:</strong> elchixonaga bormasdan 2–5 ish kunida onlayn rasmiylashtiriladi — pasport skanini yuborish kifoya.`
      );
    } else if (quiz.history === 2) {
      advice = t(
        `<strong>После отказа по направлению ${dirLabel}</strong> важно сначала разобрать причину прошлого отказа и усилить слабые пункты анкеты/финансов до новой подачи.`,
        `<strong>${dirLabel} bo‘yicha rad javobidan so‘ng</strong> avval oldingi sababni tahlil qilib, anketa va moliyaviy hujjatlarni kuchaytirish muhim.`
      );
    } else if (quiz.timing === 0 && (quiz.direction === 'schengen' || quiz.direction === 'usa' || quiz.direction === 'canada')) {
      advice = t(
        `<strong>Срок сжатый (${timingText}):</strong> по направлению ${dirLabel} запись на слот лучше открыть прямо сейчас, чтобы успеть к датам поездки.`,
        `<strong>Vaqt tig‘iz (${timingText}):</strong> ${dirLabel} bo‘yicha navbatga hoziroq yozilishni boshlagan ma’qul.`
      );
    } else if (quiz.direction === 'japan') {
      advice = t(
        `<strong>Япония:</strong> консульский сбор для граждан РУз — $0, рассмотрение 5–10 рабочих дней. Начнём с маршрута по дням и проверки справок.`,
        `<strong>Yaponiya:</strong> O‘zbekiston fuqarolari uchun konsullik yig‘imi $0, muddati 5–10 ish kuni. Kunlik marshrut va hujjatlardan boshlaymiz.`
      );
    } else {
      advice = t(
        `<strong>Отличный запас по времени:</strong> для направления ${dirLabel} спокойно соберём документы, проверим анкету и подберём удобный слот в Ташкенте.`,
        `<strong>Vaqt yetarli:</strong> ${dirLabel} uchun hujjatlarni shoshilmasdan tekshirib, Toshkentda qulay sanani tanlaymiz.`
      );
    }
    qAdviceEl.innerHTML = advice;

    const set = checkedDocs[quiz.direction] || new Set();
    const totalDocs = (uz ? dirItem.uz : dirItem.ru).docs.length;
    const docsPart = set.size > 0
      ? (uz ? `\nHujjatlar: ${set.size}/${totalDocs} tayyor` : `\nДокументы по чек-листу: готово ${set.size} из ${totalDocs}`)
      : '';

    const text = uz
      ? `Assalomu alaykum! Viza bo‘yicha holatimni ko‘rib chiqib bera olasizmi?\nYo‘nalish: ${dirLabel}\nMaqsad: ${purposeText}\nMuddat: ${timingText}\nViza tarixi: ${historyText}${docsPart}`
      : `Здравствуйте! Помогите разобрать кейс по визе:\nНаправление: ${dirLabel}\nЦель поездки: ${purposeText}\nСроки: ${timingText}\nВизовая история: ${historyText}${docsPart}`;
    qTgEl.href = tgUrl(text);
  }

  function renderQuiz() {
    qDirWrap.replaceChildren(
      ...ORDER.map(code => {
        const lbl = uz ? ITEMS[code].uz.tab : ITEMS[code].ru.tab;
        const btn = el('button', 'v-chip', lbl);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', String(quiz.direction === code));
        btn.addEventListener('click', () => {
          quiz.direction = code;
          renderQuiz();
        });
        return btn;
      })
    );

    const buildGroup = (wrap, key) => {
      wrap.replaceChildren(
        ...QUIZ_OPTIONS[key].map((lbl, idx) => {
          const btn = el('button', 'v-chip', lbl);
          btn.type = 'button';
          btn.setAttribute('aria-pressed', String(quiz[key] === idx));
          btn.addEventListener('click', () => {
            quiz[key] = idx;
            renderQuiz();
          });
          return btn;
        })
      );
    };
    buildGroup(qPurposeWrap, 'purpose');
    buildGroup(qTimingWrap, 'timing');
    buildGroup(qHistoryWrap, 'history');
    renderAdviceAndQuizLink();
  }

  function renderDirection(code, updateUrl) {
    activeCode = Object.hasOwn(ITEMS, code) ? code : 'schengen';
    quiz.direction = activeCode;
    const item = ITEMS[activeCode];
    const d = uz ? item.uz : item.ru;

    document.title = `${d.heading} · Turon Tour`;
    if (updateUrl && history.replaceState) {
      history.replaceState(null, '', pageHref(activeCode, uz));
    }

    langLink.href = pageHref(activeCode, !uz);
    langLink.textContent = t('UZ', 'RU');
    langLink.lang = langLink.hreflang = t('uz', 'ru');

    // Верхняя полоса направлений
    stripEl.replaceChildren(
      ...ORDER.map(k => {
        const lbl = uz ? ITEMS[k].uz.tab : ITEMS[k].ru.tab;
        const a = el('a', 'v-strip__link' + (k === activeCode ? ' is-active' : ''), lbl);
        a.href = pageHref(k, uz);
        if (k === activeCode) a.setAttribute('aria-current', 'page');
        a.addEventListener('click', e => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          renderDirection(k, true);
        });
        return a;
      })
    );
    requestAnimationFrame(() => {
      const activeTab = stripEl.querySelector('.is-active');
      if (activeTab && typeof activeTab.scrollIntoView === 'function') {
        activeTab.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
      }
    });

    // Hero
    crumbEl.textContent = d.tab;
    titleEl.textContent = d.heading;
    leadEl.textContent = d.lead;
    heroImgEl.src = item.img;
    heroImgEl.alt = d.tab;

    factsEl.replaceChildren(
      ...d.facts.map(f => {
        const box = el('div');
        box.append(el('span', 'v-fact__k', f.k), el('span', 'v-fact__v', f.v));
        return box;
      })
    );

    heroTgEl.href = tgUrl(uz
      ? `Assalomu alaykum! ${d.tab} vizasi bo‘yicha maslahat olmoqchiman (Toshkentdan).`
      : `Здравствуйте! Хочу получить консультацию по оформлению визы (${d.tab}) из Ташкента.`);

    if (d.blogHref) {
      blogEl.href = d.blogHref;
      blogEl.textContent = d.blogLabel;
      blogEl.hidden = false;
    } else {
      blogEl.hidden = true;
    }

    // Карточки стран для e-Visa
    if (Array.isArray(d.evisaCountries) && d.evisaCountries.length) {
      evisaGrid.replaceChildren(
        ...d.evisaCountries.map(ec => {
          const card = el('article', 'v-evisa-card');
          const link = el('a', '', t('Оформить e-Visa →', 'e-Visa rasmiylashtirish →'));
          link.href = tgUrl(ec.tg);
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          card.append(
            el('h3', '', ec.name),
            el('span', 'v-evisa-card__meta', ec.meta),
            el('p', '', ec.desc),
            link
          );
          return card;
        })
      );
      evisaSec.hidden = false;
    } else {
      evisaSec.hidden = true;
    }

    // Интерактивный чек-лист документов
    if (!checkedDocs[activeCode]) checkedDocs[activeCode] = new Set();
    const set = checkedDocs[activeCode];
    checkListEl.replaceChildren(
      ...d.docs.map((docText, idx) => {
        const li = el('li', 'v-checklist__item');
        const label = el('label', 'v-check-label');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = set.has(idx);
        cb.addEventListener('change', () => {
          if (cb.checked) set.add(idx);
          else set.delete(idx);
          updateChecklistSummary();
          renderAdviceAndQuizLink();
        });
        label.append(cb, el('span', '', docText));
        li.append(label);
        return li;
      })
    );
    updateChecklistSummary();

    // Этапы работы
    stepsEl.replaceChildren(
      ...d.steps.map((st, idx) => {
        const li = el('li');
        const body = el('div');
        body.append(el('strong', '', st.t), el('p', '', st.d));
        li.append(el('span', 'v-step-num', `0${idx + 1}`), body);
        return li;
      })
    );

    // FAQ
    faqEl.replaceChildren(
      ...d.faq.map((row, idx) => {
        const det = document.createElement('details');
        if (idx === 0) det.open = true;
        det.append(el('summary', '', row.q), el('p', '', row.a));
        return det;
      })
    );

    renderQuiz();
  }

  renderDirection(activeCode, false);
})();
