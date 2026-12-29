import { PRODUCTOS } from "./productos.js";

const normalize = (str = "") =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const form = document.querySelector("header form") || document.querySelector("header .buscador");
const input = form?.querySelector("input");

if (form && input) {
  input.placeholder = "Buscar zapatillas, remeras...";

  const isInPages = window.location.pathname.includes("/pages/");
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";

  const applyFilter = (rawQuery) => {
    const q = normalize(rawQuery);
    const cards = document.querySelectorAll(
      ".grid-zapatillas > div, .indumentaria-contenedor > div"
    );
    if (!cards.length) return;

    let visibleCount = 0;
    cards.forEach((card) => {
      const text = normalize(card.textContent);
      const match = !q || text.includes(q);
      card.style.display = match ? "" : "none";
      if (match) visibleCount += 1;
    });

    let emptyNotice = document.getElementById("search-empty-notice");
    const grid = document.querySelector(".grid-zapatillas, .indumentaria-contenedor");
    if (grid) {
      if (visibleCount === 0 && q) {
        if (!emptyNotice) {
          emptyNotice = document.createElement("p");
          emptyNotice.id = "search-empty-notice";
          emptyNotice.style.gridColumn = "1 / -1";
          emptyNotice.style.textAlign = "center";
          emptyNotice.style.padding = "1.5rem";
          grid.appendChild(emptyNotice);
        }
        const inOtherCategory = PRODUCTOS.some((p) => normalize(p.nombre).includes(q));
        emptyNotice.textContent = inOtherCategory
          ? `No hay coincidencias en esta sección para "${rawQuery}", pero existe en otra categoría.`
          : `No se encontraron artículos para "${rawQuery}".`;
      } else if (emptyNotice) {
        emptyNotice.remove();
      }
    }
  };

  if (initialQuery) {
    input.value = initialQuery;
    setTimeout(() => applyFilter(initialQuery), 0);
  }

  input.addEventListener("input", () => applyFilter(input.value));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    const hasCatalog = Boolean(
      document.querySelector(".grid-zapatillas, .indumentaria-contenedor")
    );

    if (hasCatalog) {
      applyFilter(q);
      return;
    }

    const target = isInPages
      ? `./zapatillas.html${q ? `?q=${encodeURIComponent(q)}` : ""}`
      : `./pages/zapatillas.html${q ? `?q=${encodeURIComponent(q)}` : ""}`;
    window.location.href = target;
  });
}
