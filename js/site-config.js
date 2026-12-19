/*
 * CONFIGURACIÓN GENERAL — TIERRAPROMETIDA NETWORK
 * Edita solamente los valores de este archivo.
 *
 * IP: escribe la dirección sin "https://" (ej. mc.ejemplo.com).
 * Enlaces: utiliza la URL completa, empezando por https://.
 * Logo: ruta relativa dentro del repositorio, por ejemplo images/logo.png.
 * Equipo: añade o elimina miembros dentro de cada grupo.
 */
window.TIERRA_CONFIG = {
  // Nombre y conexión al servidor de Minecraft.
  server: {
    name: "TierraPrometida",
    ip: "mc.tierraprometida.info",
    logo: "images/logo.png",
    statusApiBase: "https://api.mcsrvstat.us/3/"
  },

  // Comunidad y redes sociales.
  community: {
    discordServerId: "648352532766261268"
  },

  // Cambia aquí los destinos de los botones y enlaces de toda la web.
  links: {
    wiki: "https://wiki.tierraprometida.info",
    store: "https://tienda.tierraprometida.info",
    punishments: "https://bans.tierraprometida.info",
    discord: "https://discord.com/invite/avuTsMUd4r",
    tiktok: "https://www.tiktok.com/@mc_tierraprometida",
    youtube: "https://www.youtube.com/@tierraprometidanetwork/videos"
  },

  // Correo que recibe los mensajes del formulario de contacto.
  contact: {
    email: "minesourceinc@gmail.com"
  },

  // Personal del servidor: nombre, rango, skin opcional y color de rango.
  staff: {
    "Dueños": [
      { inGameName: "McOsa", rank: "Dueño", skinUrlOrPathToFile: "https://vzge.me/full/832/McOsa.png", rankColor: "#b94c4c" },
      { inGameName: "DarkMortol", rank: "Dueño", skinUrlOrPathToFile: "", rankColor: "#b94c4c" }
    ],
    "Desarrolladores": [
      { inGameName: "Notrox", rank: "Admin", skinUrlOrPathToFile: "", rankColor: "#397eae" }
    ],
    "Staff": [
      { inGameName: "CarlosSoto", rank: "Moderador", skinUrlOrPathToFile: "", rankColor: "#99558d" }
    ],
    "Constructores": [
      { inGameName: "Razzord", rank: "Builder", skinUrlOrPathToFile: "", rankColor: "#5269a9" }
    ]
  }
};
