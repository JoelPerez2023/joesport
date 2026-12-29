import { auth, googleProvider } from "./firebase-config.js";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const form = document.getElementById("login-form");
const feedback = document.getElementById("form-feedback");
const googleBtn = document.getElementById("btn-google-login");
const authCardHeader = document.querySelector(".auth-card__header");

const sessionBox = document.createElement("div");
sessionBox.className = "form-feedback";
sessionBox.dataset.type = "info";
sessionBox.hidden = true;
authCardHeader?.insertAdjacentElement("afterend", sessionBox);

function mostrarMensaje(texto, tipo = "info") {
  if (!feedback) return;
  feedback.hidden = false;
  feedback.dataset.type = tipo;
  feedback.textContent = texto;
}

function limpiarMensaje() {
  if (!feedback) return;
  feedback.hidden = true;
  feedback.textContent = "";
}

function traducirErrorLogin(error) {
  switch (error?.code) {
    case "auth/popup-closed-by-user":
      return "Cerraste la ventana de Google antes de iniciar sesión.";
    case "auth/popup-blocked":
      return "El navegador bloqueó el popup de Google. Habilita ventanas emergentes para este sitio.";
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "Correo o contraseña incorrectos.";
    case "auth/invalid-email":
      return "Ingresa un correo electrónico válido.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Espera unos minutos e intenta de nuevo.";
    case "auth/network-request-failed":
      return "Error de red al conectar con Firebase.";
    default:
      return "No se pudo iniciar sesión. Intenta nuevamente.";
  }
}

function setCargando(estado) {
  if (googleBtn) googleBtn.disabled = estado;
  form?.querySelectorAll("button, input").forEach((el) => {
    el.disabled = estado;
  });
}

googleBtn?.addEventListener("click", async () => {
  limpiarMensaje();
  setCargando(true);

  try {
    const credencial = await signInWithPopup(auth, googleProvider);
    const usuario = credencial.user;
    mostrarMensaje(
      `Bienvenido de nuevo, ${usuario.displayName || usuario.email}.`,
      "ok"
    );
  } catch (error) {
    mostrarMensaje(traducirErrorLogin(error), "error");
  } finally {
    setCargando(false);
  }
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  limpiarMensaje();

  if (!form.checkValidity()) {
    form.reportValidity();
    mostrarMensaje("Completa tu correo y contraseña.", "error");
    return;
  }

  const datos = Object.fromEntries(new FormData(form).entries());
  setCargando(true);

  try {
    const credencial = await signInWithEmailAndPassword(
      auth,
      String(datos.email).trim(),
      String(datos.contrasena)
    );
    mostrarMensaje(
      `Sesión iniciada como ${credencial.user.email}.`,
      "ok"
    );
  } catch (error) {
    mostrarMensaje(traducirErrorLogin(error), "error");
  } finally {
    setCargando(false);
  }
});

form?.addEventListener("reset", () => {
  limpiarMensaje();
});

onAuthStateChanged(auth, (user) => {
  if (!user) {
    sessionBox.hidden = true;
    sessionBox.innerHTML = "";
    return;
  }

  sessionBox.hidden = false;
  sessionBox.innerHTML = "";

  const texto = document.createElement("span");
  texto.textContent = `Sesión activa: ${user.displayName || user.email}`;

  const btnSalir = document.createElement("button");
  btnSalir.type = "button";
  btnSalir.className = "btn btn--ghost";
  btnSalir.textContent = "Cerrar sesión";
  btnSalir.addEventListener("click", async () => {
    await signOut(auth);
    mostrarMensaje("Cerraste sesión.", "info");
  });

  setTimeout(() => {
  window.location.href = "../index.html";
}, 800);


  sessionBox.append(texto, btnSalir);
});
