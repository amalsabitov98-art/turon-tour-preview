(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const uz = params.get('lang') === 'uz';
  const t = (ru, other) => (uz ? other : ru);
  const id = name => document.getElementById(name);
  const model = window.TuronResults;
  const apiBase = (model && model.api) || 'https://turon-search.81-208-174-192.sslip.io';
  const COUNTRIES = window.TURON_COUNTRIES || {};
  const ORDER = ['maldives', 'uae', 'thailand', 'turkey', 'egypt', 'vietnam'];
  const SLUG_BY_CODE = {
    maldives: 'tury-na-maldivy',
    uae: 'tury-v-oae',
    thailand: 'tury-v-tailand',
    turkey: 'tury-v-turtsiyu',
    egypt: 'tury-v-egipet',
    vietnam: 'tury-vo-vyetnam'
  };
  const countryUrl = (k, targetUz) => (SLUG_BY_CODE[k] || ('country?c=' + k)) + (targetUz ? (SLUG_BY_CODE[k] ? '?lang=uz' : '&lang=uz') : '');

  const rawCode = (params.get('c') || params.get('country') || document.body.dataset.country || 'turkey').toLowerCase();
  const code = Object.hasOwn(COUNTRIES, rawCode) ? rawCode : 'turkey';
  const entry = COUNTRIES[code];
  if (!entry) return;
  const data = uz ? entry.uz : entry.ru;

  const RU_MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const UZ_MONTHS = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function cleanText(s) {
    if (!s) return '';
    return String(s)
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ')
      .replace(/\s*ГОРЯЩИЙ\s+ТУР\s*/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tashkentTodayPlus(days) {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Tashkent',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      })
        .formatToParts(new Date())
        .map(x => [x.type, x.value])
    );
    const d = new Date(`${parts.year}-${parts.month}-${parts.day}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function addDays(iso, days) {
    const d = new Date(iso + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function searchHref({ dateFrom, dateTo, nightsFrom = 6, nightsTo = 8, adults = 2, filters } = {}) {
    const start = dateFrom || tashkentTodayPlus(2);
    const end = dateTo || addDays(start, 13);
    const query = { country: code, dateFrom: start, dateTo: end, nightsFrom, nightsTo, adults, ...(filters ? { filters } : {}) };
    if (model && typeof model.resultsHref === 'function') return model.resultsHref(query, uz);
    const p = new URLSearchParams();
    if (uz) p.set('lang', 'uz');
    p.set('country', code);
    p.set('dateFrom', start);
    p.set('dateTo', end);
    p.set('nightsFrom', String(nightsFrom));
    p.set('nightsTo', String(nightsTo));
    p.set('adults', String(adults));
    if (filters) p.set('filters', JSON.stringify(filters));
    return 'search?' + p.toString();
  }

  function tgHref() {
    const u = new URL('https://t.me/Aziza_Turon_tour');
    u.searchParams.set('text', uz
      ? `Assalomu alaykum! ${data.name} yo‘nalishi bo‘yicha tur qiziqtiryapti (Toshkentdan). Variantlarni tavsiya qila olasizmi?`
      : `Здравствуйте! Интересует тур в направление ${data.name} с вылетом из Ташкента. Подскажите лучшие варианты.`);
    return u.href;
  }

  function shortDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00Z');
    if (!Number.isFinite(d.getTime())) return iso;
    return `${d.getUTCDate()} ${(uz ? UZ_MONTHS : RU_MONTHS_SHORT)[d.getUTCMonth()]}`;
  }

  function formatSum(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)).replace(/\u00a0/g, ' ') + t(' сум', ' so‘m');
  }

  function formatUsd(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)).replace(/\u00a0/g, ' ') + ' $';
  }

  function formatLocation(resort) {
    const r = cleanText(resort);
    if (!r) return data.name;
    if (r.toLowerCase().startsWith(data.name.toLowerCase())) return r;
    return `${data.name}, ${r}`;
  }

  // Язык
  document.documentElement.lang = t('ru', 'uz');
  document.title = `${data.heading} · Turon Tour`;
  if (uz) {
    for (const node of document.querySelectorAll('[data-uz]')) node.textContent = node.dataset.uz;
    for (const node of document.querySelectorAll('[data-home]')) {
      node.href = node.getAttribute('href').replace(/^(?:\.\/|site\.html)/, 'site-uz');
    }
    for (const node of document.querySelectorAll('[data-uz-href]')) node.href = node.dataset.uzHref;
  }

  const langLink = id('language');
  langLink.href = countryUrl(code, !uz);
  langLink.textContent = t('UZ', 'RU');
  langLink.lang = langLink.hreflang = t('uz', 'ru');

  // Полоса переключения 6 стран
  const cStrip = id('c-strip-list');
  cStrip.replaceChildren(
    ...ORDER.map(key => {
      const item = COUNTRIES[key];
      const lbl = uz ? item.uz.name : item.ru.name;
      const a = el('a', 'c-strip__link' + (key === code ? ' is-active' : ''), lbl);
      a.href = countryUrl(key, uz);
      if (key === code) a.setAttribute('aria-current', 'page');
      return a;
    })
  );
  requestAnimationFrame(() => {
    const activeTab = cStrip.querySelector('.is-active');
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      activeTab.scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
    }
  });

  // Hero
  id('c-crumb-name').textContent = data.name;
  id('c-title').textContent = data.heading;
  id('c-lead').textContent = data.lead;
  const heroImg = id('c-hero-img');
  heroImg.src = entry.heroImg;
  heroImg.alt = data.name;

  id('c-facts').replaceChildren(
    ...data.facts.map(f => {
      const div = el('div');
      div.append(el('span', 'c-fact__k', f.k), el('span', 'c-fact__v', f.v));
      return div;
    })
  );

  id('c-hero-tg').href = tgHref();
  id('c-foot-tg').href = tgHref();

  const blogLink = id('c-blog-link');
  if (data.blogHref) {
    blogLink.href = data.blogHref;
    blogLink.textContent = data.blogLabel;
    blogLink.hidden = false;
  }

  // Курорты
  id('c-resorts-title').textContent = data.resortsTitle;
  id('c-resorts').replaceChildren(
    ...data.resorts.map(r => {
      const card = el('article', 'c-resort');
      const img = el('img', 'c-resort__img');
      img.src = r.img;
      img.alt = r.name;
      img.loading = 'lazy';
      const body = el('div', 'c-resort__body');
      const link = el('a', 'c-resort__link', r.cta);
      link.href = searchHref({ filters: r.filters });
      body.append(
        el('span', 'c-resort__tag', r.tag),
        el('h3', 'c-resort__name', r.name),
        el('p', 'c-resort__desc', r.desc),
        link
      );
      card.append(img, body);
      return card;
    })
  );

  // Сезонность
  id('c-seasons').replaceChildren(
    ...data.seasons.map(s => {
      const row = el('div', 'c-season-row');
      const top = el('div', 'c-season-row__top');
      top.append(el('span', 'c-season-row__name', s.name), el('span', 'c-season-row__temp', s.temp));
      row.append(top, el('p', 'c-season-row__note', s.note));
      return row;
    })
  );

  // Памятка
  id('c-tips').replaceChildren(
    ...data.tips.map(tip => {
      const li = el('li');
      li.append(el('strong', '', tip.t), el('p', '', tip.d));
      return li;
    })
  );

  // Форма подбора внизу + заголовок живой выдачи
  id('c-live-title').textContent = t(`Актуальные туры · ${data.name}`, `Dolzarb turlar · ${data.name}`);
  id('c-live-sub').textContent = t('Живые цены из Ташкента на 2 взрослых с перелётом, трансфером и страховкой', 'Toshkentdan 2 kattalar uchun parvoz, transfer va sug‘urta bilan jonli narxlar');
  const allSearchBtn = id('c-all-search');
  allSearchBtn.textContent = t(`Открыть полный поиск по направлению ${data.name} →`, `${data.name} bo‘yicha to‘liq qidiruvni ochish →`);
  allSearchBtn.href = searchHref();

  const dateInput = id('cs-date');
  const nightsInput = id('cs-nights');
  const adultsInput = id('cs-adults');
  dateInput.min = tashkentTodayPlus(1);
  dateInput.value = tashkentTodayPlus(5);

  id('c-search-form').addEventListener('submit', e => {
    e.preventDefault();
    const start = dateInput.value || tashkentTodayPlus(5);
    const [nf, nt] = nightsInput.value.split('-').map(Number);
    const adults = Number(adultsInput.value) || 2;
    location.assign(searchHref({ dateFrom: start, dateTo: addDays(start, 7), nightsFrom: nf, nightsTo: nt, adults }));
  });

  // Живая выдача: сначала мгновенно из /api/hot (allHot + countryOffers + cards),
  // и если по этой стране < 8 отелей — тихо догружаем живой /api/search до 8 отелей!
  const liveGrid = id('c-live-grid');
  const noteEl = id('c-note');
  const TARGET_COUNT = 8;

  function makeSkeletons(count) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const s = el('div', 'c-skel');
      s.setAttribute('aria-hidden', 'true');
      s.append(el('div', 'c-skel__img'), el('div', 'c-skel__line c-skel__line--short'), el('div', 'c-skel__line'));
      out.push(s);
    }
    return out;
  }

  function buildHotelNav(c, idx, usdUzs) {
    const uzsPrice = Number(c.priceUzs) > 0 ? Number(c.priceUzs) : Math.round((c.priceUsd * usdUzs) / 1000) * 1000;
    const priceDisplay = String(uzsPrice).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
    const key = 'country_' + code + '_' + String(c.hotelId || c.id || idx).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40);
    const nightsText = (c.nightsFrom === c.nightsTo ? String(c.nightsFrom) : `${c.nightsFrom}–${c.nightsTo}`) + t(' ноч.', ' kecha');
    const dateLabel = c.dateFrom === c.dateTo ? shortDate(c.dateFrom) : `${shortDate(c.dateFrom)} — ${shortDate(c.dateTo)}`;
    const sHref = searchHref({ dateFrom: c.dateFrom, dateTo: c.dateTo, nightsFrom: c.nightsFrom, nightsTo: c.nightsTo, adults: 2 });

    const hp = new URLSearchParams({
      ...(uz ? { lang: 'uz' } : {}),
      key,
      hotel: c.hotel,
      country: code,
      resort: cleanText(c.resort || ''),
      dateFrom: c.dateFrom,
      dateTo: c.dateTo,
      nightsFrom: String(c.nightsFrom),
      nightsTo: String(c.nightsTo),
      adults: '2',
      price: priceDisplay,
      priceUsd: String(c.priceUsd || Math.round(uzsPrice / usdUzs))
    });
    if (c.meal) hp.set('meal', c.meal);
    if (c.photo) hp.set('photo', c.photo);

    const payload = {
      key,
      offer: {
        hotel: c.hotel,
        hotelId: c.hotelId || undefined,
        resort: cleanText(c.resort || ''),
        priceDisplay,
        photo: c.photo || entry.heroImg,
        photos: Array.isArray(c.photos) && c.photos.length ? c.photos : undefined,
        rating: c.rating || undefined,
        description: c.description || undefined,
        lat: c.lat || undefined,
        lng: c.lng || undefined,
        meal: c.meal || '',
        roomType: c.roomType || '',
        toursCount: c.toursCount || undefined,
        tours: Array.isArray(c.tours) && c.tours.length
          ? c.tours
          : [{ date: c.dateFrom, nights: c.nightsFrom, meal: c.meal || '', room: c.roomType || '', price: uzsPrice, priceUsd: c.priceUsd || Math.round(uzsPrice / usdUzs) }]
      },
      query: { country: code, dateFrom: c.dateFrom, dateTo: c.dateTo, nightsFrom: c.nightsFrom, nightsTo: c.nightsTo, adults: 2, children: 0 },
      labels: { country: data.name, date: dateLabel, nights: nightsText, passengers: t('2 взрослых', '2 nafar katta') },
      searchHref: sHref
    };

    return {
      href: 'hotel?' + hp.toString(),
      uzsPrice,
      save: () => { try { sessionStorage.setItem(key, JSON.stringify(payload)); } catch {} }
    };
  }

  function renderOfferCard(c, idx, usdUzs) {
    const nav = buildHotelNav(c, idx, usdUzs);
    const a = el('a', 'hot-card');
    a.href = nav.href;
    a.addEventListener('click', nav.save);

    const media = el('div', 'hot-card__media');
    const img = el('img');
    img.src = c.photo || entry.heroImg;
    img.alt = cleanText(c.hotel);
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => { if (img.src !== entry.heroImg) img.src = entry.heroImg; });
    media.append(img);

    if (Number(c.rating) > 0 || c.tag) {
      const badges = el('div', 'hot-card__badges');
      if (Number(c.rating) > 0) badges.append(el('span', 'hot-card__score', Number(c.rating).toFixed(1)));
      if (c.tag) badges.append(el('span', 'hot-card__tag', c.tag));
      media.append(badges);
    }

    const discRow = el('div', 'hot-card__discount-row');
    const oldUzs = Number(c.oldPriceUzs) > 0 ? Number(c.oldPriceUzs) : (c.typicalUsd > c.priceUsd ? Math.round((c.typicalUsd * usdUzs) / 1000) * 1000 : 0);
    if (c.discountPct > 0) {
      discRow.append(el('span', 'hot-card__pct', `-${c.discountPct}%`));
      if (oldUzs) discRow.append(el('span', 'hot-card__old', formatSum(oldUzs)));
    }

    const usdVal = c.priceUsd || Math.round(nav.uzsPrice / usdUzs / 5) * 5;
    const priceRow = el('div', 'hot-card__price-row');
    const prefix = c.kind === 'hot' ? '' : t('от ', '');
    const isUsdPrimary = window.TuronCurrency && window.TuronCurrency.get() === 'USD';
    priceRow.append(
      el('span', 'hot-card__price', isUsdPrimary ? `${prefix}${formatUsd(usdVal)}` : `${prefix}${formatSum(nav.uzsPrice)}`),
      el('span', 'hot-card__usd', isUsdPrimary ? `≈ ${formatSum(nav.uzsPrice)}` : `≈ ${formatUsd(usdVal)}`)
    );

    const cleanH = cleanText(c.hotel);
    const starMatch = cleanH.match(/(?:^|\s)([1-5])\s*[*★]\s*$/);
    const st = Number(c.stars) || (starMatch ? Number(starMatch[1]) : 0);
    const baseName = cleanH.replace(/\s+[1-5]\s*[*★]\s*$/, '').trim();
    const titleText = st ? `${st}* ${baseName}` : baseName;
    const title = el('h3', 'hot-card__name', titleText);
    title.title = titleText;

    const loc = el('div', 'hot-card__loc', formatLocation(c.resort));
    const nPart = c.nightsFrom === c.nightsTo ? `${c.nightsFrom} ${t('нч', 'tun')}` : `${c.nightsFrom}–${c.nightsTo} ${t('нч', 'tun')}`;
    const opt = el('div', 'hot-card__opt', [shortDate(c.dateFrom), nPart, c.meal || '', t('2 взр.', '2 katt.')].filter(Boolean).join(', '));

    a.append(media, discRow, priceRow, title, loc, opt);
    return a;
  }

  function renderList(items, usdUzs, pendingCount) {
    const nodes = items.slice(0, TARGET_COUNT).map((c, i) => renderOfferCard(c, i, usdUzs));
    if (pendingCount > 0) nodes.push(...makeSkeletons(pendingCount));
    liveGrid.hidden = !nodes.length;
    liveGrid.replaceChildren(...nodes);
  }

  async function backfillFromSearch(existing, seenHotels, usdUzs) {
    const dateFrom = tashkentTodayPlus(2);
    const dateTo = addDays(dateFrom, 13);
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 35000);
    try {
      const res = await fetch(apiBase + '/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country: code, dateFrom, dateTo, nightsFrom: 6, nightsTo: 8, adults: 2, children: 0 }),
        signal: ctl.signal
      });
      if (!res.ok) return existing;
      const out = await res.json();
      const offers = Array.isArray(out?.offers) ? out.offers : [];
      const merged = [...existing];
      for (const o of offers) {
        if (merged.length >= TARGET_COUNT) break;
        const hKey = cleanText(o.hotel).toLowerCase();
        if (!hKey || seenHotels.has(hKey)) continue;
        const uzs = model?.priceAmount(o.priceDisplay);
        if (!uzs) continue;
        seenHotels.add(hKey);
        merged.push({
          id: `live:${code}:${o.hotelId || merged.length}`,
          kind: 'from',
          country: code,
          hotel: o.hotel,
          hotelId: o.hotelId,
          resort: o.resort || '',
          photo: (Array.isArray(o.photos) && o.photos[0]) || o.photo || null,
          photos: o.photos,
          rating: Number(o.rating) > 0 ? Number(o.rating) : null,
          description: o.description,
          lat: o.lat,
          lng: o.lng,
          meal: o.meal || '',
          roomType: o.roomType || '',
          toursCount: o.toursCount,
          tours: o.tours,
          dateFrom,
          dateTo,
          nightsFrom: 6,
          nightsTo: 8,
          priceUzs: uzs,
          priceUsd: Math.round(uzs / usdUzs / 5) * 5
        });
      }
      return merged;
    } catch {
      return existing;
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadCountryOffers() {
    renderList([], 12000, 4);
    let usdUzs = 12000;
    const seenHotels = new Set();
    let matched = [];

    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 9000);
    try {
      const res = await fetch(apiBase + '/api/hot', { signal: ctl.signal });
      if (res.ok) {
        const json = await res.json();
        if (json?.rate?.usdUzs > 0) usdUzs = Number(json.rate.usdUzs);
        const pool = [
          ...(Array.isArray(json?.allHot) ? json.allHot : []),
          ...(Array.isArray(json?.countryOffers?.[code]) ? json.countryOffers[code] : []),
          ...(Array.isArray(json?.cards) ? json.cards : [])
        ];
        for (const c of pool) {
          if (!c || c.country !== code || !(c.priceUsd > 0 || c.priceUzs > 0)) continue;
          const hKey = cleanText(c.hotel).toLowerCase();
          if (!hKey || seenHotels.has(hKey)) continue;
          seenHotels.add(hKey);
          matched.push(c);
        }
        matched.sort((a, b) => (a.priceUsd || 0) - (b.priceUsd || 0));
        if (json?.rate?.date) {
          noteEl.textContent = t(
            `Цены ориентировочные за 2 взрослых с перелётом из Ташкента (пересчёт по курсу ЦБ РУз на ${json.rate.date}). Точную стоимость и наличие мест подтвердит менеджер.`,
            `Narxlar Toshkentdan parvoz bilan 2 kattalar uchun taxminiy (O‘zbekiston MB kursi: ${json.rate.date}). Yakuniy narxni menejer tasdiqlaydi.`
          );
        }
      }
    } catch {
      // переходим к прямому поиску
    } finally {
      clearTimeout(timer);
    }

    // Не запускаем тяжёлый /api/search автоматически при открытии страницы (включая роботов) —
    // показываем быстрый кэш из /api/hot; полный живой поиск запускается по кнопке «Подобрать тур».
    renderList(matched, usdUzs, 0);
    window.addEventListener('turon:currency', () => renderList(matched, usdUzs, 0));
  }

  loadCountryOffers();
})();
