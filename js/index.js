import { obtenerCarrito } from "./storage.js";
import { actualizarContador, toggleMenu, paginaActiva } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    toggleMenu();
    paginaActiva();
})