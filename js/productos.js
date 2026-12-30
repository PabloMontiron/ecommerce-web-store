import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador,inicializarHeader,actualizarAnioFooter } from "./ui.js";

const renderizarProductos = () => {
    const productos = document.getElementById("section-cards");

    fetch("../data/productos.json")
    .then((response) => response.json())
    .then((data) => {
        data.forEach((producto) => {
            
            const card = document.createElement("article");
            card.classList.add("card","glass");
            
            const img = document.createElement("img");
            img.src = `../${producto.imagen}`;
            img.alt = producto.alt;
            img.classList.add("card__img");

            const titulo = document.createElement("h3");
            titulo.textContent = producto.nombre;
            titulo.classList.add("card__nombre");

            const desc = document.createElement("p");
            desc.textContent = producto.descripcion;
            desc.classList.add("card__desc");

            const precioProd = document.createElement("p");
            precioProd.textContent = `$ ${producto.precio}`;
            precioProd.classList.add("card__precio");

            const btnCard = document.createElement("button");
            btnCard.classList.add("btn","btn--full-width");
            btnCard.type = "button";

            const icono = document.createElement("i");
            icono.classList.add("fas","fa-shopping-cart");

            btnCard.append(icono,"Agregar al carrito");

            btnCard.addEventListener("click", () => {
                agregarAlCarrito(producto);
            });

            card.append(img,titulo,desc,precioProd,btnCard);
            
            productos.append(card);

        })
    })
    .catch((error) => {
        console.error("Error alcargar los productos: ",error);
    });
};

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    renderizarProductos();
    inicializarHeader();
    actualizarAnioFooter();
});