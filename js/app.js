/*
 * CLÍNICA SALUD - DATOS DE PRUEBA Y LÓGICA PRINCIPAL
 * -------------------------------------------------
 * Este proyecto es un prototipo frontend hecho con JavaScript puro.
 * No utiliza servidor ni base de datos: los datos modificables se guardan
 * en localStorage del navegador. Esto es útil para practicar, pero NO es
 * un sistema seguro para pacientes reales.
 *
 * ESTRUCTURA DEL PROYECTO:
 * - index.html: pantalla principal (especialidades, médicos y mis citas).
 * - login.html: acceso.
 * - registro.html: alta de pacientes de prueba.
 * - citas.html: reserva de una cita.
 * - css/estilos.css: apariencia visual.
 * - js/app.js: datos, validaciones, eventos y operaciones.
 */

// guarda los usuarios que ya vienen con la página
// EDITAR AQUÍ: cuentas precargadas para demostración.
// Las cuentas creadas por el formulario de registro se guardan aparte
// en localStorage (ver CLAVE_USUARIOS_REGISTRADOS).
// No guardar contraseñas reales en código frontend: este acceso es solo didáctico.
const usuarios = [
    { usuario: "admin", contrasena: "admin", nombre: "Paciente de prueba" }
];

// EDITAR AQUÍ: catálogo de médicos.
// Cada médico es un OBJETO con tres propiedades:
//   id: identificador numérico único. No repetirlo.
//   nombre: texto que se muestra en la tarjeta y en la reserva.
//   especialidad: texto que determina en qué filtro aparece.
// Para agregar otro médico, copia un objeto, cambia los tres valores
// y agrega también su disponibilidad en el objeto de más abajo.
// IMPORTANTE: las citas guardan medicoId; no reutilices IDs ya usados.
// guarda los médicos y sus especialidades
// para agregar un médico nuevo: añadir un objeto con id, nombre y especialidad
const medicos = [
    { id: 1, nombre: "Dra. Ana Morales",   especialidad: "Medicina general" },
    { id: 2, nombre: "Dr. Pablo Rojas",    especialidad: "Medicina general" },
    { id: 3, nombre: "Dra. Camila Soto",   especialidad: "Pediatría" },
    { id: 4, nombre: "Dr. Diego Fuentes",  especialidad: "Cardiología" }
];

// EDITAR AQUÍ: agenda de cada médico.
// La clave exterior es el ID del médico (debe coincidir con medicos[].id).
// Dentro se agregan fechas en formato AAAA-MM-DD y un ARRAY de horas HH:MM.
// Ejemplo:
// 5: { "2026-11-30": ["09:00", "09:30", "10:00"] }
// Si agregas un médico al catálogo pero no agregas esta sección, no podrá
// acceder a la pantalla de reserva porque iniciarCitas valida disponibilidad.
// guarda las horas de atención de cada médico
// clave principal: id del médico → clave secundaria: fecha → arreglo de horas
// para agregar horas nuevas: añadir la fecha y las horas al médico correspondiente
const disponibilidad = {
    1: {
        "2026-10-24": ["09:00", "10:00", "11:00"],
        "2026-10-26": ["14:00", "15:00"]
    },
    2: {
        "2026-10-24": ["12:00", "15:00"],
        "2026-10-27": ["09:00", "10:00"]
    },
    3: {
        "2026-10-25": ["09:30", "10:30", "11:30"],
        "2026-10-28": ["14:30", "15:30"]
    },
    4: {
        "2026-10-26": ["08:30", "09:30"],
        "2026-10-29": ["16:00", "17:00"]
    }
};

// DATOS INICIALES: citas ficticias que se muestran si el navegador todavía
// no tiene la clave CLAVE_CITAS en localStorage. No se vuelven a mezclar
// automáticamente después de que exista información guardada.
// guarda citas de ejemplo para comenzar
const citasIniciales = [
    { medicoId: 1, fecha: "2026-10-24", hora: "09:00", paciente: "Otro paciente", motivo: "Control" },
    { medicoId: 3, fecha: "2026-10-25", hora: "10:30", paciente: "Otro paciente", motivo: "Control" },
    { medicoId: 4, fecha: "2026-10-26", hora: "08:30", paciente: "Otro paciente", motivo: "Control" }
];

// CLAVES DE localStorage: son los nombres con los que el navegador identifica
// cada conjunto de datos. Si cambias una clave, también debes considerar los
// datos ya guardados con el nombre antiguo.
// nombres usados para guardar datos en el navegador
const CLAVE_CITAS             = "clinicaSaludCitas";
const CLAVE_USUARIO           = "clinicaSaludUsuario";
const CLAVE_USUARIOS_REGISTRADOS = "clinicaSaludUsuariosRegistrados";

// ─── funciones compartidas ───────────────────────────────────────────────────

// FUNCIÓN DE VALIDACIÓN GENERAL.
// Recibe cualquier cantidad de argumentos (arguments) y revisa si alguno es "".
// Devuelve true cuando encuentra un campo vacío y false cuando todos tienen datos.
// En este proyecto, true significa "hay error, detener el proceso".
// revisa que los campos tengan información
function validarInputVacio() {
    for (let i = 0; i < arguments.length; i++) {
        if (arguments[i] === "") {
            alert("Ningún campo puede quedar vacío.");
            return true;
        }
    }
    return false;
}

// LECTURA (READ) DE CITAS.
// 1) localStorage.getItem devuelve un texto o null.
// 2) Si es null, usamos las citasIniciales de demostración.
// 3) Si existe un texto JSON, JSON.parse lo transforma en un ARRAY de objetos.
// obtiene las citas guardadas en el navegador
function obtenerCitas() {
    const citasLocalStorage = localStorage.getItem(CLAVE_CITAS);
    if (citasLocalStorage === null) {
        return citasIniciales;
    }
    return JSON.parse(citasLocalStorage);
}

// ESCRITURA (SAVE) DE CITAS.
// JSON.stringify convierte el array de objetos en texto para guardarlo.
// localStorage solo almacena strings; por eso se serializan los datos.
// guarda las citas en el navegador
function guardarCitas(citas) {
    localStorage.setItem(CLAVE_CITAS, JSON.stringify(citas));
}

// Recupera el objeto de sesión simulado. No es una sesión de servidor:
// solamente indica qué usuario está usando este navegador.
// obtiene los datos de quien inició sesión
function obtenerUsuarioActual() {
    const usuarioLocalStorage = localStorage.getItem(CLAVE_USUARIO);
    if (usuarioLocalStorage === null) {
        return null;
    }
    return JSON.parse(usuarioLocalStorage);
}

// Recupera las cuentas registradas mediante el formulario de registro.
// Devuelve [] si todavía no hay ninguna cuenta registrada.
// obtiene las cuentas creadas por los usuarios
function obtenerUsuariosRegistrados() {
    const usuariosLocalStorage = localStorage.getItem(CLAVE_USUARIOS_REGISTRADOS);
    if (usuariosLocalStorage === null) {
        return [];
    }
    return JSON.parse(usuariosLocalStorage);
}

// Une los dos orígenes de usuarios en un solo ARRAY para poder buscar
// credenciales con un único recorrido.
// junta las cuentas de prueba y las registradas
function obtenerTodosLosUsuarios() {
    const usuariosRegistrados = obtenerUsuariosRegistrados();
    const todosLosUsuarios    = [];

    for (let i = 0; i < usuarios.length; i++) {
        todosLosUsuarios.push(usuarios[i]);
    }
    for (let i = 0; i < usuariosRegistrados.length; i++) {
        todosLosUsuarios.push(usuariosRegistrados[i]);
    }
    return todosLosUsuarios;
}

// VALIDACIÓN DE CONTRASEÑA DEL FORMULARIO.
// Reglas actuales: mínimo 8 caracteres, al menos una mayúscula y una minúscula.
// Recorre cada carácter y activa dos indicadores booleanos.
// No comprueba números ni símbolos. Esta validación no cifra la contraseña.
// revisa que la contraseña cumpla las reglas
function validarContrasena(contrasena) {
    let tieneMayuscula = false;
    let tieneMinuscula = false;

    if (contrasena.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return true;
    }

    for (let i = 0; i < contrasena.length; i++) {
        if (contrasena[i] >= "A" && contrasena[i] <= "Z") { tieneMayuscula = true; }
        if (contrasena[i] >= "a" && contrasena[i] <= "z") { tieneMinuscula = true; }
    }

    if (tieneMayuscula === false || tieneMinuscula === false) {
        alert("La contraseña debe incluir una mayúscula y una minúscula.");
        return true;
    }
    return false;
}

// PROTECCIÓN VISUAL DE PÁGINAS.
// Comprueba si hay un usuario guardado en localStorage.
// Si no existe, redirige al login y devuelve false para detener la función actual.
// No es seguridad real: el código y localStorage pueden manipularse desde el navegador.
// envía al acceso si no hay una sesión iniciada
function protegerPagina() {
    if (obtenerUsuarioActual() === null) {
        window.location = "login.html";
        return false;
    }
    return true;
}

// BÚSQUEDA POR ID.
// Recorre medicos y devuelve el objeto cuyo id coincide exactamente.
// Devuelve null si no encuentra coincidencia.
// busca un médico usando su número
function obtenerMedicoPorId(idMedico) {
    for (let i = 0; i < medicos.length; i++) {
        if (medicos[i].id === idMedico) {
            return medicos[i];
        }
    }
    return null;
}

// CONTROL DE DOBLE RESERVA.
// Una hora está ocupada solo si coinciden los tres campos:
// médico + fecha + hora. Devuelve true si ya existe esa cita.
// revisa si una hora ya fue reservada
function estaOcupado(idMedico, fecha, hora) {
    const citas = obtenerCitas();
    for (let i = 0; i < citas.length; i++) {
        if (
            citas[i].medicoId === idMedico &&
            citas[i].fecha    === fecha    &&
            citas[i].hora     === hora
        ) {
            return true;
        }
    }
    return false;
}

// FILTRO DE DISPONIBILIDAD.
// Toma las horas configuradas para ese médico y fecha, y conserva solo
// las que estaOcupado() no encuentra en las citas guardadas.
// Devuelve un nuevo ARRAY; no modifica el catálogo disponibilidad.
// busca las horas que todavía se pueden reservar
function obtenerHorasLibres(idMedico, fecha) {
    const horasLibres   = [];
    const fechasDelMedico = disponibilidad[idMedico];

    if (fechasDelMedico === undefined || fechasDelMedico[fecha] === undefined) {
        return horasLibres;
    }

    const horasDelMedico = fechasDelMedico[fecha];
    for (let i = 0; i < horasDelMedico.length; i++) {
        if (estaOcupado(idMedico, fecha, horasDelMedico[i]) === false) {
            horasLibres.push(horasDelMedico[i]);
        }
    }
    return horasLibres;
}

// Convierte AAAA-MM-DD (formato de almacenamiento) a DD/MM/AAAA (visual).
// La función no modifica la fecha original.
// cambia la fecha para mostrarla de forma más clara
function formatoFecha(fecha) {
    const fechaSeparada = fecha.split("-");
    return fechaSeparada[2] + "/" + fechaSeparada[1] + "/" + fechaSeparada[0];
}

// CONTADOR DE CITAS POR MÉDICO.
// Recorre todas las citas guardadas y suma 1 cada vez que medicoId coincide.
// La cantidad se muestra como etiqueta en la tarjeta de cada médico.
// Para contar por paciente o especialidad habría que crear otra función de conteo.
// cuenta las citas que tiene un médico en total
function contarCitasDeMedico(idMedico) {
    const citas = obtenerCitas();
    let cantidad = 0;
    for (let i = 0; i < citas.length; i++) {
        if (citas[i].medicoId === idMedico) {
            cantidad++; // incrementa el contador cuando el ID del médico coincide.
        }
    }
    return cantidad;
}

// ─── página de inicio de sesión ──────────────────────────────────────────────

// INICIALIZA LA PANTALLA login.html.
// Esta función se ejecuta solo cuando body tiene data-page="login".
// Registra el evento submit del formulario y compara las credenciales
// ingresadas con los usuarios de prueba y los usuarios registrados.
function iniciarLogin() {
    if (obtenerUsuarioActual() !== null) {
        window.location = "index.html";
        return;
    }

    const formularioJS = document.getElementById("form-login");

    formularioJS.addEventListener("submit", function (event) {
        event.preventDefault();

        const usuarioIngresado   = document.getElementById("usuario").value.trim();
        const contrasenaIngresada = document.getElementById("contrasena").value.trim();
        const mensajeLogin       = document.getElementById("mensaje-login");

        if (validarInputVacio(usuarioIngresado, contrasenaIngresada)) { return; }

        let usuarioValido = null;
        const todosLosUsuarios = obtenerTodosLosUsuarios();

        for (let i = 0; i < todosLosUsuarios.length; i++) {
            if (
                todosLosUsuarios[i].usuario   === usuarioIngresado &&
                todosLosUsuarios[i].contrasena === contrasenaIngresada
            ) {
                usuarioValido = todosLosUsuarios[i];
            }
        }

        if (usuarioValido === null) {
            mensajeLogin.textContent = "Usuario o contraseña incorrectos.";
            return;
        }

        const usuario = { usuario: usuarioValido.usuario, nombre: usuarioValido.nombre };
        localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario)); // persiste el usuario simulado.
        window.location = "index.html";
    });
}

// ─── página de registro ──────────────────────────────────────────────────────

// INICIALIZA registro.html.
// Valida campos, formato de contraseña, confirmación y usuario duplicado.
// Al finalizar, agrega el nuevo objeto al array de usuarios registrados
// y persiste el array completo en localStorage.
function iniciarRegistro() {
    const formularioJS = document.getElementById("form-registro");

    formularioJS.addEventListener("submit", function (event) {
        event.preventDefault();

        const nombre             = document.getElementById("nombre-registro").value.trim();
        const usuarioIngresado   = document.getElementById("usuario-registro").value.trim();
        const contrasena         = document.getElementById("contrasena-registro").value.trim();
        const confirmarContrasena = document.getElementById("confirmar-contrasena").value.trim();
        const mensajeRegistro    = document.getElementById("mensaje-registro");

        if (validarInputVacio(nombre, usuarioIngresado, contrasena, confirmarContrasena)) { return; }
        if (validarContrasena(contrasena)) { return; }

        if (contrasena !== confirmarContrasena) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const todosLosUsuarios = obtenerTodosLosUsuarios();
        for (let i = 0; i < todosLosUsuarios.length; i++) {
            if (todosLosUsuarios[i].usuario === usuarioIngresado) {
                mensajeRegistro.textContent = "Ese usuario ya existe. Elige otro.";
                return;
            }
        }

        const usuario = { nombre: nombre, usuario: usuarioIngresado, contrasena: contrasena };
        const usuariosRegistrados = obtenerUsuariosRegistrados();
        usuariosRegistrados.push(usuario); // agrega la nueva cuenta al array en memoria.
        localStorage.setItem(CLAVE_USUARIOS_REGISTRADOS, JSON.stringify(usuariosRegistrados));

        mensajeRegistro.textContent = "Registro exitoso. Ahora puedes iniciar sesión.";
        formularioJS.reset();
    });
}

// ─── página principal ────────────────────────────────────────────────────────

// INICIALIZA index.html.
// 1) Exige una sesión local mediante protegerPagina().
// 2) Muestra el saludo y carga especialidades y citas del usuario.
// 3) Escucha el cambio del selector para mostrar médicos.
// 4) El botón de salida elimina la sesión local.
function iniciarInicio() {
    if (protegerPagina() === false) { return; }

    const usuario            = obtenerUsuarioActual();
    const selectorEspecialidad = document.getElementById("especialidad");
    const listaMedicos       = document.getElementById("lista-medicos");
    const mensajeMedicos     = document.getElementById("mensaje-medicos");
    const misCitas           = document.getElementById("mis-citas");

    document.getElementById("saludo-usuario").textContent = "Hola, " + usuario.nombre + ".";

    cargarEspecialidades(selectorEspecialidad);
    mostrarMisCitas(usuario.nombre, misCitas);

    selectorEspecialidad.addEventListener("change", function () {
        mostrarMedicos(selectorEspecialidad.value, listaMedicos, mensajeMedicos);
    });

    document.getElementById("cerrar-sesion").addEventListener("click", function () {
        localStorage.removeItem(CLAVE_USUARIO);
        window.location = "login.html";
    });
}

// CONSTRUYE EL SELECTOR DE ESPECIALIDADES.
// No existe un array separado de especialidades: se deducen de medicos[].especialidad.
// El doble for compara la especialidad actual con las anteriores para evitar opciones duplicadas.
// Para añadir una especialidad nueva, basta con asignar ese texto a un médico nuevo.
// agrega las especialidades sin repetirlas
function cargarEspecialidades(selectorEspecialidad) {
    for (let i = 0; i < medicos.length; i++) {
        let especialidadRepetida = false;
        for (let j = 0; j < i; j++) {
            if (medicos[i].especialidad === medicos[j].especialidad) {
                especialidadRepetida = true;
            }
        }
        if (especialidadRepetida === false) {
            const opcion     = document.createElement("option");
            opcion.value     = medicos[i].especialidad;
            opcion.textContent = medicos[i].especialidad;
            selectorEspecialidad.appendChild(opcion);
        }
    }
}

// RENDERIZA LAS TARJETAS DE MÉDICOS.
// Filtra el catálogo por la especialidad seleccionada y construye el HTML
// dinámicamente con createElement() y textContent (evita insertar texto como HTML).
// También llama a contarCitasDeMedico() y construye el enlace citas.html?medico=ID.
// muestra los médicos de la especialidad elegida, con conteo de citas
function mostrarMedicos(especialidad, listaMedicos, mensajeMedicos) {
    listaMedicos.innerHTML = "";

    if (especialidad === "") {
        mensajeMedicos.textContent = "Selecciona una especialidad para ver los médicos.";
        return;
    }

    let cantidadMedicos = 0;

    for (let i = 0; i < medicos.length; i++) {
        if (medicos[i].especialidad === especialidad) {
            cantidadMedicos++;

            const totalCitas = contarCitasDeMedico(medicos[i].id);

            const articulo   = document.createElement("article");
            const icono      = document.createElement("i");
            const titulo     = document.createElement("h3");
            const texto      = document.createElement("p");
            const badge      = document.createElement("span");
            const enlace     = document.createElement("a");

            icono.className  = "fa-solid fa-user-doctor icono-medico";
            icono.setAttribute("aria-hidden", "true");
            titulo.textContent = medicos[i].nombre;
            texto.textContent  = medicos[i].especialidad;

            badge.className    = "badge-citas";
            badge.textContent  = totalCitas + (totalCitas === 1 ? " cita tomada" : " citas tomadas");

            enlace.textContent = "Ver disponibilidad y reservar";
            enlace.href        = "citas.html?medico=" + medicos[i].id;

            articulo.appendChild(icono);
            articulo.appendChild(titulo);
            articulo.appendChild(texto);
            articulo.appendChild(badge);
            articulo.appendChild(enlace);
            listaMedicos.appendChild(articulo);
        }
    }

    mensajeMedicos.textContent = "Se encontraron " + cantidadMedicos + " médico(s).";
}

// RENDERIZA "MIS CITAS".
// Solo muestra las citas cuyo campo paciente coincide con el nombre de sesión.
// Por cada cita crea una fila y un botón Cancelar con el índice del array.
// Si no hay coincidencias, presenta un mensaje vacío.
// muestra las citas del usuario con opción de cancelar
function mostrarMisCitas(nombreUsuario, contenedor) {
    const citas    = obtenerCitas();
    const lista    = document.createElement("ul");
    let   tieneCitas = false;

    contenedor.innerHTML = "";

    for (let i = 0; i < citas.length; i++) {
        if (citas[i].paciente === nombreUsuario) {
            const medico   = obtenerMedicoPorId(citas[i].medicoId);
            const elemento = document.createElement("li");
            const info     = document.createElement("span");
            const botonCancelar = document.createElement("button");

            info.textContent = formatoFecha(citas[i].fecha) + " a las " +
                citas[i].hora + " con " + medico.nombre + ".";

            botonCancelar.textContent = "Cancelar";
            botonCancelar.className   = "boton-cancelar";
            botonCancelar.setAttribute("data-index", i);
            botonCancelar.type        = "button";

            botonCancelar.addEventListener("click", function () {
                const indice = Number(this.getAttribute("data-index"));
                cancelarCita(indice, nombreUsuario, contenedor);
            });

            elemento.appendChild(info);
            elemento.appendChild(botonCancelar);
            lista.appendChild(elemento);
            tieneCitas = true;
        }
    }

    if (tieneCitas) {
        contenedor.appendChild(lista);
    } else {
        contenedor.textContent = "Aún no tienes citas reservadas.";
    }
}

// CANCELACIÓN / ELIMINACIÓN DE UNA CITA.
// Recibe el índice de la cita dentro del array, comprueba que pertenece al
// usuario actual, solicita confirmación y usa splice() para quitar un elemento.
// Después guarda el array actualizado y vuelve a renderizar "Mis citas".
// elimina una cita del arreglo y vuelve a pintar la lista
function cancelarCita(indice, nombreUsuario, contenedor) {
    const citas = obtenerCitas();

        // SEGURIDAD DE LÓGICA: no permite borrar citas de otro paciente en esta interfaz.
    // Nota: esta comprobación también es solo frontend porque los datos no están en servidor.
    if (citas[indice].paciente !== nombreUsuario) {
        alert("No puedes cancelar una cita que no te pertenece.");
        return;
    }

    const confirmado = confirm(
        "¿Seguro que deseas cancelar la cita del " +
        formatoFecha(citas[indice].fecha) + " a las " + citas[indice].hora + "?"
    );

    if (confirmado === false) { return; }

    citas.splice(indice, 1); // elimina exactamente 1 elemento desde el índice indicado.
    guardarCitas(citas);
    mostrarMisCitas(nombreUsuario, contenedor);
}

// ─── página de reserva de cita ───────────────────────────────────────────────

// INICIALIZA citas.html.
// El ID del médico llega por la URL, por ejemplo citas.html?medico=3.
// A partir de ese ID recupera el médico, sus fechas, horarios y formulario.
function iniciarCitas() {
    if (protegerPagina() === false) { return; }

    const parametros       = new URLSearchParams(window.location.search);
    const idMedico         = Number(parametros.get("medico"));
    const medico           = obtenerMedicoPorId(idMedico);
    const datosMedico      = document.getElementById("datos-medico");
    const inputFecha       = document.getElementById("fecha-cita");
    const mensajeFecha     = document.getElementById("mensaje-fecha");
    const mensajeHorarios  = document.getElementById("mensaje-horarios");
    const contenedorHorarios = document.getElementById("horarios-disponibles");
    const botonConfirmar   = document.getElementById("confirmar-cita");
    const formularioJS     = document.getElementById("form-cita");
    let   horaSeleccionada = "";

    if (medico === null || disponibilidad[idMedico] === undefined) {
        datosMedico.textContent  = "No se encontró el médico solicitado.";
        mensajeHorarios.textContent = "Vuelve a la página principal y selecciona un médico válido.";
        return;
    }

    datosMedico.textContent = medico.nombre + " · " + medico.especialidad;

    // Object.keys() obtiene las fechas configuradas para ese médico.
    // min y max limitan visualmente el selector de fecha; la validación exacta
    // de días disponibles se realiza más abajo en el evento change.
    // calcula las fechas disponibles del médico para limitar el input
    const fechasDisponibles = Object.keys(disponibilidad[idMedico]).sort();
    inputFecha.min  = fechasDisponibles[0];
    inputFecha.max  = fechasDisponibles[fechasDisponibles.length - 1];

    // EVENTO CHANGE: se ejecuta cuando cambia la fecha.
    // Limpia la hora seleccionada anterior, desactiva Confirmar y consulta
    // si el médico trabaja ese día. Si sí, llama a mostrarHorarios().
    // cuando el usuario elige una fecha, muestra sus horarios disponibles
    inputFecha.addEventListener("change", function () {
        const fechaElegida = inputFecha.value;
        horaSeleccionada   = "";
        botonConfirmar.disabled = true;

        if (fechaElegida === "") {
            mensajeFecha.textContent = "";
            mensajeHorarios.textContent = "Elige una fecha para consultar los horarios.";
            contenedorHorarios.innerHTML = "";
            return;
        }

        // verifica que esa fecha tenga horas disponibles para este médico
        if (disponibilidad[idMedico][fechaElegida] === undefined) {
            mensajeFecha.textContent = "El médico no trabaja el " + formatoFecha(fechaElegida) + ". Elige otra fecha.";
            mensajeHorarios.textContent = "";
            contenedorHorarios.innerHTML = "";
            return;
        }

        mensajeFecha.textContent = "";
        mostrarHorarios(idMedico, fechaElegida, contenedorHorarios, mensajeHorarios, botonConfirmar, function (hora) {
            horaSeleccionada = hora;
        });
    });

    // EVENTO SUBMIT: se ejecuta al confirmar el formulario.
    // Valida fecha, hora y motivo; verifica de nuevo que la hora siga libre;
    // crea el objeto de cita, lo añade al array y lo persiste en localStorage.
    // guarda la cita cuando se envía el formulario
    formularioJS.addEventListener("submit", function (event) {
        event.preventDefault();

        const fechaSeleccionada = inputFecha.value;
        const motivo            = document.getElementById("motivo").value.trim();
        const mensajeCita       = document.getElementById("mensaje-cita");

        if (validarInputVacio(fechaSeleccionada, horaSeleccionada, motivo)) { return; }

        // revisa otra vez que la hora siga libre
        if (estaOcupado(idMedico, fechaSeleccionada, horaSeleccionada)) {
            mensajeCita.textContent = "Ese horario ya fue tomado. Selecciona otro.";
            botonConfirmar.disabled = true;
            mostrarHorarios(idMedico, fechaSeleccionada, contenedorHorarios, mensajeHorarios, botonConfirmar, function (hora) {
                horaSeleccionada = hora;
            });
            return;
        }

        const usuario = obtenerUsuarioActual();
        // MODELO DE DATOS DE UNA CITA.
        // medicoId enlaza la reserva con el catálogo medicos[].
        // fecha y hora identifican el bloque reservado.
        // paciente permite filtrar la sección "Mis citas".
        const cita = {
            medicoId: idMedico,
            fecha:    fechaSeleccionada,
            hora:     horaSeleccionada,
            motivo:   motivo,
            paciente: usuario.nombre
        };
        const citas = obtenerCitas();
        citas.push(cita); // agrega la reserva al final del array de citas.
        guardarCitas(citas);

        mensajeCita.textContent = "Cita confirmada para el " + formatoFecha(fechaSeleccionada) +
            " a las " + horaSeleccionada + " con " + medico.nombre + ".";

        formularioJS.reset();
        horaSeleccionada = "";
        botonConfirmar.disabled = true;
        contenedorHorarios.innerHTML = "";
        mensajeHorarios.textContent  = "Elige una fecha para consultar los horarios.";
    });
}

// RENDERIZA BOTONES DE HORARIOS LIBRES.
// Crea un botón por cada hora libre. Al pulsarlo, desmarca los demás,
// guarda la hora elegida mediante la función callback y habilita Confirmar.
// La hora elegida se mantiene en iniciarCitas() como variable local.
// muestra y permite elegir una hora disponible
function mostrarHorarios(idMedico, fecha, contenedorHorarios, mensajeHorarios, botonConfirmar, guardarHoraSeleccionada) {
    contenedorHorarios.innerHTML = "";
    botonConfirmar.disabled      = true;

    if (fecha === "") {
        mensajeHorarios.textContent = "Elige una fecha para consultar los horarios.";
        return;
    }

    const horasLibres = obtenerHorasLibres(idMedico, fecha);

    if (horasLibres.length === 0) {
        mensajeHorarios.textContent = "El médico no tiene horarios disponibles en esta fecha.";
        return;
    }

    mensajeHorarios.textContent = "Selecciona un horario disponible:";

    for (let i = 0; i < horasLibres.length; i++) {
        const botonHora = document.createElement("button");
        botonHora.type  = "button";
        botonHora.className = "boton-hora";
        botonHora.textContent = horasLibres[i];
        botonHora.setAttribute("data-hora", horasLibres[i]);

        botonHora.addEventListener("click", function (event) {
            const botones = contenedorHorarios.getElementsByTagName("button");
            for (let j = 0; j < botones.length; j++) {
                botones[j].setAttribute("aria-pressed", "false");
            }
            event.target.setAttribute("aria-pressed", "true");
            guardarHoraSeleccionada(event.target.getAttribute("data-hora"));
            botonConfirmar.disabled = false;
        });

        contenedorHorarios.appendChild(botonHora);
        contenedorHorarios.appendChild(document.createTextNode(" "));
    }
}

// ARRANQUE GENERAL DE LA APLICACIÓN.
// DOMContentLoaded espera a que el navegador termine de interpretar el HTML.
// Cada documento define data-page en <body>; ese valor decide qué inicializador
// ejecutar. Así app.js puede compartirse entre las cuatro páginas.
// ─── arranque ────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", function () {
    const pagina = document.body.getAttribute("data-page");

    if (pagina === "login")    { iniciarLogin();    }
    if (pagina === "registro") { iniciarRegistro(); }
    if (pagina === "inicio")   { iniciarInicio();   }
    if (pagina === "citas")    { iniciarCitas();    }
});
