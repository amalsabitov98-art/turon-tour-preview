// Яндекс.Метрика (счётчик 114823450) + автоматические цели конверсии для Turon Tour
(() => {
  const ID = 114823450;
  if (window.__turonMetrikaLoaded) return;
  window.__turonMetrikaLoaded = true;

  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (let j = 0; j < e.scripts.length; j++) {
      if (e.scripts[j].src === r) return;
    }
    k = e.createElement(t);
    a = e.getElementsByTagName(t)[0];
    k.async = 1;
    k.src = r;
    a.parentNode.insertBefore(k, a);
  })(window, document, 'script', `https://mc.yandex.ru/metrika/tag.js?id=${ID}`, 'ym');

  window.ym(ID, 'init', {
    webvisor: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true
  });

  function goal(name, params) {
    try {
      if (typeof window.ym === 'function') window.ym(ID, 'reachGoal', name, params || {});
    } catch (_) {}
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (/^https?:\/\/t\.me\//i.test(href)) {
      goal('click_telegram', { url: location.pathname });
    } else if (/^tel:/i.test(href)) {
      goal('click_phone', { url: location.pathname });
    } else if (/^(?:\.\/|\/)?hotel(?:\.html)?(?:\?|$)/i.test(href)) {
      goal('click_hotel', { url: location.pathname });
    }
  }, true);

  document.addEventListener('submit', () => {
    goal('submit_lead', { url: location.pathname });
  }, true);
})();
