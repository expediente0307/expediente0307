/* =========================================================================
   ESTADO GLOBAL + PERSISTENCIA EN localStorage (con migración desde v3)
   ========================================================================= */
const STORAGE_KEY = "expediente_0307_baobao_v4";
const LEGACY_STORAGE_KEY = "expediente_0307_baobao_v3";
const defaultState = () => ({
  stage: 0,
  maxStage: 0,
  clues: [],
  // Stage 1
  deskViewed: [],
  hasBrassKey: false,
  drawerUnlocked: false,
  // Stage 2
  quizIndex: 0,
  quizDone: false,
  // Stage 3
  caesarShift: 0,
  caesarAuto: false,
  caesarSolved: false,
  morseSolved: false,
  // Stage 4 (clave de 5 dígitos: 4-3-6-9-5)
  timelineOrder: [3, 0, 5, 2, 4, 1],
  timelineSolved: false,
  dials: [0, 0, 0, 0, 0],
  vaultSolved: false,
  // Stage 5
  sealBroken: false,
  redeemedCoupons: [],
  secretUnlocked: false,
  // Extras
  puzzleSolved: false,
  heardFigures: [],
  // 8 Secretos / Guiños ocultos
  secretsFound: [],
  nicoPets: 0,
  fiestaUnlocked: false
});

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = { ...defaultState(), ...JSON.parse(raw) };
    if (!Array.isArray(parsed.dials) || parsed.dials.length !== 5) {
      parsed.dials = [0, 0, 0, 0, 0];
      parsed.vaultSolved = false;
    }
    if (!Array.isArray(parsed.heardFigures)) parsed.heardFigures = [];
    if (!Array.isArray(parsed.secretsFound)) parsed.secretsFound = [];
    if (parsed.secretUnlocked && !parsed.secretsFound.includes("clover_hushushus")) {
      parsed.secretsFound.push("clover_hushushus");
    }
    if (parsed.fiestaUnlocked && !parsed.secretsFound.includes("fiesta_fecha")) {
      parsed.secretsFound.push("fiesta_fecha");
    }
    return parsed;
  } catch (e) {
    return defaultState();
  }
}
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function addClue(id, label, icon = "🔖") {
  if (!state.clues.some(c => c.id === id)) {
    state.clues.push({ id, label, icon });
    saveState();
    renderInventory();
    showToast(`Pista guardada: ${label}`, "gold");
  }
}

function hasClue(id) {
  return state.clues.some(c => c.id === id);
}

function extractSpotifyTrackId(url) {
  if (!url || !url.includes("open.spotify.com/")) return "";
  const match = url.match(/track\/([a-zA-Z0-9]+)/);
  return match ? match[1] : "";
}

function normalizeText(str) {
  return (str || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* =========================================================================
   SISTEMA DE SECRETOS / GUIÑOS OCULTOS (8 totales + Confeti + Diario)
   ========================================================================= */
function launchConfetti(emojis = ["♥", "✦", "🍀", "🎄", "✨"], count = 24) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "confetti-particle";
    el.textContent = emojis[i % emojis.length];
    const startX = Math.random() * w * 0.9 + w * 0.05;
    const startY = h * (0.08 + Math.random() * 0.25);
    const dxMid = (Math.random() - 0.5) * 140;
    const dyMid = -40 - Math.random() * 75;
    const dxEnd = (Math.random() - 0.5) * 260;
    const dyEnd = h * (0.55 + Math.random() * 0.4);
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    el.style.setProperty("--dx-mid", `${dxMid}px`);
    el.style.setProperty("--dy-mid", `${dyMid}px`);
    el.style.setProperty("--dx-end", `${dxEnd}px`);
    el.style.setProperty("--dy-end", `${dyEnd}px`);
    el.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2900);
  }
}

function updateSecretsBadge() {
  const btn = document.getElementById("secretsDiaryBtn");
  const cnt = document.getElementById("secretsDiaryCount");
  if (!btn || !cnt) return;
  const n = state.secretsFound.length;
  const total = REGALO_CONFIG.secretos.length;
  cnt.textContent = `${n}/${total}`;
  if (n > 0) {
    btn.classList.remove("hidden");
    btn.classList.add("inline-flex");
  } else {
    btn.classList.add("hidden");
    btn.classList.remove("inline-flex");
  }
}

function registerSecret(id, toastMsg, confettiEmojis) {
  const isNew = !state.secretsFound.includes(id);
  if (isNew) {
    state.secretsFound.push(id);
    saveState();
    updateSecretsBadge();
    playSuccessChime();
    launchConfetti(confettiEmojis || ["✦", "♥", "🍀", "✨"], 22);
    const total = REGALO_CONFIG.secretos.length;
    showToast(`${toastMsg} (${state.secretsFound.length}/${total})`, "gold");
    if (state.secretsFound.length === total) {
      setTimeout(() => {
        launchConfetti(["🏆", "♥", "🍕", "🍟", "🧸", "🍀", "✦"], 34);
        showToast("🏆 ¡Descubriste los 8 secretos! Revisa el sello ✦ abajo.", "gold");
      }, 900);
    }
  }
  return isNew;
}

function openSecretContent(id) {
  if (id === "clover_hushushus") showPostdataModal();
  else if (id === "badge_0307") showBadge0307Modal();
  else if (id === "nico_mimos") showNicoCertificateModal();
  else if (id === "bolsillo_secreto") showBackpackSecretModal();
  else if (id === "coffee_ring") showCoffeeRingModal();
  else if (id === "vinyl_side_b") showVinylSideBModal();
  else if (id === "shooting_star") showShootingStarModal();
  else if (id === "fiesta_fecha") showFiestaModal();
}

window.reopenSecret = function (id) {
  playPaperRustle();
  openSecretContent(id);
};

window.openSecretsDiary = function () {
  playBrassClick();
  const foundCount = state.secretsFound.length;
  const total = REGALO_CONFIG.secretos.length;
  const allFound = foundCount >= total;
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <p class="font-type text-[10px] uppercase tracking-[0.22em] text-[#7a1b26]">Archivo Paralelo</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Diario de Guiños Ocultos</h3>
        <p class="font-type text-xs text-[#5c4030] mt-1">Descubiertos: <strong>${foundCount} de ${total}</strong></p>
      </div>

      ${allFound ? `
        <div class="rounded-2xl bg-[#1a3b2e] border-2 border-[#ecd08b] p-4 text-center space-y-2">
          <div class="text-3xl">🏆</div>
          <p class="font-display text-lg font-bold text-[#ecd08b]">Maestro Detective de Niquito</p>
          <p class="text-sm text-[#f6ebd4] leading-snug">${REGALO_CONFIG.mensajeTodosSecretos}</p>
          <button type="button" onclick="launchConfetti(['🏆','♥','🍕','🍟','🧸','🍀','✦'], 32)" class="brass-btn px-4 py-1.5 rounded-full text-xs cursor-pointer mt-1">¡Lanzar lluvia de confeti!</button>
        </div>
      ` : ''}

      <div class="space-y-2">
        ${REGALO_CONFIG.secretos.map(s => {
          const found = state.secretsFound.includes(s.id);
          return `
            <div class="rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 ${found ? 'bg-[#fffaf0] border-[#c9a152]' : 'bg-[#ebd9b4]/55 border-[#b5925b]/50'}">
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-base">${found ? s.icon : '🔒'}</span>
                  <span class="font-display text-sm font-bold ${found ? 'text-[#2c1e16]' : 'text-[#5c4030]'}">${found ? s.titulo : 'Secreto sin descubrir'}</span>
                </div>
                <p class="font-type text-[11px] ${found ? 'text-[#1a3b2e]' : 'text-[#5c4030]/85'} mt-0.5 leading-snug">${found ? '✓ Encontrado' : s.pista}</p>
              </div>
              ${found ? `<button type="button" onclick="reopenSecret('${s.id}')" class="brass-btn px-3 py-1 rounded-full text-[11px] shrink-0 cursor-pointer">Ver</button>` : ''}
            </div>
          `;
        }).join("")}
      </div>

      <div class="text-right pt-1">
        <button type="button" onclick="closeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
};

document.getElementById("secretsDiaryBtn").addEventListener("click", window.openSecretsDiary);

/* ---------- Secreto #2: Medallón "03" (7 toques = 03/07) ---------- */
let badge03Taps = 0;
let badge03ResetTimer = null;
document.getElementById("badge03Btn").addEventListener("click", () => {
  const btn = document.getElementById("badge03Btn");
  btn.classList.remove("badge-glow");
  void btn.offsetWidth;
  btn.classList.add("badge-glow");

  badge03Taps++;
  clearTimeout(badge03ResetTimer);
  badge03ResetTimer = setTimeout(() => { badge03Taps = 0; }, 4500);

  // Subtle rising musical chime while tapping 1..6
  if (soundEnabled) {
    try {
      const ctx = getAudioCtx();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(380 + badge03Taps * 65, ctx.currentTime);
      g.gain.setValueAtTime(0.08, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  }

  if (badge03Taps >= 7) {
    badge03Taps = 0;
    registerSecret("badge_0307", "⚡ ¡Hechizo 03/07 desbloqueado!", ["⚡", "✦", "♥", "🦉"]);
    showBadge0307Modal();
  } else if (badge03Taps === 3) {
    showToast("¿Tocando el 03? Sigue hasta el mes de nuestro aniversario 👀", "info");
  }
});

function showBadge0307Modal() {
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">⚡</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Secreto N.° 2 · 03 + 07</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">¡Lumos Corazonus!</h3>
      </div>
      <p class="text-lg text-[#3b281c] leading-relaxed">
        Tocaste el <strong>03</strong> siete veces… ¿andabas haciéndole clic a todo como en <em>Rusty Lake</em>, bobo? 👀
      </p>
      <div class="rounded-xl bg-[#1a3b2e] text-[#f6ebd4] p-4 font-type text-xs leading-relaxed space-y-1.5">
        <p class="text-[#ecd08b]">✦ Registro mágico de Hogwarts & Niquito ✦</p>
        <p>Confirmado: desde el <strong>03/07</strong> dejaste encendido el hechizo más bonito en mi corazón (y ni toda la expo de Harry Potter le gana a una tarde contigo en el nidito).</p>
      </div>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* ---------- Secreto #3: 5 Mimos a Nicolás (Nico) ---------- */
function showNicoCertificateModal() {
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">🧸</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Certificado Oficial Familiar</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Papá del Año: ${REGALO_CONFIG.para}</h3>
      </div>
      <div class="rounded-2xl bg-[#fffaf0] border-2 border-dashed border-[#8a6829] p-4 space-y-2 text-[#2c1e16]">
        <p class="font-hand text-2xl text-[#7a1b26]">“¡Papá me dio 5 mimos seguidos!”</p>
        <p class="text-sm leading-relaxed">
          Por medio del presente documento, <strong>Nicolás («Nico»)</strong> certifica que su papá tiene corazón blandito y le susurra un secreto de mamá <strong>${REGALO_CONFIG.de}</strong>:
        </p>
        <p class="font-type text-xs text-[#1a3b2e] bg-[#ebd9b4]/70 rounded-lg px-3 py-2">
          «Dice que cuando te ríes le gustas más que las papas del Wendy's… y eso ya es mucho decir.»
        </p>
      </div>
      <p class="font-type text-[10px] text-[#5c4030]">Firma con huella de patita: 🐾 Nico · Custodia 100% compartida</p>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* ---------- Secreto #4: Doble Fondo de la Mochila (3 toques) ---------- */
let backpackTaps = 0;
let backpackTimer = null;
document.getElementById("backpackBtn").addEventListener("click", () => {
  playBrassClick();
  backpackTaps++;
  clearTimeout(backpackTimer);
  backpackTimer = setTimeout(() => { backpackTaps = 0; }, 3500);
  if (backpackTaps >= 3) {
    backpackTaps = 0;
    registerSecret("bolsillo_secreto", "🎒 ¡Encontraste el doble fondo de la mochila!", ["🎒", "🎂", "♥", "📝"]);
    showBackpackSecretModal();
  }
});

function showBackpackSecretModal() {
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-4xl">🎒</div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Nota arrugada en el forro</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Doble Fondo del Bolsillo</h3>
      </div>
      <div class="rounded-xl bg-[#fffaf0] border border-[#b5925b] p-4 font-type text-xs space-y-2.5 text-[#2c1e16]">
        <p class="font-bold text-[#7a1b26] text-center">*** APUNTES ANTI-MALA-MEMORIA ***</p>
        <p>• <strong>02/09:</strong> Nació el bobo más tierno del planeta (¡tú, Baobao!).</p>
        <p>• <strong>08/03:</strong> Nació tu Niquito (no se te olvide el regalo, ah 💅).</p>
        <p>• <strong>Exponiendo Infieles (Bonus):</strong> 100% confirmado que Niquito te quiere aunque te arranques al baño con el celu y respondas «ok».</p>
      </div>
      <p class="text-sm italic text-center text-[#5c4030]">Tip: prueba teclear <strong>rusty</strong>, <strong>ok</strong> o <strong>pizza</strong> fuera de los cuadros si estás en PC 👀</p>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Volver a guardar</button>
      </div>
    </div>
  `);
}

/* ---------- Secreto #5: Mancha de Café en el Escritorio (Etapa I) ---------- */
window.openCoffeeRingSecret = function () {
  registerSecret("coffee_ring", "☕ ¡Nota escondida bajo la taza de café!", ["☕", "🍕", "🍟", "🚇"]);
  showCoffeeRingModal();
};

function showCoffeeRingModal() {
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-4xl">☕</div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Hallazgo bajo el posavasos</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Tour Sagrado L4 → L4A → L2</h3>
      </div>
      <div class="rounded-xl bg-[#1a3b2e] text-[#f6ebd4] p-4 font-type text-xs space-y-2 leading-relaxed">
        <p class="text-[#ecd08b] text-center">✦ Hoja de ruta oficial de nuestra felicidad ✦</p>
        <p>1. Subir al Metro con sueño camino a vernos.</p>
        <p>2. Comer <strong>Little Caesars</strong> y pelear por las <strong>papas del Wendy's</strong>.</p>
        <p>3. Terminar en el <strong>nidito</strong> diciendo chistes de «chistoso».</p>
        <p>4. Cerrar el día jugando <strong>Roblox</strong> hasta quedarnos dormidos.</p>
      </div>
      <p class="font-hand text-2xl text-center text-[#7a1b26]">El plan más simple del mundo… y el que más amo ♥</p>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* ---------- Secreto #6: Lado B del Vinilo (3 toques en Etapa V) ---------- */
let vinylTaps = 0;
let vinylTimer = null;
window.tapVinylDisc = function () {
  const disc = document.getElementById("vinylDiscEl");
  if (disc) {
    disc.classList.add("vinyl-turbo");
    setTimeout(() => disc.classList.remove("vinyl-turbo"), 950);
  }
  playBrassClick();
  vinylTaps++;
  clearTimeout(vinylTimer);
  vinylTimer = setTimeout(() => { vinylTaps = 0; }, 4000);
  if (vinylTaps >= 3) {
    vinylTaps = 0;
    registerSecret("vinyl_side_b", "🎸 ¡Diste vuelta el vinilo al Lado B!", ["🎸", "♫", "♥", "🎬"]);
    showVinylSideBModal();
  } else {
    showToast("♪ ¡Scratch! Dale otro toquecito al vinilo…", "info");
  }
};

function showVinylSideBModal() {
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">🎸</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Pista Oculta · Lado B</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Noche de Pelis & Serenata</h3>
      </div>
      <p class="text-lg text-[#3b281c] leading-relaxed">
        Guiño doble para tus dos pelis favoritas: si yo fuera de <em>El Libro de la Vida</em> te cantaría <strong>«Te amo y más»</strong> con guitarra frente a todo el pueblo; y si cayera como en <em>Como caído del cielo</em>… también me reiría de tus tonterías.
      </p>
      <div class="flex flex-wrap justify-center gap-2">
        <a href="${REGALO_CONFIG.musicaFondoSpotifyTrackUrl || REGALO_CONFIG.musicaFondoSpotifySearchUrl}" target="_blank" rel="noopener noreferrer" class="brass-btn px-4 py-2 rounded-full text-xs">♫ Te amo y más (Spotify)</a>
        <a href="${REGALO_CONFIG.musicaFondoYoutubeSearchUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-type border border-[#8a6829] text-[#4a3222] hover:bg-[#ebd9b4]">▶ Ver escena en YouTube</a>
      </div>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* ---------- Secreto #7: Estrella Fugaz en el cielo ---------- */
let shootingStarTimeout = null;
function spawnShootingStar() {
  const layer = document.getElementById("shootingStarLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "shooting-star-btn flying";
  btn.style.top = `${14 + Math.random() * 20}%`;
  btn.setAttribute("aria-label", "Estrella fugaz secreta");
  btn.title = "¡Pide un deseo!";
  btn.innerHTML = `<span class="shooting-star-tail"></span><span class="shooting-star-core">✦</span>`;
  btn.addEventListener("click", () => {
    btn.remove();
    registerSecret("shooting_star", "🌠 ¡Atrapaste la estrella fugaz!", ["🌠", "✦", "♥", "🎄"]);
    showShootingStarModal();
  });
  layer.appendChild(btn);
  btn.addEventListener("animationend", () => {
    btn.remove();
  });
  // Schedule next pass
  clearTimeout(shootingStarTimeout);
  shootingStarTimeout = setTimeout(spawnShootingStar, 17500);
}

function showShootingStarModal() {
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">🌠</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Cielo de Navidad · 2026</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">¡Atrapaste una estrella fugaz!</h3>
      </div>
      <p class="text-base text-[#3b281c] leading-relaxed">
        Dicen que pedir un deseo mirando una estrella fugaz de Navidad trae suerte todo el año. Este es el deseo secreto de <strong>${REGALO_CONFIG.de}</strong>:
      </p>
      <div class="rounded-xl bg-[#1a3b2e] border border-[#ecd08b]/60 p-4 text-sm text-[#f6ebd4] italic leading-relaxed">
        ${REGALO_CONFIG.deseoNavidadSecreto}
      </div>
      <p class="font-hand text-2xl text-[#7a1b26]">Ahora pide el tuyo en voz alta, Baobao ♥</p>
      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* ---------- Secreto #8: Modo Fiesta (Fecha footer x5 o Konami ↑↑↓↓←→←→BA) ---------- */
let dateTaps = 0;
let dateTimer = null;
document.getElementById("footerDateBtn").addEventListener("click", () => {
  playBrassClick();
  dateTaps++;
  clearTimeout(dateTimer);
  dateTimer = setTimeout(() => { dateTaps = 0; }, 4000);
  if (dateTaps >= 5) {
    dateTaps = 0;
    triggerFiestaSecret();
  } else if (dateTaps === 3) {
    showToast("¿Algo esconde esta fecha? Sigue tocando…", "info");
  }
});

function triggerFiestaSecret() {
  state.fiestaUnlocked = true;
  saveState();
  registerSecret("fiesta_fecha", "🎉 ¡Modo Fiesta desbloqueado + Cupón N.° 777!", ["🎉", "♥", "🍕", "🍟", "🧸", "🍀"]);
  launchConfetti(["🎉", "♥", "🍕", "🍟", "🧸", "🍀", "✦"], 36);
  if (state.stage === 5) renderStage5(document.getElementById("appRoot"));
  showFiestaModal();
}

function showFiestaModal() {
  openModal(`
    <div class="space-y-4 text-center">
      <div class="text-4xl">🎉</div>
      <div>
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Código Secreto Activado</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">¡Modo Fiesta de Baobao!</h3>
      </div>
      <p class="text-base text-[#3b281c] leading-relaxed">
        ¡Llegó el momento oficial de celebrar! Por ser curioso y encontrar este secreto, se agregó un cupón extra a tu cuponera de la Etapa V:
      </p>
      <div class="rounded-xl bg-[#1a3b2e] border border-[#ecd08b] p-3 font-type text-xs text-[#ecd08b]">
        🎉 <strong>Cupón N.° 777 · ${REGALO_CONFIG.cuponFiesta.titulo}</strong>
      </div>
      <div class="flex flex-wrap justify-center gap-2">
        <button type="button" onclick="launchConfetti(['♥','🍕','🍟','🧸','🍀','🎉'], 30)" class="brass-btn px-4 py-2 rounded-full text-xs cursor-pointer">🎊 ¡Más confeti!</button>
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-full text-xs font-type border border-[#8a6829] text-[#4a3222] cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* ---------- Detector de Konami y palabras divertidas fuera de inputs ---------- */
const KONAMI = ["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];
let konamiIdx = 0;
let keyBuffer = "";
const FUN_TYPED_TOASTS = {
  "ok": { msg: "¿Me acabas de teclear «ok» hasta afuera de los formularios? Bobo.", type: "error" },
  "rusty": { msg: "Sí, le puse vibra de Rusty Lake especialmente pa’ ti 👀", type: "gold" },
  "asta": { msg: "¡Mada da! Sigue buscando secretos, Caballero Mágico.", type: "gold" },
  "nico": { msg: "Nico está arriba vigilándote… hazle 5 mimos 🧸", type: "info" },
  "pizza": { msg: "¿Little Caesars + papas del Wendy's? Te invito con el cupón N.° 002 🍕", type: "gold" },
  "baobao": { msg: "¡Ese mismo! Hola, amor más bobo ♥", type: "gold" },
  "pipi": { msg: "Pipipi ya ya, qué ternura… ¡encuentra los otros guiños!", type: "info" }
};

document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
  if (tag === "input" || tag === "textarea") return;

  const k = (e.key || "").toLowerCase();
  if (k === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiIdx = 0;
      triggerFiestaSecret();
      return;
    }
  } else {
    konamiIdx = k === KONAMI[0] ? 1 : 0;
  }

  if (k.length === 1 && /[a-z]/.test(k)) {
    keyBuffer = (keyBuffer + k).slice(-12);
    for (const [word, info] of Object.entries(FUN_TYPED_TOASTS)) {
      if (keyBuffer.endsWith(word)) {
        playBrassClick();
        showToast(info.msg, info.type);
        keyBuffer = "";
        break;
      }
    }
  }
});

/* =========================================================================
   FIGURITAS INTERACTIVAS (Etapa 0 en adelante) + AUDIO + SECRETO DE NICO
   ========================================================================= */
const figureAudio = document.getElementById("figureAudio");
let activeFigureId = null;
let activeFigureQuote = null;
let figureTimer = null;
const warnedMissingAudio = new Set();

function getFigureFallbackSVG(tipo) {
  if (tipo === "nico") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
      <rect width="80" height="80" rx="18" fill="#1e352b"/>
      <circle cx="24" cy="24" r="10" fill="#8b5a34" stroke="#533219" stroke-width="2"/>
      <circle cx="56" cy="24" r="10" fill="#8b5a34" stroke="#533219" stroke-width="2"/>
      <circle cx="24" cy="24" r="5" fill="#c7956d"/>
      <circle cx="56" cy="24" r="5" fill="#c7956d"/>
      <circle cx="40" cy="40" r="22" fill="#9c663d" stroke="#533219" stroke-width="2"/>
      <ellipse cx="40" cy="46" rx="10" ry="8" fill="#d9b08c"/>
      <circle cx="32" cy="36" r="2.8" fill="#1d120a"/>
      <circle cx="48" cy="36" r="2.8" fill="#1d120a"/>
      <circle cx="33" cy="35" r="0.9" fill="#fff"/>
      <circle cx="49" cy="35" r="0.9" fill="#fff"/>
      <ellipse cx="40" cy="43" rx="3.5" ry="2.4" fill="#2c1810"/>
      <path d="M36 48 Q40 52 44 48" stroke="#2c1810" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M27 59 Q40 66 53 59 L56 69 Q40 73 24 69 Z" fill="#7a1b26" stroke="#ecd08b" stroke-width="1.2"/>
      <circle cx="40" cy="63" r="3" fill="#ecd08b"/>
    </svg>`;
  }
  const extras = {
    niquito_heart: `<path d="M58 24 c-2-4-8-3-8 2 0 4 8 9 8 9 s8-5 8-9 c0-5-6-6-8-2z" fill="#d93b4f" stroke="#f6ebd4" stroke-width="1"/>
                    <path d="M33 44 Q40 51 47 44" stroke="#2c1810" stroke-width="2" fill="none" stroke-linecap="round"/>
                    <circle cx="31" cy="36" r="2.6" fill="#2c1810"/><circle cx="49" cy="36" r="2.6" fill="#2c1810"/>`,
    niquito_wink: `<path d="M28 36 Q32 32 36 36" stroke="#2c1810" stroke-width="2.2" fill="none" stroke-linecap="round"/>
                   <circle cx="49" cy="36" r="2.6" fill="#2c1810"/>
                   <path d="M34 45 Q42 49 48 43" stroke="#2c1810" stroke-width="2" fill="none" stroke-linecap="round"/>
                   <text x="58" y="26" font-size="14" fill="#ecd08b" font-family="serif" font-weight="bold">!</text>`,
    niquito_curious: `<circle cx="31" cy="36" r="2.7" fill="#2c1810"/><circle cx="49" cy="36" r="2.7" fill="#2c1810"/>
                      <circle cx="40" cy="46" r="3" fill="none" stroke="#2c1810" stroke-width="1.8"/>
                      <text x="58" y="27" font-size="16" fill="#ecd08b" font-family="serif" font-weight="bold">?</text>`,
    niquito_miss: `<circle cx="31" cy="37" r="2.5" fill="#2c1810"/><circle cx="49" cy="37" r="2.5" fill="#2c1810"/>
                   <path d="M35 47 Q40 44 45 47" stroke="#2c1810" stroke-width="1.8" fill="none" stroke-linecap="round"/>
                   <path d="M60 19 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5-3.5 -3.5-1.5 3.5-1.5z" fill="#ecd08b"/>`
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
    <rect width="80" height="80" rx="18" fill="#2d1a20"/>
    <path d="M18 39 C18 16, 62 16, 62 39 L64 57 C55 59 25 59 16 57 Z" fill="#4b2a1e"/>
    <circle cx="40" cy="39" r="19" fill="#f7dec8" stroke="#c89e7a" stroke-width="1.5"/>
    <path d="M21 35 C22 18, 58 18, 59 35 C52 28 45 27 40 29 C35 27 28 28 21 35 Z" fill="#4b2a1e"/>
    <ellipse cx="27" cy="42" rx="3.8" ry="2.2" fill="#e5939c" opacity="0.65"/>
    <ellipse cx="53" cy="42" rx="3.8" ry="2.2" fill="#e5939c" opacity="0.65"/>
    ${extras[tipo] || extras.niquito_heart}
    <path d="M24 62 Q40 70 56 62 L58 73 Q40 76 22 73 Z" fill="#7a1b26" stroke="#ecd08b" stroke-width="1.2"/>
  </svg>`;
}

function renderFigurasShelf() {
  const container = document.getElementById("figurasShelf");
  if (!container) return;
  container.innerHTML = `
    <div class="flex flex-col gap-2">
      <div class="flex items-center justify-between flex-wrap gap-1.5">
        <div class="flex items-center gap-2">
          <span class="text-sm">🧸</span>
          <span class="font-display text-xs sm:text-sm font-bold text-[#ecd08b] tracking-wide">Rincón de Voces</span>
          <span class="font-type text-[10px] text-[#d6bc90]/75">· Toca una figurita</span>
        </div>
        <span class="font-type text-[10px] text-[#d6bc90]/65">Escuchadas: ${state.heardFigures.length}/${REGALO_CONFIG.figuras.length}</span>
      </div>

      <div class="grid grid-cols-5 gap-1.5 sm:gap-3">
        ${REGALO_CONFIG.figuras.map(f => {
          const isAct = activeFigureId === f.id;
          const heard = state.heardFigures.includes(f.id);
          const fallbackData = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(getFigureFallbackSVG(f.tipo));
          return `
            <button type="button" onclick="playFigure('${f.id}')" class="fig-card ${isAct ? 'fig-active' : ''} rounded-xl p-1.5 sm:p-2 flex flex-col items-center gap-1 cursor-pointer relative" title="${f.quien}: ${f.linea}">
              ${heard ? `<span class="absolute top-1 right-1 text-[9px] text-[#ecd08b]">♥</span>` : ''}
              <img src="${f.img}" alt="${f.nombre}" class="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg bg-[#1a2f26] border border-[#c9a152]/50 shadow"
                onerror="this.onerror=null; this.src='${fallbackData}';" />
              <span class="font-type text-[9px] sm:text-[11px] text-[#f6ebd4] leading-tight text-center truncate w-full">${f.nombre}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${activeFigureQuote ? `
        <div class="fig-bubble parchment rounded-xl px-3.5 py-2 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="font-type text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#7a1b26] text-[#f6ebd4] shrink-0">${activeFigureQuote.quien}</span>
            <p class="font-hand text-lg sm:text-xl text-[#2c1e16] leading-snug break-words">“${activeFigureQuote.linea}”</p>
          </div>
          <button type="button" onclick="closeFigureBubble()" class="text-xs font-type text-[#5c4030] hover:text-[#7a1b26] shrink-0 cursor-pointer" aria-label="Cerrar mensaje">✕</button>
        </div>
      ` : ''}
    </div>
  `;
}

function playSoftPop() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(520, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.09, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.15);
  } catch (e) {}
}

window.closeFigureBubble = function () {
  activeFigureId = null;
  activeFigureQuote = null;
  try { figureAudio.pause(); } catch (e) {}
  duckBgMusic(false);
  renderFigurasShelf();
};

window.playFigure = function (id) {
  const fig = REGALO_CONFIG.figuras.find(x => x.id === id);
  if (!fig) return;

  if (figureTimer) { clearTimeout(figureTimer); figureTimer = null; }
  try {
    figureAudio.pause();
    figureAudio.currentTime = 0;
  } catch (e) {}

  if (!state.heardFigures.includes(fig.id)) {
    state.heardFigures.push(fig.id);
    saveState();
  }

  // Easter Egg #3: Petting Nico 5 times unlocks Certificate of Best Dad
  if (fig.id === "fig_nico") {
    state.nicoPets = (state.nicoPets || 0) + 1;
    saveState();
    if (state.nicoPets === 5 && !state.secretsFound.includes("nico_mimos")) {
      setTimeout(() => {
        registerSecret("nico_mimos", "🧸 ¡Nico te dio un secreto por tus 5 mimos!", ["🧸", "♥", "🐾", "🍟"]);
        showNicoCertificateModal();
      }, 550);
    }
  }

  activeFigureId = fig.id;
  activeFigureQuote = { nombre: fig.nombre, quien: fig.quien, linea: fig.linea };
  renderFigurasShelf();
  playSoftPop();

  const finish = () => {
    duckBgMusic(false);
    if (activeFigureId === fig.id) {
      figureTimer = setTimeout(() => {
        if (activeFigureId === fig.id) {
          activeFigureId = null;
          renderFigurasShelf();
        }
      }, 900);
    }
  };

  figureAudio.onended = finish;
  figureAudio.onerror = () => {
    duckBgMusic(false);
    if (!warnedMissingAudio.has(fig.id)) {
      warnedMissingAudio.add(fig.id);
      showToast(`Sube "${fig.audio}" para escuchar la voz real ♫`, "info");
    }
    figureTimer = setTimeout(() => {
      if (activeFigureId === fig.id) {
        activeFigureId = null;
        renderFigurasShelf();
      }
    }, 2800);
  };

  if (fig.audio) {
    duckBgMusic(true);
    figureAudio.src = fig.audio;
    const p = figureAudio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        duckBgMusic(false);
        if (!warnedMissingAudio.has(fig.id)) {
          warnedMissingAudio.add(fig.id);
          showToast(`Sube "${fig.audio}" para escuchar la voz real ♫`, "info");
        }
        figureTimer = setTimeout(() => {
          if (activeFigureId === fig.id) {
            activeFigureId = null;
            renderFigurasShelf();
          }
        }, 2800);
      });
    }
  }
};

/* =========================================================================
   MÚSICA DE FONDO ("Te amo y más" — El Libro de la Vida)
   ========================================================================= */
const bgAudio = document.getElementById("bgMusic");
let bgPlaying = false;
let bgMissingWarned = false;

function initBgAudio() {
  if (!REGALO_CONFIG.musicaFondoArchivo) return;
  bgAudio.src = REGALO_CONFIG.musicaFondoArchivo;
  bgAudio.volume = REGALO_CONFIG.musicaFondoVolumen ?? 0.30;
  bgAudio.addEventListener("play", () => {
    bgPlaying = true;
    updateBgMusicUI();
  });
  bgAudio.addEventListener("pause", () => {
    bgPlaying = false;
    updateBgMusicUI();
  });
  bgAudio.addEventListener("error", () => {
    bgPlaying = false;
    updateBgMusicUI();
  });
}

function updateBgMusicUI() {
  const btn = document.getElementById("bgMusicToggle");
  const icon = document.getElementById("bgMusicIcon");
  const label = document.getElementById("bgMusicLabel");
  if (!btn || !icon || !label) return;
  if (bgPlaying) {
    icon.textContent = "❚❚";
    label.textContent = "Pausa";
    btn.classList.add("music-playing", "border-[#ecd08b]", "bg-[#3a2815]");
  } else {
    icon.textContent = "♫";
    label.textContent = "Música";
    btn.classList.remove("music-playing", "border-[#ecd08b]", "bg-[#3a2815]");
  }
}

function showMusicHelpModal() {
  const trackId = extractSpotifyTrackId(REGALO_CONFIG.musicaFondoSpotifyTrackUrl);
  const spotifyEmbed = trackId
    ? `<iframe class="rounded-xl w-full mt-2" src="https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0" height="80" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`
    : "";
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-3xl mb-1">🎶</div>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">${REGALO_CONFIG.musicaFondoTitulo}</h3>
        <p class="font-type text-xs text-[#7a1b26]">${REGALO_CONFIG.musicaFondoSubtitulo}</p>
      </div>
      <p class="text-sm text-[#4a3222] leading-relaxed">
        No se encontró el archivo <strong>${REGALO_CONFIG.musicaFondoArchivo}</strong> en la misma carpeta que este HTML. Para que suene de fondo en bucle, guarda el MP3 con ese nombre junto al archivo (y mantén la página privada).
      </p>
      ${spotifyEmbed}
      <div class="flex flex-wrap justify-center gap-2 pt-1">
        <a href="${REGALO_CONFIG.musicaFondoSpotifyTrackUrl || REGALO_CONFIG.musicaFondoSpotifySearchUrl}" target="_blank" rel="noopener noreferrer" class="brass-btn px-4 py-2 rounded-full text-xs">♫ Abrir en Spotify</a>
        <a href="${REGALO_CONFIG.musicaFondoYoutubeSearchUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full text-xs font-type border border-[#8a6829] text-[#4a3222] hover:bg-[#ebd9b4]">▶ Buscar en YouTube</a>
      </div>
      <div class="text-right">
        <button onclick="closeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

function tryStartBgMusic(silentIfMissing = false) {
  if (!REGALO_CONFIG.musicaFondoArchivo) return;
  if (!bgAudio.paused) return;
  bgAudio.volume = REGALO_CONFIG.musicaFondoVolumen ?? 0.30;
  const p = bgAudio.play();
  if (p && typeof p.then === "function") {
    p.then(() => {
      bgPlaying = true;
      updateBgMusicUI();
      showToast(`Sonando: ${REGALO_CONFIG.musicaFondoTitulo} ♫`, "gold");
    }).catch(() => {
      bgPlaying = false;
      updateBgMusicUI();
      if (!silentIfMissing && !bgMissingWarned) {
        bgMissingWarned = true;
        showMusicHelpModal();
      } else if (!silentIfMissing) {
        showToast(`Falta ${REGALO_CONFIG.musicaFondoArchivo} junto al HTML`, "info");
      }
    });
  }
}

function toggleBgMusic() {
  if (bgPlaying || !bgAudio.paused) {
    bgAudio.pause();
    bgPlaying = false;
    updateBgMusicUI();
    showToast("Música en pausa", "info");
  } else {
    bgMissingWarned = false;
    tryStartBgMusic(false);
  }
}

document.getElementById("bgMusicToggle").addEventListener("click", toggleBgMusic);

function duckBgMusic(active) {
  try {
    if (!bgAudio.paused) {
      bgAudio.volume = active ? 0.06 : (REGALO_CONFIG.musicaFondoVolumen ?? 0.30);
    }
  } catch (e) {}
}

/* =========================================================================
   MOTOR DE SONIDO WEB AUDIO (Efectos vintage, por defecto silenciado)
   ========================================================================= */
let soundEnabled = false;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playBrassClick() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(680, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(210, ctx.currentTime + 0.045);
    g.gain.setValueAtTime(0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.055);
  } catch (e) {}
}

function playPaperRustle() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const bufferSize = ctx.sampleRate * 0.12;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.09, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    noise.connect(filter); filter.connect(g); g.connect(ctx.destination);
    noise.start();
  } catch (e) {}
}

function playErrorWood() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(190, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(115, ctx.currentTime + 0.14);
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.17);
  } catch (e) {}
}

function playSuccessChime() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      const t = ctx.currentTime + idx * 0.09;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.48);
    });
  } catch (e) {}
}

function playWaxCrack() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(420, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.12);
    g.gain.setValueAtTime(0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.13);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.14);
    setTimeout(playPaperRustle, 90);
  } catch (e) {}
}

function playStampThud() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(140, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(48, ctx.currentTime + 0.11);
    g.gain.setValueAtTime(0.28, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.14);
  } catch (e) {}
}

function playMorseBeep(durationMs) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = 690;
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.01);
    g.gain.setValueAtTime(0.11, ctx.currentTime + durationMs / 1000 - 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + durationMs / 1000 + 0.02);
  } catch (e) {}
}

function playMusicBox() {
  if (!soundEnabled) {
    soundEnabled = true;
    updateSoundUI();
  }
  duckBgMusic(true);
  try {
    const ctx = getAudioCtx();
    const notes = [659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25];
    const times = [0, 0.28, 0.56, 1.0, 1.28, 1.56, 2.0, 2.28, 2.56, 2.84, 3.12];
    notes.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      const t = ctx.currentTime + times[i];
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.085, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.58);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.6);
    });
    setTimeout(() => duckBgMusic(false), 3800);
  } catch (e) {
    duckBgMusic(false);
  }
}

function updateSoundUI() {
  document.getElementById("soundIcon").textContent = soundEnabled ? "🔊" : "🔇";
  document.getElementById("soundLabel").textContent = soundEnabled ? "Efectos" : "Silencio";
}

document.getElementById("soundToggle").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  updateSoundUI();
  if (soundEnabled) {
    getAudioCtx();
    playBrassClick();
    showToast("Efectos vintage activados", "gold");
  }
});

/* =========================================================================
   NIEVE + MOTAS DORADAS EN CANVAS
   ========================================================================= */
const canvas = document.getElementById("snowCanvas");
const cctx = canvas.getContext("2d");
let flakes = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.min(85, Math.floor((canvas.width * canvas.height) / 15000));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.2 + 0.6,
    vy: Math.random() * 0.65 + 0.25,
    vx: (Math.random() - 0.5) * 0.35,
    gold: Math.random() < 0.22,
    a: Math.random() * 0.55 + 0.25
  }));
}
function animateSnow() {
  cctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    f.y += f.vy;
    f.x += f.vx;
    if (f.y > canvas.height + 5) { f.y = -5; f.x = Math.random() * canvas.width; }
    if (f.x > canvas.width + 5) f.x = -5;
    if (f.x < -5) f.x = canvas.width + 5;
    cctx.beginPath();
    cctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    cctx.fillStyle = f.gold
      ? `rgba(236, 208, 139, ${f.a})`
      : `rgba(246, 235, 212, ${f.a * 0.72})`;
    cctx.fill();
  }
  requestAnimationFrame(animateSnow);
}
window.addEventListener("resize", resizeCanvas);
window.onload = function () {
  initBgAudio();
  resizeCanvas();
  animateSnow();
  renderAll();
  // Start first shooting star shortly after loading
  shootingStarTimeout = setTimeout(spawnShootingStar, 4500);
};

/* =========================================================================
   UI HELPERS: TOAST, MODAL, PIPS, INVENTORY
   ========================================================================= */
function showToast(msg, type = "info") {
  const wrap = document.getElementById("toastWrap");
  const el = document.createElement("div");
  const bg = type === "gold"
    ? "bg-[#241b0c] border-[#ecd08b] text-[#f6ebd4]"
    : type === "error"
      ? "bg-[#351015] border-[#c25560] text-[#fce8eb]"
      : "bg-[#10261e] border-[#c9a152]/60 text-[#f6ebd4]";
  el.className = `toast-enter pointer-events-auto rounded-xl border px-3.5 py-2.5 shadow-xl font-type text-xs leading-snug ${bg}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.3s ease";
    setTimeout(() => el.remove(), 320);
  }, 3100);
}

function openModal(html) {
  const overlay = document.getElementById("modalOverlay");
  const box = document.getElementById("modalBox");
  box.innerHTML = html;
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
}
function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  overlay.classList.add("hidden");
  overlay.classList.remove("flex");
}
document.getElementById("modalOverlay").addEventListener("click", (e) => {
  if (e.target.id === "modalOverlay") closeModal();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  openModal(`
    <div class="text-center space-y-4">
      <div class="text-3xl">🕯️</div>
      <h3 class="font-display text-2xl font-bold text-[#7a1b26]">¿Reiniciar Expediente?</h3>
      <p class="text-base text-[#4a3222]">Se borrarán las pistas y los secretos guardados, y volverás a la Puerta Inicial. (Ideal si quieres jugarlo de nuevo.)</p>
      <div class="flex justify-center gap-3 pt-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-full border border-[#8a6829] text-[#4a3222] font-type text-xs cursor-pointer">Cancelar</button>
        <button onclick="confirmReset()" class="wax-btn px-5 py-2 rounded-full font-type text-xs cursor-pointer">Sí, reiniciar</button>
      </div>
    </div>
  `);
});
window.confirmReset = function () {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(LEGACY_STORAGE_KEY);
  state = defaultState();
  activeFigureId = null;
  activeFigureQuote = null;
  closeModal();
  playBrassClick();
  renderAll();
  showToast("Expediente reiniciado desde cero", "gold");
};

const STAGE_LABELS = ["0", "I", "II", "III", "IV", "V"];
function renderPips() {
  const nav = document.getElementById("stagePips");
  nav.innerHTML = STAGE_LABELS.map((lbl, idx) => {
    const active = state.stage === idx;
    const unlocked = idx <= state.maxStage;
    const cls = active
      ? "bg-[#ecd08b] text-[#1a1207] border-[#fff1c9] scale-110 font-bold"
      : unlocked
        ? "bg-[#1a3b2e] text-[#ecd08b] border-[#c9a152]/70 hover:bg-[#245240] cursor-pointer"
        : "bg-[#0d1f18] text-[#d6bc90]/30 border-[#c9a152]/20 cursor-not-allowed";
    return `<button type="button" ${unlocked ? `onclick="goToStage(${idx})"` : "disabled"} class="w-7 h-7 rounded-full border text-xs font-display transition ${cls}" title="Etapa ${lbl}">${lbl}</button>`;
  }).join("");
}

function renderInventory() {
  const wrap = document.getElementById("inventoryItems");
  if (!state.clues.length) {
    wrap.innerHTML = `<span class="font-type text-[11px] text-[#d6bc90]/60 whitespace-nowrap">Explora para guardar pistas aquí...</span>`;
    return;
  }
  wrap.innerHTML = state.clues.map(c =>
    `<span class="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#1a3b2e] border border-[#c9a152]/55 px-2.5 py-1 text-[11px] font-type text-[#f6ebd4] whitespace-nowrap"><span>${c.icon}</span><span>${c.label}</span></span>`
  ).join("");
}

let morseTimers = [];
function clearMorseTimers() {
  morseTimers.forEach(t => clearTimeout(t));
  morseTimers = [];
  duckBgMusic(false);
}

function goToStage(idx) {
  if (idx > state.maxStage) return;
  clearMorseTimers();
  state.stage = idx;
  saveState();
  playBrassClick();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function unlockNextStage(idx) {
  clearMorseTimers();
  if (idx > state.maxStage) state.maxStage = idx;
  state.stage = idx;
  saveState();
  playSuccessChime();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAll() {
  renderPips();
  renderInventory();
  renderFigurasShelf();
  updateSecretsBadge();
  const root = document.getElementById("appRoot");
  if (state.stage === 0) renderStage0(root);
  else if (state.stage === 1) renderStage1(root);
  else if (state.stage === 2) renderStage2(root);
  else if (state.stage === 3) renderStage3(root);
  else if (state.stage === 4) renderStage4(root);
  else renderStage5(root);
}