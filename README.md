# poblacion-animal

Historia clínica digital para la clínica veterinaria. Hoy es un boceto navegable con datos inventados.

Aplicación web hecha con React, TypeScript y Vite.

## Requisitos

- Node.js 22.12 o superior
- npm

## Uso

```bash
npm install
npm run dev
```

La aplicación queda disponible en http://localhost:5173.

## Accesos a Supabase

Los accesos no se suben al repositorio. Cada persona copia `.env.example` como `.env.local` y completa la URL y la clave publicable del proyecto de Supabase. Git ignora ese archivo. Sin esos valores, la aplicación muestra un aviso y no deja entrar.

Para crear un usuario: agregarlo en Supabase, en Authentication > Users, y después poner su nombre y `activo` en `true` en la tabla `profesionales`.

## Comandos

| Comando           | Qué hace                                          |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo                  |
| `npm run build`   | Verifica los tipos y genera la versión en `dist/` |
| `npm run build:boceto` | Genera `dist-boceto/index.html`, el boceto en un solo archivo |
| `npm run preview` | Sirve localmente la versión generada              |
| `npm run lint`    | Revisa el código con Oxlint                       |

## Documentación

- [architecture.md](architecture.md): cómo está armado el proyecto y qué decisiones se tomaron
- [CHANGELOG.md](CHANGELOG.md): registro de cambios
- [CLAUDE.md](CLAUDE.md): comandos y convenciones para trabajar con Claude Code
