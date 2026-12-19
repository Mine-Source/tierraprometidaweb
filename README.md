# TierraPrometida Network — sitio web

Sitio oficial de TierraPrometida Network. Publicado mediante GitHub Pages.

## Configuración rápida

**Para cambiar IP, nombre, enlaces, correo o personal, edita únicamente `js/site-config.js`.** No necesitas buscar esos valores por todos los archivos HTML ni modificar `js/script.js`.

### 1. Servidor de Minecraft

En `server`:

- `name`: nombre que aparece en la web.
- `ip`: dirección que se copia al pulsar los botones y aparece en todas las páginas.
- `logo`: ruta de la imagen del logo, por ejemplo `images/logo.png`.
- `statusApiBase`: endpoint usado para consultar el estado y jugadores en línea. Mantén la barra final.

### 2. Enlaces de la network

En `links`, cambia las URLs completas:

| Clave | Uso |
| --- | --- |
| `wiki` | Wiki |
| `store` | Tienda |
| `punishments` | Página de sanciones |
| `discord` | Invitación de Discord |
| `tiktok` | TikTok |
| `youtube` | YouTube |

Los botones y enlaces que tengan la clave correspondiente se actualizan automáticamente desde esta configuración.

### 3. Correo de contacto

En `contact.email` escribe el correo donde quieres recibir los formularios.

### 4. Equipo / Staff

En `staff`, cada grupo tiene una lista de integrantes. Para añadir a alguien, copia un elemento y cambia:

- `inGameName`: nombre de Minecraft.
- `rank`: rango que se muestra.
- `skinUrlOrPathToFile`: URL de skin o cadena vacía para usar la skin automática.
- `rankColor`: color hexadecimal del rango, por ejemplo `#b94c4c`.

Puedes crear nuevos grupos con el mismo formato.

### 5. Publicar los cambios

1. Abre `js/site-config.js` en GitHub.
2. Pulsa el lápiz para editar.
3. Cambia los valores entre comillas, sin borrar las comas ni las llaves.
4. Guarda con **Commit changes** en la rama `main`.
5. GitHub Actions publicará la web automáticamente.

> Consejo: cambia solo el texto entre comillas. Para las URLs utiliza siempre `https://` y no pongas `https://` delante de la IP de Minecraft.

## Estructura principal

- `index.html`: página principal.
- `contacto.html`: formulario de contacto.
- `reglas.html`: reglas del servidor y Discord.
- `staff.html`: equipo administrativo.
- `js/site-config.js`: configuración editable.
- `js/script.js`: comportamiento del sitio; normalmente no es necesario editarlo.
- `css/modern.css`: tema visual, botones y diseño adaptable.
