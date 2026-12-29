import { getProductosPorCategoria } from "./productos.js";

const formatPrecio = (monto) =>
  `$${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(monto)}`;

const renderCatalogo = () => {
  const contenedores = document.querySelectorAll("[data-categoria]");
  if (!contenedores.length) return;

  contenedores.forEach((contenedor) => {
    const categoria = contenedor.dataset.categoria;
    const items = getProductosPorCategoria(categoria);
    if (!items.length) return;

    contenedor.innerHTML = items
      .map(
        (prod) => `
        <div class="producto-card" data-id="${prod.id}">
          <img src="../img/${prod.img}" alt="${prod.nombre}">
          <p class="producto-card__titulo">${prod.nombre}</p>
          <p class="producto-card__precio">${formatPrecio(prod.precio)}</p>
          <button type="button" class="btn-comprar" data-add-to-cart="${prod.id}">
            COMPRAR
          </button>
        </div>
      `
      )
      .join("");
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderCatalogo, { once: true });
} else {
  renderCatalogo();
}
