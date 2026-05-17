/* =============================================
   NORDPRIME REALTY — Shared JS
   ============================================= */

// ── NAVBAR ──
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active link
  const links = nav.querySelectorAll('.nav-links a');
  const page = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Burger
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeBtn = document.querySelector('.mobile-menu-close');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    closeBtn?.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

// ── SCROLL ANIMATIONS ──
function initAnimations() {
  const els = document.querySelectorAll('.anim');
  if (!els.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ── TELEGRAM FORM ──
// 🔧 ЗАМЕНИТЕ НА СВОИ ДАННЫЕ:
const TG_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE';   // токен от @BotFather
const TG_CHAT_ID   = 'YOUR_CHAT_ID_HERE';     // ваш chat_id

async function sendToTelegram(data) {
  const text = [
    '🏠 *Новая заявка с сайта NordPrime Realty*',
    '',
    `👤 *Имя:* ${data.name}`,
    `📞 *Телефон:* ${data.phone}`,
    data.email    ? `📧 *Email:* ${data.email}` : '',
    data.service  ? `🏷 *Услуга:* ${data.service}` : '',
    data.budget   ? `💰 *Бюджет:* ${data.budget}` : '',
    data.district ? `📍 *Район:* ${data.district}` : '',
    data.message  ? `💬 *Сообщение:* ${data.message}` : '',
    '',
    `🕐 ${new Date().toLocaleString('ru-RU')}`,
  ].filter(Boolean).join('\n');

  const url = `https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TG_CHAT_ID,
      text,
      parse_mode: 'Markdown'
    })
  });
  if (!res.ok) throw new Error('Telegram API error');
  return res.json();
}

async function handleForm(formEl) {
  const btn     = formEl.querySelector('.btn-submit');
  const success = formEl.querySelector('.form-success');
  const error   = formEl.querySelector('.form-error');

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Отправляем...';
    if (success) success.style.display = 'none';
    if (error)   error.style.display   = 'none';

    const fd = new FormData(formEl);
    const data = Object.fromEntries(fd.entries());

    try {
      await sendToTelegram(data);
      btn.textContent = '✅ Заявка отправлена!';
      if (success) success.style.display = 'block';
      formEl.reset();
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Отправить заявку';
      }, 5000);
    } catch (err) {
      btn.disabled = false;
      btn.textContent = 'Отправить заявку';
      if (error) error.style.display = 'block';
    }
  });
}

// ── FAQ ──
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ── COUNTER ANIMATION ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current).toLocaleString('ru-RU') + (el.dataset.suffix || '');
    if (current >= target) clearInterval(timer);
  }, 16);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.animated) {
        e.target.dataset.animated = '1';
        animateCounter(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAnimations();
  initFAQ();
  initCounters();

  // Init all forms on page
  document.querySelectorAll('form[data-tg]').forEach(f => handleForm(f));
});
