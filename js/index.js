import { obtenerCarrito } from "./storage.js";
import { actualizarContador, inicializarHeader, actualizarAnioFooter } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    inicializarHeader();
    actualizarAnioFooter();
})