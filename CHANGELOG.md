# Registro de cambios

Todos los cambios del proyecto, del más reciente al más antiguo.

## 2026-12-30

- Se agregaron `deploy/publicar.sh` y la configuración de Nginx para publicar el sitio en una VPS. Todavía no se publicó.
- Se agregó el inicio de sesión con correo y clave de Supabase. La sesión se cierra a los 5 minutos sin uso, al cambiar de usuario o al cerrar la pestaña. El boceto (`npm run build:boceto`) sigue sin pedir clave.
- Se crearon en Supabase las tablas de profesionales, pacientes, atenciones y correcciones, con sus permisos. La aplicación todavía no guarda pacientes ni atenciones ahí.
- Se agregó `.env.example` y Git ahora ignora los archivos `.env`, para configurar los accesos a Supabase sin subirlos al repositorio.
- Se agregó el boceto navegable de la historia clínica, con datos inventados, para validar campos y pantallas con la clínica: pacientes, ficha, atenciones, correcciones y cambio de usuario.
- Se agregó `npm run build:boceto`, que genera el boceto en un solo archivo HTML para compartirlo sin publicarlo.
- Se incorporaron Tailwind CSS, lucide-react y la tipografía Plus Jakarta Sans para aplicar la estética municipal. Se quitó `src/App.css`, que ya no se usa.
- Se reemplazaron el título y el ícono de Vite.
- Se agregaron `CLAUDE.md`, `architecture.md` y este registro, junto con la regla de documentar cada cambio en el mismo commit.
- Se creó el proyecto con React, TypeScript y Vite, con una página inicial mínima.
