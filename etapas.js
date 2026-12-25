/* =========================================================================
   ETAPA 0 — LA PUERTA DE ENTRADA
   ========================================================================= */
window.pokeStage0Seal = function (el) {
  playSoftPop();
  el.classList.remove("seal-lubdub");
  void el.offsetWidth;
  el.classList.add("seal-lubdub");
  showToast("¡Ey! No me aplastes el sello todavía, bobo ♥", "info");
};

function renderStage0(root) {
  root.innerHTML = `
    <section class="stage-enter max-w-xl mx-auto py-3 sm:py-6">
      <div class="parchment rounded-3xl p-6 sm:p-10 text-center">
        <button type="button" onclick="pokeStage0Seal(this)" class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#7a1b26] border-2 border-[#ecd08b] shadow-lg mb-4 cursor-pointer hover:brightness-110 transition">
          <span class="font-display text-2xl font-bold text-[#f6ebd4]">N&B</span>
        </button>
        <p class="font-type text-xs uppercase tracking-[0.22em] text-[#7a1b26] mb-1">Archivo Navideño Clasificado</p>
        <h1 class="font-display text-3xl sm:text-4xl font-extrabold text-[#2c1e16] leading-tight">Expediente N.° 0307</h1>
        <p class="font-hand text-2xl text-[#5c4030] mt-1">Un regalo hecho por Niquito para ti</p>
        <div class="mt-3">
          <button type="button" onclick="toggleBgMusic()" class="inline-flex items-center gap-1.5 rounded-full bg-[#1a3b2e]/90 border border-[#c9a152] px-3.5 py-1.5 font-type text-[11px] text-[#ecd08b] hover:bg-[#1a3b2e] transition cursor-pointer">
            <span>♫</span>
            <span>Ambiente: ${REGALO_CONFIG.musicaFondoTitulo} (${REGALO_CONFIG.musicaFondoSubtitulo})</span>
          </button>
        </div>
        <div class="h-px bg-gradient-to-r from-transparent via-[#8a6829]/60 to-transparent my-5"></div>
        <p class="text-lg text-[#3b281c] leading-relaxed mb-6">
          Antes de abrir la puerta de este archivo vintage, debes identificarte correctamente. <em>Sin respuestas secas, por favor.</em>
        </p>

        <form id="stage0Form" class="space-y-4 text-left">
          <div>
            <label class="block font-type text-xs uppercase tracking-wider text-[#5c4030] mb-1">¿Cuál es tu apodo nuevo (el que te digo recientemente)?</label>
            <input id="s0Nick" type="text" autocomplete="off" placeholder="Escribe tu apodo..." class="w-full rounded-xl bg-[#fffaf0] border border-[#b5925b] px-4 py-3 font-type text-sm text-[#2c1e16] focus:outline-none focus:ring-2 focus:ring-[#7a1b26]/40" />
          </div>
          <div>
            <label class="block font-type text-xs uppercase tracking-wider text-[#5c4030] mb-1">¿En qué fecha empezamos a pololear? (DD/MM)</label>
            <input id="s0Date" type="text" autocomplete="off" placeholder="Ej: 15/08" class="w-full rounded-xl bg-[#fffaf0] border border-[#b5925b] px-4 py-3 font-type text-sm text-[#2c1e16] focus:outline-none focus:ring-2 focus:ring-[#7a1b26]/40" />
          </div>
          <div id="s0Error" class="hidden rounded-xl bg-[#7a1b26]/10 border border-[#7a1b26]/40 px-3.5 py-2.5 font-type text-xs text-[#7a1b26]"></div>
          <button type="submit" class="brass-btn w-full py-3.5 rounded-full text-base tracking-wide cursor-pointer">
            Romper el primer sello →
          </button>
        </form>

        <div class="mt-5">
          <button id="s0HintBtn" type="button" class="font-type text-xs text-[#5c4030] underline hover:text-[#7a1b26] cursor-pointer">
            ¿Mala memoria? Ver pista
          </button>
          <p id="s0HintText" class="hidden mt-2 text-sm italic text-[#5c4030] bg-[#ebd9b4]/70 rounded-lg px-3 py-2">
            Pista: el apodo suena redondito y tierno (empieza con B) y la fecha está en julio... ¡mira el título del expediente!
          </p>
        </div>
      </div>
    </section>
  `;

  document.getElementById("s0HintBtn").addEventListener("click", () => {
    playPaperRustle();
    document.getElementById("s0HintText").classList.toggle("hidden");
  });

  document.getElementById("stage0Form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nick = normalizeText(document.getElementById("s0Nick").value);
    const date = document.getElementById("s0Date").value.trim().replace(/-/g, "/");
    const err = document.getElementById("s0Error");

    const roasts = {
      "ok": "Si me respondes un triste «ok» en la entrada te cierro el archivo pa’ siempre, bobo.",
      "bobo": "Bobo eres tú, pero ese no es tu apodo nuevo.",
      "perrita": "Jajaja sí te digo así de bromita, pero pon el apodo tierno nuevo.",
      "niquito": "¡Ese soy yo! Pon el tuyo, distraído.",
      "bebe": "Muy genérico po, quiero el apodo nuevo.",
      "mamor": "Tierno, pero no es el apodo nuevo que te inventé.",
      "chistoso": "Guarda esa palabra… te va a servir más adelante.",
      "hushushus": "Uy… esa palabra es demasiado secreta para la puerta principal. Búscale un trébol de 5 hojas.",
      "nico": "¡Ese es nuestro hijo! Pon tu apodo de papá, bobo.",
      "nicolas": "¡Ese es nuestro hijo! Pon tu apodo de papá, bobo.",
      "roblox": "Ahora no es momento de Roblox, concéntrate po.",
      "wendys": "Mmm papas del Wendy's… pero no es tu apodo nuevo.",
      "little caesars": "Amo la pizza, pero no es tu apodo nuevo.",
      "rusty lake": "¡Conque te gustan los secretos ocultos! Explora cada rincón de la página, hay varios 👀",
      "pipi": "Pipipi ya ya, no llores que es facilito: empieza con B.",
      "bano": "No te arranques al baño todavía, primero entra al expediente.",
      "black clover": "Grimorio equivocado, pero me encanta que te acuerdes."
    };
    if (roasts[nick]) {
      playErrorWood();
      err.textContent = roasts[nick];
      err.classList.remove("hidden");
      err.classList.add("shake");
      setTimeout(() => err.classList.remove("shake"), 400);
      return;
    }
    if (date === "02/09" || date === "2/9") {
      playErrorWood();
      err.textContent = "Ese es tu cumpleaños, egoísta. Quiero el día que empezamos a pololear.";
      err.classList.remove("hidden");
      return;
    }
    if (date === "08/03" || date === "8/3") {
      playErrorWood();
      err.textContent = "Ese es mi cumpleaños (gracias por acordarte), pero te pregunté nuestro día de pololeo.";
      err.classList.remove("hidden");
      return;
    }
    const nickOk = nick === "baobao" || nick === "bao bao";
    const dateOk = date === "03/07" || date === "3/7";
    if (!nickOk || !dateOk) {
      playErrorWood();
      err.textContent = !nickOk
        ? "Mmm… ese no es el apodo nuevo. ¡Haz memoria (aunque te cueste)!"
        : "Esa fecha no calza (formato DD/MM). ¡Pista: julio!";
      err.classList.remove("hidden");
      return;
    }
    tryStartBgMusic(true);
    addClue("fecha_0307", "Pololeo: 03/07", "📅");
    unlockNextStage(1);
  });
}

/* =========================================================================
   ETAPA 1 — EL ESCRITORIO VINTAGE (+ Mancha de café secreta)
   ========================================================================= */
const DESK_ITEMS = [
  {
    id: "boleta",
    icon: "🧾",
    title: "Boleta Little Caesars & Wendy's",
    tag: "Comida sagrada",
    body: `
      <div class="font-type text-xs space-y-2 border-y border-dashed border-[#8a6829] py-3">
        <p class="font-bold text-center">*** COMBO OFICIAL DE PAREJA ***</p>
        <p>1x Pizza Little Caesars (la de siempre)</p>
        <p>2x Papas del Wendy's (no se comparten)</p>
        <p class="pt-2 italic text-[#7a1b26]">Nota al pie: "WENDYS" tiene <strong>6 letras</strong>. Quédate con ese número — se usa en la Bóveda Final.</p>
      </div>
    `,
    clue: { id: "wendys6", label: "WENDYS = 6", icon: "🍟" }
  },
  {
    id: "metro",
    icon: "🚇",
    title: "Boleto de Metro",
    tag: "Rumbo a la U",
    body: `
      <p class="text-lg">Un boleto arrugado que huele a nostalgia universitaria. Líneas usadas para vernos y llegar a nuestro nidito:</p>
      <div class="my-3 flex justify-center gap-2 font-display font-bold text-lg">
        <span class="px-3 py-1 rounded-full bg-[#1a3b2e] text-[#ecd08b]">L4</span>
        <span class="px-3 py-1 rounded-full bg-[#1a3b2e] text-[#ecd08b]">L4A</span>
        <span class="px-3 py-1 rounded-full bg-[#7a1b26] text-[#f6ebd4]">L2</span>
      </div>
      <p class="font-type text-xs text-[#5c4030]">Dato sospechoso: 4 + 4 + 2 = <strong>10</strong>. Anótalo — se usa en la Bóveda Final.</p>
    `,
    clue: { id: "metro10", label: "Líneas = 10", icon: "🚇" }
  },
  {
    id: "harry",
    icon: "⚡",
    title: "Entrada Expo Harry Potter",
    tag: "Recuerdo",
    body: `
      <p class="text-lg">Todavía guardo en mi cabeza lo lindo que fue cuando me llevaste a la exposición de Harry Potter.</p>
      <p class="font-type text-xs mt-3 text-[#7a1b26]">Sello dorado en la esquina: <strong>III</strong> (otro guiño al desfase <strong>+3</strong> de César — y un garabato de corazón).</p>
    `
  },
  {
    id: "postit",
    icon: "📝",
    title: "Post-it manchado de café",
    tag: "Recordatorio",
    body: `
      <p class="font-hand text-2xl text-[#2c1e16] leading-snug">
        “Recordatorio urgente para Baobao:<br/>
        1) ¡BÁÑATE! Que en tus rulos se nota altiro cuando no lo haces.<br/>
        2) A veces tienes muy mala memoria, así que te dejo esto anotado: <strong>César +3</strong>.”
      </p>
    `,
    clue: { id: "cesar3", label: "Clave César +3", icon: "🔄" }
  },
  {
    id: "sobre",
    icon: "✉️",
    title: "Incidente N.° 01 — El Combo en la Wata",
    tag: "Clasificado",
    body: `
      <p class="text-lg">Cuando recién estábamos hablando y todavía no sentíamos nada… <strong>te di un combo en la wata y te dolió de verdad.</strong> Perdón, pero sigue siendo mi anécdota favorita de origen.</p>
      <div class="mt-3 p-3 rounded-xl bg-[#1a3b2e] text-[#ecd08b] font-type text-xs text-center">
        🗝️ ¡Encontraste una <strong>Llave de Latón</strong> escondida dentro del sobre!
      </div>
    `,
    grantsKey: true,
    clue: { id: "brass_key", label: "Llave de Latón", icon: "🗝️" }
  },
  {
    id: "picnic",
    icon: "🧺",
    title: "Servilleta del Primer Picnic",
    tag: "Dulce recuerdo",
    body: `
      <p class="text-lg">Doblada con cuidado. Tiene una mancha de pasto y la sensación exacta de haber estado felices con poquísimo.</p>
      <p class="font-type text-xs mt-2 text-[#5c4030]">“En nuestra placita, el tiempo siempre pasa más lento.”</p>
    `
  },
  {
    id: "infieles",
    icon: "🕵️",
    title: "Lista «Exponiendo Infieles»",
    tag: "Evidencia",
    body: `
      <ul class="font-type text-xs space-y-2 list-disc pl-5 text-[#2c1e16]">
        <li><strong>47</strong> mensajes diciendo un triste «ok».</li>
        <li><strong>12 horas</strong> jugando Roblox sin soltarnos.</li>
        <li><strong>1 búsqueda sospechosa:</strong> cómo ir al baño a hacer popó sin que Niquito te moleste.</li>
      </ul>
      <p class="text-sm italic mt-3 text-[#7a1b26]">(Sí, no te vas a salvar nunca de ese chiste.)</p>
    `
  },
  {
    id: "nico",
    icon: "🧸",
    title: "Nuestro hijo: Nicolás («Nico»)",
    tag: "Custodia compartida",
    body: `
      <p class="text-lg">Sentado en la esquina del escritorio vigilando que no hagas trampa. El peluche más importante de la familia: <strong>Nicolás</strong>, aunque todos le decimos <strong>Nico</strong>.</p>
      <div class="mt-3 p-3 rounded-xl bg-[#ebd9b4]/80 border border-[#8a6829] font-type text-xs text-[#2c1e16]">
        🧸 <em>Cartelito en su patita:</em> “Soy hijo de Baobao y Niquito. Dato para la Bóveda: mi apodo <strong>NICO</strong> tiene <strong>4 letras</strong>. ¡No me olvides, papá!”
      </div>
    `,
    clue: { id: "nico4", label: "NICO = 4", icon: "🧸" }
  }
];

function renderStage1(root) {
  root.innerHTML = `
    <section class="stage-enter space-y-5">
      <div class="text-center max-w-2xl mx-auto">
        <p class="font-type text-xs uppercase tracking-[0.22em] text-[#ecd08b]">Etapa I · Inspección</p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#f6ebd4]">El Escritorio Vintage</h2>
        <p class="text-lg text-[#d6bc90] mt-1">Toca todos los objetos sobre la madera (incluido cierto peluche vigilante) para juntar las pistas de la Bóveda y abrir el cajón cerrado.</p>
      </div>

      <div class="wood-desk rounded-3xl p-4 sm:p-7 relative">
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          ${DESK_ITEMS.map(item => {
            const seen = state.deskViewed.includes(item.id);
            return `
              <button type="button" onclick="openDeskItem('${item.id}')" class="parchment rounded-2xl p-3.5 sm:p-4 text-left hover:-translate-y-1 transition cursor-pointer flex flex-col justify-between min-h-[125px] ${seen ? 'ring-2 ring-[#c9a152]' : ''}">
                <div class="flex items-start justify-between">
                  <span class="text-2xl sm:text-3xl">${item.icon}</span>
                  ${seen ? `<span class="text-[10px] font-type text-[#1a3b2e] bg-[#ecd08b]/70 px-1.5 py-0.5 rounded">✓</span>` : `<span class="text-[10px] font-type text-[#7a1b26]">Nuevo</span>`}
                </div>
                <div class="mt-2">
                  <div class="font-type text-[10px] uppercase tracking-wider text-[#7a1b26]">${item.tag}</div>
                  <div class="font-display text-sm sm:text-base font-bold text-[#2c1e16] leading-tight">${item.title}</div>
                </div>
              </button>
            `;
          }).join("")}

          <!-- Drawer #9 -->
          <button type="button" onclick="openDrawer()" class="col-span-2 sm:col-span-1 rounded-2xl p-3.5 sm:p-4 text-left hover:-translate-y-1 transition cursor-pointer flex flex-col justify-between min-h-[125px] bg-gradient-to-br from-[#3a2216] to-[#1e100a] border-2 ${state.hasBrassKey ? 'border-[#ecd08b] shadow-[0_0_20px_rgba(236,208,139,0.28)]' : 'border-[#8a6829]/60'}">
            <div class="flex items-start justify-between">
              <span class="text-2xl sm:text-3xl">${state.drawerUnlocked ? '📂' : (state.hasBrassKey ? '🔓' : '🔒')}</span>
              <span class="text-[10px] font-type ${state.hasBrassKey ? 'text-[#ecd08b]' : 'text-[#d6bc90]/60'}">${state.hasBrassKey ? '¡Abrir!' : 'Cerrado'}</span>
            </div>
            <div class="mt-2">
              <div class="font-type text-[10px] uppercase tracking-wider text-[#ecd08b]">Cajón Secreto</div>
              <div class="font-display text-sm sm:text-base font-bold text-[#f6ebd4] leading-tight">Cajón con cerradura</div>
            </div>
          </button>
        </div>

        <!-- Subtle Coffee Mug Ring Easter Egg (#5) -->
        <div class="flex justify-end mt-2 -mb-2 pr-1">
          <button type="button" onclick="openCoffeeRingSecret()" class="coffee-ring-btn" title="¿Una mancha de café?" aria-label="Aro de café en el escritorio">
            <svg width="46" height="46" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="21" stroke="#b58353" stroke-width="3.2" stroke-opacity="0.72" stroke-dasharray="28 3 16 2 35 2"/>
              <circle cx="31" cy="29" r="18" stroke="#6f4627" stroke-width="1.5" stroke-opacity="0.65"/>
              <circle cx="14" cy="41" r="2.2" fill="#8b5a34" fill-opacity="0.55"/>
              <circle cx="47" cy="19" r="1.6" fill="#c9a152" fill-opacity="0.6"/>
              <path d="M30 33 c-2-3.5-6.5-2.5-6.5 1.3 0 2.7 6.5 6.2 6.5 6.2 s6.5-3.5 6.5-6.2 c0-3.8-4.5-4.8-6.5-1.3z" fill="#c9a152" fill-opacity="0.28"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="text-center font-type text-xs text-[#d6bc90]/75">
        Objetos revisados: ${state.deskViewed.length}/${DESK_ITEMS.length} · ${state.hasBrassKey ? 'Tienes la Llave de Latón 🗝️' : 'Te falta encontrar la llave'}
      </div>
    </section>
  `;
}

window.openDeskItem = function (id) {
  const item = DESK_ITEMS.find(x => x.id === id);
  if (!item) return;
  playPaperRustle();
  if (!state.deskViewed.includes(id)) {
    state.deskViewed.push(id);
    saveState();
  }
  if (item.grantsKey) state.hasBrassKey = true;
  if (item.clue) addClue(item.clue.id, item.clue.label, item.clue.icon);
  saveState();
  renderStage1(document.getElementById("appRoot"));
  openModal(`
    <div class="space-y-4">
      <div class="flex items-center gap-3">
        <span class="text-3xl">${item.icon}</span>
        <div>
          <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">${item.tag}</p>
          <h3 class="font-display text-xl sm:text-2xl font-bold text-[#2c1e16]">${item.title}</h3>
        </div>
      </div>
      <div class="text-[#3b281c]">${item.body}</div>
      <div class="text-right pt-2">
        <button onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-sm cursor-pointer">Guardar y cerrar</button>
      </div>
    </div>
  `);
};

window.openDrawer = function () {
  if (!state.hasBrassKey) {
    playErrorWood();
    openModal(`
      <div class="text-center space-y-3">
        <div class="text-4xl">🔒</div>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">Está cerrado con llave</h3>
        <p class="text-base text-[#5c4030]">Necesitas la <strong>Llave de Latón</strong>. Revisa el sobre del incidente más doloroso (y gracioso) del escritorio.</p>
        <button onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-sm cursor-pointer">Seguir buscando</button>
      </div>
    `);
    return;
  }
  playBrassClick();
  state.drawerUnlocked = true;
  addClue("edades_20_19", "Edades: 20 y 19 (dif 1)", "🎂");
  saveState();
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <div class="text-3xl mb-1">🗝️</div>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">¡Cajón abierto!</h3>
        <p class="font-type text-xs text-[#5c4030] mt-1">Nota encontrada: Tú tienes <strong>20</strong>, yo <strong>19</strong>. Diferencia = <strong>1</strong>.</p>
      </div>
      <div class="p-3.5 rounded-xl bg-[#ebd9b4]/70 border border-[#b5925b] text-sm text-[#3b281c]">
        Para pasar a la <strong>Etapa II (La Revancha del Test)</strong>, escribe la palabra que siempre repetimos burlándonos de ese amigo/conocido:
      </div>
      <form onsubmit="submitDrawerWord(event)" class="space-y-3">
        <input id="drawerWordInput" type="text" autocomplete="off" placeholder="Pista: empieza con Ch..." class="w-full rounded-xl bg-[#fffaf0] border border-[#b5925b] px-4 py-3 font-type text-sm text-[#2c1e16]" />
        <div id="drawerErr" class="hidden font-type text-xs text-[#7a1b26]"></div>
        <button type="submit" class="brass-btn w-full py-3 rounded-full text-sm cursor-pointer">Desbloquear Etapa II →</button>
      </form>
    </div>
  `);
};

window.submitDrawerWord = function (e) {
  e.preventDefault();
  const val = normalizeText(document.getElementById("drawerWordInput").value);
  const err = document.getElementById("drawerErr");
  if (val === "chistoso") {
    closeModal();
    unlockNextStage(2);
  } else {
    playErrorWood();
    err.textContent = val === "ok"
      ? "Otra vez con el «ok»… no, bobo."
      : "Nop, esa no es. Es literalmente como decimos «gracioso» burlándonos.";
    err.classList.remove("hidden");
  }
};

/* =========================================================================
   ETAPA 2 — LA REVANCHA DEL TEST (8 Preguntas)
   ========================================================================= */
const QUIZ_QUESTIONS = [
  {
    q: "¿Cuántas hojas tiene el trébol del grimorio de Asta (Black Clover)?",
    options: ["3 hojas", "4 hojas", "5 hojas", "6 hojas"],
    correct: 2,
    roast: "¿Y así dices que amas Black Clover? ¡En la quinta habita el demonio, bobo!",
    clue: { id: "trebol5", label: "Trébol = 5", icon: "🍀" }
  },
  {
    q: "¿A qué escuadrón de Caballeros Mágicos pertenece Asta?",
    options: ["Amanecer Dorado", "Toros Negros", "Águilas Plateadas", "Leones Carmesí"],
    correct: 1,
    roast: "¡Nooo! Asta es de los más caóticos, igual que tú cuando no te bañas."
  },
  {
    q: "Entre «El Libro de la Vida» y «Como caído del cielo», ¿cuál amas más tú?",
    options: ["El Libro de la Vida", "Como caído del cielo", "Ninguna, prefiero dormir", "No me acuerdo"],
    correct: 0,
    roast: "Como caído del cielo la amamos los dos, pero TÚ amas más El Libro de la Vida. ¡Pésima memoria!"
  },
  {
    q: "¿Quién es más probable que responda un triste «ok»?",
    options: ["Niquito", "Baobao", "El hermano", "El cajero del Little Caesars"],
    correct: 1,
    roast: "¡Mentira! Sabes perfectamente que el culpable del «ok» eres tú, bobo."
  },
  {
    q: "Exponiendo Infieles: ¿qué te da vergüenza admitir?",
    options: ["Que tienes mala memoria", "Que vas al baño a hacer popó", "Que amas las papas del Wendy's", "Que me quieres mucho"],
    correct: 1,
    roast: "Eso ya lo sabe todo el mundo… pero lo que de verdad te da vergüenza es el baño."
  },
  {
    q: "¿Cómo fue nuestro primer beso?",
    options: ["Súper de película y perfecto", "Yo no sabía besar y tú estabas usando hasta lengua", "Fue solo un piquito tímido", "No nos hemos besado"],
    correct: 1,
    roast: "¡Jajajaja no te hagas el inocente! Acuérdate bien del caos de ese primer beso."
  },
  {
    q: "¿Cómo te pillo cuando no te bañaste?",
    options: ["Por el olor a pizza", "Porque se te nota ene en los rulos", "Porque respondes «ok»", "Nunca me pillas"],
    correct: 1,
    roast: "Los rulos nunca mienten, Baobao. ¡Prueba otra!"
  }
];

function renderStage2(root) {
  const idx = state.quizIndex;
  const isTextQ = idx >= QUIZ_QUESTIONS.length;
  root.innerHTML = `
    <section class="stage-enter max-w-2xl mx-auto space-y-5">
      <div class="text-center">
        <p class="font-type text-xs uppercase tracking-[0.22em] text-[#ecd08b]">Etapa II · Homenaje a tu test de 4 preguntas</p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#f6ebd4]">La Revancha del Test</h2>
        <p class="text-base text-[#d6bc90] mt-1">Pregunta ${Math.min(idx + 1, 8)} de 8</p>
      </div>

      <div class="parchment rounded-3xl p-6 sm:p-8 space-y-5">
        ${!isTextQ ? `
          <h3 class="font-display text-xl sm:text-2xl font-bold text-[#2c1e16] leading-snug">${QUIZ_QUESTIONS[idx].q}</h3>
          <div class="grid gap-3">
            ${QUIZ_QUESTIONS[idx].options.map((opt, i) => `
              <button type="button" onclick="answerQuiz(${i})" class="w-full text-left rounded-xl bg-[#fffaf0] hover:bg-[#ecd08b]/45 border border-[#b5925b] px-4 py-3.5 text-base sm:text-lg text-[#2c1e16] transition cursor-pointer">
                <span class="font-type text-xs text-[#7a1b26] mr-2">${String.fromCharCode(65 + i)}.</span>${opt}
              </button>
            `).join("")}
          </div>
          <div id="quizRoast" class="hidden rounded-xl bg-[#7a1b26]/10 border border-[#7a1b26]/40 px-4 py-3 font-type text-xs text-[#7a1b26]"></div>
        ` : `
          <h3 class="font-display text-xl sm:text-2xl font-bold text-[#2c1e16] leading-snug">8. Última pregunta: ¿cómo le decimos a nuestro «nidito de amor» (ese lugar donde nos sentamos a existir)?</h3>
          <form onsubmit="submitQuizFinal(event)" class="space-y-4">
            <input id="q8Input" type="text" autocomplete="off" placeholder="Escribe el lugar..." class="w-full rounded-xl bg-[#fffaf0] border border-[#b5925b] px-4 py-3 font-type text-sm text-[#2c1e16]" />
            <div id="quizRoast" class="hidden rounded-xl bg-[#7a1b26]/10 border border-[#7a1b26]/40 px-4 py-3 font-type text-xs text-[#7a1b26]"></div>
            <button type="submit" class="brass-btn w-full py-3 rounded-full text-base cursor-pointer">Responder y pasar a Cifrado →</button>
          </form>
        `}
      </div>
    </section>
  `;
}

window.answerQuiz = function (choice) {
  const q = QUIZ_QUESTIONS[state.quizIndex];
  const roastBox = document.getElementById("quizRoast");
  if (choice === q.correct) {
    playSuccessChime();
    if (q.clue) addClue(q.clue.id, q.clue.label, q.clue.icon);
    state.quizIndex++;
    saveState();
    renderStage2(document.getElementById("appRoot"));
  } else {
    playErrorWood();
    roastBox.textContent = q.roast;
    roastBox.classList.remove("hidden");
    roastBox.classList.add("shake");
    setTimeout(() => roastBox.classList.remove("shake"), 380);
  }
};

window.submitQuizFinal = function (e) {
  e.preventDefault();
  const val = normalizeText(document.getElementById("q8Input").value);
  const valid = ["placita", "la placita", "plaza", "la plaza", "nidito de amor", "el nidito"];
  const roastBox = document.getElementById("quizRoast");
  if (valid.some(v => val.includes(v))) {
    state.quizDone = true;
    unlockNextStage(3);
  } else {
    playErrorWood();
    roastBox.textContent = val === "ok"
      ? "No me respondas «ok» en la pregunta 8, bobo."
      : "Pista: tiene pastito, bancas y es una plaz… ¡tú sabes!";
    roastBox.classList.remove("hidden");
  }
};

/* =========================================================================
   ETAPA 3 — MESA DE CIFRADO (César SVG + Telégrafo Morse + Rompecabezas Extra)
   ========================================================================= */
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const CAESAR_CIPHER = "QLGLWR GH DPRU B SLCCD";
const MORSE_CODE = ".-. ..- .-.. --- ...";

function caesarDecode(str, shift) {
  return str.split("").map(ch => {
    const idx = ALPHABET.indexOf(ch);
    if (idx === -1) return ch;
    return ALPHABET[(idx - shift + 26) % 26];
  }).join("");
}

function buildCaesarSVG(shift) {
  const outer = ALPHABET.split("").map((l, i) => {
    const ang = (i * 360 / 26 - 90) * Math.PI / 180;
    const x = 140 + Math.cos(ang) * 116;
    const y = 140 + Math.sin(ang) * 116;
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="#2c1e16" font-family="Special Elite, monospace" font-size="11" font-weight="bold">${l}</text>`;
  }).join("");

  const inner = ALPHABET.split("").map((l, i) => {
    const ang = (i * 360 / 26 - 90) * Math.PI / 180;
    const x = 140 + Math.cos(ang) * 80;
    const y = 140 + Math.sin(ang) * 80;
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" fill="#f6ebd4" font-family="Special Elite, monospace" font-size="10.5">${l}</text>`;
  }).join("");

  return `
    <svg viewBox="0 0 280 280" class="w-60 h-60 sm:w-64 sm:h-64 mx-auto select-none">
      <circle cx="140" cy="140" r="132" fill="#d6bc90" stroke="#8a6829" stroke-width="4"/>
      <circle cx="140" cy="140" r="99" fill="#1a3b2e" stroke="#ecd08b" stroke-width="2.5"/>
      <g>${outer}</g>
      <g style="transform-origin:140px 140px; transform:rotate(${-shift * (360 / 26)}deg); transition:transform 0.25s ease;">
        ${inner}
      </g>
      <circle cx="140" cy="140" r="56" fill="#7a1b26" stroke="#ecd08b" stroke-width="2"/>
      <text x="140" y="135" text-anchor="middle" fill="#ecd08b" font-family="Playfair Display, serif" font-size="11">Desfase</text>
      <text x="140" y="156" text-anchor="middle" fill="#f6ebd4" font-family="Special Elite, monospace" font-size="20">+${shift}</text>
    </svg>
  `;
}

function renderStage3(root) {
  const bothSolved = state.caesarSolved && state.morseSolved;
  root.innerHTML = `
    <section class="stage-enter space-y-6">
      <div class="text-center max-w-2xl mx-auto">
        <p class="font-type text-xs uppercase tracking-[0.22em] text-[#ecd08b]">Etapa III · Criptografía Vintage</p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#f6ebd4]">La Mesa de Cifrado</h2>
        <p class="text-base text-[#d6bc90] mt-1">Resuelve ambos mensajes (César y Morse) para avanzar a la bóveda.</p>
      </div>

      <div class="grid md:grid-cols-2 gap-5">
        <!-- 3A: Rueda César -->
        <div class="parchment rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-display text-xl font-bold text-[#2c1e16]">3A. Rueda de Cifrado César</h3>
            ${state.caesarSolved ? `<span class="text-xs font-type bg-[#1a3b2e] text-[#ecd08b] px-2 py-0.5 rounded-full">✓ Listo</span>` : ''}
          </div>
          <div class="bg-[#2c1e16] text-[#ecd08b] rounded-xl px-3 py-2.5 text-center font-type text-sm tracking-widest">
            ${CAESAR_CIPHER}
          </div>
          <div id="wheelWrap">${buildCaesarSVG(state.caesarShift)}</div>
          <div class="flex items-center justify-center gap-3">
            <button type="button" onclick="rotateCaesar(-1)" class="brass-btn w-10 h-10 rounded-full text-lg cursor-pointer">−</button>
            <span class="font-type text-xs text-[#4a3222] min-w-[85px] text-center">Shift: +${state.caesarShift}</span>
            <button type="button" onclick="rotateCaesar(1)" class="brass-btn w-10 h-10 rounded-full text-lg cursor-pointer">+</button>
          </div>
          <div class="flex items-center justify-between gap-2 text-xs font-type text-[#5c4030]">
            <label class="inline-flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" ${state.caesarAuto ? 'checked' : ''} onchange="toggleCaesarAuto(this.checked)" />
              <span>Activar lector automático</span>
            </label>
            <button type="button" onclick="showToast('Pista del post-it: usa desfase +3', 'gold')" class="underline cursor-pointer">Ver pista</button>
          </div>
          ${state.caesarAuto ? `
            <div class="rounded-lg bg-[#fffaf0] border border-[#b5925b] px-3 py-2 text-center font-type text-xs text-[#7a1b26]">
              Lectura actual (+${state.caesarShift}): <strong>${caesarDecode(CAESAR_CIPHER, state.caesarShift)}</strong>
            </div>
          ` : ''}
          ${!state.caesarSolved ? `
            <form onsubmit="submitCaesar(event)" class="flex gap-2">
              <input id="caesarInput" type="text" placeholder="Frase descifrada..." class="flex-1 rounded-xl bg-[#fffaf0] border border-[#b5925b] px-3 py-2 font-type text-xs text-[#2c1e16]" />
              <button type="submit" class="wax-btn px-4 py-2 rounded-xl font-type text-xs cursor-pointer">OK</button>
            </form>
          ` : `<p class="font-type text-xs text-[#1a3b2e] text-center">✓ Descifrado: “nidito de amor y pizza”</p>`}
        </div>

        <!-- 3B: Telégrafo Morse -->
        <div class="parchment rounded-3xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="font-display text-xl font-bold text-[#2c1e16]">3B. Telégrafo Morse</h3>
              ${state.morseSolved ? `<span class="text-xs font-type bg-[#1a3b2e] text-[#ecd08b] px-2 py-0.5 rounded-full">✓ Listo</span>` : ''}
            </div>
            <div class="flex flex-col items-center gap-3 py-2">
              <div id="morseBulb" class="morse-bulb"></div>
              <div class="font-type text-lg tracking-widest text-[#2c1e16] bg-[#fffaf0] border border-[#b5925b] rounded-xl px-4 py-2">
                ${MORSE_CODE}
              </div>
              <div class="flex gap-2">
                <button type="button" onclick="playMorseSeq(1)" class="brass-btn px-4 py-2 rounded-full text-xs cursor-pointer">▶ Reproducir</button>
                <button type="button" onclick="playMorseSeq(1.8)" class="px-4 py-2 rounded-full text-xs font-type border border-[#8a6829] text-[#4a3222] cursor-pointer">🐢 Lento</button>
              </div>
            </div>

            <details class="rounded-xl bg-[#ebd9b4]/70 border border-[#b5925b]/60 p-3 text-xs font-type text-[#3b281c]">
              <summary class="cursor-pointer font-bold">Tabla Morse de ayuda (abrir)</summary>
              <div class="grid grid-cols-3 gap-1.5 mt-2">
                <span>R: .-.</span><span>U: ..-</span><span>L: .-..</span>
                <span>O: ---</span><span>S: ...</span><span>A: .-</span>
              </div>
            </details>
          </div>

          ${!state.morseSolved ? `
            <form onsubmit="submitMorse(event)" class="flex gap-2 pt-2">
              <input id="morseInput" type="text" placeholder="Palabra en Morse..." class="flex-1 rounded-xl bg-[#fffaf0] border border-[#b5925b] px-3 py-2 font-type text-xs text-[#2c1e16]" />
              <button type="submit" class="wax-btn px-4 py-2 rounded-xl font-type text-xs cursor-pointer">OK</button>
            </form>
          ` : `<p class="font-type text-xs text-[#1a3b2e] text-center">✓ Descifrado: “RULOS” (los que te delatan)</p>`}
        </div>
      </div>

      ${bothSolved ? `
        <div class="wood-desk rounded-2xl p-5 text-center space-y-3 stage-enter">
          <p class="font-type text-xs text-[#ecd08b]">✓ ¡Mesa de Cifrado superada! Antes de seguir, se desbloqueó un bonus opcional:</p>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onclick="openPhotoPuzzle()" class="px-6 py-3 rounded-full font-display text-sm sm:text-base font-bold border border-[#ecd08b] bg-[#1a3b2e] text-[#ecd08b] hover:bg-[#245240] transition cursor-pointer">
              🧩 Rompecabezas Extra (Opcional) ${state.puzzleSolved ? '✓' : ''}
            </button>
            <button type="button" onclick="unlockNextStage(4)" class="brass-btn px-8 py-3 rounded-full text-sm sm:text-base cursor-pointer">
              Ir a la Bóveda Final →
            </button>
          </div>
        </div>
      ` : ''}
    </section>
  `;
}

window.rotateCaesar = function (delta) {
  playBrassClick();
  state.caesarShift = (state.caesarShift + delta + 26) % 26;
  saveState();
  renderStage3(document.getElementById("appRoot"));
};
window.toggleCaesarAuto = function (checked) {
  playBrassClick();
  state.caesarAuto = checked;
  saveState();
  renderStage3(document.getElementById("appRoot"));
};
window.submitCaesar = function (e) {
  e.preventDefault();
  const val = normalizeText(document.getElementById("caesarInput").value);
  if (val === "nidito de amor y pizza") {
    playSuccessChime();
    state.caesarSolved = true;
    saveState();
    renderStage3(document.getElementById("appRoot"));
    showToast("¡Mensaje César descifrado!", "gold");
  } else {
    playErrorWood();
    showToast(val === "ok" ? "¡Deja de responder ok, bobo!" : "Casi… revisa bien el desfase +3.", "error");
  }
};

window.playMorseSeq = function (slowFactor = 1) {
  clearMorseTimers();
  if (!soundEnabled) {
    soundEnabled = true;
    updateSoundUI();
  }
  duckBgMusic(true);
  const bulb = document.getElementById("morseBulb");
  const dot = 110 * slowFactor;
  const dash = dot * 3;
  const gap = dot;
  let t = 0;
  for (const ch of MORSE_CODE) {
    if (ch === "." || ch === "-") {
      const d = ch === "." ? dot : dash;
      morseTimers.push(setTimeout(() => {
        if (bulb) bulb.classList.add("lit");
        playMorseBeep(d);
      }, t));
      morseTimers.push(setTimeout(() => {
        if (bulb) bulb.classList.remove("lit");
      }, t + d));
      t += d + gap;
    } else {
      t += dot * 2.5;
    }
  }
  morseTimers.push(setTimeout(() => duckBgMusic(false), t + 120));
};

window.submitMorse = function (e) {
  e.preventDefault();
  const val = normalizeText(document.getElementById("morseInput").value);
  if (val === "rulos") {
    playSuccessChime();
    state.morseSolved = true;
    saveState();
    renderStage3(document.getElementById("appRoot"));
    showToast("¡Telégrafo descifrado! RULOS.", "gold");
  } else {
    playErrorWood();
    showToast(val === "ok" ? "Un «ok» en Morse no vale, bobo." : "Pista: es lo que te delata cuando no te bañas.", "error");
  }
};

/* =========================================================================
   ROMPECABEZAS EXTRA OPCIONAL (Selector 3×3 / 4×4, click/tap para intercambiar)
   ========================================================================= */
let pzSize = REGALO_CONFIG.puzzleGrillaInicial === 4 ? 4 : 3;
let pzOrder = [];
let pzSelected = null;
let pzMoves = 0;
let pzShowNumbers = false;
let pzWon = false;
let pzImgSrcCache = null;

function buildPuzzleFallbackDataUrl() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
    <defs>
      <radialGradient id="bg" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="#28503f"/>
        <stop offset="60%" stop-color="#142d23"/>
        <stop offset="100%" stop-color="#091611"/>
      </radialGradient>
    </defs>
    <rect width="600" height="600" fill="url(#bg)"/>
    <rect x="26" y="26" width="548" height="548" rx="28" fill="none" stroke="#ecd08b" stroke-width="6" stroke-dasharray="16 10"/>
    <rect x="46" y="46" width="508" height="508" rx="20" fill="none" stroke="#7a1b26" stroke-width="4"/>
    <text x="86" y="102" font-size="40" fill="#ecd08b" text-anchor="middle">✦</text>
    <text x="514" y="102" font-size="40" fill="#ecd08b" text-anchor="middle">✦</text>
    <text x="86" y="520" font-size="40" fill="#ecd08b" text-anchor="middle">✦</text>
    <text x="514" y="520" font-size="40" fill="#ecd08b" text-anchor="middle">✦</text>
    <polygon points="120,440 165,330 210,440" fill="#3a7d56" stroke="#ecd08b" stroke-width="2"/>
    <polygon points="130,365 165,280 200,365" fill="#4f9d69" stroke="#ecd08b" stroke-width="2"/>
    <polygon points="390,440 435,330 480,440" fill="#3a7d56" stroke="#ecd08b" stroke-width="2"/>
    <polygon points="400,365 435,280 470,365" fill="#4f9d69" stroke="#ecd08b" stroke-width="2"/>
    <path d="M300 265 C270 205, 195 225, 200 295 C205 365, 300 420, 300 420 C300 420, 395 365, 400 295 C405 225, 330 205, 300 265 Z" fill="#8f1d2c" stroke="#ecd08b" stroke-width="5"/>
    <text x="300" y="175" font-size="44" fill="#ecd08b" text-anchor="middle" font-family="Georgia, serif" font-weight="bold">03 · 07</text>
    <text x="300" y="318" font-size="42" fill="#f6ebd4" text-anchor="middle" font-family="Georgia, serif" font-weight="bold">B & N</text>
    <text x="300" y="485" font-size="28" fill="#f6ebd4" text-anchor="middle" font-family="Georgia, serif">Baobao & Niquito · Navidad 2026</text>
    <text x="300" y="522" font-size="18" fill="#d6bc90" text-anchor="middle" font-family="monospace">Sube puzzle.jpg junto al HTML</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function loadPuzzleSource(cb) {
  if (pzImgSrcCache) { cb(pzImgSrcCache); return; }
  const img = new Image();
  img.onload = () => {
    try {
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = (img.naturalWidth - side) / 2;
      const sy = (img.naturalHeight - side) / 2;
      const off = document.createElement("canvas");
      const outSize = Math.min(side, 720);
      off.width = outSize;
      off.height = outSize;
      off.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, outSize, outSize);
      pzImgSrcCache = off.toDataURL("image/jpeg", 0.9);
    } catch (e) {
      pzImgSrcCache = REGALO_CONFIG.puzzleImagen;
    }
    cb(pzImgSrcCache);
  };
  img.onerror = () => {
    pzImgSrcCache = buildPuzzleFallbackDataUrl();
    cb(pzImgSrcCache);
  };
  img.src = REGALO_CONFIG.puzzleImagen;
}

function initPuzzleBoard(size) {
  pzSize = size;
  pzMoves = 0;
  pzSelected = null;
  pzWon = false;
  const total = size * size;
  pzOrder = Array.from({ length: total }, (_, i) => i);
  let attempts = 0;
  do {
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pzOrder[i], pzOrder[j]] = [pzOrder[j], pzOrder[i]];
    }
    attempts++;
  } while (pzOrder.every((v, i) => v === i) && attempts < 10);
}

window.openPhotoPuzzle = function () {
  playBrassClick();
  initPuzzleBoard(pzSize);
  loadPuzzleSource(() => renderPuzzleModal());
};

window.setPuzzleSize = function (size) {
  playBrassClick();
  initPuzzleBoard(size);
  renderPuzzleModal();
};

window.shufflePuzzle = function () {
  playBrassClick();
  initPuzzleBoard(pzSize);
  renderPuzzleModal();
};

window.togglePuzzleNumbers = function () {
  playBrassClick();
  pzShowNumbers = !pzShowNumbers;
  renderPuzzleModal();
};

window.tapPuzzleTile = function (pos) {
  if (pzWon) return;
  if (pzSelected === null) {
    playBrassClick();
    pzSelected = pos;
    renderPuzzleModal();
    return;
  }
  if (pzSelected === pos) {
    pzSelected = null;
    renderPuzzleModal();
    return;
  }
  [pzOrder[pzSelected], pzOrder[pos]] = [pzOrder[pos], pzOrder[pzSelected]];
  pzSelected = null;
  pzMoves++;
  playPaperRustle();
  if (pzOrder.every((v, i) => v === i)) {
    pzWon = true;
    state.puzzleSolved = true;
    addClue("puzzle_ok", "Rompecabezas armado", "🧩");
    saveState();
    playSuccessChime();
    showToast("¡Rompecabezas completado!", "gold");
    if (state.stage === 3) renderStage3(document.getElementById("appRoot"));
    if (state.stage === 5) renderStage5(document.getElementById("appRoot"));
  }
  renderPuzzleModal();
};

function renderPuzzleModal() {
  const N = pzSize;
  const bgSize = `${N * 100}% ${N * 100}%`;
  const src = pzImgSrcCache || buildPuzzleFallbackDataUrl();

  const tilesHtml = pzOrder.map((orig, pos) => {
    const r = Math.floor(orig / N);
    const c = orig % N;
    const posX = N === 1 ? 0 : (c / (N - 1)) * 100;
    const posY = N === 1 ? 0 : (r / (N - 1)) * 100;
    const isSel = pzSelected === pos;
    return `
      <button type="button" onclick="tapPuzzleTile(${pos})"
        class="puzzle-tile ${isSel ? 'selected' : ''}"
        style="background-image:url('${src}'); background-size:${bgSize}; background-position:${posX}% ${posY}%;"
        aria-label="Pieza ${orig + 1}">
        ${pzShowNumbers && !pzWon ? `<span class="absolute top-0.5 left-1 bg-black/60 text-[#ecd08b] font-type text-[10px] px-1 rounded">${orig + 1}</span>` : ''}
      </button>
    `;
  }).join("");

  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <p class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Actividad Extra Opcional</p>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">${REGALO_CONFIG.puzzleTitulo}</h3>
        <p class="font-type text-xs text-[#5c4030] mt-1">${REGALO_CONFIG.puzzleSubtitulo}</p>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-type">
        <div class="inline-flex rounded-full overflow-hidden border border-[#8a6829]">
          <button type="button" onclick="setPuzzleSize(3)" class="px-3 py-1.5 cursor-pointer ${N === 3 ? 'bg-[#7a1b26] text-[#f6ebd4]' : 'bg-[#fffaf0] text-[#4a3222]'}">3×3 (9)</button>
          <button type="button" onclick="setPuzzleSize(4)" class="px-3 py-1.5 cursor-pointer ${N === 4 ? 'bg-[#7a1b26] text-[#f6ebd4]' : 'bg-[#fffaf0] text-[#4a3222]'}">4×4 (16)</button>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="togglePuzzleNumbers()" class="px-2.5 py-1 rounded-full border border-[#8a6829] text-[#4a3222] bg-[#fffaf0] cursor-pointer">${pzShowNumbers ? 'Ocultar #' : 'Ver #'}</button>
          <button type="button" onclick="shufflePuzzle()" class="px-2.5 py-1 rounded-full border border-[#8a6829] text-[#4a3222] bg-[#fffaf0] cursor-pointer">🔀 Mezclar</button>
        </div>
      </div>

      <div class="max-w-xs sm:max-w-sm mx-auto">
        <div class="puzzle-grid ${pzWon ? 'puzzle-solved-grid' : ''}" style="grid-template-columns: repeat(${N}, 1fr);">
          ${tilesHtml}
        </div>
      </div>

      ${pzWon ? `
        <div class="rounded-xl bg-[#1a3b2e] text-[#ecd08b] p-3 text-center font-type text-xs leading-relaxed">
          🎉 ${REGALO_CONFIG.puzzleMensajeVictoria} (${pzMoves} movimientos)
        </div>
      ` : `
        <p class="text-center font-type text-xs text-[#5c4030]">Movimientos: <strong>${pzMoves}</strong>${pzSelected !== null ? ' · Ahora toca otra pieza para intercambiar' : ' · Toca una pieza'}</p>
      `}

      <div class="text-right">
        <button type="button" onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-xs cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}

/* =========================================================================
   ETAPA 4 — BÓVEDA FINAL (Línea de Tiempo + Matemáticas + Integral + Diales 4-3-6-9-5)
   ========================================================================= */
const TIMELINE_EVENTS = [
  "Combo en la wata (antes de pololear)",
  "Nuestro primer beso (caótico)",
  "Expo de Harry Potter",
  "Nuestro primer picnic",
  "Quedarme a dormir en tu casa",
  "Tu hermano llegando en el peor segundo"
];

function clueStatusBadge(ids) {
  const ok = ids.every(id => hasClue(id));
  return ok
    ? `<span class="inline-block mt-1.5 text-[10px] text-[#a6e0b9]">✓ Pistas listas</span>`
    : `<span class="inline-block mt-1.5 text-[10px] text-[#f5b7bd]">Falta pista en I</span>`;
}

function renderStage4(root) {
  const allCluesFound = ["fecha_0307", "wendys6", "metro10", "cesar3", "edades_20_19", "trebol5", "nico4"].every(hasClue);
  root.innerHTML = `
    <section class="stage-enter space-y-6">
      <div class="text-center max-w-2xl mx-auto">
        <p class="font-type text-xs uppercase tracking-[0.22em] text-[#ecd08b]">Etapa IV · Seguridad Máxima</p>
        <h2 class="font-display text-3xl sm:text-4xl font-bold text-[#f6ebd4]">La Bóveda Final</h2>
        <p class="font-type text-xs text-[#d6bc90]/85 mt-1">Ahora con clave reforzada de <strong>5 dígitos</strong> (incluye una integral relax sin trigonometría).</p>
      </div>

      <!-- 4A: Timeline -->
      <div class="parchment rounded-3xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <h3 class="font-display text-xl font-bold text-[#2c1e16]">4A. Ordena nuestra historia (de primero a último)</h3>
          ${state.timelineSolved ? `<span class="text-xs font-type bg-[#1a3b2e] text-[#ecd08b] px-2.5 py-0.5 rounded-full">✓ Ordenado</span>` : ''}
        </div>
        <div class="space-y-2">
          ${state.timelineOrder.map((evIdx, pos) => `
            <div class="flex items-center justify-between gap-2 rounded-xl bg-[#fffaf0] border border-[#b5925b] px-3 py-2.5">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="w-6 h-6 rounded-full bg-[#7a1b26] text-[#f6ebd4] text-xs font-type flex items-center justify-center shrink-0">${pos + 1}</span>
                <span class="text-sm sm:text-base text-[#2c1e16]">${TIMELINE_EVENTS[evIdx]}</span>
              </div>
              ${!state.timelineSolved ? `
                <div class="flex gap-1 shrink-0">
                  <button type="button" onclick="moveTimeline(${pos}, -1)" ${pos === 0 ? 'disabled' : ''} class="px-2 py-1 rounded bg-[#ebd9b4] border border-[#b5925b] text-xs disabled:opacity-30 cursor-pointer">▲</button>
                  <button type="button" onclick="moveTimeline(${pos}, 1)" ${pos === TIMELINE_EVENTS.length - 1 ? 'disabled' : ''} class="px-2 py-1 rounded bg-[#ebd9b4] border border-[#b5925b] text-xs disabled:opacity-30 cursor-pointer">▼</button>
                </div>
              ` : ''}
            </div>
          `).join("")}
        </div>
        ${!state.timelineSolved ? `
          <button type="button" onclick="checkTimeline()" class="brass-btn w-full sm:w-auto px-6 py-2.5 rounded-full text-sm cursor-pointer">Comprobar orden</button>
        ` : ''}
      </div>

      ${state.timelineSolved ? `
        <!-- 4B: Math Board (5 dígitos: A, B, C, D + Integral E) -->
        <div class="parchment rounded-3xl p-5 sm:p-6 space-y-4 stage-enter">
          <div class="flex items-start justify-between flex-wrap gap-2">
            <div>
              <h3 class="font-display text-xl font-bold text-[#2c1e16]">4B. Pizarra Matemática (5 dígitos)</h3>
              <p class="font-type text-xs text-[#5c4030] mt-0.5">Cada pista del bolsillo forma los dígitos A–D, y una integral indefinida sencilla te da el Dígito E.</p>
            </div>
            ${!allCluesFound ? `
              <button type="button" onclick="goToStage(1)" class="px-3 py-1 rounded-full bg-[#7a1b26] text-[#f6ebd4] font-type text-[11px] hover:brightness-110 cursor-pointer">
                ← Buscar pistas en I
              </button>
            ` : ''}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 font-type text-xs">
            <div class="lg:col-span-2 rounded-xl bg-[#1a3b2e] text-[#f6ebd4] p-3 text-center flex flex-col justify-between">
              <div>
                <div class="text-[#ecd08b] mb-1">Dígito A</div>
                <div class="text-sm font-bold">(📅 Día + Mes) − 🍟 WENDYS</div>
                <div class="text-[10px] text-[#d6bc90]/80 mt-1">Aniversario − letras de WENDYS</div>
              </div>
              ${clueStatusBadge(["fecha_0307", "wendys6"])}
            </div>

            <div class="lg:col-span-2 rounded-xl bg-[#1a3b2e] text-[#f6ebd4] p-3 text-center flex flex-col justify-between">
              <div>
                <div class="text-[#ecd08b] mb-1">Dígito B</div>
                <div class="text-sm font-bold">√(🚇 Líneas − (🎂 dif. edades))</div>
                <div class="text-[10px] text-[#d6bc90]/80 mt-1">Suma Metro − (tú − yo)</div>
              </div>
              ${clueStatusBadge(["metro10", "edades_20_19"])}
            </div>

            <div class="lg:col-span-2 rounded-xl bg-[#1a3b2e] text-[#f6ebd4] p-3 text-center flex flex-col justify-between">
              <div>
                <div class="text-[#ecd08b] mb-1">Dígito C</div>
                <div class="text-sm font-bold">(🍀 Trébol² − (🎂 dif.)) ÷ 🧸 NICO</div>
                <div class="text-[10px] text-[#d6bc90]/80 mt-1">Asta² − 1 dividido por letras de Nico</div>
              </div>
              ${clueStatusBadge(["trebol5", "edades_20_19", "nico4"])}
            </div>

            <div class="lg:col-span-2 rounded-xl bg-[#1a3b2e] text-[#f6ebd4] p-3 text-center flex flex-col justify-between">
              <div>
                <div class="text-[#ecd08b] mb-1">Dígito D</div>
                <div class="text-sm font-bold">(🎂 Tú + Yo) − (🚇 Líneas × 🔄 César)</div>
                <div class="text-[10px] text-[#d6bc90]/80 mt-1">Suma edades − (Metro × desfase)</div>
              </div>
              ${clueStatusBadge(["edades_20_19", "metro10", "cesar3"])}
            </div>

            <div class="sm:col-span-2 lg:col-span-4 rounded-xl bg-[#2a1d10] border border-[#ecd08b]/60 text-[#f6ebd4] p-3.5 text-center flex flex-col justify-between">
              <div>
                <div class="text-[#ecd08b] mb-1.5">Dígito E · Integral indefinida (sin trigonometría)</div>
                <div class="flex flex-wrap items-center justify-center gap-1.5 text-base sm:text-lg font-display italic text-[#fff6e0]">
                  <span class="text-3xl leading-none not-italic text-[#ecd08b]">∫</span>
                  <span>60x<sup>2</sup>(x<sup>3</sup> + 1)<sup>3</sup> dx</span>
                  <span>=</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#7a1b26] text-[#ecd08b] not-italic font-type text-sm">k</span>
                  <span>(x<sup>3</sup> + 1)<sup>4</sup> + C</span>
                </div>
                <div class="text-[11px] text-[#d6bc90] mt-2">El <strong>Dígito E</strong> es el coeficiente numérico <strong>k</strong>.</div>
              </div>
              <span class="inline-block mt-1.5 text-[10px] text-[#ecd08b]">✨ Pista: usa sustitución u = x³ + 1</span>
            </div>
          </div>

          <details class="rounded-xl bg-[#ebd9b4]/70 border border-[#b5925b]/70 p-3 text-xs font-type text-[#3b281c]">
            <summary class="cursor-pointer font-bold">¿Te falta recordar de dónde sale cada pista o ayuda con la integral? (abrir guía)</summary>
            <ul class="mt-2 space-y-1 list-disc pl-5">
              <li><strong>📅 03/07</strong> → Etapa 0 (día = 3, mes = 7).</li>
              <li><strong>🍟 WENDYS</strong> → Boleta en el Escritorio (Etapa I).</li>
              <li><strong>🚇 Líneas</strong> → Boleto de Metro en el Escritorio (Etapa I).</li>
              <li><strong>🔄 César</strong> → Post-it del Escritorio / Etapa III.</li>
              <li><strong>🧸 NICO</strong> → Peluche Nicolás en el Escritorio (Etapa I).</li>
              <li><strong>🎂 Edades</strong> → Cajón Secreto (Etapa I).</li>
              <li><strong>🍀 Trébol</strong> → Pregunta 1 del Test (Etapa II).</li>
              <li><strong>∫ Integral E</strong> → Haz <em>u = x³ + 1</em> ⇒ <em>du = 3x² dx</em>. Cambia 60x² dx por 20 du, integra <em>20u³ du</em> y divide 20 por el nuevo exponente (4).</li>
            </ul>
          </details>
        </div>

        <!-- 4C: Vault Door (5 Dials) -->
        <div class="wood-desk rounded-3xl p-5 sm:p-8 text-center space-y-5 stage-enter">
          <h3 class="font-display text-2xl font-bold text-[#ecd08b]">4C. Puerta de la Bóveda (5 diales)</h3>
          <div id="vaultHandle" class="mx-auto w-20 h-20 rounded-full border-4 border-[#ecd08b] bg-[#7a1b26] flex items-center justify-center shadow-xl ${state.vaultSolved ? 'vault-unlock-spin' : ''}">
            <span class="font-display text-2xl font-bold text-[#f6ebd4]">✦</span>
          </div>
          <div class="flex items-center justify-center gap-2 sm:gap-4">
            ${state.dials.map((d, i) => `
              <div class="flex flex-col items-center gap-1.5">
                <span class="font-type text-[10px] text-[#ecd08b]/80">${["A","B","C","D","E"][i]}</span>
                <button type="button" onclick="turnDial(${i}, 1)" class="brass-btn w-10 sm:w-11 h-8 rounded-lg text-sm cursor-pointer">▲</button>
                <div class="w-11 sm:w-12 h-14 sm:h-16 rounded-xl bg-[#0b1914] border-2 border-[#c9a152] flex items-center justify-center font-type text-2xl sm:text-3xl text-[#ecd08b] shadow-inner">${d}</div>
                <button type="button" onclick="turnDial(${i}, -1)" class="brass-btn w-10 sm:w-11 h-8 rounded-lg text-sm cursor-pointer">▼</button>
              </div>
            `).join("")}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3">
            <button type="button" onclick="tryOpenVault()" class="wax-btn px-8 py-3 rounded-full font-display text-base font-bold cursor-pointer">
              Girar manilla y abrir
            </button>
            <button type="button" onclick="openPhotoPuzzle()" class="px-4 py-2.5 rounded-full font-type text-xs border border-[#c9a152]/60 text-[#ecd08b] hover:bg-[#1a3b2e] cursor-pointer">
              🧩 Rompecabezas extra
            </button>
          </div>
        </div>
      ` : ''}
    </section>
  `;
}

window.moveTimeline = function (pos, delta) {
  const target = pos + delta;
  if (target < 0 || target >= state.timelineOrder.length) return;
  playBrassClick();
  const arr = [...state.timelineOrder];
  [arr[pos], arr[target]] = [arr[target], arr[pos]];
  state.timelineOrder = arr;
  saveState();
  renderStage4(document.getElementById("appRoot"));
};

window.checkTimeline = function () {
  const ok = state.timelineOrder.every((v, i) => v === i);
  if (ok) {
    playSuccessChime();
    state.timelineSolved = true;
    saveState();
    renderStage4(document.getElementById("appRoot"));
    showToast("¡Memoria desbloqueada! Ahora calcula la clave de 5 dígitos.", "gold");
  } else {
    playErrorWood();
    showToast("Mmm… el orden no es ese. Recuerda: primero fue el combo en la wata y al final tu hermano.", "error");
  }
};

window.turnDial = function (i, delta) {
  playBrassClick();
  state.dials[i] = (state.dials[i] + delta + 10) % 10;
  saveState();
  renderStage4(document.getElementById("appRoot"));
};

window.tryOpenVault = function () {
  const code = state.dials.join("");
  if (code === "43695") {
    playWaxCrack();
    state.vaultSolved = true;
    saveState();
    renderStage4(document.getElementById("appRoot"));
    setTimeout(() => unlockNextStage(5), 1150);
  } else if (code.startsWith("4369")) {
    playErrorWood();
    showToast("¡Casi! Ya tienes A-B-C-D (4-3-6-9), solo revisa el coeficiente k de la integral para el Dígito E.", "error");
  } else if (code.startsWith("0307") || code === "00307") {
    playErrorWood();
    showToast("No seas flojo, ese es nuestro aniversario. ¡Haz las matemáticas!", "error");
  } else if (code === "12345") {
    playErrorWood();
    showToast("¿En serio probaste 12345? Te tengo más fe.", "error");
  } else {
    playErrorWood();
    showToast("La bóveda no cede. Revisa A, B, C, D y la integral de E.", "error");
  }
};

/* =========================================================================
   ETAPA 5 — GRAN FINAL (Sobre, Carta, Vinilo Lado B, Polaroids, Puzzle, Cuponera)
   ========================================================================= */
let twTimer = null;
function renderStage5(root) {
  const allCoupons = [
    ...(state.secretUnlocked ? [REGALO_CONFIG.cuponSecreto] : []),
    ...(state.fiestaUnlocked ? [REGALO_CONFIG.cuponFiesta] : []),
    ...REGALO_CONFIG.cupones
  ];

  const trackId = extractSpotifyTrackId(REGALO_CONFIG.spotifyTrackUrl);
  const spotifyEmbedHtml = trackId
    ? `<iframe class="rounded-xl w-full mt-3" src="https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0" height="80" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`
    : "";

  root.innerHTML = `
    <section class="stage-enter space-y-8 max-w-4xl mx-auto">
      <div class="text-center">
        <p class="font-type text-xs uppercase tracking-[0.24em] text-[#ecd08b]">Etapa V · Expediente Abierto</p>
        <h2 class="font-display text-3xl sm:text-5xl font-extrabold text-[#f6ebd4]">Feliz Navidad, ${REGALO_CONFIG.para}</h2>
        <p class="font-hand text-2xl text-[#d6bc90] mt-1">Todo tuyo, con amor de ${REGALO_CONFIG.de} (y de Nico 🧸)</p>
      </div>

      <!-- 5.1 Sobre con Sello de Lacre y Carta -->
      <div class="space-y-4">
        ${!state.sealBroken ? `
          <div class="parchment rounded-3xl p-8 sm:p-12 text-center cursor-pointer hover:scale-[1.01] transition" onclick="breakSeal(this)">
            <p class="font-type text-xs uppercase tracking-widest text-[#7a1b26] mb-5">Toca el sello de lacre para abrir tu carta</p>
            <div class="relative inline-flex items-center justify-center w-24 h-24">
              <div class="seal-half seal-left w-12 h-24 rounded-l-full bg-[#7a1b26] border-y-2 border-l-2 border-[#ecd08b] flex items-center justify-end pr-0.5 shadow-xl">
                <span class="font-display text-2xl font-bold text-[#f6ebd4]">N</span>
              </div>
              <div class="seal-half seal-right w-12 h-24 rounded-r-full bg-[#7a1b26] border-y-2 border-r-2 border-[#ecd08b] flex items-center justify-start pl-0.5 shadow-xl">
                <span class="font-display text-2xl font-bold text-[#f6ebd4]">&B</span>
              </div>
            </div>
          </div>
        ` : `
          <article class="parchment rounded-3xl p-6 sm:p-10 space-y-4 stage-enter">
            <div class="flex items-center justify-between flex-wrap gap-2 border-b border-[#b5925b]/50 pb-3">
              <span class="font-type text-xs text-[#7a1b26]">${REGALO_CONFIG.fechaCarta}</span>
              <button type="button" onclick="replayTypewriter()" class="font-type text-xs underline text-[#5c4030] hover:text-[#7a1b26] cursor-pointer">↺ Releer suave</button>
            </div>
            <div id="letterBody" class="space-y-3.5 text-lg sm:text-xl leading-relaxed text-[#2c1e16]">
              ${REGALO_CONFIG.cartaParrafos.map(p => `<p>${p}</p>`).join("")}
            </div>
            <p class="font-hand text-3xl text-[#7a1b26] text-right pt-2">${REGALO_CONFIG.cartaFirma}</p>
          </article>
        `}
      </div>

      <!-- 5.2 Tocadiscos Vintage (+ Secreto #6 Lado B al tocar el vinilo 3 veces) -->
      <div class="wood-desk rounded-3xl p-5 sm:p-7 space-y-4">
        <div class="flex flex-col sm:flex-row items-center gap-5">
          <button id="vinylDiscEl" type="button" onclick="tapVinylDisc()" class="w-28 h-28 rounded-full bg-gradient-to-br from-[#141414] via-[#2a2a2a] to-[#0a0a0a] border-4 border-[#c9a152] flex items-center justify-center shrink-0 vinyl-spin shadow-2xl cursor-pointer focus:outline-none hover:brightness-110 transition" title="Vinilo 03·07">
            <div class="w-10 h-10 rounded-full bg-[#7a1b26] border border-[#ecd08b] flex items-center justify-center text-[10px] font-display text-[#f6ebd4]">03·07</div>
          </button>
          <div class="flex-1 text-center sm:text-left space-y-2 w-full">
            <p class="font-type text-[11px] uppercase tracking-widest text-[#ecd08b]">Nuestra canción</p>
            <h3 class="font-display text-2xl font-bold text-[#f6ebd4]">${REGALO_CONFIG.cancionTitulo}</h3>
            <p class="text-base text-[#d6bc90]">${REGALO_CONFIG.cancionArtista}</p>
            <div class="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
              <a href="${REGALO_CONFIG.spotifyTrackUrl || REGALO_CONFIG.spotifySearchUrl}" target="_blank" rel="noopener noreferrer" class="brass-btn px-4 py-2 rounded-full text-xs inline-flex items-center gap-1.5">
                ♫ Abrir en Spotify
              </a>
              <button type="button" onclick="playMusicBox()" class="px-4 py-2 rounded-full text-xs font-type border border-[#c9a152]/60 text-[#ecd08b] hover:bg-[#1a3b2e] cursor-pointer">
                ♪ Cajita musical
              </button>
            </div>
            ${spotifyEmbedHtml}
          </div>
        </div>

        <div class="border-t border-[#c9a152]/30 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-type">
          <div class="text-[#d6bc90]">
            <span class="text-[#ecd08b]">♫ Fondo:</span> ${REGALO_CONFIG.musicaFondoTitulo} · <em>${REGALO_CONFIG.musicaFondoSubtitulo}</em>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="toggleBgMusic()" class="px-3 py-1.5 rounded-full bg-[#1a3b2e] border border-[#c9a152]/60 text-[#ecd08b] hover:bg-[#245240] cursor-pointer">
              ${bgPlaying ? '❚❚ Pausar fondo' : '▶ Reproducir fondo'}
            </button>
            <a href="${REGALO_CONFIG.musicaFondoSpotifyTrackUrl || REGALO_CONFIG.musicaFondoSpotifySearchUrl}" target="_blank" rel="noopener noreferrer" class="underline text-[#d6bc90] hover:text-[#ecd08b]">Spotify</a>
            <a href="${REGALO_CONFIG.musicaFondoYoutubeSearchUrl}" target="_blank" rel="noopener noreferrer" class="underline text-[#d6bc90] hover:text-[#ecd08b]">YouTube</a>
          </div>
        </div>
      </div>

      <!-- 5.3 Galería Polaroid (3×3 con foto #09 de Nico) -->
      <div class="space-y-4">
        <h3 class="font-display text-2xl font-bold text-[#ecd08b] text-center">Galería de Recuerdos</h3>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          ${REGALO_CONFIG.fotos.map((f, i) => `
            <button type="button" onclick="openLightbox(${i})" class="bg-[#faf4e8] p-2 pb-5 rounded-md shadow-xl border border-[#d6bc90] hover:-translate-y-1 transition cursor-pointer text-left" style="transform: rotate(${(i % 2 === 0 ? -1.4 : 1.4)}deg)">
              <img src="${f.src}" alt="${f.caption}" class="w-full aspect-square object-cover rounded-sm bg-[#2c1e16]"
                onerror="this.onerror=null; this.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 240 240%22><rect width=%22240%22 height=%22240%22 fill=%22%2320332b%22/><rect x=%2216%22 y=%2216%22 width=%22208%22 height=%22208%22 fill=%22none%22 stroke=%22%23c9a152%22 stroke-dasharray=%226 4%22/><text x=%22120%22 y=%22112%22 text-anchor=%22middle%22 fill=%22%23ecd08b%22 font-family=%22serif%22 font-size=%2216%22>Postal Vintage</text><text x=%22120%22 y=%22138%22 text-anchor=%22middle%22 fill=%22%23d6bc90%22 font-family=%22monospace%22 font-size=%2213%22>${f.src}</text></svg>');" />
              <p class="font-hand text-base text-[#2c1e16] leading-tight mt-2 text-center truncate">${f.caption}</p>
            </button>
          `).join("")}
        </div>

        <!-- Botón Extra Opcional de Rompecabezas -->
        <div class="text-center pt-1">
          <button type="button" onclick="openPhotoPuzzle()" class="brass-btn px-6 py-2.5 rounded-full text-sm cursor-pointer">
            🧩 Abrir Rompecabezas de Nosotros (3×3 o 4×4) ${state.puzzleSolved ? '✓' : ''}
          </button>
        </div>
      </div>

      <!-- 5.4 Cuponera Vintage -->
      <div class="space-y-4">
        <div class="text-center">
          <h3 class="font-display text-2xl font-bold text-[#ecd08b]">Cuponera Oficial de Navidad</h3>
          <p class="font-type text-xs text-[#d6bc90]">Toca un cupón para estamparlo como <strong>CANJEADO</strong> cuando lo uses.</p>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          ${allCoupons.map(c => {
            const redeemed = state.redeemedCoupons.includes(c.id);
            return `
              <button type="button" onclick="toggleCoupon('${c.id}')" class="coupon-card rounded-2xl p-4 text-left shadow-lg hover:-translate-y-0.5 transition cursor-pointer">
                <div class="flex items-start justify-between gap-2">
                  <span class="font-type text-[10px] tracking-widest text-[#7a1b26]">CUPÓN N.° ${c.num}</span>
                  <span class="text-xl">${c.icono}</span>
                </div>
                <h4 class="font-display text-lg font-bold text-[#2c1e16] mt-1">${c.titulo}</h4>
                <p class="text-sm text-[#4a3222] mt-1 leading-snug">${c.desc}</p>
                ${redeemed ? `<div class="stamp-redeemed"><span>CANJEADO</span></div>` : ''}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    </section>
  `;
}

window.breakSeal = function (el) {
  el.classList.add("seal-broken");
  playWaxCrack();
  setTimeout(() => {
    state.sealBroken = true;
    saveState();
    renderStage5(document.getElementById("appRoot"));
  }, 650);
};

window.replayTypewriter = function () {
  if (twTimer) { clearInterval(twTimer); twTimer = null; }
  const box = document.getElementById("letterBody");
  if (!box) return;
  const full = REGALO_CONFIG.cartaParrafos.join("\n\n");
  box.innerHTML = `<p id="twOut" class="whitespace-pre-line"></p>`;
  const out = document.getElementById("twOut");
  let i = 0;
  twTimer = setInterval(() => {
    out.textContent += full[i] || "";
    i++;
    if (i >= full.length) { clearInterval(twTimer); twTimer = null; }
  }, 18);
};

window.toggleCoupon = function (id) {
  playStampThud();
  if (state.redeemedCoupons.includes(id)) {
    state.redeemedCoupons = state.redeemedCoupons.filter(x => x !== id);
  } else {
    state.redeemedCoupons.push(id);
  }
  saveState();
  renderStage5(document.getElementById("appRoot"));
};

window.openLightbox = function (idx) {
  const f = REGALO_CONFIG.fotos[idx];
  const prev = (idx - 1 + REGALO_CONFIG.fotos.length) % REGALO_CONFIG.fotos.length;
  const next = (idx + 1) % REGALO_CONFIG.fotos.length;
  openModal(`
    <div class="space-y-3 text-center">
      <img src="${f.src}" alt="${f.caption}" class="w-full max-h-[60vh] object-contain rounded-xl bg-[#20332b]"
        onerror="this.onerror=null; this.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 360 280%22><rect width=%22360%22 height=%22280%22 fill=%22%2320332b%22/><text x=%22180%22 y=%22130%22 text-anchor=%22middle%22 fill=%22%23ecd08b%22 font-family=%22serif%22 font-size=%2220%22>Sube tu foto aquí</text><text x=%22180%22 y=%22160%22 text-anchor=%22middle%22 fill=%22%23d6bc90%22 font-family=%22monospace%22 font-size=%2216%22>${f.src}</text></svg>');" />
      <p class="font-hand text-2xl text-[#2c1e16]">${f.caption}</p>
      <div class="flex items-center justify-between pt-1">
        <button onclick="openLightbox(${prev})" class="brass-btn px-4 py-1.5 rounded-full text-xs cursor-pointer">← Anterior</button>
        <button onclick="closeModal()" class="font-type text-xs underline text-[#5c4030] cursor-pointer">Cerrar</button>
        <button onclick="openLightbox(${next})" class="brass-btn px-4 py-1.5 rounded-full text-xs cursor-pointer">Siguiente →</button>
      </div>
    </div>
  `);
};

/* =========================================================================
   SECRETO #1: TRÉBOL DE 5 HOJAS ("Hushushus")
   ========================================================================= */
document.getElementById("cloverBtn").addEventListener("click", () => {
  playBrassClick();
  if (state.secretUnlocked) {
    showPostdataModal();
    return;
  }
  openModal(`
    <div class="text-center space-y-4">
      <div class="text-4xl">🍀</div>
      <h3 class="font-display text-2xl font-bold text-[#2c1e16]">¡Encontraste el trébol de 5 hojas!</h3>
      <p class="text-base text-[#5c4030]">Para abrir la <strong>Postdata Secreta</strong> y el cupón oculto N.° 000, escribe la palabra meme secreta:</p>
      <form onsubmit="submitSecretWord(event)" class="space-y-3">
        <input id="secretWordInput" type="text" autocomplete="off" placeholder="Pista: empieza con H..." class="w-full rounded-xl bg-[#fffaf0] border border-[#b5925b] px-4 py-3 font-type text-sm text-[#2c1e16]" />
        <div id="secretErr" class="hidden font-type text-xs text-[#7a1b26]"></div>
        <button type="submit" class="brass-btn w-full py-2.5 rounded-full text-sm cursor-pointer">Desbloquear secreto</button>
      </form>
    </div>
  `);
});

window.submitSecretWord = function (e) {
  e.preventDefault();
  const val = normalizeText(document.getElementById("secretWordInput").value);
  if (val === "hushushus") {
    state.secretUnlocked = true;
    addClue("secreto_000", "Cupón N.° 000", "🍀");
    registerSecret("clover_hushushus", "🍀 ¡Postdata secreta desbloqueada!", ["🍀", "♥", "✨", "🎄"]);
    saveState();
    if (state.stage === 5) renderStage5(document.getElementById("appRoot"));
    showPostdataModal();
  } else {
    playErrorWood();
    const err = document.getElementById("secretErr");
    err.textContent = "Nop… esa no es la palabra meme.";
    err.classList.remove("hidden");
  }
};

function showPostdataModal() {
  openModal(`
    <div class="space-y-4">
      <div class="text-center">
        <span class="font-type text-[10px] uppercase tracking-widest text-[#7a1b26]">Archivo Oculto</span>
        <h3 class="font-display text-2xl font-bold text-[#2c1e16]">${REGALO_CONFIG.postdataTitulo}</h3>
      </div>
      <p class="text-lg leading-relaxed text-[#3b281c]">${REGALO_CONFIG.postdataTexto}</p>
      <div class="rounded-xl bg-[#1a3b2e] text-[#ecd08b] p-3 text-center font-type text-xs">
        🍀 ¡Se desbloqueó el <strong>Cupón N.° 000 · Pacto Anti-«ok»</strong> en tu cuponera de la Etapa V!
      </div>
      <div class="text-right">
        <button onclick="closeModal()" class="brass-btn px-5 py-2 rounded-full text-sm cursor-pointer">Cerrar</button>
      </div>
    </div>
  `);
}
