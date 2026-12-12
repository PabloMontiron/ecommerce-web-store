export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");
    if (contador) {
        // agregar condicon con cero
        const cantUnidades = carrito.reduce(((acum,item) => acum + item.cantidad || 1) ,0);
        contador.textContent = cantUnidades;
    }
};

export const mostrarMensaje = (texto) => {
    alert(texto);
};