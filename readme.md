# Clínica Salud — proyecto de práctica Fullstack

## Qué hace el proyecto

Prototipo frontend para simular el portal de una clínica. Permite iniciar sesión con cuentas de prueba, registrar usuarios en el navegador, listar médicos por especialidad, consultar la disponibilidad horaria, reservar citas y cancelar las propias citas.

## Tecnologías utilizadas

- HTML: estructura de las cuatro páginas.
- CSS: diseño visual y adaptación a pantallas pequeñas.
- JavaScript nativo: validaciones, eventos, renderizado y reglas de reserva.
- localStorage: persistencia de usuarios registrados, sesión y citas en el navegador.
- Font Awesome por CDN: iconos de la interfaz.

## Archivos

- `login.html`: formulario de inicio de sesión.
- `registro.html`: formulario para registrar un paciente de prueba.
- `index.html`: pantalla principal con especialidades, médicos y "Mis citas".
- `citas.html`: pantalla para seleccionar fecha, horario y motivo de la cita.
- `js/app.js`: datos de ejemplo, funciones de almacenamiento, validaciones y lógica de las cuatro pantallas.
- `css/estilos.css`: variables de color, distribución, tarjetas, botones, formularios y responsive.

## Cómo abrirlo

1. Descomprime el proyecto.
2. Abre la carpeta en Visual Studio Code.
3. Ejecuta `login.html` con Live Server o un servidor local sencillo.
4. Credenciales precargadas de demostración: usuario `admin`, contraseña `admin`.
5. También puedes crear una cuenta desde `registro.html`.

## Dónde modificar datos

En la parte superior de `js/app.js` están los arreglos `usuarios`, `medicos`, `disponibilidad` y `citasIniciales`. Los médicos se relacionan con la agenda mediante `id` / `medicoId`. Las especialidades no tienen un catálogo separado: se generan leyendo la propiedad `especialidad` de cada médico.

## Limitaciones importantes

Este proyecto es una demostración académica, no un sistema clínico real. No tiene backend, base de datos, roles administrativos ni autenticación segura. Las contraseñas se almacenan en texto plano en localStorage; los datos solo persisten en el navegador donde se ejecuta la aplicación. No se deben usar datos personales ni información real de pacientes.

## Limpieza de datos de prueba

Para borrar los datos locales desde la consola del navegador:

```js
localStorage.removeItem("clinicaSaludCitas");
localStorage.removeItem("clinicaSaludUsuario");
localStorage.removeItem("clinicaSaludUsuariosRegistrados");
```

Esto elimina citas guardadas, sesión y usuarios registrados de ese navegador. Las citas iniciales volverán a mostrarse al quitar `clinicaSaludCitas`.

## Guía de comprensión y defensa

En `docs/Guia_defensa_proyecto_Clinica_Salud.docx` se incluye una guía para estudiar la arquitectura, seguir el flujo de la aplicación y preparar preguntas de defensa sobre médicos, especialidades, citas, conteos, HTML, CSS, JavaScript y localStorage.

Los archivos fuente contienen comentarios añadidos para indicar qué hace cada bloque y dónde modificar los datos o la presentación. Los comentarios no agregan funciones nuevas ni cambian las reglas de negocio.
