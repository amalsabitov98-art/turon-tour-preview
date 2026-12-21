(function () {
  'use strict';
  const search = document.getElementById('search');
  if (!search) return;

  const uz = document.documentElement.lang === 'uz';
  const t = (ru, us) => (uz ? us : ru);
  const isMobile = () => matchMedia('(max-width: 900px)').matches;

  const FLAGS = [
    [/мальдив|maldiv/i, '🇲🇻'],
    [/таиланд|tailand/i, '🇹🇭'],
    [/оаэ|baa/i, '🇦🇪'],
    [/турц|turkiy/i, '🇹🇷'],
    [/егип|misr/i, '🇪🇬'],
    [/вьетнам|vetnam/i, '🇻🇳'],
    [/шри|shri/i, '🇱🇰'],
    [/малайз|malayz/i, '🇲🇾'],
    [/бали|индонез|bali|indonez/i, '🇮🇩'],
    [/груз|gruzi/i, '🇬🇪'],
    [/китай|хайнань|xitoy/i, '🇨🇳'],
    [/катар|qatar/i, '🇶🇦'],
    [/азербайдж|ozarbayj/i, '🇦🇿']
  ];
  const flagFor = (label) => {
    for (const [re, f] of FLAGS) if (re.test(label)) return f;
    return '🧭';
  };

  const style = document.createElement('style');
  style.textContent = `
.ms-backdrop[hidden],.ms-sheet[hidden]{display:none!important}
.ms-backdrop{position:fixed;inset:0;z-index:205;background:rgba(4,19,39,.56);animation:msFade .18s ease}
.ms-sheet{position:fixed;left:0;right:0;bottom:0;z-index:210;display:flex;flex-direction:column;max-height:88dvh;background:#fff;color:#102b4a;border-radius:24px 24px 0 0;box-shadow:0 -16px 50px rgba(4,19,39,.35);font-family:var(--body);animation:msUp .22s cubic-bezier(.2,.85,.3,1);overflow:hidden}
@keyframes msFade{from{opacity:0}to{opacity:1}}
@keyframes msUp{from{transform:translateY(40px);opacity:.6}to{transform:none;opacity:1}}
.ms-handle{width:44px;height:4px;border-radius:99px;background:#cfd8e3;margin:10px auto 4px;flex:none}
.ms-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 20px 12px;flex:none}
.ms-head h2{margin:0;font:800 19px/1.2 var(--body);color:#102b4a}
.ms-close{width:36px;height:36px;border-radius:50%;border:0;background:#f0f4f8;color:#39526c;font-size:22px;line-height:1;display:grid;place-items:center;cursor:pointer;flex:none}
.ms-body{flex:1 1 auto;overflow:auto;-webkit-overflow-scrolling:touch;padding:4px 20px 18px}
.ms-foot{flex:none;padding:12px 20px calc(14px + env(safe-area-inset-bottom,0px));border-top:1px solid #e6edf4;background:#fff;display:flex;gap:10px}
.ms-btn-primary{flex:1;min-height:48px;border:0;border-radius:14px;background:#102b4a;color:#fff;font:700 15px/1 var(--body);cursor:pointer}
.ms-btn-primary:active{background:#193e66}
.ms-search{position:relative;margin:0 0 12px}
.ms-search input{width:100%;box-sizing:border-box;min-height:44px;padding:10px 14px 10px 40px;border:0;border-radius:14px;background:#f1f5f9;color:#102b4a;font:500 15px/1.2 var(--body)}
.ms-search input::placeholder{color:#788da3}
.ms-search svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);width:18px;height:18px;color:#788da3;pointer-events:none}
.ms-country-list{display:flex;flex-direction:column}
.ms-country-item{display:flex;align-items:center;gap:12px;width:100%;padding:14px 6px;border:0;border-bottom:1px solid #edf2f7;background:none;color:#102b4a;font:600 16px/1.2 var(--body);text-align:left;cursor:pointer}
.ms-country-item:last-child{border-bottom:0}
.ms-country-item:active{background:#f3f7fb}
.ms-country-flag{font-size:21px;line-height:1;width:28px;text-align:center;flex:none}
.ms-country-name{flex:1;min-width:0}
.ms-country-check{color:#102b4a;font-weight:800;font-size:17px;flex:none}
.ms-country-item[aria-selected="true"] .ms-country-name{color:#0b2540;font-weight:800}
.ms-presets{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.ms-preset{padding:8px 13px;border:1px solid #d5e0ec;border-radius:99px;background:#f4f7fb;color:#1d3b5a;font:700 13px/1 var(--body);cursor:pointer}
.ms-preset.is-on{background:#102b4a;border-color:#102b4a;color:#fff}
.ms-nights-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-bottom:8px}
.ms-night-btn{height:48px;border:0;border-radius:11px;background:#f3f6fa;color:#102b4a;font:700 15px/1 var(--body);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding:0}
.ms-night-btn small{font:600 9px/1 var(--body);text-transform:uppercase;opacity:.85}
.ms-night-btn.is-in{background:#deecf9;color:#102b4a}
.ms-night-btn.is-edge{background:#102b4a;color:#fff}
.ms-nights-hint{margin:8px 0 0;font:500 13px/1.4 var(--body);color:#60758a;text-align:center}
.ms-stepper{display:flex;align-items:center;justify-content:space-between;background:#f1f5f9;border-radius:999px;padding:4px;margin:8px 0 14px}
.ms-step-btn{width:48px;height:44px;border-radius:999px;border:0;background:#4b5d70;color:#fff;font:700 22px/1 var(--body);display:grid;place-items:center;cursor:pointer}
.ms-step-btn:disabled{opacity:.35;cursor:default}
.ms-step-val{font:700 16px/1.2 var(--body);color:#102b4a;text-align:center}
.ms-add-child{width:100%;min-height:48px;border:0;border-radius:14px;background:#f1f5f9;color:#2e4863;font:600 15px/1 var(--body);cursor:pointer;margin-bottom:12px}
.ms-add-child:disabled{opacity:.45;cursor:default}
.ms-child-row{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:14px;background:#f7f9fc;border:1px solid #e2eaf2;margin-bottom:8px}
.ms-child-row span{font:600 15px/1.2 var(--body);color:#102b4a}
.ms-child-del{border:0;background:#e8eff6;color:#39526c;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer;display:grid;place-items:center}
.ms-group-btn{width:100%;min-height:44px;border:1px dashed #c2d1e0;border-radius:14px;background:transparent;color:#4a637c;font:600 14px/1 var(--body);cursor:pointer;margin-top:4px}
.ms-group-btn.is-on{background:#e2eef9;border-style:solid;border-color:#5c8ab5;color:#0b2540}
@media(prefers-reduced-motion:reduce){.ms-backdrop,.ms-sheet{animation:none}}
`;
  document.head.append(style);

  const backdrop = document.createElement('div');
  backdrop.className = 'ms-backdrop';
  backdrop.hidden = true;
  const sheet = document.createElement('div');
  sheet.className = 'ms-sheet';
  sheet.hidden = true;
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.innerHTML =
    '<div class="ms-handle" aria-hidden="true"></div>' +
    '<div class="ms-head"><h2 id="msTitle"></h2><button type="button" class="ms-close" aria-label="' + t('Закрыть', 'Yopish') + '">×</button></div>' +
    '<div class="ms-body" id="msBody"></div>' +
    '<div class="ms-foot" id="msFoot" hidden></div>';
  document.body.append(backdrop, sheet);

  const titleEl = sheet.querySelector('#msTitle');
  const bodyEl = sheet.querySelector('#msBody');
  const footEl = sheet.querySelector('#msFoot');
  let returnBtn = null;

  function closeSheet(focusBack = false) {
    sheet.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (focusBack && returnBtn) returnBtn.focus({ preventScroll: true });
    returnBtn = null;
  }

  function openSheet(title, btn, withFoot = false) {
    returnBtn = btn;
    titleEl.textContent = title;
    bodyEl.innerHTML = '';
    footEl.innerHTML = '';
    footEl.hidden = !withFoot;
    backdrop.hidden = false;
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  backdrop.addEventListener('click', () => closeSheet(true));
  sheet.querySelector('.ms-close').addEventListener('click', () => closeSheet(true));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sheet.hidden) {
      e.preventDefault();
      closeSheet(true);
    }
  });

  function setSelectValue(select, value) {
    let opt = [...select.options].find((o) => o.value === value);
    if (!opt) {
      opt = new Option(value, value);
      select.add(opt);
    }
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    select.dispatchEvent(new Event('sync'));
  }

  /* 1. Куда (Country) */
  function openCountrySheet(btn) {
    const select = document.getElementById('fTo');
    if (!select) return;
    openSheet(t('Куда полетим?', 'Qayerga uchamiz?'), btn, false);
    const searchBox = document.createElement('div');
    searchBox.className = 'ms-search';
    searchBox.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input type="search" placeholder="' + t('Введите название страны', 'Davlat nomini kiriting') + '" autocomplete="off">';
    const list = document.createElement('div');
    list.className = 'ms-country-list';
    bodyEl.append(searchBox, list);
    const input = searchBox.querySelector('input');

    function renderList() {
      const q = input.value.trim().toLowerCase();
      list.innerHTML = '';
      for (const o of select.options) {
        if (q && !o.text.toLowerCase().includes(q)) continue;
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'ms-country-item';
        const sel = o.value === select.value;
        item.setAttribute('aria-selected', String(sel));
        item.innerHTML =
          '<span class="ms-country-flag" aria-hidden="true">' + flagFor(o.text) + '</span>' +
          '<span class="ms-country-name">' + o.text + '</span>' +
          (sel ? '<span class="ms-country-check" aria-hidden="true">✓</span>' : '');
        item.addEventListener('click', () => {
          setSelectValue(select, o.value);
          closeSheet(true);
        });
        list.append(item);
      }
    }
    input.addEventListener('input', renderList);
    renderList();
  }

  /* 2. Ночей (Nights) */
  function parseNights(val) {
    const nums = (String(val).match(/\d+/g) || []).map(Number);
    if (!nums.length) return [6, 8];
    if (String(val).includes('+')) return [nums[0], 21];
    return [nums[0], nums[1] || nums[0]];
  }
  function formatNights(a, b) {
    if (uz) return a === b ? `${a} kecha` : `${a}-${b} kecha`;
    if (a === b) {
      const m10 = a % 10, m100 = a % 100;
      const w = (m100 >= 11 && m100 <= 14) ? 'ночей' : m10 === 1 ? 'ночь' : (m10 >= 2 && m10 <= 4) ? 'ночи' : 'ночей';
      return `${a} ${w}`;
    }
    return `${a}–${b} ночей`;
  }

  function openNightsSheet(btn) {
    const select = document.getElementById('fNights');
    if (!select) return;
    openSheet(t('Выберите количество ночей', 'Kechalar sonini tanlang'), btn, true);
    let [fromN, toN] = parseNights(select.value);
    let pickingEnd = false;

    const presetsWrap = document.createElement('div');
    presetsWrap.className = 'ms-presets';
    const presets = [
      [3, 5, t('3–5 ночей', '3-5 kecha')],
      [6, 8, t('6–8 ночей', '6-8 kecha')],
      [9, 12, t('9–12 ночей', '9-12 kecha')],
      [13, 21, t('13+ ночей', '13+ kecha')]
    ];
    const grid = document.createElement('div');
    grid.className = 'ms-nights-grid';
    const hint = document.createElement('p');
    hint.className = 'ms-nights-hint';
    bodyEl.append(presetsWrap, grid, hint);

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'ms-btn-primary';
    applyBtn.textContent = t('Выбрать', 'Tanlash');
    footEl.append(applyBtn);

    function renderNights() {
      presetsWrap.innerHTML = '';
      for (const [a, b, label] of presets) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = 'ms-preset' + (fromN === a && toN === b ? ' is-on' : '');
        pb.textContent = label;
        pb.addEventListener('click', () => {
          fromN = a; toN = b; pickingEnd = false;
          renderNights();
        });
        presetsWrap.append(pb);
      }
      grid.innerHTML = '';
      const unit = t('ноч.', 'kech.');
      for (let n = 1; n <= 21; n++) {
        const nb = document.createElement('button');
        nb.type = 'button';
        const isEdge = n === fromN || n === toN;
        const isIn = n > fromN && n < toN;
        nb.className = 'ms-night-btn' + (isEdge ? ' is-edge' : isIn ? ' is-in' : '');
        nb.innerHTML = `<span>${n}</span>` + (isEdge ? `<small>${unit}</small>` : '');
        nb.addEventListener('click', () => {
          if (!pickingEnd) {
            fromN = n; toN = n; pickingEnd = true;
          } else {
            if (n < fromN) { toN = fromN; fromN = n; } else { toN = n; }
            pickingEnd = false;
          }
          renderNights();
        });
        grid.append(nb);
      }
      hint.textContent = pickingEnd
        ? t(`От ${fromN} — выберите до скольких ночей или нажмите «Выбрать»`, `${fromN} dan — nechtagacha ekanini tanlang yoki «Tanlash» bosing`)
        : t(`Выбрано: ${formatNights(fromN, toN)}`, `Tanlandi: ${formatNights(fromN, toN)}`);
    }

    applyBtn.addEventListener('click', () => {
      const label = (fromN === 13 && toN === 21) ? t('13+ ночей', '13+ kecha') : formatNights(fromN, toN);
      setSelectValue(select, label);
      closeSheet(true);
    });
    renderNights();
  }

  /* 3. Туристы (Tourists) */
  function parsePax(val) {
    const s = String(val || '');
    if (/5\+|групп|guruh/i.test(s)) return { adults: 2, children: 0, group: true };
    const adults = Math.min(4, Math.max(1, Number(s.match(/^\d+/)?.[0]) || 2));
    const children = /реб[её]н|дет|bola/i.test(s) ? Math.min(2, Number(s.match(/\+\s*(\d+)/)?.[1]) || 0) : 0;
    return { adults, children, group: false };
  }
  function formatPax(adults, children, group) {
    if (group) return t('Группа 5+', 'Guruh 5+');
    if (uz) {
      const base = `${adults} nafar katta`;
      return children ? `${base} + ${children} bola` : base;
    }
    const base = adults === 1 ? '1 взрослый' : `${adults} взрослых`;
    if (!children) return base;
    return children === 1 ? `${base} + 1 ребёнок` : `${base} + ${children} детей`;
  }

  function openPaxSheet(btn) {
    const select = document.getElementById('fPax');
    if (!select) return;
    openSheet(t('Выберите количество туристов', 'Turistlar sonini tanlang'), btn, true);
    let state = parsePax(select.value);

    const stepper = document.createElement('div');
    stepper.className = 'ms-stepper';
    const addChildBtn = document.createElement('button');
    addChildBtn.type = 'button';
    addChildBtn.className = 'ms-add-child';
    const childrenWrap = document.createElement('div');
    const groupBtn = document.createElement('button');
    groupBtn.type = 'button';
    groupBtn.className = 'ms-group-btn';
    groupBtn.textContent = t('Группа 5+ человек', '5+ kishilik guruh');
    bodyEl.append(stepper, addChildBtn, childrenWrap, groupBtn);

    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'ms-btn-primary';
    applyBtn.textContent = t('Выбрать', 'Tanlash');
    footEl.append(applyBtn);

    function renderPax() {
      const adultsLabel = uz
        ? `${state.adults} nafar katta`
        : (state.adults === 1 ? '1 взрослый' : `${state.adults} взрослых`);
      stepper.innerHTML =
        `<button type="button" class="ms-step-btn" data-act="minus" aria-label="${t('Меньше', 'Kamaytirish')}" ${state.adults <= 1 || state.group ? 'disabled' : ''}>−</button>` +
        `<span class="ms-step-val">${state.group ? t('Группа 5+', 'Guruh 5+') : adultsLabel}</span>` +
        `<button type="button" class="ms-step-btn" data-act="plus" aria-label="${t('Больше', 'Oshirish')}" ${state.adults >= 4 || state.group ? 'disabled' : ''}>+</button>`;
      stepper.querySelector('[data-act="minus"]').addEventListener('click', () => {
        if (state.adults > 1) { state.adults--; state.group = false; renderPax(); }
      });
      stepper.querySelector('[data-act="plus"]').addEventListener('click', () => {
        if (state.adults < 4) { state.adults++; state.group = false; renderPax(); }
      });

      addChildBtn.textContent = t('+ Добавить ребёнка', '+ Bola qo‘shish');
      addChildBtn.disabled = state.group || state.children >= 2;
      childrenWrap.innerHTML = '';
      for (let i = 0; i < state.children; i++) {
        const row = document.createElement('div');
        row.className = 'ms-child-row';
        row.innerHTML = `<span>${t('Ребёнок', 'Bola')} ${i + 1}</span><button type="button" class="ms-child-del" aria-label="${t('Убрать', 'O‘chirish')}">×</button>`;
        row.querySelector('.ms-child-del').addEventListener('click', () => {
          state.children = Math.max(0, state.children - 1);
          renderPax();
        });
        childrenWrap.append(row);
      }
      groupBtn.classList.toggle('is-on', state.group);
    }

    addChildBtn.addEventListener('click', () => {
      if (state.children < 2) { state.children++; state.group = false; renderPax(); }
    });
    groupBtn.addEventListener('click', () => {
      state.group = !state.group;
      if (state.group) state.children = 0;
      renderPax();
    });
    applyBtn.addEventListener('click', () => {
      setSelectValue(select, formatPax(state.adults, state.children, state.group));
      closeSheet(true);
    });
    renderPax();
  }

  /* Intercept mobile clicks on Куда, Ночей, Туристы before inline .dd-pop opens */
  search.addEventListener('click', (e) => {
    if (!isMobile()) return;
    const btn = e.target.closest('#fToBtn, #fNightsBtn, #fPaxBtn');
    if (!btn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    // Close any open desktop dd just in case
    search.querySelectorAll('.dd.open').forEach((d) => d.classList.remove('open'));
    if (btn.id === 'fToBtn') openCountrySheet(btn);
    else if (btn.id === 'fNightsBtn') openNightsSheet(btn);
    else if (btn.id === 'fPaxBtn') openPaxSheet(btn);
  }, true);
})();
