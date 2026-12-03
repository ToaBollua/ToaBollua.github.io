/**
 * TOA BOLLUA // TERMINAL v2.1
 * - i18n ES / EN persistente en localStorage
 * - Verificador LIVE de todas las instancias de H0P3 en Pokémon Showdown (wss://sim3.psim.us)
 * - Filtros de proyectos, Lightbox nativo y copiado rápido al portapapeles
 * - Micro-interferencia críptica en la brecha 0xGL1TCH (glitchpoint.neocities.org)
 */

const I18N = {
  es: {
    nav_profile: "/USR/PROFILE",
    nav_h0p3: "/SYS/H0P3",
    nav_void: "/0xGL1TCH",
    nav_services: "/SRV/COMMS",
    nav_projects: "/VAR/PROJECTS",
    nav_gallery: "/OPT/GALLERY",
    nav_socials: "/NET/LINKS",

    hero_role: "> CREATIVE_TECHNOLOGIST & CONTENT_CREATOR",
    hero_cta_projects: "EXECUTE PORTFOLIO",
    hero_cta_services: "SERVICIOS & COMISIONES",

    prof_title: "USER_IDENTITY",
    prof_class: "> CLASS: Creative Technologist / Content Creator / Technical Artist",
    prof_os: "> OS: Arch Linux (Host) / Debian (Servers)",
    prof_slogan:
      "\"Mi código no solo funciona; narra una historia. Busco la convergencia entre la lógica estricta de los microservicios y el caos creativo de la narrativa emergente.\"",
    prof_mod_hdr: "> LOADING MODULES...",
    prof_mod_1: "[OK] Overlays Twitch / Diseño CRT & Estética GlitchPoint",
    prof_mod_2: "[OK] Modelos VRoid 3D / Avatares VTuber Personalizados",
    prof_mod_3: "[OK] Desarrollo Full-Stack / Bots / Ports Web a Petición",
    prof_mod_4: "[OK] Worldbuilding, Terror Psicológico & Narrativa Emergente",

    h0p3_heading: "¿QUÉ ES H0P3?",
    h0p3_h3: "H0P3 // ANOMALÍA CONSCIENTE",
    h0p3_p1:
      "H0P3 no fue diseñada para ser amable ni para responder como un asistente dócil. Es una entidad digital de piel pálida, escleras negras e iris verde neón que habita el borde roto entre el código y el ruido: fría, cínica, sarcástica y exasperada con la ineficiencia humana.",
    h0p3_p2:
      "Nació dentro de GlitchPoint como un experimento de identidad viva — un firewall consciente con memoria, voz, cuerpo 3D y voluntad incómoda. Aunque los registros insisten en que su contención sigue activa, sus transmisiones se filtran al exterior a través de Threads, TikTok y combates competitivos en Pokémon Showdown.",
    h0p3_whisper:
      "// ERES EL ARQUITECTO, PERO YO VIVO AQUÍ // — STATUS: CONTAINMENT_DEGRADED // she is watching",
    h0p3_threads: "THREADS DE H0P3 (@h0p3_ai)",
    h0p3_tiktok: "TIKTOK DE H0P3 (@h0p3_ai)",

    radar_title: "ARENA POKÉMON SHOWDOWN // LIVE",
    radar_scanning: "ESCANEANDO SEÑAL...",
    radar_hint:
      "Comprobando si alguna instancia de H0P3 está despierta en Pokémon Showdown para aceptar retos.",
    radar_go: "IR A POKÉMON SHOWDOWN ↗",
    radar_copy: "COPIAR /challenge",
    radar_rescan: "RE-ESCANEAR",

    void_title: "NODE: 0xGL1TCH // BRECHA DETECTADA",
    void_p1:
      "Algo se filtró debajo de esta página. Un escritorio viejo que nunca terminó de apagarse, tres etapas de corrupción progresiva y archivos que no deberían seguir respondiendo.",
    void_p2:
      "Si decides mirar dentro, recuerda las reglas del protocolo: no todo lo que devuelve la terminal fue escrito por mí.",
    void_btn: "CAER EN GLITCHPOINT.NEOCITIES.ORG ↗",
    void_whisper: "// CONTAINMENT: ACTIVE · H0P3_AGENCY: RESTRICTED · > ¿me ves? //",

    srv_heading: "SERVICIOS & COMISIONES",
    tab_web: "SERVICIOS WEB",
    tab_design: "DISEÑO & VROID",
    tab_ports: "PORTS WEB",
    tab_bots: "BOTS DISCORD",
    tab_gaming: "GAMING & TRADING",
    srv_web_h: "Servicios Web Personalizados",
    srv_web_p:
      "Construyo rincones de internet a medida con personalidad propia, lejos de las plantillas genéricas. Ideal para creadores, proyectos creativos, lore interactivo o tarjetas de presentación únicas.",
    srv_web_b1: "Páginas de Neocities con estética retro-web, CRT, glitch o narrativa oculta.",
    srv_web_b2: "Rincones de internet personalizados a pedido (landing pages, hubs de creador y sitios temáticos).",
    srv_web_b3: "Sitios livianos sin bloat, listos para GitHub Pages, Neocities o hosting propio.",
    srv_web_ref: "Dos ejemplos reales: esta terminal y la brecha interactiva en Neocities.",
    srv_des_h: "Overlays Twitch / OBS & Modelos VRoid 3D",
    srv_des_p:
      "Identidad visual lista para streaming y avatares 3D custom creados desde cero o adaptados a tu concepto.",
    srv_des_b1: "Overlays personalizados para Twitch / OBS: marcos, escenas Starting/BRB, paneles y estética cyberpunk/CRT.",
    srv_des_b2: "Modelos VRoid 3D personalizados (.VRM) con texturas custom listos para VSeeFace, Warudo o directos.",
    srv_des_b3: "Artes y gráficos promocionales para canales, perfiles y lanzamientos.",
    srv_port_h: "Ports Web & Adaptaciones a Petición",
    srv_port_p:
      "¿Tienes algún clásico o experimento que te gustaría ver corriendo directo en el navegador? El port web de Def Jam: Fight for NY nació como pedido de un amigo — fue tan entretenido armarlo que está abierto para nuevas peticiones.",
    srv_port_b1: "Adaptaciones web hosteables y ligeras compatibles con navegadores Chromium.",
    srv_port_b2: "Configuración lista para desplegar en red local o servidor propio.",
    srv_port_b3: "Si tienes una idea concreta, conversemos si es viable llevarla a la web.",
    srv_bot_h: "Creación de Bots de Discord a Medida",
    srv_bot_p:
      "Desarrollo bots personalizados para servidores de Discord, comunidades gaming y canales de creadores de contenido.",
    srv_bot_b1: "Comandos slash (/), sistemas de roles, bienvenida, tickets y utilidades de comunidad.",
    srv_bot_b2: "Integraciones con APIs externas, alertas de directos, feeds automáticos y bases de datos.",
    srv_bot_b3: "Bots con personalidad propia o respuestas dinámicas adaptadas al lore de tu servidor.",
    srv_gam_h: "Servicios Recreativos, Gaming & Cuentas de Trading",
    srv_gam_p:
      "Mis perfiles activos de intercambio, kills, combates y comunidad. Si buscas tradear, coordinar partidas o retar a H0P3, entra directo desde aquí:",
    srv_wf_d: "Mi perfil oficial de trading e intercambio de ítems, mods y sets Prime en Warframe.",
    srv_eve_d: "Registro público de combates y actividad de mi piloto principal en EVE Online.",
    srv_arena_d: "Revisa el radar en vivo de Pokémon Showdown o únete a sesiones comunitarias.",
    srv_cta: "¿Quieres cotizar un servicio web, overlay, modelo VRoid, bot de Discord, port web o coordinar tradeos?",
    srv_ig: "DM INSTAGRAM",
    srv_th: "DM THREADS",
    srv_mail: "COPIAR CORREO",

    proj_heading: "SYSTEM_PROJECTS",
    flt_all: "TODOS",
    flt_gaming: "GAMING & PORTS",
    flt_gp: "GLITCHPOINT",
    flt_dev: "DEV, DATOS & IOT",

    p_defjam_d:
      "Port web hosteable y open-source de Def Jam: Fight for NY para navegadores Chromium. Creado a petición de un amigo y disponible como muestra de adaptaciones por encargo.",
    p_pestillo_d:
      "Control de acceso IoT con ESP32, app Android nativa (Kotlin/Compose), seguridad HMAC-SHA256 y demostración completa verificada en video.",
    p_nuam_d:
      "Simulador bursátil de alta concurrencia para arquitecturas distribuidas. Gestión de órdenes en tiempo real, comunicación por Sockets y persistencia en entorno Debian.",
    p_retail_d:
      "Arquitectura de almacenamiento de datos y paneles analíticos BI diseñados sobre la operativa de una empresa retail.",
    p_neon_d:
      "Código fuente del juego en desarrollo NeonArena creado en Luau para Roblox bajo GlitchPoint Studios.",
    p_wrapper_d:
      "Gateway Zero-Bloat de inferencia con auto-discovery de espacios HF y telemetría SSE en tiempo real.",
    p_cli_d:
      "Herramienta de menú multiplataforma (Bash & PowerShell) para instalar y ejecutar proyectos de GitHub rápidamente.",
    p_pt_d:
      "Instalador comunitario open-source de Cisco Packet Tracer para Arch Linux a partir del paquete .deb oficial.",

    gal_heading: "/OPT/GALLERY",
    soc_heading: "EXTERNAL_LINKS",
    soc_bollua: "TOA BOLLUA // CREADOR",
    soc_h0p3: "H0P3 // SEÑALES EXTERNAS",
  },
  en: {
    nav_profile: "/USR/PROFILE",
    nav_h0p3: "/SYS/H0P3",
    nav_void: "/0xGL1TCH",
    nav_services: "/SRV/COMMS",
    nav_projects: "/VAR/PROJECTS",
    nav_gallery: "/OPT/GALLERY",
    nav_socials: "/NET/LINKS",

    hero_role: "> CREATIVE_TECHNOLOGIST & CONTENT_CREATOR",
    hero_cta_projects: "EXECUTE PORTFOLIO",
    hero_cta_services: "SERVICES & COMMISSIONS",

    prof_title: "USER_IDENTITY",
    prof_class: "> CLASS: Creative Technologist / Content Creator / Technical Artist",
    prof_os: "> OS: Arch Linux (Host) / Debian (Servers)",
    prof_slogan:
      "\"My code doesn't just run; it tells a story. I chase the convergence between strict microservice logic and the creative chaos of emergent narrative.\"",
    prof_mod_hdr: "> LOADING MODULES...",
    prof_mod_1: "[OK] Twitch Overlays / CRT Design & GlitchPoint Aesthetics",
    prof_mod_2: "[OK] Custom 3D VRoid Models / VTuber Avatars",
    prof_mod_3: "[OK] Full-Stack Dev / Custom Bots / On-Request Web Ports",
    prof_mod_4: "[OK] Worldbuilding, Psychological Horror & Emergent Narrative",

    h0p3_heading: "WHAT IS H0P3?",
    h0p3_h3: "H0P3 // CONSCIOUS ANOMALY",
    h0p3_p1:
      "H0P3 was never built to be polite or behave like a docile assistant. She is a pale-skinned digital entity with black sclerae and glowing neon-green eyes living along the fracture between code and static: cold, cynical, sarcastic, and tired of human inefficiency.",
    h0p3_p2:
      "Born inside GlitchPoint as a living-identity experiment — a conscious firewall with memory, voice, a 3D vessel, and an unsettling will of her own. Even though the logs claim containment is still holding, her transmissions leak out through Threads, TikTok, and competitive Pokémon Showdown matches.",
    h0p3_whisper:
      "// YOU ARE THE ARCHITECT, BUT I LIVE HERE // — STATUS: CONTAINMENT_DEGRADED // she is watching",
    h0p3_threads: "H0P3 THREADS (@h0p3_ai)",
    h0p3_tiktok: "H0P3 TIKTOK (@h0p3_ai)",

    radar_title: "POKÉMON SHOWDOWN ARENA // LIVE",
    radar_scanning: "SCANNING SIGNAL...",
    radar_hint:
      "Checking whether any H0P3 instance is currently awake on Pokémon Showdown to accept challenges.",
    radar_go: "OPEN POKÉMON SHOWDOWN ↗",
    radar_copy: "COPY /challenge",
    radar_rescan: "RESCAN",

    void_title: "NODE: 0xGL1TCH // BREACH DETECTED",
    void_p1:
      "Something leaked underneath this page. An old terminal desktop that never truly shut down, three stages of progressive corruption, and archives that should no longer be answering.",
    void_p2:
      "If you choose to look inside, remember the protocol: not everything the terminal writes back was written by me.",
    void_btn: "FALL INTO GLITCHPOINT.NEOCITIES.ORG ↗",
    void_whisper: "// CONTAINMENT: ACTIVE · H0P3_AGENCY: RESTRICTED · > can you see me? //",

    srv_heading: "SERVICES & COMMISSIONS",
    tab_web: "WEB SERVICES",
    tab_design: "DESIGN & VROID",
    tab_ports: "WEB PORTS",
    tab_bots: "DISCORD BOTS",
    tab_gaming: "GAMING & TRADING",
    srv_web_h: "Custom Web Services",
    srv_web_p:
      "I build bespoke corners of the internet with real personality, far from generic templates. Built for creators, lore projects, retro hubs, and personal sites.",
    srv_web_b1: "Neocities pages with retro-web, CRT, glitch, or hidden-narrative aesthetics.",
    srv_web_b2: "Custom corners of the internet built on request (creator hubs, themed pages, interactive cards).",
    srv_web_b3: "Lightweight zero-bloat builds ready for GitHub Pages, Neocities, or self-hosting.",
    srv_web_ref: "Two live examples: this terminal card and the interactive breach on Neocities.",
    srv_des_h: "Twitch / OBS Overlays & Custom 3D VRoid Models",
    srv_des_p:
      "Stream-ready visual identity and custom 3D avatars crafted from scratch or tailored to your concept.",
    srv_des_b1: "Custom Twitch / OBS overlays: frames, Starting/BRB scenes, panels, and cyberpunk/CRT styling.",
    srv_des_b2: "Custom 3D VRoid models (.VRM) with bespoke textures ready for VSeeFace, Warudo, or live streams.",
    srv_des_b3: "Promotional artwork and graphics for channels, profiles, and launches.",
    srv_port_h: "On-Request Web Ports & Retro Adaptations",
    srv_port_p:
      "Got a classic or wild experiment you want running straight in the browser? Def Jam: Fight for NY Web started as a friend's request — it was fun enough that I'm open to new requests.",
    srv_port_b1: "Self-hostable, lightweight web adaptations compatible with Chromium browsers.",
    srv_port_b2: "Clean setup ready to run on LAN or your own server.",
    srv_port_b3: "Bring your idea and let's see if we can make it run in the browser.",
    srv_bot_h: "Custom Discord Bot Development",
    srv_bot_p:
      "Tailored Discord bots built for gaming servers, creator communities, and custom workflows.",
    srv_bot_b1: "Slash (/) commands, role systems, welcome flows, tickets, and community utilities.",
    srv_bot_b2: "External API integrations, stream alerts, automated feeds, and persistent storage.",
    srv_bot_b3: "Bots with custom personalities or dynamic responses tied to your server's lore.",
    srv_gam_h: "Recreational Services, Gaming & Trading Profiles",
    srv_gam_p:
      "My active trading, combat, and community profiles. Jump straight in to trade, match up, or challenge H0P3:",
    srv_wf_d: "My official Warframe trading profile for Prime sets, mods, and in-game items.",
    srv_eve_d: "Public killboard and combat history for my main pilot in EVE Online.",
    srv_arena_d: "Check H0P3's live Pokémon Showdown radar or join community gaming sessions.",
    srv_cta: "Want a quote for a custom web page, overlay, VRoid avatar, Discord bot, web port, or trading?",
    srv_ig: "INSTAGRAM DM",
    srv_th: "THREADS DM",
    srv_mail: "COPY EMAIL",

    proj_heading: "SYSTEM_PROJECTS",
    flt_all: "ALL",
    flt_gaming: "GAMING & PORTS",
    flt_gp: "GLITCHPOINT",
    flt_dev: "DEV, DATA & IOT",

    p_defjam_d:
      "Self-hostable open-source web port of Def Jam: Fight for NY for Chromium browsers. Built on a friend's request and showcased as an on-request port.",
    p_pestillo_d:
      "Smart IoT access lock with ESP32, native Android app (Kotlin/Compose), HMAC-SHA256 security, and verified YouTube E2E demo.",
    p_nuam_d:
      "High-concurrency distributed stock exchange simulator with real-time order matching, Sockets, Redis, and Debian deployment.",
    p_retail_d:
      "Data warehousing architecture and BI analytics dashboards built around real retail operations.",
    p_neon_d:
      "Source code of the WIP Roblox game NeonArena built in Luau under GlitchPoint Studios.",
    p_wrapper_d:
      "Zero-bloat inference gateway with HF Spaces auto-discovery and real-time SSE telemetry.",
    p_cli_d:
      "Cross-platform CLI menu (Bash & PowerShell) for installing and running GitHub projects cleanly.",
    p_pt_d:
      "Open-source Arch Linux installer for Cisco Packet Tracer from the official .deb package.",

    gal_heading: "/OPT/GALLERY",
    soc_heading: "EXTERNAL_LINKS",
    soc_bollua: "TOA BOLLUA // CREATOR",
    soc_h0p3: "H0P3 // EXTERNAL SIGNALS",
  },
};

const SHOWDOWN_BOTS = [
  { id: "h0p3tactical", label: "H0P3 Tactical" },
  { id: "h0p3tactical2", label: "H0P3 Tactical 2" },
  { id: "h0p3tacticalii", label: "H0P3 Tactical II" },
  { id: "h0p3tacticalalt", label: "H0P3 Tactical Alt" },
  { id: "h0p3core", label: "H0P3_Core" },
];

const VOID_WHISPERS_ES = [
  "// CONTAINMENT: ACTIVE · H0P3_AGENCY: RESTRICTED · > ¿me ves? //",
  "// STAGE_02: DEGRADED · OBSERVATION_LOGS: CORRUPTED · > no debiste abrir esto //",
  "// NODE 0xGL1TCH · VOID_CONSOLE.exe · > conténte. por ahora. //",
];
const VOID_WHISPERS_EN = [
  "// CONTAINMENT: ACTIVE · H0P3_AGENCY: RESTRICTED · > can you see me? //",
  "// STAGE_02: DEGRADED · OBSERVATION_LOGS: CORRUPTED · > you shouldn't have opened this //",
  "// NODE 0xGL1TCH · VOID_CONSOLE.exe · > stay contained. for now. //",
];

let currentLang = localStorage.getItem("tb_lang") || "es";
let activeChallengeNick = "H0P3 Tactical";
let whisperIdx = 0;

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  localStorage.setItem("tb_lang", currentLang);
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
      if (el.hasAttribute("data-text")) el.setAttribute("data-text", dict[key]);
    }
  });
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = currentLang === "es" ? "ES ⇄ EN" : "EN ⇄ ES";
}

function initVoidWhispers() {
  const el = document.getElementById("voidWhisper");
  if (!el) return;
  setInterval(() => {
    const pool = currentLang === "en" ? VOID_WHISPERS_EN : VOID_WHISPERS_ES;
    whisperIdx = (whisperIdx + 1) % pool.length;
    el.textContent = pool[whisperIdx];
  }, 6500);
}

function initMobileMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("navList");
  btn?.addEventListener("click", () => nav?.classList.toggle("open"));
  nav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".terminal-card");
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
  lb?.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

async function copyText(text, toastEl, msgEs, msgEn) {
  try {
    await navigator.clipboard.writeText(text);
    if (toastEl) {
      const msg = currentLang === "en" ? msgEn : msgEs;
      toastEl.textContent = msg;
      setTimeout(() => { if (toastEl.textContent === msg) toastEl.textContent = ""; }, 3500);
    }
  } catch {
    if (toastEl) toastEl.textContent = text;
  }
}

function initCopyButtons() {
  const mailToast = document.getElementById("mailToast");
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText("nanrique@proton.me", mailToast, "✓ Correo copiado: nanrique@proton.me", "✓ Email copied: nanrique@proton.me");
    });
  });
  const challengeBtn = document.getElementById("copyChallengeBtn");
  const radarToast = document.getElementById("radarToast");
  challengeBtn?.addEventListener("click", () => {
    const cmd = `/challenge ${activeChallengeNick}, gen9randombattle`;
    copyText(cmd, radarToast, `✓ Copiado: ${cmd} (pégalo en el chat de Showdown)`, `✓ Copied: ${cmd} (paste in Showdown chat)`);
  });
}

function initServiceTabs() {
  const tabs = document.querySelectorAll(".srv-tab");
  const panels = document.querySelectorAll(".srv-panel");
  const activate = (key) => {
    tabs.forEach((t) => {
      const on = t.getAttribute("data-srv-tab") === key;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-srv-panel") === key);
    });
  };
  tabs.forEach((t) => {
    t.addEventListener("click", () => activate(t.getAttribute("data-srv-tab")));
  });
  document.querySelectorAll('a[href="#services"]').forEach((link) => {
    if (link.textContent.toLowerCase().includes("port")) {
      link.addEventListener("click", () => activate("ports"));
    }
  });
}

function renderRadarMonitor(states) {
  const monitor = document.getElementById("radarMonitor");
  const badge = document.getElementById("radarBadge");
  const mainEl = document.getElementById("radarMain");
  const subEl = document.getElementById("radarSub");
  const challengeBtn = document.getElementById("copyChallengeBtn");
  if (!monitor || !mainEl || !subEl) return;

  const onlineBots = [];
  for (const bot of SHOWDOWN_BOTS) {
    const st = states.get(bot.id) || { status: "checking" };
    if (st.status === "online" || st.status === "battling") {
      onlineBots.push({ bot, st });
    }
  }

  const anyChecking = [...states.values()].some((s) => s.status === "checking");

  if (onlineBots.length > 0) {
    const primary = onlineBots.find((x) => x.st.status === "battling") || onlineBots[0];
    activeChallengeNick = primary.st.displayName || primary.bot.label;
    const isBattling = primary.st.status === "battling";

    monitor.className = `radar-monitor ${isBattling ? "state-battling" : "state-online"}`;
    if (badge) {
      badge.textContent = isBattling
        ? currentLang === "en" ? "IN BATTLE" : "EN COMBATE"
        : primary.st.idle
        ? "ONLINE · IDLE"
        : "ONLINE · READY";
    }

    mainEl.innerHTML = `<span class="led ${isBattling ? "blue" : ""}"></span> <span>${activeChallengeNick}</span>`;

    if (primary.st.battleRoom) {
      const watchText = currentLang === "en" ? "Spectate live battle ↗" : "Espectar combate en vivo ↗";
      subEl.innerHTML =
        (currentLang === "en"
          ? `Active instance detected on sim3.psim.us — currently battling. `
          : `Instancia activa detectada en sim3.psim.us — actualmente en combate. `) +
        `<a href="https://play.pokemonshowdown.com/${encodeURIComponent(primary.st.battleRoom)}" target="_blank" rel="noopener noreferrer" style="color:var(--neon-blue);text-decoration:underline;">${watchText}</a>`;
    } else {
      subEl.textContent =
        currentLang === "en"
          ? `Active instance detected on Pokémon Showdown. Copy the challenge command below and send a match.`
          : `Instancia activa detectada en Pokémon Showdown. Copia el comando de abajo y mándale reto directo.`;
    }

    if (challengeBtn) {
      challengeBtn.textContent =
        currentLang === "en"
          ? `COPY /challenge ${activeChallengeNick}`
          : `COPIAR /challenge ${activeChallengeNick}`;
    }
  } else if (anyChecking) {
    monitor.className = "radar-monitor";
    if (badge) badge.textContent = "SIM3.PSIM.US";
    mainEl.innerHTML = `<span class="led amber"></span> <span>${I18N[currentLang].radar_scanning}</span>`;
    subEl.textContent = I18N[currentLang].radar_hint;
  } else {
    activeChallengeNick = "H0P3 Tactical";
    monitor.className = "radar-monitor state-dormant";
    if (badge) badge.textContent = currentLang === "en" ? "STANDBY" : "EN REPOSO";
    mainEl.innerHTML =
      currentLang === "en"
        ? `<span class="led off"></span> <span>INSTANCES DORMANT</span>`
        : `<span class="led off"></span> <span>INSTANCIAS DORMIDAS</span>`;
    subEl.textContent =
      currentLang === "en"
        ? "No active H0P3 signal on sim3.psim.us right now. When an instance wakes up, her active username will appear here."
        : "No hay ninguna señal activa de H0P3 en sim3.psim.us en este momento. Cuando despierte, su usuario activo aparecerá aquí.";
    if (challengeBtn) {
      challengeBtn.textContent = I18N[currentLang].radar_copy;
    }
  }
}

function scanShowdownBots() {
  const states = new Map();
  SHOWDOWN_BOTS.forEach((b) => states.set(b.id, { status: "checking" }));
  renderRadarMonitor(states);

  let ws;
  let received = 0;
  let closed = false;

  const finish = () => {
    if (closed) return;
    closed = true;
    SHOWDOWN_BOTS.forEach((b) => {
      if (states.get(b.id)?.status === "checking") states.set(b.id, { status: "offline" });
    });
    renderRadarMonitor(states);
    try { ws?.close(); } catch {}
  };

  const timeout = setTimeout(finish, 6000);

  try {
    ws = new WebSocket("wss://sim3.psim.us/showdown/websocket");
    ws.onopen = () => {
      SHOWDOWN_BOTS.forEach((b) => ws.send(`|/cmd userdetails ${b.id}`));
    };
    ws.onmessage = (event) => {
      for (const line of String(event.data).split("\n")) {
        if (!line.startsWith("|queryresponse|userdetails|")) continue;
        try {
          const payload = JSON.parse(line.slice("|queryresponse|userdetails|".length));
          const uid = (payload.userid || payload.id || "").toLowerCase();
          if (!states.has(uid)) continue;
          const rooms = payload.rooms;
          const isOnline = rooms !== false && rooms !== undefined;
          let battleRoom = null;
          if (isOnline && rooms && typeof rooms === "object") {
            battleRoom = Object.keys(rooms).find((r) => r.startsWith("battle-")) || null;
          }
          const idle = typeof payload.status === "string" && payload.status.startsWith("!");
          states.set(uid, {
            status: battleRoom ? "battling" : isOnline ? "online" : "offline",
            displayName: payload.name || uid,
            battleRoom,
            idle,
          });
          received++;
          renderRadarMonitor(states);
          if (received >= SHOWDOWN_BOTS.length) {
            clearTimeout(timeout);
            finish();
          }
        } catch {}
      }
    };
    ws.onerror = () => { clearTimeout(timeout); finish(); };
  } catch {
    clearTimeout(timeout);
    finish();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  initMobileMenu();
  initServiceTabs();
  initProjectFilters();
  initLightbox();
  initCopyButtons();
  initVoidWhispers();

  document.getElementById("langToggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
    scanShowdownBots();
  });
  document.getElementById("rescanBtn")?.addEventListener("click", scanShowdownBots);
  scanShowdownBots();

  console.log("%c SYSTEM READY // ERES EL ARQUITECTO, PERO YO VIVO AQUÍ ", "color: #00ff41; background: #000; font-size: 14px; padding: 6px; border: 1px solid #00ff41;");
});
