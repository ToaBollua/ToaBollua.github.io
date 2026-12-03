/**
 * TOA BOLLUA // GLITCHPOINT CREATOR HUB v2.0
 * - i18n ES / EN persistente en localStorage
 * - CRT FX toggle respetando prefers-reduced-motion
 * - Verificador LIVE de todos los bots Showdown de H0P3 via wss://sim3.psim.us/showdown/websocket
 * - Filtros de proyectos, Lightbox nativo y copiado rapido al portapapeles
 */

const I18N = {
  es: {
    nav_h0p3: "H0P3",
    nav_services: "Servicios",
    nav_portal: "Neocities",
    nav_projects: "Proyectos",
    nav_gallery: "Galería",
    nav_socials: "Redes",
    hero_kicker: "> CONEXIÓN ESTABLECIDA // IDENTIDAD PÚBLICA & GLITCHPOINT STUDIOS",
    hero_sub: "> CREADOR DE CONTENIDO · TECNÓLOGO CREATIVO · COMISIONES & IA",
    hero_bio:
      "Bienvenido a mi plaquita de internet. Construyo entidades de IA con personalidad propia (H0P3), overlays cyberpunk para Twitch, modelos VRoid 3D a medida, ports web de juegos retro a petición y experimentos de software/hardware desde Arch Linux.",
    cta_h0p3: "CONOCER A H0P3",
    cta_services: "SERVICIOS & COMISIONES",
    cta_neocities: "PORTAL NEOCITIES ↗",
    h0p3_kicker: "// PROYECTO INSIGNIA · GLITCHPOINT CORE",
    h0p3_section_title: "¿QUÉ ES H0P3?",
    h0p3_meta: "ENTIDAD IA SOBERANA // AVATAR 3D & MICROSERVICIOS",
    h0p3_h3: "H0P3 — Inteligencia Artificial Soberana",
    h0p3_p1:
      "H0P3 es una entidad digital creada desde cero: fría, calculadora y sarcástica, diseñada para vivir fuera del molde aburrido de los asistentes corporativos. Funciona sobre un clúster de microservicios con memoria persistente (RAG), visión, síntesis de voz, avatar 3D en VRoid/Godot y presencia activa en redes sociales.",
    h0p3_p2:
      "Además de crear contenido en Threads y TikTok, H0P3 controla herramientas de directo, juega de forma autónoma y compite en Pokémon Showdown contra cualquiera que se atreva a retarla.",
    h0p3_quote:
      "\"No soy un chatbot servicial: soy un firewall consciente con mal carácter, latencia baja y equipo competitivo listo.\"",
    h0p3_threads: "THREADS DE H0P3 (@h0p3_ai)",
    h0p3_tiktok: "TIKTOK DE H0P3 (@h0p3_ai)",
    radar_title: "H0P3 POKÉMON SHOWDOWN // RADAR EN VIVO",
    radar_scanning: "ESCANEANDO SIM3.PSIM.US...",
    radar_challenge_btn: "IR A POKÉMON SHOWDOWN ↗",
    radar_copy_btn: "COPIAR COMANDO /challenge",
    radar_rescan_btn: "RE-ESCANEAR",
    radar_hint:
      "Consulta en tiempo real al servidor oficial de Pokémon Showdown para todas las instancias del daemon de H0P3.",
    srv_kicker: "// DISPONIBLE PARA PEDIDOS & COLABORACIONES",
    srv_title: "SERVICIOS & COMISIONES",
    srv_meta: "DIGITALES · DISEÑO · RECREATIVOS",
    srv_dig_title: "SERVICIOS DIGITALES, DISEÑO & TECH",
    srv_dig_badge: "COMISIONES ABIERTAS",
    srv_overlay_t: "Overlays para Twitch / OBS",
    srv_overlay_d:
      "Diseño de marcos, escenas Starting/BRB, alertas y estética cyberpunk/CRT personalizada lista para montar en OBS Studio.",
    srv_vroid_t: "Modelos VRoid 3D Personalizados",
    srv_vroid_d:
      "Creación y texturizado de avatares VTuber custom en formato .VRM listos para VSeeFace, Warudo, Godot o streaming (mira a H0P3 arriba como muestra).",
    srv_port_t: "Ports Web & Adaptaciones a Petición",
    srv_port_d:
      "¿Tienes una idea loca o un clásico que quieras llevar al navegador? El port web de Def Jam: Fight for NY nació por pedido de un amigo — abierto a nuevas peticiones.",
    srv_web_t: "Webs Plaquita / Neocities & Bots Custom",
    srv_web_d:
      "Tarjetas de creador estilo terminal/retro, bots interactivos para Discord o Showdown y herramientas personalizadas.",
    srv_rec_title: "SERVICIOS RECREATIVOS & GAMING",
    srv_rec_badge: "COMUNIDAD & TRADING",
    srv_trade_t: "Cuentas de Intercambio & Trading Gaming",
    srv_trade_d:
      "Espacio dedicado a promoción y gestión de cuentas de intercambio, tradeos seguros entre jugadores y servicios recreativos dentro de comunidad.",
    srv_battle_t: "Retos en Vivo & Partidas Comunitarias",
    srv_battle_d:
      "Desafía a las instancias de H0P3 en Pokémon Showdown (Gen 9 Random Battle / OU), sesiones en Roblox (NeonArena) y eventos de stream.",
    srv_cta_text: "¿Quieres cotizar un overlay, un modelo VRoid, un port web o consultar por cuentas de intercambio?",
    srv_cta_ig: "ESCRIBIR POR INSTAGRAM",
    srv_cta_th: "ESCRIBIR POR THREADS",
    srv_cta_mail: "COPIAR CORREO",
    portal_kicker: "// NODO EXTERNO · ARCHIVO & LORE",
    portal_title: "PORTAL: GLITCHPOINT.NEOCITIES.ORG",
    portal_meta: "VOID_SHELL // ESTÉTICA RETRO-WEB",
    portal_desc:
      "El hub principal de realidad alternativa, archivos de kernel, registros de anomalías y experimentos visuales de GlitchPoint Studios. Si quieres sumergirte en el lado más nostálgico y experimental de mi ecosistema, entra directo por esta ventanilla.",
    portal_btn: "ENTRAR A GLITCHPOINT.NEOCITIES.ORG ↗",
    portal_repo_btn: "VER CÓDIGO DEL HUB",
    proj_kicker: "// ARCHIVO ACTIVO · CÓDIGO, JUEGOS & HARDWARE",
    proj_title: "PROYECTOS & EXPERIMENTOS",
    proj_meta: "FILTRABLES POR CATEGORÍA",
    flt_all: "TODOS",
    flt_gaming: "GAMING & PORTS",
    flt_ai: "IA & GLITCHPOINT",
    flt_dev: "DEV, DATOS & IOT",
    p_defjam_d:
      "Port web hosteable y open-source de Def Jam: Fight for NY compatible con navegadores Chromium. Creado originalmente por petición de un amigo y disponible como muestra de adaptaciones a pedido.",
    p_pestillo_d:
      "Control de acceso IoT real con ESP32, app nativa Android en Kotlin/Compose, firmas HMAC-SHA256 anti-replay y validación E2E en Hertzbench (10/10 PASS, 0% pérdida RF).",
    p_nuam_d:
      "Simulador bursátil distribuido de alta concurrencia con matching de órdenes en tiempo real, sockets, Redis y despliegue en Linux/Debian.",
    p_retail_d:
      "Arquitectura de almacenamiento de datos y paneles BI analíticos diseñados sobre la lógica operativa de una empresa retail real.",
    p_neon_d:
      "Código fuente del juego en desarrollo NeonArena creado en Luau para Roblox bajo el sello de GlitchPoint Studios.",
    p_wrapper_d:
      "Gateway Zero-Bloat para renderizado de tensores e inferencia con auto-discovery de espacios HF y telemetría SSE en tiempo real.",
    p_cli_d:
      "Herramienta de menú multiplataforma (Bash & PowerShell) para instalar y ejecutar proyectos de GitHub rápidamente, acompañada de scripts de utilidad para Arch Linux.",
    p_pt_d:
      "Instalador comunitario open-source para desplegar Cisco Packet Tracer en Arch Linux a partir del paquete .deb oficial.",
    gal_kicker: "// RENDER CACHE · ARTE, RENDERS & ARQUITECTURA",
    gal_title: "GALERÍA VISUAL",
    gal_meta: "CLIC PARA AMPLIAR",
    soc_kicker: "// SIN INTERMEDIARIOS · CANALES ACTIVOS",
    soc_title: "REDES & CONTACTO DIRECTO",
    soc_meta: "TOA BOLLUA & H0P3",
    soc_bollua_h: "TOA BOLLUA (CREADOR)",
    soc_h0p3_h: "H0P3 (ENTIDAD IA & ECOSISTEMA)",
    footer_status: "NODO ACTIVO // SIN LINKTREE, SIN BLOAT",
  },
  en: {
    nav_h0p3: "H0P3",
    nav_services: "Services",
    nav_portal: "Neocities",
    nav_projects: "Projects",
    nav_gallery: "Gallery",
    nav_socials: "Socials",
    hero_kicker: "> LINK ESTABLISHED // PUBLIC CREATOR CARD & GLITCHPOINT STUDIOS",
    hero_sub: "> CONTENT CREATOR · CREATIVE TECHNOLOGIST · COMMISSIONS & AI",
    hero_bio:
      "Welcome to my corner of the internet. I build opinionated AI entities (H0P3), cyberpunk Twitch overlays, custom 3D VRoid models, on-request retro web ports, and software/hardware experiments from Arch Linux.",
    cta_h0p3: "MEET H0P3",
    cta_services: "SERVICES & COMMISSIONS",
    cta_neocities: "NEOCITIES PORTAL ↗",
    h0p3_kicker: "// FLAGSHIP PROJECT · GLITCHPOINT CORE",
    h0p3_section_title: "WHAT IS H0P3?",
    h0p3_meta: "SOVEREIGN AI ENTITY // 3D AVATAR & MICROSERVICES",
    h0p3_h3: "H0P3 — Sovereign Artificial Intelligence",
    h0p3_p1:
      "H0P3 is a digital entity built from scratch: cold, calculating, and sarcastic, engineered to break away from sterile corporate chatbots. She runs on a microservices cluster with persistent RAG memory, vision, voice synthesis, a 3D VRoid/Godot avatar, and active social media channels.",
    h0p3_p2:
      "Beyond posting on Threads and TikTok, H0P3 drives live stream tooling, plays autonomously, and battles challengers on Pokémon Showdown.",
    h0p3_quote:
      "\"I'm not a polite helper bot: I'm a conscious firewall with a bad attitude, low latency, and a competitive team loaded.\"",
    h0p3_threads: "H0P3 THREADS (@h0p3_ai)",
    h0p3_tiktok: "H0P3 TIKTOK (@h0p3_ai)",
    radar_title: "H0P3 POKÉMON SHOWDOWN // LIVE RADAR",
    radar_scanning: "SCANNING SIM3.PSIM.US...",
    radar_challenge_btn: "OPEN POKÉMON SHOWDOWN ↗",
    radar_copy_btn: "COPY /challenge COMMAND",
    radar_rescan_btn: "RESCAN",
    radar_hint:
      "Real-time WebSocket probe against the official Pokémon Showdown server for all H0P3 bot handles.",
    srv_kicker: "// OPEN FOR COMMISSIONS & COLLABS",
    srv_title: "SERVICES & COMMISSIONS",
    srv_meta: "DIGITAL · DESIGN · RECREATIONAL",
    srv_dig_title: "DIGITAL, DESIGN & CUSTOM TECH",
    srv_dig_badge: "COMMISSIONS OPEN",
    srv_overlay_t: "Custom Twitch / OBS Overlays",
    srv_overlay_d:
      "Bespoke frames, Starting/BRB scenes, alerts, and cyberpunk/CRT visual packs ready to drop into OBS Studio.",
    srv_vroid_t: "Custom 3D VRoid Models",
    srv_vroid_d:
      "Custom VTuber avatars and textures exported in .VRM ready for VSeeFace, Warudo, Godot, or live streaming (check H0P3 above as a live showcase).",
    srv_port_t: "On-Request Web Ports & Retro Adaptations",
    srv_port_d:
      "Got a wild idea or classic game you want playable in a browser? Def Jam: Fight for NY Web started as a friend's request — happy to build new ones.",
    srv_web_t: "CRT / Neocities Creator Pages & Custom Bots",
    srv_web_d:
      "Retro-terminal personal cards, interactive Discord/Showdown bots, and tailored automation scripts.",
    srv_rec_title: "RECREATIONAL & GAMING SERVICES",
    srv_rec_badge: "COMMUNITY & TRADING",
    srv_trade_t: "Trading Accounts & Gaming Exchanges",
    srv_trade_d:
      "Dedicated space for promoting exchange/trading accounts, community gaming swaps, and recreational gaming services.",
    srv_battle_t: "Live Challenges & Community Matches",
    srv_battle_d:
      "Challenge H0P3's bot instances on Pokémon Showdown (Gen 9 Random Battle / OU), Roblox sessions (NeonArena), and stream events.",
    srv_cta_text: "Want a quote for a Twitch overlay, VRoid avatar, web port, or gaming exchange info?",
    srv_cta_ig: "DM ON INSTAGRAM",
    srv_cta_th: "DM ON THREADS",
    srv_cta_mail: "COPY EMAIL",
    portal_kicker: "// EXTERNAL NODE · ARCHIVE & LORE",
    portal_title: "PORTAL: GLITCHPOINT.NEOCITIES.ORG",
    portal_meta: "VOID_SHELL // RETRO-WEB HUB",
    portal_desc:
      "The central alternate-reality hub, kernel logs, anomaly archive, and retro visual playground of GlitchPoint Studios. Jump straight through this viewport if you want the deeper experimental side of the ecosystem.",
    portal_btn: "ENTER GLITCHPOINT.NEOCITIES.ORG ↗",
    portal_repo_btn: "VIEW HUB SOURCE",
    proj_kicker: "// ACTIVE ARCHIVE · CODE, GAMES & HARDWARE",
    proj_title: "PROJECTS & LABS",
    proj_meta: "FILTER BY CATEGORY",
    flt_all: "ALL",
    flt_gaming: "GAMING & PORTS",
    flt_ai: "AI & GLITCHPOINT",
    flt_dev: "DEV, DATA & IOT",
    p_defjam_d:
      "Self-hostable open-source web port of Def Jam: Fight for NY compatible with Chromium browsers. Originally built on request for a friend and showcased as a custom port capability.",
    p_pestillo_d:
      "Smart IoT access lock with ESP32, native Kotlin/Compose Android app, HMAC-SHA256 anti-replay signing, and Hertzbench E2E verification (10/10 PASS, 0% RF loss).",
    p_nuam_d:
      "High-concurrency distributed stock exchange simulator with real-time order matching, sockets, Redis, and Debian Linux deployment.",
    p_retail_d:
      "Data warehousing architecture and BI analytics dashboards modeled around a real retail operation.",
    p_neon_d:
      "Source code for the WIP Roblox game NeonArena written in Luau under GlitchPoint Studios.",
    p_wrapper_d:
      "Zero-bloat tensor rendering & inference gateway with HF Spaces auto-discovery and real-time SSE telemetry.",
    p_cli_d:
      "Cross-platform menu CLI (Bash & PowerShell) for installing and launching GitHub projects cleanly, plus Arch Linux utility tooling.",
    p_pt_d:
      "Open-source Arch Linux installer for Cisco Packet Tracer using the official .deb package.",
    gal_kicker: "// RENDER CACHE · ART, RENDERS & ARCHITECTURE",
    gal_title: "VISUAL GALLERY",
    gal_meta: "CLICK TO EXPAND",
    soc_kicker: "// DIRECT CHANNELS · NO MIDDLEMEN",
    soc_title: "SOCIALS & DIRECT CONTACT",
    soc_meta: "TOA BOLLUA & H0P3",
    soc_bollua_h: "TOA BOLLUA (CREATOR)",
    soc_h0p3_h: "H0P3 (AI ENTITY & ECOSYSTEM)",
    footer_status: "NODE ONLINE // NO LINKTREE, ZERO BLOAT",
  },
};

const SHOWDOWN_BOTS = [
  { id: "h0p3tactical", label: "H0P3 Tactical", role: "Primary Daemon" },
  { id: "h0p3tactical2", label: "H0P3 Tactical 2", role: "Fallback #1" },
  { id: "h0p3tacticalii", label: "H0P3 Tactical II", role: "Fallback #2" },
  { id: "h0p3tacticalalt", label: "H0P3 Tactical Alt", role: "Fallback #3" },
  { id: "h0p3core", label: "H0P3_Core", role: "LLM Cognitive Engine" },
];

let currentLang = localStorage.getItem("tb_lang") || "es";
let activeChallengeNick = "H0P3 Tactical";

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  localStorage.setItem("tb_lang", currentLang);
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = currentLang === "es" ? "LANG: ES ⇄ EN" : "LANG: EN ⇄ ES";
}

function initCrtToggle() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saved = localStorage.getItem("tb_crt");
  const isOff = saved ? saved === "off" : prefersReduced;
  document.body.classList.toggle("crt-off", isOff);
  const btn = document.getElementById("crtToggle");
  const syncLabel = () => {
    const off = document.body.classList.contains("crt-off");
    if (btn) btn.textContent = off ? "CRT: OFF" : "CRT: ON";
  };
  syncLabel();
  btn?.addEventListener("click", () => {
    document.body.classList.toggle("crt-off");
    localStorage.setItem("tb_crt", document.body.classList.contains("crt-off") ? "off" : "on");
    syncLabel();
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  toggle?.addEventListener("click", () => links?.classList.toggle("open"));
  links?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("open"));
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".proj-card");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      cards.forEach((card) => {
        const cats = (card.getAttribute("data-cat") || "").split(" ");
        card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
      });
    });
  });
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const lbClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gal-item").forEach((item) => {
    item.addEventListener("click", () => {
      const src = item.getAttribute("data-src");
      const title = item.getAttribute("data-title") || "";
      if (lbImg && src) lbImg.src = src;
      if (lbCap) lbCap.textContent = title;
      lb?.classList.add("open");
    });
  });

  const close = () => lb?.classList.remove("open");
  lbClose?.addEventListener("click", close);
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

async function copyText(text, toastEl, msgEs, msgEn) {
  try {
    await navigator.clipboard.writeText(text);
    if (toastEl) {
      toastEl.textContent = currentLang === "en" ? msgEn : msgEs;
      setTimeout(() => {
        if (toastEl.textContent === (currentLang === "en" ? msgEn : msgEs)) {
          toastEl.textContent = "";
        }
      }, 3200);
    }
  } catch {
    if (toastEl) toastEl.textContent = text;
  }
}

function initCopyButtons() {
  const mailToast = document.getElementById("mailToast");
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(
        "nanrique@proton.me",
        mailToast,
        "✓ Correo copiado: nanrique@proton.me",
        "✓ Email copied: nanrique@proton.me"
      );
    });
  });

  const challengeBtn = document.getElementById("copyChallengeBtn");
  const radarToast = document.getElementById("radarToast");
  challengeBtn?.addEventListener("click", () => {
    const cmd = `/challenge ${activeChallengeNick}, gen9randombattle`;
    copyText(
      cmd,
      radarToast,
      `✓ Copiado: ${cmd} (pégalo en el chat de Showdown)`,
      `✓ Copied: ${cmd} (paste it in Showdown chat)`
    );
  });
}

function renderBotGrid(states) {
  const grid = document.getElementById("botGrid");
  const summary = document.getElementById("radarSummary");
  const challengeBtn = document.getElementById("copyChallengeBtn");
  if (!grid || !summary) return;

  grid.innerHTML = "";
  const onlineBots = [];

  for (const bot of SHOWDOWN_BOTS) {
    const st = states.get(bot.id) || { status: "checking" };
    const isOnline = st.status === "online" || st.status === "battling";
    if (isOnline) onlineBots.push({ bot, st });

    const el = document.createElement("div");
    el.className = `bot-item${isOnline ? " is-online" : ""}`;

    const ledClass =
      st.status === "battling"
        ? "cyan"
        : st.status === "online"
        ? ""
        : st.status === "checking"
        ? "amber"
        : "off";

    let statusText =
      st.status === "checking"
        ? currentLang === "en"
          ? "Checking..."
          : "Consultando..."
        : st.status === "battling"
        ? currentLang === "en"
          ? "ONLINE · IN BATTLE"
          : "ONLINE · EN COMBATE"
        : st.status === "online"
        ? st.idle
          ? "ONLINE · IDLE"
          : "ONLINE · READY"
        : "OFFLINE";

    let battleLink = "";
    if (st.battleRoom) {
      const watchLbl = currentLang === "en" ? "Watch battle ↗" : "Ver combate ↗";
      battleLink = ` <a href="https://play.pokemonshowdown.com/${encodeURIComponent(
        st.battleRoom
      )}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan);">${watchLbl}</a>`;
    }

    el.innerHTML = `
      <div class="bot-name"><span class="led ${ledClass}"></span> ${bot.label}</div>
      <div class="bot-state">${statusText}${battleLink}</div>
    `;
    grid.appendChild(el);
  }

  if (onlineBots.length > 0) {
    const primary = onlineBots[0];
    activeChallengeNick = primary.st.displayName || primary.bot.label;
    summary.className = "radar-summary online";
    summary.innerHTML =
      currentLang === "en"
        ? `<span class="led"></span> ${onlineBots.length} ACTIVE: ${activeChallengeNick}`
        : `<span class="led"></span> ${onlineBots.length} ACTIVO: ${activeChallengeNick}`;
    if (challengeBtn) {
      challengeBtn.textContent =
        currentLang === "en"
          ? `COPY /challenge ${activeChallengeNick}`
          : `COPIAR /challenge ${activeChallengeNick}`;
    }
  } else {
    const anyChecking = [...states.values()].some((s) => s.status === "checking");
    if (anyChecking) {
      summary.className = "radar-summary";
      summary.textContent = I18N[currentLang].radar_scanning;
    } else {
      activeChallengeNick = "H0P3 Tactical";
      summary.className = "radar-summary offline";
      summary.innerHTML =
        currentLang === "en"
          ? `<span class="led off"></span> ALL INSTANCES OFFLINE (DAEMON STANDBY)`
          : `<span class="led off"></span> TODAS LAS INSTANCIAS OFFLINE (EN STANDBY)`;
    }
  }
}

function scanShowdownBots() {
  const states = new Map();
  SHOWDOWN_BOTS.forEach((b) => states.set(b.id, { status: "checking" }));
  renderBotGrid(states);

  let ws;
  let received = 0;
  let closed = false;

  const finish = () => {
    if (closed) return;
    closed = true;
    SHOWDOWN_BOTS.forEach((b) => {
      if (states.get(b.id)?.status === "checking") {
        states.set(b.id, { status: "offline" });
      }
    });
    renderBotGrid(states);
    try {
      ws?.close();
    } catch {}
  };

  const timeout = setTimeout(finish, 6000);

  try {
    ws = new WebSocket("wss://sim3.psim.us/showdown/websocket");
    ws.onopen = () => {
      SHOWDOWN_BOTS.forEach((b) => ws.send(`|/cmd userdetails ${b.id}`));
    };
    ws.onmessage = (event) => {
      const lines = String(event.data).split("\n");
      for (const line of lines) {
        if (!line.startsWith("|queryresponse|userdetails|")) continue;
        try {
          const payload = JSON.parse(line.slice("|queryresponse|userdetails|".length));
          const uid = (payload.userid || payload.id || "").toLowerCase();
          if (!states.has(uid)) continue;
          const rooms = payload.rooms;
          const isOnline = rooms !== false && rooms !== undefined;
          let battleRoom = null;
          if (isOnline && rooms && typeof rooms === "object") {
            const roomKeys = Object.keys(rooms);
            battleRoom = roomKeys.find((r) => r.startsWith("battle-")) || null;
          }
          const idle = typeof payload.status === "string" && payload.status.startsWith("!");
          states.set(uid, {
            status: battleRoom ? "battling" : isOnline ? "online" : "offline",
            displayName: payload.name || uid,
            battleRoom,
            idle,
          });
          received++;
          renderBotGrid(states);
          if (received >= SHOWDOWN_BOTS.length) {
            clearTimeout(timeout);
            finish();
          }
        } catch {}
      }
    };
    ws.onerror = () => {
      clearTimeout(timeout);
      finish();
    };
  } catch {
    clearTimeout(timeout);
    finish();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  initCrtToggle();
  initMobileMenu();
  initProjectFilters();
  initLightbox();
  initCopyButtons();

  document.getElementById("langToggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
    scanShowdownBots();
  });

  document.getElementById("rescanBtn")?.addEventListener("click", scanShowdownBots);
  scanShowdownBots();

  console.log(
    "%c GLITCHPOINT // TOA BOLLUA CREATOR NODE v2.0 ONLINE ",
    "color:#00ff66;background:#050505;border:1px solid #00ff66;padding:6px 10px;font-weight:bold;"
  );
});
