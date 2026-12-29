import { auth, googleProvider } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const form = document.getElementById("registro-form");
const feedback = document.getElementById("form-feedback");
const googleBtn = document.getElementById("btn-google-register");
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

function traducirErrorFirebase(error) {
  switch (error?.code) {
    case "auth/popup-closed-by-user":
      return "Cerraste la ventana de Google antes de completar el registro.";
    case "auth/popup-blocked":
      return "El navegador bloqueó el popup de Google. Habilita ventanas emergentes para este sitio.";
    case "auth/account-exists-with-different-credential":
      return "Ya existe una cuenta con ese correo usando otro método de ingreso.";
    case "auth/email-already-in-use":
      return "Ese correo electrónico ya está registrado.";
    case "auth/invalid-email":
      return "Ingresa un correo electrónico válido.";
    case "auth/weak-password":
      return "La contraseña es muy débil (usa al menos 8 caracteres).";
    case "auth/network-request-failed":
      return "Error de red al conectar con Firebase. Revisa tu conexión.";
    default:
      return "No se pudo completar el registro. Intenta nuevamente.";
  }
}

function setCargando(estado, textoGoogle = "Continuar con Google") {
  if (googleBtn) {
    googleBtn.disabled = estado;
    googleBtn.innerHTML = `<span>${textoGoogle}</span>`;
  }
  form?.querySelectorAll("button, input, select, textarea").forEach((el) => {
    el.disabled = estado;
  });
}

function guardarPerfilLocal(uid, datos) {
  try {
    localStorage.setItem(
      `joesport_perfil_${uid}`,
      JSON.stringify({ ...datos, actualizadoEn: new Date().toISOString() })
    );
  } catch {
    // Ignorar si el almacenamiento está restringido
  }
}

googleBtn?.addEventListener("click", async () => {
  limpiarMensaje();
  setCargando(true, "Conectando con Google...");

  try {
    const credencial = await signInWithPopup(auth, googleProvider);
    const usuario = credencial.user;
    const paisSeleccionado = document.getElementById("pais")?.value || "AR";

    guardarPerfilLocal(usuario.uid, {
      nombre: usuario.displayName || "",
      email: usuario.email || "",
      pais: paisSeleccionado,
      proveedor: "google",
    });

    mostrarMensaje(
      `Listo, ${usuario.displayName || usuario.email}: tu cuenta quedó vinculada con Google.`,
      "ok"
    );
  } catch (error) {
    mostrarMensaje(traducirErrorFirebase(error), "error");
  } finally {
    setCargando(false, "Continuar con Google");
  }
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  limpiarMensaje();

  if (!form.checkValidity()) {
    form.reportValidity();
    mostrarMensaje("Revisa los campos obligatorios antes de crear la cuenta.", "error");
    return;
  }

  const datos = Object.fromEntries(new FormData(form).entries());
  const nombreCompleto = `${String(datos.nombre).trim()} ${String(datos.apellido).trim()}`.trim();

  setCargando(true, "Continuar con Google");

  try {
    const credencial = await createUserWithEmailAndPassword(
      auth,
      String(datos.email).trim(),
      String(datos.password)
    );

    await updateProfile(credencial.user, { displayName: nombreCompleto });

    guardarPerfilLocal(credencial.user.uid, {
      nombre: datos.nombre,
      apellido: datos.apellido,
      email: datos.email,
      genero: datos.genero,
      pais: datos.pais,
      mensaje: datos.mensaje || "",
      proveedor: "password",
    });

    form.reset();
    mostrarMensaje(`Cuenta creada para ${nombreCompleto}.`, "ok");
  } catch (error) {
    mostrarMensaje(traducirErrorFirebase(error), "error");
  } finally {
    setCargando(false, "Continuar con Google");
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
  texto.textContent = `Sesión activa: ${user.displayName || user.email} `;

  const btnSalir = document.createElement("button");
  btnSalir.type = "button";
  btnSalir.className = "btn btn--ghost";
  btnSalir.textContent = "Cerrar sesión";
  btnSalir.addEventListener("click", async () => {
    await signOut(auth);
    mostrarMensaje("Cerraste sesión.", "info");
  });

  sessionBox.append(texto, btnSalir);
});

