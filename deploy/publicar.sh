#!/usr/bin/env bash
# Arma la aplicación y la publica en la VPS. En Windows, correrlo con Git Bash.
#   VPS=usuario@servidor CLAVE_SSH=~/.ssh/archivo bash deploy/publicar.sh
set -euo pipefail
cd "$(dirname "$0")/.."
: "${VPS:?Falta VPS, por ejemplo usuario@servidor}"
: "${CLAVE_SSH:?Falta CLAVE_SSH, la ruta de la clave SSH}"

npm run build
if ! grep -rqE 'https://[a-z0-9.-]+\.supabase\.co' dist/assets; then
  echo "NO SE PUBLICÓ: faltan los accesos a Supabase en .env.local" >&2
  exit 1
fi

# Va un paso por línea: set -e no corta si lo que falla está antes de un &&.
# La versión anterior queda en historia-clinica.anterior.
tar -czf - -C dist . | ssh -i "$CLAVE_SSH" "$VPS" 'set -e
  cd /var/www
  sudo rm -rf historia-clinica.nuevo
  sudo mkdir historia-clinica.nuevo
  sudo tar -xzf - -C historia-clinica.nuevo --no-same-owner
  sudo chmod -R a+rX historia-clinica.nuevo
  test -f historia-clinica.nuevo/index.html
  if test -d historia-clinica; then
    sudo rm -rf historia-clinica.anterior
    sudo mv historia-clinica historia-clinica.anterior
  fi
  sudo mv historia-clinica.nuevo historia-clinica
  echo PUBLICADO'
