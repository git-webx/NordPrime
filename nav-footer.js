// nav-footer.js — инжектируется на каждой странице

const NAV_HTML = `
<nav id="navbar">
  <div class="container">
    <div class="nav-wrap">
      <a href="index.html" class="nav-logo">Nord<span>Prime</span></a>
      <ul class="nav-links">
        <li><a href="index.html">Главная</a></li>
        <li><a href="about.html">О нас</a></li>
        <li><a href="services.html">Услуги</a></li>
        <li><a href="prices.html">Цены</a></li>
        <li><a href="reviews.html">Отзывы</a></li>
        <li><a href="faq.html">FAQ</a></li>
        <li><a href="contacts.html" class="nav-cta">Контакты</a></li>
      </ul>
      <div class="burger" id="burger">
        <span></span><span></span><span></span>
      </div>
    </div>
  </div>
</nav>

<div class="mobile-menu" id="mobileMenu">
  <button class="mobile-menu-close" id="menuClose">✕</button>
  <a href="index.html">Главная</a>
  <a href="about.html">О нас</a>
  <a href="services.html">Услуги</a>
  <a href="prices.html">Цены</a>
  <a href="reviews.html">Отзывы</a>
  <a href="faq.html">FAQ</a>
  <a href="contacts.html">Контакты</a>
</div>
`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <a href="index.html" class="footer-logo">Nord<span>Prime</span></a>
        <p class="footer-desc">Риелторское агентство в Санкт-Петербурге. Покупка, продажа и аренда недвижимости с 2010 года. Безопасно, прозрачно, профессионально.</p>
        <div>
          <a href="https://t.me/nikitaa_bolshakov" target="_blank"><img src="images/contact_for_mee.png" alt="Написать автору" style="cursor:pointer; display:block;"></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Навигация</h4>
        <ul>
          <li><a href="index.html">Главная</a></li>
          <li><a href="about.html">О нас</a></li>
          <li><a href="services.html">Услуги</a></li>
          <li><a href="prices.html">Цены</a></li>
          <li><a href="reviews.html">Отзывы</a></li>
          <li><a href="faq.html">FAQ</a></li>
          <li><a href="contacts.html">Контакты</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Услуги</h4>
        <ul>
          <li><a href="services.html">Покупка квартиры</a></li>
          <li><a href="services.html">Продажа жилья</a></li>
          <li><a href="services.html">Аренда</a></li>
          <li><a href="services.html">Новостройки</a></li>
          <li><a href="services.html">Ипотека</a></li>
          <li><a href="services.html">Юр. сопровождение</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Контакты</h4>
        <ul>
          <li><a href="tel:+78121234567">+7 (812) 123-45-67</a></li>
          <li><a href="mailto:info@nordprime.ru">info@nordprime.ru</a></li>
          <li><a href="#">Невский пр., 88, оф. 310</a></li>
          <li><a href="#">Пн–Пт: 9:00–20:00</a></li>
          <li><a href="#">Сб–Вс: 10:00–18:00</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 NordPrime Realty · Санкт-Петербург</span>
      <div style="display:flex;gap:1.5rem">
        <a href="privacy.html" target="_blank">Политика конфиденциальности</a>
        <a href="terms.html" target="_blank">Пользовательское соглашение</a>
      </div>
    </div>
  </div>
</footer>
`;

document.addEventListener('DOMContentLoaded', () => {
  // Inject nav
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = NAV_HTML;

  // Inject footer
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.outerHTML = FOOTER_HTML;
});
