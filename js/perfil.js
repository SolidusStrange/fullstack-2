// MÓDULO DE ANDRÉS: PERFIL DEL PACIENTE
// Guarda los datos personales en el navegador.
document.addEventListener("DOMContentLoaded", function () {
    const usuario = JSON.parse(localStorage.getItem("clinicaSaludUsuario"));
    if (usuario === null) {
        window.location = "login.html";
        return;
    }
    const formulario = document.getElementById("formulario-perfil");
    const mensaje = document.getElementById("mensaje");
    const clave = "clinicaSaludPerfil";
    const perfilGuardado = JSON.parse(localStorage.getItem(clave)) || {};

    document.getElementById("nombre").value = perfilGuardado.nombre || usuario.nombre || "";
    document.getElementById("correo").value = perfilGuardado.correo || "";
    document.getElementById("telefono").value = perfilGuardado.telefono || "";

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const telefono = document.getElementById("telefono").value.trim();

        // Validación 1: ningún campo puede quedar vacío.
        if (nombre === "" || correo === "" || telefono === "") {
            mensaje.textContent = "Completa todos los campos.";
            mensaje.style.color = "#b42318";
            return;
        }
        // Validación 2: comprobar que el correo tenga un formato básico válido.
        if (!correo.includes("@") || !correo.includes(".")) {
            mensaje.textContent = "Ingresa un correo electrónico válido.";
            mensaje.style.color = "#b42318";
            return;
        }

        const perfil = { nombre: nombre, correo: correo, telefono: telefono };
        localStorage.setItem(clave, JSON.stringify(perfil));
        mensaje.textContent = "Perfil guardado correctamente.";
        mensaje.style.color = "#16803c";
    });
});
