(function () {
  'use strict';

  const params = new URLSearchParams(location.search);
  const uz = params.get('lang') === 'uz';
  const t = (ru, other) => (uz ? other : ru);
  const id = name => document.getElementById(name);
  const model = window.TuronResults;
  const apiBase = (model && model.api) || 'https://turon-search.81-208-174-192.sslip.io';
  const SEARCHABLE_COUNTRIES = new Set(Object.keys((model && model.countries) || {
    maldives: 1, thailand: 1, uae: 1, turkey: 1, egypt: 1, vietnam: 1, srilanka: 1, malaysia: 1, bali: 1, georgia: 1
  }));

  const U = (photoId, w = 700) => `https://images.unsplash.com/photo-${photoId}?w=${w}&q=75&fm=jpg`;
  const FALLBACK_IMG = 'bg/bg-sea.webp';
  const COUNTRY_IMGS = {
    thailand: U('1506665531195-3566af2b4dfa'),
    maldives: U('1620065487644-1080510335f5'),
    uae: U('1690812331387-f6eff3c2aa18'),
    turkey: U('1676477242103-552c19a3e935'),
    georgia: 'img/card-batumi.webp',
    egypt: U('1665643956022-ee053e925743'),
    vietnam: U('1732243395944-cb3ff9311091'),
    srilanka: U('1519566335946-e6f65f0f4fdf'),
    malaysia: U('1596422846543-75c6fc197f07'),
    bali: U('1537996194471-e657df975ab4'),
    china: 'img/blog-shanghai.jpg',
    qatar: U('1570939274717-7eda259b50ed'),
    azerbaijan: U('1596306499398-8d88944a5ec4')
  };

  const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const RU_MONTHS_LONG = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const RU_MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const calSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
  const clockSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
  const chevronSvg = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  // Язык интерфейса
  document.documentElement.lang = t('ru', 'uz');
  document.title = t('Горящие туры из Ташкента · Turon Tour', 'Toshkentdan qaynoq turlar · Turon Tour');
  if (uz) {
    for (const node of document.querySelectorAll('[data-uz]')) node.textContent = node.dataset.uz;
    for (const node of document.querySelectorAll('[data-home]')) {
      node.href = node.getAttribute('href').replace(/^(?:\.\/|site\.html)/, 'site-uz');
    }
    for (const node of document.querySelectorAll('[data-uz-href]')) node.href = node.dataset.uzHref;
  }

  const langLink = id('language');
  const otherParams = new URLSearchParams(location.search);
  if (uz) otherParams.delete('lang');
  else otherParams.set('lang', 'uz');
  const qs = otherParams.toString();
  langLink.href = 'hot' + (qs ? '?' + qs : '');
  langLink.textContent = t('UZ', 'RU');
  langLink.lang = langLink.hreflang = t('uz', 'ru');

  // Элементы
  const paxSwitch = id('hot-pax-switch');
  const modeNote = id('hot-mode-note');
  const hotStrip = id('hot-strip');
  const countrySelect = id('hf-country');
  const sortSelect = id('hf-sort');
  const nightsSelect = id('hf-nights');
  const tabsWrap = id('hot-tabs');
  const hotCount = id('hot-count');
  const gridWrap = id('hot-grid-wrap');
  const showAllWrap = id('show-all-wrap');
  const showAllBtn = id('show-all-btn');

  const minSection = id('min-section');
  const minCountrySelect = id('min-country');
  const minStarsWrap = id('min-stars');
  const minBudgetSelect = id('min-budget');
  const minGrid = id('min-grid');
  const hotNote = id('hot-note');

  const PAGE_SIZE = 16;
  const VALID_TABS = new Set(['value', 'budget', 'discount', 'five', 'luxury']);
  const urlTab = (params.get('tab') || '').toLowerCase();

  let allHot = [];
  let minPrices = [];
  let allPoolByCountry = new Map();
  let datesByCountry = new Map();
  let usdUzs = 12000;
  let rateDate = '';
  let priceMode = params.get('per') === '2' ? 'total' : 'pax';
  let activeTab = VALID_TABS.has(urlTab) ? urlTab : 'value';
  let expandedAll = false;
  let minStarFilter = 0;
  let openMinCountry = '';

  function formatSum(n, unit) {
    const num = new Intl.NumberFormat('ru-RU').format(Math.round(n)).replace(/\u00a0/g, ' ');
    return unit === 'UZS' ? `${num} UZS` : `${num}${t(' сум', ' so‘m')}`;
  }

  function formatUsd(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)).replace(/\u00a0/g, ' ') + ' $';
  }

  function shortDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00Z');
    if (!Number.isFinite(d.getTime())) return iso;
    if (uz) return `${d.getUTCDate()} ${UZ_MONTHS[d.getUTCMonth()].slice(0, 3)}`;
    return `${d.getUTCDate()} ${RU_MONTHS_SHORT[d.getUTCMonth()]}`;
  }

  function longDate(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00Z');
    if (!Number.isFinite(d.getTime())) return iso;
    if (uz) return `${d.getUTCDate()} ${UZ_MONTHS[d.getUTCMonth()]}`;
    return `${d.getUTCDate()} ${RU_MONTHS_LONG[d.getUTCMonth()]}`;
  }

  function starsOf(c) {
    if (Number(c.stars) > 0) return Number(c.stars);
    const m = String(c.hotel || '').match(/(?:^|\s)([1-5])\s*[*★]/);
    return m ? Number(m[1]) : 0;
  }

  function cleanHotelTitle(c) {
    const st = starsOf(c);
    const base = String(c.hotel || '').replace(/\s+[1-5]\s*[*★]\s*$/, '').trim();
    return st ? `${st}* ${base}` : base;
  }

  function formatLocation(c) {
    const countryName = uz ? (c.uz || c.ru) : c.ru;
    const rawResort = String(c.resort || '').trim();
    if (!rawResort) return countryName;
    if (rawResort.toLowerCase().startsWith(String(countryName).toLowerCase())) return rawResort;
    return `${countryName}, ${rawResort}`;
  }

  function uzsOf(c) {
    if (Number(c.priceUzs) > 0) return Number(c.priceUzs);
    return Math.round((c.priceUsd * usdUzs) / 1000) * 1000;
  }

  function perPersonUsd(c) {
    return Math.round(Number(c.priceUsd) / 2);
  }

  function perPersonUzs(c) {
    return Math.round(uzsOf(c) / 2 / 1000) * 1000;
  }

  function displayUsd(c) {
    return priceMode === 'pax' ? perPersonUsd(c) : Math.round(Number(c.priceUsd));
  }

  function displayUzs(c) {
    return priceMode === 'pax' ? perPersonUzs(c) : uzsOf(c);
  }

  function oldUsdOf(c) {
    let base = 0;
    if (Number(c.oldPriceUzs) > 0 && usdUzs > 0) base = Math.round(Number(c.oldPriceUzs) / usdUzs);
    else if (Number(c.typicalUsd) > c.priceUsd) base = Math.round(Number(c.typicalUsd));
    if (!base) return 0;
    return priceMode === 'pax' ? Math.round(base / 2) : base;
  }

  function syncPaxUI() {
    if (paxSwitch) {
      for (const btn of paxSwitch.querySelectorAll('.hot-pax__btn')) {
        const on = btn.dataset.mode === priceMode;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      }
    }
    if (modeNote) {
      modeNote.textContent = priceMode === 'pax'
        ? t('Цены за 1 человека при 2-местном размещении · с перелётом из Ташкента', '2 kishilik joylashuvda 1 kishi uchun narx · Toshkentdan parvoz kiritilgan')
        : t('Полная стоимость тура за 2 взрослых · с перелётом из Ташкента', '2 nafar katta uchun to‘liq tur narxi · Toshkentdan parvoz kiritilgan');
    }
    const budgetTab = tabsWrap && tabsWrap.querySelector('[data-tab="budget"]');
    if (budgetTab) {
      budgetTab.textContent = priceMode === 'pax'
        ? t('До 700 $/чел', '700 $ gacha')
        : t('До 1 400 $', '1 400 $ gacha');
    }
    if (rateDate) {
      hotNote.textContent = priceMode === 'pax'
        ? t(
            `Цены ориентировочные, за 1 взрослого при 2-местном размещении с перелётом из Ташкента. Пересчёт в сумы по курсу ЦБ РУз на ${rateDate}. Точную цену и наличие мест подтвердит менеджер.`,
            `Narxlar taxminiy, 2 kishilik xonada 1 katta kishi uchun (Toshkentdan parvoz bilan). O‘zbekiston MB kursi (${rateDate}) bo‘yicha hisoblangan. Yakuniy narx va joylarni menejer tasdiqlaydi.`
          )
        : t(
            `Цены ориентировочные, за 2 взрослых с перелётом из Ташкента. Пересчёт в сумы по курсу ЦБ РУз на ${rateDate}. Точную цену и наличие мест подтвердит менеджер.`,
            `Narxlar taxminiy, Toshkentdan parvoz bilan 2 kattalar uchun. O‘zbekiston MB kursi (${rateDate}) bo‘yicha hisoblangan. Yakuniy narx va joylarni menejer tasdiqlaydi.`
          );
    }
  }

  function buildHotelNav(c, idx) {
    const countryName = uz ? (c.uz || c.ru) : c.ru;
    const nightsText = (c.nightsFrom === c.nightsTo ? String(c.nightsFrom) : `${c.nightsFrom}–${c.nightsTo}`) + t(' ноч.', ' kecha');
    const dateLabel = c.dateFrom === c.dateTo ? shortDate(c.dateFrom) : `${shortDate(c.dateFrom)} — ${shortDate(c.dateTo)}`;
    const uzsPrice = uzsOf(c);
    const priceDisplay = String(uzsPrice).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';
    const photo = c.photo || COUNTRY_IMGS[c.country] || FALLBACK_IMG;
    const key = 'hot_' + String(c.id || idx).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 48);

    const searchHref = SEARCHABLE_COUNTRIES.has(c.country)
      ? 'search?' + new URLSearchParams({
          ...(uz ? { lang: 'uz' } : {}),
          country: c.country,
          dateFrom: c.dateFrom,
          dateTo: c.dateTo,
          nightsFrom: String(c.nightsFrom),
          nightsTo: String(c.nightsTo),
          adults: '2'
        }).toString()
      : 'hot' + (uz ? '?lang=uz' : '');

    const hp = new URLSearchParams({
      ...(uz ? { lang: 'uz' } : {}),
      key,
      hotel: c.hotel,
      country: c.country,
      resort: c.resort || '',
      dateFrom: c.dateFrom,
      dateTo: c.dateTo,
      nightsFrom: String(c.nightsFrom),
      nightsTo: String(c.nightsTo),
      adults: '2',
      price: priceDisplay,
      priceUsd: String(c.priceUsd)
    });
    if (c.meal) hp.set('meal', c.meal);
    if (c.photo) hp.set('photo', c.photo);

    const payload = {
      key,
      offer: {
        hotel: c.hotel,
        hotelId: c.hotelId || undefined,
        resort: c.resort || '',
        priceDisplay,
        photo,
        rating: c.rating || undefined,
        meal: c.meal || '',
        tours: [{ date: c.dateFrom, nights: c.nightsFrom, meal: c.meal || '', room: '', price: uzsPrice, priceUsd: c.priceUsd }]
      },
      query: {
        country: c.country,
        dateFrom: c.dateFrom,
        dateTo: c.dateTo,
        nightsFrom: c.nightsFrom,
        nightsTo: c.nightsTo,
        adults: 2,
        children: 0
      },
      labels: { country: countryName, date: dateLabel, nights: nightsText, passengers: t('2 взрослых', '2 nafar katta') },
      searchHref
    };

    return {
      hotelHref: 'hotel?' + hp.toString(),
      searchHref,
      save: () => {
        try { sessionStorage.setItem(key, JSON.stringify(payload)); } catch {}
      }
    };
  }

  function renderSkeletons() {
    const wrap = el('div', 'hot-skeletons');
    wrap.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 8; i++) {
      const s = el('div', 'hot-skel');
      s.append(el('div', 'hot-skel__img'), el('div', 'hot-skel__line hot-skel__line--short'), el('div', 'hot-skel__line'));
      wrap.append(s);
    }
    gridWrap.replaceChildren(wrap);
  }

  function renderCountryStrip() {
    if (!hotStrip || !minPrices.length) return;
    const selected = countrySelect.value;
    const items = [];

    const allBtn = el('button', 'hot-pill' + (!selected ? ' is-active' : ''));
    allBtn.type = 'button';
    allBtn.textContent = t('Все страны', 'Barcha mamlakatlar');
    allBtn.addEventListener('click', () => {
      countrySelect.value = '';
      expandedAll = false;
      syncFilterLabels();
      renderCountryStrip();
      renderHotGrid();
    });
    items.push(allBtn);

    const sorted = [...minPrices].sort((a, b) => a.priceUsd - b.priceUsd);
    for (const c of sorted) {
      const name = uz ? (c.uz || c.ru) : c.ru;
      const pill = el('button', 'hot-pill' + (selected === c.country ? ' is-active' : ''));
      pill.type = 'button';
      const priceStr = t('от ', '') + formatUsd(displayUsd(c)) + (uz ? ' dan' : '');
      pill.append(el('span', '', name), el('span', 'hot-pill__price', priceStr));
      pill.addEventListener('click', () => {
        countrySelect.value = selected === c.country ? '' : c.country;
        expandedAll = false;
        syncFilterLabels();
        renderCountryStrip();
        renderHotGrid();
      });
      items.push(pill);
    }

    hotStrip.replaceChildren(...items);
    hotStrip.hidden = false;
  }

  function populateCountrySelect(selectEl, list, allLabel) {
    const map = new Map();
    for (const c of list) {
      if (!map.has(c.country)) map.set(c.country, uz ? (c.uz || c.ru) : c.ru);
    }
    const entries = [...map.entries()].sort((a, b) => a[1].localeCompare(b[1], uz ? 'uz' : 'ru'));
    const current = selectEl.value;
    selectEl.replaceChildren(
      Object.assign(el('option', '', allLabel), { value: '' }),
      ...entries.map(([code, name]) => Object.assign(el('option', '', name), { value: code }))
    );
    if (entries.some(([code]) => code === current)) selectEl.value = current;
  }

  function filterHotList() {
    const country = countrySelect.value;
    const nightsRange = nightsSelect.value;
    let list = allHot.filter(c => {
      if (country && c.country !== country) return false;
      if (nightsRange) {
        const [minN, maxN] = nightsRange.split('-').map(Number);
        if (c.nightsFrom < minN || c.nightsFrom > maxN) return false;
      }
      const st = starsOf(c);
      const rt = Number(c.rating) || 0;
      if (activeTab === 'budget') {
        if (perPersonUsd(c) > 700) return false;
      } else if (activeTab === 'discount') {
        if (!(c.discountPct > 0)) return false;
      } else if (activeTab === 'five') {
        if (st < 5) return false;
      } else if (activeTab === 'luxury') {
        if (st < 5 || (rt > 0 && rt < 4.2)) return false;
      }
      return true;
    });

    if (activeTab === 'luxury' && !list.length) {
      list = allHot.filter(c => (!country || c.country === country) && starsOf(c) >= 5);
    }

    const sort = sortSelect.value;
    if (sort === 'discount-desc') {
      list.sort((a, b) => ((b.discountPct || 0) - (a.discountPct || 0)) || (uzsOf(a) - uzsOf(b)));
    } else if (sort === 'rating-desc') {
      list.sort((a, b) => ((Number(b.rating) || 0) - (Number(a.rating) || 0)) || (uzsOf(a) - uzsOf(b)));
    } else if (sort === 'price-desc') {
      list.sort((a, b) => uzsOf(b) - uzsOf(a));
    } else {
      list.sort((a, b) => uzsOf(a) - uzsOf(b));
    }
    return list;
  }

  function renderHotCard(c, idx) {
    const nav = buildHotelNav(c, idx);
    const a = el('a', 'hot-card');
    a.href = nav.hotelHref;
    a.addEventListener('click', nav.save);

    const media = el('div', 'hot-card__media');
    const img = el('img');
    img.src = c.photo || COUNTRY_IMGS[c.country] || FALLBACK_IMG;
    img.alt = cleanHotelTitle(c);
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => {
      const fb = COUNTRY_IMGS[c.country] || FALLBACK_IMG;
      if (img.src !== fb) img.src = fb;
    });
    media.append(img);

    if (Number(c.rating) > 0 || c.tag) {
      const badges = el('div', 'hot-card__badges');
      if (Number(c.rating) > 0) badges.append(el('span', 'hot-card__score', Number(c.rating).toFixed(1)));
      if (c.tag) badges.append(el('span', 'hot-card__tag', c.tag));
      media.append(badges);
    }

    const discRow = el('div', 'hot-card__discount-row');
    const oldUsd = oldUsdOf(c);
    if (c.discountPct > 0) {
      discRow.append(el('span', 'hot-card__pct', `-${c.discountPct}%`));
      if (oldUsd) {
        const suffix = priceMode === 'pax' ? t('/чел', '/kishi') : '';
        discRow.append(el('span', 'hot-card__old', `${formatUsd(oldUsd)}${suffix}`));
      }
    } else {
      discRow.append(el('span', 'hot-card__pct hot-card__pct--min', t('Мин. цена', 'Min. narx')));
    }

    const usdVal = displayUsd(c);
    const uzsVal = displayUzs(c);
    const priceRow = el('div', 'hot-card__price-row');
    const prefix = c.kind === 'hot' ? '' : t('от ', '');
    const usdSuffix = priceMode === 'pax' ? t('/чел', '/kishi') : '';
    const isUzsPrimary = window.TuronCurrency && window.TuronCurrency.get() === 'UZS';
    const primaryStr = isUzsPrimary
      ? (uz && c.kind !== 'hot' ? `${formatSum(uzsVal)}${usdSuffix} dan` : `${prefix}${formatSum(uzsVal)}${usdSuffix}`)
      : (uz && c.kind !== 'hot' ? `${formatUsd(usdVal)}${usdSuffix} dan` : `${prefix}${formatUsd(usdVal)}${usdSuffix}`);
    const secondaryStr = isUzsPrimary ? `≈ ${formatUsd(usdVal)}${usdSuffix}` : `≈ ${formatSum(uzsVal)}`;
    priceRow.append(
      el('span', 'hot-card__price', primaryStr),
      el('span', 'hot-card__usd', secondaryStr)
    );

    const titleText = cleanHotelTitle(c);
    const title = el('h3', 'hot-card__name', titleText);
    title.title = titleText;

    const loc = el('div', 'hot-card__loc', formatLocation(c));

    const nightsPart = c.nightsFrom === c.nightsTo ? `${c.nightsFrom} ${t('нч', 'tun')}` : `${c.nightsFrom}–${c.nightsTo} ${t('нч', 'tun')}`;
    const paxLabel = priceMode === 'pax' ? t('за 1 чел. (DBL)', '1 kishi (DBL)') : t('2 взр.', '2 katt.');
    const optBits = [shortDate(c.dateFrom), nightsPart, c.meal || '', paxLabel].filter(Boolean);
    const opt = el('div', 'hot-card__opt', optBits.join(', '));

    a.append(media, discRow, priceRow, title, loc, opt);
    if (c.sourceUpdated) a.append(el('div', 'hot-card__upd', c.sourceUpdated));
    return a;
  }

  function renderHotGrid() {
    const list = filterHotList();
    hotCount.textContent = t(`Найдено: ${list.length}`, `Topildi: ${list.length}`);

    if (!list.length) {
      const box = el('div', 'hot-empty');
      box.append(
        el('h3', '', t('По этим фильтрам туров нет', 'Bu filtrlar bo‘yicha turlar topilmadi')),
        el('p', '', t('Сбросьте фильтры или выберите другую вкладку, чтобы увидеть все предложения.', 'Barcha takliflarni ko‘rish uchun filtrlarni tozalang.'))
      );
      const reset = el('button', 'hot-reset-btn', t('Сбросить фильтры', 'Filtrlarni tozalash'));
      reset.type = 'button';
      reset.addEventListener('click', () => {
        countrySelect.value = '';
        nightsSelect.value = '';
        sortSelect.value = 'price-asc';
        activeTab = 'value';
        expandedAll = false;
        syncFilterLabels();
        syncTabs();
        renderCountryStrip();
        renderHotGrid();
      });
      box.append(reset);
      gridWrap.replaceChildren(box);
      showAllWrap.hidden = true;
      return;
    }

    const visible = expandedAll ? list : list.slice(0, PAGE_SIZE);
    const grid = el('div', 'hot-grid');
    grid.append(...visible.map((c, i) => renderHotCard(c, i)));
    gridWrap.replaceChildren(grid);

    if (list.length > PAGE_SIZE) {
      showAllWrap.hidden = false;
      showAllBtn.textContent = expandedAll
        ? t('Свернуть', 'Yashirish')
        : t(`Показать все (${list.length})`, `Barchasini ko‘rsatish (${list.length})`);
    } else {
      showAllWrap.hidden = true;
    }
  }

  function syncTabs() {
    for (const btn of tabsWrap.querySelectorAll('.hot-tab')) {
      const on = btn.dataset.tab === activeTab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    }
  }

  // Блок «Самые низкие цены из Ташкента»
  function renderMinStars() {
    minStarsWrap.replaceChildren(
      ...[1, 2, 3, 4, 5].map(n => {
        const b = el('button', 'min-star-btn' + (n <= minStarFilter ? ' is-on' : ''), '★');
        b.type = 'button';
        b.setAttribute('aria-label', `${n}+ ★`);
        b.addEventListener('click', () => {
          minStarFilter = minStarFilter === n ? 0 : n;
          renderMinStars();
          renderMinGrid();
        });
        return b;
      })
    );
  }

  function datesForCountry(countryCode, fallbackCard) {
    const dedicated = datesByCountry.get(countryCode) || [];
    const pool = [...dedicated, ...(allPoolByCountry.get(countryCode) || []), ...(fallbackCard ? [fallbackCard] : [])];
    const byDate = new Map();
    for (const item of pool) {
      if (!item || !item.dateFrom) continue;
      if (minStarFilter && starsOf(item) < minStarFilter) continue;
      const k = item.dateFrom;
      const prev = byDate.get(k);
      if (!prev || uzsOf(item) < uzsOf(prev)) byDate.set(k, item);
    }
    if (!byDate.size && fallbackCard) byDate.set(fallbackCard.dateFrom, fallbackCard);
    return [...byDate.values()]
      .sort((a, b) => String(a.dateFrom).localeCompare(String(b.dateFrom)) || (uzsOf(a) - uzsOf(b)))
      .slice(0, 8);
  }

  function renderMinGrid() {
    const country = minCountrySelect.value;
    const maxBudget = Number(minBudgetSelect.value) || 0;
    const list = minPrices.filter(c => {
      if (country && c.country !== country) return false;
      if (minStarFilter && starsOf(c) < minStarFilter) return false;
      if (maxBudget && perPersonUzs(c) > maxBudget) return false;
      return true;
    });

    if (!list.length) {
      minGrid.replaceChildren(el('p', 'hot-note', t('Нет направлений под выбранный фильтр — ослабьте бюджет или звёздность.', 'Tanlangan filtr bo‘yicha yo‘nalishlar topilmadi.')));
      return;
    }

    minGrid.replaceChildren(
      ...list.map((c, idx) => {
        const card = el('article', 'min-card' + (openMinCountry === c.country ? ' is-open' : ''));
        const countryName = uz ? (c.uz || c.ru) : c.ru;
        const searchable = SEARCHABLE_COUNTRIES.has(c.country);
        const dateRows = datesForCountry(c.country, c);
        let bestRow = dateRows[0] || c;
        for (const r of dateRows) {
          if (uzsOf(r) < uzsOf(bestRow)) bestRow = r;
        }

        const front = el('button', 'min-card__front');
        front.type = 'button';
        front.setAttribute('aria-expanded', String(openMinCountry === c.country));
        front.addEventListener('click', () => {
          openMinCountry = openMinCountry === c.country ? '' : c.country;
          renderMinGrid();
        });

        const img = el('img', 'min-card__img');
        img.src = COUNTRY_IMGS[c.country] || bestRow.photo || FALLBACK_IMG;
        img.alt = countryName;
        img.loading = 'lazy';
        img.decoding = 'async';

        const body = el('div', 'min-card__body');
        const head = el('div');
        const minPaxSub = priceMode === 'pax'
          ? t('из Ташкента · за 1 чел.', 'Toshkentdan · 1 kishi uchun')
          : t('из Ташкента · за 2 взр.', 'Toshkentdan · 2 katt. uchun');
        head.append(
          el('h3', 'min-card__title', countryName),
          el('p', 'min-card__sub', minPaxSub)
        );

        const foot = el('div', 'min-card__foot');
        const meta = el('div', 'min-card__meta');
        const dLine = el('span');
        dLine.innerHTML = calSvg;
        dLine.append(document.createTextNode(longDate(bestRow.dateFrom)));
        const nLine = el('span');
        nLine.innerHTML = clockSvg;
        const nightsLbl = bestRow.nightsFrom === bestRow.nightsTo
          ? `${bestRow.nightsFrom} ${t('ночей', 'tun')}`
          : `${bestRow.nightsFrom}–${bestRow.nightsTo} ${t('ночей', 'tun')}`;
        nLine.append(document.createTextNode(nightsLbl));
        meta.append(dLine, nLine);

        const isUzsPrimaryMin = window.TuronCurrency && window.TuronCurrency.get() === 'UZS';
        const pricePill = el('span', 'min-card__price');
        pricePill.append(
          el('strong', '', `${t('от ', '')}${isUzsPrimaryMin ? formatSum(displayUzs(bestRow), 'UZS') : formatUsd(displayUsd(bestRow))}`),
          el('small', '', isUzsPrimaryMin ? `≈ ${formatUsd(displayUsd(bestRow))}` : formatSum(displayUzs(bestRow), 'UZS'))
        );
        foot.append(meta, pricePill);
        body.append(head, foot);
        front.append(img, body);

        const back = el('div', 'min-card__back');
        const backHead = el('div', 'min-card__back-head');
        const backTitleWrap = el('div');
        backTitleWrap.append(
          el('h3', 'min-card__title', countryName),
          el('p', 'min-card__sub', minPaxSub)
        );
        const closeBtn = el('button', 'min-card__back-close', '×');
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', t('Свернуть даты', 'Sanalarni yopish'));
        closeBtn.addEventListener('click', () => {
          openMinCountry = '';
          renderMinGrid();
        });
        backHead.append(backTitleWrap, closeBtn);

        const datesList = el('div', 'min-card__dates');
        dateRows.forEach((row, rIdx) => {
          const nav = buildHotelNav(row, idx * 10 + rIdx);
          const a = el('a', 'min-date-row' + (row === bestRow ? ' is-best' : ''));
          a.href = searchable ? nav.searchHref : nav.hotelHref;
          if (!searchable) a.addEventListener('click', nav.save);

          const nShort = row.nightsFrom === row.nightsTo ? `${row.nightsFrom} ${t('нч', 'tun')}` : `${row.nightsFrom}–${row.nightsTo} ${t('нч', 'tun')}`;
          const pWrap = el('span', 'min-date-row__p');
          pWrap.append(
            el('strong', '', isUzsPrimaryMin ? formatSum(displayUzs(row)) : formatUsd(displayUsd(row))),
            el('small', 'min-date-row__usd', isUzsPrimaryMin ? `≈ ${formatUsd(displayUsd(row))}` : formatSum(displayUzs(row)))
          );
          pWrap.insertAdjacentHTML('beforeend', chevronSvg);

          a.append(
            el('span', 'min-date-row__d', shortDate(row.dateFrom)),
            el('span', 'min-date-row__n', nShort),
            pWrap
          );
          datesList.append(a);
        });

        back.append(backHead, datesList);

        if (searchable) {
          const allNav = buildHotelNav(bestRow, idx);
          const allLink = el('a', 'min-date-all', t('Все туры и даты в поиске →', 'Qidiruvda barcha sanalar →'));
          allLink.href = allNav.searchHref;
          back.append(allLink);
        }

        card.append(front, back);
        return card;
      })
    );
  }

  function syncFilterLabels() {
    const sync = (sel, valId) => {
      const target = id(valId);
      if (target && sel && sel.selectedOptions && sel.selectedOptions[0]) {
        target.textContent = sel.selectedOptions[0].textContent;
      }
    };
    sync(countrySelect, 'hf-country-val');
    sync(sortSelect, 'hf-sort-val');
    sync(nightsSelect, 'hf-nights-val');
  }

  // Слушатели
  if (paxSwitch) {
    paxSwitch.addEventListener('click', e => {
      const btn = e.target.closest('.hot-pax__btn');
      if (!btn || btn.dataset.mode === priceMode) return;
      priceMode = btn.dataset.mode;
      syncPaxUI();
      renderCountryStrip();
      renderHotGrid();
      if (minPrices.length) renderMinGrid();
    });
  }
  countrySelect.addEventListener('change', () => { expandedAll = false; syncFilterLabels(); renderCountryStrip(); renderHotGrid(); });
  sortSelect.addEventListener('change', () => { syncFilterLabels(); renderHotGrid(); });
  nightsSelect.addEventListener('change', () => { expandedAll = false; syncFilterLabels(); renderHotGrid(); });
  tabsWrap.addEventListener('click', e => {
    const btn = e.target.closest('.hot-tab');
    if (!btn) return;
    activeTab = btn.dataset.tab;
    expandedAll = false;
    syncTabs();
    renderHotGrid();
  });
  showAllBtn.addEventListener('click', () => {
    expandedAll = !expandedAll;
    renderHotGrid();
  });
  minCountrySelect.addEventListener('change', renderMinGrid);
  minBudgetSelect.addEventListener('change', renderMinGrid);

  function mergeShowcasePool(data) {
    const rawHot = Array.isArray(data?.allHot) ? data.allHot : [];
    const cards = Array.isArray(data?.cards) ? data.cards : [];
    const mins = Array.isArray(data?.minPrices) ? data.minPrices : [];
    const countryMap = data?.countryOffers && typeof data.countryOffers === 'object' ? Object.values(data.countryOffers).flat() : [];

    const byKey = new Map();
    for (const item of [...rawHot, ...countryMap, ...cards, ...mins]) {
      if (!item || !item.country || !item.hotel || !(item.priceUsd > 0)) continue;
      const key = `${item.country}|${String(item.hotel).trim().toLowerCase()}`;
      const prev = byKey.get(key);
      if (!prev) {
        byKey.set(key, item);
      } else {
        const prevDisc = prev.discountPct || 0;
        const nextDisc = item.discountPct || 0;
        if ((nextDisc > prevDisc) || (nextDisc === prevDisc && uzsOf(item) < uzsOf(prev))) {
          byKey.set(key, item);
        }
      }
    }
    return [...byKey.values()];
  }

  async function init() {
    syncPaxUI();
    syncTabs();
    renderSkeletons();
    renderMinStars();
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 10000);
    try {
      const res = await fetch(apiBase + '/api/hot', { signal: ctl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (data?.rate?.usdUzs > 0) usdUzs = Number(data.rate.usdUzs);
      if (data?.rate?.date) rateDate = data.rate.date;

      allHot = mergeShowcasePool(data);
      if (!allHot.length) throw new Error('empty');

      allPoolByCountry = new Map();
      for (const c of allHot) {
        if (!allPoolByCountry.has(c.country)) allPoolByCountry.set(c.country, []);
        allPoolByCountry.get(c.country).push(c);
      }

      datesByCountry = new Map();
      if (data?.countryDates && typeof data.countryDates === 'object') {
        for (const [code, rows] of Object.entries(data.countryDates)) {
          if (Array.isArray(rows) && rows.length) {
            datesByCountry.set(code, rows.filter(r => r && r.dateFrom && r.priceUsd > 0));
          }
        }
      }

      if (Array.isArray(data?.minPrices) && data.minPrices.length) {
        minPrices = data.minPrices.filter(c => c && c.country && c.priceUsd > 0);
      } else {
        const m = new Map();
        for (const c of allHot) {
          if (!m.has(c.country) || c.priceUsd < m.get(c.country).priceUsd) m.set(c.country, c);
        }
        minPrices = [...m.values()].sort((a, b) => a.priceUsd - b.priceUsd);
      }

      populateCountrySelect(countrySelect, allHot, t('Все', 'Barchasi'));
      const urlCountry = (params.get('country') || '').toLowerCase();
      if (urlCountry && [...countrySelect.options].some(o => o.value === urlCountry)) {
        countrySelect.value = urlCountry;
      }
      syncFilterLabels();
      syncPaxUI();
      renderCountryStrip();
      renderHotGrid();

      if (minPrices.length) {
        populateCountrySelect(minCountrySelect, minPrices, t('Все страны', 'Barcha mamlakatlar'));
        renderMinGrid();
        minSection.hidden = false;
      }
      window.addEventListener('turon:currency', () => {
        renderHotGrid();
        if (minPrices.length) renderMinGrid();
      });
    } catch {
      const box = el('div', 'hot-empty');
      box.append(
        el('h3', '', t('Подборка горящих туров обновляется', 'Qaynoq turlar tanlovi yangilanmoqda')),
        el('p', '', t('Напишите менеджеру в Telegram или позвоните +998 71 200 09 09 — подскажем лучшие вылеты из Ташкента.', 'Menejerga Telegramda yozing yoki +998 71 200 09 09 raqamiga qo‘ng‘iroq qiling.'))
      );
      gridWrap.replaceChildren(box);
    } finally {
      clearTimeout(timer);
    }
  }

  init();
})();
