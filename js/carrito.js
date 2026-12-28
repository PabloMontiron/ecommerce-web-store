import { eliminarCarritoStorage, obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito, actualizarCantidad, calcularTotal } from "./funcionesCarrito.js";
import { actualizarContador, inicializarHeader } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    const totalCompra = document.getElementById("carrito-total");
    
    if (totalCompra) {
        totalCompra.textContent = calcularTotal(carrito).toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    //
    const carritoLista = document.getElementById("carrito-lista");
    const contadorItems = document.getElementById("contador-items-carrito");

    carritoLista.innerHTML = "";

    if (contadorItems) {
        const totalUnidades = carrito.reduce(((acum,prod) => acum + prod.cantidad),0);
        contadorItems.textContent = `${totalUnidades}`;
    }

    if (!carrito.length) {
        const contenedorMensaje = document.createElement("div");
        contenedorMensaje.classList.add("contenedor-mensaje");

        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio");
        mensaje.textContent = "No tenes ningun producto en el carrito";
        contenedorMensaje.append(mensaje);

        carritoLista.append(contenedorMensaje);
        return;
    }

    carrito.forEach((producto, i) => {
        const card = document.createElement("article");
        card.classList.add("section-carrito__item");
        //
        const img = document.createElement("img");
        img.classList.add("section-carrito__img");
        img.src = `../${producto.imagen}`;
        img.alt = producto.nombre;
        //
        const titulo = document.createElement("div");
        titulo.classList.add("section-carrito__detalle-item");
        //
        const nombre = document.createElement("p");
        nombre.classList.add("section-carrito__nombre");
        nombre.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.classList.add("section-carrito__precio-unitario");
        precio.textContent = producto.precio.toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        titulo.append(nombre,precio);

        // 1. armado de la pildora
        const pildora = document.createElement("div");
        pildora.classList.add("section-carrito__pildora");

        const btnPildoraQuita = document.createElement("button");
        btnPildoraQuita.classList.add("section-carrito__btn-cant");
        btnPildoraQuita.type = "button";
        btnPildoraQuita.textContent = "-";

        const cantAct = document.createElement("span");
        cantAct.classList.add("section-carrito__cant-actual");
        cantAct.textContent = producto.cantidad || 1; 

        const btnPildoraAgrega = document.createElement("button");
        btnPildoraAgrega.classList.add("section-carrito__btn-cant");
        btnPildoraAgrega.type = "button";
        btnPildoraAgrega.textContent = "+";
        //
        pildora.append(btnPildoraQuita,cantAct,btnPildoraAgrega);
        // 2. eventos de la pildora
        btnPildoraQuita.addEventListener("click", ()=> {
            actualizarCantidad(i,-1);
            renderizarCarrito();
        });
        btnPildoraAgrega.addEventListener("click", () => {
            actualizarCantidad(i,1);
            renderizarCarrito();
        })
        // 3. subtotal
        const subTotal = document.createElement("p");
        subTotal.classList.add("section-carrito__subtotal");
        const montoSubTotal = producto.precio * (producto.cantidad || 1);
        subTotal.textContent = `$ ${montoSubTotal.toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

        // 4. btn - eliminar item
        const btnEliminarItem = document.createElement("button");
        btnEliminarItem.classList.add("section-carrito__btn-eliminar");
        btnEliminarItem.type = "button";

        const iconoTrash = document.createElement("i");
        iconoTrash.classList.add("fa-regular","fa-trash-can");
        btnEliminarItem.append(iconoTrash);  

        btnEliminarItem.addEventListener("click", () => {
            eliminarProducto(i);
            renderizarCarrito();
        });

        card.append(img,titulo,pildora,subTotal,btnEliminarItem);
        carritoLista.append(card);
    });

    const btnVaciar = document.createElement("button");
    btnVaciar.classList.add("section-carrito__vaciar");
    btnVaciar.textContent = "Vaciar carrito";

    btnVaciar.addEventListener("click", () => {
        vaciarCarrito();
        renderizarCarrito();
    });
    carritoLista.append(btnVaciar);

}

/* renderizdo pagina */
document.addEventListener("DOMContentLoaded", () => {
    renderizarCarrito();
    // btn - finalizar compra
    const btnFinalizaCompra = document.getElementById("btn-finalizar-compra");
    
    if (btnFinalizaCompra) {
        btnFinalizaCompra.addEventListener("click", ()=> {
            const carrito = obtenerCarrito();
            if (!carrito.length) {
                alert("No tenes productos en el carrito");
                return;
            }

            eliminarCarritoStorage();
            alert("Compra finalizada con éxito");
            renderizarCarrito();
        });
    }
    inicializarHeader();
});

