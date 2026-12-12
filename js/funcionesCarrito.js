import {
    guardarCarrito,
    obtenerCarrito,
    eliminarCarritoStorage,
} from "./storage.js";

import {
    actualizarContador,
    mostrarMensaje,
} from "./ui.js";

/**/
export const agregarAlCarrito = (producto) => {
    const carrito = obtenerCarrito();
    
    // devuelve true o undefined
    const prodExistente = carrito.find((item) => item.id === producto.id);

    if (prodExistente) {
        prodExistente.cantidad = (prodExistente.cantidad || 1) + 1;
    } else {
        carrito.push({...producto, cantidad: 1});
    }

    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarMensaje("Se agrego el producto al carrito");
};

export const actualizarCantidad = (i,cant) => {
    const carrito = obtenerCarrito();
    const nuevaCant = (carrito[i].cantidad || 1) + cant;

    if (nuevaCant <= 0) {
        carrito.splice(i,1);
    } else {
        carrito[i].cantidad = nuevaCant;
    }

    // guardo los cambios
    guardarCarrito(carrito);
    // actualizo
    actualizarContador(carrito);
};

export const calcularTotal = (carrito) => {
    return carrito.reduce(
        // callback , acum
        (acum,prod) => acum + (prod.precio * (prod.cantidad || 1)) 
        ,0
    );
};

/**/

export const eliminarProducto = (id) => {
    // lo trae del localStorage
    const carrito = obtenerCarrito()

    // sliple => elimina un índice de un array
    carrito.splice(id,1);

    // persisto los cambios enviando ese nuevo carrito al storage
    guardarCarrito(carrito);

    // actualizo la cantidad 
    actualizarContador(carrito);

    // informo al usuario con una ventana emergente
    mostrarMensaje("Se quito el producto del carrito");
};

export const vaciarCarrito = () => {
    // confirm retorna un boolean
    const confirmacion = confirm("Se eliminara el carrito de forma total. ¿Confirma la operación?");
    
    if (confirmacion) {
        eliminarCarritoStorage();
        actualizarContador([]);
        mostrarMensaje("Se elimino el carrito");
        return
    }
    mostrarMensaje("Operación canacelada");
};

