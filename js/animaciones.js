
/* ==========================================
   ANIMACIONES GENERALES - ELVIA STUDIO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Seleccionar elementos que tendrán animación
    const elementos = document.querySelectorAll(".revelar");

    // Comprobar compatibilidad
    if (!("IntersectionObserver" in window)) {
        elementos.forEach(elemento => {
            elemento.classList.add("is-visible");
        });
        return;
    }

    // Activar el sistema de animaciones
    document.documentElement.classList.add("js-animaciones");

    // Crear observador
    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("is-visible");

                // Evitar repetir la animación
                observador.unobserve(entrada.target);
            }

        });

    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });

    // Observar cada elemento
    elementos.forEach(elemento => {
        observador.observe(elemento);
    });

});
