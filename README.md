# Clínica Salud — proyecto Full Stack II

## Descripción

Prototipo frontend para simular el portal de pacientes de una clínica. Permite registrar usuarios de prueba, iniciar sesión, consultar médicos por especialidad, revisar disponibilidad, reservar y cancelar citas. También incorpora módulos de perfil, contacto de emergencia, calificación de atención y contacto con la clínica.

## Tecnologías utilizadas

- **HTML5:** estructura de las páginas.
- **CSS3:** estilos y adaptación a pantallas pequeñas.
- **JavaScript nativo:** validaciones, eventos, manipulación del DOM y lógica de reserva.
- **localStorage:** almacenamiento local de usuarios de prueba, sesión, citas y datos de los módulos.
- **Font Awesome:** iconos cargados desde CDN en las páginas principales.

## Estructura del proyecto

```text
fullstack-2-main/
├── index.html
├── login.html
├── registro.html
├── citas.html
├── perfil.html
├── emergencia.html
├── calificacion.html
├── contacto.html
├── css/
│   ├── estilos.css
│   ├── perfil.css
│   ├── emergencia.css
│   ├── calificacion.css
│   └── contacto.css
├── js/
│   ├── app.js
│   ├── perfil.js
│   ├── emergencia.js
│   ├── calificacion.js
│   └── contacto.js
└── readme.md
```

## Módulos disponibles

1. **Inicio de sesión:** acceso con una cuenta de demostración o una cuenta registrada.
2. **Registro:** creación de usuarios de prueba.
3. **Reserva de citas:** selección de médico, fecha y horario disponible.
4. **Mis citas:** consulta y cancelación de las reservas del paciente conectado.
5. **Mi perfil:** registro de nombre, correo y teléfono.
6. **Contacto de emergencia:** registro de nombre, parentesco y teléfono.
7. **Calificación de atención:** evaluación de médicos de una a cinco estrellas y comentario.
8. **Contacto con la clínica:** envío de una consulta de demostración.

## Fechas de disponibilidad de demostración

Las agendas de ejemplo están configuradas entre el 14 y el 18 de diciembre de 2026. Algunas horas aparecen ocupadas mediante citas ficticias para poder probar la validación de disponibilidad. Estas fechas se encuentran en el objeto `disponibilidad` de `js/app.js`.

## Cómo ejecutar

1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto.
3. Abre `login.html` en un navegador.
4. Ingresa con la cuenta de demostración: **admin / admin**.
5. Desde la página principal puedes acceder a las reservas y a los cuatro módulos adicionales.

También puedes ejecutar el proyecto con la extensión Live Server de Visual Studio Code.

## Almacenamiento y alcance

Este proyecto es un prototipo frontend académico. Los datos se guardan en `localStorage` del navegador; no existe un backend ni una base de datos central. Por este motivo, los datos no se comparten entre navegadores o dispositivos y no debe utilizarse para almacenar información médica real.

Para reiniciar los datos de demostración desde la consola del navegador:

```js
localStorage.removeItem("clinicaSaludCitas");
localStorage.removeItem("clinicaSaludUsuario");
localStorage.removeItem("clinicaSaludUsuariosRegistrados");
localStorage.removeItem("clinicaSaludPerfil");
localStorage.removeItem("clinicaSaludEmergencia");
localStorage.removeItem("clinicaSaludCalificaciones");
localStorage.removeItem("clinicaSaludConsultas");
```

Al eliminar `clinicaSaludCitas`, las citas ficticias iniciales volverán a cargarse.
