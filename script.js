// ---- CONTADOR ----
const fechaEvento = new Date("2026-02-28T00:00:00").getTime();

function actualizarContador() {
  const ahora = new Date().getTime();
  const distancia = fechaEvento - ahora;

  const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

  document.getElementById("dias").textContent = dias;
  document.getElementById("horas").textContent = horas;
  document.getElementById("minutos").textContent = minutos;
  document.getElementById("segundos").textContent = segundos;
}

setInterval(actualizarContador, 1000);

// ---- SLIDER ----
let indice = 0;
const imagenes = document.querySelectorAll(".slides img");

function cambiarSlide() {
  imagenes[indice].classList.remove("active");
  indice = (indice + 1) % imagenes.length;
  imagenes[indice].classList.add("active");
}

setInterval(cambiarSlide, 3000);

// ---- FORMULARIO GOOGLE SHEETS ----
// Sustituye con tu URL de Google Apps Script (ver paso más abajo)
const scriptURL = "https://script.google.com/macros/s/AKfycbwzSgPNSMpJItwTN9ANCr6UlgmQ9wTRxG0zg7aow8HPfk74BKze8n-_xFyu7u4VhAeYrQ/exec";

const form = document.getElementById("formAsistencia");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  fetch(scriptURL, { method: "POST", body: data })
    .then(() => {
      document.getElementById("mensaje").textContent = "¡Gracias por confirmar! 💕";
      form.reset();
    })
    .catch((error) => {
      document.getElementById("mensaje").textContent = "Error al enviar. Intenta más tarde.";
    });
});