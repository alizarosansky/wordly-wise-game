// Wordly Explorer — Grade 3 Vocabulary Game Engine
(function () {
  "use strict";

  const STORAGE_KEY = "wordly_explorer_g3_v1";
  const SUPABASE_URL = "https://einzcxrdhfaohmcajjgl.supabase.co";
  const SUPABASE_KEY = "sb_publishable_G_GbTh56QPhs41e65JFc9g_foH_uTsY";
  const CLASS_WORDS = ["OWL", "FOX", "BEAR", "STAR", "FROG", "LILY", "MOON", "LEAF", "SUN", "DINO"];

  const GRADE_CATALOG = [
    { grade: 2, label: "Grade 2", sub: "Book 2 • 15 Lessons", icon: "🐣" },
    { grade: 3, label: "Grade 3", sub: "Book 3 • 15 Lessons", icon: "🦉" },
    { grade: 4, label: "Grade 4", sub: "Book 4 • 20 Lessons", icon: "🦊" },
    { grade: 5, label: "Grade 5", sub: "Book 5 • 20 Lessons", icon: "🧭" },
    { grade: 6, label: "Grade 6", sub: "Book 6 • 20 Lessons", icon: "🔭" },
    { grade: 7, label: "Grade 7", sub: "Book 7 • 20 Lessons", icon: "⚡" },
    { grade: 8, label: "Grade 8", sub: "Book 8 • 20 Lessons", icon: "🎓" }
  ];

  const COMPANIONS = [
    { id: "owl", emoji: "🦉", name: "Ollie Owl", cost: 0 },
    { id: "fox", emoji: "🦊", name: "Fina Fox", cost: 10 },
    { id: "penguin", emoji: "🐧", name: "Pip Penguin", cost: 15 },
    { id: "octopus", emoji: "🐙", name: "Otto Octopus", cost: 20 },
    { id: "unicorn", emoji: "🦄", name: "Una Unicorn", cost: 25 },
    { id: "butterfly", emoji: "🦋", name: "Bella Butterfly", cost: 35 },
    { id: "dino", emoji: "🦖", name: "Dino Dave", cost: 40 },
    { id: "rocket", emoji: "🚀", name: "Rex Rocket", cost: 50 },
    { id: "dolphin", emoji: "🐬", name: "Danny Dolphin", cost: 60 },
    { id: "dragon", emoji: "🐉", name: "Dash Dragon", cost: 75 },
    { id: "robot", emoji: "🤖", name: "Robbie Robot", cost: 90 },
    { id: "lion", emoji: "🦁", name: "Leo Lion", cost: 120 }
  ];

  const THEMES = [
    { id: "meadow", emoji: "🌿", name: "Sunny Meadow", cost: 0 },
    { id: "ocean", emoji: "🌊", name: "Ocean Explorer", cost: 15 },
    { id: "space", emoji: "🌌", name: "Space Quest", cost: 30 },
    { id: "jungle", emoji: "🌋", name: "Dino Jungle", cost: 40 },
    { id: "library", emoji: "📚", name: "Cozy Library", cost: 50 },
    { id: "candy", emoji: "🍦", name: "Candy Cloud", cost: 60 },
    { id: "studio", emoji: "🎨", name: "Rainbow Studio", cost: 75 },
    { id: "arctic", emoji: "❄️", name: "Arctic Frost", cost: 95 }
  ];

  const TITLES = [
    { id: "scout", emoji: "🧭", name: "Word Scout", cost: 0 },
    { id: "clue", emoji: "🔎", name: "Clue Finder", cost: 12 },
    { id: "story", emoji: "📖", name: "Story Builder", cost: 25 },
    { id: "silly", emoji: "🤪", name: "Silly Spotter", cost: 40 },
    { id: "captain", emoji: "⛵", name: "Context Captain", cost: 65 },
    { id: "ninja", emoji: "🥷", name: "Double-Meaning Ninja", cost: 90 },
    { id: "wizard", emoji: "🧙", name: "Grand Word Wizard", cost: 130 }
  ];

  const EFFECTS = [
    { id: "confetti", emoji: "🎉", name: "Classic Confetti", cost: 0 },
    { id: "stars", emoji: "⭐", name: "Star Shower", cost: 18 },
    { id: "rainbow", emoji: "🌈", name: "Rainbow Bubbles", cost: 35 },
    { id: "fireworks", emoji: "🎆", name: "Emoji Fireworks", cost: 55 }
  ];

  const STICKERS = [
    { id: "st_rainbow", emoji: "🌈", name: "Rainbow", cost: 5 },
    { id: "st_cupcake", emoji: "🧁", name: "Cupcake", cost: 10 },
    { id: "st_bball", emoji: "🏀", name: "Hoops", cost: 15 },
    { id: "st_butterfly", emoji: "🦋", name: "Monarch", cost: 20 },
    { id: "st_dolphin", emoji: "🐬", name: "Dolphin", cost: 28 },
    { id: "st_guitar", emoji: "🎸", name: "Rockstar", cost: 35 },
    { id: "st_dino", emoji: "🦖", name: "T-Rex", cost: 45 },
    { id: "st_castle", emoji: "🏰", name: "Castle", cost: 55 },
    { id: "st_ufo", emoji: "🛸", name: "Space UFO", cost: 65 },
    { id: "st_telescope", emoji: "🔭", name: "Stargazer", cost: 75 },
    { id: "st_crown", emoji: "👑", name: "Gold Crown", cost: 90 },
    { id: "st_dragon", emoji: "🐉", name: "Magic Dragon", cost: 100 }
  ];

  const BADGES = [
    { id: "first_round", emoji: "🌟", name: "First Explorer", desc: "Finish your very first round!" },
    { id: "streak_3", emoji: "🔥", name: "On a Roll", desc: "Get 3 correct answers in a row." },
    { id: "streak_5", emoji: "⚡", name: "Word Wizard", desc: "Get 5 correct answers in a row!" },
    { id: "streak_8", emoji: "🚀", name: "Unstoppable", desc: "Get 8 correct answers in a row!" },
    { id: "perfect_round", emoji: "👑", name: "Perfect Round", desc: "Score 100% on any game round." },
    { id: "story_pro", emoji: "📖", name: "Storyteller", desc: "Complete a Story Fill-In round." },
    { id: "silly_spotter", emoji: "🤪", name: "Silly Spotter", desc: "Complete a Right or Silly? round." },
    { id: "double_master", emoji: "🔀", name: "Double-Meaning Pro", desc: "Complete a Double Meaning round." },
    { id: "mix_adventurer", emoji: "🗺️", name: "Adventure Hero", desc: "Complete a Mix It Up! round." },
    { id: "lesson_explorer", emoji: "🎒", name: "Lesson Explorer", desc: "Earn stars in 3 different lessons." },
    { id: "star_50", emoji: "💎", name: "Star Collector", desc: "Earn 50 total stars." },
    { id: "star_100", emoji: "🏆", name: "Century Club", desc: "Earn 100 total stars!" },
    { id: "custom_maker", emoji: "✏️", name: "Word Creator", desc: "Add your own custom practice word." },
    { id: "paper_pro", emoji: "🖨️", name: "Paper Pro", desc: "Build a printable practice worksheet." }
  ];

  const SAMPLE_CUSTOM_WORDS = [
    {
      id: "sample_1",
      word: "curious",
      pos: "adj.",
      def: "Eager to learn, explore, or find out about something.",
      blank: "The ___ kitten peeked inside the open cardboard box.",
      right: "Being curious helps scientists discover amazing new things.",
      silly: "The sleepy rock was so curious that it asked twenty questions.",
      sillyWhy: "Rocks can't wonder or ask questions, so a rock cannot be curious!"
    },
    {
      id: "sample_2",
      word: "bark",
      pos: "noun / verb",
      def: "The tough outer covering of a tree trunk.",
      def2: "The loud sound a dog makes.",
      blank: "The squirrel scurried right up the rough brown ___ of the oak tree.",
      blank2: "Our puppy lets out a happy ___ whenever the doorbell rings.",
      right: "We felt the bumpy bark on the old pine tree.",
      silly: "The tree began to bark loudly and chase the mail carrier down the street.",
      sillyWhy: "Trees have bark on their trunks, but they can't bark like a dog and chase people!"
    },
    {
      id: "sample_3",
      word: "generous",
      pos: "adj.",
      def: "Happy to share and give freely to others.",
      blank: "It was very ___ of Leo to share half of his strawberries with his friend.",
      right: "Our generous neighbor baked extra muffins for everyone on the block.",
      silly: "He hid all twenty cupcakes under his bed and refused to share one because he is so generous.",
      sillyWhy: "Generous means happy to share—hiding all the cupcakes is the opposite of generous!"
    }
  ];

  // -------------------- State --------------------
  const defaultState = {
    grade: 3,
    stars: 0,
    lifetimeStars: 0,
    bestStreak: 0,
    roundsPlayed: 0,
    selectedLessons: [],
    selectedLessonsByGrade: { 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [] },
    multiSelect: false,
    soundOn: true,
    theme: "meadow",
    unlockedThemes: ["meadow"],
    companion: "owl",
    unlockedCompanions: ["owl"],
    title: "scout",
    unlockedTitles: ["scout"],
    effect: "confetti",
    unlockedEffects: ["confetti"],
    unlockedStickers: [],
    unlockedBadges: [],
    lessonStars: {}, // lessonId -> stars earned
    lessonOverrides: {}, // "g3_1" -> custom array of word objects
    lightningBest: 0,
    classCode: null, // e.g. "OWL-482"
    teacherPinHash: null, // salted hash of 4-digit teacher PIN
    savedLinks: [], // [{ slug, title, grade, lessonId, words, cloudSynced, updatedAt }]
    customWords: []
  };

  let state = loadState();
  let currentRound = null;
  let currentWorksheet = null;
  let lightningState = null;
  let matchState = null;
  let mysteryState = null;
  let lastPlayedMode = "story";
  let teacherGrade = state.grade || 3;
  let teacherLessonId = 1;
  let teacherUnlocked = false;
  let editingSavedSlug = null;
  let cloudReady = false;
  let pinGateMode = "unlock"; // "create" | "unlock" | "change"
  let activeAssignment = null; // { slug, title, grade, lessonId, words, pinHash, fromCloud }
  let audioCtx = null;
  const loadedGradeScripts = { 3: true };
  // Session memory to prevent repeating the same words & sentences across rounds
  const seenPrompts = new Set();
  const recentWordsByKey = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredClone(defaultState),
        ...parsed
      };
      if (!merged.grade || merged.grade < 2 || merged.grade > 8) merged.grade = 3;
      if (typeof merged.lifetimeStars !== "number" || merged.lifetimeStars < merged.stars) {
        merged.lifetimeStars = merged.stars;
      }
      // Start with no lessons pre-selected and single-lesson mode on page load
      merged.multiSelect = false;
      merged.selectedLessons = [];
      merged.selectedLessonsByGrade = structuredClone(defaultState.selectedLessonsByGrade);
      return merged;
    } catch {
      return structuredClone(defaultState);
    }
  }

  function getLessonOverrideKey(grade, lessonId) {
    return `g${grade}_${lessonId}`;
  }

  function getRawCurrentLessons() {
    window.WW_GRADES = window.WW_GRADES || {};
    if (window.WW_GRADES[state.grade] && window.WW_GRADES[state.grade].length) {
      return window.WW_GRADES[state.grade];
    }
    return window.WW_LESSONS || [];
  }

  function getCurrentLessons() {
    const raw = getRawCurrentLessons();
    const overrides = state.lessonOverrides || {};
    return raw.map((lesson) => {
      const key = getLessonOverrideKey(state.grade, lesson.id);
      if (Array.isArray(overrides[key])) {
        return { ...lesson, words: overrides[key], isEdited: true };
      }
      return lesson;
    });
  }

  function loadGradeScript(grade) {
    return new Promise((resolve, reject) => {
      window.WW_GRADES = window.WW_GRADES || {};
      if (window.WW_GRADES[grade] && window.WW_GRADES[grade].length) {
        loadedGradeScripts[grade] = true;
        resolve(window.WW_GRADES[grade]);
        return;
      }
      const script = document.createElement("script");
      script.src = `data/grade${grade}.js`;
      script.onload = () => {
        loadedGradeScripts[grade] = true;
        resolve(window.WW_GRADES[grade] || []);
      };
      script.onerror = () => reject(new Error(`Could not load Grade ${grade} lessons.`));
      document.body.appendChild(script);
    });
  }

  async function switchGrade(newGrade) {
    const g = Number(newGrade);
    if (g < 2 || g > 8) return;
    closeGradeDropdown();

    try {
      if (!loadedGradeScripts[g]) {
        showToast(`Loading Grade ${g} Wordly Wise book...`);
      }
      await loadGradeScript(g);
      state.grade = g;
      if (!Array.isArray(state.selectedLessonsByGrade[g])) {
        state.selectedLessonsByGrade[g] = [];
      }
      state.selectedLessons = state.selectedLessonsByGrade[g];
      saveState();
      renderHeader();
      renderGradeDropdown();
      renderLessonGrid();
      showScreen("screen-home");
      showToast(`Switched to Wordly Wise Grade ${g}!`);
    } catch (err) {
      showToast(`Could not load Grade ${g} right now.`);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }

  // -------------------- Audio & Speech --------------------
  function playTone(freqs, duration = 0.14, type = "sine") {
    if (!state.soundOn) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f, now + idx * 0.08);
        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + duration + 0.02);
      });
    } catch {
      // Audio optional
    }
  }

  function sfxCorrect(streak) {
    if (streak >= 3) {
      playTone([523.25, 659.25, 783.99, 1046.5], 0.16, "triangle");
    } else {
      playTone([523.25, 659.25], 0.14, "triangle");
    }
  }

  function sfxWrong() {
    playTone([280, 220], 0.18, "sine");
  }

  function sfxFanfare() {
    playTone([523.25, 659.25, 783.99, 1046.5], 0.25, "triangle");
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Read-aloud is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/___+/g, " blank ");
    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.rate = 0.92;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
  }

  // -------------------- Confetti & Celebration Effects --------------------
  let confettiPieces = [];
  let confettiRunning = false;

  function launchConfetti(count = 65, effectOverride = null) {
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const mode = effectOverride || state.effect || "confetti";
    const colors = ["#f59e0b", "#22c55e", "#3b82f6", "#ec4899", "#8b5cf6", "#ef4444", "#14b8a6"];
    const fireworkEmojis = [getCompanionEmoji(), "⭐", "🎉", "✨", "🌟", "🚀"];

    const newPieces = Array.from({ length: count }, () => ({
      mode,
      x: mode === "fireworks" ? canvas.width * (0.2 + Math.random() * 0.6) : Math.random() * canvas.width,
      y: mode === "fireworks" ? canvas.height * 0.65 : -10 - Math.random() * 140,
      w: 8 + Math.random() * 7,
      h: 8 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      emoji: fireworkEmojis[Math.floor(Math.random() * fireworkEmojis.length)],
      vx: mode === "fireworks" ? (Math.random() - 0.5) * 11 : (Math.random() - 0.5) * 4,
      vy: mode === "fireworks" ? -(6 + Math.random() * 8) : 2.8 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      life: 0,
      maxLife: 140
    }));

    // Cap total particles for smooth 60fps even on rapid clicking
    confettiPieces = confettiPieces.concat(newPieces).slice(-350);

    if (confettiRunning) return;
    confettiRunning = true;

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiPieces = confettiPieces.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.mode === "fireworks") p.vy += 0.22;
        p.rot += p.vr;
        p.life++;
        if (p.life > p.maxLife || p.y > canvas.height + 40) return false;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.mode === "stars") {
          ctx.font = `${Math.round(p.w * 2)}px serif`;
          ctx.fillText("⭐", -p.w, p.w);
        } else if (p.mode === "fireworks") {
          ctx.font = `${Math.round(p.w * 2.2)}px serif`;
          ctx.fillText(p.emoji, -p.w, p.w);
        } else if (p.mode === "rainbow") {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.75, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
        return true;
      });

      if (confettiPieces.length > 0) {
        requestAnimationFrame(tick);
      } else {
        confettiRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // -------------------- Helpers --------------------
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightWordInSentence(sentence, word) {
    const safeSentence = escapeHtml(sentence);
    const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b(${escapedWord}[a-z]*)\\b`, "gi");
    return safeSentence.replace(regex, '<span class="highlight-word">$1</span>');
  }

  function formatBlankSentence(sentence, revealedWord = null) {
    const safe = escapeHtml(sentence);
    const replacement = revealedWord
      ? `<span class="blank-slot">${escapeHtml(revealedWord)}</span>`
      : `<span class="blank-slot">&nbsp;</span>`;
    return safe.replace(/___+/g, replacement);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  function getAllBookWords() {
    const list = [];
    getCurrentLessons().forEach((lesson) => {
      lesson.words.forEach((w) => {
        list.push({ ...w, lessonId: lesson.id, lessonTitle: `Grade ${state.grade} • Lesson ${lesson.id}` });
      });
    });
    return list;
  }

  function getSelectedWords() {
    if (activeAssignment && Array.isArray(activeAssignment.words) && activeAssignment.words.length > 0) {
      return activeAssignment.words.map((w) => ({
        ...w,
        lessonId: activeAssignment.lessonId || "assigned",
        lessonTitle: activeAssignment.title || `Grade ${activeAssignment.grade} Assignment`
      }));
    }
    const words = [];
    getCurrentLessons().forEach((lesson) => {
      if (state.selectedLessons.includes(lesson.id)) {
        lesson.words.forEach((w) => {
          words.push({ ...w, lessonId: lesson.id, lessonTitle: `Grade ${state.grade} • Lesson ${lesson.id}` });
        });
      }
    });
    if (state.selectedLessons.includes("custom")) {
      state.customWords.forEach((w) => {
        words.push({ ...w, lessonId: "custom", lessonTitle: "Custom List" });
      });
    }
    return words;
  }

  function getCompanionEmoji() {
    const found = COMPANIONS.find((c) => c.id === state.companion);
    return found ? found.emoji : "🦉";
  }

  function getActiveTitleName() {
    const found = TITLES.find((t) => t.id === state.title);
    return found ? found.name : "Word Scout";
  }

  // -------------------- Navigation & Top Bar --------------------
  function updateRoleSwitcher(screenId) {
    const isTeacher = screenId === "screen-teacher" || screenId === "screen-teacher-gate";
    const sBtn = document.getElementById("btn-mode-student");
    const tBtn = document.getElementById("btn-mode-teacher");
    const statsWrap = document.getElementById("student-topbar-stats");
    if (sBtn) {
      sBtn.classList.toggle("active", !isTeacher);
      sBtn.setAttribute("aria-selected", !isTeacher ? "true" : "false");
    }
    if (tBtn) {
      tBtn.classList.toggle("active", isTeacher);
      tBtn.setAttribute("aria-selected", isTeacher ? "true" : "false");
    }
    if (statsWrap) {
      statsWrap.style.visibility = isTeacher ? "hidden" : "visible";
    }
  }

  function stopArcadeTimers() {
    if (lightningState && lightningState.timerId) {
      clearInterval(lightningState.timerId);
      lightningState.timerId = null;
    }
    if (matchState && matchState.timerId) {
      clearInterval(matchState.timerId);
      matchState.timerId = null;
    }
  }

  function showScreen(id) {
    if (id !== "screen-lightning" && id !== "screen-match") {
      stopArcadeTimers();
    }
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(id);
    if (target) target.classList.add("active");
    updateRoleSwitcher(id);
    window.speechSynthesis && window.speechSynthesis.cancel();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function spawnStarPop(anchorEl, bonus) {
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const el = document.createElement("div");
    el.className = "star-pop";
    el.textContent = `+${bonus} ⭐`;
    el.style.left = `${rect.left + rect.width / 2}px`;
    el.style.top = `${rect.top + 8}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 980);
  }

  const COMPANION_CHEERS = [
    "High-five! Ready to crush some new words? 🙌",
    "Did you know some words have TWO meanings? 🔀",
    "Watch out for silly sentences—spot the tricks! 🤪",
    "Earn 3 in a row for double ⭐ bonus stars! 🔥",
    "Every round brings new stickers & buddies closer! 🧸",
    "You've got this, Wordly Explorer! 🌟"
  ];
  let cheerIdx = 0;

  function updateHeroUnlockPill() {
    const pill = document.getElementById("hero-next-unlock");
    if (!pill) return;
    const lockedItems = [
      ...STICKERS.filter((s) => !state.unlockedStickers.includes(s.id)).map((s) => ({ name: `${s.emoji} ${s.name}`, cost: s.cost })),
      ...COMPANIONS.filter((c) => !state.unlockedCompanions.includes(c.id)).map((c) => ({ name: `${c.emoji} ${c.name}`, cost: c.cost })),
      ...TITLES.filter((t) => !state.unlockedTitles.includes(t.id)).map((t) => ({ name: `${t.emoji} ${t.name}`, cost: t.cost })),
      ...EFFECTS.filter((e) => !state.unlockedEffects.includes(e.id)).map((e) => ({ name: `${e.emoji} ${e.name}`, cost: e.cost })),
      ...THEMES.filter((t) => !state.unlockedThemes.includes(t.id)).map((t) => ({ name: `${t.emoji} ${t.name}`, cost: t.cost }))
    ];
    const affordable = lockedItems.filter((i) => i.cost <= state.stars);
    if (affordable.length > 0) {
      pill.textContent = `🎁 ${affordable.length} reward${affordable.length === 1 ? "" : "s"} ready to unlock in 🏆 Rewards!`;
      pill.classList.remove("hidden");
      return;
    }
    const upcoming = lockedItems.filter((i) => i.cost > state.stars).sort((a, b) => a.cost - b.cost);
    if (upcoming.length > 0) {
      const next = upcoming[0];
      const diff = next.cost - state.stars;
      pill.textContent = `🎯 Next unlock: ${next.name} (${diff} ⭐ to go)`;
      pill.classList.remove("hidden");
    } else {
      pill.textContent = "👑 Master Collector — Every reward unlocked!";
      pill.classList.remove("hidden");
    }
  }

  function renderHeader() {
    document.body.dataset.theme = state.theme;
    const emoji = getCompanionEmoji();
    document.getElementById("header-avatar").textContent = emoji;
    document.getElementById("hero-avatar").textContent = emoji;
    document.getElementById("results-avatar").textContent = emoji;
    const titleTag = document.getElementById("header-title-tag");
    if (titleTag) titleTag.textContent = `${getActiveTitleName()} • Grade ${state.grade}`;
    const heroSub = document.getElementById("hero-subtitle");
    if (heroSub) {
      heroSub.textContent = `Pick your Wordly Wise Grade ${state.grade} lessons below, then choose a game to practice using words in real-life contexts!`;
    }
    document.title = `Wordly Explorer — Grade ${state.grade} Vocabulary Game`;
    document.getElementById("total-stars").textContent = state.stars;
    document.getElementById("best-streak").textContent = state.bestStreak;
    document.getElementById("sound-toggle").textContent = state.soundOn ? "🔊" : "🔇";
    document.getElementById("custom-count-badge").textContent = state.customWords.length;
    updateHeroUnlockPill();
  }

  function renderGradeDropdown() {
    const list = document.getElementById("grade-dropdown-list");
    if (!list) return;
    list.innerHTML = "";
    GRADE_CATALOG.forEach((item) => {
      const isCurrent = state.grade === item.grade;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "menuitem";
      btn.className = `grade-option${isCurrent ? " active" : ""}`;
      btn.innerHTML = `
        <span class="grade-opt-left">
          <span class="grade-opt-icon">${item.icon}</span>
          <span>
            <span class="grade-opt-title">${item.label}</span>
            <span class="grade-opt-sub">${item.sub}</span>
          </span>
        </span>
        <span class="grade-opt-check">${isCurrent ? "✓" : ""}</span>
      `;
      btn.addEventListener("click", () => switchGrade(item.grade));
      list.appendChild(btn);
    });
  }

  function toggleGradeDropdown() {
    // When locked into a teacher's assigned homework link, keep students on that assignment
    if (activeAssignment && !teacherUnlocked) {
      showScreen("screen-home");
      return;
    }
    const menu = document.getElementById("grade-dropdown");
    const btn = document.getElementById("brand-btn");
    const isOpen = !menu.classList.contains("hidden");
    if (isOpen) {
      closeGradeDropdown();
    } else {
      renderGradeDropdown();
      menu.classList.remove("hidden");
      btn.setAttribute("aria-expanded", "true");
    }
  }

  function closeGradeDropdown() {
    const menu = document.getElementById("grade-dropdown");
    const btn = document.getElementById("brand-btn");
    if (menu) menu.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  // -------------------- Home / Lesson Picker --------------------
  function getLessonStarKey(lessonId) {
    return state.grade === 3 ? lessonId : `g${state.grade}_${lessonId}`;
  }

  function renderLessonGrid() {
    const grid = document.getElementById("lesson-grid");
    grid.innerHTML = "";

    const lessons = getCurrentLessons();
    lessons.forEach((lesson) => {
      const selected = state.selectedLessons.includes(lesson.id);
      const earned = state.lessonStars[getLessonStarKey(lesson.id)] || 0;
      const wordCount = lesson.words ? lesson.words.length : 10;
      const btn = document.createElement("button");
      btn.className = `lesson-chip${selected ? " selected" : ""}`;
      btn.type = "button";
      btn.innerHTML = `
        <span class="l-icon">${lesson.icon}</span>
        <span class="l-meta">
          <span class="l-title">${escapeHtml(lesson.title)}</span>
          <span class="l-sub">${wordCount} word${wordCount === 1 ? "" : "s"}${lesson.isEdited ? " • teacher edited" : ""}${earned > 0 ? ` • ⭐ ${earned}` : ""}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        toggleLesson(lesson.id);
      });
      grid.appendChild(btn);
    });

    // Add Custom Words chip if any exist
    if (state.customWords.length > 0) {
      const selected = state.selectedLessons.includes("custom");
      const btn = document.createElement("button");
      btn.className = `lesson-chip${selected ? " selected" : ""}`;
      btn.type = "button";
      btn.innerHTML = `
        <span class="l-icon">✏️</span>
        <span class="l-meta">
          <span class="l-title">My Custom Words</span>
          <span class="l-sub">${state.customWords.length} word${state.customWords.length === 1 ? "" : "s"}</span>
        </span>
      `;
      btn.addEventListener("click", () => toggleLesson("custom"));
      grid.appendChild(btn);
    }

    const totalWords = getSelectedWords().length;
    const count = state.selectedLessons.length;
    document.getElementById("selected-summary").textContent =
      count === 0
        ? `Pick a Grade ${state.grade} lesson below to start playing!`
        : `Grade ${state.grade} • ${count} lesson${count === 1 ? "" : "s"} selected (${totalWords} words)`;

    // Update Select Multiple toggle & bulk buttons visibility
    const multiBtn = document.getElementById("btn-multi-toggle");
    const btn15 = document.getElementById("btn-select-1-5");
    const btnAll = document.getElementById("btn-select-all");
    if (multiBtn) {
      multiBtn.classList.toggle("active", state.multiSelect);
      multiBtn.setAttribute("aria-pressed", state.multiSelect ? "true" : "false");
      multiBtn.textContent = state.multiSelect ? "✅ Multi-Select ON" : "☑️ Select Multiple";
    }
    if (btn15) btn15.classList.toggle("hidden", !state.multiSelect);
    if (btnAll) btnAll.classList.toggle("hidden", !state.multiSelect);
  }

  function toggleLesson(id) {
    if (state.multiSelect) {
      if (state.selectedLessons.includes(id)) {
        state.selectedLessons = state.selectedLessons.filter((x) => x !== id);
      } else {
        state.selectedLessons.push(id);
      }
    } else {
      // Single-lesson mode: click to select just this one (or unselect if already chosen)
      if (state.selectedLessons.length === 1 && state.selectedLessons[0] === id) {
        state.selectedLessons = [];
      } else {
        state.selectedLessons = [id];
      }
    }
    state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
    saveState();
    renderLessonGrid();
  }

  // -------------------- Question Generation --------------------
  function pickDistractors(targetWord, pool, allWords, count = 3) {
    const candidates = shuffle(pool.filter((w) => w.word.toLowerCase() !== targetWord.word.toLowerCase()));
    const chosen = [];
    const seen = new Set([targetWord.word.toLowerCase()]);

    for (const c of candidates) {
      if (chosen.length >= count) break;
      const key = c.word.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        chosen.push(c.word);
      }
    }
    if (chosen.length < count) {
      for (const c of shuffle(allWords)) {
        if (chosen.length >= count) break;
        const key = c.word.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          chosen.push(c.word);
        }
      }
    }
    return shuffle([targetWord.word, ...chosen]);
  }

  // -------------------- Sentence Variation Helpers --------------------
  function makeExactBlankFromRight(wordObj) {
    if (!wordObj.right || !wordObj.word) return null;
    const escaped = wordObj.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Match exact base word (case-sensitive for lowercase words so we don't break sentence-start capitalization)
    const rx = new RegExp(`\\b${escaped}\\b`);
    if (!rx.test(wordObj.right)) return null;
    // Avoid if it's the very first word of the sentence and lowercase
    if (wordObj.right.indexOf(wordObj.word) === 0 && wordObj.word[0] === wordObj.word[0].toLowerCase()) {
      return null;
    }
    return wordObj.right.replace(rx, "___");
  }

  function getStoryVariants(wordObj) {
    const variants = [];
    if (wordObj.blank) {
      variants.push({ sentence: wordObj.blank, activeDef: wordObj.def, answerWord: wordObj.word, activePos: wordObj.pos, kind: "blank" });
    }
    if (wordObj.blank2) {
      const formWord = (wordObj.word2 && wordObj.word2.trim()) ? wordObj.word2.trim() : wordObj.word;
      variants.push({ sentence: wordObj.blank2, activeDef: wordObj.def2 || wordObj.def, answerWord: formWord, activePos: wordObj.pos, kind: "blank2" });
    }
    if (wordObj.formWord && wordObj.formBlank) {
      variants.push({
        sentence: wordObj.formBlank,
        activeDef: wordObj.formDef || wordObj.def,
        answerWord: wordObj.formWord,
        activePos: wordObj.formPos || wordObj.pos,
        kind: "formBlank"
      });
    }
    const fromRight = makeExactBlankFromRight(wordObj);
    if (fromRight && fromRight !== wordObj.blank && fromRight !== wordObj.blank2) {
      variants.push({ sentence: fromRight, activeDef: wordObj.def, answerWord: wordObj.word, activePos: wordObj.pos, kind: "rightBlank" });
    }
    return variants;
  }

  function getRightSentenceVariants(wordObj) {
    const variants = [];
    if (wordObj.right) variants.push(wordObj.right);
    if (wordObj.blank) {
      const filled1 = wordObj.blank.replace(/___+/g, wordObj.word);
      if (filled1 !== wordObj.right) variants.push(filled1);
    }
    if (wordObj.blank2) {
      const formWord = (wordObj.word2 && wordObj.word2.trim()) ? wordObj.word2.trim() : wordObj.word;
      const filled2 = wordObj.blank2.replace(/___+/g, formWord);
      if (filled2 !== wordObj.right && !variants.includes(filled2)) variants.push(filled2);
    }
    return variants;
  }

  function pickFreshVariant(wordObj, modeKey, variants, getKey) {
    const unseen = variants.filter((v) => !seenPrompts.has(`${modeKey}:${wordObj.word}:${getKey(v)}`));
    const list = unseen.length > 0 ? unseen : variants;
    const chosen = list[Math.floor(Math.random() * list.length)];
    if (unseen.length === 0) {
      // Reset this word's prompt history for this mode once all variants have been seen
      variants.forEach((v) => seenPrompts.delete(`${modeKey}:${wordObj.word}:${getKey(v)}`));
    }
    seenPrompts.add(`${modeKey}:${wordObj.word}:${getKey(chosen)}`);
    return chosen;
  }

  function orderPoolPrioritizingUnseen(pool, scopeKey) {
    const recent = recentWordsByKey[scopeKey] || new Set();
    const unseen = shuffle(pool.filter((w) => !recent.has(w.word)));
    const seen = shuffle(pool.filter((w) => recent.has(w.word)));
    if (unseen.length === 0) {
      recentWordsByKey[scopeKey] = new Set();
      return shuffle(pool);
    }
    return unseen.concat(seen);
  }

  function markWordsUsed(words, scopeKey) {
    if (!recentWordsByKey[scopeKey]) recentWordsByKey[scopeKey] = new Set();
    words.forEach((w) => recentWordsByKey[scopeKey].add(w.word));
  }

  function buildStoryQuestion(wordObj, pool, allWords) {
    const variants = getStoryVariants(wordObj);
    const chosen = pickFreshVariant(wordObj, "story", variants, (v) => v.kind);
    const targetWord = chosen.answerWord || wordObj.word;
    const targetPos = chosen.activePos || wordObj.pos;
    const targetObj = targetWord === wordObj.word ? wordObj : { ...wordObj, word: targetWord, pos: targetPos };
    return {
      type: "story",
      wordObj: targetObj,
      sentence: chosen.sentence,
      activeDef: chosen.activeDef,
      choices: pickDistractors(targetObj, pool, allWords, 3),
      answer: targetWord,
      speakText: chosen.sentence
    };
  }

  function buildSillyQuestion(wordObj) {
    const hasSilly = Boolean(wordObj.silly && wordObj.silly.trim());
    const rightVariants = getRightSentenceVariants(wordObj);
    const sillyKey = `silly:${wordObj.word}:silly`;
    const unseenRight = rightVariants.filter((s) => !seenPrompts.has(`silly:${wordObj.word}:${s}`));
    const sillyUnseen = hasSilly && !seenPrompts.has(sillyKey);

    let isRight;
    if (!hasSilly) {
      isRight = true;
    } else if (sillyUnseen && unseenRight.length === 0) {
      isRight = false;
    } else if (!sillyUnseen && unseenRight.length > 0) {
      isRight = true;
    } else {
      isRight = Math.random() < 0.5;
    }

    let sentence;
    if (isRight) {
      sentence = pickFreshVariant(wordObj, "silly", rightVariants, (s) => s);
    } else {
      sentence = wordObj.silly;
      seenPrompts.add(sillyKey);
    }

    return {
      type: "silly",
      wordObj,
      sentence,
      isRight,
      answer: isRight ? "right" : "silly",
      speakText: sentence
    };
  }

  function buildDoubleQuestion(wordObj, pool, allWords) {
    const swapOrder = Math.random() < 0.5;
    const s1 = swapOrder ? wordObj.blank2 : wordObj.blank;
    const s2 = swapOrder ? wordObj.blank : wordObj.blank2;
    return {
      type: "double",
      wordObj,
      sentence1: s1,
      sentence2: s2,
      choices: pickDistractors(wordObj, pool, allWords, 3),
      answer: wordObj.word,
      speakText: `Sentence one: ${s1}. Sentence two: ${s2}`
    };
  }

  function startRound(mode) {
    lastPlayedMode = mode;
    if (mode === "lightning") {
      startLightningGame();
      return;
    }
    if (mode === "match") {
      startMatchGame();
      return;
    }
    if (mode === "mystery") {
      startMysteryGame();
      return;
    }

    const pool = getSelectedWords();
    if (pool.length === 0) {
      showToast("Please pick at least one lesson first!");
      return;
    }

    const roundLength = parseInt(document.getElementById("round-length").value, 10) || 8;
    const allWords = getAllBookWords();
    // Double Meaning uses words where the SAME word has two meanings (not a different related form)
    const doublePoolSelected = pool.filter((w) => w.def2 && w.blank2 && (!w.word2 || w.word2.toLowerCase() === w.word.toLowerCase()));
    const scopeKey = `g${state.grade}_${state.selectedLessons.slice().sort().join(",")}_${mode}`;

    const questions = [];
    const orderedPool = orderPoolPrioritizingUnseen(pool, scopeKey);

    if (mode === "double") {
      // Strictly use ONLY double-meaning words from the selected lesson(s)
      const source = orderPoolPrioritizingUnseen(doublePoolSelected, scopeKey);
      if (source.length === 0) {
        showToast("No double-meaning words in this lesson yet—try Story Fill-In or Right or Silly?!");
        return;
      }
      const count = Math.min(roundLength, source.length);
      const chosenWords = source.slice(0, count);
      markWordsUsed(chosenWords, scopeKey);
      chosenWords.forEach((w) => {
        questions.push(buildDoubleQuestion(w, pool, allWords));
      });
    } else if (mode === "story") {
      const count = Math.min(roundLength, orderedPool.length);
      const chosenWords = orderedPool.slice(0, count);
      markWordsUsed(chosenWords, scopeKey);
      chosenWords.forEach((w) => {
        questions.push(buildStoryQuestion(w, pool, allWords));
      });
    } else if (mode === "silly") {
      const count = Math.min(roundLength, orderedPool.length);
      const chosenWords = orderedPool.slice(0, count);
      markWordsUsed(chosenWords, scopeKey);
      chosenWords.forEach((w) => {
        questions.push(buildSillyQuestion(w));
      });
    } else {
      // Mix It Up! — strictly from the selected lesson(s)
      let doubleIdx = 0;
      const doubleSource = shuffle(doublePoolSelected);
      const count = Math.min(roundLength, orderedPool.length);
      const chosenWords = orderedPool.slice(0, count);
      markWordsUsed(chosenWords, scopeKey);
      for (let i = 0; i < count; i++) {
        const w = chosenWords[i];
        if (i % 3 === 2 && doubleIdx < doubleSource.length) {
          questions.push(buildDoubleQuestion(doubleSource[doubleIdx], pool, allWords));
          doubleIdx++;
        } else if (i % 2 === 1) {
          questions.push(buildSillyQuestion(w));
        } else {
          questions.push(buildStoryQuestion(w, pool, allWords));
        }
      }
    }

    currentRound = {
      mode,
      questions,
      index: 0,
      correct: 0,
      streak: 0,
      maxStreak: 0,
      starsEarned: 0,
      answered: false,
      missed: []
    };

    showScreen("screen-game");
    renderCurrentQuestion();
  }

  // -------------------- Render Active Question --------------------
  function renderCurrentQuestion() {
    const q = currentRound.questions[currentRound.index];
    currentRound.answered = false;

    // Progress & live stats
    const total = currentRound.questions.length;
    const pct = Math.round((currentRound.index / total) * 100);
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-label").textContent = `${currentRound.index + 1} / ${total}`;
    const streakBadge = document.getElementById("live-streak");
    streakBadge.textContent = `🔥 ${currentRound.streak}`;
    streakBadge.classList.toggle("hot-streak", currentRound.streak >= 3);
    document.getElementById("live-stars").textContent = `⭐ ${currentRound.starsEarned}`;

    // Tags
    const modeTag = document.getElementById("question-mode-tag");
    const lessonTag = document.getElementById("question-lesson-tag");
    const instruction = document.getElementById("question-instruction");
    const promptEl = document.getElementById("question-prompt");
    const hintRow = document.getElementById("hint-row");
    const hintText = document.getElementById("hint-text");
    const choicesEl = document.getElementById("choices-grid");
    const feedbackEl = document.getElementById("feedback-box");

    lessonTag.textContent = q.wordObj.lessonTitle || "Grade 3";
    feedbackEl.className = "feedback-box hidden";
    hintText.classList.add("hidden");
    choicesEl.innerHTML = "";

    if (q.type === "story") {
      modeTag.textContent = "📖 Story Fill-In";
      instruction.textContent = "Which word fits the blank in this sentence?";
      promptEl.innerHTML = formatBlankSentence(q.sentence);
      hintRow.classList.remove("hidden");
      hintText.textContent = `Clue (${q.wordObj.pos}): ${q.activeDef}`;

      q.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.type = "button";
        btn.innerHTML = `<span class="choice-letter">${String.fromCharCode(65 + idx)}</span><span>${escapeHtml(choice)}</span>`;
        btn.dataset.value = choice;
        btn.addEventListener("click", () => handleAnswer(choice, btn));
        choicesEl.appendChild(btn);
      });
    } else if (q.type === "silly") {
      modeTag.textContent = "🤪 Right or Silly?";
      instruction.textContent = `Is the highlighted word "${q.wordObj.word}" used the right way or a silly way?`;
      promptEl.innerHTML = highlightWordInSentence(q.sentence, q.wordObj.word);
      hintRow.classList.remove("hidden");
      hintText.textContent = `Meaning of "${q.wordObj.word}" (${q.wordObj.pos}): ${q.wordObj.def}`;

      [
        { val: "right", label: "✅ Makes Sense!" },
        { val: "silly", label: "🤪 Silly / Wrong!" }
      ].forEach((opt) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.type = "button";
        btn.textContent = opt.label;
        btn.dataset.value = opt.val;
        btn.addEventListener("click", () => handleAnswer(opt.val, btn));
        choicesEl.appendChild(btn);
      });
    } else if (q.type === "double") {
      modeTag.textContent = "🔀 Double Meaning Match";
      instruction.textContent = "One word has TWO different meanings! Which word fits BOTH blanks?";
      promptEl.innerHTML = `
        <div class="double-pair">
          <div class="double-sentence">
            <span class="double-badge">Context 1</span>
            ${formatBlankSentence(q.sentence1)}
          </div>
          <div class="double-sentence">
            <span class="double-badge">Context 2</span>
            ${formatBlankSentence(q.sentence2)}
          </div>
        </div>
      `;
      hintRow.classList.remove("hidden");
      hintText.textContent = `Meaning 1: ${q.wordObj.def} | Meaning 2: ${q.wordObj.def2}`;

      q.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.type = "button";
        btn.innerHTML = `<span class="choice-letter">${String.fromCharCode(65 + idx)}</span><span>${escapeHtml(choice)}</span>`;
        btn.dataset.value = choice;
        btn.addEventListener("click", () => handleAnswer(choice, btn));
        choicesEl.appendChild(btn);
      });
    }
  }

  function handleAnswer(selectedValue, clickedBtn) {
    if (currentRound.answered) return;
    currentRound.answered = true;

    const q = currentRound.questions[currentRound.index];
    const isCorrect = selectedValue === q.answer;
    const allBtns = document.querySelectorAll("#choices-grid .choice-btn");

    allBtns.forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.value === q.answer) {
        btn.classList.add("correct");
      } else if (btn === clickedBtn && !isCorrect) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dim");
      }
    });

    // Reveal filled blank in prompt for Story / Double Meaning
    const promptEl = document.getElementById("question-prompt");
    if (q.type === "story") {
      promptEl.innerHTML = formatBlankSentence(q.sentence, q.wordObj.word);
    } else if (q.type === "double") {
      promptEl.innerHTML = `
        <div class="double-pair">
          <div class="double-sentence">
            <span class="double-badge">Context 1</span>
            ${formatBlankSentence(q.sentence1, q.wordObj.word)}
          </div>
          <div class="double-sentence">
            <span class="double-badge">Context 2</span>
            ${formatBlankSentence(q.sentence2, q.wordObj.word)}
          </div>
        </div>
      `;
    }

    const feedbackEl = document.getElementById("feedback-box");
    const fIcon = document.getElementById("feedback-icon");
    const fTitle = document.getElementById("feedback-title");
    const fBody = document.getElementById("feedback-body");

    if (isCorrect) {
      currentRound.correct++;
      currentRound.streak++;
      if (currentRound.streak > currentRound.maxStreak) {
        currentRound.maxStreak = currentRound.streak;
      }
      if (currentRound.streak > state.bestStreak) {
        state.bestStreak = currentRound.streak;
      }

      const bonus = currentRound.streak >= 3 ? 2 : 1;
      currentRound.starsEarned += bonus;
      state.stars += bonus;
      state.lifetimeStars = (state.lifetimeStars || 0) + bonus;
      if (q.wordObj.lessonId && q.wordObj.lessonId !== "custom") {
        const key = getLessonStarKey(q.wordObj.lessonId);
        state.lessonStars[key] = (state.lessonStars[key] || 0) + 1;
      }

      sfxCorrect(currentRound.streak);
      spawnStarPop(clickedBtn, bonus);
      if (currentRound.streak === 5) launchConfetti(40);

      feedbackEl.className = "feedback-box is-correct";
      fIcon.textContent = currentRound.streak >= 3 ? "🔥" : "🎉";
      fTitle.textContent = currentRound.streak >= 3
        ? `Awesome! ${currentRound.streak} in a row! (+${bonus} ⭐)`
        : `Spot on! (+${bonus} ⭐)`;
    } else {
      currentRound.streak = 0;
      currentRound.missed.push(q.wordObj);
      sfxWrong();

      feedbackEl.className = "feedback-box is-wrong";
      fIcon.textContent = "💡";
      fTitle.textContent = "Good try! Let's check this word:";
    }

    // Build educational explanation
    if (q.type === "silly") {
      if (q.isRight) {
        fBody.innerHTML = `<strong>"${escapeHtml(q.wordObj.word)}"</strong> makes sense here! It means: <em>${escapeHtml(q.wordObj.def)}</em>`;
      } else {
        const why = q.wordObj.sillyWhy || `Because "${q.wordObj.word}" actually means: ${q.wordObj.def}`;
        fBody.innerHTML = `<strong>That was silly!</strong> ${escapeHtml(why)}<br/><em>Right example:</em> "${escapeHtml(q.wordObj.right)}"`;
      }
    } else if (q.type === "double") {
      fBody.innerHTML = `<strong>${escapeHtml(q.wordObj.word)}</strong> has two meanings!<br/>• <strong>1:</strong> ${escapeHtml(q.wordObj.def)}<br/>• <strong>2:</strong> ${escapeHtml(q.wordObj.def2)}`;
    } else {
      fBody.innerHTML = `<strong>${escapeHtml(q.wordObj.word)}</strong> (${escapeHtml(q.wordObj.pos)}): ${escapeHtml(q.activeDef)}`;
    }

    const nextBtn = document.getElementById("btn-next-question");
    nextBtn.textContent = currentRound.index + 1 >= currentRound.questions.length
      ? "See My Results 🏆"
      : "Next Question →";

    const streakBadge = document.getElementById("live-streak");
    streakBadge.textContent = `🔥 ${currentRound.streak}`;
    streakBadge.classList.toggle("hot-streak", currentRound.streak >= 3);
    document.getElementById("live-stars").textContent = `⭐ ${currentRound.starsEarned}`;
    saveState();
    renderHeader();
  }

  function advanceQuestion() {
    if (!currentRound) return;
    if (currentRound.index + 1 >= currentRound.questions.length) {
      finishRound();
    } else {
      currentRound.index++;
      renderCurrentQuestion();
    }
  }

  function finishRound() {
    state.roundsPlayed++;
    const total = currentRound.questions.length;
    const perfect = currentRound.correct === total;
    if (perfect) {
      currentRound.starsEarned += 3;
      state.stars += 3;
      state.lifetimeStars = (state.lifetimeStars || 0) + 3;
    }

    // Check badges
    const newlyUnlocked = [];
    const tryUnlock = (id) => {
      if (!state.unlockedBadges.includes(id)) {
        state.unlockedBadges.push(id);
        newlyUnlocked.push(BADGES.find((b) => b.id === id));
      }
    };

    tryUnlock("first_round");
    if (currentRound.maxStreak >= 3) tryUnlock("streak_3");
    if (currentRound.maxStreak >= 5) tryUnlock("streak_5");
    if (currentRound.maxStreak >= 8) tryUnlock("streak_8");
    if (perfect) tryUnlock("perfect_round");
    if (currentRound.mode === "story") tryUnlock("story_pro");
    if (currentRound.mode === "silly") tryUnlock("silly_spotter");
    if (currentRound.mode === "double") tryUnlock("double_master");
    if (currentRound.mode === "mix") tryUnlock("mix_adventurer");
    if (Object.keys(state.lessonStars).length >= 3) tryUnlock("lesson_explorer");
    const totalEarned = state.lifetimeStars || state.stars;
    if (totalEarned >= 50) tryUnlock("star_50");
    if (totalEarned >= 100) tryUnlock("star_100");

    saveState();
    renderHeader();
    renderLessonGrid();

    // Populate results screen
    document.getElementById("progress-fill").style.width = "100%";
    document.getElementById("results-heading").textContent = perfect
      ? "Perfect Score! You're a Wordly Star!"
      : currentRound.correct >= total * 0.7
        ? "Great Exploring!"
        : "Nice Practice — Keep Growing!";
    document.getElementById("results-subtitle").textContent = perfect
      ? "Every single context clue mastered (+3 bonus stars!)."
      : "Every round helps new words stick in your brain.";

    document.getElementById("res-score").textContent = `${currentRound.correct} / ${total}`;
    document.getElementById("res-stars").textContent = `+${currentRound.starsEarned} ⭐`;
    document.getElementById("res-streak").textContent = `🔥 ${currentRound.maxStreak}`;

    const badgesWrap = document.getElementById("res-new-badges");
    const badgesList = document.getElementById("res-badges-list");
    if (newlyUnlocked.length > 0) {
      badgesWrap.classList.remove("hidden");
      badgesList.innerHTML = newlyUnlocked
        .map((b) => `<span class="badge-pill">${b.emoji} ${escapeHtml(b.name)}</span>`)
        .join("");
    } else {
      badgesWrap.classList.add("hidden");
    }

    const reviewWrap = document.getElementById("res-review-section");
    const reviewList = document.getElementById("res-review-list");
    const uniqueMissed = [];
    const seenMissed = new Set();
    currentRound.missed.forEach((w) => {
      if (!seenMissed.has(w.word)) {
        seenMissed.add(w.word);
        uniqueMissed.push(w);
      }
    });

    if (uniqueMissed.length > 0) {
      reviewWrap.classList.remove("hidden");
      reviewList.innerHTML = uniqueMissed
        .map(
          (w) => `
          <div class="review-item">
            <strong>${escapeHtml(w.word)}</strong> (${escapeHtml(w.pos)}) — ${escapeHtml(w.def)}
          </div>`
        )
        .join("");
    } else {
      reviewWrap.classList.add("hidden");
    }

    showScreen("screen-results");
    sfxFanfare();
    launchConfetti(perfect ? 100 : 55);
  }

  // ==================== NEW ARCADE GAME 1: WORD ZAP! (60s RACE) ====================
  function startLightningGame() {
    const pool = getSelectedWords();
    if (pool.length === 0) {
      showToast("Please pick a lesson first!");
      return;
    }
    stopArcadeTimers();

    lightningState = {
      pool,
      allWords: getAllBookWords(),
      queue: shuffle(pool),
      lastWord: null,
      usedClues: new Set(),
      timeLeft: 60,
      score: 0,
      combo: 0,
      maxCombo: 0,
      correct: 0,
      total: 0,
      starsEarned: 0,
      missed: [],
      currentQ: null,
      locked: false,
      timerId: null
    };

    document.getElementById("lightning-best-tag").textContent = `Best: ${state.lightningBest || 0}`;
    document.getElementById("lightning-flash").classList.add("hidden");
    showScreen("screen-lightning");
    nextLightningQuestion();
    updateLightningHud();

    lightningState.timerId = setInterval(() => {
      if (!lightningState) return;
      lightningState.timeLeft--;
      updateLightningHud();
      if (lightningState.timeLeft <= 0) {
        finishLightningGame();
      }
    }, 1000);
  }

  function updateLightningHud() {
    if (!lightningState) return;
    const mult = Math.min(4, 1 + Math.floor(lightningState.combo / 3));
    const pct = Math.max(0, Math.round((lightningState.timeLeft / 60) * 100));
    document.getElementById("lightning-timer-fill").style.width = `${pct}%`;
    document.getElementById("lightning-timer-label").textContent = `⏱️ ${lightningState.timeLeft}s`;
    const comboEl = document.getElementById("lightning-combo");
    comboEl.textContent = `⚡ x${mult}`;
    comboEl.classList.toggle("hot-streak", mult >= 2);
    document.getElementById("lightning-score").textContent = `🏆 ${lightningState.score}`;
  }

  function getLightningClueVariants(w) {
    const variants = [];
    if (w.def) {
      variants.push({
        key: "def1",
        answerWord: w.word,
        html: `<strong>Meaning (${escapeHtml(w.pos)}):</strong> ${escapeHtml(w.def)}`,
        speak: w.def
      });
    }
    getStoryVariants(w).forEach((sv) => {
      variants.push({
        key: `ctx_${sv.kind}`,
        answerWord: sv.answerWord || w.word,
        html: formatBlankSentence(sv.sentence),
        speak: sv.sentence
      });
    });
    if (w.def2) {
      variants.push({
        key: "def2",
        answerWord: w.word,
        html: `<strong>Meaning (${escapeHtml(w.pos)}):</strong> ${escapeHtml(w.def2)}`,
        speak: w.def2
      });
    }
    if (w.formWord && w.formDef) {
      variants.push({
        key: "formDef",
        answerWord: w.formWord,
        html: `<strong>Meaning (${escapeHtml(w.formPos || "form")}):</strong> ${escapeHtml(w.formDef)}`,
        speak: w.formDef
      });
    }
    return variants;
  }

  function nextLightningQuestion() {
    if (!lightningState) return;
    lightningState.locked = false;

    // Refill shuffled deck when empty, ensuring no immediate back-to-back repeat
    if (!lightningState.queue || lightningState.queue.length === 0) {
      const nextDeck = shuffle(lightningState.pool);
      if (nextDeck.length > 1 && nextDeck[0].word === lightningState.lastWord) {
        nextDeck.push(nextDeck.shift());
      }
      lightningState.queue = nextDeck;
    }

    const w = lightningState.queue.shift();
    lightningState.lastWord = w.word;

    const allVariants = getLightningClueVariants(w);
    const unseen = allVariants.filter((v) => !lightningState.usedClues.has(`${w.word}:${v.key}`));
    const pickFrom = unseen.length > 0 ? unseen : allVariants;
    if (unseen.length === 0) {
      allVariants.forEach((v) => lightningState.usedClues.delete(`${w.word}:${v.key}`));
    }
    const chosen = pickFrom[Math.floor(Math.random() * pickFrom.length)];
    lightningState.usedClues.add(`${w.word}:${chosen.key}`);

    const targetWord = chosen.answerWord || w.word;
    const targetObj = targetWord === w.word ? w : { ...w, word: targetWord };
    const choices = pickDistractors(targetObj, lightningState.pool, lightningState.allWords, 3);
    lightningState.currentQ = { wordObj: targetObj, choices, speakStr: chosen.speak };

    document.getElementById("lightning-prompt").innerHTML = chosen.html;
    const grid = document.getElementById("lightning-choices");
    grid.innerHTML = "";
    choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.innerHTML = `<span class="choice-letter">${String.fromCharCode(65 + idx)}</span><span>${escapeHtml(choice)}</span>`;
      btn.addEventListener("click", () => handleLightningChoice(choice, btn));
      grid.appendChild(btn);
    });
  }

  function handleLightningChoice(choice, btn) {
    if (!lightningState || lightningState.locked) return;
    lightningState.locked = true;
    lightningState.total++;

    const q = lightningState.currentQ;
    const isCorrect = choice === q.wordObj.word;
    const flash = document.getElementById("lightning-flash");

    if (isCorrect) {
      lightningState.correct++;
      lightningState.combo++;
      if (lightningState.combo > lightningState.maxCombo) lightningState.maxCombo = lightningState.combo;
      if (lightningState.combo > state.bestStreak) state.bestStreak = lightningState.combo;
      const mult = Math.min(4, 1 + Math.floor((lightningState.combo - 1) / 3));
      const pts = 10 * mult;
      lightningState.score += pts;
      btn.classList.add("correct");
      sfxCorrect(lightningState.combo);
      spawnStarPop(btn, `${pts}⚡`);
      flash.className = "lightning-flash good";
      flash.textContent = mult > 1 ? `⚡ ZAP! +${pts} pts (x${mult} Combo!)` : `⚡ ZAP! +${pts} pts!`;
    } else {
      lightningState.combo = 0;
      lightningState.missed.push(q.wordObj);
      btn.classList.add("wrong");
      sfxWrong();
      flash.className = "lightning-flash oops";
      flash.textContent = `Oops! That one was "${q.wordObj.word}"`;
    }

    updateLightningHud();
    setTimeout(() => {
      if (lightningState && lightningState.timeLeft > 0) {
        nextLightningQuestion();
      }
    }, isCorrect ? 260 : 650);
  }

  function finishLightningGame() {
    stopArcadeTimers();
    const s = lightningState;
    if (!s) return;
    lightningState = null;

    const earnedStars = Math.max(1, Math.min(20, Math.floor(s.score / 25) + (s.correct > 0 ? 2 : 0)));
    const newBest = s.score > (state.lightningBest || 0);
    if (newBest) state.lightningBest = s.score;
    state.stars += earnedStars;
    state.lifetimeStars = (state.lifetimeStars || 0) + earnedStars;
    state.roundsPlayed++;
    saveState();
    renderHeader();

    showArcadeResults({
      heading: newBest ? `⚡ New High Score: ${s.score} pts!` : `⚡ Word Zap Complete!`,
      subtitle: `You zapped ${s.correct} words in 60 seconds!`,
      scoreText: `${s.score} pts`,
      starsText: `+${earnedStars} ⭐`,
      streakText: `🔥 ${s.maxCombo}`,
      missed: s.missed
    });
  }

  // ==================== NEW ARCADE GAME 2: WORD MATCH-UP BOARD ====================
  function startMatchGame() {
    const pool = getSelectedWords();
    if (pool.length === 0) {
      showToast("Please pick a lesson first!");
      return;
    }
    stopArcadeTimers();

    const shuffled = shuffle(pool);
    const boardSize = Math.min(5, shuffled.length);
    const boards = [];
    for (let i = 0; i < shuffled.length; i += boardSize) {
      const slice = shuffled.slice(i, i + boardSize);
      if (slice.length >= 2) boards.push(slice);
    }
    if (boards.length === 0) boards.push(shuffled);

    matchState = {
      boards: boards.slice(0, 2), // Up to 2 crisp boards (10 words)
      boardIdx: 0,
      selectedWord: null,
      selectedClue: null,
      matchedSet: new Set(),
      seconds: 0,
      mistakes: 0,
      starsEarned: 0,
      missed: [],
      timerId: null
    };

    showScreen("screen-match");
    renderMatchBoard();

    matchState.timerId = setInterval(() => {
      if (!matchState) return;
      matchState.seconds++;
      document.getElementById("match-timer").textContent = `⏱️ ${matchState.seconds}s`;
    }, 1000);
  }

  function renderMatchBoard() {
    if (!matchState) return;
    const boardWords = matchState.boards[matchState.boardIdx];
    matchState.selectedWord = null;
    matchState.selectedClue = null;
    matchState.matchedSet = new Set();

    const totalBoards = matchState.boards.length;
    document.getElementById("match-progress-label").textContent = `Board ${matchState.boardIdx + 1} / ${totalBoards}`;
    document.getElementById("match-progress-fill").style.width = `${Math.round((matchState.boardIdx / totalBoards) * 100)}%`;
    document.getElementById("match-stars").textContent = `⭐ ${matchState.starsEarned}`;
    document.getElementById("match-status-tag").textContent = `${boardWords.length} pairs left on this board`;

    const wordsCol = document.getElementById("match-words-col");
    const cluesCol = document.getElementById("match-clues-col");
    wordsCol.innerHTML = "";
    cluesCol.innerHTML = "";

    const leftOrder = shuffle(boardWords);
    let rightOrder = shuffle(boardWords);
    if (leftOrder.length > 1) {
      let tries = 0;
      while (rightOrder.some((w, i) => w.word === leftOrder[i].word) && tries < 25) {
        rightOrder = shuffle(boardWords);
        tries++;
      }
      if (rightOrder.some((w, i) => w.word === leftOrder[i].word)) {
        rightOrder = leftOrder.slice(1).concat(leftOrder[0]);
      }
    }

    leftOrder.forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-tile word-tile";
      btn.textContent = w.word;
      btn.dataset.word = w.word;
      btn.addEventListener("click", () => selectMatchTile("word", w, btn));
      wordsCol.appendChild(btn);
    });

    rightOrder.forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-tile clue-tile";
      btn.textContent = w.def;
      btn.dataset.word = w.word;
      btn.addEventListener("click", () => selectMatchTile("clue", w, btn));
      cluesCol.appendChild(btn);
    });
  }

  function selectMatchTile(kind, wordObj, btn) {
    if (!matchState || btn.disabled) return;

    if (kind === "word") {
      document.querySelectorAll("#match-words-col .match-tile").forEach((b) => b.classList.remove("selected"));
      matchState.selectedWord = { wordObj, btn };
      btn.classList.add("selected");
    } else {
      document.querySelectorAll("#match-clues-col .match-tile").forEach((b) => b.classList.remove("selected"));
      matchState.selectedClue = { wordObj, btn };
      btn.classList.add("selected");
    }

    if (matchState.selectedWord && matchState.selectedClue) {
      const wSel = matchState.selectedWord;
      const cSel = matchState.selectedClue;
      matchState.selectedWord = null;
      matchState.selectedClue = null;

      if (wSel.wordObj.word === cSel.wordObj.word) {
        wSel.btn.classList.remove("selected");
        cSel.btn.classList.remove("selected");
        wSel.btn.classList.add("matched");
        cSel.btn.classList.add("matched");
        wSel.btn.disabled = true;
        cSel.btn.disabled = true;
        matchState.matchedSet.add(wSel.wordObj.word);
        matchState.starsEarned += 1;
        state.stars += 1;
        state.lifetimeStars = (state.lifetimeStars || 0) + 1;
        saveState();
        renderHeader();
        sfxCorrect(matchState.matchedSet.size);
        spawnStarPop(wSel.btn, 1);

        const boardWords = matchState.boards[matchState.boardIdx];
        const remaining = boardWords.length - matchState.matchedSet.size;
        document.getElementById("match-stars").textContent = `⭐ ${matchState.starsEarned}`;
        document.getElementById("match-status-tag").textContent =
          remaining > 0 ? `${remaining} pair${remaining === 1 ? "" : "s"} left!` : "Board cleared! 🎉";

        if (remaining === 0) {
          setTimeout(() => {
            if (!matchState) return;
            if (matchState.boardIdx + 1 < matchState.boards.length) {
              matchState.boardIdx++;
              launchConfetti(30);
              renderMatchBoard();
            } else {
              finishMatchGame();
            }
          }, 550);
        }
      } else {
        matchState.mistakes++;
        matchState.missed.push(wSel.wordObj);
        wSel.btn.classList.remove("selected");
        cSel.btn.classList.remove("selected");
        wSel.btn.classList.add("wrong-pair");
        cSel.btn.classList.add("wrong-pair");
        sfxWrong();
        setTimeout(() => {
          wSel.btn.classList.remove("wrong-pair");
          cSel.btn.classList.remove("wrong-pair");
        }, 420);
      }
    }
  }

  function finishMatchGame() {
    stopArcadeTimers();
    const s = matchState;
    if (!s) return;
    matchState = null;

    const totalPairs = s.boards.reduce((acc, b) => acc + b.length, 0);
    const perfectBonus = s.mistakes === 0 ? 3 : 0;
    if (perfectBonus > 0) {
      s.starsEarned += perfectBonus;
      state.stars += perfectBonus;
      state.lifetimeStars = (state.lifetimeStars || 0) + perfectBonus;
    }
    state.roundsPlayed++;
    saveState();
    renderHeader();

    showArcadeResults({
      heading: s.mistakes === 0 ? "🧩 Flawless Match-Up!" : "🧩 Board Cleared!",
      subtitle: `You matched all ${totalPairs} pairs in ${s.seconds} seconds${perfectBonus ? " (+3 perfect bonus ⭐!)" : ""}!`,
      scoreText: `${totalPairs} pairs`,
      starsText: `+${s.starsEarned} ⭐`,
      streakText: `⏱️ ${s.seconds}s`,
      missed: s.missed
    });
  }

  // ==================== NEW ARCADE GAME 3: MYSTERY WORD ====================
  function startMysteryGame() {
    const pool = getSelectedWords();
    if (pool.length === 0) {
      showToast("Please pick a lesson first!");
      return;
    }
    stopArcadeTimers();

    const count = Math.min(5, pool.length);
    mysteryState = {
      words: shuffle(pool).slice(0, count),
      idx: 0,
      guessed: new Set(),
      hearts: 6,
      solved: 0,
      starsEarned: 0,
      roundDone: false,
      missed: []
    };

    showScreen("screen-mystery");
    renderMysteryWord();
  }

  function renderMysteryWord() {
    if (!mysteryState) return;
    const w = mysteryState.words[mysteryState.idx];
    mysteryState.guessed = new Set();
    mysteryState.hearts = 6;
    mysteryState.roundDone = false;

    const total = mysteryState.words.length;
    document.getElementById("mystery-progress-label").textContent = `${mysteryState.idx + 1} / ${total}`;
    document.getElementById("mystery-progress-fill").style.width = `${Math.round((mysteryState.idx / total) * 100)}%`;
    document.getElementById("mystery-pos-tag").textContent = w.pos;
    document.getElementById("mystery-stars").textContent = `⭐ ${mysteryState.starsEarned}`;
    document.getElementById("mystery-hearts").textContent = "❤️".repeat(mysteryState.hearts);

    const variants = getStoryVariants(w);
    const picked = variants[Math.floor(Math.random() * variants.length)];
    mysteryState.currentSentence = picked.sentence;
    document.getElementById("mystery-prompt").innerHTML = formatBlankSentence(picked.sentence);
    document.getElementById("mystery-hint-text").textContent = `Definition: ${w.def}`;
    document.getElementById("mystery-hint-text").classList.add("hidden");
    document.getElementById("mystery-feedback").className = "feedback-box hidden";

    renderMysterySlots(false);
    renderMysteryKeyboard();
  }

  function renderMysterySlots(revealAll) {
    if (!mysteryState) return;
    const word = mysteryState.words[mysteryState.idx].word;
    const slotsEl = document.getElementById("mystery-slots");
    slotsEl.innerHTML = "";
    for (const ch of word) {
      const slot = document.createElement("div");
      if (!/[a-z]/i.test(ch)) {
        slot.className = "letter-slot space-slot";
        slot.textContent = ch;
      } else {
        const lower = ch.toLowerCase();
        const isGuessed = mysteryState.guessed.has(lower);
        slot.className = `letter-slot${isGuessed ? " revealed" : revealAll ? " missed-reveal" : ""}`;
        slot.textContent = isGuessed || revealAll ? ch.toUpperCase() : "";
      }
      slotsEl.appendChild(slot);
    }
  }

  function renderMysteryKeyboard() {
    const kb = document.getElementById("mystery-keyboard");
    kb.innerHTML = "";
    const letters = "QWERTYUIOPASDFGHJKLZXCVBNM";
    for (const ch of letters) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "key-btn";
      btn.textContent = ch;
      btn.dataset.letter = ch.toLowerCase();
      btn.addEventListener("click", () => guessMysteryLetter(ch.toLowerCase(), btn));
      kb.appendChild(btn);
    }
  }

  function guessMysteryLetter(letter, btnEl = null) {
    if (!mysteryState || mysteryState.roundDone) return;
    if (mysteryState.guessed.has(letter)) return;

    const btn = btnEl || document.querySelector(`#mystery-keyboard .key-btn[data-letter="${letter}"]`);
    const w = mysteryState.words[mysteryState.idx];
    const targetLower = w.word.toLowerCase();
    mysteryState.guessed.add(letter);

    if (targetLower.includes(letter)) {
      if (btn) { btn.classList.add("hit"); btn.disabled = true; }
      sfxCorrect(1);
      renderMysterySlots(false);

      // Check win
      const allLettersRevealed = [...targetLower].every((ch) => !/[a-z]/.test(ch) || mysteryState.guessed.has(ch));
      if (allLettersRevealed) {
        finishSingleMystery(true, btn);
      }
    } else {
      if (btn) { btn.classList.add("miss"); btn.disabled = true; }
      mysteryState.hearts = Math.max(0, mysteryState.hearts - 1);
      document.getElementById("mystery-hearts").textContent =
        "❤️".repeat(mysteryState.hearts) + "🤍".repeat(6 - mysteryState.hearts);
      sfxWrong();
      if (mysteryState.hearts <= 0) {
        finishSingleMystery(false, btn);
      }
    }
  }

  function finishSingleMystery(won, anchorBtn) {
    mysteryState.roundDone = true;
    const w = mysteryState.words[mysteryState.idx];
    document.querySelectorAll("#mystery-keyboard .key-btn").forEach((b) => { b.disabled = true; });
    renderMysterySlots(true);
    document.getElementById("mystery-prompt").innerHTML = formatBlankSentence(mysteryState.currentSentence, w.word);

    const fb = document.getElementById("mystery-feedback");
    const icon = document.getElementById("mystery-fb-icon");
    const title = document.getElementById("mystery-fb-title");
    const body = document.getElementById("mystery-fb-body");
    const nextBtn = document.getElementById("btn-mystery-next");

    if (won) {
      mysteryState.solved++;
      const bonus = mysteryState.hearts >= 5 ? 3 : 2;
      mysteryState.starsEarned += bonus;
      state.stars += bonus;
      state.lifetimeStars = (state.lifetimeStars || 0) + bonus;
      saveState();
      renderHeader();
      sfxCorrect(4);
      spawnStarPop(anchorBtn || document.getElementById("mystery-slots"), bonus);
      fb.className = "feedback-box is-correct";
      icon.textContent = "🎉";
      title.textContent = `You solved "${w.word}"! (+${bonus} ⭐)`;
    } else {
      mysteryState.missed.push(w);
      fb.className = "feedback-box is-wrong";
      icon.textContent = "💡";
      title.textContent = `The mystery word was "${w.word}"!`;
    }

    body.innerHTML = `<strong>${escapeHtml(w.word)}</strong> (${escapeHtml(w.pos)}): ${escapeHtml(w.def)}`;
    document.getElementById("mystery-stars").textContent = `⭐ ${mysteryState.starsEarned}`;
    nextBtn.textContent = mysteryState.idx + 1 >= mysteryState.words.length
      ? "See My Results 🏆"
      : "Next Mystery Word →";
  }

  function advanceMysteryWord() {
    if (!mysteryState) return;
    if (mysteryState.idx + 1 >= mysteryState.words.length) {
      const s = mysteryState;
      mysteryState = null;
      state.roundsPlayed++;
      saveState();
      renderHeader();
      showArcadeResults({
        heading: s.solved === s.words.length ? "🔤 Master Word Detective!" : "🔤 Mystery Round Complete!",
        subtitle: `You solved ${s.solved} out of ${s.words.length} mystery words!`,
        scoreText: `${s.solved} / ${s.words.length}`,
        starsText: `+${s.starsEarned} ⭐`,
        streakText: `🔎 ${s.solved}`,
        missed: s.missed
      });
    } else {
      mysteryState.idx++;
      renderMysteryWord();
    }
  }

  function showArcadeResults({ heading, subtitle, scoreText, starsText, streakText, missed }) {
    document.getElementById("results-heading").textContent = heading;
    document.getElementById("results-subtitle").textContent = subtitle;
    document.getElementById("res-score").textContent = scoreText;
    document.getElementById("res-stars").textContent = starsText;
    document.getElementById("res-streak").textContent = streakText;
    document.getElementById("res-new-badges").classList.add("hidden");

    const reviewWrap = document.getElementById("res-review-section");
    const reviewList = document.getElementById("res-review-list");
    const seen = new Set();
    const uniqueMissed = (missed || []).filter((w) => {
      if (seen.has(w.word)) return false;
      seen.add(w.word);
      return true;
    });
    if (uniqueMissed.length > 0) {
      reviewWrap.classList.remove("hidden");
      reviewList.innerHTML = uniqueMissed
        .map((w) => `<div class="review-item"><strong>${escapeHtml(w.word)}</strong> (${escapeHtml(w.pos)}) — ${escapeHtml(w.def)}</div>`)
        .join("");
    } else {
      reviewWrap.classList.add("hidden");
    }

    showScreen("screen-results");
    sfxFanfare();
    launchConfetti(70);
  }

  // -------------------- Study Word Cards --------------------
  function renderStudyCards(filter = "") {
    const words = getSelectedWords();
    const q = filter.trim().toLowerCase();
    const filtered = q
      ? words.filter((w) => w.word.toLowerCase().includes(q) || w.def.toLowerCase().includes(q))
      : words;

    document.getElementById("study-count").textContent = `${filtered.length} word${filtered.length === 1 ? "" : "s"}`;
    const grid = document.getElementById("study-grid");
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="muted">No words to show. Select a lesson on the Home screen or clear your search!</p>`;
      return;
    }

    filtered.forEach((w) => {
      const card = document.createElement("div");
      card.className = "word-card";
      card.innerHTML = `
        <div class="word-card-head">
          <span class="word-card-title">${escapeHtml(w.word)}</span>
          <button class="icon-btn" title="Hear pronunciation" aria-label="Hear ${escapeHtml(w.word)}">🔊</button>
        </div>
        <div>
          <span class="pos-tag">${escapeHtml(w.pos)}</span>
          <span class="pos-tag">${escapeHtml(w.lessonTitle)}</span>
        </div>
        <p class="word-card-def"><strong>1.</strong> ${escapeHtml(w.def)}</p>
        ${w.def2 ? `<p class="word-card-def"><strong>${w.word2 ? `Also — ${escapeHtml(w.word2)}:` : "2."}</strong> ${escapeHtml(w.def2)}</p>` : ""}
        ${w.formWord && w.formDef ? `<p class="word-card-def"><strong>🔄 ${escapeHtml(w.formWord)}</strong> <em>(${escapeHtml(w.formPos || "form")})</em>: ${escapeHtml(w.formDef)}</p>` : ""}
        <p class="word-card-ex">"${escapeHtml(w.right)}"</p>
      `;
      card.querySelector(".icon-btn").addEventListener("click", () => {
        speakText(`${w.word}. ${w.def}`);
      });
      grid.appendChild(card);
    });
  }

  // -------------------- Supabase Cloud Sync (Zero-PII RPCs) --------------------
  async function supabaseRpc(fnName, params = {}) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        },
        body: JSON.stringify(params)
      });
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        return { ok: false, status: res.status, error: errText };
      }
      const data = await res.json().catch(() => null);
      return { ok: true, data };
    } catch (err) {
      return { ok: false, status: 0, error: String(err) };
    }
  }

  function generateClassCode() {
    const word = CLASS_WORDS[Math.floor(Math.random() * CLASS_WORDS.length)];
    const num = Math.floor(100 + Math.random() * 900);
    return `${word}-${num}`;
  }

  function generateShortSlug(grade, lessonId) {
    const chars = "abcdefghjkmnpqrstuvwxyz23456789";
    let rand = "";
    for (let i = 0; i < 4; i++) rand += chars[Math.floor(Math.random() * chars.length)];
    const lPart = lessonId === "custom" ? "c" : `l${lessonId}`;
    return `g${grade}-${lPart}-${rand}`;
  }

  function getSavedLinkUrl(linkObj) {
    const baseUrl = `${window.location.origin}${window.location.pathname}`;
    if (linkObj.cloudSynced) {
      return `${baseUrl}?a=${encodeURIComponent(linkObj.slug)}`;
    }
    const payload = {
      v: 1,
      g: linkObj.grade,
      l: linkObj.lessonId,
      t: linkObj.title,
      w: (linkObj.words || []).map((w) => {
        const item = { w: w.word, p: w.pos, d: w.def, b: w.blank, r: w.right, s: w.silly || "" };
        if (w.sillyWhy) item.y = w.sillyWhy;
        if (w.word2) item.w2 = w.word2;
        if (w.def2) item.d2 = w.def2;
        if (w.blank2) item.b2 = w.blank2;
        if (w.formWord) item.fw = w.formWord;
        if (w.formPos) item.fp = w.formPos;
        if (w.formDef) item.fd = w.formDef;
        if (w.formBlank) item.fb = w.formBlank;
        return item;
      })
    };
    if (state.teacherPinHash) payload.ph = state.teacherPinHash;
    return `${baseUrl}#assign=${encodeAssignmentPayload(payload)}`;
  }

  async function syncSavedLinksFromCloud() {
    const statusEl = document.getElementById("teacher-sync-status");
    if (!state.classCode || !state.teacherPinHash) return;
    if (statusEl) statusEl.textContent = "Syncing with Supabase...";

    const res = await supabaseRpc("ww_list_assignments", {
      p_class_code: state.classCode,
      p_pin_hash: state.teacherPinHash
    });

    if (res.ok && Array.isArray(res.data)) {
      cloudReady = true;
      state.savedLinks = res.data.map((row) => ({
        slug: row.slug,
        title: row.title,
        grade: Number(row.grade),
        lessonId: row.lesson_id === "custom" ? "custom" : Number(row.lesson_id),
        words: Array.isArray(row.words) ? row.words : [],
        cloudSynced: true,
        updatedAt: row.updated_at
      }));
      saveState();
      if (statusEl) statusEl.textContent = "☁️ Cloud Synced (Supabase)";
    } else {
      cloudReady = false;
      if (statusEl) statusEl.textContent = "💾 Local Mode (run supabase-schema.sql for cloud links)";
    }
    renderSavedLinks();
    updateTeacherShareBox();
  }

  async function copyRichHtmlToClipboard(html, plain, successMsg) {
    // 1. Try modern ClipboardItem with text/html (pastes as a clickable hyperlink in Gmail/Mail/Outlook)
    try {
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([html], { type: "text/html" }),
            "text/plain": new Blob([plain], { type: "text/plain" })
          })
        ]);
        showToast(successMsg);
        return true;
      }
    } catch {
      // Fall through to rich DOM selection copy
    }

    // 2. Reliable rich-HTML fallback using a temporary rendered container (works on localhost & Safari!)
    try {
      const temp = document.createElement("div");
      temp.style.position = "fixed";
      temp.style.left = "-9999px";
      temp.style.top = "0";
      temp.style.opacity = "0";
      temp.innerHTML = html;
      document.body.appendChild(temp);

      const range = document.createRange();
      range.selectNodeContents(temp);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      const ok = document.execCommand("copy");
      sel.removeAllRanges();
      temp.remove();

      if (ok) {
        showToast(successMsg);
        return true;
      }
    } catch {
      // Fall through to plain text only as last resort
    }

    try {
      await navigator.clipboard.writeText(plain);
      showToast("Copied email text! 📋");
      return true;
    } catch {
      showToast("Select and copy the email preview box below.");
      return false;
    }
  }

  async function copyRichEmailForAssignment(url, title, words, grade, lessonId) {
    const linkLabel = lessonId === "custom"
      ? `Custom Vocabulary List — Wordly Wise Grade ${grade}`
      : `Lesson ${lessonId} — Wordly Wise Grade ${grade}`;
    const wordListText = words.map((w) => w.word).join(", ");
    const html = [
      `<p>Hi families!</p>`,
      `<p>Here is this week's vocabulary practice for <strong>${escapeHtml(title)}</strong>:<br/>`,
      `<a href="${escapeHtml(url)}">${escapeHtml(linkLabel)}</a></p>`,
      `<p><strong>Words to practice (${words.length}):</strong><br/>${escapeHtml(wordListText)}</p>`,
      `<p>Students can play Story Fill-In, Right or Silly?, Double Meaning, study flashcards, or print a practice worksheet—no account or login needed!</p>`,
      `<p>Happy exploring!</p>`
    ].join("\n");
    const plain = [
      "Hi families!",
      "",
      `Here is this week's vocabulary practice for ${title}:`,
      `${linkLabel}: ${url}`,
      "",
      `Words to practice (${words.length}):`,
      wordListText,
      "",
      "Students can play Story Fill-In, Right or Silly?, Double Meaning, study flashcards, or print a practice worksheet—no account or login needed!",
      "",
      "Happy exploring!"
    ].join("\n");

    await copyRichHtmlToClipboard(html, plain, `Copied email with clickable "${linkLabel}" hyperlink! 📋`);
  }

  function renderSavedLinks() {
    const list = document.getElementById("saved-links-list");
    const countEl = document.getElementById("saved-links-count");
    if (!list) return;
    const links = Array.isArray(state.savedLinks) ? state.savedLinks : [];
    if (countEl) countEl.textContent = links.length;

    if (links.length === 0) {
      list.innerHTML = `<p class="muted">No saved links yet! Pick a lesson below, double-check the words, and click <strong>💾 Save Link to My Library</strong> to create your first saved link.</p>`;
      return;
    }

    list.innerHTML = "";
    links.forEach((link) => {
      const url = getSavedLinkUrl(link);
      const isEditing = editingSavedSlug === link.slug;
      const card = document.createElement("div");
      card.className = `saved-link-card${isEditing ? " editing-now" : ""}`;
      card.innerHTML = `
        <div class="saved-link-info">
          <strong>${escapeHtml(link.title)}</strong>
          <div class="saved-link-meta">
            <span class="slug-chip">${link.cloudSynced ? `?a=${escapeHtml(link.slug)}` : `local:${escapeHtml(link.slug)}`}</span>
            <span>Grade ${link.grade} • ${link.words.length} words</span>
            ${isEditing ? `<span class="mini-badge">Editing Now</span>` : ""}
          </div>
        </div>
        <div class="quick-actions">
          <button class="chip-action btn-sl-copy" type="button">📋 Copy Link</button>
          <button class="chip-action btn-sl-email" type="button">✉️ Copy Email</button>
          <button class="chip-action btn-sl-edit" type="button">✏️ Edit</button>
          <button class="delete-btn btn-sl-del" type="button" title="Delete saved link">🗑️</button>
        </div>
      `;

      card.querySelector(".btn-sl-copy").addEventListener("click", async () => {
        const linkLabel = link.lessonId === "custom"
          ? `Custom Vocabulary List — Wordly Wise Grade ${link.grade}`
          : `Lesson ${link.lessonId} — Wordly Wise Grade ${link.grade}`;
        const html = `<a href="${escapeHtml(url)}">${escapeHtml(linkLabel)}</a>`;
        await copyRichHtmlToClipboard(html, url, `Copied clickable "${linkLabel}" link! 📋`);
      });

      card.querySelector(".btn-sl-email").addEventListener("click", () => {
        copyRichEmailForAssignment(url, link.title, link.words, link.grade, link.lessonId);
      });

      card.querySelector(".btn-sl-edit").addEventListener("click", async () => {
        editingSavedSlug = link.slug;
        teacherGrade = Number(link.grade);
        await loadGradeScript(teacherGrade);
        teacherLessonId = link.lessonId === "custom" ? "custom" : Number(link.lessonId);
        // Load the saved link's exact words into the teacher editor override
        if (teacherLessonId !== "custom") {
          state.lessonOverrides = state.lessonOverrides || {};
          state.lessonOverrides[getLessonOverrideKey(teacherGrade, teacherLessonId)] = link.words.map((w) => ({ ...w }));
        }
        renderTeacherSelectors();
        document.getElementById("teacher-assign-title").value = link.title;
        renderTeacherWordsList();
        renderSavedLinks();
        showToast(`Loaded "${link.title}" into editor!`);
      });

      card.querySelector(".btn-sl-del").addEventListener("click", async () => {
        if (link.cloudSynced && state.classCode && state.teacherPinHash) {
          await supabaseRpc("ww_delete_assignment", {
            p_class_code: state.classCode,
            p_pin_hash: state.teacherPinHash,
            p_slug: link.slug
          });
        }
        state.savedLinks = state.savedLinks.filter((l) => l.slug !== link.slug);
        if (editingSavedSlug === link.slug) editingSavedSlug = null;
        saveState();
        renderSavedLinks();
        updateTeacherShareBox();
        showToast(`Deleted "${link.title}"`);
      });

      list.appendChild(card);
    });
  }

  // -------------------- Teacher PIN & Dashboard --------------------
  function hashTeacherPin(pin) {
    const str = `wordly-explorer-tpin-v1:${String(pin).trim()}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
    }
    return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
  }

  function getRequiredPinHash() {
    // If opened via a Teacher Assignment Link with a PIN lock, ALWAYS enforce the link's PIN!
    if (activeAssignment && activeAssignment.pinHash) {
      return activeAssignment.pinHash;
    }
    return state.teacherPinHash || null;
  }

  function setPinGateTab(mode) {
    const isLinkLocked = Boolean(activeAssignment) || (window.location.hash || "").startsWith("#assign=") || new URLSearchParams(window.location.search).has("a");
    if (isLinkLocked && mode === "create") mode = "unlock";
    pinGateMode = mode;

    const tabs = document.getElementById("pin-mode-tabs");
    const tabOpen = document.getElementById("tab-teacher-open");
    const tabNew = document.getElementById("tab-teacher-new");
    const codeWrap = document.getElementById("class-code-wrap");
    const codeInput = document.getElementById("teacher-class-code-input");
    const titleEl = document.getElementById("pin-gate-title");
    const subEl = document.getElementById("pin-gate-subtitle");
    const labelEl = document.getElementById("pin-input-label");
    const confirmWrap = document.getElementById("pin-confirm-wrap");
    const submitBtn = document.getElementById("btn-pin-submit");
    const forgotWrap = document.getElementById("pin-forgot-wrap");
    const resetBox = document.getElementById("pin-reset-box");
    const resetInput = document.getElementById("pin-reset-confirm-input");
    const errEl = document.getElementById("pin-error-msg");
    const pinInput = document.getElementById("teacher-pin-input");
    const confirmInput = document.getElementById("teacher-pin-confirm");

    pinInput.value = "";
    confirmInput.value = "";
    if (resetInput) resetInput.value = "";
    if (resetBox) resetBox.classList.add("hidden");
    errEl.classList.add("hidden");

    if (tabs) tabs.classList.toggle("hidden", isLinkLocked || mode === "change");
    if (tabOpen) tabOpen.classList.toggle("active", mode === "unlock");
    if (tabNew) tabNew.classList.toggle("active", mode === "create");

    if (mode === "create") {
      titleEl.textContent = "Create Your Teacher Class";
      subEl.textContent = "Get a zero-PII Class Code & 4-digit PIN so you can save multiple lesson links and access them from any computer.";
      codeWrap.classList.remove("hidden");
      codeInput.required = true;
      codeInput.value = generateClassCode();
      labelEl.textContent = "Choose a 4-Digit PIN";
      confirmWrap.classList.remove("hidden");
      confirmInput.required = true;
      submitBtn.textContent = "Create Class & Open Dashboard";
      forgotWrap.classList.add("hidden");
    } else if (mode === "change") {
      titleEl.textContent = "Change Teacher PIN";
      subEl.textContent = `Enter a new 4-digit PIN for Class ${state.classCode || ""}.`;
      codeWrap.classList.add("hidden");
      codeInput.required = false;
      labelEl.textContent = "New 4-Digit PIN";
      confirmWrap.classList.remove("hidden");
      confirmInput.required = true;
      submitBtn.textContent = "Update Teacher PIN";
      forgotWrap.classList.add("hidden");
    } else {
      titleEl.textContent = isLinkLocked ? "Teacher PIN Required" : "Open Teacher Dashboard";
      subEl.textContent = isLinkLocked
        ? "This homework assignment is locked by your teacher. Enter the Class Code & 4-digit Teacher PIN to edit."
        : "Enter your Class Code & 4-digit Teacher PIN to manage your saved assignment links.";
      codeWrap.classList.remove("hidden");
      codeInput.required = true;
      codeInput.value = isLinkLocked ? "" : (state.classCode || "");
      labelEl.textContent = "4-Digit Teacher PIN";
      confirmWrap.classList.add("hidden");
      confirmInput.required = false;
      submitBtn.textContent = "Unlock Teacher Dashboard";
      forgotWrap.classList.toggle("hidden", isLinkLocked || !state.teacherPinHash);
    }
  }

  function openTeacherPinGate(forceMode = null) {
    const isOnStudentLink = Boolean(activeAssignment) || (window.location.hash || "").startsWith("#assign=") || new URLSearchParams(window.location.search).has("a");
    let targetMode;
    if (forceMode) {
      targetMode = forceMode;
    } else if (isOnStudentLink || state.teacherPinHash) {
      targetMode = "unlock";
    } else {
      targetMode = "create";
    }
    setPinGateTab(targetMode);
    showScreen("screen-teacher-gate");
    setTimeout(() => {
      const codeInput = document.getElementById("teacher-class-code-input");
      const pinInput = document.getElementById("teacher-pin-input");
      if (targetMode === "unlock" && codeInput && codeInput.value) pinInput.focus();
      else if (codeInput && !codeInput.closest(".hidden")) codeInput.focus();
      else pinInput.focus();
    }, 80);
  }

  function requestTeacherAccess(gradeOverride = null, lessonOverride = null) {
    const isLinkLocked = Boolean(activeAssignment && activeAssignment.pinHash);
    if (teacherUnlocked && !isLinkLocked) {
      openTeacherDashboard(gradeOverride, lessonOverride);
      return;
    }
    if (teacherUnlocked && isLinkLocked && state.teacherPinHash === activeAssignment.pinHash) {
      openTeacherDashboard(gradeOverride, lessonOverride);
      return;
    }
    openTeacherPinGate();
  }

  function encodeAssignmentPayload(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeAssignmentPayload(str) {
    try {
      const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
      const binary = atob(b64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const json = new TextDecoder().decode(bytes);
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function getLessonsForGradeRaw(grade) {
    window.WW_GRADES = window.WW_GRADES || {};
    return window.WW_GRADES[grade] || [];
  }

  function getTeacherLessonWords() {
    const key = getLessonOverrideKey(teacherGrade, teacherLessonId);
    if (state.lessonOverrides && Array.isArray(state.lessonOverrides[key])) {
      return { words: state.lessonOverrides[key], isEdited: true };
    }
    if (teacherLessonId === "custom") {
      return { words: state.customWords, isEdited: true };
    }
    const raw = getLessonsForGradeRaw(teacherGrade).find((l) => l.id === teacherLessonId);
    return { words: raw ? raw.words : [], isEdited: false };
  }

  function ensureTeacherOverrideCopy() {
    if (teacherLessonId === "custom") return state.customWords;
    state.lessonOverrides = state.lessonOverrides || {};
    const key = getLessonOverrideKey(teacherGrade, teacherLessonId);
    if (!Array.isArray(state.lessonOverrides[key])) {
      const orig = getLessonsForGradeRaw(teacherGrade).find((l) => l.id === teacherLessonId);
      state.lessonOverrides[key] = orig ? orig.words.map((w) => ({ ...w })) : [];
    }
    return state.lessonOverrides[key];
  }

  function getDefaultAssignmentTitle() {
    if (teacherLessonId === "custom") return `Grade ${teacherGrade} • Custom Vocabulary List`;
    const lesson = getLessonsForGradeRaw(teacherGrade).find((l) => l.id === teacherLessonId);
    return lesson ? `Grade ${teacherGrade} • ${lesson.title}` : `Grade ${teacherGrade} • Lesson ${teacherLessonId}`;
  }

  function buildTeacherShareUrl() {
    const { words, isEdited } = getTeacherLessonWords();
    const titleInput = document.getElementById("teacher-assign-title");
    const title = (titleInput && titleInput.value.trim()) || getDefaultAssignmentTitle();
    const baseUrl = `${window.location.origin}${window.location.pathname}`;

    // If this assignment is saved in the library with cloud sync, use its short ?a= link!
    if (editingSavedSlug) {
      const saved = (state.savedLinks || []).find((l) => l.slug === editingSavedSlug);
      if (saved && saved.cloudSynced) {
        return { url: `${baseUrl}?a=${encodeURIComponent(saved.slug)}`, title, words, isEdited };
      }
    }

    const payload = { v: 1, g: teacherGrade, l: teacherLessonId, t: title };
    if (state.teacherPinHash) {
      payload.ph = state.teacherPinHash;
    }
    if (isEdited || teacherLessonId === "custom") {
      payload.w = words.map((w) => {
        const item = { w: w.word, p: w.pos, d: w.def, b: w.blank, r: w.right, s: w.silly || "" };
        if (w.sillyWhy) item.y = w.sillyWhy;
        if (w.word2) item.w2 = w.word2;
        if (w.def2) item.d2 = w.def2;
        if (w.blank2) item.b2 = w.blank2;
        if (w.formWord) item.fw = w.formWord;
        if (w.formPos) item.fp = w.formPos;
        if (w.formDef) item.fd = w.formDef;
        if (w.formBlank) item.fb = w.formBlank;
        return item;
      });
    }

    const url = `${baseUrl}#assign=${encodeAssignmentPayload(payload)}`;
    return { url, title, words, isEdited };
  }

  function getFriendlyLinkLabel() {
    if (teacherLessonId === "custom") {
      return `Custom Vocabulary List — Wordly Wise Grade ${teacherGrade}`;
    }
    return `Lesson ${teacherLessonId} — Wordly Wise Grade ${teacherGrade}`;
  }

  function buildParentEmailContent(url, title, words) {
    const linkLabel = getFriendlyLinkLabel();
    const wordListText = words.map((w) => w.word).join(", ");
    const html = [
      `<p>Hi families!</p>`,
      `<p>Here is this week's vocabulary practice for <strong>${escapeHtml(title)}</strong>:<br/>`,
      `<a href="${escapeHtml(url)}">${escapeHtml(linkLabel)}</a></p>`,
      `<p><strong>Words to practice (${words.length}):</strong><br/>${escapeHtml(wordListText)}</p>`,
      `<p>Students can play Story Fill-In, Right or Silly?, Double Meaning, study flashcards, or print a practice worksheet—no account or login needed!</p>`,
      `<p>Happy exploring!</p>`
    ].join("\n");

    const plain = [
      "Hi families!",
      "",
      `Here is this week's vocabulary practice for ${title}:`,
      `${linkLabel}: ${url}`,
      "",
      `Words to practice (${words.length}):`,
      wordListText,
      "",
      "Students can play Story Fill-In, Right or Silly?, Double Meaning, study flashcards, or print a practice worksheet—no account or login needed!",
      "",
      "Happy exploring!"
    ].join("\n");

    return { html, plain, linkLabel };
  }

  function updateTeacherShareBox() {
    const { url, title, words, isEdited } = buildTeacherShareUrl();
    const urlInput = document.getElementById("teacher-share-url");
    const statusBadge = document.getElementById("teacher-edit-status");
    const emailPreview = document.getElementById("teacher-email-preview");
    const saveBtn = document.getElementById("btn-save-assignment-link");

    if (urlInput) urlInput.value = url;
    if (saveBtn) {
      saveBtn.textContent = editingSavedSlug ? "💾 Update Saved Link" : "💾 Save Link to My Library";
    }
    if (statusBadge) {
      statusBadge.textContent = editingSavedSlug
        ? `🔗 Saved Link (${words.length} words)`
        : isEdited
          ? `✏️ Custom Edited (${words.length} words)`
          : `✓ Standard Book ${teacherGrade} (${words.length} words)`;
    }

    const { html } = buildParentEmailContent(url, title, words);
    if (emailPreview) emailPreview.innerHTML = html;
  }

  async function openTeacherDashboard(gradeOverride = null, lessonOverride = null) {
    if (gradeOverride !== null) teacherGrade = Number(gradeOverride);
    else teacherGrade = state.grade || 3;

    try {
      await loadGradeScript(teacherGrade);
    } catch {
      teacherGrade = 3;
    }

    const lessons = getLessonsForGradeRaw(teacherGrade);
    if (lessonOverride !== null) {
      teacherLessonId = lessonOverride;
    } else if (teacherLessonId !== "custom" && !lessons.some((l) => l.id === teacherLessonId)) {
      teacherLessonId = lessons.length ? lessons[0].id : 1;
    }

    const codeDisp = document.getElementById("teacher-class-code-display");
    if (codeDisp) codeDisp.textContent = state.classCode || "LOCAL";

    renderTeacherSelectors();
    const titleInput = document.getElementById("teacher-assign-title");
    if (titleInput && !editingSavedSlug) titleInput.value = getDefaultAssignmentTitle();
    renderTeacherWordsList();
    renderSavedLinks();
    updateTeacherShareBox();
    showScreen("screen-teacher");
    syncSavedLinksFromCloud();
  }

  function renderTeacherSelectors() {
    const gradeSel = document.getElementById("teacher-grade-select");
    const lessonSel = document.getElementById("teacher-lesson-select");
    if (gradeSel) gradeSel.value = String(teacherGrade);
    if (!lessonSel) return;

    const lessons = getLessonsForGradeRaw(teacherGrade);
    lessonSel.innerHTML = lessons
      .map((l) => `<option value="${l.id}" ${l.id === teacherLessonId ? "selected" : ""}>${escapeHtml(l.title)}</option>`)
      .join("") +
      `<option value="custom" ${teacherLessonId === "custom" ? "selected" : ""}>✏️ Custom Word List (${state.customWords.length} words)</option>`;
  }

  function renderTeacherWordsList() {
    const { words } = getTeacherLessonWords();
    document.getElementById("teacher-word-count").textContent = words.length;
    const list = document.getElementById("teacher-words-list");
    list.innerHTML = "";

    if (words.length === 0) {
      list.innerHTML = `<p class="muted">No words in this list yet. Click <strong>+ Add a Word</strong> above or upload a CSV/TXT list!</p>`;
      updateTeacherShareBox();
      return;
    }

    words.forEach((w, idx) => {
      const card = document.createElement("div");
      card.className = "editor-word-card";
      card.innerHTML = `
        <div class="editor-word-head">
          <div>
            <strong>${idx + 1}. ${escapeHtml(w.word)}</strong> <span class="pos-tag">${escapeHtml(w.pos)}</span>
            ${w.def2 ? `<span class="pos-tag">🔀 2 meanings</span>` : ""}
            ${w.formWord ? `<span class="pos-tag">🔄 Form: ${escapeHtml(w.formWord)}</span>` : ""}
            <p class="muted"><strong>1.</strong> ${escapeHtml(w.def)}</p>
            ${w.def2 ? `<p class="muted"><strong>2.</strong> ${escapeHtml(w.def2)}</p>` : ""}
            ${w.formWord && w.formDef ? `<p class="muted"><strong>🔄 ${escapeHtml(w.formWord)}</strong> (${escapeHtml(w.formPos || "form")}): ${escapeHtml(w.formDef)}</p>` : ""}
          </div>
          <div class="quick-actions">
            <button class="chip-action btn-toggle-edit" type="button">✏️ Edit</button>
            <button class="delete-btn btn-remove-word" type="button">Remove</button>
          </div>
        </div>
        <form class="editor-inline-form hidden">
          <div class="form-row">
            <label>Word <input name="word" class="text-input" value="${escapeHtml(w.word)}" required /></label>
            <label>Part of Speech <input name="pos" class="text-input" value="${escapeHtml(w.pos)}" required /></label>
          </div>
          <label>Definition #1 <input name="def" class="text-input" value="${escapeHtml(w.def)}" required /></label>
          <label>Fill-in-the-Blank Sentence #1 (use ___ for the blank) <input name="blank" class="text-input" value="${escapeHtml(w.blank)}" required /></label>
          <label>Definition #2 <small class="muted">(Optional — 2nd meaning of "${escapeHtml(w.word)}" for 🔀 Double Meaning mode)</small> <input name="def2" class="text-input" value="${escapeHtml(w.def2 || "")}" placeholder="Leave blank if word only has 1 meaning" /></label>
          <label>Fill-in-the-Blank Sentence #2 <small class="muted">(Optional — include "${escapeHtml(w.word)}" or ___)</small> <input name="blank2" class="text-input" value="${escapeHtml(w.blank2 || "")}" placeholder="Example sentence using Definition #2" /></label>
          <div class="form-row">
            <label>Related Word Form / Tense <small class="muted">(Optional, e.g. reliable)</small> <input name="formWord" class="text-input" value="${escapeHtml(w.formWord || "")}" placeholder="e.g., reliable" /></label>
            <label>Related Form Part of Speech <input name="formPos" class="text-input" value="${escapeHtml(w.formPos || "")}" placeholder="e.g., adj." /></label>
          </div>
          <label>Definition for Related Form <small class="muted">(Optional — meaning of the related form)</small> <input name="formDef" class="text-input" value="${escapeHtml(w.formDef || "")}" placeholder="e.g., Dependable; able to be counted on." /></label>
          <label>Example Sentence for Related Form <small class="muted">(Optional — include the related word or ___)</small> <input name="formBlank" class="text-input" value="${escapeHtml(w.formBlank || "")}" placeholder="e.g., Maya is a reliable friend who always keeps her promises." /></label>
          <label>Correct Example Sentence <input name="right" class="text-input" value="${escapeHtml(w.right)}" required /></label>
          <label>Silly / Wrong-Context Sentence <input name="silly" class="text-input" value="${escapeHtml(w.silly || "")}" /></label>
          <div class="quick-actions">
            <button class="primary-btn" type="submit">Save Changes</button>
            <button class="ghost-btn btn-cancel-edit" type="button">Cancel</button>
          </div>
        </form>
      `;

      const form = card.querySelector(".editor-inline-form");
      card.querySelector(".btn-toggle-edit").addEventListener("click", () => {
        form.classList.toggle("hidden");
      });
      card.querySelector(".btn-cancel-edit").addEventListener("click", () => {
        form.classList.add("hidden");
      });
      card.querySelector(".btn-remove-word").addEventListener("click", () => {
        const arr = ensureTeacherOverrideCopy();
        arr.splice(idx, 1);
        saveState();
        renderHeader();
        renderLessonGrid();
        renderTeacherWordsList();
        showToast(`Removed "${w.word}"`);
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const newWord = String(fd.get("word") || "").trim();
        const newPos = String(fd.get("pos") || "noun").trim();
        const newDef = String(fd.get("def") || "").trim();
        const rawBlank = String(fd.get("blank") || "").trim();
        const newDef2 = String(fd.get("def2") || "").trim();
        const rawBlank2 = String(fd.get("blank2") || "").trim();
        const newFormWord = String(fd.get("formWord") || "").trim();
        const newFormPos = String(fd.get("formPos") || "").trim();
        const newFormDef = String(fd.get("formDef") || "").trim();
        const rawFormBlank = String(fd.get("formBlank") || "").trim();
        const newRight = String(fd.get("right") || "").trim();
        const newSilly = String(fd.get("silly") || "").trim();
        if (!newWord || !newDef || !rawBlank || !newRight) return;

        const arr = ensureTeacherOverrideCopy();
        const updated = {
          ...arr[idx],
          word: newWord,
          pos: newPos,
          def: newDef,
          blank: makeBlankFromSentence(rawBlank, newWord),
          right: newRight,
          silly: newSilly || arr[idx].silly || `I put a giant ${newWord} inside my backpack and flew to Mars.`,
          sillyWhy: arr[idx].sillyWhy || `Remember, "${newWord}" means: ${newDef}`
        };
        delete updated.word2;
        if (newDef2) {
          updated.def2 = newDef2;
          updated.blank2 = rawBlank2
            ? makeBlankFromSentence(rawBlank2, newWord)
            : `Which word also means "${newDef2}"? Answer: ___.`;
        } else {
          delete updated.def2;
          delete updated.blank2;
        }
        if (newFormWord) {
          updated.formWord = newFormWord;
          updated.formPos = newFormPos || "adj.";
          updated.formDef = newFormDef || `Related form of "${newWord}".`;
          updated.formBlank = rawFormBlank
            ? makeBlankFromSentence(rawFormBlank, newFormWord)
            : `Which related form of "${newWord}" means "${updated.formDef}"? Answer: ___.`;
        } else {
          delete updated.formWord;
          delete updated.formPos;
          delete updated.formDef;
          delete updated.formBlank;
        }
        arr[idx] = updated;
        saveState();
        renderHeader();
        renderLessonGrid();
        renderTeacherWordsList();
        showToast(`Saved "${newWord}"!`);
      });

      list.appendChild(card);
    });

    updateTeacherShareBox();
  }

  function renderAssignmentBanner() {
    const banner = document.getElementById("assignment-banner");
    const lessonPanel = document.getElementById("student-lesson-panel");
    const heroBanner = document.getElementById("student-hero-banner");
    if (!banner) return;

    if (!activeAssignment) {
      banner.classList.add("hidden");
      if (lessonPanel) lessonPanel.classList.remove("hidden");
      if (heroBanner) heroBanner.classList.remove("hidden");
      return;
    }

    banner.classList.remove("hidden");
    if (lessonPanel) lessonPanel.classList.add("hidden");
    if (heroBanner) heroBanner.classList.add("hidden");

    document.getElementById("assignment-title").textContent = activeAssignment.title;
    document.getElementById("assignment-meta").textContent =
      `${activeAssignment.words.length} teacher-verified words ready! Pick any game mode below to practice.`;
    document.getElementById("assignment-word-chips").innerHTML = activeAssignment.words
      .map((w) => `<span class="assign-word-chip">${escapeHtml(w.word)}</span>`)
      .join("");
  }

  async function applyAssignmentFromUrl() {
    // 1. Check short Supabase link (?a=slug)
    const slug = new URLSearchParams(window.location.search).get("a");
    if (slug) {
      let row = null;
      const res = await supabaseRpc("ww_get_assignment", { p_slug: slug });
      if (res.ok && Array.isArray(res.data) && res.data.length > 0) {
        row = res.data[0];
      } else {
        // Fallback to local savedLinks if testing on same browser
        const local = (state.savedLinks || []).find((l) => l.slug === slug);
        if (local) row = { slug: local.slug, title: local.title, grade: local.grade, lesson_id: String(local.lessonId), words: local.words };
      }

      if (row && Array.isArray(row.words) && row.words.length > 0) {
        const g = Number(row.grade) || 3;
        try {
          await loadGradeScript(g);
          state.grade = g;
        } catch {
          // keep default
        }
        activeAssignment = {
          slug: row.slug,
          title: row.title,
          grade: g,
          lessonId: row.lesson_id === "custom" ? "custom" : Number(row.lesson_id),
          pinHash: "cloud-locked",
          fromCloud: true,
          words: row.words
        };
        teacherUnlocked = false;
        renderHeader();
        renderAssignmentBanner();
        showScreen("screen-home");
        return true;
      } else {
        showToast("Assignment link not found or was removed by your teacher.");
      }
    }

    // 2. Fallback to #assign=... hash links
    const hash = window.location.hash || "";
    if (!hash.startsWith("#assign=")) return false;
    const raw = hash.slice("#assign=".length);
    const data = decodeAssignmentPayload(raw);
    if (!data || !data.g) return false;

    const g = Number(data.g);
    if (g >= 2 && g <= 8) {
      try {
        await loadGradeScript(g);
        state.grade = g;
      } catch {
        // Fallback to grade 3
      }
    }

    let words = [];
    if (Array.isArray(data.w) && data.w.length > 0) {
      words = data.w.map((item) => ({
        word: item.w,
        pos: item.p || "noun",
        def: item.d || "",
        blank: item.b || `Which word fits: ___?`,
        right: item.r || `We practiced the word ${item.w}.`,
        silly: item.s || `I put a giant ${item.w} in my shoe and flew to Mars.`,
        sillyWhy: item.y || `Remember, "${item.w}" means: ${item.d || ""}`,
        word2: item.w2 || undefined,
        def2: item.d2 || undefined,
        blank2: item.b2 || undefined,
        formWord: item.fw || undefined,
        formPos: item.fp || undefined,
        formDef: item.fd || undefined,
        formBlank: item.fb || undefined
      }));
    } else if (data.l) {
      const lesson = getLessonsForGradeRaw(state.grade).find((l) => l.id === Number(data.l));
      if (lesson) words = lesson.words.map((w) => ({ ...w }));
    }

    if (words.length === 0) return false;

    activeAssignment = {
      title: data.t || `Grade ${state.grade} • Lesson ${data.l}`,
      grade: state.grade,
      lessonId: data.l || "assigned",
      pinHash: data.ph || null,
      words
    };
    if (activeAssignment.pinHash && state.teacherPinHash !== activeAssignment.pinHash) {
      teacherUnlocked = false;
    }
    renderHeader();
    renderAssignmentBanner();
    showScreen("screen-home");
    return true;
  }

  // -------------------- Bulk CSV / TXT Parser --------------------
  function parseCsvRow(line) {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function importBulkWordText(rawText) {
    const lines = rawText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    let added = 0;
    const validPos = new Set(["noun", "verb", "adj.", "adj", "adjective", "adv.", "adv", "adverb", "noun / verb", "verb / noun"]);

    lines.forEach((line, i) => {
      let cols;
      if (line.includes("\t")) {
        cols = line.split("\t").map((c) => c.trim());
      } else if (line.includes("|")) {
        cols = line.split("|").map((c) => c.trim());
      } else if (line.includes(",") && !line.includes(" - ")) {
        cols = parseCsvRow(line);
      } else if (line.includes(" - ")) {
        cols = line.split(" - ").map((c) => c.trim());
      } else if (line.includes(":")) {
        const idx = line.indexOf(":");
        cols = [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
      } else {
        cols = [line.trim()];
      }

      // Skip CSV header row
      if (i === 0 && cols[0].toLowerCase() === "word" && cols.length >= 2) return;

      const word = (cols[0] || "").trim();
      if (!word) return;

      let pos = "noun";
      let def = "";
      let sentence = "";
      let silly = "";

      if (cols.length >= 4 && validPos.has(cols[1].toLowerCase())) {
        pos = cols[1];
        def = cols[2] || "";
        sentence = cols[3] || "";
        silly = cols[4] || "";
      } else if (cols.length >= 3) {
        def = cols[1] || "";
        sentence = cols[2] || "";
        silly = cols[3] || "";
      } else if (cols.length === 2) {
        def = cols[1] || "";
      } else {
        def = `Practice vocabulary word: ${word}.`;
      }

      if (!def) def = `Practice vocabulary word: ${word}.`;
      const rightSentence = sentence ? sentence.replace(/___+/g, word) : `We practiced using the word ${word} in class today.`;
      const blankSentence = sentence
        ? makeBlankFromSentence(sentence, word)
        : `Which vocabulary word means "${def}"? Answer: ___.`;

      const entry = {
        id: `cw_${Date.now()}_${added}_${Math.random().toString(36).slice(2, 6)}`,
        word,
        pos,
        def,
        blank: blankSentence,
        right: rightSentence,
        silly: silly || `I put a giant ${word} inside my pocket and rode a pancake to the moon.`,
        sillyWhy: silly
          ? `Remember, "${word}" means: ${def}`
          : `That sentence was silly! "${word}" actually means: ${def}`
      };

      // Update if duplicate word exists, otherwise push
      const existingIdx = state.customWords.findIndex((w) => w.word.toLowerCase() === word.toLowerCase());
      if (existingIdx >= 0) {
        state.customWords[existingIdx] = entry;
      } else {
        state.customWords.push(entry);
      }
      added++;
    });

    if (added > 0) {
      if (!state.selectedLessons.includes("custom")) {
        state.selectedLessons = ["custom"];
        state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
      }
      if (!state.unlockedBadges.includes("custom_maker")) {
        state.unlockedBadges.push("custom_maker");
      }
      saveState();
      renderHeader();
      renderLessonGrid();
      renderCustomWordsList();
      showToast(`Imported ${added} custom word${added === 1 ? "" : "s"}!`);
    } else {
      showToast("No words found—check the format and try again!");
    }
  }

  // -------------------- Custom Words Manager --------------------
  function renderCustomWordsList() {
    const list = document.getElementById("custom-words-list");
    document.getElementById("custom-list-count").textContent = state.customWords.length;
    const playBtn = document.getElementById("btn-play-custom-now");
    const clearBtn = document.getElementById("btn-clear-custom");
    playBtn.classList.toggle("hidden", state.customWords.length === 0);
    if (clearBtn) clearBtn.classList.toggle("hidden", state.customWords.length === 0);

    if (state.customWords.length === 0) {
      list.innerHTML = `<p class="muted">No custom words yet! Add your child's weekly spelling or vocabulary words above.</p>`;
      return;
    }

    list.innerHTML = "";
    state.customWords.forEach((w) => {
      const row = document.createElement("div");
      row.className = "custom-word-row";
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(w.word)}</strong> <span class="pos-tag">${escapeHtml(w.pos)}</span>
          <p class="muted">${escapeHtml(w.def)}</p>
        </div>
        <button class="delete-btn" type="button">Remove</button>
      `;
      row.querySelector(".delete-btn").addEventListener("click", () => {
        state.customWords = state.customWords.filter((item) => item.id !== w.id);
        if (state.customWords.length === 0) {
          state.selectedLessons = state.selectedLessons.filter((id) => id !== "custom");
        }
        saveState();
        renderHeader();
        renderLessonGrid();
        renderCustomWordsList();
        showToast(`Removed "${w.word}"`);
      });
      list.appendChild(row);
    });
  }

  function makeBlankFromSentence(sentence, word) {
    if (sentence.includes("___")) return sentence;
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}[a-z]*\\b`, "i");
    if (regex.test(sentence)) {
      return sentence.replace(regex, "___");
    }
    return `${sentence} (Word: ___)`;
  }

  // -------------------- Rewards & Themes --------------------
  function renderRewards() {
    document.getElementById("rewards-stars").textContent = state.stars;
    document.getElementById("stickers-progress").textContent =
      `${state.unlockedStickers.length} / ${STICKERS.length}`;
    document.getElementById("badges-progress").textContent =
      `${state.unlockedBadges.length} / ${BADGES.length}`;

    // Find next locked reward cost
    const allLockedCosts = [
      ...STICKERS.filter((s) => !state.unlockedStickers.includes(s.id)).map((s) => s.cost),
      ...COMPANIONS.filter((c) => !state.unlockedCompanions.includes(c.id)).map((c) => c.cost),
      ...TITLES.filter((t) => !state.unlockedTitles.includes(t.id)).map((t) => t.cost),
      ...EFFECTS.filter((e) => !state.unlockedEffects.includes(e.id)).map((e) => e.cost),
      ...THEMES.filter((t) => !state.unlockedThemes.includes(t.id)).map((t) => t.cost)
    ].filter((cost) => cost > state.stars);
    const nextCost = allLockedCosts.length ? Math.min(...allLockedCosts) : null;

    document.getElementById("rewards-summary-bar").innerHTML = `
      <div class="summary-tile">
        <strong>⭐ ${state.stars}</strong>
        <span>Stars to Spend</span>
      </div>
      <div class="summary-tile">
        <strong>🧸 ${state.unlockedStickers.length} / ${STICKERS.length}</strong>
        <span>Stickers</span>
      </div>
      <div class="summary-tile">
        <strong>🏅 ${state.unlockedBadges.length} / ${BADGES.length}</strong>
        <span>Badges</span>
      </div>
      <div class="summary-tile">
        <strong>${nextCost ? `${nextCost - state.stars} ⭐ to go` : "All Unlocked!"}</strong>
        <span>${nextCost ? "Next Star Milestone" : "Master Collector"}</span>
      </div>
    `;

    // Sticker Collection
    const sGrid = document.getElementById("stickers-grid");
    sGrid.innerHTML = "";
    STICKERS.forEach((st) => {
      const unlocked = state.unlockedStickers.includes(st.id);
      const canAfford = state.stars >= st.cost;
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `sticker-tile ${unlocked ? "unlocked" : "locked"}`;
      tile.innerHTML = `
        <span class="sticker-emoji">${st.emoji}</span>
        <span class="sticker-name">${escapeHtml(st.name)}</span>
        <span class="sticker-cost">${unlocked ? "Collected ✓" : canAfford ? `Buy (${st.cost} ⭐)` : `🔒 ${st.cost} ⭐`}</span>
      `;
      tile.addEventListener("click", () => {
        if (!unlocked) {
          if (!canAfford) {
            showToast(`Earn ${st.cost - state.stars} more ⭐ to buy ${st.name}!`);
            return;
          }
          state.stars -= st.cost;
          state.unlockedStickers.push(st.id);
          saveState();
          renderHeader();
          sfxFanfare();
          launchConfetti(35);
          showToast(`Bought sticker ${st.emoji} ${st.name}! (-${st.cost} ⭐)`);
          renderRewards();
        } else {
          sfxCorrect(3);
          tile.classList.remove("bounce");
          void tile.offsetWidth;
          tile.classList.add("bounce");
        }
      });
      sGrid.appendChild(tile);
    });

    // Companions
    const cGrid = document.getElementById("companions-grid");
    cGrid.innerHTML = "";
    COMPANIONS.forEach((c) => {
      const unlocked = state.unlockedCompanions.includes(c.id);
      const equipped = state.companion === c.id;
      const canAfford = state.stars >= c.cost;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}`;
      card.innerHTML = `
        <span class="shop-icon">${c.emoji}</span>
        <strong>${escapeHtml(c.name)}</strong>
        <button class="shop-btn${equipped ? " equipped-btn" : ""}" ${!unlocked && !canAfford ? "disabled" : ""}>
          ${equipped ? "Equipped ✓" : unlocked ? "Choose" : `Buy (${c.cost} ⭐)`}
        </button>
      `;
      card.querySelector(".shop-btn").addEventListener("click", () => {
        if (!unlocked) {
          if (state.stars < c.cost) return;
          state.stars -= c.cost;
          state.unlockedCompanions.push(c.id);
          showToast(`Unlocked ${c.name}! (-${c.cost} ⭐)`);
          sfxFanfare();
        }
        state.companion = c.id;
        saveState();
        renderHeader();
        renderRewards();
      });
      cGrid.appendChild(card);
    });

    // Explorer Titles
    const titleGrid = document.getElementById("titles-grid");
    titleGrid.innerHTML = "";
    TITLES.forEach((t) => {
      const unlocked = state.unlockedTitles.includes(t.id);
      const equipped = state.title === t.id;
      const canAfford = state.stars >= t.cost;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}`;
      card.innerHTML = `
        <span class="shop-icon">${t.emoji}</span>
        <strong>${escapeHtml(t.name)}</strong>
        <button class="shop-btn${equipped ? " equipped-btn" : ""}" ${!unlocked && !canAfford ? "disabled" : ""}>
          ${equipped ? "Equipped ✓" : unlocked ? "Wear Title" : `Buy (${t.cost} ⭐)`}
        </button>
      `;
      card.querySelector(".shop-btn").addEventListener("click", () => {
        if (!unlocked) {
          if (state.stars < t.cost) return;
          state.stars -= t.cost;
          state.unlockedTitles.push(t.id);
          showToast(`Unlocked title: ${t.name}! (-${t.cost} ⭐)`);
          sfxFanfare();
        }
        state.title = t.id;
        saveState();
        renderHeader();
        renderRewards();
      });
      titleGrid.appendChild(card);
    });

    // Celebration Effects
    const eGrid = document.getElementById("effects-grid");
    eGrid.innerHTML = "";
    EFFECTS.forEach((ef) => {
      const unlocked = state.unlockedEffects.includes(ef.id);
      const equipped = state.effect === ef.id;
      const canAfford = state.stars >= ef.cost;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}`;
      card.innerHTML = `
        <span class="shop-icon">${ef.emoji}</span>
        <strong>${escapeHtml(ef.name)}</strong>
        <div class="shop-actions-row">
          <button class="shop-btn${equipped ? " equipped-btn" : ""}" ${!unlocked && !canAfford ? "disabled" : ""}>
            ${equipped ? "Active ✓" : unlocked ? "Use Effect" : `Buy (${ef.cost} ⭐)`}
          </button>
          <button class="preview-btn" type="button">Preview</button>
        </div>
      `;
      card.querySelector(".shop-btn").addEventListener("click", () => {
        if (!unlocked) {
          if (state.stars < ef.cost) return;
          state.stars -= ef.cost;
          state.unlockedEffects.push(ef.id);
          showToast(`Unlocked ${ef.name}! (-${ef.cost} ⭐)`);
          sfxFanfare();
        }
        state.effect = ef.id;
        saveState();
        renderHeader();
        launchConfetti(50, ef.id);
        renderRewards();
      });
      card.querySelector(".preview-btn").addEventListener("click", () => {
        launchConfetti(45, ef.id);
      });
      eGrid.appendChild(card);
    });

    // Themes
    const tGrid = document.getElementById("themes-grid");
    tGrid.innerHTML = "";
    THEMES.forEach((t) => {
      const unlocked = state.unlockedThemes.includes(t.id);
      const equipped = state.theme === t.id;
      const canAfford = state.stars >= t.cost;
      const card = document.createElement("div");
      card.className = `shop-card${equipped ? " equipped" : ""}`;
      card.innerHTML = `
        <span class="shop-icon">${t.emoji}</span>
        <strong>${escapeHtml(t.name)}</strong>
        <button class="shop-btn${equipped ? " equipped-btn" : ""}" ${!unlocked && !canAfford ? "disabled" : ""}>
          ${equipped ? "Active ✓" : unlocked ? "Use Theme" : `Buy (${t.cost} ⭐)`}
        </button>
      `;
      card.querySelector(".shop-btn").addEventListener("click", () => {
        if (!unlocked) {
          if (state.stars < t.cost) return;
          state.stars -= t.cost;
          state.unlockedThemes.push(t.id);
          showToast(`Unlocked ${t.name} theme! (-${t.cost} ⭐)`);
          sfxFanfare();
        }
        state.theme = t.id;
        saveState();
        renderHeader();
        renderRewards();
      });
      tGrid.appendChild(card);
    });

    // Badges
    const bGrid = document.getElementById("badges-grid");
    bGrid.innerHTML = "";
    BADGES.forEach((b) => {
      const unlocked = state.unlockedBadges.includes(b.id);
      const card = document.createElement("div");
      card.className = `badge-card ${unlocked ? "unlocked" : "locked"}`;
      card.innerHTML = `
        <span class="badge-emoji">${unlocked ? b.emoji : "🔒"}</span>
        <div class="badge-info">
          <strong>${escapeHtml(b.name)}</strong>
          <small>${escapeHtml(b.desc)}</small>
        </div>
      `;
      bGrid.appendChild(card);
    });
  }

  // -------------------- Printable Worksheet Builder --------------------
  function getSelectedLessonNames() {
    if (activeAssignment) return activeAssignment.title;
    const names = [];
    getCurrentLessons().forEach((l) => {
      if (state.selectedLessons.includes(l.id)) names.push(`Lesson ${l.id}`);
    });
    if (state.selectedLessons.includes("custom") && state.customWords.length > 0) {
      names.push("Custom Words");
    }
    return names.length ? names.join(", ") : `Grade ${state.grade}`;
  }

  function buildWorksheetData() {
    const pool = getSelectedWords();
    if (pool.length === 0) return null;

    const count = parseInt(document.getElementById("print-count").value, 10) || 5;
    const allWords = getAllBookWords();

    // Story Fill-In items (vary across blank, blank2, and blanked-out right sentence!)
    const storyItems = shuffle(pool).slice(0, Math.min(count, pool.length)).map((w) => {
      const variants = getStoryVariants(w);
      const picked = variants[Math.floor(Math.random() * variants.length)];
      return {
        word: w.word,
        sentence: picked.sentence
      };
    });

    // Right or Silly items (balanced mix of right & silly, with varied right sentences!)
    const sillyCandidates = shuffle(pool).slice(0, Math.min(count, pool.length));
    const sillyItems = sillyCandidates.map((w, idx) => {
      const hasSilly = Boolean(w.silly && w.silly.trim());
      const isRight = !hasSilly ? true : idx % 2 === 0;
      const rightVars = getRightSentenceVariants(w);
      const rightSentence = rightVars[Math.floor(Math.random() * rightVars.length)];
      return {
        word: w.word,
        isRight,
        sentence: isRight ? rightSentence : w.silly,
        why: isRight ? w.def : (w.sillyWhy || w.def)
      };
    });

    // Double Meaning items — strictly from selected lesson(s) only
    const doubleSelected = shuffle(pool.filter((w) => w.def2 && w.blank2));
    const doubleCount = Math.min(4, count, doubleSelected.length);
    const doubleItems = doubleSelected.slice(0, doubleCount).map((w) => ({
      word: w.word,
      sentence1: w.blank,
      sentence2: w.blank2,
      def: w.def,
      def2: w.def2
    }));

    // Write Your Own Sentence items
    const writeItems = shuffle(pool).slice(0, Math.min(3, pool.length)).map((w) => ({
      word: w.word,
      pos: w.pos,
      def: w.def
    }));

    return {
      lessonsLabel: getSelectedLessonNames(),
      storyItems,
      sillyItems,
      doubleItems,
      writeItems
    };
  }

  function formatPaperBlank(sentence) {
    return escapeHtml(sentence).replace(/___+/g, '<span class="ws-blank"></span>');
  }

  function boldWordInPaper(sentence, word) {
    const safe = escapeHtml(sentence);
    const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b(${escapedWord}[a-z]*)\\b`, "gi");
    return safe.replace(regex, "<strong><u>$1</u></strong>");
  }

  function renderWorksheetPreview() {
    const container = document.getElementById("worksheet-paper");
    if (!currentWorksheet) {
      container.innerHTML = `<p class="muted">Select at least one lesson on the Home screen to create a worksheet.</p>`;
      return;
    }

    const showWordBank = document.getElementById("opt-wordbank").checked;
    const showStory = document.getElementById("opt-story").checked;
    const showSilly = document.getElementById("opt-silly").checked;
    const showDouble = document.getElementById("opt-double").checked;
    const showWrite = document.getElementById("opt-write").checked;
    const showKey = document.getElementById("opt-answerkey").checked;

    document.getElementById("print-lessons-summary").textContent =
      `Ready to print for: ${currentWorksheet.lessonsLabel}`;

    // Build alphabetized word bank from active fill-in sections
    const bankSet = new Set();
    if (showStory) currentWorksheet.storyItems.forEach((i) => bankSet.add(i.word));
    if (showDouble) currentWorksheet.doubleItems.forEach((i) => bankSet.add(i.word));
    const bankWords = Array.from(bankSet).sort((a, b) => a.localeCompare(b));

    let html = `
      <div class="ws-header">
        <div class="ws-title-block">
          <h1>Wordly Wise • Grade ${state.grade} Context Practice</h1>
          <p>${escapeHtml(currentWorksheet.lessonsLabel)}</p>
        </div>
        <div class="ws-student-fields">
          <span>Name: _______________________</span>
          <span>Date: _____________</span>
        </div>
      </div>
    `;

    if (showWordBank && bankWords.length > 0) {
      html += `
        <div class="ws-wordbank">
          <p class="ws-wordbank-title">Word Bank</p>
          <div class="ws-wordbank-words">
            ${bankWords.map((w) => `<span>${escapeHtml(w)}</span>`).join("")}
          </div>
        </div>
      `;
    }

    let partNum = 1;

    if (showStory) {
      html += `
        <div class="ws-section">
          <h2>Part ${partNum++}: Context Story Fill-In</h2>
          <p class="ws-directions">Read each sentence carefully. Write the word from the Word Bank that best completes the blank.</p>
          <ol class="ws-list">
            ${currentWorksheet.storyItems
              .map((item) => `<li>${formatPaperBlank(item.sentence)}</li>`)
              .join("")}
          </ol>
        </div>
      `;
    }

    if (showSilly) {
      html += `
        <div class="ws-section">
          <h2>Part ${partNum++}: Right or Silly? Detective</h2>
          <p class="ws-directions">Check whether the <strong><u>underlined word</u></strong> makes sense or is used in a silly way. If it is silly, explain why!</p>
          <ol class="ws-list">
            ${currentWorksheet.sillyItems
              .map(
                (item) => `
                <li>
                  <div>${boldWordInPaper(item.sentence, item.word)}</div>
                  <div class="ws-silly-row">
                    <span><span class="ws-checkbox"></span>Makes Sense</span>
                    <span><span class="ws-checkbox"></span>Silly!</span>
                    <span>If silly, why?</span>
                    <span class="ws-why-line"></span>
                  </div>
                </li>`
              )
              .join("")}
          </ol>
        </div>
      `;
    }

    if (showDouble && currentWorksheet.doubleItems.length > 0) {
      html += `
        <div class="ws-section">
          <h2>Part ${partNum++}: Double Meaning Challenge</h2>
          <p class="ws-directions">Each pair of sentences uses the SAME vocabulary word in two different ways. Write the word that fits both blanks!</p>
          <ol class="ws-list">
            ${currentWorksheet.doubleItems
              .map(
                (item) => `
                <li class="ws-double-item">
                  <span class="ws-double-line"><strong>A.</strong> ${formatPaperBlank(item.sentence1)}</span>
                  <span class="ws-double-line"><strong>B.</strong> ${formatPaperBlank(item.sentence2)}</span>
                </li>`
              )
              .join("")}
          </ol>
        </div>
      `;
    }

    if (showWrite) {
      html += `
        <div class="ws-section">
          <h2>Part ${partNum++}: Write Your Own Sentence</h2>
          <p class="ws-directions">Use each vocabulary word in your own original sentence that shows what it means.</p>
          <ol class="ws-list">
            ${currentWorksheet.writeItems
              .map(
                (item) => `
                <li class="ws-write-item">
                  <strong>${escapeHtml(item.word)}</strong> <em>(${escapeHtml(item.pos)})</em> — ${escapeHtml(item.def)}
                  <div class="ws-writing-line"></div>
                  <div class="ws-writing-line"></div>
                </li>`
              )
              .join("")}
          </ol>
        </div>
      `;
    }

    if (!showStory && !showSilly && !showDouble && !showWrite) {
      html += `<p class="muted">Check at least one activity box above to build your worksheet!</p>`;
    }

    // Parent Answer Key on a separate printed page
    if (showKey && (showStory || showSilly || showDouble)) {
      html += `
        <div class="ws-answer-key">
          <div class="ws-header">
            <div class="ws-title-block">
              <h1>Parent Answer Key</h1>
              <p>${escapeHtml(currentWorksheet.lessonsLabel)} • Wordly Explorer Grade ${state.grade}</p>
            </div>
          </div>
          <div class="ws-key-grid">
            ${
              showStory
                ? `<div class="ws-key-box">
                    <h3>Story Fill-In</h3>
                    <ol>${currentWorksheet.storyItems.map((i) => `<li><strong>${escapeHtml(i.word)}</strong></li>`).join("")}</ol>
                  </div>`
                : ""
            }
            ${
              showSilly
                ? `<div class="ws-key-box">
                    <h3>Right or Silly?</h3>
                    <ol>${currentWorksheet.sillyItems
                      .map(
                        (i) =>
                          `<li><strong>${i.isRight ? "Makes Sense" : "Silly"}</strong> (${escapeHtml(i.word)})${
                            !i.isRight ? ` — ${escapeHtml(i.why)}` : ""
                          }</li>`
                      )
                      .join("")}</ol>
                  </div>`
                : ""
            }
            ${
              showDouble && currentWorksheet.doubleItems.length > 0
                ? `<div class="ws-key-box">
                    <h3>Double Meaning</h3>
                    <ol>${currentWorksheet.doubleItems
                      .map((i) => `<li><strong>${escapeHtml(i.word)}</strong> (${escapeHtml(i.def)} / ${escapeHtml(i.def2)})</li>`)
                      .join("")}</ol>
                  </div>`
                : ""
            }
          </div>
        </div>
      `;
    }

    container.innerHTML = html;
  }

  // -------------------- Event Wiring --------------------
  async function init() {
    if (state.grade !== 3) {
      try {
        await loadGradeScript(state.grade);
      } catch {
        state.grade = 3;
      }
    }
    renderHeader();
    renderGradeDropdown();
    renderLessonGrid();
    await applyAssignmentFromUrl();
    window.addEventListener("hashchange", () => {
      applyAssignmentFromUrl();
    });

    // Interactive Hero Companion high-five (works on both the owl avatar and the speech bubble!)
    function triggerHighFive() {
      const avatarBtn = document.getElementById("hero-avatar");
      if (avatarBtn) {
        avatarBtn.classList.remove("cheer");
        void avatarBtn.offsetWidth;
        avatarBtn.classList.add("cheer");
        const rect = avatarBtn.getBoundingClientRect();
        const pop = document.createElement("div");
        pop.className = "star-pop";
        pop.textContent = "🙌 High-Five!";
        pop.style.left = `${rect.left + rect.width / 2}px`;
        pop.style.top = `${rect.top}px`;
        document.body.appendChild(pop);
        setTimeout(() => pop.remove(), 980);
      }
      sfxCorrect(3);
      launchConfetti(28);
      const speech = document.getElementById("hero-speech");
      if (speech) {
        speech.textContent = COMPANION_CHEERS[cheerIdx % COMPANION_CHEERS.length];
        cheerIdx++;
      }
    }

    document.getElementById("hero-avatar").addEventListener("click", triggerHighFive);
    document.getElementById("hero-speech").addEventListener("click", triggerHighFive);

    // Clicking the top-left companion animal rains confetti down!
    document.getElementById("header-avatar").addEventListener("click", (e) => {
      e.stopPropagation();
      const el = e.currentTarget;
      el.classList.remove("pop");
      void el.offsetWidth;
      el.classList.add("pop");
      sfxCorrect(3);
      launchConfetti(55);
    });

    // Top bar & Grade Dropdown
    document.getElementById("brand-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleGradeDropdown();
    });
    document.getElementById("grade-dropdown-home").addEventListener("click", () => {
      closeGradeDropdown();
      showScreen("screen-home");
    });
    document.addEventListener("click", (e) => {
      const wrap = document.querySelector(".brand-menu-wrap");
      if (wrap && !wrap.contains(e.target)) {
        closeGradeDropdown();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeGradeDropdown();
    });

    document.getElementById("sound-toggle").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      saveState();
      renderHeader();
      showToast(state.soundOn ? "Sound effects ON" : "Sound effects OFF");
    });
    // Top Student / Teacher Role Switcher
    document.getElementById("btn-mode-student").addEventListener("click", () => {
      showScreen("screen-home");
    });
    document.getElementById("btn-mode-teacher").addEventListener("click", () => {
      const selected = state.selectedLessons.find((id) => id !== "custom");
      requestTeacherAccess(state.grade, selected || 1);
    });

    // Teacher PIN Gate Tabs & Form
    document.getElementById("tab-teacher-open").addEventListener("click", () => setPinGateTab("unlock"));
    document.getElementById("tab-teacher-new").addEventListener("click", () => setPinGateTab("create"));

    document.getElementById("teacher-pin-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const classCode = (document.getElementById("teacher-class-code-input").value || "").trim().toUpperCase();
      const pin = document.getElementById("teacher-pin-input").value.trim();
      const confirm = document.getElementById("teacher-pin-confirm").value.trim();
      const errEl = document.getElementById("pin-error-msg");

      if (!/^\d{4}$/.test(pin)) {
        errEl.textContent = "Please enter exactly 4 numbers (0–9).";
        errEl.classList.remove("hidden");
        return;
      }

      const pinHash = hashTeacherPin(pin);

      if (pinGateMode === "create") {
        if (classCode.length < 3) {
          errEl.textContent = "Please enter a Class Code (at least 3 characters, e.g. OWL-482).";
          errEl.classList.remove("hidden");
          return;
        }
        if (pin !== confirm) {
          errEl.textContent = "Those two PINs don't match—try again!";
          errEl.classList.remove("hidden");
          return;
        }
        const reg = await supabaseRpc("ww_register_classroom", {
          p_class_code: classCode,
          p_pin_hash: pinHash
        });
        if (reg.ok && reg.data && reg.data.error === "class_code_taken") {
          errEl.textContent = `Class Code "${classCode}" is already taken—try another one!`;
          errEl.classList.remove("hidden");
          return;
        }
        cloudReady = Boolean(reg.ok && reg.data && reg.data.ok);
        state.classCode = classCode;
        state.teacherPinHash = pinHash;
        teacherUnlocked = true;
        saveState();
        errEl.classList.add("hidden");
        showToast(`Class ${classCode} created! 🔐`);
        openTeacherDashboard(teacherGrade, teacherLessonId);
      } else if (pinGateMode === "change") {
        if (pin !== confirm) {
          errEl.textContent = "Those two PINs don't match—try again!";
          errEl.classList.remove("hidden");
          return;
        }
        if (state.classCode && state.teacherPinHash) {
          await supabaseRpc("ww_update_pin", {
            p_class_code: state.classCode,
            p_old_pin_hash: state.teacherPinHash,
            p_new_pin_hash: pinHash
          });
        }
        state.teacherPinHash = pinHash;
        saveState();
        errEl.classList.add("hidden");
        showToast("Teacher PIN updated! 🔑");
        openTeacherDashboard(teacherGrade, teacherLessonId);
      } else {
        if (classCode.length < 3) {
          errEl.textContent = "Please enter your Class Code.";
          errEl.classList.remove("hidden");
          return;
        }
        let verified = false;
        const cloudCheck = await supabaseRpc("ww_verify_classroom", {
          p_class_code: classCode,
          p_pin_hash: pinHash
        });
        if (cloudCheck.ok) {
          verified = Boolean(cloudCheck.data === true);
          cloudReady = true;
        } else {
          // Offline / SQL-not-yet-run local fallback
          const requiredHash = getRequiredPinHash();
          verified = Boolean(requiredHash && pinHash === requiredHash && (!state.classCode || state.classCode === classCode));
        }

        if (!verified) {
          errEl.textContent = "Incorrect Class Code or Teacher PIN. Please try again.";
          errEl.classList.remove("hidden");
          document.getElementById("teacher-pin-input").value = "";
          return;
        }
        state.classCode = classCode;
        state.teacherPinHash = pinHash;
        teacherUnlocked = true;
        saveState();
        errEl.classList.add("hidden");
        showToast(`Unlocked Class ${classCode}! 👩‍🏫`);
        const targetGrade = activeAssignment ? activeAssignment.grade : state.grade;
        const targetLesson = activeAssignment ? activeAssignment.lessonId : (state.selectedLessons.find((id) => id !== "custom") || 1);
        openTeacherDashboard(targetGrade, targetLesson);
      }
    });

    document.getElementById("btn-forgot-pin").addEventListener("click", () => {
      if (activeAssignment || (window.location.hash || "").startsWith("#assign=") || new URLSearchParams(window.location.search).has("a")) return;
      const box = document.getElementById("pin-reset-box");
      if (box) {
        box.classList.toggle("hidden");
        const inp = document.getElementById("pin-reset-confirm-input");
        if (inp && !box.classList.contains("hidden")) inp.focus();
      }
    });

    document.getElementById("btn-confirm-reset-pin").addEventListener("click", () => {
      if (activeAssignment || (window.location.hash || "").startsWith("#assign=") || new URLSearchParams(window.location.search).has("a")) return;
      const inp = document.getElementById("pin-reset-confirm-input");
      const val = (inp ? inp.value : "").trim().toUpperCase();
      if (val !== "RESET") {
        const errEl = document.getElementById("pin-error-msg");
        errEl.textContent = 'Type "RESET" in the box below to clear your local PIN.';
        errEl.classList.remove("hidden");
        return;
      }
      state.classCode = null;
      state.teacherPinHash = null;
      teacherUnlocked = false;
      saveState();
      showToast("Local Class Code & PIN cleared.");
      openTeacherPinGate("create");
    });

    // Teacher Saved Links Library Controls
    document.getElementById("btn-refresh-saved-links").addEventListener("click", async () => {
      await syncSavedLinksFromCloud();
      showToast(cloudReady ? "Synced saved links from Supabase! ☁️" : "Refreshed local saved links.");
    });

    document.getElementById("btn-new-assignment").addEventListener("click", () => {
      editingSavedSlug = null;
      document.getElementById("teacher-assign-title").value = getDefaultAssignmentTitle();
      renderSavedLinks();
      updateTeacherShareBox();
      showToast("Ready to create a new assignment link!");
    });

    document.getElementById("btn-save-assignment-link").addEventListener("click", async () => {
      const { title, words } = buildTeacherShareUrl();
      if (words.length === 0) {
        showToast("Add at least 1 word before saving a link!");
        return;
      }
      const slug = editingSavedSlug || generateShortSlug(teacherGrade, teacherLessonId);
      let synced = false;

      if (state.classCode && state.teacherPinHash) {
        const res = await supabaseRpc("ww_save_assignment", {
          p_class_code: state.classCode,
          p_pin_hash: state.teacherPinHash,
          p_slug: slug,
          p_title: title,
          p_grade: Number(teacherGrade),
          p_lesson_id: String(teacherLessonId),
          p_words: words
        });
        synced = Boolean(res.ok && res.data && res.data.ok);
        if (synced) cloudReady = true;
      }

      const record = {
        slug,
        title,
        grade: Number(teacherGrade),
        lessonId: teacherLessonId,
        words: words.map((w) => ({ ...w })),
        cloudSynced: synced,
        updatedAt: new Date().toISOString()
      };

      state.savedLinks = Array.isArray(state.savedLinks) ? state.savedLinks : [];
      const existingIdx = state.savedLinks.findIndex((l) => l.slug === slug);
      if (existingIdx >= 0) state.savedLinks[existingIdx] = record;
      else state.savedLinks.unshift(record);

      editingSavedSlug = slug;
      saveState();
      renderSavedLinks();
      updateTeacherShareBox();
      showToast(synced ? `Saved short cloud link ?a=${slug}! ☁️` : `Saved link to library! 💾`);
    });

    document.getElementById("btn-lock-teacher").addEventListener("click", () => {
      teacherUnlocked = false;
      showScreen("screen-home");
      showToast("Teacher Mode locked 🔒");
    });

    document.getElementById("btn-change-pin").addEventListener("click", () => {
      if (!teacherUnlocked) return;
      openTeacherPinGate("change");
    });

    document.getElementById("rewards-nav-btn").addEventListener("click", () => {
      renderRewards();
      showScreen("screen-rewards");
    });

    // Assignment Banner quick actions
    document.getElementById("btn-assignment-study").addEventListener("click", () => {
      document.getElementById("study-search").value = "";
      renderStudyCards("");
      showScreen("screen-study");
    });
    document.getElementById("btn-assignment-print").addEventListener("click", () => {
      currentWorksheet = buildWorksheetData();
      renderWorksheetPreview();
      showScreen("screen-print");
    });

    document.querySelectorAll("[data-go-home]").forEach((btn) => {
      btn.addEventListener("click", () => showScreen("screen-home"));
    });

    // Lesson quick actions & Select Multiple toggle
    document.getElementById("btn-multi-toggle").addEventListener("click", () => {
      state.multiSelect = !state.multiSelect;
      if (!state.multiSelect && state.selectedLessons.length > 1) {
        state.selectedLessons = [state.selectedLessons[0]];
        state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
      }
      saveState();
      renderLessonGrid();
      showToast(state.multiSelect ? "Multi-select ON — pick as many lessons as you want!" : "Single-lesson mode ON");
    });

    document.getElementById("btn-select-1-5").addEventListener("click", () => {
      state.selectedLessons = [1, 2, 3, 4, 5];
      state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
      saveState();
      renderLessonGrid();
    });
    document.getElementById("btn-select-all").addEventListener("click", () => {
      state.selectedLessons = getCurrentLessons().map((l) => l.id);
      if (state.customWords.length > 0) state.selectedLessons.push("custom");
      state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
      saveState();
      renderLessonGrid();
    });
    document.getElementById("btn-clear-lessons").addEventListener("click", () => {
      state.selectedLessons = [];
      state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
      saveState();
      renderLessonGrid();
    });

    // Mode buttons
    document.querySelectorAll(".mode-card").forEach((card) => {
      card.addEventListener("click", () => startRound(card.dataset.mode));
    });

    // Study cards
    document.getElementById("btn-study-cards").addEventListener("click", () => {
      if (getSelectedWords().length === 0) {
        showToast("Pick at least 1 lesson to study!");
        return;
      }
      document.getElementById("study-search").value = "";
      renderStudyCards("");
      showScreen("screen-study");
    });
    document.getElementById("study-search").addEventListener("input", (e) => {
      renderStudyCards(e.target.value);
    });

    // Teacher Dashboard Controls
    document.getElementById("teacher-grade-select").addEventListener("change", async (e) => {
      teacherGrade = Number(e.target.value);
      await loadGradeScript(teacherGrade);
      teacherLessonId = 1;
      renderTeacherSelectors();
      document.getElementById("teacher-assign-title").value = getDefaultAssignmentTitle();
      renderTeacherWordsList();
    });

    document.getElementById("teacher-lesson-select").addEventListener("change", (e) => {
      const val = e.target.value;
      teacherLessonId = val === "custom" ? "custom" : Number(val);
      document.getElementById("teacher-assign-title").value = getDefaultAssignmentTitle();
      renderTeacherWordsList();
    });

    document.getElementById("teacher-assign-title").addEventListener("input", () => {
      updateTeacherShareBox();
    });

    document.getElementById("btn-teacher-reset").addEventListener("click", () => {
      if (teacherLessonId === "custom") {
        showToast("Custom lists don't have a default book lesson to reset to.");
        return;
      }
      const key = getLessonOverrideKey(teacherGrade, teacherLessonId);
      if (state.lessonOverrides && state.lessonOverrides[key]) {
        delete state.lessonOverrides[key];
        saveState();
        renderLessonGrid();
        renderTeacherWordsList();
        showToast(`Reset Grade ${teacherGrade} Lesson ${teacherLessonId} to default words!`);
      } else {
        showToast("This lesson is already using its default words.");
      }
    });

    document.getElementById("btn-teacher-toggle-add").addEventListener("click", () => {
      document.getElementById("teacher-add-form").classList.toggle("hidden");
    });
    document.getElementById("btn-teacher-cancel-add").addEventListener("click", () => {
      document.getElementById("teacher-add-form").classList.add("hidden");
    });

    document.getElementById("teacher-add-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const word = document.getElementById("ta-word").value.trim();
      const pos = document.getElementById("ta-pos").value;
      const def = document.getElementById("ta-def").value.trim();
      const rawSentence = document.getElementById("ta-sentence").value.trim();
      const def2 = (document.getElementById("ta-def2").value || "").trim();
      const rawSentence2 = (document.getElementById("ta-sentence2").value || "").trim();
      const formWord = (document.getElementById("ta-form-word").value || "").trim();
      const formPos = (document.getElementById("ta-form-pos").value || "adj.").trim();
      const formDef = (document.getElementById("ta-form-def").value || "").trim();
      const rawFormSentence = (document.getElementById("ta-form-sentence").value || "").trim();
      if (!word || !def || !rawSentence) return;

      const arr = ensureTeacherOverrideCopy();
      const entry = {
        id: `tw_${Date.now()}`,
        word,
        pos,
        def,
        blank: makeBlankFromSentence(rawSentence, word),
        right: rawSentence.replace(/___+/g, word),
        silly: `I put a giant ${word} inside my pocket and rode a pancake to the moon.`,
        sillyWhy: `That sentence was silly! "${word}" actually means: ${def}`
      };
      if (def2) {
        entry.def2 = def2;
        entry.blank2 = rawSentence2
          ? makeBlankFromSentence(rawSentence2, word)
          : `Which word also means "${def2}"? Answer: ___.`;
      }
      if (formWord) {
        entry.formWord = formWord;
        entry.formPos = formPos;
        entry.formDef = formDef || `Related form of "${word}".`;
        entry.formBlank = rawFormSentence
          ? makeBlankFromSentence(rawFormSentence, formWord)
          : `Which related form of "${word}" means "${entry.formDef}"? Answer: ___.`;
      }
      arr.push(entry);
      saveState();
      renderHeader();
      renderLessonGrid();
      renderTeacherWordsList();
      e.target.reset();
      document.getElementById("teacher-add-form").classList.add("hidden");
      showToast(`Added "${word}"!`);
    });

    // Teacher CSV/TXT Upload & Paste
    function importIntoTeacherLesson(rawText) {
      const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const validPos = new Set(["noun", "verb", "adj.", "adj", "adjective", "adv.", "adv", "adverb", "noun / verb", "verb / noun"]);
      const arr = ensureTeacherOverrideCopy();
      let added = 0;

      lines.forEach((line, i) => {
        let cols;
        if (line.includes("\t")) cols = line.split("\t").map((c) => c.trim());
        else if (line.includes("|")) cols = line.split("|").map((c) => c.trim());
        else if (line.includes(",") && !line.includes(" - ")) cols = parseCsvRow(line);
        else if (line.includes(" - ")) cols = line.split(" - ").map((c) => c.trim());
        else if (line.includes(":")) {
          const idx = line.indexOf(":");
          cols = [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
        } else cols = [line.trim()];

        if (i === 0 && cols[0].toLowerCase() === "word" && cols.length >= 2) return;
        const word = (cols[0] || "").trim();
        if (!word) return;

        let pos = "noun", def = "", sentence = "", silly = "";
        if (cols.length >= 4 && validPos.has(cols[1].toLowerCase())) {
          pos = cols[1]; def = cols[2] || ""; sentence = cols[3] || ""; silly = cols[4] || "";
        } else if (cols.length >= 3) {
          def = cols[1] || ""; sentence = cols[2] || ""; silly = cols[3] || "";
        } else if (cols.length === 2) {
          def = cols[1] || "";
        } else {
          def = `Practice vocabulary word: ${word}.`;
        }
        if (!def) def = `Practice vocabulary word: ${word}.`;
        const rightSentence = sentence ? sentence.replace(/___+/g, word) : `We practiced using the word ${word} in class today.`;
        const blankSentence = sentence ? makeBlankFromSentence(sentence, word) : `Which vocabulary word means "${def}"? Answer: ___.`;

        arr.push({
          id: `tw_${Date.now()}_${added}`,
          word,
          pos,
          def,
          blank: blankSentence,
          right: rightSentence,
          silly: silly || `I put a giant ${word} inside my pocket and rode a pancake to the moon.`,
          sillyWhy: silly ? `Remember, "${word}" means: ${def}` : `That sentence was silly! "${word}" actually means: ${def}`
        });
        added++;
      });

      if (added > 0) {
        saveState();
        renderHeader();
        renderLessonGrid();
        renderTeacherWordsList();
        showToast(`Added ${added} word${added === 1 ? "" : "s"} to this assignment!`);
      } else {
        showToast("No words found—check the format and try again!");
      }
    }

    document.getElementById("teacher-file-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        importIntoTeacherLesson(String(reader.result || ""));
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-teacher-import-paste").addEventListener("click", () => {
      const box = document.getElementById("teacher-paste-input");
      const text = box.value.trim();
      if (!text) {
        showToast("Paste at least one word first!");
        return;
      }
      importIntoTeacherLesson(text);
      box.value = "";
    });

    document.getElementById("btn-teacher-template").addEventListener("click", () => {
      document.getElementById("btn-download-template").click();
    });

    // Teacher Share Link, Email to Parents, Preview as Student, Print Worksheet
    document.getElementById("btn-copy-share-link").addEventListener("click", async () => {
      const { url } = buildTeacherShareUrl();
      const linkLabel = getFriendlyLinkLabel();
      const html = `<a href="${escapeHtml(url)}">${escapeHtml(linkLabel)}</a>`;
      await copyRichHtmlToClipboard(html, url, `Copied clickable "${linkLabel}" link! 📋`);
    });

    document.getElementById("btn-email-parents").addEventListener("click", () => {
      const { url, title, words } = buildTeacherShareUrl();
      const { plain } = buildParentEmailContent(url, title, words);
      const subject = `Wordly Explorer Practice: ${title}`;
      window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plain)}`;
    });

    document.getElementById("btn-copy-email-text").addEventListener("click", async () => {
      const { url, title, words } = buildTeacherShareUrl();
      const { html, plain, linkLabel } = buildParentEmailContent(url, title, words);
      await copyRichHtmlToClipboard(html, plain, `Copied email with clickable "${linkLabel}" hyperlink! 📋`);
    });

    document.getElementById("btn-preview-student").addEventListener("click", () => {
      const { title, words } = buildTeacherShareUrl();
      if (words.length === 0) {
        showToast("Add at least 1 word before previewing!");
        return;
      }
      state.grade = teacherGrade;
      activeAssignment = {
        title,
        grade: teacherGrade,
        lessonId: teacherLessonId,
        pinHash: state.teacherPinHash || null,
        words: words.map((w) => ({ ...w }))
      };
      renderHeader();
      renderAssignmentBanner();
      showScreen("screen-home");
      showToast("Previewing Student Dashboard with your assignment! 👀");
    });

    document.getElementById("btn-teacher-print").addEventListener("click", () => {
      const { title, words } = buildTeacherShareUrl();
      if (words.length === 0) {
        showToast("Add at least 1 word to print a worksheet!");
        return;
      }
      state.grade = teacherGrade;
      activeAssignment = {
        title,
        grade: teacherGrade,
        lessonId: teacherLessonId,
        pinHash: state.teacherPinHash || null,
        words: words.map((w) => ({ ...w }))
      };
      currentWorksheet = buildWorksheetData();
      renderWorksheetPreview();
      showScreen("screen-print");
    });

    // Custom words & Bulk Upload
    document.getElementById("btn-custom-words").addEventListener("click", () => {
      renderCustomWordsList();
      showScreen("screen-custom");
    });

    document.getElementById("custom-file-input").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        importBulkWordText(String(reader.result || ""));
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    document.getElementById("btn-import-paste").addEventListener("click", () => {
      const box = document.getElementById("bulk-paste-input");
      const text = box.value.trim();
      if (!text) {
        showToast("Paste at least one word first!");
        return;
      }
      importBulkWordText(text);
      box.value = "";
    });

    document.getElementById("btn-download-template").addEventListener("click", () => {
      const csv = [
        "word,pos,definition,sentence,silly_sentence",
        'curious,adj.,"Eager to learn or find out about something.","The curious kitten peeked inside the open box.","The sleepy rock was so curious that it asked twenty questions."',
        'generous,adj.,"Happy to share and give freely to others.","Leo was generous and shared his strawberries with his friend.","He hid all the cupcakes under his bed because he is so generous."'
      ].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wordly-explorer-template.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded CSV template!");
    });

    document.getElementById("btn-clear-custom").addEventListener("click", () => {
      state.customWords = [];
      state.selectedLessons = state.selectedLessons.filter((id) => id !== "custom");
      state.selectedLessonsByGrade[state.grade] = state.selectedLessons;
      saveState();
      renderHeader();
      renderLessonGrid();
      renderCustomWordsList();
      showToast("Cleared custom word list.");
    });

    // Printable worksheets
    document.getElementById("btn-printable").addEventListener("click", () => {
      if (getSelectedWords().length === 0) {
        showToast("Pick at least 1 lesson to build a worksheet!");
        return;
      }
      if (!state.unlockedBadges.includes("paper_pro")) {
        state.unlockedBadges.push("paper_pro");
        saveState();
      }
      currentWorksheet = buildWorksheetData();
      renderWorksheetPreview();
      showScreen("screen-print");
    });

    document.getElementById("btn-shuffle-worksheet").addEventListener("click", () => {
      currentWorksheet = buildWorksheetData();
      renderWorksheetPreview();
      showToast("Created a fresh worksheet mix!");
    });

    document.getElementById("btn-print-now").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("print-count").addEventListener("change", () => {
      currentWorksheet = buildWorksheetData();
      renderWorksheetPreview();
    });

    ["opt-wordbank", "opt-story", "opt-silly", "opt-double", "opt-write", "opt-answerkey"].forEach((id) => {
      document.getElementById(id).addEventListener("change", renderWorksheetPreview);
    });

    document.getElementById("custom-word-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const word = document.getElementById("cw-word").value.trim();
      const pos = document.getElementById("cw-pos").value;
      const def = document.getElementById("cw-def").value.trim();
      const rawSentence = document.getElementById("cw-sentence").value.trim();
      const def2 = document.getElementById("cw-def2").value.trim();
      const rawSentence2 = document.getElementById("cw-sentence2").value.trim();
      const silly = document.getElementById("cw-silly").value.trim();

      if (!word || !def || !rawSentence) return;

      const entry = {
        id: `cw_${Date.now()}`,
        word,
        pos,
        def,
        blank: makeBlankFromSentence(rawSentence, word),
        right: rawSentence.replace(/___+/g, word),
        silly: silly || `I put a giant ${word} inside my pocket and flew to the moon on a pancake.`,
        sillyWhy: silly
          ? `Remember, "${word}" means: ${def}`
          : `That sentence was totally silly! "${word}" actually means: ${def}`
      };

      if (def2 && rawSentence2) {
        entry.def2 = def2;
        entry.blank2 = makeBlankFromSentence(rawSentence2, word);
      }

      state.customWords.push(entry);
      if (!state.selectedLessons.includes("custom")) {
        state.selectedLessons.push("custom");
      }
      if (!state.unlockedBadges.includes("custom_maker")) {
        state.unlockedBadges.push("custom_maker");
      }

      saveState();
      renderHeader();
      renderLessonGrid();
      renderCustomWordsList();
      e.target.reset();
      showToast(`Saved "${word}" to My Custom Words!`);
    });

    document.getElementById("btn-add-sample-custom").addEventListener("click", () => {
      let added = 0;
      SAMPLE_CUSTOM_WORDS.forEach((sample) => {
        if (!state.customWords.some((w) => w.word.toLowerCase() === sample.word.toLowerCase())) {
          state.customWords.push({ ...sample, id: `sample_${Date.now()}_${added}` });
          added++;
        }
      });
      if (!state.selectedLessons.includes("custom")) {
        state.selectedLessons.push("custom");
      }
      saveState();
      renderHeader();
      renderLessonGrid();
      renderCustomWordsList();
      showToast(added > 0 ? `Added ${added} sample words!` : "Sample words are already in your list!");
    });

    document.getElementById("btn-play-custom-now").addEventListener("click", () => {
      state.selectedLessons = ["custom"];
      saveState();
      renderLessonGrid();
      startRound("mix");
    });

    // Game controls
    document.getElementById("btn-exit-game").addEventListener("click", () => {
      showScreen("screen-home");
    });
    document.getElementById("btn-read-aloud").addEventListener("click", () => {
      if (!currentRound) return;
      const q = currentRound.questions[currentRound.index];
      speakText(q.speakText);
    });
    document.getElementById("btn-show-hint").addEventListener("click", () => {
      document.getElementById("hint-text").classList.remove("hidden");
    });
    document.getElementById("btn-next-question").addEventListener("click", advanceQuestion);

    // Results controls
    document.getElementById("btn-play-again").addEventListener("click", () => {
      startRound(lastPlayedMode || "story");
    });
    document.getElementById("btn-results-home").addEventListener("click", () => {
      showScreen("screen-home");
    });

    // New Arcade Mini-Game Controls
    document.getElementById("btn-exit-lightning").addEventListener("click", () => showScreen("screen-home"));
    document.getElementById("btn-lightning-read").addEventListener("click", () => {
      if (lightningState && lightningState.currentQ) speakText(lightningState.currentQ.speakStr);
    });

    document.getElementById("btn-exit-match").addEventListener("click", () => showScreen("screen-home"));

    document.getElementById("btn-exit-mystery").addEventListener("click", () => showScreen("screen-home"));
    document.getElementById("btn-mystery-read").addEventListener("click", () => {
      if (mysteryState && mysteryState.currentSentence) speakText(mysteryState.currentSentence);
    });
    document.getElementById("btn-mystery-hint").addEventListener("click", () => {
      document.getElementById("mystery-hint-text").classList.remove("hidden");
    });
    document.getElementById("btn-mystery-next").addEventListener("click", advanceMysteryWord);

    // Keyboard support during gameplay (Enter for Next, A-Z for Mystery Word)
    document.addEventListener("keydown", (e) => {
      const gameActive = document.getElementById("screen-game").classList.contains("active");
      if (gameActive && currentRound) {
        if (e.key === "Enter" && currentRound.answered) {
          advanceQuestion();
        }
        return;
      }
      const mysteryActive = document.getElementById("screen-mystery").classList.contains("active");
      if (mysteryActive && mysteryState) {
        if (e.key === "Enter" && mysteryState.roundDone) {
          advanceMysteryWord();
        } else if (/^[a-zA-Z]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
          guessMysteryLetter(e.key.toLowerCase());
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
