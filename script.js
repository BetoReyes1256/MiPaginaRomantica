function irAGaleria() {
    const galeria = document.getElementById("recuerdos");

    if (galeria) {
        galeria.scrollIntoView({
            behavior: "smooth"
        });
    } else {
        alert("No encuentro la galería. Revisa el ID.");
    }
}

function actualizarContador() {

    const fechaInicio = new Date(2026, 10, 14);
    const ahora = new Date();

    // Considerar únicamente días completos
    const inicio = new Date(
        fechaInicio.getFullYear(),
        fechaInicio.getMonth(),
        fechaInicio.getDate()
    );

    const hoy = new Date(
        ahora.getFullYear(),
        ahora.getMonth(),
        ahora.getDate()
    );

    const diferencia = hoy - inicio;
    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const contador = document.getElementById("dias-juntos");

    if (contador) {
        contador.textContent = dias >= 0 ? dias : "0";
    }
}

actualizarContador();
setInterval(actualizarContador, 60000);
