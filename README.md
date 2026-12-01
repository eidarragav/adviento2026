# Un diciembre para ti ❤️

Calendario de Adviento romántico y 100 % estático (HTML, CSS y JavaScript). Funciona abriendo `index.html` y en GitHub Pages.

## Archivos
- `index.html`: el calendario (lo que ve ella).
- `admin.html`: panel para editar los 24 regalos.
- `js/regalos.js`: los regalos (fuente definitiva).
- `assets/images`, `assets/audio`, `assets/video`: tus fotos, audios y videos.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub (por ejemplo `calendario-adviento`).
2. Sube todos los archivos manteniendo las carpetas (Add file → Upload files).
3. Ve a Settings → Pages.
4. En "Branch" elige `main` y la carpeta `/ (root)`, y pulsa Save.
5. Tras uno o dos minutos tu página estará en `https://TU-USUARIO.github.io/calendario-adviento/`.

## Cambiar los regalos
1. Abre `admin.html` (usuario y contraseña al inicio de `js/admin.js`; por defecto `admin` / `Santa2026!`).
2. Elige un día y edita título, tipo, contenido, mensaje adicional y fecha.
3. Pulsa **Descargar regalos.js actualizado**.
4. En GitHub, entra a la carpeta `js`, sube ese archivo reemplazando `regalos.js` y haz Commit.
5. GitHub Pages publica los cambios solos (puede tardar un minuto).

Los cambios se guardan como borrador en tu navegador mientras trabajas, pero el archivo descargado es lo que cuenta. Si tu novia ya abrió el calendario, los cambios se ven al recargar.

## Tipos de regalo y qué poner en "Contenido"
- **Carta**: el texto.
- **Fotografía**: ruta relativa, ej. `assets/images/dia06.jpg`.
- **Audio**: ej. `assets/audio/dia07.mp3`.
- **Video**: ej. `assets/video/dia08.mp4`.
- **Enlace**: URL completa (`https://...`).
- **Cupón**: primera línea = encabezado; el resto, la descripción.

Sube primero los archivos a `assets/` y luego escribe su ruta. Todas las rutas son relativas, así que funcionan en cualquier repositorio.

## Notas
- Las fechas se comparan con el reloj del dispositivo. Cada regalo tiene su fecha de desbloqueo (por defecto `2026-12-DD`).
- Los días abiertos se recuerdan en el dispositivo de ella (localStorage).
- La contraseña del panel es visible en el código; no es seguridad real.
- Mantén videos pequeños (GitHub limita archivos a 100 MB, y conviene que pesen mucho menos).
