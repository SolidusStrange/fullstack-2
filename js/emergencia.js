// MÓDULO DE JOSÉ: CONTACTO DE EMERGENCIA
// Guarda una persona de contacto en el navegador.
document.addEventListener("DOMContentLoaded", function () {
    const usuario = JSON.parse(localStorage.getItem("clinicaSaludUsuario"));
    if (usuario === null) {
        window.location = "login.html";
        return;
    }
    const formulario = document.getElementById("formulario-emergencia");
    const mensaje = document.getElementById("mensaje");
    const guardado = JSON.parse(localStorage.getItem("clinicaSaludEmergencia")) || {};
    document.getElementById("nombre-contacto").value = guardado.nombre || "";
    document.getElementById("parentesco").value = guardado.parentesco || "";
    document.getElementById("telefono-contacto").value = guardado.telefono || "";

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre-contacto").value.trim();
        const parentesco = document.getElementById("parentesco").value;
        const telefono = document.getElementById("telefono-contacto").value.trim();

        // Validación 1: todos los campos son obligatorios.
        if (nombre === "" || parentesco === "" || telefono === "") {
            mensaje.textContent = "Completa todos los campos.";
            mensaje.style.color = "#b42318";
            return;
        }
        // Validación 2: el teléfono debe tener entre 8 y 12 números.
        if (!/^\d{8,12}$/.test(telefono)) {
            mensaje.textContent = "El teléfono debe contener entre 8 y 12 números.";
            mensaje.style.color = "#b42318";
            return;
        }
        const contacto = { nombre: nombre, parentesco: parentesco, telefono: telefono };
        localStorage.setItem("clinicaSaludEmergencia", JSON.stringify(contacto));
        mensaje.textContent = "Contacto de emergencia guardado.";
        mensaje.style.color = "#16803c";
    });
});
