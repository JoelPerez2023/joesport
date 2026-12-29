import { auth } from "./firebase-config.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const navList = document.querySelector("header nav ul");

if (navList) {
  const sessionItem = document.createElement("li");
  sessionItem.className = "nav-session";
  sessionItem.style.display = "none";

  const userLabel = document.createElement("span");
  userLabel.className = "nav-session__user";

  const logoutBtn = document.createElement("button");
  logoutBtn.type = "button";
  logoutBtn.className = "nav-session__logout";
  logoutBtn.textContent = "Cerrar sesión";

  logoutBtn.addEventListener("click", async () => {
    logoutBtn.disabled = true;
    try {
      await signOut(auth);
      const isInPages = window.location.pathname.includes("/pages/");
      const currentFile = window.location.pathname.split("/").pop();
      if (currentFile === "registro.html" || currentFile === "acceder.html") {
        return;
      }
      window.location.href = isInPages ? "./acceder.html" : "./pages/acceder.html";
    } finally {
      logoutBtn.disabled = false;
    }
  });

  sessionItem.append(userLabel, logoutBtn);
  navList.appendChild(sessionItem);

  const normalizeText = (value = "") =>
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  const setAuthLinksVisibility = (shouldShow) => {
    [...navList.querySelectorAll("li")].forEach((li) => {
      if (li.classList.contains("nav-session")) return;
      const link = li.querySelector("a");
      if (!link) return;

      const href = (link.getAttribute("href") || "").toLowerCase();
      const label = normalizeText(link.textContent);
      const isAuthLink =
        href.includes("acceder") ||
        href.includes("registro") ||
        label.includes("acceder") ||
        label.includes("registr");

      if (!isAuthLink) return;

      li.hidden = !shouldShow;
      li.style.display = shouldShow ? "" : "none";
    });
  };

  onAuthStateChanged(auth, (user) => {
    if (!user) {
      setAuthLinksVisibility(true);
      sessionItem.hidden = true;
      sessionItem.style.display = "none";
      userLabel.textContent = "";
      return;
    }

    setAuthLinksVisibility(false);
    userLabel.textContent = user.displayName || user.email || "Usuario";
    sessionItem.hidden = false;
    sessionItem.style.display = "inline-flex";
  });
}

