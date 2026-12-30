# E-Cars Bolivia: sitio, panel y base SQLite

El sitio y el panel leen el mismo archivo, `datos/autos.db`. Lo que guardas en el panel aparece en el sitio al recargar la página.

## Probarlo en tu computadora

1. Instala Node.js 22.13 o superior desde https://nodejs.org (la versión LTS sirve).
2. Abre una terminal en esta carpeta.
3. Enciende el servidor: `npm start`
4. La primera vez, la terminal muestra el usuario por defecto, `admin`, y su contraseña. Cópiala: aparece una sola vez.
5. Abre http://localhost:3000/panel/ y entra. El panel te pide cambiar la contraseña.

El sitio está en http://localhost:3000. Al pie de cada página, **Administrar** también lleva al panel.

No hay que instalar nada más: el proyecto no usa paquetes externos. La contraseña se cambia en el panel, con el botón **Contraseña**. Si la olvidas o quieres crear otra cuenta, ejecuta `npm run usuario`.

La contraseña inicial es distinta en cada instalación y no está en el código, para que nadie que vea este repositorio pueda entrar a tu panel.

## Subirlo a un hosting

Necesitas un hosting que ejecute Node.js **y tenga disco persistente**: un VPS, o un servicio con volúmenes. En un hosting solo de PHP o de páginas estáticas no funciona. En uno sin disco persistente, los cambios se borran cada vez que se reinicia.

Configura estas variables de entorno:

| Variable | Para qué |
|---|---|
| `DATOS` | Carpeta del disco persistente, por ejemplo `/datos`. Si falta, se usa `datos/` dentro del proyecto. |
| `PROXY` | Pon `1` cuando el hosting te da HTTPS delante del servidor, que es lo normal. Protege la sesión y registra bien las direcciones. No la pongas si nadie está delante. |
| `URL_SITIO` | Dirección final, por ejemplo `https://www.midominio.com`. Hace que el enlace se vea bien al compartirlo en WhatsApp o Facebook. |
| `ADMIN_USUARIO` y `ADMIN_CLAVE` | Opcionales. Crean la primera cuenta con los datos que elijas. Si faltan, se crea `admin` y su contraseña sale en los registros (logs) del hosting. |
| `PORT` | Puerto. Casi siempre lo pone el hosting. |

Comando de inicio: `npm start`. También hay un `Dockerfile`; monta el volumen en `/datos`.

**Usa siempre HTTPS.** Sin él, la contraseña del panel viaja sin cifrar. Ejecuta una sola copia del servidor a la vez.

## Dónde está cada cosa

| Ruta | Contenido |
|---|---|
| `datos/autos.db` | Catálogo: tablas `autos`, `especificaciones`, `destacados` y `tipos` |
| `datos/usuarios.db` | Cuentas del panel, con contraseñas cifradas (scrypt), y sesiones |
| `datos/fotos/` | Fotos subidas desde el panel |
| `inicial/autos.db` | Catálogo de partida. Solo se copia la primera vez |
| `sitio/` y `panel/` | Páginas |
| `servidor.js` y `base.js` | Servidor y acceso a la base |

## Respaldos

Copia la carpeta `datos/` completa con el servidor apagado. Para un respaldo rápido solo del catálogo, en el panel: Archivo .db → Descargar.

Para restaurar un catálogo: apaga el servidor, borra `autos.db-wal` y `autos.db-shm` si existen, reemplaza `datos/autos.db` y vuelve a encender.

Al actualizar el código, no borres ni reemplaces `datos/`.
