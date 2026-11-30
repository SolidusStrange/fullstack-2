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

Para borrar los datos locales desde la consola del navegador:

```js
localStorage.removeItem("clinicaSaludCitas");
localStorage.removeItem("clinicaSaludUsuario");
localStorage.removeItem("clinicaSaludUsuariosRegistrados");
```

Esto elimina citas guardadas, sesión y usuarios registrados de ese navegador. Las citas iniciales volverán a mostrarse al quitar `clinicaSaludCitas`.
