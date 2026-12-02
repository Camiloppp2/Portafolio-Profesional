// Buscamos el botón y el párrafo donde mostraremos el mensaje.
const boton = document.getElementById("boton-mensaje");
const mensaje = document.getElementById("mensaje");

// Cuando la persona haga clic, se ejecutará esta función.
boton.addEventListener("click", function() {
  mensaje.textContent = "¡Gracias por visitar mi portafolio!";
});

// Seleccionamos el botón y el menú
const botonMenu = document.getElementById("boton-menu");
const menu = document.getElementById("menu");

// Cuando hacemos clic, mostramos u ocultamos el menú
botonMenu.addEventListener("click", function() {
    menu.classList.toggle("mostrar");
});
