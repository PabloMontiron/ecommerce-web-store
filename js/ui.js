export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");
    if (contador) {
        // agregar condicon con cero
        const cantUnidades = carrito.reduce((acum,item) => acum + (item.cantidad || 1) ,0);
        contador.textContent = cantUnidades;
    }
};

export const mostrarMensaje = (texto) => {
    alert(texto);
};

export const toggleMenu = () => {
    const btnMenu = document.getElementById("btn-menu");
    const navMenu = document.getElementById("nav-menu");
    
    // liena nueva
    const header = document.getElementById("header");

    if (!btnMenu || !navMenu) return;

    const icono = btnMenu.querySelector("i");

    const cerrarMenu = () => {
        navMenu.classList.remove("nav--open");
        btnMenu.setAttribute("aria-expanded", "false");
        btnMenu.setAttribute("aria-label", "Abrir menu");
        icono.classList.replace("fa-xmark", "fa-bars");
    }

    btnMenu.addEventListener("click", () => {
        navMenu.classList.add("nav--animable");
        const estaAbierto = navMenu.classList.toggle("nav--open");

        btnMenu.setAttribute("aria-expanded", String(estaAbierto));
        btnMenu.setAttribute("aria-label", estaAbierto ? "Cerrar menú" : "Abrir menú");
        
        if (estaAbierto) {
            icono.classList.replace("fa-bars", "fa-xmark");
        } else {
            icono.classList.replace("fa-xmark", "fa-bars");
        }
    });

    // cierra al tocar cualquier enlace del menú
    navMenu.querySelectorAll(".nav__link").forEach((link) => {
        link.addEventListener("click",cerrarMenu);
    });

    // cierra al tocar afuera del hader
    document.addEventListener("click", (e) => {
        if (navMenu.classList.contains("nav--open") && !e.target.closest(".header")) { // ver mejor .closest en este contexto
            cerrarMenu();
        };
    })




    // bloque nuevo -- cierra si toca en la propia barra del header  -- funciona mal de momento
    document.addEventListener("click", (e) => {
        if (header.classList.contains("nav--open") && !e.target.closest(".header")) {
            cerrarMenu();
        };
    })
    





    // si vuelve a tablet/desktop,  resetea el estado y quita la transicion para evitar detellos
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            cerrarMenu();
            navMenu.classList.remove("nav--animable");
        }
    });

};

export const paginaActiva = () => {

    const rutaActual = window.location.pathname;
    const navMenu = document.getElementById("nav-menu");

    if (!navMenu) return;

    const enlaces = navMenu.querySelectorAll(".nav__link");

    enlaces.forEach((link) => {
        if (link.pathname === rutaActual || (rutaActual.endsWith("/") && link.
        pathname.endsWith("index.html"))) {
            link.classList.add("nav__link--active");
            link.setAttribute("aria-current", "page");
        }
    })

}

export const activarScrollHeader = () => {
    const header = document.getElementById("header");

    if (!header) return;
    const actualizarHeader = () => {
        header.classList.toggle("header--scrolled", window.scrollY > 10);
    }

    actualizarHeader();
    window.addEventListener("scroll", actualizarHeader, {passive: true});
}


export const actualizarAnioFooter = () => {
    const fecha = document.getElementById("anio-act");

    if (!fecha) return;

    const fechaAct = new Date();

    fecha.textContent = fechaAct.getFullYear(); 
    
}

export const inicializarHeader = () => {
    toggleMenu();
    paginaActiva();
    activarScrollHeader();
}