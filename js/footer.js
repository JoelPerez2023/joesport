const isInPages = window.location.pathname.includes("/pages/");
const imgBase = isInPages ? "../img" : "./img";
const pagesBase = isInPages ? "." : "./pages";
const homeHref = isInPages ? "../index.html" : "./index.html";

const footerHTML = `
  <div class="site-footer__inner">
    <div class="site-footer__info">
      <p class="site-footer__brand">JOE'SPORTS</p>
      <p>© 2026 JoeSport.</p>
      <p>Nuestro sitio posee toda la seguridad para tu compra.</p>
    </div>

    <div class="site-footer__links">
      <a href="${homeHref}">Inicio</a>
      <a href="${pagesBase}/marcas.html">Marcas</a>
      <a href="${pagesBase}/indumentaria.html">Indumentaria</a>
      <a href="${pagesBase}/zapatillas.html">Zapatillas</a>
    </div>

    <div class="site-footer__social">
      <a href="#" aria-label="Facebook">
        <img src="${imgBase}/facebook.png" alt="Facebook">
      </a>
      <a href="#" aria-label="Instagram">
        <img src="${imgBase}/instagram.png" alt="Instagram">
      </a>
      <a href="#" aria-label="Twitter">
        <img src="${imgBase}/gorjeo.png" alt="Twitter">
      </a>
      <a href="#" aria-label="Correo">
        <img src="${imgBase}/gmail.png" alt="Gmail">
      </a>
    </div>
  </div>
`;

const mountFooter = () => {
  const footerEl =
    document.querySelector("footer.site-footer") ||
    document.querySelector("footer");

  if (!footerEl) return;

  footerEl.classList.add("site-footer");
  footerEl.innerHTML = footerHTML;
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountFooter, { once: true });
} else {
  mountFooter();
}

