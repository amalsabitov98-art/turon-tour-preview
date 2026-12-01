// Интерактивная логика страницы авторского тура «Загадочный Karadeniz» (RU / UZ)
(() => {
  const data = window.TURON_KARADENIZ;
  if (!data) return;

  const lang = document.documentElement.lang === 'uz' ? 'uz' : 'ru';
  const T = data.UI[lang] || data.UI.ru;
  const order = data.order;

  const qs = (sel, root = document) => root.querySelector(sel);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function getRouteFromUrl() {
    const p = new URLSearchParams(location.search).get('route');
    return order.includes(p) ? p : order[0];
  }

  let activeRoute = getRouteFromUrl();
  const reqState = {
    route: T.reqOptions.route[activeRoute === 'batumi-rize' ? 1 : 0],
    when: T.reqOptions.when[0],
    people: T.reqOptions.people[1],
    notes: []
  };

  // Заполнить статические заголовки
  document.title = T.pageTitle;
  const setTxt = (id, value) => {
    const n = qs('#' + id);
    if (n) n.textContent = value;
  };
  setTxt('k-crumb-tour', T.crumbTour);
  setTxt('k-cta-primary', T.heroCtaPrimary);
  setTxt('k-cta-tg', T.heroCtaSecondary);
  setTxt('k-hl-title', T.highlightsTitle);
  setTxt('k-hl-sub', T.highlightsSub);
  setTxt('k-it-title', T.itineraryTitle);
  setTxt('k-it-sub', T.itinerarySub);
  setTxt('k-it-note', T.itineraryNote);
  setTxt('k-cmp-title', T.compareTitle);
  setTxt('k-cmp-sub', T.compareSub);
  setTxt('k-inc-title', T.includedTitle);
  setTxt('k-inc-head', T.includedHead);
  setTxt('k-ext-head', T.extraHead);
  setTxt('k-faq-title', T.faqTitle);
  setTxt('k-req-title', T.reqTitle);
  setTxt('k-req-sub', T.reqSub);
  setTxt('k-lbl-route', T.reqRouteLabel);
  setTxt('k-lbl-when', T.reqWhenLabel);
  setTxt('k-lbl-people', T.reqPeopleLabel);
  setTxt('k-lbl-notes', T.reqNotesLabel);
  setTxt('k-req-preview-lbl', T.reqPreviewLabel);
  setTxt('k-req-send', T.reqSendBtn);
  setTxt('k-req-copy', T.reqCopyBtn);
  setTxt('k-req-call-note', T.reqCallNote);

  // Локации (6 карточек с реальными фото)
  const hlGrid = qs('#k-highlights');
  if (hlGrid) {
    hlGrid.innerHTML = '';
    T.highlights.forEach((spot) => {
      const card = el('article', 'k-spot');
      const wrap = el('div', 'k-spot__img');
      const img = document.createElement('img');
      img.src = spot.img;
      img.alt = spot.title;
      img.loading = 'lazy';
      wrap.appendChild(img);
      const body = el('div', 'k-spot__body');
      body.append(
        el('span', 'k-spot__place', spot.place),
        el('h3', '', spot.title),
        el('p', '', spot.text)
      );
      card.append(wrap, body);
      hlGrid.appendChild(card);
    });
  }

  // Включено / дополнительно
  const fillList = (id, items) => {
    const ul = qs('#' + id);
    if (!ul) return;
    ul.innerHTML = '';
    items.forEach((txt) => ul.appendChild(el('li', '', txt)));
  };
  fillList('k-inc-list', T.included);
  fillList('k-ext-list', T.extra);

  // FAQ
  const faqRoot = qs('#k-faq');
  if (faqRoot) {
    faqRoot.innerHTML = '';
    T.faqs.forEach((item, idx) => {
      const d = document.createElement('details');
      if (idx === 0) d.open = true;
      d.append(el('summary', '', item.q), el('p', '', item.a));
      faqRoot.appendChild(d);
    });
  }

  function syncLanguageLink() {
    const langLink = qs('#language');
    if (!langLink) return;
    const targetFile = lang === 'uz' ? 'karadeniz.html' : 'karadeniz-uz.html';
    langLink.href = `${targetFile}?route=${encodeURIComponent(activeRoute)}`;
  }

  function renderTopTabs() {
    const strip = qs('#k-strip-list');
    const inline = qs('#k-inline-switch');
    if (strip) {
      strip.innerHTML = '';
      order.forEach((id) => {
        const r = T.routes[id];
        const btn = el('button', 'k-tab');
        btn.type = 'button';
        btn.dataset.route = id;
        btn.setAttribute('aria-pressed', String(id === activeRoute));
        btn.append(el('span', '', r.tab), el('span', 'k-tab__meta', r.tabMeta));
        btn.addEventListener('click', () => setRoute(id, false));
        strip.appendChild(btn);
      });
    }
    if (inline) {
      inline.innerHTML = '';
      order.forEach((id) => {
        const r = T.routes[id];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = r.tab;
        btn.setAttribute('aria-pressed', String(id === activeRoute));
        btn.addEventListener('click', () => setRoute(id, false));
        inline.appendChild(btn);
      });
    }
  }

  function renderCompare() {
    const root = qs('#k-compare');
    if (!root) return;
    root.innerHTML = '';
    T.compareCards.forEach((c) => {
      const isAct = c.id === activeRoute;
      const card = el('article', 'k-route-card' + (isAct ? ' is-active' : ''));
      const top = el('div', 'k-route-card__top');
      top.appendChild(el('span', 'k-route-card__tag', c.tag));
      if (isAct) top.appendChild(el('span', 'k-route-card__active', T.activeRouteBadge));
      const ul = document.createElement('ul');
      c.points.forEach((pt) => ul.appendChild(el('li', '', pt)));
      card.append(top, el('h3', '', c.name), ul);
      if (!isAct) {
        const btn = el('button', 'k-btn k-btn--ghost k-route-card__btn', T.switchRouteBtn);
        btn.type = 'button';
        btn.addEventListener('click', () => setRoute(c.id, true));
        card.appendChild(btn);
      }
      root.appendChild(card);
    });
  }

  function renderRoute() {
    const r = T.routes[activeRoute];
    if (!r) return;

    setTxt('k-crumb-name', r.tab);
    setTxt('k-kicker', r.heroKicker);
    setTxt('k-title', r.title);
    setTxt('k-lead', r.lead);
    setTxt('k-hero-badge', r.photoBadge);

    const img = qs('#k-hero-img');
    if (img) {
      img.src = r.photo;
      img.alt = r.photoAlt;
    }

    const facts = qs('#k-facts');
    if (facts) {
      facts.innerHTML = '';
      T.factsLabels.forEach((label, i) => {
        const box = el('div', 'k-fact');
        box.append(el('dt', '', label), el('dd', '', r.facts[i] || ''));
        facts.appendChild(box);
      });
    }

    // Hero Telegram CTA с выбранным маршрутом
    const heroTg = qs('#k-cta-tg');
    if (heroTg) {
      const quickMsg = lang === 'uz'
        ? `Assalomu alaykum! «Sirli Karadeniz» (${r.tab}) turi bo‘yicha yaqin sanalar va narxni bilmoqchi edim.`
        : `Здравствуйте! Подскажите, пожалуйста, ближайшие даты и стоимость тура «Загадочный Karadeniz» (${r.tab}).`;
      heroTg.href = `${data.telegram}?text=${encodeURIComponent(quickMsg)}`;
    }

    // Программа по дням
    const daysRoot = qs('#k-days');
    if (daysRoot) {
      daysRoot.innerHTML = '';
      r.days.forEach((d) => {
        const row = el('article', 'k-day');
        const side = el('div', 'k-day__side');
        side.append(el('span', 'k-day__num', d.day), el('span', 'k-day__place', d.place));

        const body = el('div', 'k-day__body');
        body.appendChild(el('h3', '', d.title));
        const ul = el('ul', 'k-day__list');
        d.items.forEach((line) => ul.appendChild(el('li', '', line)));
        body.appendChild(ul);

        if (d.optional) {
          const opt = el('p', 'k-day__opt');
          opt.append(el('strong', '', `${T.optionalLabel}: `), document.createTextNode(d.optional));
          body.appendChild(opt);
        }

        row.append(side, body);
        daysRoot.appendChild(row);
      });
    }

    renderTopTabs();
    renderCompare();
    syncLanguageLink();
  }

  function renderChipGroup(containerId, options, isMulti, stateKey) {
    const root = qs('#' + containerId);
    if (!root) return;
    root.innerHTML = '';
    options.forEach((opt) => {
      const btn = el('button', 'k-chip', opt);
      btn.type = 'button';
      const active = isMulti ? reqState[stateKey].includes(opt) : reqState[stateKey] === opt;
      btn.setAttribute('aria-pressed', String(active));
      btn.addEventListener('click', () => {
        if (isMulti) {
          const idx = reqState[stateKey].indexOf(opt);
          if (idx >= 0) reqState[stateKey].splice(idx, 1);
          else reqState[stateKey].push(opt);
        } else {
          reqState[stateKey] = opt;
        }
        renderChipGroup(containerId, options, isMulti, stateKey);
        updatePreview();
      });
      root.appendChild(btn);
    });
  }

  function updatePreview() {
    const msg = T.buildMessage(reqState);
    const preview = qs('#k-req-preview');
    if (preview) preview.textContent = msg;
    const send = qs('#k-req-send');
    if (send) send.href = `${data.telegram}?text=${encodeURIComponent(msg)}`;
  }

  function renderRequestChips() {
    renderChipGroup('k-chips-route', T.reqOptions.route, false, 'route');
    renderChipGroup('k-chips-when', T.reqOptions.when, false, 'when');
    renderChipGroup('k-chips-people', T.reqOptions.people, false, 'people');
    renderChipGroup('k-chips-notes', T.reqOptions.notes, true, 'notes');
    updatePreview();
  }

  function setRoute(id, scrollToProgram) {
    if (!order.includes(id)) return;
    activeRoute = id;
    const url = new URL(location.href);
    url.searchParams.set('route', id);
    history.replaceState(null, '', url.pathname + url.search + url.hash);

    reqState.route = T.reqOptions.route[id === 'batumi-rize' ? 1 : 0];
    renderRoute();
    renderRequestChips();

    if (scrollToProgram) {
      const target = qs('#program');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Копирование текста сообщения
  const copyBtn = qs('#k-req-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = T.buildMessage(reqState);
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = T.reqCopied;
        setTimeout(() => { copyBtn.textContent = T.reqCopyBtn; }, 1800);
      } catch (_) {}
    });
  }

  renderRoute();
  renderRequestChips();
})();
