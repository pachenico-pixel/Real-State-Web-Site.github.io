// Menú hamburguesa
setTimeout(() => {
const menuBtn = document.getElementById("menuBtn");
const menuNav = document.getElementById("menuNav");


if(menuBtn) {
menuBtn.addEventListener("click", () => {
menuNav.classList.toggle("nav-open");
});
}
}, 300);


// FILTROS DE PROPIEDADES
function filtrar(tipo) {
const cards = document.querySelectorAll(".card");


cards.forEach(card => {
if (tipo === "todos" || card.dataset.tipo === tipo) {
card.style.display = "block";
} else {
card.style.display = "none";
}
});
}


// FORMULARIO DE CONTACTO
if (document.querySelector(".contact-form")) {
const form = document.querySelector(".contact-form");


form.addEventListener("submit", (e) => {
e.preventDefault();
alert("¡Gracias! Tu mensaje ha sido enviado correctamente.");
form.reset();
});
}

