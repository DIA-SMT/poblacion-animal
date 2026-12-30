# Arquitectura

Describe cómo está armado el proyecto hoy. Se actualiza junto con cada cambio que lo afecte (ver [CLAUDE.md](CLAUDE.md)).

## Resumen

Aplicación de una sola página (SPA) que corre por completo en el navegador. Por ahora solo muestra una página inicial: no tiene backend, no guarda datos y no se conecta con otros servicios.

## Tecnologías

| Tecnología | Uso                                             |
| ---------- | ----------------------------------------------- |
| React 19   | Interfaz                                        |
| TypeScript | Lenguaje, con verificación de tipos en el build |
| Vite 8     | Servidor de desarrollo y generación de `dist/`  |
| Oxlint     | Revisión de código                              |

## Cómo arranca

1. El navegador carga `index.html`, que contiene `<div id="root">` e importa `src/main.tsx`.
2. `src/main.tsx` carga los estilos globales y monta `<App />` en `#root`, dentro de `StrictMode`.
3. `src/App.tsx` muestra la página.

## Estructura

| Ruta            | Contenido                                               |
| --------------- | ------------------------------------------------------- |
| `index.html`    | Página de entrada: idioma, título e ícono               |
| `public/`       | Archivos que se sirven tal cual, sin pasar por el build |
| `src/main.tsx`  | Punto de entrada de React                               |
| `src/App.tsx`   | Componente principal                                    |
| `src/index.css` | Estilos globales                                        |
| `src/App.css`   | Estilos de `App`                                        |

La configuración de TypeScript está dividida en dos: `tsconfig.app.json` cubre `src/`, que corre en el navegador, y `tsconfig.node.json` cubre `vite.config.ts`, que corre en Node. `tsconfig.json` solo referencia a ambas.

## Build

`npm run build` verifica los tipos con `tsc -b` y, si no hay errores, Vite genera en `dist/` archivos estáticos que puede servir cualquier servidor web. `dist/` no se versiona.

## Decisiones

| Fecha      | Decisión                              | Motivo                                                    |
| ---------- | ------------------------------------- | --------------------------------------------------------- |
| 2026-12-30 | React + Vite                          | Definido al iniciar el proyecto                           |
| 2026-12-30 | TypeScript                            | Detectar errores de tipos antes de publicar               |
| 2026-12-30 | Empezar sin router ni otras librerías | Agregarlas cuando una funcionalidad concreta las necesite |

## Sin definir

- Funcionalidades y usuarios de la aplicación
- Origen y almacenamiento de los datos
- Autenticación y permisos
- Tests
- Dónde y cómo se publica
