# Arquitectura

Describe cómo está armado el proyecto hoy. Se actualiza junto con cada cambio que lo afecte (ver [CLAUDE.md](CLAUDE.md)).

## Resumen

Aplicación de una sola página (SPA) que corre por completo en el navegador. Hoy es un **boceto navegable** de la historia clínica veterinaria, con datos inventados, para que la clínica valide los campos y las pantallas. El inicio de sesión usa Supabase, pero los pacientes y las atenciones todavía no se guardan en la base: lo que se carga queda en memoria y se pierde al cerrar o recargar la página.

## Tecnologías

| Tecnología | Uso                                             |
| ---------- | ----------------------------------------------- |
| React 19   | Interfaz                                        |
| TypeScript | Lenguaje, con verificación de tipos en el build |
| Vite 8     | Servidor de desarrollo y generación de `dist/`  |
| Oxlint     | Revisión de código                              |
| Tailwind CSS 4 | Estilos, con los tokens de `src/index.css`  |
| supabase-js | Inicio de sesión                               |
| lucide-react | Íconos                                        |
| Plus Jakarta Sans | Tipografía, incluida en el build         |
| vite-plugin-singlefile | Genera el boceto en un solo archivo |

## Cómo arranca

1. El navegador carga `index.html`, que contiene `<div id="root">` e importa `src/main.tsx`.
2. `src/main.tsx` carga los estilos globales y monta `<App />` en `#root`, dentro de `StrictMode`.
3. `src/App.tsx` pide iniciar sesión y después muestra la pantalla actual. En el boceto se elige un profesional inventado, sin clave.

## Estado y navegación

`src/App.tsx` guarda en memoria los pacientes, las atenciones, el profesional activo y la pantalla actual, y se los pasa a cada pantalla. No hay router: la dirección del navegador no cambia.

- **Atención**: consulta, cirugía o control de un paciente. Queda firmada por el profesional activo al guardar. La más reciente define el estado del paciente y los próximos pasos.
- **Corrección**: texto que se suma a una atención guardada. El original no se modifica.
- **Bloqueo**: a los 5 minutos sin uso se cierra la sesión y se vuelve a pedir la clave. La pantalla se oculta sin desmontarse, para no perder una carga sin terminar.

## Estructura

| Ruta            | Contenido                                               |
| --------------- | ------------------------------------------------------- |
| `index.html`    | Página de entrada: idioma, título e ícono               |
| `public/`       | Archivos que se sirven tal cual, sin pasar por el build |
| `src/main.tsx`  | Punto de entrada de React                               |
| `src/App.tsx`   | Estado de la aplicación y cambio de pantallas           |
| `src/pantallas/` | Una pantalla por archivo                               |
| `src/componentes/` | Piezas de interfaz y campos de formulario            |
| `src/sesion.ts` | Inicio y cierre de sesión con Supabase                  |
| `src/tipos.ts`  | Tipos de paciente, atención y corrección                |
| `src/datosDePrueba.ts` | Datos inventados del boceto                      |
| `deploy/` | Publicación del sitio en una VPS con Nginx                    |
| `supabase/migrations/` | Cambios de la base de datos, en orden            |
| `src/fechas.ts`, `src/formularios.ts` | Funciones auxiliares              |
| `src/index.css` | Tokens de diseño y estilos globales                     |

La configuración de TypeScript está dividida en dos: `tsconfig.app.json` cubre `src/`, que corre en el navegador, y `tsconfig.node.json` cubre `vite.config.ts`, que corre en Node. `tsconfig.json` solo referencia a ambas.

## Base de datos

El proyecto `poblacion-animal` de Supabase (PostgreSQL) tiene las tablas creadas, pero la aplicación solo usa `profesionales`, para el inicio de sesión. Los pacientes y las atenciones siguen siendo datos inventados en memoria. La estructura está en `supabase/migrations/`.

| Tabla | Contenido |
| --- | --- |
| `profesionales` | Un registro por usuario de Supabase, con su nombre y si está activo |
| `pacientes` | Ficha del animal y datos del responsable |
| `atenciones` | Consultas, cirugías y controles de cada paciente |
| `correcciones` | Textos que se suman a una atención guardada |

Permisos, aplicados por la base con seguridad por fila (RLS):

- Al crear un usuario se crea su profesional **inactivo**. No ve ni carga nada hasta que alguien pone `activo` en `true` desde el panel de Supabase.
- Un profesional activo ve todo y puede agregar pacientes, atenciones y correcciones. No puede modificar ni borrar.
- El autor y la fecha los completa la base. La aplicación no puede enviarlos.
- Sin iniciar sesión no se accede a ninguna tabla.

## Inicio de sesión

`src/sesion.ts` es el único archivo que habla con Supabase. Valida el correo y la clave, y después busca al profesional: si no está activo, cierra la sesión y avisa.

La sesión se guarda en `sessionStorage`, porque la computadora es compartida: se conserva al recargar y se pierde al cerrar la pestaña. Al bloquear, primero se tapa la pantalla y después se cierra la sesión, así funciona aunque no haya internet.

Los accesos se leen de `.env.local` (ver [README.md](README.md)).

## Build

`npm run build` verifica los tipos con `tsc -b` y, si no hay errores, Vite genera en `dist/` archivos estáticos que puede servir cualquier servidor web. `dist/` no se versiona.

`npm run build:boceto` genera `dist-boceto/index.html`, un único archivo que se abre con doble clic y sin conexión, para mandárselo a la clínica. Tampoco se versiona.

## Decisiones

| Fecha      | Decisión                              | Motivo                                                    |
| ---------- | ------------------------------------- | --------------------------------------------------------- |
| 2026-12-30 | React + Vite                          | Definido al iniciar el proyecto                           |
| 2026-12-30 | TypeScript                            | Detectar errores de tipos antes de publicar               |
| 2026-12-30 | Empezar sin router ni otras librerías | Agregarlas cuando una funcionalidad concreta las necesite |
| 2026-12-30 | Estética del portal CIMBA Ciudadano   | Que se vea coherente con los sistemas municipales. No define modo oscuro |
| 2026-12-30 | Las atenciones no se editan ni se borran | Conservar la historia: las correcciones se agregan con autor y fecha |
| 2026-12-30 | Supabase como base de datos | Evita desarrollar un servidor propio. Por ahora se usa solo para el inicio de sesión |

## Sin definir

- Campos definitivos de la ficha y de la atención, a validar con la clínica
- Guardado de pacientes y atenciones en Supabase, cuando la clínica valide los campos
- Recuperación de clave por parte del usuario
- Cómo corregir los datos de un paciente ya cargado, por ejemplo un teléfono
- Tests
- Dominio del sitio y si la base se queda en Supabase o pasa a la VPS
