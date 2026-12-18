/* =========================================================
   Spelling Bee Champion Pro - PWA Application Logic
   Version: 2.5.0
   ========================================================= */

const APP_VERSION = '2.5.0';
const STORAGE_KEYS = {
  PROFILE: 'sb_pro_profile_v2',
  SETTINGS: 'sb_pro_settings_v2',
  OFFICIAL_PACK: 'sb_pro_official_pack_v2',
  CUSTOM_LISTS: 'sb_pro_custom_lists_v2',
  ANALYTICS: 'sb_pro_analytics_v2',
  SESSION: 'sb_pro_session_v2'
};

const FALLBACK_PACK = {"packVersion": "1.0.0", "updatedAt": "2026-12-16", "releaseNotes": "Incluye la lista semanal Prefijos sub-/fore- (15 palabras) y la Lista Maestra (97 palabras) con definiciones y oraciones.", "lists": [{"id": "prefijos-sub-fore", "name": "Semana Actual: Prefijos sub- / fore-", "badge": "Nueva", "description": "15 palabras enfocadas en los prefijos sub- y fore- con definición y oración de ejemplo.", "words": [{"word": "submerged", "def": "Completely under the surface of water or another liquid.", "es": "sumergido", "sentence": "The ancient ship stayed submerged at the bottom of the ocean for centuries."}, {"word": "foreground", "def": "The part of a view or picture that is nearest to the observer.", "es": "primer plano", "sentence": "In the painting, a bright red barn stands in the foreground with mountains behind it."}, {"word": "submarine", "def": "A vessel capable of traveling and operating deep underwater.", "es": "submarino", "sentence": "The scientists rode inside a yellow submarine to explore the coral reef."}, {"word": "substandard", "def": "Below the usual or required level of quality.", "es": "por debajo del estándar / deficiente", "sentence": "The inspector rejected the substandard bricks before building the bridge."}, {"word": "subdivide", "def": "To divide something that has already been divided into smaller parts.", "es": "subdividir", "sentence": "The teacher asked us to subdivide the large project into three smaller tasks."}, {"word": "forewarned", "def": "Informed or warned in advance about a possible danger or problem.", "es": "advertido de antemano", "sentence": "Because we were forewarned about the snowstorm, we bought extra food early."}, {"word": "forecast", "def": "A prediction or estimate of future events, especially the weather.", "es": "pronóstico", "sentence": "According to the morning weather forecast, it will be sunny all weekend."}, {"word": "foresight", "def": "The ability to predict or plan wisely for what will happen in the future.", "es": "previsión / visión de futuro", "sentence": "She had the foresight to pack an umbrella even though the sky looked clear."}, {"word": "foretell", "def": "To predict or say what will happen in the future.", "es": "predecir / pronosticar", "sentence": "Dark clouds on the horizon often foretell a heavy afternoon rain."}, {"word": "forearm", "def": "The part of a person's arm extending from the elbow to the wrist.", "es": "antebrazo", "sentence": "The tennis player wore a sweatband around his right forearm during the match."}, {"word": "subway", "def": "An underground electric railroad system in a large city.", "es": "metro / tren subterráneo", "sentence": "We took the subway downtown so we would not get stuck in traffic."}, {"word": "subtitle", "def": "Words shown at the bottom of a movie screen to translate or transcribe dialogue.", "es": "subtítulo", "sentence": "Turning on the English subtitle helped me understand every word in the film."}, {"word": "forehead", "def": "The part of the face above the eyebrows and below the hairline.", "es": "frente", "sentence": "My mom gently touched my forehead to check if I had a fever."}, {"word": "foreshadow", "def": "To give a warning or hint in a story about a future event.", "es": "presagiar / anticipar", "sentence": "The mysterious footprints in chapter one foreshadow an exciting discovery later."}, {"word": "forewarn", "def": "To warn someone in advance of something that is going to happen.", "es": "advertir con anticipación", "sentence": "Park rangers forewarn hikers whenever a storm is approaching the trail."}]}, {"id": "lista-maestra-96", "name": "Lista Maestra Spelling Bee", "badge": "97 palabras", "description": "Entrenamiento completo con 97 palabras oficiales (incluye mayúsculas en nombres propios).", "words": [{"word": "adventure", "def": "An exciting, unusual, or daring experience.", "es": "aventura", "sentence": "Camping under the stars was our favorite family adventure."}, {"word": "answer", "def": "A spoken or written reply to a question.", "es": "respuesta", "sentence": "Please raise your hand when you know the correct answer."}, {"word": "because", "def": "For the reason that.", "es": "porque", "sentence": "We stayed indoors because it started to rain heavily."}, {"word": "believe", "def": "To accept that something is true or real.", "es": "creer", "sentence": "I believe that practicing every day helps you improve."}, {"word": "breakfast", "def": "The first meal eaten in the morning.", "es": "desayuno", "sentence": "She ate warm pancakes and fruit for breakfast before school."}, {"word": "calendar", "def": "A chart showing the days, weeks, and months of a year.", "es": "calendario", "sentence": "We circled the contest date in red on the kitchen calendar."}, {"word": "careful", "def": "Taking care to avoid danger or mistakes.", "es": "cuidadoso", "sentence": "Be careful when carrying the glass pitcher across the room."}, {"word": "change", "def": "To make or become different.", "es": "cambiar", "sentence": "Leaves change from green to bright orange in the autumn."}, {"word": "children", "def": "Young human beings; the plural of child.", "es": "niños", "sentence": "The children laughed as they played tag in the park."}, {"word": "city", "def": "A large and important town where many people live.", "es": "ciudad", "sentence": "Tall buildings light up the night sky across the busy city."}, {"word": "Tuesday", "def": "The day of the week after Monday and before Wednesday.", "es": "martes", "sentence": "Our soccer practice takes place every Tuesday afternoon."}, {"word": "complete", "def": "Having all necessary parts; to finish something.", "es": "completo / completar", "sentence": "He needed just one last piece to complete the puzzle."}, {"word": "country", "def": "A nation with its own government and borders.", "es": "país", "sentence": "Each country sent its best athletes to the international games."}, {"word": "cousin", "def": "A child of one's aunt or uncle.", "es": "primo / prima", "sentence": "My cousin from another city is coming to visit us this summer."}, {"word": "curious", "def": "Eager to know or learn something new.", "es": "curioso", "sentence": "The curious puppy sniffed every corner of the backyard."}, {"word": "danger", "def": "The possibility of suffering harm or injury.", "es": "peligro", "sentence": "The lifeguard blew his whistle to warn swimmers of the danger."}, {"word": "decide", "def": "To make a choice after thinking about options.", "es": "decidir", "sentence": "It took us five minutes to decide which ice cream flavor to order."}, {"word": "different", "def": "Not the same as another or each other.", "es": "diferente", "sentence": "Every snowflake has a completely different pattern."}, {"word": "discover", "def": "To find something unexpectedly or for the first time.", "es": "descubrir", "sentence": "Astronomers use powerful telescopes to discover distant planets."}, {"word": "doctor", "def": "A qualified person trained to treat sick or injured people.", "es": "doctor / médico", "sentence": "The friendly doctor listened to my heartbeat with a stethoscope."}, {"word": "energy", "def": "The strength and vitality required for activity.", "es": "energía", "sentence": "A healthy snack gives you energy to finish the race."}, {"word": "enough", "def": "As much or as many as required.", "es": "suficiente", "sentence": "Make sure you drink enough water after exercising."}, {"word": "evening", "def": "The part of the day between late afternoon and night.", "es": "tarde-noche", "sentence": "Fireflies began to glow in the garden during the cool evening."}, {"word": "excited", "def": "Very enthusiastic and eager about something.", "es": "emocionado", "sentence": "The students were excited to go on the science museum trip."}, {"word": "family", "def": "A group of people related by blood, marriage, or adoption.", "es": "familia", "sentence": "Our whole family gathered around the table for dinner."}, {"word": "favorite", "def": "Preferred above all others of the same kind.", "es": "favorito", "sentence": "Blue is her favorite color for backpacks and notebooks."}, {"word": "forest", "def": "A large area covered mainly with trees and wildlife.", "es": "bosque", "sentence": "We spotted a family of deer walking quietly through the forest."}, {"word": "friendly", "def": "Kind, pleasant, and helpful toward others.", "es": "amigable", "sentence": "The friendly neighbor waved to us every morning."}, {"word": "future", "def": "The time that is still to come.", "es": "futuro", "sentence": "She dreams of designing electric airplanes in the future."}, {"word": "government", "def": "The group of people with the authority to govern a country or state.", "es": "gobierno", "sentence": "The local government built a new public park for the community."}, {"word": "grocery", "def": "A store that sells food and household supplies.", "es": "tienda de comestibles / supermercado", "sentence": "Dad went to the grocery store to buy fresh apples and milk."}, {"word": "helpful", "def": "Giving or ready to give help to others.", "es": "servicial / útil", "sentence": "The librarian was very helpful when I searched for a history book."}, {"word": "hospital", "def": "A building where sick or injured people receive medical care.", "es": "hospital", "sentence": "Nurses and doctors work day and night at the city hospital."}, {"word": "important", "def": "Of great significance or value.", "es": "importante", "sentence": "Getting plenty of sleep is important before a big test."}, {"word": "information", "def": "Facts or details provided or learned about something.", "es": "información", "sentence": "The encyclopedia has useful information about volcanoes."}, {"word": "journey", "def": "An act of traveling from one place to another.", "es": "viaje / travesía", "sentence": "The long train journey across the mountains took six hours."}, {"word": "library", "def": "A place containing collections of books for people to read or borrow.", "es": "biblioteca", "sentence": "I borrowed three mystery novels from the school library."}, {"word": "mountain", "def": "A large natural elevation of the earth's surface rising steeply.", "es": "montaña", "sentence": "Snow stayed on the highest peak of the mountain until June."}, {"word": "music", "def": "Vocal or instrumental sounds combined to produce harmony.", "es": "música", "sentence": "Soft guitar music filled the auditorium before the show began."}, {"word": "musician", "def": "A person who plays a musical instrument or writes music.", "es": "músico", "sentence": "The talented musician practiced the violin for two hours every day."}, {"word": "neighborhood", "def": "A district or area where people live near one another.", "es": "vecindario / colonia", "sentence": "Everyone in our neighborhood decorated their front yard for the holidays."}, {"word": "picture", "def": "A painting, drawing, or photograph.", "es": "imagen / foto / dibujo", "sentence": "We took a group picture in front of the waterfall."}, {"word": "planet", "def": "A large round object in space that orbits a star.", "es": "planeta", "sentence": "Saturn is a giant planet famous for its bright icy rings."}, {"word": "practice", "def": "Repeated exercise or rehearsal to improve a skill.", "es": "práctica / practicar", "sentence": "Daily spelling practice builds confidence for the competition."}, {"word": "problem", "def": "A matter or situation that needs to be solved.", "es": "problema", "sentence": "Working together helped the team solve the math problem quickly."}, {"word": "question", "def": "A sentence worded to ask for information.", "es": "pregunta", "sentence": "The judge answered her question about the word's origin."}, {"word": "receive", "def": "To be given, presented with, or paid something.", "es": "recibir", "sentence": "Every participant will receive a certificate at the end of the contest."}, {"word": "remember", "def": "To bring a past fact or experience back to mind.", "es": "recordar", "sentence": "Please remember to capitalize proper nouns when spelling."}, {"word": "science", "def": "The study of the natural world through observation and experiment.", "es": "ciencia", "sentence": "In science class today, we learned how magnets attract metal."}, {"word": "season", "def": "Each of the four divisions of the year: spring, summer, autumn, winter.", "es": "estación del año", "sentence": "Spring is the season when flowers begin to bloom."}, {"word": "sentence", "def": "A set of words that expresses a complete thought.", "es": "oración / frase", "sentence": "Every sentence begins with a capital letter and ends with punctuation."}, {"word": "special", "def": "Better, greater, or different from what is usual.", "es": "especial", "sentence": "Grandma baked a special chocolate cake for my birthday."}, {"word": "story", "def": "An account of imaginary or real people and events.", "es": "historia / cuento", "sentence": "The author read an exciting story about a brave explorer."}, {"word": "surprise", "def": "An unexpected event, fact, or gift.", "es": "sorpresa", "sentence": "The hidden treasure chest was a wonderful surprise."}, {"word": "temperature", "def": "The degree of heat or cold present in a substance or object.", "es": "temperatura", "sentence": "The desert temperature drops quickly after sunset."}, {"word": "together", "def": "With or in proximity to another person or people.", "es": "juntos", "sentence": "Let us build the tallest sandcastle on the beach together."}, {"word": "travel", "def": "To make a journey, typically of some length.", "es": "viajar", "sentence": "Many birds travel thousands of miles south for the winter."}, {"word": "trouble", "def": "Difficulty, problems, or worry.", "es": "problema / dificultad", "sentence": "She had no trouble spelling the hardest word in the final round."}, {"word": "vegetable", "def": "A plant or part of a plant used as food, such as broccoli or carrot.", "es": "verdura / vegetal", "sentence": "Broccoli is a nutritious green vegetable full of vitamins."}, {"word": "village", "def": "A small community or group of houses in a rural area.", "es": "pueblo / aldea", "sentence": "A stone bridge connected the quiet village to the valley."}, {"word": "weather", "def": "The state of the atmosphere regarding heat, wind, rain, or sun.", "es": "clima / tiempo", "sentence": "Check the weather before choosing whether to wear a coat."}, {"word": "weekend", "def": "Saturday and Sunday, the end of the week.", "es": "fin de semana", "sentence": "We are planning a bike ride at the park this weekend."}, {"word": "welcome", "def": "A warm greeting to someone arriving.", "es": "bienvenido / bienvenida", "sentence": "A colorful banner hung at the entrance to welcome the visitors."}, {"word": "wonder", "def": "A feeling of amazement, or a desire to know something.", "es": "asombro / preguntarse", "sentence": "I wonder how many stars are visible through that telescope."}, {"word": "writer", "def": "A person who writes books, stories, or articles.", "es": "escritor / escritora", "sentence": "The young writer filled two notebooks with poems and adventures."}, {"word": "suddenly", "def": "Quickly and unexpectedly.", "es": "de repente", "sentence": "The lights went out suddenly during the thunderstorm."}, {"word": "quickly", "def": "At a fast speed; rapidly.", "es": "rápidamente", "sentence": "The rabbit hopped quickly into its burrow."}, {"word": "quietly", "def": "In a quiet manner, with little or no noise.", "es": "en silencio / silenciosamente", "sentence": "Everyone walked quietly down the hallway near the classrooms."}, {"word": "finally", "def": "After a long time or at the end of a series of events.", "es": "finalmente", "sentence": "After weeks of training, the championship day finally arrived."}, {"word": "bright", "def": "Giving out or reflecting a lot of light; clever.", "es": "brillante", "sentence": "A bright shooting star streaked across the dark sky."}, {"word": "build", "def": "To construct something by putting parts together.", "es": "construir", "sentence": "Engineers design strong bridges before workers build them."}, {"word": "camera", "def": "A device used for taking photographs or recording video.", "es": "cámara", "sentence": "He adjusted the lens on his camera to photograph the eagle."}, {"word": "direction", "def": "A course along which someone or something moves.", "es": "dirección", "sentence": "A compass needle always points in the north direction."}, {"word": "exercise", "def": "Physical activity done to stay strong and healthy.", "es": "ejercicio", "sentence": "Swimming and running are great forms of daily exercise."}, {"word": "factory", "def": "A building where goods are manufactured in large quantities.", "es": "fábrica", "sentence": "Robots help assemble car doors inside the modern factory."}, {"word": "history", "def": "The study of past events and human civilization.", "es": "historia", "sentence": "We visited a museum to learn about ancient Mayan history."}, {"word": "language", "def": "The system of spoken or written words used by people to communicate.", "es": "idioma / lenguaje", "sentence": "Learning a second language opens doors to new cultures."}, {"word": "machine", "def": "A device with moving parts that performs a specific task.", "es": "máquina", "sentence": "The washing machine spun loudly as it rinsed the clothes."}, {"word": "message", "def": "A written or spoken piece of information sent to someone.", "es": "mensaje", "sentence": "She left a cheerful thank-you message on the whiteboard."}, {"word": "Japan", "def": "An island country in East Asia famous for cherry blossoms and technology.", "es": "Japón", "sentence": "Mount Fuji is the tallest mountain in Japan."}, {"word": "measure", "def": "To find the exact size, length, or amount of something.", "es": "medir", "sentence": "Use a wooden ruler to measure the length of the rectangle."}, {"word": "nature", "def": "The physical world including plants, animals, and landscapes.", "es": "naturaleza", "sentence": "Hiking in the canyon lets you enjoy the beauty of nature."}, {"word": "opinion", "def": "A personal view or judgment about something.", "es": "opinión", "sentence": "Everyone shared their opinion about which book to read next."}, {"word": "ocean", "def": "A very large expanse of salt water covering most of the Earth.", "es": "océano", "sentence": "Blue whales migrate thousands of miles across the Pacific ocean."}, {"word": "protect", "def": "To keep someone or something safe from harm or damage.", "es": "proteger", "sentence": "Wearing a helmet helps protect your head while riding a bike."}, {"word": "reward", "def": "Something given in recognition of effort or achievement.", "es": "recompensa", "sentence": "Earning a gold medal was a great reward for his hard work."}, {"word": "Thursday", "def": "The day of the week after Wednesday and before Friday.", "es": "jueves", "sentence": "Our robotics club meets every Thursday after school."}, {"word": "solution", "def": "A means of solving a problem or difficult situation.", "es": "solución", "sentence": "She tested two ideas before finding the best solution."}, {"word": "student", "def": "A person who is studying at a school or university.", "es": "estudiante", "sentence": "Each student stepped up to the microphone with confidence."}, {"word": "subject", "def": "An area of knowledge studied in school.", "es": "materia / asignatura", "sentence": "Mathematics is his favorite subject this semester."}, {"word": "success", "def": "The accomplishment of an aim or purpose.", "es": "éxito", "sentence": "Patience and teamwork were the secrets to their success."}, {"word": "teamwork", "def": "The combined effort of a group working effectively together.", "es": "trabajo en equipo", "sentence": "Winning the relay race required speed and great teamwork."}, {"word": "think", "def": "To use your mind to consider or reason about something.", "es": "pensar", "sentence": "Take a deep breath and think carefully before spelling."}, {"word": "toward", "def": "In the direction of someone or something.", "es": "hacia", "sentence": "The little bee flew straight toward the golden trophy."}, {"word": "visitor", "def": "A person visiting a place or another person.", "es": "visitante", "sentence": "Every visitor at the botanical garden received a trail map."}, {"word": "useful", "def": "Able to be used for a practical purpose; helpful.", "es": "útil", "sentence": "Knowing prefixes is very useful for spelling long English words."}, {"word": "activity", "def": "Something that a person or group does for fun or learning.", "es": "actividad", "sentence": "Our favorite classroom activity is the Friday spelling bee."}]}]};

// ---------------- State ----------------
let profile = { name: '', avatar: '🐝', initialized: false };
let settings = {
  sounds: true,
  spanishHint: true,
  virtualKb: true,
  challengeTime: 25,
  onlineAudio: true,
  voiceURI: ''
};
let officialPack = null;
let customLists = [];
let analytics = {
  totalPracticed: 0,
  totalCorrect: 0,
  bestStreak: 0,
  bestChallengeScore: 0,
  wordMissCount: {},   // { word: count }
  listMedals: {},      // { listId: '🥇'|'🥈'|'🥉' }
  sessions: []         // [{ date, listName, mode, accuracy, score }]
};

// Active Round State
let activeListId = 'prefijos-sub-fore';
let activeMode = 'practice'; // 'practice' | 'challenge'
let isReviewRound = false;
let blindMode = false;
let roundQueue = [];         // array of word objects
let currentItem = null;
let roundTotal = 0;
let roundCorrect = 0;
let roundStreak = 0;
let roundBestStreak = 0;
let roundMistakes = new Map(); // word -> wordObj
let typedValue = '';
let inputLocked = false;
let awaitingNextAfterError = false;
let shiftState = 0; // 0 = off, 1 = once, 2 = caps lock
let lastShiftTap = 0;
let currentClueSpeech = '';

// Challenge Mode State
let challengeHearts = 3;
let challengeScore = 0;
let timerInterval = null;
let timerRemaining = 25;

// Editing custom list state
let editingCustomListId = null;

// PWA & Update State
let swRegistration = null;
let pendingSwWorker = null;
let deferredInstallPrompt = null;

// Audio & Speech (iOS + Android Hardened)
let audioCtx = null;
const synth = window.speechSynthesis;
let englishVoice = null;
let speechUnlockDone = false;
let activeUtterance = null; // Prevent iOS Safari GC from dropping active speech
let speechWatchdog = null;
const mp3UrlCache = new Map();
const htmlAudioPlayer = new Audio();
htmlAudioPlayer.playsInline = true;
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const SILENT_WAV_DATA_URI = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function activatePlaybackAudioSession() {
  if ('audioSession' in navigator) {
    try {
      navigator.audioSession.type = 'playback';
    } catch (e) {}
  }
}

// ---------------- DOM Helpers ----------------
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return String(h);
}

let toastTimeout = null;
function showToast(msg, duration = 2600) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.add('hidden'), duration);
}

// ---------------- Persistence ----------------
function loadAllStorage() {
  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE) || 'null');
    if (p) profile = { ...profile, ...p };
  } catch (e) {}

  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || 'null');
    if (s) settings = { ...settings, ...s };
  } catch (e) {}

  try {
    const c = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_LISTS) || 'null');
    if (Array.isArray(c)) customLists = c;
  } catch (e) {}

  try {
    const a = JSON.parse(localStorage.getItem(STORAGE_KEYS.ANALYTICS) || 'null');
    if (a) {
      analytics = {
        ...analytics,
        ...a,
        wordMissCount: a.wordMissCount || {},
        listMedals: a.listMedals || {},
        sessions: Array.isArray(a.sessions) ? a.sessions : []
      };
    }
  } catch (e) {}

  try {
    const pack = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFICIAL_PACK) || 'null');
    if (pack && Array.isArray(pack.lists) && pack.lists.length > 0) {
      officialPack = pack;
    } else {
      officialPack = structuredClone ? structuredClone(FALLBACK_PACK) : JSON.parse(JSON.stringify(FALLBACK_PACK));
    }
  } catch (e) {
    officialPack = JSON.parse(JSON.stringify(FALLBACK_PACK));
  }
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

function saveCustomLists() {
  localStorage.setItem(STORAGE_KEYS.CUSTOM_LISTS, JSON.stringify(customLists));
}

function saveAnalytics() {
  localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(analytics));
}

function saveOfficialPack() {
  localStorage.setItem(STORAGE_KEYS.OFFICIAL_PACK, JSON.stringify(officialPack));
}

function saveSessionState() {
  if (activeMode === 'challenge') return; // Challenge rounds are live timed sessions
  const payload = {
    activeListId,
    isReviewRound,
    roundQueue,
    currentItem,
    roundTotal,
    roundCorrect,
    roundStreak,
    roundBestStreak,
    roundMistakes: Array.from(roundMistakes.values())
  };
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(payload));
}

function clearSessionState() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

// ---------------- Audio Engine ----------------
function ensureAudioContext() {
  activatePlaybackAudioSession();
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  if (!speechUnlockDone) {
    speechUnlockDone = true;
    loadEnglishVoice();
    // Play a tiny silent WAV once on first user tap to unlock iOS playback audio session
    if (isIOS) {
      try {
        const unlockAudio = new Audio(SILENT_WAV_DATA_URI);
        unlockAudio.playsInline = true;
        const p = unlockAudio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (e) {}
    }
  }
}

function playTone(type) {
  if (!settings.sounds) return;
  try {
    ensureAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, now);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.43);
    } else if (type === 'error') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(290, now);
      osc.frequency.exponentialRampToValueAtTime(145, now + 0.28);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.36);
    } else if (type === 'victory') {
      osc.type = 'sine';
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => osc.frequency.setValueAtTime(n, now + idx * 0.1));
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.start(now);
      osc.stop(now + 0.66);
    }
  } catch (e) {}
}

// ---------------- Speech Synthesis (iOS Safari/PWA & Android Hardened) ----------------
function getEnglishVoicesList() {
  if (!synth) return [];
  const voices = synth.getVoices() || [];
  return voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
}

function loadEnglishVoice() {
  if (!synth) return;
  const enVoices = getEnglishVoicesList();
  if (enVoices.length === 0) return;

  // Respect manual user choice if saved
  if (settings.voiceURI) {
    const chosen = enVoices.find((v) => v.voiceURI === settings.voiceURI);
    if (chosen) {
      englishVoice = chosen;
      populateVoiceSelect();
      return;
    }
  }

  // On iOS prefer localService voices (Samantha, Aaron, Nicky, Karen) that never silently stall
  const localEn = enVoices.filter((v) => v.localService);
  const pool = localEn.length > 0 ? localEn : enVoices;

  const preferredNames = ['Samantha', 'Google US English', 'Aaron', 'Nicky', 'Alex', 'Microsoft Aria', 'Microsoft Zira', 'Karen'];
  for (const name of preferredNames) {
    const found = pool.find((v) => v.name && v.name.includes(name));
    if (found) {
      englishVoice = found;
      populateVoiceSelect();
      return;
    }
  }

  englishVoice =
    pool.find((v) => v.lang === 'en-US') ||
    pool.find((v) => v.lang.toLowerCase().startsWith('en-us')) ||
    pool[0] ||
    null;

  populateVoiceSelect();
}

function populateVoiceSelect() {
  const sel = $('optVoiceSelect');
  if (!sel) return;
  const enVoices = getEnglishVoicesList();
  const prev = settings.voiceURI || '';
  sel.innerHTML = '<option value="">Automática (en-US)</option>';
  enVoices.slice(0, 20).forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.voiceURI;
    opt.textContent = `${v.name} (${v.lang})`;
    sel.appendChild(opt);
  });
  sel.value = prev;
}

if (synth && typeof synth.onvoiceschanged !== 'undefined') {
  synth.onvoiceschanged = loadEnglishVoice;
}

function getDirectTtsMp3Url(text) {
  // Reliable direct US-English MP3 pronunciation endpoint (no CORS needed for <audio src>)
  return `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&type=2`;
}

function prefetchWordAudio(word) {
  if (!settings.onlineAudio || !navigator.onLine || !word) return;
  const cleanWord = word.trim().toLowerCase();
  if (!/^[a-z\-]+$/.test(cleanWord) || mp3UrlCache.has(cleanWord)) return;
  mp3UrlCache.set(cleanWord, ''); // mark in-flight
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleanWord)}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const phonetics = Array.isArray(data) && data[0] && Array.isArray(data[0].phonetics) ? data[0].phonetics : [];
      const usEntry = phonetics.find((p) => p.audio && p.audio.includes('-us')) || phonetics.find((p) => p.audio);
      if (usEntry && usEntry.audio) {
        mp3UrlCache.set(cleanWord, usEntry.audio);
      }
    })
    .catch(() => {});
}

// Plays real MP3 via HTML5 <audio> SYNCHRONOUSLY inside tap handler.
// Works on iPhone EVEN WHEN Silent Mode (🔕) is enabled!
function playMp3Sync(text, slow = false, onFail = null) {
  if (!settings.onlineAudio || !navigator.onLine || !text) {
    if (onFail) onFail();
    return false;
  }

  activatePlaybackAudioSession();
  const cleanKey = text.trim().toLowerCase();
  const cachedDictUrl = mp3UrlCache.get(cleanKey);
  const primaryUrl = cachedDictUrl || getDirectTtsMp3Url(text.trim());
  const secondaryUrl = cachedDictUrl ? getDirectTtsMp3Url(text.trim()) : null;

  let triedSecondary = false;
  htmlAudioPlayer.onerror = () => {
    if (!triedSecondary && secondaryUrl) {
      triedSecondary = true;
      htmlAudioPlayer.src = secondaryUrl;
      htmlAudioPlayer.playbackRate = slow ? 0.72 : 1.0;
      const p2 = htmlAudioPlayer.play();
      if (p2 && typeof p2.catch === 'function') p2.catch(() => { if (onFail) onFail(); });
    } else if (onFail) {
      onFail();
    }
  };

  try {
    htmlAudioPlayer.pause();
    htmlAudioPlayer.src = primaryUrl;
    htmlAudioPlayer.playbackRate = slow ? 0.72 : 1.0;
    htmlAudioPlayer.volume = 1.0;
    const playPromise = htmlAudioPlayer.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (onFail) onFail();
      });
    }
    return true;
  } catch (e) {
    if (onFail) onFail();
    return false;
  }
}

function speakWithWebSpeech(text, rate = 0.88) {
  if (!synth || !text) return;
  if (!englishVoice) loadEnglishVoice();

  try {
    if (synth.speaking || synth.pending) synth.cancel();
    if (synth.paused) synth.resume();
  } catch (e) {}

  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  if (englishVoice) u.voice = englishVoice;
  u.rate = rate;
  u.pitch = 1.0;
  u.volume = 1.0;
  activeUtterance = u;
  synth.speak(u);
}

function speakText(text, rate = 0.88, options = {}) {
  if (!text) return;
  activatePlaybackAudioSession();
  clearTimeout(speechWatchdog);

  try { htmlAudioPlayer.pause(); } catch (e) {}

  // On iPhone (when online + HD audio enabled): use synchronous MP3 <audio> FIRST
  // because iOS mutes window.speechSynthesis whenever Silent Mode (🔕) is ON!
  if (isIOS && settings.onlineAudio && navigator.onLine && text.length <= 180) {
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    playMp3Sync(text, rate < 0.72, () => {
      speakWithWebSpeech(text, rate);
    });
    return;
  }

  // Android / Desktop / Offline iOS: use Web Speech API directly
  speakWithWebSpeech(text, rate);
}

function speakCurrentWord(slow = false, fromUserTap = false) {
  if (!currentItem) return;
  ensureAudioContext();
  speakText(currentItem.word, slow ? 0.58 : 0.88, {
    fallbackWord: currentItem.word,
    fromUserTap
  });
}

function speakLetterByLetter(word) {
  if (!word) return;
  const letters = word.split('').map((ch) => {
    if (ch === ' ') return 'space';
    if (ch === '-') return 'hyphen';
    if (ch === ch.toUpperCase() && ch !== ch.toLowerCase()) {
      return `Capital ${ch}`;
    }
    return ch;
  }).join(', ');
  speakText(`Spelling: ${letters}. ${word}.`, 0.76);
}

// ---------------- Confetti Engine (Zero External Dependencies) ----------------
function launchConfetti() {
  const canvas = $('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#fbbf24', '#1e3a8a', '#10b981', '#ef4444', '#3b82f6', '#f97316'];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 4,
    vy: 2.8 + Math.random() * 4.2,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 10,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.rot += p.vrot;
      if (p.y < canvas.height + 30) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    frame++;
    if (alive && frame < 210) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

// ---------------- Word Lists Helpers ----------------
function getAllLists() {
  const official = (officialPack && officialPack.lists ? officialPack.lists : []).map((l) => ({
    ...l,
    source: 'official'
  }));
  const custom = customLists.map((l) => ({
    ...l,
    source: 'custom'
  }));
  return [...official, ...custom];
}

function getListById(id) {
  if (id === '__hard_words__') {
    const hardWords = getHardWordObjects();
    return {
      id: '__hard_words__',
      name: '🎯 Palabras Más Difíciles',
      description: 'Tus palabras con más errores registrados',
      words: hardWords,
      source: 'dynamic'
    };
  }
  const all = getAllLists();
  return all.find((l) => l.id === id) || all[0];
}

function getHardWordObjects() {
  const allByWord = new Map();
  getAllLists().forEach((list) => {
    list.words.forEach((w) => {
      if (!allByWord.has(w.word)) allByWord.set(w.word, w);
    });
  });

  return Object.entries(analytics.wordMissCount)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25)
    .map(([word]) => allByWord.get(word) || { word, def: '', es: '', sentence: '' });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ---------------- Game Flow ----------------
function startNewRound(listId = activeListId, options = {}) {
  stopTimer();
  const list = getListById(listId);
  if (!list || !list.words || list.words.length === 0) {
    showToast('Esta lista no tiene palabras disponibles.');
    return;
  }

  activeListId = list.id;
  isReviewRound = Boolean(options.reviewItems);

  const sourceItems = options.reviewItems ? options.reviewItems : list.words;
  roundQueue = shuffleArray(sourceItems);
  roundTotal = roundQueue.length;
  roundCorrect = 0;
  roundStreak = 0;
  roundBestStreak = 0;
  roundMistakes = new Map();
  typedValue = '';
  inputLocked = false;
  awaitingNextAfterError = false;

  if (activeMode === 'challenge') {
    challengeHearts = 3;
    challengeScore = 0;
    $('challengeHud').classList.remove('hidden');
  } else {
    $('challengeHud').classList.add('hidden');
  }

  $('playView').classList.remove('hidden');
  $('endView').classList.add('hidden');
  $('reviewModeBadge').classList.toggle('hidden', !isReviewRound);
  $('activeListName').textContent = isReviewRound
    ? `Repaso: ${list.name} (${roundTotal})`
    : `${list.name} (${list.words.length})`;

  updateKeyboardVisibility();
  updateChallengeHud();
  nextWord(options.autoSpeak !== false);
}

function nextWord(shouldSpeak = true) {
  stopTimer();
  typedValue = '';
  inputLocked = false;
  awaitingNextAfterError = false;
  setShiftState(0);
  $('clueBox').classList.add('hidden');
  $('feedbackArea').classList.add('hidden');
  $('correctAnswerBox').classList.add('hidden');
  $('mistakeActions').classList.add('hidden');
  $('kbSubmit').textContent = '✓ Comprobar';
  $('kbSubmit').classList.remove('mode-next');
  $('visualInput').className = 'word-input-visual';

  if (roundQueue.length === 0 || (activeMode === 'challenge' && challengeHearts <= 0)) {
    currentItem = null;
    finishRound();
    return;
  }

  currentItem = roundQueue.pop();
  prefetchWordAudio(currentItem.word);
  if (roundQueue.length > 0) {
    prefetchWordAudio(roundQueue[roundQueue.length - 1].word);
  }
  updateStatsUI();
  updateProgressUI();
  renderTypedInput();
  saveSessionState();

  if (activeMode === 'challenge') {
    startChallengeTimer();
  }

  if (shouldSpeak) {
    if (isIOS) {
      // Synchronous call preserves the iOS user-gesture audio permission
      speakCurrentWord(false, false);
    } else {
      setTimeout(() => speakCurrentWord(false, false), 260);
    }
  }
}

function startChallengeTimer() {
  stopTimer();
  const maxSec = Number(settings.challengeTime) || 25;
  timerRemaining = maxSec;
  updateTimerUI(maxSec);

  timerInterval = setInterval(() => {
    timerRemaining -= 0.2;
    if (timerRemaining <= 0) {
      timerRemaining = 0;
      updateTimerUI(maxSec);
      stopTimer();
      handleTimeOut();
    } else {
      updateTimerUI(maxSec);
    }
  }, 200);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateTimerUI(maxSec) {
  const pct = Math.max(0, (timerRemaining / maxSec) * 100);
  const bar = $('timerBarFill');
  bar.style.width = `${pct}%`;
  bar.classList.toggle('danger', timerRemaining <= 6);
  $('timerText').textContent = `${Math.ceil(timerRemaining)}s`;
}

function updateChallengeHud() {
  const hearts = '❤️'.repeat(Math.max(0, challengeHearts)) + '🖤'.repeat(Math.max(0, 3 - challengeHearts));
  $('challengeHearts').textContent = hearts;
  $('challengeScore').textContent = `${challengeScore} pts`;
}

function handleTimeOut() {
  if (!currentItem || inputLocked) return;
  evaluateAnswer(true);
}

function evaluateAnswer(timedOut = false) {
  if (!currentItem) return;
  if (awaitingNextAfterError) {
    nextWord(true);
    return;
  }
  if (inputLocked) return;

  const attempt = typedValue.trim();
  if (!timedOut && !attempt) {
    showToast('Escribe la palabra antes de comprobar ✏️', 1600);
    return;
  }

  stopTimer();
  inputLocked = true;

  const target = currentItem.word;
  const isExact = !timedOut && attempt === target;
  const isCaseOnlyError = !timedOut && !isExact && attempt.toLowerCase() === target.toLowerCase();

  analytics.totalPracticed++;
  $('feedbackArea').classList.remove('hidden');

  if (isExact) {
    roundCorrect++;
    roundStreak++;
    if (roundStreak > roundBestStreak) roundBestStreak = roundStreak;
    analytics.totalCorrect++;
    if (roundStreak > analytics.bestStreak) analytics.bestStreak = roundStreak;

    // Reduce miss count slightly when mastered
    if (analytics.wordMissCount[target] && analytics.wordMissCount[target] > 0) {
      analytics.wordMissCount[target] = Math.max(0, analytics.wordMissCount[target] - 1);
    }
    roundMistakes.delete(target);

    if (activeMode === 'challenge') {
      const timeBonus = Math.round(timerRemaining * 4);
      const streakBonus = Math.min(roundStreak * 15, 120);
      const gained = 100 + timeBonus + streakBonus;
      challengeScore += gained;
      if (challengeScore > analytics.bestChallengeScore) {
        analytics.bestChallengeScore = challengeScore;
      }
      updateChallengeHud();
      $('feedbackBanner').textContent = `🎉 ¡CORRECTO! +${gained} pts`;
    } else {
      $('feedbackBanner').textContent = '🎉 ¡CORRECTO!';
    }

    $('feedbackBanner').className = 'feedback-banner ok';
    $('visualInput').className = 'word-input-visual state-correct';
    $('visualInput').textContent = target;
    $('correctAnswerBox').classList.add('hidden');
    $('mistakeActions').classList.add('hidden');

    playTone('success');
    updateStatsUI();
    updateProgressUI();
    saveAnalytics();
    saveSessionState();

    setTimeout(() => nextWord(true), 1350);
  } else {
    roundStreak = 0;
    roundMistakes.set(target, currentItem);
    analytics.wordMissCount[target] = (analytics.wordMissCount[target] || 0) + 1;

    if (activeMode === 'challenge') {
      challengeHearts = Math.max(0, challengeHearts - 1);
      updateChallengeHud();
    }

    if (timedOut) {
      $('feedbackBanner').textContent = '⏱️ ¡SE ACABÓ EL TIEMPO!';
    } else if (isCaseOnlyError) {
      $('feedbackBanner').textContent = '⚠️ ¡REVISA LAS MAYÚSCULAS!';
    } else {
      $('feedbackBanner').textContent = '⚠️ ¡INCORRECTO!';
    }

    $('feedbackBanner').className = 'feedback-banner err';
    $('visualInput').className = 'word-input-visual state-error';
    $('visualInput').textContent = timedOut ? '(sin respuesta)' : attempt;

    $('correctAnswerBox').textContent = target;
    $('correctAnswerBox').classList.remove('hidden');
    $('mistakeActions').classList.remove('hidden');

    awaitingNextAfterError = true;
    $('kbSubmit').textContent = challengeHearts <= 0 && activeMode === 'challenge' ? 'Ver Resultado 🏁' : 'Siguiente ➡️';
    $('kbSubmit').classList.add('mode-next');

    playTone('error');
    speakLetterByLetter(target);
    updateStatsUI();
    saveAnalytics();
    saveSessionState();
  }
}

function finishRound() {
  stopTimer();
  clearSessionState();
  $('playView').classList.add('hidden');
  $('endView').classList.remove('hidden');
  $('virtualKeyboard').classList.add('hidden');
  $('desktopHintBar').classList.add('hidden');

  const mistakesArr = Array.from(roundMistakes.values());
  const attempted = roundCorrect + mistakesArr.length;
  const accuracy = attempted > 0 ? Math.round((roundCorrect / attempted) * 100) : 0;
  const student = profile.name || 'Campeón';
  const list = getListById(activeListId);

  let medal = '🐝';
  if (accuracy === 100 && roundCorrect > 0) medal = '🥇';
  else if (accuracy >= 85) medal = '🥈';
  else if (accuracy >= 70) medal = '🥉';

  // Save best medal for this list (if full non-review round)
  if (!isReviewRound && list && list.id !== '__hard_words__') {
    const rank = { '🥇': 3, '🥈': 2, '🥉': 1, '🐝': 0 };
    const prev = analytics.listMedals[list.id] || '🐝';
    if (rank[medal] > rank[prev]) {
      analytics.listMedals[list.id] = medal;
    }
  }

  // Record session history
  analytics.sessions.unshift({
    date: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    listName: isReviewRound ? `Repaso (${list.name})` : list.name,
    mode: activeMode === 'challenge' ? '⚡ Reto' : '🎯 Práctica',
    accuracy,
    score: activeMode === 'challenge' ? challengeScore : `${roundCorrect}/${attempted}`
  });
  analytics.sessions = analytics.sessions.slice(0, 20);
  saveAnalytics();

  $('endMedal').textContent = activeMode === 'challenge' && challengeHearts <= 0 ? '💥' : medal;

  if (mistakesArr.length === 0 && roundCorrect > 0) {
    $('endTitle').textContent = `¡Perfección total, ${student}!`;
    $('endSubtitle').textContent = isReviewRound
      ? '¡Dominaste todas las palabras que tenías pendientes!'
      : '¡Completaste la lista sin un solo error!';
    playTone('victory');
    launchConfetti();
  } else if (activeMode === 'challenge' && challengeHearts <= 0) {
    $('endTitle').textContent = `¡Buen intento, ${student}!`;
    $('endSubtitle').textContent = 'Te quedaste sin vidas. Repasa los errores y vuelve más fuerte.';
  } else {
    $('endTitle').textContent = `¡Gran esfuerzo, ${student}!`;
    $('endSubtitle').textContent = `Tienes ${mistakesArr.length} palabra(s) listas para repasar ahora mismo.`;
  }

  $('endAccuracy').textContent = `${accuracy}%`;
  $('endBestStreak').textContent = `${roundBestStreak} 🔥`;
  if (activeMode === 'challenge') {
    $('endScoreOrErr').textContent = `${challengeScore}`;
    $('endThirdLabel').textContent = 'Puntos';
  } else {
    $('endScoreOrErr').textContent = `${mistakesArr.length}`;
    $('endThirdLabel').textContent = 'Por repasar';
  }

  // Mistakes review section
  if (mistakesArr.length > 0) {
    $('endMistakesBox').classList.remove('hidden');
    const tags = $('endMistakesTags');
    tags.innerHTML = '';
    mistakesArr.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'review-tag';
      btn.textContent = `🔊 ${item.word}`;
      btn.onclick = () => {
        ensureAudioContext();
        speakText(item.word, 0.85);
      };
      tags.appendChild(btn);
    });
    $('reviewCountLabel').textContent = mistakesArr.length;
    $('startReviewMistakesBtn').classList.remove('hidden');
  } else {
    $('endMistakesBox').classList.add('hidden');
    $('startReviewMistakesBtn').classList.add('hidden');
  }
}

// ---------------- Clues (Definition & Sentence) ----------------
function showClue(type) {
  if (!currentItem) return;
  ensureAudioContext();
  const box = $('clueBox');
  const label = $('clueLabel');
  const textEl = $('clueText');
  const subEl = $('clueSubText');

  if (type === 'def') {
    label.textContent = '📖 Definición oficial';
    if (currentItem.def) {
      textEl.textContent = currentItem.def;
      currentClueSpeech = currentItem.def;
    } else {
      textEl.textContent = 'Esta lista personalizada no incluye definición. ¡Escucha con atención!';
      currentClueSpeech = currentItem.word;
    }
    if (settings.spanishHint && currentItem.es) {
      subEl.textContent = `Significado en español: ${currentItem.es}`;
      subEl.classList.remove('hidden');
    } else {
      subEl.classList.add('hidden');
    }
    box.classList.remove('hidden');
    if (currentItem.def) speakText(currentItem.def, 0.9);
  } else if (type === 'sent') {
    label.textContent = '💬 Oración de ejemplo';
    if (currentItem.sentence) {
      // Mask target word visually so the student hears it in context without seeing the spelling
      const regex = new RegExp(`\\b${escapeRegExp(currentItem.word)}\\b`, 'gi');
      const masked = currentItem.sentence.replace(regex, '______');
      textEl.textContent = masked;
      subEl.classList.add('hidden');
      currentClueSpeech = currentItem.sentence;
      box.classList.remove('hidden');
      speakText(currentItem.sentence, 0.88);
    } else {
      textEl.textContent = 'No hay oración guardada para esta palabra.';
      subEl.classList.add('hidden');
      currentClueSpeech = currentItem.word;
      box.classList.remove('hidden');
    }
  }
}

// ---------------- Input & Built-in QWERTY Keyboard ----------------
function setShiftState(state) {
  shiftState = state;
  const shiftBtn = $('kbShift');
  const badge = $('shiftBadge');
  shiftBtn.classList.remove('shift-once', 'shift-caps');

  if (state === 1) {
    shiftBtn.classList.add('shift-once');
    shiftBtn.textContent = '⇧';
    badge.textContent = 'MAYÚS';
    badge.classList.remove('hidden');
  } else if (state === 2) {
    shiftBtn.classList.add('shift-caps');
    shiftBtn.textContent = '⇪';
    badge.textContent = 'BLOQ MAYÚS';
    badge.classList.remove('hidden');
  } else {
    shiftBtn.textContent = '⇧';
    badge.classList.add('hidden');
  }

  document.querySelectorAll('.kb-key[data-key]').forEach((btn) => {
    const k = btn.dataset.key;
    if (/^[a-z]$/i.test(k)) {
      btn.textContent = state > 0 ? k.toUpperCase() : k.toLowerCase();
    }
  });
}

function handleCharInput(ch) {
  if (inputLocked || !currentItem) return;
  if (typedValue.length >= 34) return;
  let finalChar = ch;
  if (/^[a-z]$/.test(ch) && shiftState > 0) {
    finalChar = ch.toUpperCase();
    if (shiftState === 1) setShiftState(0);
  }
  typedValue += finalChar;
  playTone('click');
  renderTypedInput();
}

function handleBackspace() {
  if (inputLocked || !currentItem) return;
  if (typedValue.length > 0) {
    typedValue = typedValue.slice(0, -1);
    playTone('click');
    renderTypedInput();
  }
}

function handleClear() {
  if (inputLocked || !currentItem) return;
  typedValue = '';
  playTone('click');
  renderTypedInput();
}

function renderTypedInput() {
  const box = $('visualInput');
  if (!typedValue) {
    box.classList.remove('has-text');
    box.innerHTML = `<span class="placeholder-text">Toca 🔊 y deletrea aquí...</span>`;
    return;
  }
  box.classList.add('has-text');
  let display = typedValue;
  if (blindMode && typedValue.length > 1) {
    display = '•'.repeat(typedValue.length - 1) + typedValue.slice(-1);
  }
  box.innerHTML = `${escapeHtml(display)}<span class="caret-blink"></span>`;
}

function updateKeyboardVisibility() {
  const inEndView = !$('endView').classList.contains('hidden');
  if (inEndView) {
    $('virtualKeyboard').classList.add('hidden');
    $('desktopHintBar').classList.add('hidden');
    return;
  }
  if (settings.virtualKb) {
    $('virtualKeyboard').classList.remove('hidden');
    $('desktopHintBar').classList.add('hidden');
  } else {
    $('virtualKeyboard').classList.add('hidden');
    $('desktopHintBar').classList.remove('hidden');
  }
}

// ---------------- UI Updates ----------------
function updateProfileUI() {
  $('profileName').textContent = profile.name || 'Campeón';
  $('profileAvatar').textContent = profile.avatar || '🐝';
  $('avatarBee').textContent = profile.avatar || '🐝';
}

function updateStatsUI() {
  const remaining = roundQueue.length + (currentItem ? 1 : 0);
  $('statRemaining').textContent = remaining;
  $('statStreak').textContent = `${roundStreak} 🔥`;
  $('statSuccess').textContent = roundCorrect;
  $('statErrors').textContent = roundMistakes.size;
}

function updateProgressUI() {
  const pct = roundTotal === 0 ? 0 : Math.min((roundCorrect / roundTotal) * 100, 100);
  $('progressBarFill').style.width = `${pct}%`;
  $('avatarBee').style.left = `${pct}%`;
}

// ---------------- Modals & Lists Manager ----------------
function openModal(id) {
  $(id).classList.remove('hidden');
}

function closeModal(id) {
  $(id).classList.add('hidden');
}

function renderListsModal() {
  $('listsViewContainer').classList.remove('hidden');
  $('newListFormContainer').classList.add('hidden');

  const hardWords = getHardWordObjects();
  if (hardWords.length > 0) {
    $('hardWordsListCard').classList.remove('hidden');
    $('hardWordsCount').textContent = hardWords.length;
  } else {
    $('hardWordsListCard').classList.add('hidden');
  }

  const officialEl = $('officialListsContainer');
  officialEl.innerHTML = '';
  (officialPack.lists || []).forEach((list) => {
    officialEl.appendChild(buildListCard(list, false));
  });

  const customEl = $('customListsContainer');
  customEl.innerHTML = '';
  if (customLists.length === 0) {
    customEl.innerHTML = `<p class="helper-text">Aún no has creado listas propias. Usa el botón amarillo de arriba para agregar las palabras nuevas de la escuela.</p>`;
  } else {
    customLists.forEach((list) => {
      customEl.appendChild(buildListCard(list, true));
    });
  }
}

function buildListCard(list, isCustom) {
  const card = document.createElement('div');
  card.className = `list-item-card ${list.id === activeListId ? 'active-list' : ''}`;
  const medal = analytics.listMedals[list.id] || '';
  const badgeText = isCustom ? `Personal · ${list.words.length}` : (list.badge || `${list.words.length} palabras`);

  card.innerHTML = `
    <div class="list-card-top">
      <div>
        <div class="list-card-title">${medal ? medal + ' ' : ''}${escapeHtml(list.name)}</div>
        <div class="list-card-desc">${escapeHtml(list.description || `${list.words.length} palabras listas para practicar`)}</div>
      </div>
      <span class="list-badge">${escapeHtml(badgeText)}</span>
    </div>
    <div class="list-card-actions"></div>
  `;

  const actions = card.querySelector('.list-card-actions');

  const playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.className = 'list-action-btn primary';
  playBtn.textContent = list.id === activeListId ? '▶ Practicar de nuevo' : '▶ Seleccionar';
  playBtn.onclick = () => {
    closeModal('listsModal');
    startNewRound(list.id);
  };
  actions.appendChild(playBtn);

  if (isCustom) {
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'list-action-btn';
    editBtn.textContent = '✏️ Editar';
    editBtn.onclick = () => openCustomListForm(list);
    actions.appendChild(editBtn);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'list-action-btn';
    copyBtn.textContent = '📋 JSON';
    copyBtn.onclick = () => copyListAsJson(list);
    actions.appendChild(copyBtn);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'list-action-btn danger';
    delBtn.textContent = '🗑️';
    delBtn.onclick = () => {
      if (confirm(`¿Eliminar la lista "${list.name}"?`)) {
        customLists = customLists.filter((x) => x.id !== list.id);
        saveCustomLists();
        if (activeListId === list.id) {
          activeListId = officialPack.lists[0].id;
          startNewRound(activeListId, { autoSpeak: false });
        }
        renderListsModal();
        showToast('Lista eliminada');
      }
    };
    actions.appendChild(delBtn);
  }

  return card;
}

function openCustomListForm(existing = null) {
  editingCustomListId = existing ? existing.id : null;
  $('formListTitle').textContent = existing ? 'Editar Lista Personalizada' : 'Nueva Lista Personalizada';
  $('customListName').value = existing ? existing.name : '';
  if (existing) {
    $('customListWords').value = existing.words
      .map((w) => (w.def || w.sentence ? `${w.word} | ${w.def || ''} | ${w.sentence || ''}` : w.word))
      .join('\n');
  } else {
    $('customListWords').value = '';
  }
  $('listsViewContainer').classList.add('hidden');
  $('newListFormContainer').classList.remove('hidden');
}

function parseCustomWordsInput(raw) {
  const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const result = [];
  const seen = new Set();

  for (const line of lines) {
    if (line.includes('|')) {
      const parts = line.split('|').map((p) => p.trim());
      const word = parts[0];
      if (word && !seen.has(word)) {
        seen.add(word);
        result.push({
          word,
          def: parts[1] || '',
          es: '',
          sentence: parts[2] || ''
        });
      }
    } else {
      const tokens = line.split(/[,;]+/).map((t) => t.trim()).filter(Boolean);
      for (const word of tokens) {
        if (!seen.has(word)) {
          seen.add(word);
          result.push({ word, def: '', es: '', sentence: '' });
        }
      }
    }
  }
  return result;
}

function saveCustomListFromForm() {
  const name = $('customListName').value.trim();
  const raw = $('customListWords').value.trim();
  if (!name) {
    showToast('Escribe un nombre para la lista');
    return;
  }
  const words = parseCustomWordsInput(raw);
  if (words.length === 0) {
    showToast('Agrega al menos una palabra');
    return;
  }

  let savedId = editingCustomListId;
  if (editingCustomListId) {
    customLists = customLists.map((l) =>
      l.id === editingCustomListId
        ? { ...l, name, description: `${words.length} palabras personalizadas`, words }
        : l
    );
  } else {
    savedId = 'custom-' + Date.now();
    customLists.unshift({
      id: savedId,
      name,
      description: `${words.length} palabras personalizadas`,
      words
    });
  }

  saveCustomLists();
  closeModal('listsModal');
  showToast(`✅ Lista "${name}" guardada (${words.length} palabras)`);
  startNewRound(savedId);
}

function copyListAsJson(listObj) {
  const snippet = JSON.stringify(
    {
      id: listObj.id,
      name: listObj.name,
      badge: `${listObj.words.length} palabras`,
      description: listObj.description || `${listObj.words.length} palabras de práctica`,
      words: listObj.words
    },
    null,
    2
  );
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(snippet).then(() => {
      showToast('📋 JSON copiado. Pégalo dentro de "lists" en palabras.json en GitHub.', 3500);
    }).catch(() => {
      prompt('Copia este JSON para palabras.json:', snippet);
    });
  } else {
    prompt('Copia este JSON para palabras.json:', snippet);
  }
}

// ---------------- Parents / Progress / Updates Modal ----------------
function renderParentsModal() {
  const acc = analytics.totalPracticed > 0
    ? Math.round((analytics.totalCorrect / analytics.totalPracticed) * 100)
    : 0;
  $('kpiTotalWords').textContent = analytics.totalPracticed;
  $('kpiAccuracy').textContent = `${acc}%`;
  $('kpiBestStreak').textContent = `${analytics.bestStreak} 🔥`;
  $('kpiBestChallenge').textContent = `${analytics.bestChallengeScore} pts`;

  // Top missed words
  const hardEl = $('parentsHardWords');
  hardEl.innerHTML = '';
  const hardEntries = Object.entries(analytics.wordMissCount)
    .filter(([, c]) => c > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15);

  if (hardEntries.length === 0) {
    hardEl.innerHTML = `<p class="helper-text">¡Excelente! Todavía no hay palabras con errores acumulados.</p>`;
  } else {
    hardEntries.forEach(([word, count]) => {
      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = 'review-tag';
      tag.textContent = `${word} (${count}×)`;
      tag.onclick = () => {
        ensureAudioContext();
        speakText(word, 0.85);
      };
      hardEl.appendChild(tag);
    });
  }

  // Sessions log
  const histEl = $('sessionsHistoryList');
  histEl.innerHTML = '';
  if (analytics.sessions.length === 0) {
    histEl.innerHTML = `<p class="helper-text">Completa tu primera ronda para ver el historial aquí.</p>`;
  } else {
    analytics.sessions.slice(0, 10).forEach((s) => {
      const row = document.createElement('div');
      row.className = 'history-item';
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(s.listName)}</strong>
          <div style="font-size:11px;color:#64748b">${escapeHtml(s.date)} · ${escapeHtml(s.mode)}</div>
        </div>
        <div style="text-align:right">
          <strong style="color:#1e3a8a">${s.accuracy}%</strong>
          <div style="font-size:11px;color:#64748b">${escapeHtml(String(s.score))}</div>
        </div>
      `;
      histEl.appendChild(row);
    });
  }

  // Version box
  $('lblAppVersion').textContent = `v${APP_VERSION}`;
  $('lblPackVersion').textContent = `v${officialPack.packVersion || '1.0.0'}`;
  $('lblPackDate').textContent = officialPack.updatedAt || '—';
  $('lblPackNotes').textContent = officialPack.releaseNotes || '';

  // Settings controls
  $('optSounds').checked = settings.sounds;
  $('optOnlineAudio').checked = settings.onlineAudio !== false;
  $('optSpanishHint').checked = settings.spanishHint;
  $('optVirtualKb').checked = settings.virtualKb;
  $('optChallengeTime').value = String(settings.challengeTime || 25);
  populateVoiceSelect();
}

// ---------------- Live Update Engine (GitHub Pages + Service Worker) ----------------
async function checkForUpdates(manual = false) {
  const statusEl = $('updateStatusMsg');
  if (manual) {
    statusEl.textContent = '🔎 Buscando actualizaciones en GitHub...';
    showToast('🔎 Buscando nuevas palabras y actualizaciones...', 2000);
  }

  if (!navigator.onLine) {
    const msg = '📡 Sin conexión a internet. Sigues trabajando en modo offline.';
    if (manual) {
      statusEl.textContent = msg;
      showToast(msg, 3000);
    }
    return;
  }

  let swUpdateFound = false;
  let wordsUpdated = false;

  // 1) Check Service Worker for new HTML/CSS/JS version
  if (swRegistration) {
    try {
      await swRegistration.update();
      if (swRegistration.waiting) {
        pendingSwWorker = swRegistration.waiting;
        swUpdateFound = true;
      }
    } catch (e) {}
  }

  // 2) Fetch palabras.json directly from network (bypassing all caches)
  try {
    const resp = await fetch(`./palabras.json?nocache=${Date.now()}`, { cache: 'no-store' });
    if (resp.ok) {
      const freshPack = await resp.json();
      if (freshPack && Array.isArray(freshPack.lists) && freshPack.lists.length > 0) {
        const oldHash = simpleHash(JSON.stringify(officialPack.lists || []));
        const newHash = simpleHash(JSON.stringify(freshPack.lists));
        const versionChanged = freshPack.packVersion !== officialPack.packVersion;

        if (versionChanged || oldHash !== newHash) {
          officialPack = freshPack;
          saveOfficialPack();
          wordsUpdated = true;
          renderParentsModal();
        }
      }
    }
  } catch (e) {
    // If opened locally via file://, fetch may fail — handle gracefully
    if (manual) {
      statusEl.textContent = 'ℹ️ Abre la app desde tu enlace de GitHub Pages para recibir actualizaciones en línea.';
      return;
    }
  }

  if (swUpdateFound) {
    $('updateDot').classList.remove('hidden');
    $('updateBannerText').textContent = '✨ ¡Nueva versión de la app lista para instalar!';
    $('updateBanner').classList.remove('hidden');
    if (manual) {
      const msg = '✨ ¡Nueva versión lista! Toca el botón verde "Actualizar" arriba.';
      statusEl.textContent = msg;
      showToast(msg, 4000);
    }
  } else if (wordsUpdated) {
    const totalLists = officialPack.lists.length;
    const msg = `✅ ¡Palabras actualizadas a v${officialPack.packVersion}! (${totalLists} listas oficiales disponibles)`;
    statusEl.textContent = msg;
    showToast(msg, 4000);
    // Refresh lists UI if open, and offer immediate switch to newest official list
    if (!$('listsModal').classList.contains('hidden')) {
      renderListsModal();
    }
    // Update active list label cleanly
    const cur = getListById(activeListId);
    if (cur) $('activeListName').textContent = `${cur.name} (${cur.words.length})`;
  } else if (manual) {
    const msg = `✅ Ya tienes la versión más reciente (App v${APP_VERSION} · Palabras v${officialPack.packVersion}).`;
    statusEl.textContent = msg;
    showToast(msg, 3000);
  }
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    return;
  }

  navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then((reg) => {
    swRegistration = reg;

    if (reg.waiting) {
      pendingSwWorker = reg.waiting;
      $('updateDot').classList.remove('hidden');
      $('updateBanner').classList.remove('hidden');
    }

    if (navigator.onLine && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: 'ENSURE_CACHE' });
    }

    reg.addEventListener('updatefound', () => {
      const newWorker = reg.installing;
      if (!newWorker) return;
      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          pendingSwWorker = newWorker;
          $('updateDot').classList.remove('hidden');
          $('updateBanner').classList.remove('hidden');
        }
      });
    });
  }).catch(() => {});

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

// ---------------- Event Wiring ----------------
function bindEvents() {
  // Unlock audio on first pointer interaction
  document.body.addEventListener('pointerdown', ensureAudioContext, { once: true });

  // Profile modal
  $('profileBtn').onclick = () => {
    $('studentNameInput').value = profile.name || '';
    document.querySelectorAll('.avatar-opt').forEach((b) => {
      b.classList.toggle('selected', b.dataset.avatar === profile.avatar);
    });
    openModal('profileModal');
  };

  $('avatarPicker').addEventListener('click', (e) => {
    const btn = e.target.closest('.avatar-opt');
    if (!btn) return;
    document.querySelectorAll('.avatar-opt').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
  });

  $('saveProfileBtn').onclick = () => {
    const name = $('studentNameInput').value.trim() || 'Campeón';
    const sel = document.querySelector('.avatar-opt.selected');
    profile.name = name;
    profile.avatar = sel ? sel.dataset.avatar : '🐝';
    profile.initialized = true;
    saveProfile();
    updateProfileUI();
    closeModal('profileModal');
    showToast(`¡Bienvenido, ${profile.name}! ${profile.avatar}`);
    if (currentItem) speakCurrentWord(false);
  };

  // Lists modal
  $('listsBtn').onclick = () => { renderListsModal(); openModal('listsModal'); };
  $('activeListChip').onclick = () => { renderListsModal(); openModal('listsModal'); };
  $('chooseAnotherListBtn').onclick = () => { renderListsModal(); openModal('listsModal'); };
  $('openNewListBtn').onclick = () => openCustomListForm(null);
  $('backToListsBtn').onclick = () => renderListsModal();
  $('saveCustomListBtn').onclick = saveCustomListFromForm;
  $('copyJsonSnippetBtn').onclick = () => {
    const name = $('customListName').value.trim() || 'Nueva Lista';
    const words = parseCustomWordsInput($('customListWords').value.trim());
    if (words.length === 0) {
      showToast('Agrega al menos una palabra primero');
      return;
    }
    copyListAsJson({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name,
      description: `${words.length} palabras`,
      words
    });
  };
  $('practiceHardWordsBtn').onclick = () => {
    closeModal('listsModal');
    startNewRound('__hard_words__');
  };

  // Parents / Progress / Settings modal — ALWAYS opens on Progreso tab
  $('parentsBtn').onclick = () => {
    renderParentsModal();
    document.querySelectorAll('.modal-tab').forEach((t) => t.classList.toggle('active', t.dataset.ptab === 'summary'));
    document.querySelectorAll('.ptab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== 'ptab-summary'));
    openModal('parentsModal');
  };

  // Direct 1-tap update check — spins icon & reports via toast/banner without opening modal
  $('updateBtn').onclick = async () => {
    const btn = $('updateBtn');
    if (btn.classList.contains('spinning')) return;
    btn.classList.add('spinning');
    try {
      await checkForUpdates(true);
    } finally {
      setTimeout(() => btn.classList.remove('spinning'), 450);
    }
  };
  $('checkUpdateModalBtn').onclick = () => checkForUpdates(true);
  $('applyUpdateBtn').onclick = () => {
    if (pendingSwWorker) {
      pendingSwWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  };

  // Modal tabs
  document.querySelectorAll('.modal-tab').forEach((tab) => {
    tab.onclick = () => {
      const target = tab.dataset.ptab;
      document.querySelectorAll('.modal-tab').forEach((t) => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.ptab-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `ptab-${target}`));
    };
  });

  // Close modals
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.onclick = () => closeModal(btn.dataset.close);
  });
  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) bg.classList.add('hidden');
    });
  });

  // Game Mode Switch
  $('modePracticeBtn').onclick = () => {
    if (activeMode === 'practice') return;
    activeMode = 'practice';
    $('modePracticeBtn').classList.add('active');
    $('modeChallengeBtn').classList.remove('active');
    startNewRound(activeListId);
  };
  $('modeChallengeBtn').onclick = () => {
    if (activeMode === 'challenge') return;
    activeMode = 'challenge';
    $('modeChallengeBtn').classList.add('active');
    $('modePracticeBtn').classList.remove('active');
    showToast('⚡ Modo Reto: 3 vidas y contrarreloj. ¡Tú puedes!');
    startNewRound(activeListId);
  };

  // Audio & Clues
  $('listenBtn').onclick = () => speakCurrentWord(false, true);
  $('slowBtn').onclick = () => speakCurrentWord(true, true);
  $('defBtn').onclick = () => showClue('def');
  $('sentBtn').onclick = () => showClue('sent');
  $('speakClueBtn').onclick = () => {
    ensureAudioContext();
    if (currentClueSpeech) speakText(currentClueSpeech, 0.88);
  };
  $('blindBtn').onclick = () => {
    blindMode = !blindMode;
    $('blindBtn').classList.toggle('active', blindMode);
    $('blindBtn').textContent = blindMode ? '🙈 Ocultando' : '🙈 Ocultar';
    renderTypedInput();
  };

  // Mistake actions & Quick jump to review mistakes
  $('spellAgainBtn').onclick = () => {
    if (currentItem) speakLetterByLetter(currentItem.word);
  };
  $('nextWordBtn').onclick = () => nextWord(true);

  $('statErrorsBtn').onclick = () => {
    if (roundMistakes.size === 0) {
      showToast('¡Sin errores en esta ronda! Sigue así 🌟', 1800);
      return;
    }
    if (confirm(`Tienes ${roundMistakes.size} palabra(s) incorrecta(s). ¿Quieres pasar ahora mismo a repasar SOLO esos errores?`)) {
      startNewRound(activeListId, { reviewItems: Array.from(roundMistakes.values()) });
    }
  };

  // End-of-round buttons
  $('startReviewMistakesBtn').onclick = () => {
    const items = Array.from(roundMistakes.values());
    if (items.length > 0) {
      startNewRound(activeListId, { reviewItems: items });
    }
  };
  $('playAgainBtn').onclick = () => startNewRound(activeListId);

  // Built-in QWERTY Keyboard
  $('virtualKeyboard').addEventListener('click', (e) => {
    const btn = e.target.closest('.kb-key');
    if (!btn) return;
    ensureAudioContext();

    const action = btn.dataset.action;
    if (action === 'shift') {
      const now = Date.now();
      if (shiftState === 1 && now - lastShiftTap < 360) {
        setShiftState(2); // Double tap -> Caps Lock
      } else if (shiftState === 0) {
        setShiftState(1);
      } else {
        setShiftState(0);
      }
      lastShiftTap = now;
      playTone('click');
      return;
    }
    if (action === 'backspace') {
      handleBackspace();
      return;
    }
    if (action === 'clear') {
      handleClear();
      return;
    }
    if (action === 'submit') {
      evaluateAnswer(false);
      return;
    }
    if (btn.dataset.key !== undefined) {
      handleCharInput(btn.dataset.key);
    }
  });

  $('showKbBtn').onclick = () => {
    settings.virtualKb = true;
    saveSettings();
    updateKeyboardVisibility();
  };

  // Physical Keyboard support (Desktop / Bluetooth keyboard)
  document.addEventListener('keydown', (e) => {
    // Ignore when typing inside a modal input/textarea
    if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      return;
    }
    // Ignore if any modal is open
    const anyModalOpen = Array.from(document.querySelectorAll('.modal-backdrop')).some((m) => !m.classList.contains('hidden'));
    if (anyModalOpen) return;

    if (e.ctrlKey && e.code === 'Space') {
      e.preventDefault();
      speakCurrentWord(false);
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      evaluateAnswer(false);
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
      return;
    }
    if (e.key.length === 1 && /^[a-zA-Z\- ']$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      if (!inputLocked && currentItem && typedValue.length < 34) {
        typedValue += e.key;
        playTone('click');
        renderTypedInput();
      }
    }
  });

  // Settings toggles
  $('optSounds').onchange = (e) => { settings.sounds = e.target.checked; saveSettings(); };
  $('optOnlineAudio').onchange = (e) => { settings.onlineAudio = e.target.checked; saveSettings(); };
  $('optVoiceSelect').onchange = (e) => {
    settings.voiceURI = e.target.value;
    saveSettings();
    englishVoice = null;
    loadEnglishVoice();
    speakText('Spelling Bee ready!', 0.9);
  };
  $('testVoiceBtn').onclick = () => {
    ensureAudioContext();
    speakText('submarine', 0.88, { fallbackWord: 'submarine', fromUserTap: true });
    showToast(isIOS && settings.onlineAudio ? '🔊 Reproduciendo Audio HD (iPhone)...' : '🔊 Probando voz del sistema...', 2200);
  };
  $('optSpanishHint').onchange = (e) => { settings.spanishHint = e.target.checked; saveSettings(); };
  $('optVirtualKb').onchange = (e) => {
    settings.virtualKb = e.target.checked;
    saveSettings();
    updateKeyboardVisibility();
  };
  $('optChallengeTime').onchange = (e) => {
    settings.challengeTime = Number(e.target.value) || 25;
    saveSettings();
  };

  $('resetSessionBtn').onclick = () => {
    clearSessionState();
    closeModal('parentsModal');
    startNewRound(activeListId);
    showToast('Ronda reiniciada 🔁');
  };

  $('wipeAllDataBtn').onclick = () => {
    if (confirm('¿Seguro que deseas borrar todo el historial, medallas y listas personalizadas?')) {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
      window.location.reload();
    }
  };

  // Native Android PWA Install Prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('nativeInstallBtn').classList.remove('hidden');
  });

  $('nativeInstallBtn').onclick = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('🎉 ¡App instalada en tu dispositivo!');
      $('nativeInstallBtn').classList.add('hidden');
    }
    deferredInstallPrompt = null;
  };
}

// ---------------- Init ----------------
function restoreOrStartSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION) || 'null');
    if (saved && saved.currentItem && Array.isArray(saved.roundQueue)) {
      const list = getListById(saved.activeListId);
      activeListId = list.id;
      isReviewRound = Boolean(saved.isReviewRound);
      roundQueue = saved.roundQueue;
      currentItem = saved.currentItem;
      roundTotal = saved.roundTotal || (roundQueue.length + 1);
      roundCorrect = saved.roundCorrect || 0;
      roundStreak = saved.roundStreak || 0;
      roundBestStreak = saved.roundBestStreak || 0;
      roundMistakes = new Map((saved.roundMistakes || []).map((w) => [w.word, w]));

      $('playView').classList.remove('hidden');
      $('endView').classList.add('hidden');
      $('reviewModeBadge').classList.toggle('hidden', !isReviewRound);
      $('activeListName').textContent = isReviewRound
        ? `Repaso: ${list.name} (${roundTotal})`
        : `${list.name} (${list.words.length})`;

      prefetchWordAudio(currentItem.word);
      updateStatsUI();
      updateProgressUI();
      renderTypedInput();
      updateKeyboardVisibility();
      return;
    }
  } catch (e) {}

  startNewRound(officialPack.lists[0].id, { autoSpeak: false });
}

window.addEventListener('DOMContentLoaded', () => {
  activatePlaybackAudioSession();
  loadAllStorage();
  loadEnglishVoice();
  bindEvents();
  updateProfileUI();
  registerServiceWorker();
  restoreOrStartSession();

  // First-time welcome modal for student name personalization
  if (!profile.initialized) {
    openModal('profileModal');
  }

  // Quiet background check for new words on GitHub Pages
  setTimeout(() => checkForUpdates(false), 1800);
});
