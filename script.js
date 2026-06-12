// =========================================================================
// --- BASE DE DONNÉES CULINAIRE (140 Mots de la Chasse sur 7 Niveaux) ---
// =========================================================================
const huntingData = [
    // NIVEAU 1 : Le Matériel de Base & Équipement (20 mots)
    { en: "Bow", fr: "Arc", emoji: "🏹", level: 1 },
    { en: "Arrow", fr: "Flèche", emoji: "🏹", level: 1 },
    { en: "Rifle", fr: "Carabine / Fusil", emoji: "🔫", level: 1 },
    { en: "Ammunition", fr: "Munitions / Cartouches", emoji: "🫙", level: 1 },
    { en: "Knife", fr: "Couteau de chasse", emoji: "🔪", level: 1 },
    { en: "Binoculars", fr: "Jumelles", emoji: "🔍", level: 1 },
    { en: "Scope", fr: "Lunette de visée", emoji: "🔍", level: 1 },
    { en: "Backpack", fr: "Sac à dos", emoji: "🎒", level: 1 },
    { en: "Boots", fr: "Bottes de chasse", emoji: "👟", level: 1 },
    { en: "Vest", fr: "Gilet de sécurité (Orange)", emoji: "👕", level: 1 },
    { en: "Camouflage", fr: "Camouflage (Tenue)", emoji: "🧥", level: 1 },
    { en: "Map", fr: "Carte de chasse", emoji: "🗺️", level: 1 },
    { en: "Compass", fr: "Boussole", emoji: "🧭", level: 1 },
    { en: "Whistle", fr: "Sifflet", emoji: "😗", level: 1 },
    { en: "License", fr: "Permis de chasser", emoji: "🪪", level: 1 },
    { en: "Orange hat", fr: "Casquette haute visibilité", emoji: "🧢", level: 1 },
    { en: "Target", fr: "Cible", emoji: "🎯", level: 1 },
    { en: "Hunting dog", fr: "Chien de chasse", emoji: "🐕", level: 1 },
    { en: "Flashlight", fr: "Lampe torche", emoji: "🔦", level: 1 },
    { en: "Kit", fr: "Trousse de premiers secours", emoji: "🧰", level: 1 },

    // NIVEAU 2 : La Faune & Le Grand Gibier (20 mots)
    { en: "Deer", fr: "Cerf / Biche", emoji: " deer", level: 2 },
    { en: "Stag", fr: "Grand cerf", emoji: "🦌", level: 2 },
    { en: "Doe", fr: "Biche", emoji: "🦌", level: 2 },
    { en: "Wild boar", fr: "Sanglier", emoji: "🐗", level: 2 },
    { en: "Bear", fr: "Ours", emoji: "🐻", level: 2 },
    { en: "Wolf", fr: "Loup", emoji: "🐺", level: 2 },
    { en: "Elk", fr: "Wapiti / Élan", emoji: "🦌", level: 2 },
    { en: "Moose", fr: "Élan (Original)", emoji: "🦌", level: 2 },
    { en: "Fox", fr: "Renard", emoji: "🦊", level: 2 },
    { en: "Roe deer", fr: "Chevreuil", emoji: "🦌", level: 2 },
    { en: "Antlers", fr: "Bois (de cerf)", emoji: "🪓", level: 2 },
    { en: "Tusk", fr: "Défense (de sanglier)", emoji: "🦷", level: 2 },
    { en: "Hoof", fr: "Sabot", emoji: "🦶", level: 2 },
    { en: "Hide", fr: "Peau / Cuir animal", emoji: "🛡️", level: 2 },
    { en: "Track mark", fr: "Trace / Empreinte de pas", emoji: "👣", level: 2 },
    { en: "Footprint", fr: "Empreinte au sol", emoji: "👣", level: 2 },
    { en: "Herd", fr: "Troupeau (Grand gibier)", emoji: "👥", level: 2 },
    { en: "Trophy", fr: "Trophée", emoji: "🏆", level: 2 },
    { en: "Fur", fr: "Fourrure / Pelage", emoji: "🧥", level: 2 },
    { en: "Male", fr: "Mâle", emoji: "🧍", level: 2 },

    // NIVEAU 3 : Le Petit Gibier & Les Oiseaux (20 mots)
    { en: "Rabbit", fr: "Lapin", emoji: "🐇", level: 3 },
    { en: "Hare", fr: "Lièvre", emoji: "🐇", level: 3 },
    { en: "Pheasant", fr: "Faisan", emoji: "🦤", level: 3 },
    { en: "Duck", fr: "Canard sauvage", emoji: "🦆", level: 3 },
    { en: "Goose", fr: "Oie sauvage", emoji: "🪿", level: 3 },
    { en: "Partridge", fr: "Perdrix", emoji: "🦤", level: 3 },
    { en: "Quail", fr: "Caille", emoji: "🦤", level: 3 },
    { en: "Woodcock", fr: "Bécasse", emoji: "🦤", level: 3 },
    { en: "Pigeon", fr: "Pigeon ramier", emoji: "🐦", level: 3 },
    { en: "Grouse", fr: "Gélinotte / Tétras", emoji: "🦤", level: 3 },
    { en: "Feather", fr: "Plume", emoji: "🪶", level: 3 },
    { en: "Wing", fr: "Aile", emoji: "🛩️", level: 3 },
    { en: "Beak", fr: "Bec", emoji: "👃", level: 3 },
    { en: "Flock", fr: "Volée d'oiseaux / Vol", emoji: "👥", level: 3 },
    { en: "Marsh", fr: "Marais (Zone humide)", emoji: "🌿", level: 3 },
    { en: "Field", fr: "Plaine / Champ", emoji: "🌱", level: 3 },
    { en: "Hound", fr: "Chien courant", emoji: "🐕", level: 3 },
    { en: "Retriever", fr: "Chien de rapport / Retriever", emoji: "🐕", level: 3 },
    { en: "Burrow", fr: "Terrier", emoji: "🕳️", level: 3 },
    { en: "Warren", fr: "Garenne", emoji: "🏠", level: 3 },

    // NIVEAU 4 : Environnement, Territoires & Lieux (20 mots)
    { en: "Forest", fr: "Forêt", emoji: "🌲", level: 4 },
    { en: "Woods", fr: "Bois / Bosquet", emoji: "🌳", level: 4 },
    { en: "Clearing", fr: "Clairière", emoji: "☀️", level: 4 },
    { en: "Thicket", fr: "Fourré / Buisson dense", emoji: "🌳", level: 4 },
    { en: "Trail", fr: "Piste / Sentier de traque", emoji: "🛣️", level: 4 },
    { en: "Path", fr: "Chemin", emoji: "➖", level: 4 },
    { en: "Mountain", fr: "Montagne / Zone d'altitude", emoji: "🏔️", level: 4 },
    { en: "Valley", fr: "Vallée", emoji: "🏞️", level: 4 },
    { en: "River", fr: "Rivière / Cours d'eau", emoji: "🌊", level: 4 },
    { en: "Lake", fr: "Lac", emoji: "🏞️", level: 4 },
    { en: "Hide", fr: "Poste d'affût masqué", emoji: "🏠", level: 4 },
    { en: "Blind", fr: "Abri de chasse / Affût", emoji: "🏚️", level: 4 },
    { en: "Watchtower", fr: "Mirador (Haute surveillance)", emoji: "🏬", level: 4 },
    { en: "Tree stand", fr: "Pylône / Affût suspendu", emoji: "🪜", level: 4 },
    { en: "Camouflage net", fr: "Filet de camouflage", emoji: "🕸️", level: 4 },
    { en: "Wilderness", fr: "Espace sauvage / Nature vierge", emoji: "🏔️", level: 4 },
    { en: "Nature", fr: "Nature", emoji: "🌍", level: 4 },
    { en: "Soil", fr: "Sol / Terre arable", emoji: "🟫", level: 4 },
    { en: "Horizon", fr: "Horizon", emoji: "🌅", level: 4 },
    { en: "Property", fr: "Territoire privé / Domaine", emoji: "🏠", level: 4 },

    // NIVEAU 5 : Actions de Traque & Pratiques (20 mots)
    { en: "Track", fr: "Pister / Traquer", emoji: "🔄", level: 5 },
    { en: "Stalk", fr: "Chasser à l'approche", emoji: "🏃", level: 5 },
    { en: "Hunt", fr: "Chasser", emoji: "⚔️", level: 5 },
    { en: "Follow", fr: "Suivre la trace", emoji: "➡️", level: 5 },
    { en: "Hide action", fr: "Se cacher", emoji: "🥷", level: 5 },
    { en: "Wait", fr: "Attendre à l'affût", emoji: "⏳", level: 5 },
    { en: "Listen", fr: "Écouter les bruits de forêt", emoji: "👂", level: 5 },
    { en: "Watch", fr: "Observer la lisière", emoji: "👁️‍🗨️", level: 5 },
    { en: "Aim", fr: "Viser / Prendre pour cible", emoji: "🎯", level: 5 },
    { en: "Shoot", fr: "Tirer (Action)", emoji: "⚡", level: 5 },
    { en: "Hit", fr: "Atteindre la cible / Toucher", emoji: "💥", level: 5 },
    { en: "Miss", fr: "Rater son tir / Louper", emoji: "💨", level: 5 },
    { en: "Retrieve tool", fr: "Rapporter le gibier", emoji: "📥", level: 5 },
    { en: "Flush out", fr: "Lever / Faire lever le gibier", emoji: "🔀", level: 5 },
    { en: "Call sound", fr: "Appeler (Apercevoir / Utiliser l'appeau)", emoji: "🗣️", level: 5 },
    { en: "Mimic", fr: "Imiter le cri", emoji: "🎭", level: 5 },
    { en: "Trail step", fr: "Suivre la piste de sang", emoji: "🩸", level: 5 },
    { en: "Spot", fr: "Repérer", emoji: "🔍", level: 5 },
    { en: "Camouflage verb", fr: "Se camoufler", emoji: "🥞", level: 5 },
    { en: "Approach", fr: "S'approcher sans bruit", emoji: "🤫", level: 5 },

    // NIVEAU 6 : Réglementation, Éthique & Gestion (20 mots)
    { en: "Season", fr: "Saison de chasse / Ouverture", emoji: "📅", level: 6 },
    { en: "Limit", fr: "Quota maximal", emoji: "📊", level: 6 },
    { en: "Quota", fr: "Plan de chasse / Quota", emoji: "📊", level: 6 },
    { en: "Law", fr: "Réglementation / Loi", emoji: "📜", level: 6 },
    { en: "Ranger", fr: "Garde forestier", emoji: "👮", level: 6 },
    { en: "Warden", fr: "Garde-chasse / Inspecteur", emoji: "👮", level: 6 },
    { en: "Permit", fr: "Validation / Autorisation", emoji: "🪪", level: 6 },
    { en: "Conservation", fr: "Gestion de la faune / Conservation", emoji: "🌱", level: 6 },
    { en: "Protection", fr: "Protection des habitats", emoji: "🛡️", level: 6 },
    { en: "Balance", fr: "Équilibre sylvo-cynergétique", emoji: "⚖️", level: 6 },
    { en: "Ecology", fr: "Écologie", emoji: "🔬", level: 6 },
    { en: "Poacher", fr: "Braconnier", emoji: "🥷", level: 6 },
    { en: "Violation", fr: "Infraction de chasse", emoji: "❌", level: 6 },
    { en: "Fine money", fr: "Amende / Procès-verbal", emoji: "🧾", level: 6 },
    { en: "Tag", fr: "Bracelet de marquage", emoji: "🏷️", level: 6 },
    { en: "Safety rule", fr: "Règle de sécurité élémentaire", emoji: "📜", level: 6 },
    { en: "Bag limit", fr: "Quota journalier de prélèvement", emoji: "📊", level: 6 },
    { en: "Open season", fr: "Période d'ouverture", emoji: "🟢", level: 6 },
    { en: "Closed season", fr: "Période de fermeture", emoji: "🛑", level: 6 },
    { en: "Respect", fr: "Respect du gibier", emoji: "🤝", level: 6 },

    // NIVEAU 7 : Techniques Avancées & Tradition (20 mots)
    { en: "Camouflage pro", fr: "Ghillie suit / Tenue 3D pro", emoji: "🥷", level: 7 },
    { en: "Thermal scope", fr: "Optique thermique / Vision infrarouge", emoji: "🔍", level: 7 },
    { en: "Baiting", fr: "Agrainage / Affourage", emoji: "🌾", level: 7 },
    { en: "Decoy", fr: "Appeau mécanique / Forme / Leurre", emoji: "🪤", level: 7 },
    { en: "Scent", fr: "Attractif olfactif / Odeur", emoji: "🌬️", level: 7 },
    { en: "Scent blocker", fr: "Neutraliseur d'odeurs humaines", emoji: "🛡️", level: 7 },
    { en: "Tracking dog", fr: "Chien de sang / Chien de recherche", emoji: "🐕", level: 7 },
    { en: "Bloodhound", fr: "Chien de rouge / Limier", emoji: "🐕", level: 7 },
    { en: "Woodcraft", fr: "Connaissance des bois / Woodcraft", emoji: "🧠", level: 7 },
    { en: "Survival", fr: "Techniques de survie", emoji: "⛺", level: 7 },
    { en: "Campfire", fr: "Feu de camp", emoji: "🔥", level: 7 },
    { en: "Hideout", fr: "Cabane de chasse / Rendez-vous", emoji: "🏠", level: 7 },
    { en: "Trophy room", fr: "Salon des trophées", emoji: "🏛️", level: 7 },
    { en: "Taxidermy", fr: "Taxidermie / Naturalisation", emoji: "🗿", level: 7 },
    { en: "Heritage", fr: "Tradition / Patrimoine cynergétique", emoji: "📜", level: 7 },
    { en: "Custom rifle", fr: "Arme personnalisée d'artisan", emoji: "🎨", level: 7 },
    { en: "Precision shot", fr: "Tir de haute précision", emoji: "🎯", level: 7 },
    { en: "Stealth", fr: "Discrétion totale / Furtivité", emoji: "🥷", level: 7 },
    { en: "Camouflage pattern", fr: "Motif de camouflage (Ex: RealTree)", emoji: "🌈", level: 7 },
    { en: "Mastery", fr: "Maîtrise de la traque / Savoir-faire", emoji: "💎", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES VECTORIELS ---
const badgesDatabase = [
    { id: "first_perfect", title: "Piste Parfaite ! 🎯", desc: "Un perfect de 10/10 en Tir Diagnostique. Zéro fausse trace.", icon: "🏹", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Légende du Pack ! 🔥", desc: "Série mythique de 15 relevés validés à la suite sans aucun faux pas.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Traqueur de l'Ombre 🕒", desc: "20 analyses de soute sécurisées au radar en mode Alerte Gibier !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,255,102,0.4)]" },
    { id: "polyglotte", title: "Maître Pisteur G.O.A.T 🦾", desc: "Tu as ouvert l'accès complet aux techniques secrètes de niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = huntingData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_hunting', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-compass text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-compass text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF5500', '#00FF66', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES EN-AVANT ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_hunting', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_hunting', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES ET GRADES TACTIQUES ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Novice Trappeur 🌲";
    if (pLevel >= 3) title = "Pisteur des Bois 🐾";
    if (pLevel >= 6) title = "Chasseur de la Brigade Élite 🏹";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Garde Forestier d'Honneur ⚔️";
    if (pLevel >= 12) title = "Maître Traqueur de Spécimens 🏆";
    if (pLevel >= 15) title = "Légende du Domaine G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la résiliation de ta fiche de soute et le wipe complet de ton ELO ?")) {
        const keysToRemove = ['oe_total_points_hunting', 'oe_high_quiz_hunting', 'oe_high_speak_hunting', 'oe_high_timeattack_hunting', 'oe_max_streak_hunting', 'oe_fav_hunting', 'oe_error_history_hunting', 'oe_unlocked_badges_hunting'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("EEPROM effacée. Prêt pour un nouveau boot !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_hunting', totalPoints);
    localStorage.setItem('oe_high_quiz_hunting', highScores.quiz);
    localStorage.setItem('oe_high_speak_hunting', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_hunting', highScores.timeattack);
    localStorage.setItem('oe_max_streak_hunting', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_hunting')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_hunting')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_hunting')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_hunting')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_hunting')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_hunting')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_hunting')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_hunting')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}