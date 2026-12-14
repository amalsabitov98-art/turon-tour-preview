(function () {
  'use strict';

  const STORAGE_KEY = 'turon_currency';
  const RATE_CACHE_KEY = 'turon_usd_uzs_rate';
  const DEFAULT_RATE = 12250;
  const API_HOT = 'https://turon-search.81-208-174-192.sslip.io/api/hot';

  let current = 'UZS';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'USD' || saved === 'UZS') current = saved;
  } catch {}

  let rate = DEFAULT_RATE;
  try {
    const cached = JSON.parse(sessionStorage.getItem(RATE_CACHE_KEY) || 'null');
    if (cached && Number(cached.v) > 5000 && Date.now() - Number(cached.t) < 30 * 60 * 1000) {
      rate = Number(cached.v);
    }
  } catch {}

  function fmtNum(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)).replace(/\u00a0/g, ' ');
  }

  function format(uzsAmount, opts = {}) {
    const { uz = false, approx = false, usdExact = null } = opts;
    if (current === 'USD') {
      const usd = (Number(usdExact) > 0) ? Math.round(Number(usdExact)) : Math.round(Number(uzsAmount) / rate);
      return (approx && !usdExact ? '≈ ' : '') + '$' + fmtNum(usd);
    }
    return (approx ? '≈ ' : '') + fmtNum(uzsAmount) + (uz ? ' so‘m' : ' сум');
  }

  function syncButtons() {
    for (const btn of document.querySelectorAll('.turon-curr-switch')) {
      for (const opt of btn.querySelectorAll('[data-curr]')) {
        const active = opt.dataset.curr === current;
        opt.classList.toggle('is-active', active);
        opt.setAttribute('aria-pressed', String(active));
      }
    }
  }

  function set(next) {
    if (next !== 'USD' && next !== 'UZS') return;
    if (next === current) return;
    current = next;
    try { localStorage.setItem(STORAGE_KEY, current); } catch {}
    syncButtons();
    window.dispatchEvent(new CustomEvent('turon:currency', { detail: { currency: current, rate } }));
  }

  function setRate(nextRate) {
    const n = Number(nextRate);
    if (!Number.isFinite(n) || n < 5000) return;
    const changed = Math.abs(n - rate) >= 1;
    rate = n;
    try { sessionStorage.setItem(RATE_CACHE_KEY, JSON.stringify({ v: rate, t: Date.now() })); } catch {}
    if (changed && current === 'USD') {
      window.dispatchEvent(new CustomEvent('turon:currency', { detail: { currency: current, rate } }));
    }
  }

  function injectStyles() {
    if (document.getElementById('turon-curr-style')) return;
    const st = document.createElement('style');
    st.id = 'turon-curr-style';
    st.textContent = `
      .turon-curr-switch{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:999px;border:1px solid rgba(255,255,255,.22);background:rgba(11,32,59,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);font:700 11.5px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;vertical-align:middle;margin-right:2px;white-space:nowrap;flex-shrink:0}
      .turon-curr-switch button{border:0;background:transparent;color:rgba(255,255,255,.78);padding:5px 8px;border-radius:999px;cursor:pointer;font:inherit;letter-spacing:.02em;transition:background .15s,color .15s;white-space:nowrap}
      .turon-curr-switch button.is-active{background:#fff;color:#0b203b}
      .turon-curr-switch button:hover:not(.is-active){color:#fff}
      .turon-curr-switch--light{border-color:rgba(11,32,59,.18);background:rgba(11,32,59,.06)}
      .turon-curr-switch--light button{color:#355070}
      .turon-curr-switch--light button.is-active{background:#0b203b;color:#fff}
      .turon-curr-switch--light button:hover:not(.is-active){color:#0b203b}
    `;
    document.head.appendChild(st);
  }

  function mountToggle() {
    if (document.querySelector('.turon-curr-switch')) return;
    const anchor = document.getElementById('language') || document.querySelector('.lang, .lang-switch, .hd-lang');
    if (!anchor || !anchor.parentNode) return;
    injectStyles();

    const wrap = document.createElement('span');
    wrap.className = 'turon-curr-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', document.documentElement.lang === 'uz' ? 'Valyuta' : 'Валюта');

    // Detect light header background (e.g. search.html / hotel.html / hot.html)
    try {
      const bg = getComputedStyle(anchor.closest('header, nav') || document.body).backgroundColor;
      const m = bg && bg.match(/\d+/g);
      if (m && m.length >= 3) {
        const lum = (Number(m[0]) * 299 + Number(m[1]) * 587 + Number(m[2]) * 114) / 1000;
        const alpha = m.length >= 4 ? Number(m[3]) : 1;
        if (lum > 180 && alpha > 0.4) wrap.classList.add('turon-curr-switch--light');
      }
    } catch {}

    for (const code of ['UZS', 'USD']) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.curr = code;
      btn.textContent = code === 'USD' ? '$ USD' : 'UZS';
      btn.addEventListener('click', () => set(code));
      wrap.appendChild(btn);
    }

    anchor.parentNode.insertBefore(wrap, anchor);
    syncButtons();
  }

  async function refreshRate() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(RATE_CACHE_KEY) || 'null');
      if (cached && Number(cached.v) > 5000 && Date.now() - Number(cached.t) < 30 * 60 * 1000) return;
    } catch {}
    try {
      const r = await fetch(API_HOT, { signal: AbortSignal.timeout(6000) });
      if (!r.ok) return;
      const j = await r.json();
      if (j?.rate?.usdUzs > 5000) setRate(j.rate.usdUzs);
    } catch {}
  }

  window.TuronCurrency = {
    get: () => current,
    set,
    rate: () => rate,
    setRate,
    format,
    mountToggle
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { mountToggle(); refreshRate(); });
  } else {
    mountToggle();
    refreshRate();
  }
})();
