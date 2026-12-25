/* =========================================================================
   REGALO_CONFIG — ¡EDITA TODO LO PERSONAL AQUÍ EN UN SOLO LUGAR!
   ========================================================================= */
const REGALO_CONFIG = {
  para: "Baobao",
  de: "Niquito",
  fechaCarta: "24 de diciembre de 2026",

  // 0. MÚSICA DE FONDO ("Te amo y más" — El Libro de la Vida):
  // Guarda el audio como "te_amo_y_mas.mp3" en la MISMA carpeta que este HTML.
  musicaFondoTitulo: "Te amo y más",
  musicaFondoSubtitulo: "El Libro de la Vida",
  musicaFondoArchivo: "te_amo_y_mas.mp3",
  musicaFondoVolumen: 0.30,
  musicaFondoSpotifyTrackUrl: "", // opcional: link directo https://open.spotify.com/track/...
  musicaFondoSpotifySearchUrl: "https://open.spotify.com/search/Te%20amo%20y%20m%C3%A1s%20El%20Libro%20de%20la%20Vida",
  musicaFondoYoutubeSearchUrl: "https://www.youtube.com/results?search_query=Te+amo+y+mas+El+Libro+de+la+Vida",

  // 1. SPOTIFY (Canción destacada en el Tocadiscos de la Etapa V):
  cancionTitulo: "Mi otra mitad",
  cancionArtista: "Gonzalo Avila",
  spotifyTrackUrl: "",
  spotifySearchUrl: "https://open.spotify.com/search/Mi%20otra%20mitad%20Gonzalo%20Avila",

  // 2. CARTA PRINCIPAL (reemplaza el texto placeholder por tu carta real):
  cartaParrafos: [
    "Mi Baobao:",
    "Si estás leyendo esto es porque sobreviviste al interrogatorio, al cifrado César, al Morse, al rompecabezas extra, a las matemáticas (¡hasta a una integral!) con la ayuda de Nico y a que te recordaran lo de los rulos. Gracias por seguirme el juego incluso a distancia.",
    "Hice este pequeño expediente porque quería devolverte un poquito de lo lindo que fue tu calendario de adviento para mí. [AQUÍ PEGA TU CARTA LARGA REAL: recuerda poner todo lo que sientes por él, cómo se conocieron, cuánto lo extrañas en Navidad y lo mucho que te gusta ser su Niquito.]",
    "Aunque hoy nos separen kilómetros, cada bobada tuya, cada pizza en el Little Caesars, cada ida en la Línea 4, nuestro hijo Nicolás vigilándonos y cada risa en el nidito siguen siendo mi lugar favorito.",
    "Feliz Navidad, amor mío. Te amo muchísimo."
  ],
  cartaFirma: "Tu Niquito ♥",

  // 3. POSTDATA SECRETA (solo se abre al encontrar el trébol de 5 hojas y escribir "Hushushus"):
  postdataTitulo: "Postdata Clasificada · Solo para Baobao",
  postdataTexto: "[AQUÍ PEGA TU POSTDATA SECRETA: algún mensaje extra, una promesa especial, un chiste prohibido o la pista de una sorpresa real cuando se vuelvan a ver.] ¡Y recuerda dejar de responderme solo «ok», bobo!",

  // 4. GALERÍA DE FOTOS POLAROID (foto1.jpg ... foto9.jpg en la misma carpeta):
  fotos: [
    { src: "foto1.jpg", caption: "Nosotros siendo los más felices · #01" },
    { src: "foto2.jpg", caption: "Salida favorita del año · #02" },
    { src: "foto3.jpg", caption: "Caritas de bobos · #03" },
    { src: "foto4.jpg", caption: "Pizza, papas y amor · #04" },
    { src: "foto5.jpg", caption: "Nuestro nidito · #05" },
    { src: "foto6.jpg", caption: "Un recuerdo para guardar · #06" },
    { src: "foto7.jpg", caption: "Puro cariño a distancia · #07" },
    { src: "foto8.jpg", caption: "Feliz Navidad, Baobao · #08" },
    { src: "foto9.jpg", caption: "Nuestro hijo oficial: Nicolás (Nico) · #09" }
  ],

  // 5. CUPONERA VINTAGE:
  cupones: [
    { id: "c001", num: "001", titulo: "Día Oficial del «Sí a Todo»", desc: "Durante 24 horas completas, Niquito dice sí a tus planes, antojos y caprichos (términos legales sujetos a sentido común).", icono: "👑" },
    { id: "c002", num: "002", titulo: "Pizza Little Caesars + Papas del Wendy's", desc: "Combo sagrado 100% pagado por Niquito para comer sin culpa y reírnos de cualquier cosa.", icono: "🍕" },
    { id: "c003", num: "003", titulo: "Función Privada: Tú Eliges la Peli", desc: "Maratón oficial de El Libro de la Vida, Como caído del cielo o la película que tú mandes.", icono: "🎬" },
    { id: "c004", num: "004", titulo: "Tregua del Baño + Abrazos Ilimitados", desc: "Un pase libre sin burlas cuando vayas al baño, acompañado de abrazos eternos y cariñitos.", icono: "🫂" },
    { id: "c005", num: "005", titulo: "Cita Sorpresa en el Nidito", desc: "Una tarde completa juntos en nuestra placita, con picnic y cero apuro para despedirnos.", icono: "🌿" },
    { id: "c006", num: "006", titulo: "Retrato Familiar Oficial con Nico", desc: "Sesión de fotos obligatoria (y sin quejas) de papá Baobao, mamá Niquito y nuestro hijo Nicolás.", icono: "🧸" }
  ],
  cuponSecreto: {
    id: "c000", num: "000", titulo: "Pacto Anti-«ok»", desc: "Vale secreto por haber encontrado el trébol de 5 hojas: un perdón automático por cualquier «ok» seco o mala memoria.", icono: "🍀"
  },
  // Cupón extra al descubrir el Modo Fiesta Secreto (Secreto #8):
  cuponFiesta: {
    id: "c777", num: "777", titulo: "Perdón por Mala Memoria + Besos Extra", desc: "Vale secreto por activar el Modo Fiesta: perdona un olvido de fechas y suma una ronda extra de besitos y cariñitos.", icono: "🎉"
  },

  // 6. ROMPECABEZAS EXTRA OPCIONAL (botón tras la Etapa III y disponible en Etapa V):
  puzzleImagen: "puzzle.jpg",
  puzzleTitulo: "Rompecabezas Secreto de Nosotros",
  puzzleSubtitulo: "Elige 3×3 (9 piezas) o 4×4 (16 piezas) y toca dos fichas para intercambiarlas.",
  puzzleMensajeVictoria: "¡Lo armaste, Baobao! Oficialmente tienes mejor memoria visual que memoria pa’ las fechas.",
  puzzleGrillaInicial: 3,

  // 7. FIGURITAS INTERACTIVAS CON VOZ (aparecen desde la Etapa 0 en adelante):
  figuras: [
    {
      id: "fig_tequiero",
      nombre: "Te quiero",
      quien: "Niquito",
      linea: "Te quiero muchísimo ♥",
      img: "img/foto1.png",
      audio: "audios/te_quiero.mp3",
      tipo: "niquito_heart"
    },
    {
      id: "fig_bobo",
      nombre: "Bobo",
      quien: "Niquito",
      linea: "Eres un bobo",
      img: "img/foto2.png",
      audio: "audios/bobo.mp3",
      tipo: "niquito_wink"
    },
    {
      id: "fig_baobao",
      nombre: "¿Baobao?",
      quien: "Niquito",
      linea: "¿Me quieres, baobao?",
      img: "img/foto3.png",
      audio: "audios/me_quieres.mp3",
      tipo: "niquito_curious"
    },
    {
      id: "fig_teextrano",
      nombre: "Te extraño",
      quien: "Niquito",
      linea: "Te extraño mucho, amor",
      img: "img/foto4.png",
      audio: "audios/te_extrano.mp3",
      tipo: "niquito_miss"
    },
    {
      id: "fig_nico",
      nombre: "Nico",
      quien: "Nicolás",
      linea: "Papá, ¿cuándo vendrás a visitarme?",
      img: "img/nico.png",
      audio: "audios/nico.mp3",
      tipo: "nico"
    }
  ],

  // 8. TEXTOS EDITABLES DE LOS GUIÑOS OCULTOS (los 8 secretos):
  deseoNavidadSecreto: "[AQUÍ PUEDES ESCRIBIR TU DESEO REAL DE NAVIDAD CON ÉL: por ejemplo, abrazarlo fuerte en la placita, pasar el próximo año juntos o hacer un viaje soñado.]",
  mensajeTodosSecretos: "¡Encontraste los 8 secretos escondidos! Eres oficialmente el mejor detective de Niquito (sí, nivel Rusty Lake + Black Clover).",
  secretos: [
    {
      id: "clover_hushushus",
      icon: "🍀",
      titulo: "El Trébol de 5 Hojas",
      pista: "Un amuleto verde de cinco hojas descansa al final del archivo…"
    },
    {
      id: "badge_0307",
      icon: "⚡",
      titulo: "Hechizo 03/07 · Lumos Corazonus",
      pista: "Arriba a la izquierda hay un día marcado en rojo… si lo tocas el número de nuestro mes, algo despierta."
    },
    {
      id: "nico_mimos",
      icon: "🧸",
      titulo: "Certificado de Papá del Año",
      pista: "Nuestro hijo de peluche en el Rincón de Voces ama que le hagan cariño cinco veces."
    },
    {
      id: "bolsillo_secreto",
      icon: "🎒",
      titulo: "Doble Fondo de la Mochila",
      pista: "¿Ya revisaste tres veces la mochilita donde guardas tus pistas?"
    },
    {
      id: "coffee_ring",
      icon: "☕",
      titulo: "Aro de Café · Tour L4 → L4A → L2",
      pista: "Sobre la madera del Escritorio Vintage alguien dejó la marca de una taza de café…"
    },
    {
      id: "vinyl_side_b",
      icon: "🎸",
      titulo: "Lado B del Vinilo · Noche de Pelis",
      pista: "En la Etapa V, el disco de vinilo esconde otro lado si le das tres toquecitos."
    },
    {
      id: "shooting_star",
      icon: "🌠",
      titulo: "Deseo de Navidad #0307",
      pista: "De vez en cuando, una estrella dorada fugaz cruza el cielo nevado. ¡Tócala antes de que se vaya!"
    },
    {
      id: "fiesta_fecha",
      icon: "🎉",
      titulo: "Modo Fiesta + Cupón N.° 777",
      pista: "Al pie del archivo hay una fecha congelada en Navidad… insiste cinco veces (o usa ↑↑↓↓←→←→BA en teclado)."
    }
  ]
};
