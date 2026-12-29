import { auth } from "./firebase-config.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getProductoById } from "./productos.js";

const STORAGE_KEY = "joesport_cart_v1";
const isInPages = window.location.pathname.includes("/pages/");
const imgBase = isInPages ? "../img" : "./img";

const parsePrice = (raw = "") => {
  const digits = String(raw).replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
};

const formatARS = (amount) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(amount);

const loadCart = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

let cart = loadCart();
let currentUser = null;

// Referencias compartidas para que la delegación global pueda actualizar la UI
let countBadge = null;
let openDrawer = () => {};
let renderCart = () => {};

const addToCart = ({ id, title, price, img }) => {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, title, price, img, qty: 1 });
  }
  saveCart(cart);
  renderCart();

  const msg = document.getElementById("cart-msg");
  if (msg) msg.textContent = `Agregado: ${title}`;
  openDrawer();
};

const mountCartUI = () => {
  if (document.getElementById("cart-drawer")) return;

  try {
    const navList = document.querySelector("header nav ul");
    if (navList) {
      const li = document.createElement("li");
      li.className = "nav-cart";
      li.innerHTML = `
        <button type="button" class="nav-cart__btn" id="open-cart-btn" aria-label="Abrir carrito">
          Carrito <span class="nav-cart__count" id="cart-count">0</span>
        </button>
      `;
      navList.appendChild(li);
      countBadge = li.querySelector("#cart-count");
    }
  } catch (err) {
    console.warn("No se pudo montar el botón del carrito en el navbar:", err);
  }

  const backdrop = document.createElement("div");
  backdrop.id = "cart-backdrop";
  backdrop.className = "cart-backdrop";
  backdrop.hidden = true;

  const drawer = document.createElement("aside");
  drawer.id = "cart-drawer";
  drawer.className = "cart-drawer";
  drawer.setAttribute("aria-label", "Carrito de compras");
  drawer.hidden = true;
  drawer.innerHTML = `
    <div class="cart-drawer__header">
      <div>
        <h2>Tu carrito</h2>
        <p class="cart-drawer__user" id="cart-user-label">Invitado</p>
      </div>
      <button type="button" class="cart-drawer__close" id="close-cart-btn" aria-label="Cerrar carrito">✕</button>
    </div>
    <div class="cart-drawer__body" id="cart-items"></div>
    <div class="cart-drawer__footer">
      <div class="cart-drawer__total">
        <span>Total</span>
        <strong id="cart-total">$0</strong>
      </div>
      <div class="cart-drawer__actions">
        <button type="button" class="cart-btn cart-btn--ghost" id="clear-cart-btn">Vaciar</button>
        <button type="button" class="cart-btn cart-btn--primary" id="checkout-cart-btn">Finalizar compra</button>
      </div>
      <p class="cart-drawer__msg" id="cart-msg" role="status"></p>
    </div>
  `;

  document.body.append(backdrop, drawer);

  openDrawer = () => {
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
    });
  };

  const closeDrawer = () => {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, 220);
  };

  document.getElementById("open-cart-btn")?.addEventListener("click", openDrawer);
  document.getElementById("close-cart-btn")?.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  document.getElementById("clear-cart-btn")?.addEventListener("click", () => {
    cart = [];
    saveCart(cart);
    renderCart();
  });

  document.getElementById("checkout-cart-btn")?.addEventListener("click", () => {
    const msg = document.getElementById("cart-msg");
    if (!cart.length) {
      if (msg) msg.textContent = "Agregá algún producto antes de finalizar.";
      return;
    }
    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const buyer = currentUser?.displayName || currentUser?.email || "invitado";
    cart = [];
    saveCart(cart);
    renderCart();
    if (msg) {
      msg.textContent = `Pedido registrado para ${buyer} por ${formatARS(total)}.`;
    }
  });

  renderCart = () => {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

    if (countBadge) countBadge.textContent = String(totalQty);
    const totalEl = document.getElementById("cart-total");
    if (totalEl) totalEl.textContent = formatARS(totalPrice);

    const userLabel = document.getElementById("cart-user-label");
    if (userLabel) {
      userLabel.textContent = currentUser
        ? `Cuenta: ${currentUser.displayName || currentUser.email}`
        : "Comprando como invitado";
    }

    const container = document.getElementById("cart-items");
    if (!container) return;

    if (!cart.length) {
      container.innerHTML = `<p class="cart-empty">Todavía no agregaste productos.</p>`;
      return;
    }

    container.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item" data-id="${item.id}">
          <img src="${item.img || `${imgBase}/574.jpg`}" alt="${item.title}">
          <div class="cart-item__info">
            <p class="cart-item__title">${item.title}</p>
            <p class="cart-item__price">${formatARS(item.price)}</p>
            <div class="cart-item__qty">
              <button type="button" data-action="dec" data-id="${item.id}">-</button>
              <span>${item.qty}</span>
              <button type="button" data-action="inc" data-id="${item.id}">+</button>
              <button type="button" class="cart-item__remove" data-action="remove" data-id="${item.id}">Quitar</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  };

  document.getElementById("cart-items")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    const target = cart.find((item) => item.id === id);
    if (!target) return;

    if (action === "inc") target.qty += 1;
    if (action === "dec") target.qty -= 1;
    if (action === "remove" || target.qty <= 0) {
      cart = cart.filter((item) => item.id !== id);
    }

    saveCart(cart);
    renderCart();
  });

  renderCart();

  onAuthStateChanged(auth, (user) => {
    currentUser = user;
    renderCart();
  });
};

document.addEventListener("click", (e) => {
  // 1) Botones generados por catalogo.js
  const catalogBtn = e.target.closest("[data-add-to-cart]");
  if (catalogBtn) {
    const prod = getProductoById(catalogBtn.dataset.addToCart);
    if (!prod) return;
    addToCart({
      id: prod.id,
      title: prod.nombre,
      price: prod.precio,
      img: `${imgBase}/${prod.img}`,
    });
    return;
  }

  // 2) Fallback para cards estáticas con enlace/botón "COMPRAR"
  const legacyAction = e.target.closest(
    ".indumentaria-contenedor > div a, .indumentaria-contenedor > div button, .grid-zapatillas > div a, .grid-zapatillas > div button"
  );
  if (!legacyAction) return;
  const text = (legacyAction.textContent || "").trim().toLowerCase();
  if (!text.includes("comprar")) return;

  const card = legacyAction.closest(".indumentaria-contenedor > div, .grid-zapatillas > div");
  if (!card) return;

  e.preventDefault();
  const img = card.querySelector("img");
  const imgSrc = img?.getAttribute("src") || "";
  const texts = [...card.querySelectorAll("p, h3, h4, span")]
    .map((el) => el.textContent.trim())
    .filter(Boolean);

  const priceText = texts.find((t) => /\$|\d{2,3}\.\d{3}/.test(t)) || "0";
  const title =
    texts.find((t) => t !== priceText && !t.toLowerCase().includes("comprar")) ||
    img?.alt ||
    "Producto";

  const price = parsePrice(priceText);
  const id = `${title}-${price}`.toLowerCase().replace(/\s+/g, "-");

  addToCart({ id, title, price, img: imgSrc });
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mountCartUI, { once: true });
} else {
  mountCartUI();
}

