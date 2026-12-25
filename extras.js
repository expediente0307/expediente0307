/* =========================================================================
   EXTRAS.JS (Parte 1 de 2) — Estado, Pétalos, Reloj sin Octubre, S.O.S., Dock y Ratitas
   ========================================================================= */
const EXTRAS_KEY = "expediente_0307_extras_v1";

function defaultExtrasState() {
  return {
    ratsFound: [],
    scratchRevealed: [],
    bballWins: 0,
    bballBestStreak: 0,
    bballWon: false,
    circuitSolved: false,
    isaacFound: false,
    slotSpins: 0,
    lastDateCombo: null,
    mapVisited: [],
    sosCount: 0
  };
}

let extrasState = loadExtrasState();

function loadExtrasState() {
  try {
    const raw = localStorage.getItem(EXTRAS_KEY);
    if (!raw) return defaultExtrasState();
    const parsed = { ...defaultExtrasState(), ...JSON.parse(raw) };
    if (!Array.isArray(parsed.ratsFound)) parsed.ratsFound = [];
    if (!Array.isArray(parsed.scratchRevealed)) parsed.scratchRevealed = [];
    if (!Array.isArray(parsed.mapVisited)) parsed.mapVisited = [];
    return parsed;
  } catch (e) {
    return defaultExtrasState();
  }
}

function saveExtrasState() {
  try {
    localStorage.setItem(EXTRAS_KEY, JSON.stringify(extrasState));
  } catch (e) {}
  updateExtrasDockCounts();
}

function extrasTone(freq = 540, dur = 0.09, type = "triangle", vol = 0.08) {
  if (typeof soundEnabled === "undefined" || !soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur + 0.02);
  } catch (e) {}
}

function extrasToast(msg, type = "info") {
  if (typeof showToast === "function") showToast(msg, type);
}

function extrasConfetti(emojis, count = 20) {
  if (typeof launchConfetti === "function") launchConfetti(emojis, count);
}

function extrasClickSound() {
  if (typeof playBrassClick === "function") playBrassClick();
}

/* =========================================================================
   PÉTALOS SUTILES DE CEMPASÚCHIL (guiño a El Libro de la Vida)
   ========================================================================= */
function initMarigoldLayer() {
  if (document.getElementById("marigoldLayer")) return;
  const layer = document.createElement("div");
  layer.id = "marigoldLayer";
  const isSmall = window.innerWidth < 640;
  const total = isSmall ? 7 : 12;
  const glyphs = ["✿", "❀", "✽"];
  for (let i = 0; i < total; i++) {
    const p = document.createElement("span");
    p.className = "marigold-petal";
    p.textContent = glyphs[i % glyphs.length];
    p.style.color = i % 2 === 0 ? "#f29422" : "#f7b538";
    p.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
    p.style.fontSize = `${(11 + Math.random() * 7).toFixed(1)}px`;
    p.style.setProperty("--drift", `${(Math.random() * 90 - 45).toFixed(0)}px`);
    p.style.animationDuration = `${(14 + Math.random() * 14).toFixed(1)}s`;
    p.style.animationDelay = `${(-Math.random() * 18).toFixed(1)}s`;
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
}

/* =========================================================================
   RELOJ EN VIVO DESCONTANDO OCTUBRE (desde el 03/07/2026)
   ========================================================================= */
let liveClockTimer = null;

function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function getRelationshipElapsed() {
  const realNow = new Date();
  const start = new Date(2026, 6, 3, 0, 0, 0);
  if (realNow < start) {
    return { months: 0, days: 0, hours: 0, mins: 0, secs: 0, totalDays: 0 };
  }

  const octStart = new Date(2026, 9, 1, 0, 0, 0);
  const novStart = new Date(2026, 10, 1, 0, 0, 0);
  const effNow = (realNow >= octStart && realNow < novStart) ? octStart : realNow;

  let months = (effNow.getFullYear() - start.getFullYear()) * 12 + (effNow.getMonth() - start.getMonth());
  let days = effNow.getDate() - start.getDate();
  if (days < 0) {
    months -= 1;
    const prevLast = new Date(effNow.getFullYear(), effNow.getMonth(), 0).getDate();
    days += prevLast;
  }
  if (realNow >= novStart) {
    months -= 1;
  }
  if (months < 0) months = 0;

  const utcStart = Date.UTC(2026, 6, 3);
  const utcEff = Date.UTC(effNow.getFullYear(), effNow.getMonth(), effNow.getDate());
  let totalDays = Math.floor((utcEff - utcStart) / 86400000);
  if (realNow >= novStart) totalDays -= 31;
  if (totalDays < 0) totalDays = 0;

  const isPaused = realNow >= octStart && realNow < novStart;
  return {
    months,
    days,
    hours: isPaused ? 0 : realNow.getHours(),
    mins: isPaused ? 0 : realNow.getMinutes(),
    secs: isPaused ? 0 : realNow.getSeconds(),
    totalDays
  };
}

function updateLiveClock() {
  const shortEl = document.getElementById("liveClockText");
  const modalEl = document.getElementById("liveClockModalText");
  const t = getRelationshipElapsed();
  const compact = `${t.months}m ${t.days}d · ${pad2(t.hours)}:${pad2(t.mins)}:${pad2(t.secs)}`;
  if (shortEl) shortEl.textContent = compact;
  if (modalEl) {
    modalEl.textContent = `${t.months} meses, ${t.days} días, ${pad2(t.hours)}h ${pad2(t.mins)}m ${pad2(t.secs)}s`;
  }
}

window.openClockDetailModal = function () {
  extrasClickSound();
  const t = getRelationshipElapsed();
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">⏳</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Contador Oficial · Sin Octubre</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Nuestro Tiempo Juntos</h3>
      </div>
      <div class="rounded-2xl bg-[#1a3b2e] border border-[#ecd08b] p-4 space-y-1.5">
        <p id="liveClockModalText" class="font-type text-base sm:text-lg text-[#ecd08b] font-bold">
          ${t.months} meses, ${t.days} días, ${pad2(t.hours)}h ${pad2(t.mins)}m ${pad2(t.secs)}s
        </p>
        <p class="font-type text-[11px] text-[#d6bc90]">Total descontando octubre: <strong>${t.totalDays} días</strong> desde el 03/07/2026</p>
      </div>
      <p class="text-sm text-[#4a3222] leading-relaxed">
        Porque en nuestro calendario oficial <strong>octubre no cuenta</strong> (se fue de vacaciones). Todo el tiempo real bonito sigue sumando segundo a segundo contigo, Baobao ♥
      </p>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
};

/* =========================================================================
   BOTÓN S.O.S. BAOBAO (Mensajes de rescate a distancia)
   ========================================================================= */
const SOS_MESSAGES = [
  { tag: "Cuando me extrañes", texto: "Cierra los ojos 5 segundos e imagínate en nuestra placita, con Nico mirándonos y yo robándote una papa del Wendy's. Ya falta menos para volver a abrazarte fuerte." },
  { tag: "Alarma anti-«ok»", texto: "Si te dan ganas de responderme un triste «ok», respira hondo y escribe dos palabras más. Tu Niquito te lo agradece de todo corazón." },
  { tag: "Recordatorio de rulos", texto: "Dato científico comprobado: si estás teniendo un día pesado, una buena ducha (con amor a tus rulos) + una pizza de Little Caesars arreglan el 80% de los problemas." },
  { tag: "Si discutimos un poquito", texto: "Pausa oficial de tregua: te amo incluso cuando nos ponemos tercos. Ven acá con un abrazo virtual y arreglémoslo como equipo." },
  { tag: "Modo Caballero Mágico", texto: "Igual que Asta: aunque hoy no tengas ganas o estés cansado, ¡supera tus límites! Yo siempre estoy en primera fila haciendo barra por ti, bobo." },
  { tag: "Dosis de cariño", texto: "Por si tu mala memoria te hizo olvidarlo hoy: eres mi persona favorita, mi risa asegurada y la razón por la que hice toda esta locura vintage." }
];
let lastSosIdx = -1;

function nextSosItem() {
  let idx = Math.floor(Math.random() * SOS_MESSAGES.length);
  if (idx === lastSosIdx) idx = (idx + 1) % SOS_MESSAGES.length;
  lastSosIdx = idx;
  return SOS_MESSAGES[idx];
}

window.openSosModal = function (isRefresh = false) {
  extrasClickSound();
  const item = nextSosItem();
  extrasState.sosCount = (extrasState.sosCount || 0) + 1;
  saveExtrasState();
  if (isRefresh) extrasTone(660, 0.08, "sine", 0.06);
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">🆘</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Botiquín de Emergencia · ${item.tag}</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">S.O.S. Baobao</h3>
      </div>
      <div class="rounded-2xl bg-[#fffaf0] border-2 border-dashed border-[#c9a152] p-4">
        <p class="font-hand text-2xl text-[#2c1e16] leading-snug">“${item.texto}”</p>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onclick="openSosModal(true)" class="brass-btn px-4 py-2 rounded-full text-xs cursor-pointer">🔄 Otro mensaje</button>
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-full text-xs font-type border border-[#8a6829] text-[#4a3222] cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
};

/* =========================================================================
   BARRA COMPACTA DE EXTRAS (Reloj + S.O.S. + Arcade + Logros)
   ========================================================================= */
function countUnlockedAchievementsLite() {
  if (typeof computeAchievements === "function") {
    return computeAchievements().filter(a => a.done).length;
  }
  return 0;
}

function updateExtrasDockCounts() {
  const achEl = document.getElementById("dockAchCount");
  if (achEl) achEl.textContent = `${countUnlockedAchievementsLite()}/10`;
}

function injectExtrasDock() {
  if (document.getElementById("extrasDock")) return;
  const root = document.getElementById("appRoot");
  if (!root || !root.parentNode) return;

  const dock = document.createElement("div");
  dock.id = "extrasDock";
  dock.className = "extras-dock rounded-2xl px-3 py-2 mb-4 flex flex-wrap items-center justify-between gap-2";
  dock.innerHTML = `
    <button type="button" onclick="openClockDetailModal()" class="clock-pill extras-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 cursor-pointer" title="Ver detalle del contador (sin contar octubre)">
      <span class="text-xs">⏳</span>
      <span id="liveClockText" class="clock-num font-type text-[11px] sm:text-xs font-bold">--m --d · --:--:--</span>
      <span class="hidden sm:inline font-type text-[9px] text-[#d6bc90]/75">(sin oct.)</span>
    </button>
    <div class="flex flex-wrap items-center gap-1.5">
      <button type="button" onclick="openSosModal(false)" class="extras-chip inline-flex items-center gap-1 rounded-full bg-[#7a1b26] border border-[#ecd08b]/70 px-2.5 py-1 font-type text-[11px] text-[#f6ebd4] cursor-pointer">
        <span>🆘</span><span>S.O.S.</span>
      </button>
      <button type="button" onclick="openArcadeModal()" class="extras-chip inline-flex items-center gap-1 rounded-full bg-[#2b4d3e] border border-[#c9a152] px-2.5 py-1 font-type text-[11px] text-[#ecd08b] cursor-pointer">
        <span>🎮</span><span>Extras</span>
      </button>
      <button type="button" onclick="openAchievementsModal()" class="extras-chip inline-flex items-center gap-1 rounded-full bg-[#152820] border border-[#c9a152]/80 px-2.5 py-1 font-type text-[11px] text-[#ecd08b] cursor-pointer">
        <span>🏆</span><span id="dockAchCount">0/10</span>
      </button>
    </div>
  `;
  root.parentNode.insertBefore(dock, root);
  updateLiveClock();
  updateExtrasDockCounts();
}

/* =========================================================================
   RATITA COLECCIONABLE (3 escondites entre las etapas)
   ========================================================================= */
const RAT_SPOTS = {
  rat_1: {
    num: 1,
    lugar: "Puerta Inicial (Etapa 0)",
    nota: "¡Chiiip! Encontraste a la primera ratita escondida debajo del sello. Dice que le debes un abrazo a Niquito."
  },
  rat_2: {
    num: 2,
    lugar: "Revancha del Test (Etapa II)",
    nota: "¡Segunda ratita atrapada! Estaba espiando si te sabías lo del trébol de 5 hojas y los Toros Negros."
  },
  rat_3: {
    num: 3,
    lugar: "Expediente Abierto (Etapa V)",
    nota: "¡Atrapaste a la última ratita! Es oficialmente la mascota secreta de nuestra Navidad 2026."
  }
};

window.clickSecretRat = function (ratId) {
  const info = RAT_SPOTS[ratId];
  if (!info) return;
  const isNew = !extrasState.ratsFound.includes(ratId);
  if (isNew) {
    extrasState.ratsFound.push(ratId);
    saveExtrasState();
    if (typeof playSuccessChime === "function") playSuccessChime();
    extrasConfetti(["🐭", "🧀", "♥", "✨"], 18);
    extrasToast(`🐭 ¡Ratita #${info.num} atrapada! (${extrasState.ratsFound.length}/3)`, "gold");
  } else {
    extrasTone(760, 0.08, "triangle", 0.07);
  }
  const all = extrasState.ratsFound.length >= 3;
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">${all ? "👑🐭" : "🐭"}</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Ratita Coleccionable · ${extrasState.ratsFound.length}/3</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">${info.lugar}</h3>
      </div>
      <p class="text-base text-[#3b281c] leading-relaxed">${info.nota}</p>
      ${all ? `
        <div class="rounded-xl bg-[#1a3b2e] border border-[#ecd08b] p-3 font-type text-xs text-[#ecd08b]">
          🧀 ¡Colección completa (3/3)! Desbloqueaste el logro <strong>Cazador de Ratitas</strong>.
        </div>
      ` : `
        <p class="font-type text-[11px] text-[#5c4030]">Pista: revisa también las etapas 0, II y V usando los círculos de arriba.</p>
      `}
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
  if (typeof syncStageExtras === "function") syncStageExtras();
};
/* =========================================================================
   EXTRAS.JS (Parte 2 de 2) — Raspa y Gana, Básquet, Robótica, Isaac,
   Mapa de Recuerdos y Ratitas (SIN tragamonedas ni logros)
   ========================================================================= */

function replaceAchButtonWithRats() {
  const dock = document.getElementById("extrasDock");
  if (!dock) return;
  const achBtn = dock.querySelector('button[onclick="openAchievementsModal()"]');
  if (achBtn) {
    achBtn.setAttribute("onclick", "openRatsTrackerModal()");
    achBtn.title = "Ratitas escondidas (3 en total)";
    achBtn.innerHTML = `<span>🐭</span><span id="dockRatCount">${extrasState.ratsFound.length}/3</span>`;
  }
}

updateExtrasDockCounts = function () {
  const ratEl = document.getElementById("dockRatCount");
  if (ratEl) ratEl.textContent = `${extrasState.ratsFound.length}/3`;
};

window.openRatsTrackerModal = function () {
  extrasClickSound();
  const count = extrasState.ratsFound.length;
  const all = count >= 3;
  const entries = [
    { id: "rat_1", label: "Ratita #1", pista: "Escondida al pie de la Puerta Inicial (Etapa 0)." },
    { id: "rat_2", label: "Ratita #2", pista: "Escondida en La Revancha del Test (Etapa II)." },
    { id: "rat_3", label: "Ratita #3", pista: "Escondida en el Expediente Abierto (Etapa V)." }
  ];
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-4xl">${all ? "👑🐭" : "🐭"}</div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Colección Oculta</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Ratitas Escondidas (${count}/3)</h3>
      </div>
      <div class="space-y-2">
        ${entries.map(r => {
          const ok = extrasState.ratsFound.includes(r.id);
          return `
            <div class="rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 ${ok ? "bg-[#fffaf0] border-[#c9a152]" : "bg-[#ebd9b4]/55 border-[#b5925b]/50"}">
              <div>
                <div class="font-display text-sm font-bold text-[#2c1e16]">${ok ? "🐭" : "❔"} ${r.label}</div>
                <p class="font-type text-[11px] text-[#5c4030] mt-0.5">${ok ? "✓ Atrapada" : r.pista}</p>
              </div>
              ${ok ? `<button type="button" onclick="clickSecretRat('${r.id}')" class="brass-btn px-3 py-1 rounded-full text-[11px] cursor-pointer">Ver</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
};

/* =========================================================================
   MENÚ PRINCIPAL DE EXTRAS (sin tragamonedas ni logros)
   ========================================================================= */
window.openArcadeModal = function () {
  extrasClickSound();
  const cards = [
    {
      icon: "🪙",
      titulo: "Raspa y Gana",
      desc: "3 tarjetas sorpresa para raspar con el dedo o mouse.",
      status: `${extrasState.scratchRevealed.length}/3`,
      fn: "openScratchModal()"
    },
    {
      icon: "🏀",
      titulo: "Tiro Libre de Básquet",
      desc: "Acierta la zona verde y encesta 3 tiros seguidos.",
      status: extrasState.bballWon ? "✓" : `Récord ${extrasState.bballBestStreak}`,
      fn: "openBasketballModal()"
    },
    {
      icon: "🤖",
      titulo: "Circuito de Robótica",
      desc: "Gira los cables para encender el LED (bonus).",
      status: extrasState.circuitSolved ? "✓" : "Pendiente",
      fn: "openCircuitModal()"
    },
    {
      icon: "🗺️",
      titulo: "Mapa de Recuerdos",
      desc: "Toca los lugares clave con estilo grimorio.",
      status: `${extrasState.mapVisited.length}/5`,
      fn: "openMemoriesMapModal()"
    },
    {
      icon: "💣",
      titulo: "Pared Agrietada",
      desc: "Algo suena raro atrás de ese muro…",
      status: extrasState.isaacFound ? "✓" : "?",
      fn: "openIsaacWallModal()"
    },
    {
      icon: "🐭",
      titulo: "Ratitas Escondidas",
      desc: "Atrapa las 3 ratitas repartidas en el expediente.",
      status: `${extrasState.ratsFound.length}/3`,
      fn: "openRatsTrackerModal()"
    }
  ];

  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <p class="font-type text-[10px] uppercase tracking-[0.22em] text-[#7a1b26]">Sala de Juegos & Guiños</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Extras de Baobao</h3>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${cards.map(c => `
          <button type="button" onclick="${c.fn}" class="text-left rounded-2xl bg-[#fffaf0] hover:bg-[#ecd08b]/35 border border-[#b5925b] p-3.5 transition cursor-pointer flex items-start gap-3">
            <span class="text-2xl shrink-0">${c.icon}</span>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <span class="font-display text-sm font-bold text-[#2c1e16] leading-tight">${c.titulo}</span>
                <span class="font-type text-[10px] px-1.5 py-0.5 rounded bg-[#1a3b2e] text-[#ecd08b] shrink-0">${c.status}</span>
              </div>
              <p class="font-type text-[11px] text-[#5c4030] mt-1 leading-snug">${c.desc}</p>
            </div>
          </button>
        `).join("")}
      </div>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
};

/* =========================================================================
   1) TARJETAS RASPA Y GANA (3 tarjetas táctiles y con mouse)
   ========================================================================= */
const SCRATCH_CARDS = [
  {
    id: "sc_1",
    icon: "🍟",
    titulo: "Papas Extra del Wendy's",
    texto: "Vale por no robarte ni una papita… bueno, máximo dos."
  },
  {
    id: "sc_2",
    icon: "🎬",
    titulo: "Maratón de Pelis + Nico",
    texto: "El Libro de la Vida o Como caído del cielo, abrazados y sin celular."
  },
  {
    id: "sc_3",
    icon: "🫂",
    titulo: "Beso + Perdón Exprés",
    texto: "Si un día dices «ok» sin querer, este raspadito te salva."
  }
];

function paintScratchFoil(canvas, label) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(220, Math.round(rect.width || 280));
  const h = Math.max(100, Math.round(rect.height || 112));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#b8964e");
  grad.addColorStop(0.5, "#ebd08b");
  grad.addColorStop(1, "#8c6927");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(44, 30, 22, 0.28)";
  for (let x = -h; x < w + h; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 8, 0);
    ctx.lineTo(x - h + 8, h);
    ctx.lineTo(x - h, h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#2c1e16";
  ctx.font = "bold 13px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, w / 2, h / 2);
}

function getScratchRatio(canvas) {
  const ctx = canvas.getContext("2d");
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  let clear = 0;
  let total = 0;
  for (let y = 0; y < canvas.height; y += 8) {
    for (let x = 0; x < canvas.width; x += 8) {
      total++;
      if (data[(y * canvas.width + x) * 4 + 3] < 40) clear++;
    }
  }
  return total ? clear / total : 0;
}

function markScratchRevealed(cardId, canvas) {
  if (canvas) canvas.classList.add("revealed");
  if (!extrasState.scratchRevealed.includes(cardId)) {
    extrasState.scratchRevealed.push(cardId);
    saveExtrasState();
    if (typeof playSuccessChime === "function") playSuccessChime();
    extrasConfetti(["✨", "♥", "🪙", "🎄"], 16);
    extrasToast(`🪙 ¡Raspaste premio ${extrasState.scratchRevealed.length}/3!`, "gold");
  }
  const badge = document.getElementById(`scStatus_${cardId}`);
  if (badge) badge.textContent = "✓ Revelada";
}

function attachScratchEvents(canvas, cardId) {
  let drawing = false;
  let strokes = 0;
  const ctx = canvas.getContext("2d");

  const scratchAt = (ev) => {
    const rect = canvas.getBoundingClientRect();
    const x = (ev.clientX - rect.left) * (canvas.width / rect.width);
    const y = (ev.clientY - rect.top) * (canvas.height / rect.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    strokes++;
    if (strokes % 8 === 0 && getScratchRatio(canvas) >= 0.42) {
      markScratchRevealed(cardId, canvas);
    }
  };

  canvas.addEventListener("pointerdown", (ev) => {
    drawing = true;
    canvas.setPointerCapture(ev.pointerId);
    scratchAt(ev);
  });
  canvas.addEventListener("pointermove", (ev) => {
    if (!drawing) return;
    scratchAt(ev);
  });
  const end = () => {
    if (!drawing) return;
    drawing = false;
    if (getScratchRatio(canvas) >= 0.42) {
      markScratchRevealed(cardId, canvas);
    }
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
}

window.revealScratchDirect = function (cardId) {
  const cv = document.getElementById(`scCanvas_${cardId}`);
  markScratchRevealed(cardId, cv);
};

window.openScratchModal = function () {
  extrasClickSound();
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Bonus Táctil</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Raspa y Gana</h3>
        <p class="font-type text-xs text-[#5c4030] mt-1">Pasa el dedo o el mouse por la lámina dorada.</p>
      </div>
      <div class="space-y-3">
        ${SCRATCH_CARDS.map((c, idx) => {
          const done = extrasState.scratchRevealed.includes(c.id);
          return `
            <div class="space-y-1">
              <div class="flex items-center justify-between text-[11px] font-type text-[#5c4030]">
                <span>Tarjeta #${idx + 1}</span>
                <div class="flex items-center gap-2">
                  <span id="scStatus_${c.id}" class="${done ? "text-[#1a3b2e] font-bold" : ""}">${done ? "✓ Revelada" : "Sin raspar"}</span>
                  ${!done ? `<button type="button" onclick="revealScratchDirect('${c.id}')" class="underline cursor-pointer">Revelar</button>` : ""}
                </div>
              </div>
              <div class="scratch-wrap">
                <div class="scratch-prize">
                  <span class="text-xl">${c.icon}</span>
                  <div class="font-display text-sm font-bold text-[#7a1b26]">${c.titulo}</div>
                  <p class="font-type text-[11px] text-[#3b281c] leading-snug mt-0.5">${c.texto}</p>
                </div>
                <canvas id="scCanvas_${c.id}" class="scratch-canvas ${done ? "revealed" : ""}"></canvas>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <div class="flex items-center justify-between pt-1">
        <button type="button" onclick="openArcadeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">← Extras</button>
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);

  requestAnimationFrame(() => {
    SCRATCH_CARDS.forEach((c) => {
      if (extrasState.scratchRevealed.includes(c.id)) return;
      const cv = document.getElementById(`scCanvas_${c.id}`);
      if (!cv) return;
      paintScratchFoil(cv, "✦ RASPA AQUÍ ✦");
      attachScratchEvents(cv, c.id);
    });
  });
};

/* =========================================================================
   2) TIRO LIBRE DE BÁSQUET (Encesta 3 tiros)
   ========================================================================= */
let bballRaf = null;
let bballPos = 10;
let bballDir = 1;
let bballStreak = 0;
let bballBusy = false;

function bballZoneForStreak(streak) {
  const width = streak === 0 ? 28 : streak === 1 ? 22 : 18;
  const start = 50 - width / 2;
  return { start, width };
}

function stopBballLoop() {
  if (bballRaf) {
    cancelAnimationFrame(bballRaf);
    bballRaf = null;
  }
}

function runBballLoop() {
  const cursor = document.getElementById("bballCursor");
  if (!cursor) {
    stopBballLoop();
    return;
  }
  if (!bballBusy) {
    const speed = 1.35 + Math.min(bballStreak, 3) * 0.35;
    bballPos += bballDir * speed;
    if (bballPos >= 96) { bballPos = 96; bballDir = -1; }
    if (bballPos <= 4) { bballPos = 4; bballDir = 1; }
    cursor.style.left = `${bballPos}%`;
  }
  bballRaf = requestAnimationFrame(runBballLoop);
}

window.shootBasketball = function () {
  if (bballBusy) return;
  const ball = document.getElementById("bballActor");
  const msg = document.getElementById("bballMsg");
  const zone = bballZoneForStreak(bballStreak);
  const hit = bballPos >= zone.start && bballPos <= zone.start + zone.width;
  bballBusy = true;

  if (ball) {
    ball.classList.remove("shot-swish", "shot-miss");
    void ball.offsetWidth;
    ball.classList.add(hit ? "shot-swish" : "shot-miss");
  }

  if (hit) {
    bballStreak++;
    extrasState.bballWins = (extrasState.bballWins || 0) + 1;
    if (bballStreak > (extrasState.bballBestStreak || 0)) {
      extrasState.bballBestStreak = bballStreak;
    }
    extrasTone(740, 0.12, "triangle", 0.09);
    if (msg) msg.textContent = bballStreak >= 3 ? "🔥 ¡CANASTA! ¡Racha de 3 completada!" : `✅ ¡Adentro! Racha actual: ${bballStreak}/3`;
    if (bballStreak >= 3) {
      extrasState.bballWon = true;
      if (typeof playSuccessChime === "function") playSuccessChime();
      extrasConfetti(["🏀", "🔥", "♥", "✨"], 24);
      extrasToast("🏀 ¡3 encestes seguidos, MVP!", "gold");
    }
    saveExtrasState();
  } else {
    bballStreak = 0;
    if (typeof playErrorWood === "function") playErrorWood();
    if (msg) msg.textContent = "💨 ¡Aro y afuera! Intenta frenar dentro de la zona verde.";
  }

  setTimeout(() => {
    const streakEl = document.getElementById("bballStreakText");
    const bestEl = document.getElementById("bballBestText");
    const zEl = document.getElementById("bballZone");
    const newZone = bballZoneForStreak(Math.min(bballStreak, 2));
    if (streakEl) streakEl.textContent = `${bballStreak}/3`;
    if (bestEl) bestEl.textContent = `${extrasState.bballBestStreak}`;
    if (zEl) {
      zEl.style.left = `${newZone.start}%`;
      zEl.style.width = `${newZone.width}%`;
    }
    if (ball) ball.classList.remove("shot-swish", "shot-miss");
    bballBusy = false;
  }, 840);
};

window.openBasketballModal = function () {
  extrasClickSound();
  stopBballLoop();
  bballStreak = 0;
  bballBusy = false;
  bballPos = 12;
  bballDir = 1;
  const z = bballZoneForStreak(0);
  openModal(`
    <div class="space-y-4 text-center">
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Minijuego · Básquet</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Tiro Libre</h3>
        <p class="font-type text-xs text-[#5c4030] mt-0.5">Toca <strong>Lanzar</strong> justo en la zona verde. Meta: 3 seguidos.</p>
      </div>
      <div class="flex justify-center gap-4 font-type text-xs text-[#3b281c]">
        <span>Racha: <strong id="bballStreakText">0/3</strong></span>
        <span>Mejor: <strong id="bballBestText">${extrasState.bballBestStreak}</strong></span>
        <span>${extrasState.bballWon ? "✓ Logrado" : ""}</span>
      </div>
      <div class="hoop-stage cursor-pointer" onclick="shootBasketball()">
        <div class="hoop-backboard"></div>
        <div class="hoop-rim"></div>
        <div class="hoop-net"></div>
        <div id="bballActor" class="bball-actor">🏀</div>
      </div>
      <div class="power-track">
        <div id="bballZone" class="power-zone" style="left:${z.start}%; width:${z.width}%;"></div>
        <div id="bballCursor" class="power-cursor" style="left:12%;"></div>
      </div>
      <p id="bballMsg" class="font-type text-xs text-[#4a3222] min-h-[18px]">¡Prepárate y lanza!</p>
      <button type="button" onclick="shootBasketball()" class="wax-btn w-full py-3 rounded-full font-display text-base font-bold cursor-pointer">
        🏀 ¡LANZAR!
      </button>
      <div class="flex items-center justify-between pt-1">
        <button type="button" onclick="openArcadeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">← Extras</button>
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
  runBballLoop();
};

/* =========================================================================
   3) CIRCUITO DE ROBÓTICA (3×3 girar cables hasta prender el LED)
   ========================================================================= */
const CIRCUIT_BASE = [
  { type: "L", rot: 0 }, // 0 (resuelto en 2: izq->abajo)
  { type: "L", rot: 3 }, // 1 (resuelto en 1: der->abajo)
  { type: "L", rot: 1 }, // 2 (resuelto en 2: izq->abajo)
  { type: "L", rot: 2 }, // 3 (resuelto en 0: arriba->der)
  { type: "L", rot: 1 }, // 4 (resuelto en 3: izq->arriba)
  { type: "I", rot: 0 }, // 5 (resuelto en 1: vertical)
  { type: "L", rot: 1 }, // 6 (señuelo)
  { type: "I", rot: 0 }, // 7 (señuelo)
  { type: "L", rot: 2 }  // 8 (resuelto en 0: arriba->der hacia LED)
];
let circuitTiles = CIRCUIT_BASE.map(t => ({ type: t.type, rot: t.rot, deg: t.rot * 90 }));

function tilePorts(tile) {
  const base = tile.type === "I" ? [1, 3] : [0, 1];
  return base.map(d => (d + tile.rot) % 4);
}

function evaluateCircuit() {
  const powered = new Set();
  const q = [];
  if (tilePorts(circuitTiles[0]).includes(3)) {
    powered.add(0);
    q.push(0);
  }
  const dirs = [
    { dr: -1, dc: 0, opp: 2 },
    { dr: 0, dc: 1, opp: 3 },
    { dr: 1, dc: 0, opp: 0 },
    { dr: 0, dc: -1, opp: 1 }
  ];
  while (q.length) {
    const idx = q.shift();
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    for (const d of tilePorts(circuitTiles[idx])) {
      const nr = r + dirs[d].dr;
      const nc = c + dirs[d].dc;
      if (nr < 0 || nr > 2 || nc < 0 || nc > 2) continue;
      const nIdx = nr * 3 + nc;
      if (powered.has(nIdx)) continue;
      if (tilePorts(circuitTiles[nIdx]).includes(dirs[d].opp)) {
        powered.add(nIdx);
        q.push(nIdx);
      }
    }
  }
  const solved = powered.has(8) && tilePorts(circuitTiles[8]).includes(1);
  return { powered, solved };
}

function renderCircuitModal() {
  const { powered, solved } = evaluateCircuit();
  if (solved && !extrasState.circuitSolved) {
    extrasState.circuitSolved = true;
    saveExtrasState();
    if (typeof playSuccessChime === "function") playSuccessChime();
    extrasConfetti(["🤖", "💡", "⚡", "✨"], 20);
    extrasToast("🤖 ¡LED encendido! Circuito completado.", "gold");
  }

  openModal(`
    <div class="space-y-4 text-center">
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Bonus · Robótica</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Conecta el LED</h3>
        <p class="font-type text-xs text-[#5c4030] mt-0.5">Toca cada pieza para girarla y llevar energía desde <strong>⚡</strong> (izq. arriba) hasta <strong>💡</strong> (der. abajo).</p>
      </div>
      <div class="flex items-center justify-between max-w-[262px] mx-auto font-type text-[11px] text-[#1a3b2e]">
        <span>⚡ Entrada (izq. fila 1)</span>
        <span class="circuit-led ${solved ? "lit" : ""} text-xl">${solved ? "💡" : "🔌"}</span>
      </div>
      <div class="circuit-grid">
        ${circuitTiles.map((t, i) => {
          const isOn = powered.has(i);
          const stroke = isOn ? "#6ee7b7" : "#c9a152";
          const shape = t.type === "I"
            ? `<line x1="0" y1="30" x2="60" y2="30" stroke="${stroke}" stroke-width="10" stroke-linecap="round"/>`
            : `<path d="M 30 0 L 30 30 L 60 30" fill="none" stroke="${stroke}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
          return `
            <button type="button" onclick="rotateCircuitTile(${i})" class="circuit-tile ${isOn ? "powered" : ""}" aria-label="Cable ${i + 1}">
              <svg viewBox="0 0 60 60" style="transform: rotate(${t.deg}deg);">
                ${shape}
                <circle cx="30" cy="30" r="4" fill="${isOn ? "#fde68a" : "#2e241b"}"/>
              </svg>
            </button>
          `;
        }).join("")}
      </div>
      ${solved ? `
        <div class="rounded-xl bg-[#1a3b2e] border border-[#6ee7b7] p-3 font-type text-xs text-[#ecd08b]">
          💡 ¡Circuito energizado! Nivel ingeniero aprobado por Nico.
        </div>
      ` : `
        <button type="button" onclick="resetCircuitGame()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">↺ Reiniciar cables</button>
      `}
      <div class="flex items-center justify-between pt-1">
        <button type="button" onclick="openArcadeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">← Extras</button>
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

window.rotateCircuitTile = function (idx) {
  extrasClickSound();
  circuitTiles[idx].rot = (circuitTiles[idx].rot + 1) % 4;
  circuitTiles[idx].deg += 90;
  renderCircuitModal();
};

window.resetCircuitGame = function () {
  extrasClickSound();
  circuitTiles = CIRCUIT_BASE.map(t => ({ type: t.type, rot: t.rot, deg: t.rot * 90 }));
  renderCircuitModal();
};

window.openCircuitModal = function () {
  extrasClickSound();
  renderCircuitModal();
};

/* =========================================================================
   4) SALA SECRETA DE THE BINDING OF ISAAC (Pared agrietada + bomba)
   ========================================================================= */
window.openIsaacWallModal = function () {
  extrasClickSound();
  if (extrasState.isaacFound) {
    renderIsaacRoom();
    return;
  }
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">🧱</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Hallazgo Sospechoso</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Pared Agrietada</h3>
      </div>
      <p class="text-base text-[#3b281c] leading-relaxed">
        Si jugaste <em>The Binding of Isaac</em>, ya sabes exactamente qué hacer con esa grieta en el muro…
      </p>
      <button type="button" onclick="bombIsaacWall()" class="wax-btn px-6 py-3 rounded-full font-display text-base font-bold cursor-pointer">
        💣 Colocar Bomba
      </button>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
};

window.bombIsaacWall = function () {
  extrasTone(95, 0.28, "sawtooth", 0.14);
  extrasConfetti(["💥", "🪨", "✨", "♥"], 22);
  extrasState.isaacFound = true;
  saveExtrasState();
  setTimeout(() => {
    if (typeof playSuccessChime === "function") playSuccessChime();
    renderIsaacRoom();
  }, 320);
};

function renderIsaacRoom() {
  openModal(`
    <div class="space-y-4 text-center">
      <div class="isaac-room space-y-3">
        <p class="font-type text-[10px] uppercase tracking-[0.22em] text-[#ecd08b]">★ Secret Room Descubierta ★</p>
        <div class="isaac-item-float text-5xl">💖</div>
        <h3 class="font-display text-2xl font-bold text-[#f6ebd4]">Corazón de Baobao</h3>
        <p class="font-type text-xs text-[#ecd08b]">Calidad 4 · «+∞ Amor · Inmunidad a los "ok" secos»</p>
        <p class="text-sm text-[#d6bc90] leading-relaxed max-w-sm mx-auto">
          En vez de una moneda o un centavo, en esta sala secreta había un ítem sagrado guardado solo para ti. Recógelo con cariño ♥
        </p>
      </div>
      <div class="flex items-center justify-between pt-1">
        <button type="button" onclick="openArcadeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">← Extras</button>
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Guardar ítem</button>
      </div>
    </div>
  `);
}

/* =========================================================================
   5) MAPA DE NUESTROS RECUERDOS (Estilo grimorio Black Clover / pergamino)
   ========================================================================= */
const MAP_PINS = [
  { id: "m_metro", x: 18, y: 66, icon: "🚇", titulo: "Ruta L4 → L4A → L2", nota: "Las líneas que nos acercaban siempre (con sueño pero felices) para llegar a vernos." },
  { id: "m_food", x: 38, y: 32, icon: "🍕", titulo: "Little Caesars & Wendy's", nota: "El punto oficial del combo sagrado: pizza de siempre y las papas que no se negocian." },
  { id: "m_plaza", x: 56, y: 64, icon: "🌿", titulo: "Nuestra Placita (El Nidito)", nota: "Donde hubo picnic, risas eternas y el reloj parecía ir más despacito." },
  { id: "m_hp", x: 74, y: 28, icon: "⚡", titulo: "Expo Harry Potter", nota: "Una salida inolvidable donde hasta la magia quedó chica al lado tuyo." },
  { id: "m_nico", x: 85, y: 68, icon: "🧸", titulo: "Cuartel de Nicolás (Nico)", nota: "Nuestro hijo de peluche vigilando el mapa desde arriba con cara de serio." }
];

let selectedMapPinId = null;

function renderMemoriesMapModal() {
  const active = MAP_PINS.find(p => p.id === selectedMapPinId) || null;
  const allVisited = extrasState.mapVisited.length >= MAP_PINS.length;
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Grimorio · Travesura Mágica</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Mapa de Nuestros Recuerdos</h3>
        <p class="font-type text-xs text-[#5c4030] mt-0.5">Toca cada sello (${extrasState.mapVisited.length}/${MAP_PINS.length} visitados).</p>
      </div>

      <div class="map-parchment">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="w-full h-full pointer-events-none">
          <path d="M 18 66 Q 28 48 38 32 T 56 64 T 74 28 T 85 68" fill="none" stroke="#7a1b26" stroke-width="1.2" stroke-dasharray="2.5 2.5" opacity="0.65"/>
        </svg>
        ${MAP_PINS.map(p => {
          const seen = extrasState.mapVisited.includes(p.id);
          return `<button type="button" onclick="tapMapPin('${p.id}')" class="map-pin ${seen ? "visited" : ""}" style="left:${p.x}%; top:${p.y}%;" title="${p.titulo}">${p.icon}</button>`;
        }).join("")}
      </div>

      <div class="rounded-xl bg-[#fffaf0] border border-[#c9a152] p-3.5 text-center min-h-[76px] flex flex-col justify-center">
        ${active ? `
          <div class="font-display text-base font-bold text-[#7a1b26]">${active.icon} ${active.titulo}</div>
          <p class="text-sm text-[#3b281c] mt-1 leading-snug">${active.nota}</p>
        ` : `
          <p class="font-type text-xs text-[#5c4030]">“Juro solemnemente que nuestras ganas de vernos nunca terminan.” — Toca un ícono.</p>
        `}
      </div>

      ${allVisited ? `
        <div class="rounded-xl bg-[#1a3b2e] border border-[#ecd08b] p-2.5 text-center font-type text-xs text-[#ecd08b]">
          🍀 ¡Grimorio de recuerdos completado (5/5)!
        </div>
      ` : ""}

      <div class="flex items-center justify-between pt-1">
        <button type="button" onclick="openArcadeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">← Extras</button>
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

window.tapMapPin = function (pinId) {
  extrasClickSound();
  selectedMapPinId = pinId;
  if (!extrasState.mapVisited.includes(pinId)) {
    extrasState.mapVisited.push(pinId);
    saveExtrasState();
    if (extrasState.mapVisited.length === MAP_PINS.length) {
      extrasConfetti(["🍀", "🗺️", "♥", "✨"], 20);
      extrasToast("🍀 ¡Mapa de Recuerdos completo!", "gold");
    }
  }
  renderMemoriesMapModal();
};

window.openMemoriesMapModal = function () {
  extrasClickSound();
  renderMemoriesMapModal();
};

/* =========================================================================
   INYECCIÓN AUTOMÁTICA DE RATITAS (Etapas 0, II, V) Y PARED ISAAC (I, IV)
   ========================================================================= */
let isSyncingExtras = false;

function syncStageExtras() {
  if (isSyncingExtras) return;
  const root = document.getElementById("appRoot");
  if (!root || typeof state === "undefined") return;
  const stage = state.stage;
  if (root.querySelector(`[data-stage-extras="${stage}"]`)) return;

  const ratId = stage === 0 ? "rat_1" : stage === 2 ? "rat_2" : stage === 5 ? "rat_3" : null;
  const showWall = stage === 1 || stage === 4;
  if (!ratId && !showWall) return;

  isSyncingExtras = true;
  const row = document.createElement("div");
  row.setAttribute("data-stage-extras", String(stage));
  row.className = "mt-4 flex items-center justify-between gap-2 px-2 max-w-2xl mx-auto";

  const leftHtml = showWall
    ? `<button type="button" onclick="openIsaacWallModal()" class="cracked-wall-btn font-type" title="¿Una grieta en el muro?"><span>${extrasState.isaacFound ? "💖" : "🧱"}</span><span>${extrasState.isaacFound ? "Sala secreta abierta" : "Pared agrietada…"}</span></button>`
    : `<span></span>`;

  const rightHtml = ratId
    ? `<button type="button" onclick="clickSecretRat('${ratId}')" class="secret-rat-btn" title="¿Una ratita?" aria-label="Ratita escondida">${extrasState.ratsFound.includes(ratId) ? "✓" : "🐭"}</button>`
    : `<span></span>`;

  row.innerHTML = leftHtml + rightHtml;
  root.appendChild(row);
  isSyncingExtras = false;
}

/* =========================================================================
   ARRANQUE SEGURO (sin pisar window.onload de core.js)
   ========================================================================= */
function initExtras() {
  initMarigoldLayer();
  injectExtrasDock();
  replaceAchButtonWithRats();
  updateExtrasDockCounts();
  updateLiveClock();
  if (!liveClockTimer) {
    liveClockTimer = setInterval(updateLiveClock, 1000);
  }
  syncStageExtras();

  const root = document.getElementById("appRoot");
  if (root && typeof MutationObserver !== "undefined") {
    const obs = new MutationObserver(() => {
      if (!isSyncingExtras) syncStageExtras();
    });
    obs.observe(root, { childList: true });
  }
}

window.addEventListener("load", initExtras);