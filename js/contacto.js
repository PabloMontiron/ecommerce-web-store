import { obtenerCarrito } from "./storage.js";
import { actualizarContador, inicializarHeader} from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    // actualiza por el length del carrito
    actualizarContador(carrito);
    inicializarHeader();
});