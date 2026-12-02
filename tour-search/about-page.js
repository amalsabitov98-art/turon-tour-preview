// Логика формы обратной связи на странице «О компании» (готова к подключению Telegram-бота / AI-вебхука)
(() => {
  const uz = document.documentElement.lang === 'uz';
  const t = (ru, other) => (uz ? other : ru);

  // Когда будет готов Telegram-бот или AI-обработчик, достаточно задать URL вебхука здесь или через window.TURON_BOT_WEBHOOK:
  const BOT_WEBHOOK_URL = window.TURON_BOT_WEBHOOK || '';
  const TG_CHANNEL_URL = 'https://t.me/turon_tour_uz';

  const form = document.getElementById('a-form');
  const chipsWrap = document.getElementById('a-topic-chips');
  const nameInput = document.getElementById('a-name');
  const phoneInput = document.getElementById('a-phone');
  const msgInput = document.getElementById('a-msg');
  const errEl = document.getElementById('a-form-err');
  const resultBox = document.getElementById('a-result');
  const resultTitle = document.getElementById('a-result-title');
  const resultPre = document.getElementById('a-result-pre');
  const copyBtn = document.getElementById('a-copy-btn');
  const submitBtn = document.getElementById('a-submit-btn');

  if (!form || !chipsWrap) return;

  let activeTopic = chipsWrap.querySelector('.a-chip[aria-pressed="true"]')?.textContent.trim() || '';

  chipsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.a-chip');
    if (!btn) return;
    activeTopic = btn.textContent.trim();
    for (const c of chipsWrap.querySelectorAll('.a-chip')) {
      c.setAttribute('aria-pressed', String(c === btn));
    }
  });

  function buildSummary(payload) {
    const lines = [
      t('Заявка с сайта turonbooking.uz (О компании)', 'turonbooking.uz saytidan so‘rov (Kompaniya haqida)'),
      `${t('Тема', 'Mavzu')}: ${payload.topic}`,
      `${t('Имя', 'Ism')}: ${payload.name}`,
      `${t('Телефон', 'Telefon')}: ${payload.phone}`
    ];
    if (payload.message) lines.push(`${t('Комментарий', 'Izoh')}: ${payload.message}`);
    return lines.join('\n');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.hidden = true;

    const name = (nameInput.value || '').trim();
    const phone = (phoneInput.value || '').trim();
    const message = (msgInput.value || '').trim();
    const digits = phone.replace(/\D/g, '');

    if (name.length < 2) {
      errEl.textContent = t('Укажите ваше имя, чтобы мы знали, как к вам обратиться.', 'Ismingizni kiriting.');
      errEl.hidden = false;
      nameInput.focus();
      return;
    }
    if (digits.length < 9) {
      errEl.textContent = t('Введите номер телефона полностью, например +998 90 123 45 67.', 'Telefon raqamini to‘liq kiriting, masalan +998 90 123 45 67.');
      errEl.hidden = false;
      phoneInput.focus();
      return;
    }

    const payload = {
      lang: uz ? 'uz' : 'ru',
      source: 'about-page',
      topic: activeTopic,
      name,
      phone,
      message,
      createdAt: new Date().toISOString()
    };

    const summary = buildSummary(payload);

    if (BOT_WEBHOOK_URL) {
      submitBtn.disabled = true;
      try {
        const res = await fetch(BOT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        resultTitle.textContent = t('Заявка отправлена! Мы скоро свяжемся с вами.', 'So‘rov yuborildi! Tez orada siz bilan bog‘lanamiz.');
      } catch {
        resultTitle.textContent = t('Заявка сформирована — скопируйте текст или перейдите в наш Telegram-канал:', 'So‘rov tayyor — matnni nusxalang yoki Telegram kanalimizga o‘ting:');
      } finally {
        submitBtn.disabled = false;
      }
    } else {
      resultTitle.textContent = t('Заявка сформирована! Скопируйте текст и отправьте нам в Telegram или позвоните:', 'So‘rov tayyor! Matnni nusxalab Telegramga yuboring yoki qo‘ng‘iroq qiling:');
    }

    resultPre.textContent = summary;
    resultBox.hidden = false;
    const tgLink = document.getElementById('a-result-tg');
    if (tgLink) tgLink.href = TG_CHANNEL_URL;
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(resultPre.textContent || '');
        const prev = copyBtn.textContent;
        copyBtn.textContent = t('Скопировано', 'Nusxalandi');
        setTimeout(() => { copyBtn.textContent = prev; }, 1800);
      } catch (_) {}
    });
  }
})();
