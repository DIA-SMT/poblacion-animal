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

## Publicar en la VPS

El sitio todavía no está publicado. `deploy/publicar.sh` arma la aplicación con los valores de `.env.local` y la sube a `/var/www/historia-clinica`. En Windows se corre con Git Bash:

```bash
VPS=usuario@servidor CLAVE_SSH=~/.ssh/archivo bash deploy/publicar.sh
```

Tiene que terminar con `PUBLICADO`. La versión previa queda en `/var/www/historia-clinica.anterior`.

La primera vez hay que instalar `deploy/nginx-historia-clinica.conf` como un sitio nuevo de Nginx, con su dominio, revisar con `nginx -t` antes de recargar y pedir el certificado con certbot. La VPS se comparte con otros proyectos: no tocar sus sitios ni sus carpetas. Los datos de acceso a la VPS no van en este repositorio.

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
