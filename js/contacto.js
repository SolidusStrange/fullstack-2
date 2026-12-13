// MÓDULO DE SIMÓN: CONTACTO CON LA CLÍNICA
// Guarda las consultas enviadas en el navegador.
document.addEventListener("DOMContentLoaded", function () {
    const usuario = JSON.parse(localStorage.getItem("clinicaSaludUsuario"));
    if (usuario === null) {
        window.location = "login.html";
        return;
    }
    const formulario = document.getElementById("formulario-contacto");
    const mensaje = document.getElementById("mensaje");
    document.getElementById("nombre").value = usuario.nombre || "";
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const motivo = document.getElementById("motivo").value;
        const consulta = document.getElementById("mensaje-consulta").value.trim();

        // Validación 1: todos los campos son obligatorios.
        if (nombre === "") {
            mensaje.textContent = "Ingresa tu nombre.";
            mensaje.style.color = "#b42318";
            return;
        }
        if (motivo === "") {
            mensaje.textContent = "Selecciona el motivo de la consulta.";
            mensaje.style.color = "#b42318";
            return;
        }
        // Validación 2: el mensaje debe tener al menos 10 caracteres.
        if (consulta.length < 10) {
            mensaje.textContent = "Escribe un mensaje de al menos 10 caracteres.";
            mensaje.style.color = "#b42318";
            return;
        }
        const consultas = JSON.parse(localStorage.getItem("clinicaSaludConsultas")) || [];
        consultas.push({ nombre: nombre, motivo: motivo, mensaje: consulta });
        localStorage.setItem("clinicaSaludConsultas", JSON.stringify(consultas));
        mensaje.textContent = "Consulta guardada correctamente.";
        mensaje.style.color = "#16803c";
        formulario.reset();
    });
});
