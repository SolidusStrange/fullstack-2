// MÓDULO DE IGNACIO: CALIFICACIÓN DE MÉDICOS
// Guarda las evaluaciones en el navegador.
document.addEventListener("DOMContentLoaded", function () {
    const usuario = JSON.parse(localStorage.getItem("clinicaSaludUsuario"));
    if (usuario === null) {
        window.location = "login.html";
        return;
    }
    const formulario = document.getElementById("formulario-calificacion");
    const mensaje = document.getElementById("mensaje");
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const medico = document.getElementById("medico").value;
        const nota = document.getElementById("nota").value;
        const comentario = document.getElementById("comentario").value.trim();

        // Validación 1: se debe elegir médico y calificación.
        if (medico === "" || nota === "") {
            mensaje.textContent = "Selecciona un médico y una calificación.";
            mensaje.style.color = "#b42318";
            return;
        }
        // Validación 2: comentario de al menos 10 caracteres.
        if (comentario.length < 10) {
            mensaje.textContent = "El comentario debe tener al menos 10 caracteres.";
            mensaje.style.color = "#b42318";
            return;
        }
        const calificaciones = JSON.parse(localStorage.getItem("clinicaSaludCalificaciones")) || [];
        calificaciones.push({ medico: medico, nota: Number(nota), comentario: comentario });
        localStorage.setItem("clinicaSaludCalificaciones", JSON.stringify(calificaciones));
        mensaje.textContent = "¡Gracias! Tu calificación fue guardada.";
        mensaje.style.color = "#16803c";
        formulario.reset();
    });
});
