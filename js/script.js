/* TierraPrometida Network — site behaviour */
const config = {
  serverInfo: {
    serverName: "TierraPrometida",
    serverIp: "mc.tierraprometida.top",
    discordServerID: "648352532766261268"
  },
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
  },
  contactPage: { email: "minesourceinc@gmail.com" }
};

const selectAll = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const setText = (selector, value) => selectAll(selector).forEach((element) => { element.textContent = value; });

function configureSiteIdentity() {
  setText(".server-name", config.serverInfo.serverName);
  setText(".server-name-footer", config.serverInfo.serverName);
  setText(".minecraft-server-ip, [data-server-ip]", config.serverInfo.serverIp);
  selectAll(".logo-img").forEach((image) => { image.src = "images/logo.png"; });
  selectAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
}

function configureMobileNavigation() {
  selectAll(".hamburger").forEach((button) => {
    const navbar = button.closest(".navbar");
    const links = navbar ? navbar.querySelector(".links") : null;
    if (!links) return;

    const closeMenu = () => {
      links.classList.remove("active");
      navbar.classList.remove("active");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Abrir menú");
    };

    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMenu();
      else {
        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "Cerrar menú");
        links.classList.add("active");
        navbar.classList.add("active");
      }
    });

    links.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  });
}

function copyTextFallback(value) {
  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand("copy");
  textArea.remove();
  return copied;
}

function configureIpCopy() {
  selectAll(".copy-ip").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = config.serverInfo.serverIp;
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
          copied = true;
        } else {
          copied = copyTextFallback(value);
        }
      } catch (error) {
        copied = copyTextFallback(value);
      }

      const section = button.closest("section");
      const feedback = section ? section.querySelector(".ip-copied") : document.querySelector(".ip-copied");
      if (feedback) {
        feedback.textContent = copied ? "IP copiada. ¡Nos vemos dentro!" : "No se pudo copiar automáticamente. IP: " + value;
        feedback.classList.toggle("error", !copied);
        feedback.classList.add("active");
        window.setTimeout(() => feedback.classList.remove("active", "error"), 3500);
      }
    });
  });
}

async function fetchJson(url, timeoutMs = 5500) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!response.ok) throw new Error("Request failed: " + response.status);
    return await response.json();
  } finally {
    window.clearTimeout(timeout);
  }
}

async function updateMinecraftStatus() {
  const countElements = selectAll(".minecraft-online-players");
  const statusElements = selectAll(".server-status");
  const statusPills = selectAll(".status-pill");
  if (!countElements.length && !statusElements.length) return;

  try {
    const data = await fetchJson("https://api.mcsrvstat.us/2/" + encodeURIComponent(config.serverInfo.serverIp));
    const online = Boolean(data && data.online);
    const playerCount = online && data.players && Number.isFinite(data.players.online) ? data.players.online : 0;
    countElements.forEach((element) => { element.textContent = online ? String(playerCount) : "0"; });
    statusElements.forEach((element) => { element.textContent = online ? "Servidor en línea" : "Servidor fuera de línea"; });
    statusPills.forEach((element) => {
      element.classList.toggle("is-offline", !online);
      element.classList.toggle("is-online", online);
    });
  } catch (error) {
    countElements.forEach((element) => { element.textContent = "—"; });
    statusElements.forEach((element) => { element.textContent = "Estado no disponible"; });
  }
}

async function updateDiscordStatus() {
  const elements = selectAll(".discord-online-users");
  if (!elements.length) return;
  try {
    const data = await fetchJson("https://discord.com/api/guilds/" + config.serverInfo.discordServerID + "/widget.json");
    const onlineCount = Number.isFinite(data.presence_count) ? data.presence_count : 0;
    elements.forEach((element) => { element.textContent = String(onlineCount); });
  } catch (error) {
    elements.forEach((element) => { element.textContent = "No disponible"; });
  }
}

function renderStaff() {
  const container = document.querySelector(".at-content");
  if (!container) return;

  Object.entries(config.staff).forEach(([teamName, members]) => {
    if (!Array.isArray(members) || members.length === 0) return;

    const group = document.createElement("section");
    group.className = "group";
    const heading = document.createElement("h2");
    heading.className = "rank-title";
    heading.textContent = teamName;
    const users = document.createElement("div");
    users.className = "users";
    group.append(heading, users);

    members.forEach((member) => {
      const card = document.createElement("article");
      card.className = "user";

      const skin = document.createElement("img");
      skin.alt = "Skin de Minecraft de " + member.inGameName;
      skin.loading = "lazy";
      skin.width = 100;
      skin.height = 130;
      skin.src = member.skinUrlOrPathToFile || ("https://mc-heads.net/body/" + encodeURIComponent(member.inGameName) + "/180");
      skin.addEventListener("error", () => {
        skin.src = "images/logo.png";
        skin.classList.add("skin-fallback");
      }, { once: true });

      const name = document.createElement("h3");
      name.className = "name";
      name.textContent = member.inGameName;

      const rank = document.createElement("p");
      rank.className = "rank";
      rank.textContent = member.rank;
      if (member.rankColor) rank.style.backgroundColor = member.rankColor;

      card.append(skin, name, rank);
      users.appendChild(card);
    });

    container.appendChild(group);
  });
}

function configureContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;
  form.action = "https://formsubmit.co/" + encodeURIComponent(config.contactPage.email);

  const next = form.querySelector(".location-after-submit");
  if (next) next.value = window.location.origin + window.location.pathname + "?enviado=1";

  if (new URLSearchParams(window.location.search).get("enviado") === "1") {
    const notice = document.createElement("p");
    notice.className = "form-success";
    notice.setAttribute("role", "status");
    notice.textContent = "Tu mensaje fue enviado. Gracias por contactar con TierraPrometida.";
    form.prepend(notice);
  }
}

function init() {
  configureSiteIdentity();
  configureMobileNavigation();
  configureIpCopy();
  renderStaff();
  configureContactForm();
  updateMinecraftStatus();
  updateDiscordStatus();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
