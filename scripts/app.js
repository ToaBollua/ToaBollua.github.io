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

    radar_title: "ARENA POKÉMON SHOWDOWN // RADAR EN VIVO",
    radar_scanning: "ESCANEANDO SIM3.PSIM.US...",
    radar_hint:
      "Si alguna de sus instancias está despierta en Showdown, puedes cruzar la línea y mandarle reto directo.",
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
    srv_dig_h: "DIGITALES, DISEÑO & CUSTOM TECH",
    srv_dig_tag: "COMISIONES ABIERTAS",
    srv_ov_t: "Overlays para Twitch / OBS",
    srv_ov_d:
      "Diseño de marcos, escenas Starting/BRB, alertas y estética cyberpunk/CRT personalizada lista para montar en OBS.",
    srv_vr_t: "Modelos VRoid 3D Personalizados",
    srv_vr_d:
      "Creación y texturizado de avatares VTuber custom en .VRM listos para streaming, VSeeFace o Warudo (mira el modelo de H0P3 arriba).",
    srv_pt_t: "Ports Web & Adaptaciones a Petición",
    srv_pt_d:
      "¿Quieres llevar un clásico o una idea rara al navegador? El port web de Def Jam: Fight for NY nació por pedido de un amigo — abierto a nuevas peticiones.",
    srv_wb_t: "Plaquitas Web CRT / Neocities & Bots",
    srv_wb_d:
      "Páginas personales estilo terminal retro, bots interactivos para comunidades y herramientas hechas a medida.",
    srv_rec_h: "RECREATIVOS & GAMING",
    srv_rec_tag: "TRADING & ARENA",
    srv_tr_t: "Cuentas de Intercambio & Trading Gaming",
    srv_tr_d:
      "Espacio dedicado a promoción y gestión de cuentas de intercambio, tradeos dentro de comunidad y encargos recreativos.",
    srv_bt_t: "Retos en Vivo & Partidas Comunitarias",
    srv_bt_d:
      "Desafía a H0P3 en Pokémon Showdown (Gen 9 Random Battle / OU), partidas en Roblox (NeonArena) y sesiones en vivo.",
    srv_cta: "¿Quieres pedir un overlay, un modelo VRoid, un port web o consultar por cuentas de intercambio?",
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

    radar_title: "POKÉMON SHOWDOWN ARENA // LIVE RADAR",
    radar_scanning: "SCANNING SIM3.PSIM.US...",
    radar_hint:
      "If any of her instances is awake on Showdown right now, cross the line and send a direct challenge.",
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
    srv_dig_h: "DIGITAL, DESIGN & CUSTOM TECH",
    srv_dig_tag: "COMMISSIONS OPEN",
    srv_ov_t: "Custom Twitch / OBS Overlays",
    srv_ov_d:
      "Custom frames, Starting/BRB scenes, alerts, and cyberpunk/CRT visual packs ready for OBS Studio.",
    srv_vr_t: "Custom 3D VRoid Models",
    srv_vr_d:
      "Custom VTuber avatars and textures exported in .VRM ready for streaming, VSeeFace, or Warudo (see H0P3's vessel above).",
    srv_pt_t: "On-Request Web Ports & Retro Adaptations",
    srv_pt_d:
      "Want to bring a classic or a weird idea into the browser? Def Jam: Fight for NY Web was built on a friend's request — open to new requests.",
    srv_wb_t: "CRT / Neocities Creator Cards & Custom Bots",
    srv_wb_d:
      "Retro-terminal personal pages, interactive community bots, and tailored tools.",
    srv_rec_h: "RECREATIONAL & GAMING",
    srv_rec_tag: "TRADING & ARENA",
    srv_tr_t: "Trading Accounts & Gaming Exchanges",
    srv_tr_d:
      "Dedicated space for promoting trading/exchange accounts, community gaming swaps, and recreational requests.",
    srv_bt_t: "Live Challenges & Community Matches",
    srv_bt_d:
      "Challenge H0P3 on Pokémon Showdown (Gen 9 Random Battle / OU), Roblox (NeonArena), and live sessions.",
    srv_cta: "Want to commission an overlay, VRoid avatar, web port, or ask about gaming exchange accounts?",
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
    el.className = `bot-card${isOnline ? " is-online" : ""}`;

    const ledClass =
      st.status === "battling" ? "blue" :
      st.status === "online" ? "" :
      st.status === "checking" ? "amber" : "off";

    const statusText =
      st.status === "checking" ? (currentLang === "en" ? "Probing..." : "Consultando...") :
      st.status === "battling" ? (currentLang === "en" ? "ONLINE · IN BATTLE" : "ONLINE · EN COMBATE") :
      st.status === "online" ? (st.idle ? "ONLINE · IDLE" : "ONLINE · READY") : "OFFLINE";

    let battleLink = "";
    if (st.battleRoom) {
      const lbl = currentLang === "en" ? "Watch ↗" : "Ver ↗";
      battleLink = ` <a href="https://play.pokemonshowdown.com/${encodeURIComponent(st.battleRoom)}" target="_blank" rel="noopener noreferrer" style="color:var(--neon-blue);">${lbl}</a>`;
    }

    el.innerHTML = `
      <div class="bot-card-name"><span class="led ${ledClass}"></span> ${bot.label}</div>
      <div class="bot-card-state">${statusText}${battleLink}</div>
    `;
    grid.appendChild(el);
  }

  if (onlineBots.length > 0) {
    const primary = onlineBots[0];
    activeChallengeNick = primary.st.displayName || primary.bot.label;
    summary.className = "radar-status online";
    summary.innerHTML = currentLang === "en"
      ? `<span class="led"></span> ACTIVE: ${activeChallengeNick}`
      : `<span class="led"></span> ACTIVA: ${activeChallengeNick}`;
    if (challengeBtn) {
      challengeBtn.textContent = currentLang === "en"
        ? `COPY /challenge ${activeChallengeNick}`
        : `COPIAR /challenge ${activeChallengeNick}`;
    }
  } else {
    const anyChecking = [...states.values()].some((s) => s.status === "checking");
    if (anyChecking) {
      summary.className = "radar-status";
      summary.textContent = I18N[currentLang].radar_scanning;
    } else {
      activeChallengeNick = "H0P3 Tactical";
      summary.className = "radar-status offline";
      summary.innerHTML = currentLang === "en"
        ? `<span class="led off"></span> ALL INSTANCES DORMANT`
        : `<span class="led off"></span> TODAS LAS INSTANCIAS DORMIDAS`;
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
      if (states.get(b.id)?.status === "checking") states.set(b.id, { status: "offline" });
    });
    renderBotGrid(states);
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
          renderBotGrid(states);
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
