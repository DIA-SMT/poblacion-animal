# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Aplicación web "Población animal", hecha con React, TypeScript y Vite. La interfaz y la documentación se escriben en español.

Antes de cambiar la estructura del proyecto, leer [architecture.md](architecture.md).

## Comandos

```bash
npm install            # instalar dependencias
npm run dev            # servidor de desarrollo en http://localhost:5173
npm run build          # verificar tipos y generar dist/
npm run build:boceto   # generar el boceto en un solo archivo, dist-boceto/index.html
npm run lint           # revisar todo el código con Oxlint
npx oxlint <archivo>   # revisar un solo archivo
npx tsc -b             # verificar tipos sin generar dist/
```

Todavía no hay tests configurados. Para validar un cambio, correr `npm run lint` y `npm run build`.

## Documentar los cambios

Todo cambio en el proyecto se documenta en el mismo commit que lo introduce:

- **Siempre**: agregar una entrada en [CHANGELOG.md](CHANGELOG.md) que diga qué cambió y, si no es evidente, por qué.
- **`architecture.md`**: si cambia la estructura, el flujo de datos, una dependencia principal o una integración externa, o si se toma una decisión técnica. Si el cambio resuelve algo de su sección "Sin definir", quitarlo de ahí.
- **`README.md`**: si cambia la forma de instalar, configurar o ejecutar el proyecto.
- **`CLAUDE.md`**: si cambian los comandos o las convenciones de trabajo.

Documentar solo lo que existe en el código, no lo planeado. Si un documento contradice al código, corregirlo.

## Particularidades de la configuración

- El repositorio es público: no subir datos reales de pacientes o responsables ni claves. Los de `src/datosDePrueba.ts` son inventados.
- Los cambios de la base van siempre como migración en `supabase/migrations/`, con la misma versión que registra Supabase.
- Los colores y sombras salen de los tokens de `src/index.css`, sin valores sueltos en los componentes.
- `npm run dev` no verifica tipos: un error de TypeScript aparece recién en `npm run build` o `npx tsc -b`.
- `verbatimModuleSyntax`: los tipos se importan con `import type`.
- `erasableSyntaxOnly`: no se pueden usar `enum`, `namespace` con código ni propiedades declaradas en el constructor. En lugar de un `enum`, usar uniones de literales u objetos `as const`.
- Los imports locales llevan extensión, por ejemplo `./App.tsx`.
- El linter es Oxlint (`.oxlintrc.json`), no ESLint.
