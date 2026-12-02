(function () {
  'use strict';

  const uz = document.documentElement.lang === 'uz';
  const destSection = document.getElementById('dest');
  if (!destSection) return;

  const DEST_BY_LABEL = {
    'мальдивы': 'maldives',
    'maldiv orollari': 'maldives',
    'оаэ': 'uae',
    'baa': 'uae',
    'таиланд': 'thailand',
    'tailand': 'thailand',
    'турция': 'turkey',
    'turkiya': 'turkey',
    'египет': 'egypt',
    'misr': 'egypt',
    'вьетнам': 'vietnam',
    'vetnam': 'vietnam'
  };

  const SLUG_BY_CODE = {
    maldives: 'tury-na-maldivy',
    uae: 'tury-v-oae',
    thailand: 'tury-v-tailand',
    turkey: 'tury-v-turtsiyu',
    egypt: 'tury-v-egipet',
    vietnam: 'tury-vo-vyetnam'
  };

  // Карточки блока «Куда поехать» ведут на отдельные SEO-страницы направлений
  const tiles = [...destSection.querySelectorAll('.tile[data-destination]')];
  tiles.forEach(tile => {
    const raw = (tile.dataset.destination || '').trim().toLowerCase();
    const code = DEST_BY_LABEL[raw];
    if (!code) return;
    const slug = SLUG_BY_CODE[code] || ('country?c=' + code);
    tile.dataset.destCode = code;
    tile.href = uz ? (slug + (SLUG_BY_CODE[code] ? '?lang=uz' : '&lang=uz')) : slug;

    tile.addEventListener(
      'click',
      event => {
        event.stopImmediatePropagation();
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        location.assign(tile.href);
      },
      true
    );
  });

  // Кнопка «Выбрать направление →» скроллит к Hero-форме и сразу открывает список всех 10 стран
  const allBtn = destSection.querySelector('a.all[href="#search"]');
  if (allBtn) {
    allBtn.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const searchEl = document.getElementById('search');
      if (!searchEl) return;
      event.preventDefault();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      searchEl.scrollIntoView({ block: 'center', behavior: reduce ? 'instant' : 'smooth' });
      setTimeout(() => {
        const toBtn = document.getElementById('fToBtn');
        if (toBtn) {
          toBtn.focus({ preventScroll: true });
          const dd = toBtn.closest('.dd');
          if (dd && !dd.classList.contains('open')) toBtn.click();
        }
      }, 420);
    });
  }
})();
