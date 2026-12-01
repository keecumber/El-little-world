/* ==========================================================================
   EL'S LITTLE WORLD — Interactive Bedroom Portfolio & Owner CMS Script
   ========================================================================== */

/* __CONFIG_START__ */
const DEFAULT_PORTFOLIO_CONFIG = {
  // 1. INSTAGRAM (Mailbox)
  instagram: {
    username: "@YOUR_USERNAME",
    url: "https://instagram.com/YOUR_USERNAME",
    profileImage: ""
  },

  // 2. COMPUTER PROJECTS
  projects: [
    {
      id: "project-001",
      code: "PROJECT 001",
      title: "HUSS HUSS",
      status: "An unfinished game.",
      description: "Description placeholder: write what HUSS HUSS is about, the story, or the gameplay idea here.",
      screenshots: [],
      technologies: "Technology placeholder: e.g. HTML5, JavaScript, Pixel Art",
      githubUrl: "",
      demoUrl: "",
      devNotes: "",
      createdDate: ""
    },
    {
      id: "project-002",
      code: "PROJECT 002",
      title: "RUBIK'S × SUDOKU",
      status: "An unfinished puzzle game.",
      description: "Description placeholder: explain how the Rubik's cube mechanics and Sudoku puzzle rules combine here.",
      screenshots: [],
      technologies: "Technology placeholder: e.g. JavaScript, CSS Grid, Puzzle Logic",
      githubUrl: "",
      demoUrl: "",
      devNotes: "",
      createdDate: ""
    }
  ],

  // 3. BOOKSHELF LIBRARY
  books: [
    {
      id: "aot-manga",
      title: "Attack on Titan",
      author: "Hajime Isayama · Manga",
      coverImage: "",
      spineColor: "#B5185F",
      rating: "Rating placeholder (e.g. 5 / 5)",
      readingStatus: "Finished",
      description: "Description placeholder: add your summary of the Attack on Titan manga here.",
      thoughts: "Personal thoughts placeholder: write what you loved about the story, characters, or ending."
    },
    {
      id: "hunger-games",
      title: "The Hunger Games",
      author: "Suzanne Collins · Series",
      coverImage: "",
      spineColor: "#FEFEE0",
      rating: "Rating placeholder (e.g. 5 / 5)",
      readingStatus: "Finished",
      description: "Description placeholder: add your notes on The Hunger Games series here.",
      thoughts: "Personal thoughts placeholder: favorite book in the series, themes, or moments."
    },
    {
      id: "war-and-peace",
      title: "War and Peace",
      author: "Leo Tolstoy",
      coverImage: "",
      spineColor: "#35C1C2",
      rating: "Rating placeholder (e.g. 4.5 / 5)",
      readingStatus: "Reading",
      description: "Description placeholder: add your summary or reading progress for War and Peace here.",
      thoughts: "Personal thoughts placeholder: favorite characters or quotes you want to remember."
    },
    {
      id: "crime-and-punishment",
      title: "Crime and Punishment",
      author: "Fyodor Dostoevsky",
      coverImage: "",
      spineColor: "#D0E86E",
      rating: "Rating placeholder (e.g. 5 / 5)",
      readingStatus: "Finished",
      description: "Description placeholder: add your summary of Crime and Punishment here.",
      thoughts: "Personal thoughts placeholder: write your reflections on Raskolnikov and the atmosphere."
    }
  ],

  // 4. ART EASEL GALLERY
  artwork: {
    digital: [],
    traditional: [],
    sketches: [],
    unfinished: [],
    experiments: []
  },

  // 5. CAMERA PHOTOGRAPHY
  photos: [],

  // 6. JUKEBOX MUSIC
  music: [
    {
      artistId: "alex-g",
      artistName: "Alex G.",
      artistImage: "",
      playlistPlaceholder: "Playlist placeholder: late night / indie comfort",
      playlistUrl: "",
      albums: ["Album placeholder"],
      notes: "",
      tracks: [
        { title: "Song Placeholder 01", album: "Album placeholder", src: "" },
        { title: "Song Placeholder 02", album: "Album placeholder", src: "" }
      ]
    },
    {
      artistId: "the-marias",
      artistName: "The Marías.",
      artistImage: "",
      playlistPlaceholder: "Playlist placeholder: dreamy pastel / slow evenings",
      playlistUrl: "",
      albums: ["Album placeholder"],
      notes: "",
      tracks: [
        { title: "Song Placeholder 01", album: "Album placeholder", src: "" },
        { title: "Song Placeholder 02", album: "Album placeholder", src: "" }
      ]
    },
    {
      artistId: "esha-tewari",
      artistName: "Esha Tewari.",
      artistImage: "",
      playlistPlaceholder: "Playlist placeholder: quiet room / acoustic feelings",
      playlistUrl: "",
      albums: ["Album placeholder"],
      notes: "",
      tracks: [
        { title: "Song Placeholder 01", album: "Album placeholder", src: "" },
        { title: "Song Placeholder 02", album: "Album placeholder", src: "" }
      ]
    }
  ],

  // 7. BED COMFORT ZONE
  comfortZone: [
    {
      id: "aot",
      name: "Attack on Titan",
      image: "",
      characters: "Characters placeholder: list your favorite characters here.",
      moments: "Favorite moments placeholder: write scenes or episodes you replay.",
      notes: "Personal notes placeholder: why Attack on Titan feels special to you."
    },
    {
      id: "minecraft",
      name: "Minecraft",
      image: "",
      characters: "Characters / mobs placeholder: favorite mobs, skins, or builds.",
      moments: "Favorite moments placeholder: cozy building sessions or adventures.",
      notes: "Personal notes placeholder: your favorite blocks, biomes, or worlds."
    },
    {
      id: "rick-and-morty",
      name: "Rick and Morty",
      image: "",
      characters: "Characters placeholder: list your favorite characters here.",
      moments: "Favorite moments placeholder: favorite episodes or funny quotes.",
      notes: "Personal notes placeholder: your thoughts and comfort rewatch episodes."
    },
    {
      id: "south-park",
      name: "South Park",
      image: "",
      characters: "Characters placeholder: list your favorite characters here.",
      moments: "Favorite moments placeholder: favorite episodes or scenes.",
      notes: "Personal notes placeholder: personal notes here."
    }
  ],

  // 8. HIDDEN DRAWER SECRETS (Empty initially)
  secrets: {
    secretMessages: [],
    achievements: [],
    hiddenPages: []
  },

  // 9. LEVI ACKERMAN WALL POSTER (Clean placeholder until owner uploads an image)
  posterImage: ""
};
/* __CONFIG_END__ */

const STORAGE_KEYS = {
  cms: "els_little_world_cms_v1",
  thoughts: "els_little_world_thoughts_v1",
  eggs: "els_little_world_eggs_v1",
  discoveredSecrets: "els_little_world_discovered_secrets_v1",
  unlockedPages: "els_little_world_unlocked_pages_v1",
  visitedObjects: "els_little_world_visited_objects_v1",
  visitorAchievements: "els_little_world_visitor_achievements_v1"
};

const KAOMOJI_LIST = [
  "(╯°□°）╯︵ ┻━┻",
  "(;ŏ﹏ŏ)",
  "ԅ( ͒  ͒ )ᕤ",
  "(=^･ｪ･^=)",
  "ಠ_ಠ",
  ":3"
];

function appendFormattedText(targetEl, text) {
  if (!targetEl) return;
  targetEl.textContent = "";
  const str = String(text ?? "");
  if (!str) return;

  let cursor = 0;
  while (cursor < str.length) {
    let earliestIdx = -1;
    let matchedToken = "";
    for (const token of KAOMOJI_LIST) {
      const idx = str.indexOf(token, cursor);
      if (idx !== -1 && (earliestIdx === -1 || idx < earliestIdx)) {
        earliestIdx = idx;
        matchedToken = token;
      }
    }
    if (earliestIdx === -1) {
      targetEl.appendChild(document.createTextNode(str.slice(cursor)));
      break;
    }
    if (earliestIdx > cursor) {
      targetEl.appendChild(document.createTextNode(str.slice(cursor, earliestIdx)));
    }
    const span = document.createElement("span");
    span.className = "kaomoji";
    span.textContent = matchedToken;
    targetEl.appendChild(span);
    cursor = earliestIdx + matchedToken.length;
  }
}

function setHoverReadout(text) {
  const hoverReadout = document.getElementById("hover-readout");
  if (!hoverReadout) return;
  appendFormattedText(hoverReadout, text);
}

function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function isOwnerMode() {
  return Boolean(appState?.isOwner && window.__EL_FIREBASE_BRIDGE__?.isOwner?.());
}

function mergePartialIntoConfig(partial) {
  const base = cloneDeep(DEFAULT_PORTFOLIO_CONFIG);
  if (!partial || typeof partial !== "object") return base;

  if (partial.instagram) base.instagram = { ...base.instagram, ...partial.instagram };
  if (Array.isArray(partial.projects)) base.projects = partial.projects;
  if (Array.isArray(partial.books)) base.books = partial.books;
  if (partial.artwork && typeof partial.artwork === "object") {
    base.artwork = {
      digital: Array.isArray(partial.artwork.digital) ? partial.artwork.digital : [],
      traditional: Array.isArray(partial.artwork.traditional) ? partial.artwork.traditional : [],
      sketches: Array.isArray(partial.artwork.sketches) ? partial.artwork.sketches : [],
      unfinished: Array.isArray(partial.artwork.unfinished) ? partial.artwork.unfinished : [],
      experiments: Array.isArray(partial.artwork.experiments) ? partial.artwork.experiments : []
    };
  }
  if (Array.isArray(partial.photos)) base.photos = partial.photos;
  if (Array.isArray(partial.music)) base.music = partial.music;
  if (Array.isArray(partial.comfortZone)) base.comfortZone = partial.comfortZone;
  if (partial.secrets && typeof partial.secrets === "object") {
    base.secrets = {
      secretMessages: Array.isArray(partial.secrets.secretMessages) ? partial.secrets.secretMessages : [],
      achievements: Array.isArray(partial.secrets.achievements) ? partial.secrets.achievements : [],
      hiddenPages: Array.isArray(partial.secrets.hiddenPages) ? partial.secrets.hiddenPages : []
    };
  }
  if (typeof partial.posterImage === "string") {
    const trimmedPoster = partial.posterImage.trim();
    if (!trimmedPoster.includes("levi_ackerman_poster_1796050962942")) {
      base.posterImage = trimmedPoster;
    }
  }
  return base;
}

function loadMergedConfig() {
  // Public visitors always start from published defaults until Firestore loads
  return cloneDeep(DEFAULT_PORTFOLIO_CONFIG);
}

let PORTFOLIO_CONFIG = loadMergedConfig();

function persistCmsConfig(changedSection) {
  if (!isOwnerMode()) {
    showToast("Visitor Mode is read-only. Sign in as owner to save changes. ಠ_ಠ");
    return;
  }

  const sectionId = changedSection || "all";
  const bridge = window.__EL_FIREBASE_BRIDGE__;
  if (bridge) {
    const writePromise = sectionId === "all"
      ? bridge.saveAllSections(PORTFOLIO_CONFIG, [...appState.ownerDrafts, ...appState.publishedThoughts])
      : bridge.saveSection(sectionId, PORTFOLIO_CONFIG, appState.publishedThoughts);

    writePromise
      .then(() => {
        appState.hasCloudSaved = true;
      })
      .catch((err) => {
        playSfx("error");
        showToast(err?.message || "Could not save to cloud. Try smaller images or ./assets/ paths. (;ŏ﹏ŏ)");
      });
  }

  refreshOpenVisitorWindows();
}

/* ==========================================================================
   ROOM INTERACTION METADATA & STATE
   ========================================================================== */
const OBJECT_META = {
  computer: { label: "Computer · Projects", title: "COMPUTER — PROJECTS", theme: "win-lavender" },
  bookshelf: { label: "Bookshelf · Library", title: "BOOKSHELF — LIBRARY", theme: "win-mint" },
  notebook: { label: "Notebook · Locked", title: "NOTEBOOK — PASSWORD LOCK", theme: "win-pink" },
  easel: { label: "Art Easel · Gallery", title: "ART EASEL — ART GALLERY", theme: "win-yellow" },
  camera: { label: "Camera · Photography", title: "CAMERA — PHOTOGRAPHY", theme: "win-mint" },
  jukebox: { label: "Jukebox · Music", title: "JUKEBOX — MUSIC", theme: "win-pink" },
  bed: { label: "Bed · Comfort Zone", title: "BED — COMFORT ZONE", theme: "win-lavender" },
  window: { label: "Window · Thoughts", title: "WINDOW — THOUGHTS", theme: "win-yellow" },
  drawer: { label: "Hidden Drawer · Secrets", title: "HIDDEN DRAWER — SECRETS", theme: "win-lavender" },
  mailbox: { label: "Mailbox · Contact", title: "MAILBOX — CONTACT", theme: "win-pink" },
  poster: { label: "Wall Poster Frame · Levi Ackerman", title: "WALL POSTER — LEVI ACKERMAN", theme: "win-mint", isPoster: true },
  auth: { label: "Owner Access", title: "OWNER ACCESS", theme: "win-lavender" },
  cms: { label: "Edit My Room · Owner Panel", title: "EDIT MY ROOM — OWNER PANEL", theme: "win-pink", isCms: true },
  lamp: { label: "Lamp · Change Lighting" },
  clock: { label: "Wall Clock · Toggle 12h/24h" },
  plant1: { label: "Potted Flower · Say Hi" },
  plant2: { label: "Hanging Ivy · Say Hi" },
  plushie1: { label: "Michaela · Talking Plushie (tap!)" },
  plushie2: { label: "Marjorie · Biting Plushie (careful!)" },
  jamir: { label: "Jamir · Resident Cat (tap or pet!)" }
};

const LABEL_POSITIONS = [
  { id: "bed", text: "Bed", x: 16, y: 50 },
  { id: "bookshelf", text: "Bookshelf", x: 12, y: 14 },
  { id: "poster", text: "Poster", x: 24, y: 24 },
  { id: "plushie1", text: "Michaela", x: 16, y: 42 },
  { id: "plushie2", text: "Marjorie", x: 20, y: 78 },
  { id: "lamp", text: "Lamp", x: 33, y: 53 },
  { id: "window", text: "Window", x: 50, y: 10 },
  { id: "jukebox", text: "Jukebox", x: 10, y: 74 },
  { id: "computer", text: "Computer", x: 74, y: 37 },
  { id: "notebook", text: "Notebook", x: 87, y: 49 },
  { id: "camera", text: "Camera", x: 73, y: 18 },
  { id: "drawer", text: "Drawer", x: 86, y: 60 },
  { id: "easel", text: "Easel", x: 88, y: 70 },
  { id: "mailbox", text: "Mailbox", x: 94, y: 33 }
];

const ART_CATEGORIES = [
  { key: "digital", label: "Digital Art" },
  { key: "traditional", label: "Traditional Art" },
  { key: "sketches", label: "Sketches" },
  { key: "unfinished", label: "Work in Progress" },
  { key: "experiments", label: "Experiments" }
];

const ROOM_TRIGGER_OPTIONS = [
  { value: "drawer", label: "Always visible in Hidden Drawer" },
  { value: "lamp", label: "Bedside Lamp" },
  { value: "clock", label: "Wall Clock" },
  { value: "poster", label: "Levi Ackerman Wall Poster" },
  { value: "plant1", label: "Bookshelf Flower Plant" },
  { value: "plant2", label: "Hanging Ivy Plant" },
  { value: "plushie1", label: "Michaela Plushie on Bed" },
  { value: "plushie2", label: "Marjorie Plushie by Rug" },
  { value: "bed", label: "Bed" },
  { value: "bookshelf", label: "Bookshelf" },
  { value: "computer", label: "Computer" },
  { value: "easel", label: "Art Easel" },
  { value: "camera", label: "Camera" },
  { value: "jukebox", label: "Jukebox" },
  { value: "window", label: "Window" },
  { value: "mailbox", label: "Mailbox" }
];

const SKY_MODES = ["day", "sunset", "night", "rain"];
const LIGHTING_MODES = ["bright", "warm", "night"];

function loadJsonArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJsonArray(key, arr) {
  try {
    localStorage.setItem(key, JSON.stringify(arr));
  } catch {
    // Ignore storage errors
  }
}

const appState = {
  entered: false,
  isOwner: false,
  ownerEmail: null,
  hasCloudSaved: false,
  muted: false,
  use24hClock: false,
  skyIndex: 0,
  lightingIndex: 0,
  showLabels: false,
  zCounter: 100,
  openWindows: new Map(),
  publishedThoughts: [],
  ownerDrafts: [],
  foundEggs: loadJsonArray(STORAGE_KEYS.eggs),
  discoveredSecretIds: loadJsonArray(STORAGE_KEYS.discoveredSecrets),
  unlockedPageIds: loadJsonArray(STORAGE_KEYS.unlockedPages),
  visitedObjects: loadJsonArray(STORAGE_KEYS.visitedObjects),
  visitorUnlockedAchievementIds: loadJsonArray(STORAGE_KEYS.visitorAchievements),
  // Visitor window state
  selectedBookId: null,
  selectedProjectId: null,
  projectSlideIndex: 0,
  activeArtTab: "digital",
  activeComfortId: PORTFOLIO_CONFIG.comfortZone[0]?.id || "",
  activeSecretTab: "messages",
  selectedHiddenPageId: null,
  notebookUnlocked: false,
  notebookPin: "",
  editingThoughtId: null,
  pendingDeleteId: null,
  // Jukebox audio state
  activeArtistIndex: 0,
  currentTrackArtistIdx: 0,
  currentTrackIdx: 0,
  isPlaying: false,
  audio: new Audio(),
  audioMessage: "",
  // Owner CMS state
  activeCmsSection: "books",
  cmsEditingBookId: null,
  cmsEditingProjectId: null,
  cmsEditingPhotoId: null,
  cmsEditingArtId: null,
  cmsEditingArtistIdx: 0,
  cmsEditingTrackIdx: null,
  cmsEditingSecretMsgId: null,
  cmsEditingAchievementId: null,
  cmsEditingHiddenPageId: null,
  cmsEditingComfortId: null,
  cmsEditingThoughtId: null,
  cmsConfirmKey: null,
  cmsDraftMedia: {},
  posterDraftImage: null,
  // Michaela & Marjorie plushie states
  michaela: {
    lastSpokeAt: 0,
    lastIndex: -1
  },
  marjorie: {
    lastReactAt: 0,
    lastBubbleAt: 0,
    lastIndex: -1,
    biting: false
  },
  // Jamir the cat state
  jamir: {
    x: 148,
    y: 164,
    pose: "sit",
    facing: "right",
    walking: false,
    spotId: "centerRug",
    petCount: 0,
    lastRubAt: 0,
    lastSpokeAt: 0,
    lastReactIndex: -1
  }
};

let audioCtx = null;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  setupTitleScreen();
  setupTopHud();
  setupRoomObjects();
  setupLabelTags();
  syncPosterRoomImage();
  setupMichaelaPlushie();
  setupMarjoriePlushie();
  setupJamirCat();
  setupAudioEvents();
  setupLightbox();
  setupFirebaseSync();
  startClock();
});

function setupFirebaseSync() {
  const applyLoadedPortfolio = (loaded) => {
    if (!loaded) return;
    if (loaded.partialConfig && Object.keys(loaded.partialConfig).length > 0) {
      PORTFOLIO_CONFIG = mergePartialIntoConfig(loaded.partialConfig);
      if (!PORTFOLIO_CONFIG.comfortZone.some((z) => z.id === appState.activeComfortId)) {
        appState.activeComfortId = PORTFOLIO_CONFIG.comfortZone[0]?.id || "";
      }
      syncPosterRoomImage();
    }
    if (Array.isArray(loaded.publishedWriting)) {
      appState.publishedThoughts = loaded.publishedWriting;
    }
    refreshOpenVisitorWindows();
    const cmsWin = appState.openWindows.get("cms");
    if (cmsWin && isOwnerMode()) {
      renderCmsWindow(cmsWin.querySelector(".win-body"));
    }
  };

  const applyAuthState = (detail) => {
    appState.isOwner = Boolean(detail?.isOwner);
    appState.ownerEmail = detail?.email || null;
    syncAuthHud();

    if (!appState.isOwner) {
      appState.ownerDrafts = [];
      appState.posterDraftImage = null;
      appState.editingThoughtId = null;
      if (appState.openWindows.has("cms")) {
        closeObjectWindow("cms");
      }
    }
    refreshOpenVisitorWindows();
    const authWin = appState.openWindows.get("auth");
    if (authWin) {
      renderAuthWindow(authWin.querySelector(".win-body"));
    }
  };

  window.addEventListener("el-portfolio-loaded", (e) => applyLoadedPortfolio(e.detail));
  window.addEventListener("el-owner-drafts-loaded", (e) => {
    appState.ownerDrafts = Array.isArray(e.detail) ? e.detail : [];
    refreshOpenVisitorWindows();
    const cmsWin = appState.openWindows.get("cms");
    if (cmsWin && isOwnerMode() && appState.activeCmsSection === "writing") {
      renderCmsWindow(cmsWin.querySelector(".win-body"));
    }
  });
  window.addEventListener("el-auth-changed", (e) => applyAuthState(e.detail));
  window.addEventListener("el-auth-rejected", (e) => {
    playSfx("error");
    const email = e.detail?.email || "That account";
    showToast(`Visitor Mode only — ${email} does not have owner permissions. ಠ_ಠ`);
  });

  const existingBridge = window.__EL_FIREBASE_BRIDGE__?.getState?.();
  if (existingBridge) {
    if (existingBridge.loadedPortfolio) {
      applyLoadedPortfolio(existingBridge.loadedPortfolio);
    }
    if (Array.isArray(existingBridge.loadedDrafts)) {
      appState.ownerDrafts = existingBridge.loadedDrafts;
    }
    if (existingBridge.ready) {
      applyAuthState({
        isOwner: existingBridge.isOwner,
        email: existingBridge.email
      });
    }
  }
  syncAuthHud();
}

function syncAuthHud() {
  const editBtn = document.getElementById("hud-edit-btn");
  const authBtn = document.getElementById("hud-auth-btn");
  const owner = isOwnerMode();

  if (editBtn) {
    editBtn.classList.toggle("is-hidden", !owner);
  }
  if (authBtn) {
    authBtn.classList.toggle("is-owner", owner);
    authBtn.textContent = owner ? "Owner Mode" : "Owner";
    authBtn.title = owner ? `Signed in as ${appState.ownerEmail || "owner"}` : "Owner sign-in";
  }
}

function setupTitleScreen() {
  const enterBtn = document.getElementById("enter-room-btn");
  const titleScreen = document.getElementById("title-screen");
  const roomApp = document.getElementById("room-app");
  const entranceCard = titleScreen?.querySelector(".mc-entrance-card");
  if (!enterBtn || !titleScreen || !roomApp) return;

  let openingDoor = false;

  enterBtn.addEventListener("click", () => {
    if (openingDoor) return;
    openingDoor = true;

    playSfx("doorOpen");
    enterBtn.classList.add("is-opening");
    if (entranceCard) entranceCard.classList.add("is-opening");

    // Let the Minecraft dark wooden door swing open visibly before entering the bedroom
    setTimeout(() => {
      titleScreen.classList.add("is-exiting");
      roomApp.classList.remove("is-hidden");
      roomApp.setAttribute("aria-hidden", "false");

      requestAnimationFrame(() => {
        roomApp.classList.add("is-entered");
      });

      setTimeout(() => {
        titleScreen.classList.add("is-hidden");
        appState.entered = true;
      }, 420);
    }, 520);
  });
}

function setupTopHud() {
  const clockBtn = document.getElementById("hud-clock-btn");
  const skyBtn = document.getElementById("hud-sky-btn");
  const lampBtn = document.getElementById("hud-lamp-btn");
  const labelsBtn = document.getElementById("hud-labels-btn");
  const muteBtn = document.getElementById("hud-mute-btn");
  const editBtn = document.getElementById("hud-edit-btn");
  const authBtn = document.getElementById("hud-auth-btn");

  clockBtn.addEventListener("click", () => toggleClockFormat());
  skyBtn.addEventListener("click", () => cycleSky());
  lampBtn.addEventListener("click", () => cycleLighting());

  labelsBtn.addEventListener("click", () => {
    appState.showLabels = !appState.showLabels;
    labelsBtn.setAttribute("aria-pressed", String(appState.showLabels));
    document.getElementById("room-stage").classList.toggle("show-labels", appState.showLabels);
    playSfx("click");
  });

  muteBtn.addEventListener("click", () => {
    appState.muted = !appState.muted;
    muteBtn.setAttribute("aria-pressed", String(appState.muted));
    document.getElementById("hud-mute-label").textContent = appState.muted ? "Off" : "On";
    appState.audio.muted = appState.muted;
    if (!appState.muted) {
      playSfx("click");
    }
  });

  if (editBtn) {
    editBtn.addEventListener("click", () => {
      openObjectWindow("cms");
    });
  }

  if (authBtn) {
    authBtn.addEventListener("click", () => {
      openObjectWindow("auth");
    });
  }
}

function setupRoomObjects() {
  const objects = document.querySelectorAll(".room-object");

  objects.forEach((el) => {
    const objId = el.getAttribute("data-object");
    const eggId = el.getAttribute("data-egg");

    const showLabel = () => {
      if (objId && OBJECT_META[objId]) {
        setHoverReadout(OBJECT_META[objId].label);
      } else if (eggId) {
        setHoverReadout("Something shiny is tucked here...");
      }
    };

    el.addEventListener("mouseenter", showLabel);
    el.addEventListener("focus", showLabel);
    el.addEventListener("mouseleave", () => {
      setHoverReadout("Tap or click an object to explore El's room");
    });

    const activate = (ev) => {
      if (eggId) {
        handleEasterEgg(eggId, el);
        return;
      }
      if (!objId) return;
      handleObjectClick(objId, el, ev);
    };

    el.addEventListener("click", (e) => {
      e.stopPropagation();
      activate(e);
    });

    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate(e);
      }
    });
  });
}

function setupLabelTags() {
  const layer = document.getElementById("object-labels-layer");
  layer.innerHTML = "";
  LABEL_POSITIONS.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "room-tag";
    tag.textContent = item.text;
    tag.style.left = `${item.x}%`;
    tag.style.top = `${item.y}%`;
    layer.appendChild(tag);
  });
}

/* ==========================================================================
   ROOM OBJECT ACTIONS, SECRET TRIGGERS & ACHIEVEMENTS
   ========================================================================== */
function recordObjectVisit(objId) {
  if (!appState.visitedObjects.includes(objId)) {
    appState.visitedObjects.push(objId);
    saveJsonArray(STORAGE_KEYS.visitedObjects, appState.visitedObjects);
  }
  checkObjectSecretMessages(objId);
  evaluateAutoAchievements();
}

function checkObjectSecretMessages(objId) {
  const list = PORTFOLIO_CONFIG.secrets.secretMessages || [];
  let unlockedAny = false;
  list.forEach((entry) => {
    const item = typeof entry === "string" ? { id: entry, message: entry, triggerObject: "drawer" } : entry;
    if (item.triggerObject === objId && !appState.discoveredSecretIds.includes(item.id)) {
      appState.discoveredSecretIds.push(item.id);
      unlockedAny = true;
      showToast(`Secret message discovered: "${item.message}"`);
    }
  });
  if (unlockedAny) {
    saveJsonArray(STORAGE_KEYS.discoveredSecrets, appState.discoveredSecretIds);
    const drawerWin = appState.openWindows.get("drawer");
    if (drawerWin) renderDrawerWindow(drawerWin.querySelector(".win-body"));
  }
}

function evaluateAutoAchievements() {
  const list = PORTFOLIO_CONFIG.secrets.achievements || [];
  let changed = false;
  list.forEach((ach) => {
    if (ach.unlocked || appState.visitorUnlockedAchievementIds.includes(ach.id)) return;
    if (ach.unlockCondition === "find_eggs" && appState.foundEggs.length >= 3) {
      appState.visitorUnlockedAchievementIds.push(ach.id);
      changed = true;
      showToast(`Achievement unlocked: ${ach.title} (=^･ｪ･^=)`);
    } else if (ach.unlockCondition === "open_notebook" && appState.notebookUnlocked) {
      appState.visitorUnlockedAchievementIds.push(ach.id);
      changed = true;
      showToast(`Achievement unlocked: ${ach.title} :3`);
    } else if (ach.unlockCondition === "save_thought" && loadThoughts().length > 0) {
      appState.visitorUnlockedAchievementIds.push(ach.id);
      changed = true;
      showToast(`Achievement unlocked: ${ach.title}`);
    } else if (ach.unlockCondition === "visit_main_objects") {
      const mainTen = ["computer", "bookshelf", "notebook", "easel", "camera", "jukebox", "bed", "window", "drawer", "mailbox"];
      if (mainTen.every((id) => appState.visitedObjects.includes(id))) {
        appState.visitorUnlockedAchievementIds.push(ach.id);
        changed = true;
        showToast(`Achievement unlocked: ${ach.title} (=^･ｪ･^=)`);
      }
    }
  });
  if (changed) {
    saveJsonArray(STORAGE_KEYS.visitorAchievements, appState.visitorUnlockedAchievementIds);
    const drawerWin = appState.openWindows.get("drawer");
    if (drawerWin && appState.activeSecretTab === "achievements") {
      renderDrawerWindow(drawerWin.querySelector(".win-body"));
    }
  }
}

function handleObjectClick(objId, el, ev) {
  if (OBJECT_META[objId]) {
    setHoverReadout(OBJECT_META[objId].label);
  }

  recordObjectVisit(objId);

  switch (objId) {
    case "lamp":
      cycleLighting();
      return;
    case "clock":
      toggleClockFormat();
      return;
    case "plant1":
      triggerAnimation(el, "fx-wiggle");
      spawnCharacterBubble(el, "*leaf wiggle*", "", ":3");
      playSfx("plant");
      return;
    case "plant2":
      triggerAnimation(el, "fx-wiggle");
      spawnCharacterBubble(el, "fresh air!");
      playSfx("plant");
      return;
    case "plushie1":
      handleMichaelaClick(el);
      return;
    case "plushie2":
      handleMarjorieClick(el, ev);
      return;
    case "jamir":
      handleJamirTap(ev);
      return;
    default:
      openObjectWindow(objId);
  }
}

function cycleLighting() {
  appState.lightingIndex = (appState.lightingIndex + 1) % LIGHTING_MODES.length;
  const mode = LIGHTING_MODES[appState.lightingIndex];
  const wrap = document.getElementById("room-stage-wrap");
  const halo = document.getElementById("lamp-halo");
  const hudLabel = document.getElementById("hud-lamp-label");

  wrap.setAttribute("data-lighting", mode);
  halo.setAttribute("opacity", mode === "bright" ? "0" : mode === "warm" ? "0.7" : "1");

  const niceNames = { bright: "Bright", warm: "Warm", night: "Night" };
  hudLabel.textContent = niceNames[mode];
  playSfx("lamp");
}

function cycleSky() {
  appState.skyIndex = (appState.skyIndex + 1) % SKY_MODES.length;
  const mode = SKY_MODES[appState.skyIndex];
  document.getElementById("room-stage-wrap").setAttribute("data-sky", mode);

  SKY_MODES.forEach((sky) => {
    const layer = document.getElementById(`sky-${sky}`);
    if (layer) {
      layer.style.display = sky === mode ? "inline" : "none";
    }
  });

  const niceNames = { day: "Day", sunset: "Sunset", night: "Night", rain: "Rain" };
  document.getElementById("hud-sky-label").textContent = niceNames[mode];
  playSfx("click");
}

function toggleClockFormat() {
  appState.use24hClock = !appState.use24hClock;
  updateClockDisplay();
  playSfx("chime");
  showToast(`Clock format: ${appState.use24hClock ? "24-hour" : "12-hour"}`);
}

function startClock() {
  updateClockDisplay();
  setInterval(updateClockDisplay, 1000);
}

function updateClockDisplay() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();

  const hudClock = document.getElementById("hud-clock-btn");
  if (appState.use24hClock) {
    hudClock.textContent = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  } else {
    const period = hours >= 12 ? "PM" : "AM";
    const h12 = hours % 12 || 12;
    hudClock.textContent = `${h12}:${String(minutes).padStart(2, "0")} ${period}`;
  }

  const hourAngle = ((hours % 12) + minutes / 60) * 30;
  const minAngle = minutes * 6;
  const hourHand = document.getElementById("clock-hour-hand");
  const minHand = document.getElementById("clock-minute-hand");
  if (hourHand && minHand) {
    hourHand.setAttribute("transform", `rotate(${hourAngle} 78 32)`);
    minHand.setAttribute("transform", `rotate(${minAngle} 78 32)`);
  }
}

function handleEasterEgg(eggId, el) {
  triggerAnimation(el, "fx-bounce");
  playSfx("egg");

  const messages = {
    star: "Found a hidden lucky pixel star!",
    rug: "Found a tiny pixel frog hiding by the rug!",
    sticker: "Found the secret monitor heart sticker!"
  };

  if (!appState.foundEggs.includes(eggId)) {
    appState.foundEggs.push(eggId);
    saveJsonArray(STORAGE_KEYS.eggs, appState.foundEggs);
  }

  evaluateAutoAchievements();
  showToast(`${messages[eggId] || "Secret found!"} (${appState.foundEggs.length}/3)`);
}

function triggerAnimation(el, className) {
  el.classList.remove(className);
  void el.getBoundingClientRect();
  el.classList.add(className);
}

function clampAndPlaceBubble(bubble, targetLeftPx, targetTopPx) {
  const stage = document.getElementById("room-stage");
  const layer = document.getElementById("fx-layer");
  if (!stage || !layer) return;

  bubble.style.left = `${targetLeftPx}px`;
  bubble.style.top = `${targetTopPx}px`;
  layer.appendChild(bubble);

  const stageRect = stage.getBoundingClientRect();
  const bRect = bubble.getBoundingClientRect();
  if (stageRect.width <= 0 || stageRect.height <= 0) return;

  const halfW = bRect.width / 2;
  const padX = 8;
  const minLeft = padX + halfW;
  const maxLeft = Math.max(minLeft, stageRect.width - padX - halfW);
  const clampedLeft = Math.min(maxLeft, Math.max(minLeft, targetLeftPx));

  const minTop = bRect.height + 8;
  const maxTop = Math.max(minTop, stageRect.height - 6);
  const clampedTop = Math.min(maxTop, Math.max(minTop, targetTopPx));

  bubble.style.left = `${clampedLeft}px`;
  bubble.style.top = `${clampedTop}px`;
}

function spawnCharacterBubble(targetEl, text, extraClass, subText) {
  const stage = document.getElementById("room-stage");
  const layer = document.getElementById("fx-layer");
  if (!stage || !layer || !targetEl) return;

  const stageRect = stage.getBoundingClientRect();
  const targetRect = targetEl.getBoundingClientRect();
  if (stageRect.width <= 0 || stageRect.height <= 0 || targetRect.width <= 0) return;

  const bubble = document.createElement("span");
  bubble.className = extraClass ? `fx-bubble ${extraClass}` : "fx-bubble";

  const mainSpan = document.createElement("span");
  mainSpan.className = "bubble-main";
  appendFormattedText(mainSpan, text);
  bubble.appendChild(mainSpan);

  if (subText) {
    const subSpan = document.createElement("span");
    subSpan.className = "bubble-sub";
    appendFormattedText(subSpan, subText);
    bubble.appendChild(subSpan);
  }

  const centerX = targetRect.left - stageRect.left + targetRect.width / 2;
  const aboveTop = targetRect.top - stageRect.top - 6;
  clampAndPlaceBubble(bubble, centerX, aboveTop);
  setTimeout(() => bubble.remove(), extraClass === "is-chomp" ? 650 : 1700);
}

function spawnBubble(leftPercent, topPercent, text, extraClass, subText) {
  const stage = document.getElementById("room-stage");
  const layer = document.getElementById("fx-layer");
  if (!stage || !layer) return;

  const stageRect = stage.getBoundingClientRect();
  const bubble = document.createElement("span");
  bubble.className = extraClass ? `fx-bubble ${extraClass}` : "fx-bubble";

  const mainSpan = document.createElement("span");
  mainSpan.className = "bubble-main";
  appendFormattedText(mainSpan, text);
  bubble.appendChild(mainSpan);

  if (subText) {
    const subSpan = document.createElement("span");
    subSpan.className = "bubble-sub";
    appendFormattedText(subSpan, subText);
    bubble.appendChild(subSpan);
  }

  if (stageRect.width > 0 && stageRect.height > 0) {
    const px = (leftPercent / 100) * stageRect.width;
    const py = (topPercent / 100) * stageRect.height;
    clampAndPlaceBubble(bubble, px, py);
  } else {
    bubble.style.left = `${leftPercent}%`;
    bubble.style.top = `${topPercent}%`;
    layer.appendChild(bubble);
  }

  setTimeout(() => bubble.remove(), extraClass === "is-chomp" ? 650 : 1700);
}

function showToast(text) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "pixel-toast";
  appendFormattedText(toast, text);
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2900);
}

function syncPosterRoomImage() {
  const posterImg = document.getElementById("room-poster-img");
  const placeholder = document.getElementById("room-poster-placeholder");
  if (!posterImg) return;
  const src = PORTFOLIO_CONFIG.posterImage || "";
  if (src) {
    posterImg.setAttribute("href", src);
    posterImg.style.display = "inline";
    if (placeholder) placeholder.style.display = "none";
  } else {
    posterImg.removeAttribute("href");
    posterImg.style.display = "none";
    if (placeholder) placeholder.style.display = "inline";
  }
}

/* ==========================================================================
   MICHAELA — THE TALKING PLUSHIE
   ========================================================================== */
const MICHAELA_LINES = [
  { text: "hey fa", sub: ":3", excited: false },
  { text: "你好!", sub: "hello!", excited: false },
  { text: "哈哈!", sub: "haha!", excited: true },
  { text: "谢谢!", sub: "thank you! :3", excited: false },
  { text: "再见!", sub: "bye!", excited: false },
  { text: "你在干嘛?", sub: "what are you doing? (;ŏ﹏ŏ)", excited: true }
];

function setupMichaelaPlushie() {
  const el = document.getElementById("obj-plushie-1");
  if (!el) return;

  // Occasional subtle eye blink
  setInterval(() => {
    el.classList.add("is-blinking");
    setTimeout(() => el.classList.remove("is-blinking"), 150);
  }, 3900);

  // Occasional slight idle head tilt
  setInterval(() => {
    el.classList.add("is-tilting");
    setTimeout(() => el.classList.remove("is-tilting"), 950);
  }, 6700);
}

function handleMichaelaClick(el) {
  const target = el || document.getElementById("obj-plushie-1");
  if (!target) return;

  const now = Date.now();
  // Short cooldown so rapid clicks don't spam speech bubbles
  if (now - appState.michaela.lastSpokeAt < 1100) {
    triggerAnimation(target, "is-tilting");
    setTimeout(() => target.classList.remove("is-tilting"), 450);
    return;
  }
  appState.michaela.lastSpokeAt = now;

  let idx = Math.floor(Math.random() * MICHAELA_LINES.length);
  if (idx === appState.michaela.lastIndex) {
    idx = (idx + 1 + Math.floor(Math.random() * (MICHAELA_LINES.length - 1))) % MICHAELA_LINES.length;
  }
  appState.michaela.lastIndex = idx;
  const chosen = MICHAELA_LINES[idx];

  triggerAnimation(target, chosen.excited ? "is-excited-shake" : "is-speaking-wiggle");
  setTimeout(() => {
    target.classList.remove("is-excited-shake", "is-speaking-wiggle");
  }, 500);

  const headTarget = document.getElementById("michaela-head") || target;
  spawnCharacterBubble(headTarget, chosen.text, "is-michaela", chosen.sub);
  playSfx("michaela");

  setHoverReadout(chosen.sub ? `Michaela: ${chosen.text} (${chosen.sub})` : `Michaela: ${chosen.text}`);
}

/* ==========================================================================
   MARJORIE — THE BITING PLUSHIE
   ========================================================================== */
const MARJORIE_WORDS = ["bite", "nom.", "again.", "hm.", "ಠ_ಠ", "ԅ( ͒  ͒ )ᕤ"];
let marjorieResetTimer = null;

function setupMarjoriePlushie() {
  const el = document.getElementById("obj-plushie-2");
  if (!el) return;

  // Occasional idle wobble & small head movement
  setInterval(() => {
    if (appState.marjorie.biting) return;
    if (Math.random() < 0.55) {
      triggerAnimation(el, "is-wobbling");
      setTimeout(() => el.classList.remove("is-wobbling"), 650);
    } else {
      el.classList.add("is-head-bob");
      setTimeout(() => el.classList.remove("is-head-bob"), 550);
    }
  }, 5600);
}

function setMarjorieMouthOpen(open) {
  const closedMouth = document.getElementById("marjorie-mouth-closed");
  const openMouth = document.getElementById("marjorie-mouth-open");
  if (closedMouth) closedMouth.style.display = open ? "none" : "inline";
  if (openMouth) openMouth.style.display = open ? "inline" : "none";
}

function resetMarjorieToIdle() {
  const el = document.getElementById("obj-plushie-2");
  if (!el) return;
  appState.marjorie.biting = false;
  setMarjorieMouthOpen(false);
  el.classList.remove("is-biting", "is-recoiling", "is-angry-shake", "is-wobbling", "is-head-bob");
}

function getStagePercentFromEvent(ev, fallbackLeft, fallbackTop) {
  const stage = document.getElementById("room-stage");
  if (ev && typeof ev.clientX === "number" && typeof ev.clientY === "number" && stage) {
    const rect = stage.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const lp = Math.min(92, Math.max(8, ((ev.clientX - rect.left) / rect.width) * 100));
      const tp = Math.min(90, Math.max(10, ((ev.clientY - rect.top) / rect.height) * 100));
      return { left: lp, top: tp };
    }
  }
  return { left: fallbackLeft, top: fallbackTop };
}

function handleMarjorieClick(el, ev) {
  const target = el || document.getElementById("obj-plushie-2");
  if (!target) return;

  const now = Date.now();
  // Short cooldown so rapid clicks don't spam
  if (now - appState.marjorie.lastReactAt < 950) {
    return;
  }
  appState.marjorie.lastReactAt = now;

  if (marjorieResetTimer) clearTimeout(marjorieResetTimer);
  resetMarjorieToIdle();

  const behaviors = ["bite_pointer", "open_mouth", "aggressive_shake", "angry_wobble"];
  let idx = Math.floor(Math.random() * behaviors.length);
  if (idx === appState.marjorie.lastIndex) {
    idx = (idx + 1 + Math.floor(Math.random() * (behaviors.length - 1))) % behaviors.length;
  }
  appState.marjorie.lastIndex = idx;
  const action = behaviors[idx];

  const marjorieHead = document.getElementById("marjorie-head") || target;
  const word = MARJORIE_WORDS[Math.floor(Math.random() * MARJORIE_WORDS.length)];
  const showBubble = now - appState.marjorie.lastBubbleAt > 1400;

  if (action === "bite_pointer") {
    appState.marjorie.biting = true;
    setMarjorieMouthOpen(true);
    triggerAnimation(target, "is-biting");
    playSfx("marjorie");

    const pos = getStagePercentFromEvent(ev, 20, 74);
    spawnBubble(pos.left, Math.max(12, pos.top - 4), "*CHOMP*", "is-chomp");
    if (showBubble) {
      appState.marjorie.lastBubbleAt = now;
      setTimeout(() => spawnCharacterBubble(marjorieHead, Math.random() < 0.5 ? "bite ԅ( ͒  ͒ )ᕤ" : "nom.", "is-marjorie"), 180);
    }
    setHoverReadout("Marjorie bit your finger! ԅ( ͒  ͒ )ᕤ");

    marjorieResetTimer = setTimeout(() => {
      setMarjorieMouthOpen(false);
      target.classList.remove("is-biting");
      triggerAnimation(target, "is-recoiling");
      marjorieResetTimer = setTimeout(resetMarjorieToIdle, 340);
    }, 340);
  } else if (action === "open_mouth") {
    appState.marjorie.biting = true;
    setMarjorieMouthOpen(true);
    target.classList.add("is-head-bob");
    playSfx("marjorie");
    if (showBubble) {
      appState.marjorie.lastBubbleAt = now;
      spawnCharacterBubble(marjorieHead, Math.random() < 0.55 ? "ಠ_ಠ" : word, "is-marjorie");
    }
    setHoverReadout("Marjorie stares quietly... ಠ_ಠ");
    marjorieResetTimer = setTimeout(resetMarjorieToIdle, 560);
  } else if (action === "aggressive_shake") {
    appState.marjorie.biting = true;
    setMarjorieMouthOpen(true);
    triggerAnimation(target, "is-angry-shake");
    playSfx("marjorie");
    if (showBubble) {
      appState.marjorie.lastBubbleAt = now;
      spawnCharacterBubble(marjorieHead, Math.random() < 0.6 ? "(╯°□°）╯︵ ┻━┻" : "again.", "is-marjorie");
    }
    setHoverReadout("Marjorie shakes menacingly! (╯°□°）╯︵ ┻━┻");
    marjorieResetTimer = setTimeout(resetMarjorieToIdle, 540);
  } else {
    appState.marjorie.biting = true;
    triggerAnimation(target, "is-wobbling");
    playSfx("plushie");
    if (showBubble) {
      appState.marjorie.lastBubbleAt = now;
      spawnCharacterBubble(marjorieHead, Math.random() < 0.5 ? "(;ŏ﹏ŏ)" : "hm.", "is-marjorie");
    }
    setHoverReadout("Marjorie wobbles, then sits still. (;ŏ﹏ŏ)");
    marjorieResetTimer = setTimeout(resetMarjorieToIdle, 650);
  }
}

/* ==========================================================================
   JAMIR THE PIXEL CAT (Cozy Room Resident)
   ========================================================================== */
const JAMIR_SPOTS = [
  { id: "centerRug", x: 148, y: 164, label: "resting on the woven rug" },
  { id: "nearWindow", x: 112, y: 156, label: "sunbathing near the window" },
  { id: "byComputer", x: 204, y: 158, label: "sitting beside the computer desk" },
  { id: "sunlitRug", x: 174, y: 172, label: "lounging on the warm rug" },
  { id: "onBed", x: 64, y: 110, label: "curled up on the cozy bed", preferPose: "sleep" },
  { id: "nearMichaela", x: 56, y: 112, label: "napping beside Michaela", preferPose: "sleep" },
  { id: "nearMarjorie", x: 80, y: 166, label: "curled up near Marjorie", preferPose: "sleep" }
];

const JAMIR_DIALOGUE_WORDS = ["67", "gae", "hi"];

const JAMIR_PET_REACTIONS = [
  { text: "Jamir is happy. ♥", cls: "is-cat-heart" },
  { text: "Jamir purrs~ :3", cls: "is-cat-heart" },
  { text: "(=^･ｪ･^=)", cls: "is-jamir" },
  { text: "hi :3", cls: "is-jamir" },
  { text: "67", cls: "is-jamir" },
  { text: "gae", cls: "is-jamir" }
];

let jamirWalkTimer = null;
let jamirTagHideTimer = null;
let jamirHappyResetTimer = null;
let jamirTailWagTimer = null;

function setupJamirCat() {
  const jamirEl = document.getElementById("obj-jamir");
  const labelsLayer = document.getElementById("object-labels-layer");
  if (!jamirEl || !labelsLayer) return;

  let nameTag = document.getElementById("jamir-name-tag");
  if (!nameTag) {
    nameTag = document.createElement("span");
    nameTag.id = "jamir-name-tag";
    nameTag.className = "jamir-name-tag";
    nameTag.textContent = "Jamir";
    labelsLayer.appendChild(nameTag);
  }

  // Place Jamir cleanly at starting rug spot without an initial slide from (0,0)
  jamirEl.style.transition = "none";
  applyJamirCoords(appState.jamir.x, appState.jamir.y);
  void jamirEl.getBoundingClientRect();
  jamirEl.style.transition = "";
  setJamirPose("sit");

  const revealTag = () => {
    nameTag.classList.add("is-visible");
  };
  const hideTag = () => {
    nameTag.classList.remove("is-visible");
  };

  jamirEl.addEventListener("mouseenter", revealTag);
  jamirEl.addEventListener("focus", revealTag);
  jamirEl.addEventListener("mouseleave", hideTag);
  jamirEl.addEventListener("blur", hideTag);

  // Support petting/stroking on tablets & desktop pointers
  jamirEl.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" && e.buttons === 0) return;
    const now = Date.now();
    if (now - appState.jamir.lastRubAt > 950) {
      appState.jamir.lastRubAt = now;
      petJamir("rub", e);
    }
  });

  // Periodic blinking
  setInterval(() => {
    if (appState.jamir.pose === "sleep" || appState.jamir.pose === "happy") return;
    jamirEl.classList.add("is-blinking");
    setTimeout(() => jamirEl.classList.remove("is-blinking"), 150);
  }, 4200);

  // Periodic natural wandering & cozy idle behavior
  setInterval(() => {
    if (appState.jamir.walking || appState.jamir.pose === "happy") return;
    const roll = Math.random();
    if (roll < 0.38) {
      const candidates = JAMIR_SPOTS.filter((s) => s.id !== appState.jamir.spotId);
      const nextSpot = candidates[Math.floor(Math.random() * candidates.length)];
      if (nextSpot) moveJamirToSpot(nextSpot);
    } else if (roll < 0.56) {
      setJamirPose("look");
    } else if (roll < 0.74) {
      setJamirPose("sleep");
    } else if (roll < 0.88) {
      setJamirPose("stretch");
    } else {
      setJamirPose("sit");
      wagJamirTail(1400);
    }
  }, 7600);
}

function wagJamirTail(durationMs = 1500) {
  const jamirEl = document.getElementById("obj-jamir");
  if (!jamirEl) return;
  jamirEl.classList.add("is-tail-wagging");
  if (jamirTailWagTimer) clearTimeout(jamirTailWagTimer);
  jamirTailWagTimer = setTimeout(() => {
    jamirEl.classList.remove("is-tail-wagging");
  }, durationMs);
}

function applyJamirCoords(x, y) {
  const jamirEl = document.getElementById("obj-jamir");
  const nameTag = document.getElementById("jamir-name-tag");
  // Clamp strictly inside safe bedroom coordinates for 20px-wide chubby Jamir
  const safeX = Math.max(52, Math.min(222, Math.round(x)));
  const safeY = Math.max(108, Math.min(174, Math.round(y)));
  appState.jamir.x = safeX;
  appState.jamir.y = safeY;
  if (jamirEl) {
    jamirEl.style.transform = `translate(${safeX}px, ${safeY}px)`;
  }
  if (nameTag) {
    nameTag.style.left = `${((safeX + 10) / 320) * 100}%`;
    nameTag.style.top = `${((safeY - 2) / 200) * 100}%`;
  }
}

function setJamirPose(pose) {
  const jamirEl = document.getElementById("obj-jamir");
  if (!jamirEl) return;
  appState.jamir.pose = pose;
  jamirEl.setAttribute("data-pose", pose);
  jamirEl.classList.toggle("is-walking", pose === "walk");
  jamirEl.classList.toggle("is-sleeping", pose === "sleep");

  const poseLayers = jamirEl.querySelectorAll(".jamir-pose");
  poseLayers.forEach((layer) => {
    const active = layer.classList.contains(`jamir-pose-${pose}`);
    layer.style.display = active ? "inline" : "none";
  });
}

function moveJamirToSpot(spot) {
  const jamirEl = document.getElementById("obj-jamir");
  const spriteEl = document.getElementById("jamir-sprite");
  if (!jamirEl || !spot) return;

  if (jamirWalkTimer) clearTimeout(jamirWalkTimer);
  const movingLeft = spot.x < appState.jamir.x;
  appState.jamir.facing = movingLeft ? "left" : "right";
  if (spriteEl) {
    if (movingLeft) {
      spriteEl.setAttribute("transform", "scale(-1, 1) translate(-20, 0)");
    } else {
      spriteEl.removeAttribute("transform");
    }
  }

  const jumpingBed = spot.id === "onBed" || spot.id === "nearMichaela" || appState.jamir.spotId === "onBed" || appState.jamir.spotId === "nearMichaela";
  if (jumpingBed) {
    triggerAnimation(jamirEl, "is-jumping");
    setTimeout(() => jamirEl.classList.remove("is-jumping"), 700);
  }

  appState.jamir.walking = true;
  setJamirPose("walk");
  applyJamirCoords(spot.x, spot.y);

  jamirWalkTimer = setTimeout(() => {
    appState.jamir.walking = false;
    appState.jamir.spotId = spot.id;
    const nextPose = spot.preferPose || (Math.random() < 0.28 ? "stretch" : Math.random() < 0.55 ? "look" : "sit");
    setJamirPose(nextPose);
  }, 1680);
}

function moveJamirTowardPointer(ev) {
  const stage = document.getElementById("room-stage");
  if (!stage || !ev || typeof ev.clientX !== "number") return;
  const rect = stage.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const targetX = ((ev.clientX - rect.left) / rect.width) * 320 - 8;
  const targetY = ((ev.clientY - rect.top) / rect.height) * 200 - 8;
  // Clamp strictly onto walkable rug/floor space (avoiding desk/bed/plushies)
  const clampedX = Math.max(84, Math.min(220, Math.round(targetX)));
  const clampedY = Math.max(150, Math.min(174, Math.round(targetY)));
  moveJamirToSpot({ id: "pointerSpot", x: clampedX, y: clampedY, label: "walking over to you" });
}

function showJamirNameBriefly() {
  const nameTag = document.getElementById("jamir-name-tag");
  if (!nameTag) return;
  nameTag.classList.add("is-visible");
  if (jamirTagHideTimer) clearTimeout(jamirTagHideTimer);
  jamirTagHideTimer = setTimeout(() => {
    nameTag.classList.remove("is-visible");
  }, 2400);
}

function handleJamirTap(ev) {
  const jamirEl = document.getElementById("obj-jamir");
  const jamirSprite = document.getElementById("jamir-sprite") || jamirEl;
  if (!jamirEl) return;

  showJamirNameBriefly();
  const now = Date.now();
  const canSpeak = now - appState.jamir.lastSpokeAt >= 1100;

  const actions = ["say_hi", "say_67", "say_gae", "meow", "stretch", "walk_away", "sit"];
  let idx = Math.floor(Math.random() * actions.length);
  if (idx === appState.jamir.lastReactIndex) {
    idx = (idx + 1) % actions.length;
  }
  appState.jamir.lastReactIndex = idx;
  const action = actions[idx];

  if (action === "walk_away") {
    const candidates = JAMIR_SPOTS.filter((s) => s.id !== appState.jamir.spotId);
    const nextSpot = candidates[Math.floor(Math.random() * candidates.length)];
    if (nextSpot) moveJamirToSpot(nextSpot);
    playSfx("click");
    setHoverReadout("Jamir trots over to another spot. (=^･ｪ･^=)");
    return;
  }

  if (action === "stretch") {
    setJamirPose("stretch");
    wagJamirTail(1400);
    playSfx("cat");
    setHoverReadout("Jamir does a big cozy stretch. :3");
    if (jamirHappyResetTimer) clearTimeout(jamirHappyResetTimer);
    jamirHappyResetTimer = setTimeout(() => {
      if (!appState.jamir.walking && appState.jamir.pose === "stretch") setJamirPose("sit");
    }, 2000);
    return;
  }

  if (action === "sit") {
    setJamirPose("sit");
    wagJamirTail(1200);
    playSfx("cat");
    setHoverReadout("Jamir sits down neatly.");
    return;
  }

  if (action === "say_hi" || action === "say_67" || action === "say_gae") {
    const word = action === "say_hi" ? "hi :3" : action === "say_67" ? "67" : "gae";
    setJamirPose("look");
    wagJamirTail(1600);
    playSfx("cat");
    if (canSpeak) {
      appState.jamir.lastSpokeAt = now;
      spawnCharacterBubble(jamirSprite, word, "is-jamir");
    }
    setHoverReadout(`Jamir: "${word}"`);
    if (jamirHappyResetTimer) clearTimeout(jamirHappyResetTimer);
    jamirHappyResetTimer = setTimeout(() => {
      if (!appState.jamir.walking && appState.jamir.pose === "look") setJamirPose("sit");
    }, 1800);
    return;
  }

  // "meow" reaction (also supports pet fallback cleanly)
  petJamir("tap", ev);
}

function petJamir(source, ev) {
  const jamirEl = document.getElementById("obj-jamir");
  const jamirSprite = document.getElementById("jamir-sprite") || jamirEl;
  if (!jamirEl) return;

  if (jamirWalkTimer) {
    clearTimeout(jamirWalkTimer);
    jamirWalkTimer = null;
    appState.jamir.walking = false;
  }

  appState.jamir.petCount += 1;
  setJamirPose("happy");
  triggerAnimation(jamirEl, "is-purring");
  wagJamirTail(2200);
  playSfx("cat");
  showJamirNameBriefly();

  const now = Date.now();
  const canSpeak = now - appState.jamir.lastSpokeAt >= 1050;
  if (canSpeak) {
    appState.jamir.lastSpokeAt = now;
    const reaction = appState.jamir.petCount === 1
      ? JAMIR_PET_REACTIONS[0]
      : JAMIR_PET_REACTIONS[Math.floor(Math.random() * JAMIR_PET_REACTIONS.length)];
    spawnCharacterBubble(
      jamirSprite,
      source === "rub" && Math.random() < 0.4 ? "purr! (=^･ｪ･^=)" : reaction.text,
      reaction.cls
    );
  }

  setHoverReadout("Jamir is happy. (=^･ｪ･^=)");

  if (jamirHappyResetTimer) clearTimeout(jamirHappyResetTimer);
  jamirHappyResetTimer = setTimeout(() => {
    if (!appState.jamir.walking && appState.jamir.pose === "happy") {
      if (source === "rub" && ev && Math.random() < 0.35) {
        moveJamirTowardPointer(ev);
      } else {
        setJamirPose("sit");
      }
    }
  }, 2100);
}

/* ==========================================================================
   SYNTHESIZED 8-BIT SOUND EFFECTS
   ========================================================================== */
function playSfx(type) {
  if (appState.muted) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    const tones = {
      click: [{ f: 520, d: 0.05 }],
      open: [{ f: 440, d: 0.06 }, { f: 660, d: 0.08 }],
      doorOpen: [{ f: 196, d: 0.07 }, { f: 262, d: 0.08 }, { f: 392, d: 0.11 }],
      close: [{ f: 540, d: 0.05 }, { f: 360, d: 0.07 }],
      lamp: [{ f: 390, d: 0.05 }, { f: 520, d: 0.06 }],
      plushie: [{ f: 680, d: 0.06 }, { f: 840, d: 0.08 }],
      michaela: [{ f: 660, d: 0.05 }, { f: 880, d: 0.05 }, { f: 784, d: 0.07 }],
      marjorie: [{ f: 320, d: 0.04 }, { f: 210, d: 0.06 }],
      cat: [{ f: 784, d: 0.055 }, { f: 988, d: 0.065 }, { f: 880, d: 0.08 }],
      plant: [{ f: 587, d: 0.06 }, { f: 740, d: 0.08 }],
      chime: [{ f: 659, d: 0.08 }, { f: 880, d: 0.11 }],
      egg: [{ f: 523, d: 0.07 }, { f: 659, d: 0.07 }, { f: 784, d: 0.12 }],
      unlock: [{ f: 523, d: 0.07 }, { f: 659, d: 0.07 }, { f: 1046, d: 0.14 }],
      error: [{ f: 240, d: 0.09 }, { f: 185, d: 0.12 }]
    };

    const sequence = tones[type] || tones.click;
    let offset = 0;

    sequence.forEach((step) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(step.f, now + offset);
      gain.gain.setValueAtTime(0.08, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + step.d);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + step.d);
      offset += step.d * 0.85;
    });
  } catch {
    // Ignore audio errors
  }
}

/* ==========================================================================
   PASTEL PIXEL POP-UP WINDOW MANAGER
   ========================================================================== */
function openObjectWindow(objId) {
  if (objId === "cms" && !isOwnerMode()) {
    playSfx("error");
    showToast("Owner sign-in required to edit this room. ಠ_ಠ");
    openObjectWindow("auth");
    return;
  }

  const meta = OBJECT_META[objId];
  if (!meta) return;

  if (appState.openWindows.has(objId)) {
    const existingWin = appState.openWindows.get(objId);
    bringToFront(existingWin);
    renderWindowBody(objId, existingWin.querySelector(".win-body"));
    playSfx("click");
    return;
  }

  playSfx("open");
  const layer = document.getElementById("window-layer");
  const win = document.createElement("section");
  win.className = `pixel-window ${meta.isCms ? "cms-window" : ""} ${meta.isPoster ? "poster-window" : ""}`;
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", meta.title);
  win.dataset.object = objId;

  const titleBar = document.createElement("div");
  titleBar.className = `win-titlebar ${meta.theme}`;

  const titleSpan = document.createElement("span");
  titleSpan.className = "win-title";
  titleSpan.textContent = meta.title;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "win-close-btn";
  closeBtn.textContent = "✕";
  closeBtn.setAttribute("aria-label", `Close ${meta.title}`);
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeObjectWindow(objId);
  });

  titleBar.appendChild(titleSpan);
  titleBar.appendChild(closeBtn);

  const body = document.createElement("div");
  body.className = "win-body";

  win.appendChild(titleBar);
  win.appendChild(body);
  layer.appendChild(win);

  appState.openWindows.set(objId, win);
  bringToFront(win);
  positionWindow(win, appState.openWindows.size - 1, meta.isCms);
  makeDraggable(win, titleBar);

  win.addEventListener("pointerdown", () => bringToFront(win));

  renderWindowBody(objId, body);
}

function closeObjectWindow(objId) {
  const win = appState.openWindows.get(objId);
  if (!win) return;
  playSfx("close");
  appState.openWindows.delete(objId);
  win.classList.add("is-closing");
  setTimeout(() => win.remove(), 150);

  if (objId === "notebook") {
    appState.notebookPin = "";
    appState.notebookUnlocked = false;
  }
}

function refreshOpenVisitorWindows() {
  appState.openWindows.forEach((win, objId) => {
    if (objId !== "cms") {
      renderWindowBody(objId, win.querySelector(".win-body"));
    }
  });
}

function bringToFront(win) {
  appState.zCounter += 1;
  win.style.zIndex = String(appState.zCounter);
}

function positionWindow(win, indexOffset, isWide) {
  const layerRect = document.getElementById("window-layer").getBoundingClientRect();
  const winWidth = Math.min(isWide ? 840 : 560, layerRect.width - 20);
  const cascade = (indexOffset % 5) * 24;

  if (window.innerWidth <= 820) {
    win.style.left = `${Math.max(8, (layerRect.width - winWidth) / 2)}px`;
    win.style.top = `${Math.min(12 + cascade * 0.35, 36)}px`;
  } else {
    const baseLeft = Math.max(16, (layerRect.width - winWidth) / 2 + (isWide ? 0 : -20 + cascade));
    const baseTop = isWide ? 16 : Math.min(28 + cascade, Math.max(20, layerRect.height - 320));
    win.style.left = `${Math.min(baseLeft, layerRect.width - winWidth - 16)}px`;
    win.style.top = `${baseTop}px`;
  }
}

function makeDraggable(win, handle) {
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  handle.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    if (window.innerWidth <= 820) return;
    dragging = true;
    bringToFront(win);
    startX = e.clientX;
    startY = e.clientY;
    origLeft = parseFloat(win.style.left || "20");
    origTop = parseFloat(win.style.top || "20");
    handle.setPointerCapture(e.pointerId);
  });

  handle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const layerRect = document.getElementById("window-layer").getBoundingClientRect();
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const maxLeft = Math.max(8, layerRect.width - win.offsetWidth - 8);
    const maxTop = Math.max(8, layerRect.height - 64);

    win.style.left = `${Math.min(maxLeft, Math.max(8, origLeft + dx))}px`;
    win.style.top = `${Math.min(maxTop, Math.max(8, origTop + dy))}px`;
  });

  handle.addEventListener("pointerup", () => { dragging = false; });
  handle.addEventListener("pointercancel", () => { dragging = false; });
}

/* ==========================================================================
   WINDOW CONTENT RENDERERS (ALL 10 ROOM OBJECTS + OWNER CMS)
   ========================================================================== */
function renderWindowBody(objId, body) {
  switch (objId) {
    case "computer": renderProjectsWindow(body); break;
    case "bookshelf": renderBookshelfWindow(body); break;
    case "notebook": renderNotebookWindow(body); break;
    case "easel": renderEaselWindow(body); break;
    case "camera": renderCameraWindow(body); break;
    case "jukebox": renderJukeboxWindow(body); break;
    case "bed": renderBedWindow(body); break;
    case "window": renderThoughtsWindow(body); break;
    case "drawer": renderDrawerWindow(body); break;
    case "mailbox": renderMailboxWindow(body); break;
    case "poster": renderPosterWindow(body); break;
    case "auth": renderAuthWindow(body); break;
    case "cms":
      if (!isOwnerMode()) {
        closeObjectWindow("cms");
        return;
      }
      renderCmsWindow(body);
      break;
  }
}

/* Helper to normalize single/multiple project screenshots */
function getProjectScreenshots(proj) {
  if (Array.isArray(proj.screenshots) && proj.screenshots.length > 0) {
    return proj.screenshots.map((s) => (typeof s === "string" ? { src: s, caption: "" } : s)).filter((s) => s && s.src);
  }
  if (proj.screenshot) {
    return [{ src: proj.screenshot, caption: "" }];
  }
  return [];
}

/* 1. COMPUTER — PROJECTS (Multi-screenshot gallery + details) */
function renderProjectsWindow(body) {
  body.innerHTML = "";

  if (appState.selectedProjectId) {
    const proj = PORTFOLIO_CONFIG.projects.find((p) => p.id === appState.selectedProjectId);
    if (proj) {
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "tab-btn";
      backBtn.style.marginBottom = "12px";
      backBtn.textContent = "← All Projects";
      backBtn.addEventListener("click", () => {
        appState.selectedProjectId = null;
        appState.projectSlideIndex = 0;
        playSfx("click");
        renderProjectsWindow(body);
      });
      body.appendChild(backBtn);

      const panel = document.createElement("article");
      panel.className = "pixel-panel";

      const heading = document.createElement("h3");
      heading.className = "panel-heading";
      heading.textContent = proj.code ? `${proj.code}: ${proj.title}` : proj.title;

      const meta = document.createElement("p");
      meta.className = "meta-line";
      meta.textContent = [proj.status, proj.createdDate].filter(Boolean).join(" · ");

      const desc = document.createElement("p");
      desc.textContent = proj.description;

      panel.appendChild(heading);
      panel.appendChild(meta);
      panel.appendChild(desc);

      // Multi-screenshot gallery with Next/Prev
      const shots = getProjectScreenshots(proj);
      if (shots.length > 0) {
        if (appState.projectSlideIndex >= shots.length) appState.projectSlideIndex = 0;
        const currentShot = shots[appState.projectSlideIndex];

        const gal = document.createElement("div");
        gal.className = "proj-gallery-box";

        const frame = document.createElement("div");
        frame.className = "proj-gallery-frame";
        const img = document.createElement("img");
        img.src = currentShot.src;
        img.alt = currentShot.caption || `${proj.title} screenshot ${appState.projectSlideIndex + 1}`;
        frame.appendChild(img);
        frame.addEventListener("click", () => {
          openLightbox(currentShot.src, proj.title, currentShot.caption || `Screenshot ${appState.projectSlideIndex + 1}`);
        });

        const controls = document.createElement("div");
        controls.className = "proj-gallery-controls";

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "tab-btn";
        prevBtn.textContent = "← Prev";
        prevBtn.disabled = shots.length <= 1;
        prevBtn.addEventListener("click", () => {
          appState.projectSlideIndex = (appState.projectSlideIndex - 1 + shots.length) % shots.length;
          playSfx("click");
          renderProjectsWindow(body);
        });

        const count = document.createElement("span");
        count.className = "time-readout";
        count.textContent = `${appState.projectSlideIndex + 1} / ${shots.length}`;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "tab-btn";
        nextBtn.textContent = "Next →";
        nextBtn.disabled = shots.length <= 1;
        nextBtn.addEventListener("click", () => {
          appState.projectSlideIndex = (appState.projectSlideIndex + 1) % shots.length;
          playSfx("click");
          renderProjectsWindow(body);
        });

        controls.appendChild(prevBtn);
        controls.appendChild(count);
        controls.appendChild(nextBtn);
        gal.appendChild(frame);
        if (currentShot.caption) {
          const cap = document.createElement("p");
          cap.className = "meta-line";
          cap.textContent = currentShot.caption;
          gal.appendChild(cap);
        }
        gal.appendChild(controls);
        panel.appendChild(gal);
      } else {
        const emptyShot = document.createElement("div");
        emptyShot.className = "screenshot-placeholder";
        emptyShot.textContent = `Screenshot placeholder for ${proj.title}`;
        panel.appendChild(emptyShot);
      }

      if (proj.technologies) {
        const tech = document.createElement("p");
        tech.className = "meta-line";
        tech.textContent = `Tech: ${proj.technologies}`;
        panel.appendChild(tech);
      }

      if (proj.devNotes) {
        const notesLabel = document.createElement("strong");
        notesLabel.textContent = "Development Notes";
        const notesP = document.createElement("p");
        notesP.textContent = proj.devNotes;
        panel.appendChild(notesLabel);
        panel.appendChild(notesP);
      }

      panel.appendChild(buildProjectLinksRow(proj));
      body.appendChild(panel);
      return;
    }
  }

  const intro = document.createElement("p");
  intro.className = "win-intro";
  intro.textContent = "Tap any project to view details and screenshots.";
  body.appendChild(intro);

  if (PORTFOLIO_CONFIG.projects.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "No projects added yet.";
    body.appendChild(empty);
    return;
  }

  PORTFOLIO_CONFIG.projects.forEach((proj) => {
    const card = document.createElement("article");
    card.className = "pixel-panel";

    const heading = document.createElement("h3");
    heading.className = "panel-heading";
    heading.textContent = proj.code ? `${proj.code}: ${proj.title}` : proj.title;

    const meta = document.createElement("p");
    meta.className = "meta-line";
    meta.textContent = [`Development status: ${proj.status}`, proj.createdDate].filter(Boolean).join(" · ");

    const desc = document.createElement("p");
    desc.textContent = proj.description;

    const shots = getProjectScreenshots(proj);
    const screenBox = document.createElement("div");
    screenBox.className = "screenshot-placeholder";
    if (shots.length > 0) {
      const img = document.createElement("img");
      img.src = shots[0].src;
      img.alt = `${proj.title} screenshot`;
      screenBox.appendChild(img);
      if (shots.length > 1) {
        const more = document.createElement("span");
        more.className = "meta-line";
        more.style.margin = "6px 0 0";
        more.textContent = `${shots.length} screenshots — open project to browse`;
        screenBox.appendChild(more);
      }
    } else {
      screenBox.textContent = `Screenshot placeholder for ${proj.title}`;
    }

    const tech = document.createElement("p");
    tech.className = "meta-line";
    tech.textContent = proj.technologies;

    const btnRow = buildProjectLinksRow(proj);
    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "mini-link-btn yellow";
    openBtn.textContent = "Open Project";
    openBtn.addEventListener("click", () => {
      appState.selectedProjectId = proj.id;
      appState.projectSlideIndex = 0;
      playSfx("click");
      renderProjectsWindow(body);
    });
    btnRow.prepend(openBtn);

    card.appendChild(heading);
    card.appendChild(meta);
    card.appendChild(desc);
    card.appendChild(screenBox);
    card.appendChild(tech);
    card.appendChild(btnRow);
    body.appendChild(card);
  });
}

function buildProjectLinksRow(proj) {
  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";

  const ghBtn = document.createElement(proj.githubUrl ? "a" : "button");
  ghBtn.className = "mini-link-btn";
  if (proj.githubUrl) {
    ghBtn.href = proj.githubUrl;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    ghBtn.textContent = "View on GitHub";
  } else {
    ghBtn.type = "button";
    ghBtn.textContent = "GitHub Link Placeholder";
    ghBtn.addEventListener("click", () => {
      playSfx("click");
      showToast(
        isOwnerMode()
          ? "Set the GitHub link inside EDIT MY ROOM -> Manage Projects"
          : "GitHub repository link coming soon."
      );
    });
  }

  const demoBtn = document.createElement(proj.demoUrl ? "a" : "button");
  demoBtn.className = "mini-link-btn lavender";
  if (proj.demoUrl) {
    demoBtn.href = proj.demoUrl;
    demoBtn.target = "_blank";
    demoBtn.rel = "noopener noreferrer";
    demoBtn.textContent = "Live Demo";
  } else {
    demoBtn.type = "button";
    demoBtn.textContent = "Future Demo Placeholder";
    demoBtn.addEventListener("click", () => {
      playSfx("click");
      showToast("Live demo link is not set yet.");
    });
  }

  btnRow.appendChild(ghBtn);
  btnRow.appendChild(demoBtn);
  return btnRow;
}

/* 2. BOOKSHELF — LIBRARY */
function renderBookshelfWindow(body) {
  body.innerHTML = "";

  if (appState.selectedBookId) {
    const book = PORTFOLIO_CONFIG.books.find((b) => b.id === appState.selectedBookId);
    if (book) {
      const backBtn = document.createElement("button");
      backBtn.type = "button";
      backBtn.className = "tab-btn";
      backBtn.style.marginBottom = "12px";
      backBtn.textContent = "← Back to Bookshelf";
      backBtn.addEventListener("click", () => {
        appState.selectedBookId = null;
        playSfx("click");
        renderBookshelfWindow(body);
      });

      const detail = document.createElement("div");
      detail.className = "pixel-panel";

      if (book.coverImage) {
        const cov = document.createElement("img");
        cov.className = "book-detail-cover";
        cov.src = book.coverImage;
        cov.alt = `${book.title} cover`;
        detail.appendChild(cov);
      } else {
        const swatch = document.createElement("div");
        swatch.className = "book-spine-swatch";
        swatch.style.backgroundColor = book.spineColor || "#B5185F";
        swatch.style.marginBottom = "10px";
        detail.appendChild(swatch);
      }

      const title = document.createElement("h3");
      title.className = "panel-heading";
      title.textContent = book.title;

      const meta = document.createElement("p");
      meta.className = "meta-line";
      meta.textContent = [book.author, book.readingStatus, book.rating].filter(Boolean).join(" · ");

      const descLabel = document.createElement("strong");
      descLabel.textContent = "Description";
      const descP = document.createElement("p");
      descP.textContent = book.description;

      const thoughtsLabel = document.createElement("strong");
      thoughtsLabel.textContent = "Personal Thoughts";
      const thoughtsP = document.createElement("p");
      thoughtsP.textContent = book.thoughts;

      detail.appendChild(title);
      detail.appendChild(meta);
      detail.appendChild(descLabel);
      detail.appendChild(descP);
      detail.appendChild(thoughtsLabel);
      detail.appendChild(thoughtsP);

      body.appendChild(backBtn);
      body.appendChild(detail);
      return;
    }
  }

  const intro = document.createElement("p");
  intro.className = "win-intro";
  intro.textContent = "Tap any book to read ratings, status, descriptions, and personal thoughts.";
  body.appendChild(intro);

  if (PORTFOLIO_CONFIG.books.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "No books on the shelf yet.";
    body.appendChild(empty);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "books-grid";

  PORTFOLIO_CONFIG.books.forEach((book) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "book-card";

    if (book.coverImage) {
      const img = document.createElement("img");
      img.className = "book-cover-thumb";
      img.src = book.coverImage;
      img.alt = `${book.title} cover`;
      card.appendChild(img);
    } else {
      const swatch = document.createElement("span");
      swatch.className = "book-spine-swatch";
      swatch.style.backgroundColor = book.spineColor || "#B5185F";
      card.appendChild(swatch);
    }

    const title = document.createElement("strong");
    title.textContent = book.title;

    const author = document.createElement("span");
    author.className = "meta-line";
    author.style.margin = "0";
    author.textContent = [book.author, book.readingStatus].filter(Boolean).join(" · ");

    card.appendChild(title);
    card.appendChild(author);
    card.addEventListener("click", () => {
      appState.selectedBookId = book.id;
      playSfx("click");
      renderBookshelfWindow(body);
    });
    grid.appendChild(card);
  });

  body.appendChild(grid);
}

/* 3. NOTEBOOK — PASSWORD LOCK (UNTOUCHED EASTER EGG: 6769 -> ONLY GAY) */
function renderNotebookWindow(body) {
  body.innerHTML = "";

  if (appState.notebookUnlocked) {
    const result = document.createElement("div");
    result.className = "notebook-unlocked-only";
    result.textContent = "GAY";
    body.appendChild(result);
    return;
  }

  const wrap = document.createElement("div");
  wrap.className = "notebook-lock-box";

  const label = document.createElement("p");
  label.className = "win-intro";
  label.style.margin = "0";
  label.textContent = "Enter the 4-digit passcode to unlock.";

  const display = document.createElement("div");
  display.className = "pin-display";
  display.setAttribute("aria-live", "polite");

  const errorMsg = document.createElement("p");
  errorMsg.className = "pin-error";
  errorMsg.setAttribute("aria-live", "polite");

  const directInput = document.createElement("input");
  directInput.type = "password";
  directInput.inputMode = "numeric";
  directInput.maxLength = 4;
  directInput.placeholder = "Or type 4 digits";
  directInput.className = "pixel-input";
  directInput.style.maxWidth = "180px";
  directInput.style.textAlign = "center";
  directInput.value = appState.notebookPin;

  const updatePinText = () => {
    const masked = appState.notebookPin.split("").map(() => "•").join(" ");
    const blanks = Array(Math.max(0, 4 - appState.notebookPin.length)).fill("_").join(" ");
    display.textContent = [masked, blanks].filter(Boolean).join(" ").trim();
    directInput.value = appState.notebookPin;
  };
  updatePinText();

  const tryUnlock = () => {
    if (appState.notebookPin === "6769") {
      appState.notebookUnlocked = true;
      playSfx("unlock");
      evaluateAutoAchievements();
      renderNotebookWindow(body);
    } else {
      playSfx("error");
      errorMsg.textContent = "Nope. Try again. ಠ_ಠ";
      appState.notebookPin = "";
      updatePinText();
    }
  };

  const keypad = document.createElement("div");
  keypad.className = "keypad-grid";

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "Clear", "0", "Open"];
  keys.forEach((key) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "keypad-btn";
    if (key === "Clear") btn.classList.add("clear");
    if (key === "Open") btn.classList.add("unlock");
    btn.textContent = key;

    btn.addEventListener("click", () => {
      errorMsg.textContent = "";
      if (key === "Clear") {
        appState.notebookPin = "";
        playSfx("click");
        updatePinText();
      } else if (key === "Open") {
        tryUnlock();
      } else if (appState.notebookPin.length < 4) {
        appState.notebookPin += key;
        playSfx("click");
        updatePinText();
      }
    });

    keypad.appendChild(btn);
  });

  directInput.addEventListener("input", () => {
    errorMsg.textContent = "";
    appState.notebookPin = directInput.value.replace(/\D/g, "").slice(0, 4);
    directInput.value = appState.notebookPin;
    updatePinText();
  });

  directInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      tryUnlock();
    }
  });

  wrap.appendChild(label);
  wrap.appendChild(display);
  wrap.appendChild(errorMsg);
  wrap.appendChild(keypad);
  wrap.appendChild(directInput);
  body.appendChild(wrap);
}

/* 4. ART EASEL — ART GALLERY */
function renderEaselWindow(body) {
  body.innerHTML = "";

  const tabs = document.createElement("div");
  tabs.className = "section-tabs";

  ART_CATEGORIES.forEach((sec) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn ${appState.activeArtTab === sec.key ? "is-active" : ""}`;
    btn.textContent = sec.label;
    btn.addEventListener("click", () => {
      appState.activeArtTab = sec.key;
      playSfx("click");
      renderEaselWindow(body);
    });
    tabs.appendChild(btn);
  });

  body.appendChild(tabs);

  const items = PORTFOLIO_CONFIG.artwork[appState.activeArtTab] || [];
  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "Artwork coming soon.";
    body.appendChild(empty);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "media-grid";
  items.forEach((item) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "media-tile";

    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.title || "Artwork";

    const cap = document.createElement("strong");
    cap.textContent = item.title || "Untitled";

    const meta = document.createElement("span");
    meta.className = "meta-line";
    meta.style.margin = "2px 0 0";
    meta.textContent = item.date || "";

    tile.appendChild(img);
    tile.appendChild(cap);
    if (item.date) tile.appendChild(meta);

    const detailCaption = [item.date, item.description, item.note].filter(Boolean).join(" · ");
    tile.addEventListener("click", () => openLightbox(item.src, item.title || "Artwork", detailCaption));
    grid.appendChild(tile);
  });

  body.appendChild(grid);
}

/* 5. CAMERA — PHOTOGRAPHY */
function renderCameraWindow(body) {
  body.innerHTML = "";
  const photos = PORTFOLIO_CONFIG.photos || [];

  if (photos.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "Nothing here yet.";
    body.appendChild(empty);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "media-grid";
  photos.forEach((photo) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "media-tile";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || photo.title || "Photograph";

    const cap = document.createElement("strong");
    cap.textContent = photo.caption || photo.title || "Photo";

    const meta = document.createElement("span");
    meta.className = "meta-line";
    meta.style.margin = "2px 0 0";
    meta.textContent = [photo.date, photo.location].filter(Boolean).join(" · ");

    tile.appendChild(img);
    tile.appendChild(cap);
    if (meta.textContent) tile.appendChild(meta);

    const detailCaption = [photo.caption || photo.title, photo.date, photo.location].filter(Boolean).join(" · ");
    tile.addEventListener("click", () => openLightbox(photo.src, photo.title || photo.caption || "Photograph", detailCaption));
    grid.appendChild(tile);
  });

  body.appendChild(grid);
}

/* 6. JUKEBOX — MUSIC */
function setupAudioEvents() {
  const audio = appState.audio;

  audio.addEventListener("timeupdate", () => {
    const slider = document.getElementById("jukebox-progress");
    const timeEl = document.getElementById("jukebox-time");
    if (!slider || !timeEl) return;
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const current = audio.currentTime || 0;
    slider.value = duration > 0 ? String((current / duration) * 100) : "0";
    timeEl.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
  });

  audio.addEventListener("ended", () => {
    playNextTrack();
  });

  audio.addEventListener("error", () => {
    appState.isPlaying = false;
    appState.audioMessage = isOwnerMode()
      ? "Audio file could not be loaded. Check the file path or URL in EDIT MY ROOM."
      : "Audio track could not be loaded right now. (;ŏ﹏ŏ)";
    syncJukeboxVisuals();
  });
}

function renderJukeboxWindow(body) {
  body.innerHTML = "";
  const artists = PORTFOLIO_CONFIG.music;
  if (!artists.length) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "No artists added yet.";
    body.appendChild(empty);
    return;
  }

  if (appState.activeArtistIndex >= artists.length) appState.activeArtistIndex = 0;
  if (appState.currentTrackArtistIdx >= artists.length) {
    appState.currentTrackArtistIdx = 0;
    appState.currentTrackIdx = 0;
  }

  const currentArtist = artists[appState.currentTrackArtistIdx];
  const currentTrack = currentArtist.tracks?.[appState.currentTrackIdx] || currentArtist.tracks?.[0] || { title: "No tracks yet", album: "", src: "" };

  const deck = document.createElement("div");
  deck.className = "player-deck";

  const nowRow = document.createElement("div");
  nowRow.className = "player-now";

  const disc = document.createElement("div");
  disc.id = "jukebox-disc";
  disc.className = `disc-icon ${appState.isPlaying ? "is-spinning" : ""}`;

  const info = document.createElement("div");
  const trackName = document.createElement("strong");
  trackName.id = "jukebox-track-name";
  trackName.textContent = currentTrack.title;

  const artistSub = document.createElement("div");
  artistSub.className = "meta-line";
  artistSub.style.margin = "2px 0 0";
  artistSub.textContent = [currentArtist.artistName, currentTrack.album].filter(Boolean).join(" · ");

  info.appendChild(trackName);
  info.appendChild(artistSub);
  nowRow.appendChild(disc);
  nowRow.appendChild(info);

  const controls = document.createElement("div");
  controls.className = "player-controls";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "tab-btn";
  prevBtn.textContent = "Prev";
  prevBtn.addEventListener("click", () => playPrevTrack());

  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.id = "jukebox-play-btn";
  playBtn.className = "tab-btn is-active";
  playBtn.textContent = appState.isPlaying ? "Pause" : "Play";
  playBtn.addEventListener("click", () => togglePlayPause());

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "tab-btn";
  nextBtn.textContent = "Next";
  nextBtn.addEventListener("click", () => playNextTrack());

  controls.appendChild(prevBtn);
  controls.appendChild(playBtn);
  controls.appendChild(nextBtn);

  const progressRow = document.createElement("div");
  progressRow.className = "progress-row";

  const slider = document.createElement("input");
  slider.type = "range";
  slider.id = "jukebox-progress";
  slider.className = "progress-slider";
  slider.min = "0";
  slider.max = "100";
  slider.value = "0";
  slider.setAttribute("aria-label", "Track progress");
  slider.addEventListener("input", () => {
    if (Number.isFinite(appState.audio.duration) && appState.audio.duration > 0) {
      appState.audio.currentTime = (Number(slider.value) / 100) * appState.audio.duration;
    }
  });

  const timeEl = document.createElement("span");
  timeEl.id = "jukebox-time";
  timeEl.className = "time-readout";
  const cur = appState.audio.currentTime || 0;
  const dur = Number.isFinite(appState.audio.duration) ? appState.audio.duration : 0;
  timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  if (dur > 0) slider.value = String((cur / dur) * 100);

  progressRow.appendChild(slider);
  progressRow.appendChild(timeEl);

  deck.appendChild(nowRow);
  deck.appendChild(controls);
  deck.appendChild(progressRow);

  if (appState.audioMessage) {
    const msg = document.createElement("p");
    msg.className = "meta-line";
    msg.style.marginTop = "8px";
    msg.style.marginBottom = "0";
    msg.textContent = appState.audioMessage;
    deck.appendChild(msg);
  }

  body.appendChild(deck);

  const tabs = document.createElement("div");
  tabs.className = "section-tabs";
  artists.forEach((group, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn ${appState.activeArtistIndex === idx ? "is-active" : ""}`;
    btn.textContent = group.artistName;
    btn.addEventListener("click", () => {
      appState.activeArtistIndex = idx;
      playSfx("click");
      renderJukeboxWindow(body);
    });
    tabs.appendChild(btn);
  });
  body.appendChild(tabs);

  const artist = artists[appState.activeArtistIndex];
  const panel = document.createElement("div");
  panel.className = "pixel-panel";

  const headerRow = document.createElement("div");
  headerRow.className = "artist-header-row";
  if (artist.artistImage) {
    const avatar = document.createElement("img");
    avatar.className = "artist-avatar";
    avatar.src = artist.artistImage;
    avatar.alt = artist.artistName;
    headerRow.appendChild(avatar);
  }

  const titleWrap = document.createElement("div");
  const artistTitle = document.createElement("h3");
  artistTitle.className = "panel-heading";
  artistTitle.textContent = artist.artistName;
  const albumsLine = document.createElement("p");
  albumsLine.className = "meta-line";
  albumsLine.style.margin = "0";
  const albumsText = Array.isArray(artist.albums) && artist.albums.length
    ? artist.albums.join(", ")
    : (artist.albumPlaceholder || "");
  albumsLine.textContent = [albumsText, artist.playlistPlaceholder].filter(Boolean).join(" · ");
  titleWrap.appendChild(artistTitle);
  titleWrap.appendChild(albumsLine);
  headerRow.appendChild(titleWrap);
  panel.appendChild(headerRow);

  if (artist.notes) {
    const notesP = document.createElement("p");
    notesP.textContent = artist.notes;
    panel.appendChild(notesP);
  }

  if (artist.playlistUrl) {
    const plRow = document.createElement("div");
    plRow.className = "btn-row";
    plRow.style.marginBottom = "10px";
    const plLink = document.createElement("a");
    plLink.className = "mini-link-btn lavender";
    plLink.href = artist.playlistUrl;
    plLink.target = "_blank";
    plLink.rel = "noopener noreferrer";
    plLink.textContent = "Open External Playlist";
    plRow.appendChild(plLink);
    panel.appendChild(plRow);
  }

  (artist.tracks || []).forEach((track, tIdx) => {
    const row = document.createElement("button");
    row.type = "button";
    const isCurrent =
      appState.currentTrackArtistIdx === appState.activeArtistIndex &&
      appState.currentTrackIdx === tIdx;
    row.className = `track-row ${isCurrent ? "is-current" : ""}`;

    const left = document.createElement("span");
    left.textContent = track.album ? `${track.title} · ${track.album}` : track.title;

    const right = document.createElement("span");
    right.className = "meta-line";
    right.style.margin = "0";
    right.textContent = track.src ? "Ready" : "No file yet";

    row.appendChild(left);
    row.appendChild(right);
    row.addEventListener("click", () => {
      selectTrack(appState.activeArtistIndex, tIdx, true);
    });
    panel.appendChild(row);
  });

  body.appendChild(panel);
}

function selectTrack(artistIdx, trackIdx, autoPlay) {
  appState.currentTrackArtistIdx = artistIdx;
  appState.currentTrackIdx = trackIdx;
  const artist = PORTFOLIO_CONFIG.music[artistIdx];
  const track = artist?.tracks?.[trackIdx];

  appState.audio.pause();
  appState.audio.currentTime = 0;

  if (track && track.src) {
    appState.audio.src = track.src;
    appState.audio.muted = appState.muted;
    appState.audioMessage = "";
    if (autoPlay) {
      appState.audio.play().then(() => {
        appState.isPlaying = true;
        syncJukeboxVisuals();
      }).catch(() => {
        appState.isPlaying = false;
        appState.audioMessage = "Tap Play to start audio.";
        syncJukeboxVisuals();
      });
    } else {
      appState.isPlaying = false;
    }
  } else {
    appState.audio.removeAttribute("src");
    appState.isPlaying = false;
    appState.audioMessage = isOwnerMode()
      ? "Add an .mp3 file in assets/sounds/ and set its path in EDIT MY ROOM -> Manage Music."
      : "No audio file added for this song yet.";
  }

  syncJukeboxVisuals();
}

function togglePlayPause() {
  const artist = PORTFOLIO_CONFIG.music[appState.currentTrackArtistIdx];
  const track = artist?.tracks?.[appState.currentTrackIdx];

  if (!track || !track.src) {
    appState.isPlaying = false;
    appState.audioMessage = "No audio file added for this song yet.";
    playSfx("click");
    syncJukeboxVisuals();
    return;
  }

  if (appState.isPlaying) {
    appState.audio.pause();
    appState.isPlaying = false;
    syncJukeboxVisuals();
  } else {
    if (!appState.audio.src) appState.audio.src = track.src;
    appState.audio.muted = appState.muted;
    appState.audio.play().then(() => {
      appState.isPlaying = true;
      appState.audioMessage = "";
      syncJukeboxVisuals();
    }).catch(() => {
      appState.isPlaying = false;
      appState.audioMessage = "Could not play audio file.";
      syncJukeboxVisuals();
    });
  }
}

function playNextTrack() {
  const group = PORTFOLIO_CONFIG.music[appState.currentTrackArtistIdx];
  if (!group?.tracks?.length) return;
  const nextIdx = (appState.currentTrackIdx + 1) % group.tracks.length;
  selectTrack(appState.currentTrackArtistIdx, nextIdx, appState.isPlaying);
}

function playPrevTrack() {
  const group = PORTFOLIO_CONFIG.music[appState.currentTrackArtistIdx];
  if (!group?.tracks?.length) return;
  const prevIdx = (appState.currentTrackIdx - 1 + group.tracks.length) % group.tracks.length;
  selectTrack(appState.currentTrackArtistIdx, prevIdx, appState.isPlaying);
}

function syncJukeboxVisuals() {
  const notes = document.getElementById("jukebox-notes");
  if (notes) notes.classList.toggle("is-playing", appState.isPlaying);
  const jukeboxWin = appState.openWindows.get("jukebox");
  if (jukeboxWin) renderJukeboxWindow(jukeboxWin.querySelector(".win-body"));
}

function formatTime(sec) {
  const total = Math.floor(sec || 0);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/* 7. BED — COMFORT ZONE */
function renderBedWindow(body) {
  body.innerHTML = "";
  const zones = PORTFOLIO_CONFIG.comfortZone;
  if (!zones.length) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "No comfort categories yet.";
    body.appendChild(empty);
    return;
  }

  if (!zones.some((z) => z.id === appState.activeComfortId)) {
    appState.activeComfortId = zones[0].id;
  }

  const tabs = document.createElement("div");
  tabs.className = "section-tabs";
  zones.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn ${appState.activeComfortId === cat.id ? "is-active" : ""}`;
    btn.textContent = cat.name;
    btn.addEventListener("click", () => {
      appState.activeComfortId = cat.id;
      playSfx("click");
      renderBedWindow(body);
    });
    tabs.appendChild(btn);
  });

  const current = zones.find((c) => c.id === appState.activeComfortId) || zones[0];
  const panel = document.createElement("div");
  panel.className = "pixel-panel";

  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = current.name;
  panel.appendChild(heading);

  if (current.image) {
    const img = document.createElement("img");
    img.className = "comfort-image";
    img.src = current.image;
    img.alt = current.name;
    panel.appendChild(img);
  }

  const charTitle = document.createElement("strong");
  charTitle.textContent = "Favorite Characters";
  const charP = document.createElement("p");
  charP.textContent = current.characters;

  const momTitle = document.createElement("strong");
  momTitle.textContent = "Favorite Moments";
  const momP = document.createElement("p");
  momP.textContent = current.moments;

  const noteTitle = document.createElement("strong");
  noteTitle.textContent = "Personal Notes";
  const noteP = document.createElement("p");
  noteP.textContent = current.notes;

  panel.appendChild(charTitle);
  panel.appendChild(charP);
  panel.appendChild(momTitle);
  panel.appendChild(momP);
  panel.appendChild(noteTitle);
  panel.appendChild(noteP);

  body.appendChild(tabs);
  body.appendChild(panel);
}

/* 8. WINDOW — THOUGHTS (PUBLISHED PUBLIC NOTES + OWNER-ONLY PRIVATE DRAFTS) */
function loadThoughts() {
  const published = Array.isArray(appState.publishedThoughts)
    ? appState.publishedThoughts.filter((item) => item && !item.isDraft)
    : [];
  if (isOwnerMode()) {
    const drafts = Array.isArray(appState.ownerDrafts)
      ? appState.ownerDrafts.map((item) => ({ ...item, isDraft: true }))
      : [];
    return [...drafts, ...published];
  }
  return published;
}

function saveThoughts(entries) {
  if (!isOwnerMode()) {
    showToast("Visitor Mode is read-only. Sign in as owner to edit writing. ಠ_ಠ");
    return;
  }

  const list = Array.isArray(entries) ? entries : [];
  const published = list.filter((e) => e && !e.isDraft);
  const drafts = list.filter((e) => e && Boolean(e.isDraft));
  appState.publishedThoughts = published;
  appState.ownerDrafts = drafts;

  const bridge = window.__EL_FIREBASE_BRIDGE__;
  if (bridge) {
    Promise.all([
      bridge.saveSection("writing", PORTFOLIO_CONFIG, published),
      bridge.saveDrafts(drafts)
    ])
      .then(() => {
        appState.hasCloudSaved = true;
      })
      .catch((err) => {
        playSfx("error");
        showToast(err?.message || "Could not save writing to cloud. (;ŏ﹏ŏ)");
      });
  }

  const cmsWin = appState.openWindows.get("cms");
  if (cmsWin && appState.activeCmsSection === "writing") {
    renderCmsWindow(cmsWin.querySelector(".win-body"));
  }
}

function renderThoughtsWindow(body) {
  body.innerHTML = "";
  const owner = isOwnerMode();
  const entries = loadThoughts();
  const editingEntry = owner && appState.editingThoughtId
    ? entries.find((item) => item.id === appState.editingThoughtId)
    : null;

  if (owner) {
    const form = document.createElement("form");
    form.className = "journal-form";

    const fieldRow = document.createElement("div");
    fieldRow.className = "field-row";

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.className = "pixel-input";
    titleInput.placeholder = "Title";
    titleInput.value = editingEntry ? editingEntry.title : "";

    const dateInput = document.createElement("input");
    dateInput.type = "date";
    dateInput.className = "pixel-input";
    dateInput.value = editingEntry ? editingEntry.date : new Date().toISOString().slice(0, 10);

    fieldRow.appendChild(titleInput);
    fieldRow.appendChild(dateInput);

    const area = document.createElement("textarea");
    area.className = "pixel-textarea";
    area.placeholder = "Write your thoughts here... (published to cloud or saved as private draft)";
    area.value = editingEntry ? editingEntry.body : "";

    const btnRow = document.createElement("div");
    btnRow.className = "btn-row";

    const saveBtn = document.createElement("button");
    saveBtn.type = "submit";
    saveBtn.className = "pixel-btn primary-btn";
    saveBtn.textContent = editingEntry ? "Save Changes" : "Publish";

    const draftBtn = document.createElement("button");
    draftBtn.type = "button";
    draftBtn.className = "pixel-btn secondary-btn";
    draftBtn.textContent = "Save Draft";

    const commitThought = (isDraft) => {
      const titleVal = titleInput.value.trim();
      const dateVal = dateInput.value || new Date().toISOString().slice(0, 10);
      const bodyVal = area.value.trim();

      if (!titleVal && !bodyVal) {
        playSfx("error");
        showToast("Write a title or thought before saving.");
        return;
      }

      const currentList = loadThoughts();
      if (editingEntry) {
        const idx = currentList.findIndex((item) => item.id === editingEntry.id);
        if (idx !== -1) {
          currentList[idx] = {
            ...currentList[idx],
            title: titleVal || "Untitled",
            date: dateVal,
            body: bodyVal,
            isDraft
          };
        }
        appState.editingThoughtId = null;
      } else {
        currentList.unshift({
          id: String(Date.now()),
          title: titleVal || "Untitled",
          date: dateVal,
          body: bodyVal,
          isDraft
        });
      }

      saveThoughts(currentList);
      evaluateAutoAchievements();
      playSfx("open");
      renderThoughtsWindow(body);
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      commitThought(false);
    });

    draftBtn.addEventListener("click", () => {
      commitThought(true);
    });

    btnRow.appendChild(saveBtn);
    btnRow.appendChild(draftBtn);

    if (editingEntry) {
      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "pixel-btn";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", () => {
        appState.editingThoughtId = null;
        renderThoughtsWindow(body);
      });
      btnRow.appendChild(cancelBtn);
    }

    form.appendChild(fieldRow);
    form.appendChild(area);
    form.appendChild(btnRow);
    body.appendChild(form);
  } else {
    const intro = document.createElement("p");
    intro.className = "win-intro";
    intro.textContent = "El's window journal & published thoughts.";
    body.appendChild(intro);
  }

  if (entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "No published thoughts yet.";
    body.appendChild(empty);
    return;
  }

  entries.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "entry-card";

    const h = document.createElement("h3");
    h.className = "panel-heading";
    h.textContent = entry.title;

    const meta = document.createElement("p");
    meta.className = "meta-line";
    meta.textContent = entry.isDraft ? `${entry.date} · Private Draft` : entry.date;

    const text = document.createElement("p");
    text.className = "entry-text";
    text.textContent = entry.body;

    card.appendChild(h);
    card.appendChild(meta);
    card.appendChild(text);

    if (owner) {
      const actions = document.createElement("div");
      actions.className = "btn-row";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "mini-link-btn yellow";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        appState.editingThoughtId = entry.id;
        appState.pendingDeleteId = null;
        playSfx("click");
        renderThoughtsWindow(body);
      });

      actions.appendChild(editBtn);

      if (appState.pendingDeleteId === entry.id) {
        const confirmBtn = document.createElement("button");
        confirmBtn.type = "button";
        confirmBtn.className = "mini-link-btn danger-btn";
        confirmBtn.textContent = "Confirm Delete";
        confirmBtn.addEventListener("click", () => {
          const updated = loadThoughts().filter((item) => item.id !== entry.id);
          saveThoughts(updated);
          appState.pendingDeleteId = null;
          if (appState.editingThoughtId === entry.id) appState.editingThoughtId = null;
          playSfx("close");
          renderThoughtsWindow(body);
        });

        const keepBtn = document.createElement("button");
        keepBtn.type = "button";
        keepBtn.className = "mini-link-btn";
        keepBtn.textContent = "Keep";
        keepBtn.addEventListener("click", () => {
          appState.pendingDeleteId = null;
          renderThoughtsWindow(body);
        });

        actions.appendChild(confirmBtn);
        actions.appendChild(keepBtn);
      } else {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "mini-link-btn danger-btn";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
          appState.pendingDeleteId = entry.id;
          playSfx("click");
          renderThoughtsWindow(body);
        });
        actions.appendChild(delBtn);
      }

      card.appendChild(actions);
    }

    body.appendChild(card);
  });
}

/* 9. HIDDEN DRAWER — SECRETS, ACHIEVEMENTS, HIDDEN PAGES */
function buildPixelIconSvg(iconName, unlocked) {
  const color = unlocked ? "#FEFEE0" : "#6FA6A3";
  const paths = {
    star: `<rect x="7" y="2" width="2" height="12" fill="${color}"/><rect x="2" y="7" width="12" height="2" fill="${color}"/><rect x="4" y="4" width="8" height="8" fill="#D0E86E"/>`,
    heart: `<rect x="3" y="4" width="4" height="4" fill="#B5185F"/><rect x="9" y="4" width="4" height="4" fill="#B5185F"/><rect x="3" y="6" width="10" height="4" fill="#B5185F"/><rect x="5" y="10" width="6" height="2" fill="#B5185F"/><rect x="7" y="12" width="2" height="1" fill="#B5185F"/>`,
    book: `<rect x="3" y="2" width="10" height="12" fill="${color}"/><rect x="5" y="4" width="6" height="8" fill="#35C1C2"/>`,
    music: `<rect x="5" y="3" width="6" height="2" fill="${color}"/><rect x="5" y="3" width="2" height="8" fill="${color}"/><rect x="10" y="3" width="2" height="8" fill="${color}"/><rect x="3" y="9" width="4" height="3" fill="#B5185F"/><rect x="8" y="9" width="4" height="3" fill="#B5185F"/>`,
    camera: `<rect x="2" y="5" width="12" height="8" fill="${color}"/><rect x="6" y="7" width="4" height="4" fill="#35C1C2"/>`,
    crown: `<rect x="2" y="10" width="12" height="3" fill="#D0E86E"/><rect x="2" y="5" width="2" height="5" fill="#D0E86E"/><rect x="7" y="4" width="2" height="6" fill="#D0E86E"/><rect x="12" y="5" width="2" height="5" fill="#D0E86E"/>`
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.innerHTML = paths[iconName] || paths.star;
  return svg;
}

function renderDrawerWindow(body) {
  body.innerHTML = "";
  const tabsData = [
    { key: "messages", label: "Secret messages" },
    { key: "achievements", label: "Achievements" },
    { key: "pages", label: "Hidden pages" }
  ];

  const tabs = document.createElement("div");
  tabs.className = "section-tabs";
  tabsData.forEach((tab) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn ${appState.activeSecretTab === tab.key ? "is-active" : ""}`;
    btn.textContent = tab.label;
    btn.addEventListener("click", () => {
      appState.activeSecretTab = tab.key;
      appState.selectedHiddenPageId = null;
      playSfx("click");
      renderDrawerWindow(body);
    });
    tabs.appendChild(btn);
  });
  body.appendChild(tabs);

  if (appState.activeSecretTab === "messages") {
    const list = PORTFOLIO_CONFIG.secrets.secretMessages || [];
    if (!list.length) {
      renderEmptyDrawer(body, "No secret messages yet.");
      return;
    }
    list.forEach((entry) => {
      const item = typeof entry === "string" ? { id: entry, message: entry, triggerObject: "drawer" } : entry;
      const isHiddenElsewhere = item.triggerObject && item.triggerObject !== "drawer";
      const isFound = !isHiddenElsewhere || appState.discoveredSecretIds.includes(item.id);

      const panel = document.createElement("div");
      panel.className = "pixel-panel";
      if (isFound) {
        const msgP = document.createElement("p");
        msgP.style.margin = "0";
        msgP.textContent = item.message;
        panel.appendChild(msgP);
        if (isHiddenElsewhere) {
          const hint = document.createElement("p");
          hint.className = "meta-line";
          hint.style.margin = "6px 0 0";
          hint.textContent = `Discovered from: ${OBJECT_META[item.triggerObject]?.label || item.triggerObject}`;
          panel.appendChild(hint);
        }
      } else {
        const lockedP = document.createElement("p");
        lockedP.className = "meta-line";
        lockedP.style.margin = "0";
        lockedP.textContent = "Locked secret message — explore and click objects around the room to discover it.";
        panel.appendChild(lockedP);
      }
      body.appendChild(panel);
    });
  } else if (appState.activeSecretTab === "achievements") {
    const list = PORTFOLIO_CONFIG.secrets.achievements || [];
    if (!list.length) {
      renderEmptyDrawer(body, "No achievements added yet.");
      return;
    }
    list.forEach((ach) => {
      const unlocked = Boolean(ach.unlocked) || appState.visitorUnlockedAchievementIds.includes(ach.id);
      const card = document.createElement("div");
      card.className = `achievement-card ${unlocked ? "" : "is-locked"}`;

      const iconBox = document.createElement("div");
      iconBox.className = "ach-icon-box";
      iconBox.appendChild(buildPixelIconSvg(ach.icon || "star", unlocked));

      const info = document.createElement("div");
      const h = document.createElement("strong");
      h.textContent = ach.title || "Achievement";
      const statusLine = document.createElement("p");
      statusLine.className = "meta-line";
      statusLine.style.margin = "2px 0 4px";
      statusLine.textContent = unlocked ? "Unlocked" : "Locked";

      const p = document.createElement("p");
      p.style.margin = "0";
      p.textContent = ach.description || ach.detail || "";

      info.appendChild(h);
      info.appendChild(statusLine);
      info.appendChild(p);
      card.appendChild(iconBox);
      card.appendChild(info);
      body.appendChild(card);
    });
  } else {
    const list = PORTFOLIO_CONFIG.secrets.hiddenPages || [];
    if (!list.length) {
      renderEmptyDrawer(body, "No hidden pages added yet.");
      return;
    }

    if (appState.selectedHiddenPageId) {
      const page = list.find((p) => p.id === appState.selectedHiddenPageId);
      if (page) {
        const backBtn = document.createElement("button");
        backBtn.type = "button";
        backBtn.className = "tab-btn";
        backBtn.style.marginBottom = "12px";
        backBtn.textContent = "← All Hidden Pages";
        backBtn.addEventListener("click", () => {
          appState.selectedHiddenPageId = null;
          renderDrawerWindow(body);
        });
        body.appendChild(backBtn);

        const panel = document.createElement("div");
        panel.className = "pixel-panel";
        const h = document.createElement("h3");
        h.className = "panel-heading";
        h.textContent = page.title || "Hidden Page";
        panel.appendChild(h);

        if (page.image) {
          const img = document.createElement("img");
          img.className = "comfort-image";
          img.src = page.image;
          img.alt = page.title || "Hidden page image";
          panel.appendChild(img);
        }

        const txt = document.createElement("p");
        txt.style.whiteSpace = "pre-wrap";
        txt.textContent = page.text || "";
        panel.appendChild(txt);
        body.appendChild(panel);
        return;
      }
    }

    list.forEach((page) => {
      const panel = document.createElement("div");
      panel.className = "pixel-panel";
      const h = document.createElement("h3");
      h.className = "panel-heading";
      h.textContent = page.title || "Hidden Page";
      panel.appendChild(h);

      const method = page.unlockMethod || "open";
      const unlockedByEggs = method === "eggs" && appState.foundEggs.length >= 3;
      const isUnlocked = method === "open" || unlockedByEggs || appState.unlockedPageIds.includes(page.id);

      if (isUnlocked) {
        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "mini-link-btn";
        openBtn.textContent = "Read Hidden Page";
        openBtn.addEventListener("click", () => {
          appState.selectedHiddenPageId = page.id;
          playSfx("open");
          renderDrawerWindow(body);
        });
        panel.appendChild(openBtn);
      } else if (method === "eggs") {
        const info = document.createElement("p");
        info.className = "meta-line";
        info.style.margin = "0";
        info.textContent = `Locked · Find all 3 room easter eggs to unlock (${appState.foundEggs.length}/3 found)`;
        panel.appendChild(info);
      } else {
        const row = document.createElement("div");
        row.className = "btn-row";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "pixel-input";
        input.style.maxWidth = "200px";
        input.placeholder = "Enter secret code";

        const unlockBtn = document.createElement("button");
        unlockBtn.type = "button";
        unlockBtn.className = "mini-link-btn lavender";
        unlockBtn.textContent = "Unlock";
        unlockBtn.addEventListener("click", () => {
          if (input.value.trim().toLowerCase() === String(page.unlockCode || "").trim().toLowerCase()) {
            if (!appState.unlockedPageIds.includes(page.id)) {
              appState.unlockedPageIds.push(page.id);
              saveJsonArray(STORAGE_KEYS.unlockedPages, appState.unlockedPageIds);
            }
            playSfx("unlock");
            appState.selectedHiddenPageId = page.id;
            renderDrawerWindow(body);
          } else {
            playSfx("error");
            showToast("Incorrect secret code. (;ŏ﹏ŏ)");
          }
        });
        row.appendChild(input);
        row.appendChild(unlockBtn);
        panel.appendChild(row);
      }
      body.appendChild(panel);
    });
  }
}

function renderEmptyDrawer(body, message) {
  const empty = document.createElement("div");
  empty.className = "empty-gallery-box";
  empty.textContent = message;
  body.appendChild(empty);
}

/* 10. MAILBOX — CONTACT (INSTAGRAM ONLY) */
function renderMailboxWindow(body) {
  body.innerHTML = "";
  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  panel.style.textAlign = "center";
  panel.style.padding = "24px 16px";

  if (PORTFOLIO_CONFIG.instagram.profileImage) {
    const avatar = document.createElement("img");
    avatar.className = "mailbox-avatar";
    avatar.src = PORTFOLIO_CONFIG.instagram.profileImage;
    avatar.alt = PORTFOLIO_CONFIG.instagram.username;
    panel.appendChild(avatar);
  }

  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = "Instagram";

  const handle = document.createElement("p");
  handle.style.fontFamily = "var(--font-pixel)";
  handle.style.fontSize = "1.1rem";
  handle.style.margin = "10px 0 18px";
  handle.textContent = PORTFOLIO_CONFIG.instagram.username;

  const isPlaceholder = PORTFOLIO_CONFIG.instagram.username === "@YOUR_USERNAME";
  const link = document.createElement(isPlaceholder ? "button" : "a");
  link.className = "pixel-btn primary-btn";
  link.textContent = "Open Instagram";

  if (isPlaceholder) {
    link.type = "button";
    link.addEventListener("click", () => {
      playSfx("click");
      showToast(
        isOwnerMode()
          ? "Change your Instagram username in EDIT MY ROOM -> Manage Instagram"
          : "Instagram link hasn't been set yet."
      );
    });
  } else {
    link.href = PORTFOLIO_CONFIG.instagram.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  panel.appendChild(heading);
  panel.appendChild(handle);
  panel.appendChild(link);
  body.appendChild(panel);
}

/* 11. LEVI ACKERMAN WALL POSTER INSPECTOR */
function renderPosterWindow(body) {
  body.innerHTML = "";
  const owner = isOwnerMode();
  const savedPoster = PORTFOLIO_CONFIG.posterImage || "";
  const hasDraft = owner && appState.posterDraftImage !== null;
  const previewSrc = hasDraft ? appState.posterDraftImage : savedPoster;

  const card = document.createElement("div");
  card.className = "pixel-panel poster-inspect-card";

  const frame = document.createElement("div");
  frame.className = "poster-frame-wrap";
  frame.setAttribute("role", "button");
  frame.setAttribute("tabindex", "0");
  frame.setAttribute("aria-label", previewSrc ? "View Levi Ackerman poster larger" : "Levi Ackerman wall poster frame placeholder");

  const renderPlaceholder = (titleText, subText) => {
    frame.innerHTML = "";
    const fb = document.createElement("div");
    fb.className = "poster-empty-box";
    const t = document.createElement("strong");
    t.textContent = titleText || "LEVI ACKERMAN POSTER";
    const s = document.createElement("span");
    s.className = "meta-line";
    s.style.margin = "0";
    s.textContent = subText || (owner
      ? "No poster image uploaded yet. Tap Upload Poster Image below!"
      : "No poster image hung on the wall yet.");
    fb.appendChild(t);
    fb.appendChild(s);
    frame.appendChild(fb);
  };

  if (previewSrc) {
    const img = document.createElement("img");
    img.src = previewSrc;
    img.alt = "Levi Ackerman wall poster";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      renderPlaceholder("IMAGE NOT LOADED", "Check the file path or choose a JPG, PNG, or WEBP from this device.");
    });
    frame.appendChild(img);
  } else {
    renderPlaceholder();
  }

  const openPosterBigger = () => {
    if (previewSrc) {
      openLightbox(previewSrc, "LEVI ACKERMAN", "humanity's strongest soldier");
    } else {
      playSfx("click");
      showToast(owner ? "Choose a Levi Ackerman poster image below first!" : "The wall frame is currently empty.");
    }
  };
  frame.addEventListener("click", openPosterBigger);
  frame.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPosterBigger();
    }
  });

  const plaque = document.createElement("div");
  plaque.className = "poster-plaque";
  plaque.textContent = hasDraft ? "PREVIEW READY (NOT SAVED)" : "LEVI ACKERMAN";

  const quote = document.createElement("p");
  quote.className = "poster-quote";
  quote.textContent = "\"humanity's strongest soldier\"";

  const flavor = document.createElement("p");
  flavor.className = "meta-line";
  flavor.style.margin = "0";
  flavor.textContent = hasDraft
    ? "Preview looks good? Tap Save Poster to put it on your bedroom wall."
    : previewSrc
      ? "Aspect ratio preserved so nothing gets cropped. Tap Inspect Closer for full view."
      : owner
        ? "Upload a Levi Ackerman picture (JPG, JPEG, PNG, or WEBP) to hang it on the bedroom wall."
        : "Levi Ackerman wall frame.";

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  btnRow.style.justifyContent = "center";

  if (previewSrc) {
    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "mini-link-btn yellow";
    inspectBtn.textContent = "Inspect Closer";
    inspectBtn.addEventListener("click", openPosterBigger);
    btnRow.appendChild(inspectBtn);
  }

  if (owner) {
    const uploadInput = document.createElement("input");
    uploadInput.type = "file";
    uploadInput.accept = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
    uploadInput.className = "file-pick-input";

    const pickBtn = document.createElement("button");
    pickBtn.type = "button";
    pickBtn.className = "mini-link-btn";
    pickBtn.textContent = previewSrc ? "Replace Image" : "Upload Poster Image";
    pickBtn.addEventListener("click", () => {
      uploadInput.value = "";
      uploadInput.click();
    });

    uploadInput.addEventListener("change", async () => {
      const file = uploadInput.files?.[0];
      if (!file) return;
      if (!isAcceptedImageFile(file)) {
        playSfx("error");
        showToast("Please pick a JPG, JPEG, PNG, or WEBP image.");
        return;
      }
      try {
        const dataUrl = await processUploadedImageFile(file, 800, 0.78);
        appState.posterDraftImage = dataUrl;
        playSfx("open");
        showToast(`Preview loaded (${file.name}). Tap Save Poster to apply!`);
        renderPosterWindow(body);
      } catch (err) {
        playSfx("error");
        showToast(err?.message || "Could not read that image file. Try JPG, PNG, or WEBP.");
      }
    });

    btnRow.appendChild(uploadInput);
    btnRow.appendChild(pickBtn);

    if (hasDraft) {
      const savePosterBtn = document.createElement("button");
      savePosterBtn.type = "button";
      savePosterBtn.className = "mini-link-btn yellow";
      savePosterBtn.textContent = "Save Poster";
      savePosterBtn.addEventListener("click", () => {
        PORTFOLIO_CONFIG.posterImage = appState.posterDraftImage;
        appState.posterDraftImage = null;
        persistCmsConfig("poster");
        syncPosterRoomImage();
        playSfx("unlock");
        showToast("Levi poster saved onto your bedroom wall!");
        renderPosterWindow(body);
      });
      btnRow.appendChild(savePosterBtn);

      const discardBtn = document.createElement("button");
      discardBtn.type = "button";
      discardBtn.className = "mini-link-btn lavender";
      discardBtn.textContent = "Cancel Preview";
      discardBtn.addEventListener("click", () => {
        appState.posterDraftImage = null;
        playSfx("click");
        renderPosterWindow(body);
      });
      btnRow.appendChild(discardBtn);
    } else if (savedPoster) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "mini-link-btn danger-btn";
      removeBtn.textContent = "Remove Image";
      removeBtn.addEventListener("click", () => {
        PORTFOLIO_CONFIG.posterImage = "";
        persistCmsConfig("poster");
        syncPosterRoomImage();
        playSfx("close");
        showToast("Poster image removed.");
        renderPosterWindow(body);
      });
      btnRow.appendChild(removeBtn);
    }

    const cmsShortcutBtn = document.createElement("button");
    cmsShortcutBtn.type = "button";
    cmsShortcutBtn.className = "mini-link-btn lavender";
    cmsShortcutBtn.textContent = "Manage Poster in CMS";
    cmsShortcutBtn.addEventListener("click", () => {
      appState.activeCmsSection = "poster";
      openObjectWindow("cms");
    });
    btnRow.appendChild(cmsShortcutBtn);
  }

  card.appendChild(frame);
  card.appendChild(plaque);
  card.appendChild(quote);
  card.appendChild(flavor);
  if (btnRow.childElementCount > 0) {
    card.appendChild(btnRow);
  }

  if (owner) {
    const storageNote = document.createElement("p");
    storageNote.className = "cms-note";
    storageNote.textContent = "Owner Mode active: saved posters sync live via Firebase for all visitors. You can also manage a ./assets/images/ path or Download script.js inside EDIT MY ROOM.";
    card.appendChild(storageNote);
  }

  body.appendChild(card);
}

/* 12. OWNER ACCESS / AUTHENTICATION WINDOW */
function renderAuthWindow(body) {
  body.innerHTML = "";
  const panel = document.createElement("div");
  panel.className = "pixel-panel";

  const heading = document.createElement("h3");
  heading.className = "panel-heading";

  const owner = isOwnerMode();
  if (owner) {
    heading.textContent = "Owner Mode Active";
    const info = document.createElement("p");
    info.textContent = `Signed in as ${appState.ownerEmail || "keeelisha@gmail.com"}. Any changes you save inside EDIT MY ROOM publish live to Firebase for everyone visiting EL'S LITTLE WORLD.`;

    const btnRow = document.createElement("div");
    btnRow.className = "btn-row";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "pixel-btn primary-btn";
    editBtn.textContent = "Open EDIT MY ROOM";
    editBtn.addEventListener("click", () => {
      openObjectWindow("cms");
    });

    const reloadBtn = document.createElement("button");
    reloadBtn.type = "button";
    reloadBtn.className = "pixel-btn";
    reloadBtn.textContent = "Reload Published Data";
    reloadBtn.addEventListener("click", async () => {
      playSfx("click");
      await window.__EL_FIREBASE_BRIDGE__?.reloadPortfolio?.();
      showToast("Reloaded published room data.");
    });

    const outBtn = document.createElement("button");
    outBtn.type = "button";
    outBtn.className = "pixel-btn danger-btn";
    outBtn.textContent = "Sign Out (Visitor Mode)";
    outBtn.addEventListener("click", async () => {
      await window.__EL_FIREBASE_BRIDGE__?.signOutOwner?.();
      closeObjectWindow("cms");
      playSfx("close");
      showToast("Switched back to Visitor Mode.");
      renderAuthWindow(body);
    });

    btnRow.appendChild(editBtn);
    btnRow.appendChild(reloadBtn);
    btnRow.appendChild(outBtn);
    panel.appendChild(heading);
    panel.appendChild(info);
    panel.appendChild(btnRow);
  } else {
    heading.textContent = "Visitor Mode (Read-Only)";
    const info = document.createElement("p");
    info.textContent = "Everyone opens EL'S LITTLE WORLD in Visitor Mode. You can explore the whole room, pet Jamir, talk to Michaela & Marjorie, open every window, and hunt for easter eggs. Uploading and editing are locked to the site owner.";

    const note = document.createElement("p");
    note.className = "meta-line";
    note.textContent = "Are you El? Sign in with your verified owner Google account to unlock EDIT MY ROOM.";

    const btnRow = document.createElement("div");
    btnRow.className = "btn-row";

    const signInBtn = document.createElement("button");
    signInBtn.type = "button";
    signInBtn.className = "pixel-btn primary-btn";
    signInBtn.textContent = "Owner Google Sign-In";
    signInBtn.addEventListener("click", async () => {
      const bridge = window.__EL_FIREBASE_BRIDGE__;
      if (!bridge) {
        playSfx("error");
        showToast("Authentication is still initializing. Please try again in a moment. (;ŏ﹏ŏ)");
        return;
      }
      signInBtn.disabled = true;
      signInBtn.textContent = "Signing in...";
      const res = await bridge.signInOwner();
      signInBtn.disabled = false;
      signInBtn.textContent = "Owner Google Sign-In";

      if (res.ok) {
        playSfx("unlock");
        showToast("Welcome back, El! Owner Mode unlocked. (=^･ｪ･^=)");
        renderAuthWindow(body);
      } else if (res.reason === "not_owner") {
        playSfx("error");
        showToast(`Access denied for ${res.email || "that account"}. Visitor Mode only. ಠ_ಠ`);
      } else if (res.reason === "cancelled") {
        playSfx("click");
      } else {
        playSfx("error");
        showToast(res.reason || "Sign-in could not be completed. (;ŏ﹏ŏ)");
      }
    });

    btnRow.appendChild(signInBtn);
    panel.appendChild(heading);
    panel.appendChild(info);
    panel.appendChild(note);
    panel.appendChild(btnRow);
  }

  body.appendChild(panel);
}

/* ==========================================================================
   OWNER CONTENT MANAGEMENT SYSTEM ("EDIT MY ROOM")
   ========================================================================== */
const CMS_SECTIONS = [
  { key: "poster", label: "Manage Poster" },
  { key: "books", label: "Manage Books" },
  { key: "projects", label: "Manage Projects" },
  { key: "photography", label: "Manage Photography" },
  { key: "art", label: "Manage Art Gallery" },
  { key: "music", label: "Manage Music" },
  { key: "secretMessages", label: "Manage Secret Messages" },
  { key: "achievements", label: "Manage Achievements" },
  { key: "hiddenPages", label: "Manage Hidden Pages" },
  { key: "instagram", label: "Manage Instagram" },
  { key: "writing", label: "Manage Writing" },
  { key: "comfortZone", label: "Manage Comfort Zone" }
];

function createLabeledField(labelText, controlEl) {
  const wrap = document.createElement("label");
  wrap.className = "cms-label";
  const span = document.createElement("span");
  span.textContent = labelText;
  wrap.appendChild(span);
  wrap.appendChild(controlEl);
  return wrap;
}

function createTextInput(value, placeholder, type = "text") {
  const input = document.createElement("input");
  input.type = type;
  input.className = "pixel-input";
  input.value = value || "";
  input.placeholder = placeholder || "";
  return input;
}

function createTextArea(value, placeholder) {
  const area = document.createElement("textarea");
  area.className = "pixel-textarea";
  area.style.minHeight = "82px";
  area.value = value || "";
  area.placeholder = placeholder || "";
  return area;
}

function isAcceptedImageFile(file) {
  if (!file) return false;
  const mime = String(file.type || "").toLowerCase();
  const name = String(file.name || "").toLowerCase();
  // Some Android file pickers omit file.type (""), so allow empty MIME and validate on image decode
  if (!mime && !name) return false;
  if (mime) {
    return /^image\/(jpeg|jpg|png|webp|pjpeg)$/i.test(mime);
  }
  return /\.(jpe?g|png|webp)$/i.test(name);
}

function processUploadedImageFile(file, maxDim = 800, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file selected."));
      return;
    }
    if (!isAcceptedImageFile(file)) {
      reject(new Error("Unsupported format. Use JPG, JPEG, PNG, or WEBP."));
      return;
    }

    const loadBitmapAndResize = (src, isObjectUrl, fallbackDataUrl) => {
      const img = new Image();
      img.onload = () => {
        try {
          const origW = img.naturalWidth || img.width;
          const origH = img.naturalHeight || img.height;
          if (!origW || !origH) {
            if (isObjectUrl) URL.revokeObjectURL(src);
            reject(new Error("Image has invalid dimensions."));
            return;
          }
          let w = origW;
          let h = origH;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.max(1, Math.round((h * maxDim) / w));
              w = maxDim;
            } else {
              w = Math.max(1, Math.round((w * maxDim) / h));
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            if (isObjectUrl) URL.revokeObjectURL(src);
            if (fallbackDataUrl) {
              resolve(fallbackDataUrl);
            } else {
              reject(new Error("Canvas not available."));
            }
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          const lowerType = String(file.type || "").toLowerCase();
          const lowerName = String(file.name || "").toLowerCase();
          const isPng = lowerType === "image/png" || /\.png$/i.test(lowerName);
          const outMime = isPng && file.size < 320000 ? "image/png" : "image/jpeg";
          const resultUrl = canvas.toDataURL(outMime, quality);
          if (isObjectUrl) URL.revokeObjectURL(src);
          resolve(resultUrl);
        } catch {
          if (isObjectUrl) URL.revokeObjectURL(src);
          if (fallbackDataUrl) {
            resolve(fallbackDataUrl);
          } else {
            reject(new Error("Could not process that image."));
          }
        }
      };
      img.onerror = () => {
        if (isObjectUrl) URL.revokeObjectURL(src);
        if (fallbackDataUrl && fallbackDataUrl.startsWith("data:image/")) {
          resolve(fallbackDataUrl);
        } else {
          reject(new Error("Could not decode image. Please pick a JPG, PNG, or WEBP file."));
        }
      };
      img.src = src;
    };

    const reader = new FileReader();
    reader.onload = () => {
      const rawResult = typeof reader.result === "string" ? reader.result : "";
      if (rawResult) {
        loadBitmapAndResize(rawResult, false, rawResult);
      } else if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        const objUrl = URL.createObjectURL(file);
        loadBitmapAndResize(objUrl, true, "");
      } else {
        reject(new Error("Could not read file contents."));
      }
    };
    reader.onerror = () => {
      if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        const objUrl = URL.createObjectURL(file);
        loadBitmapAndResize(objUrl, true, "");
      } else {
        reject(new Error("FileReader could not read the selected file."));
      }
    };
    reader.readAsDataURL(file);
  });
}

// Keep alias so both upload helpers share the exact same tested implementation
const compressImageFile = processUploadedImageFile;

function readAndResizeImage(file, callback, onError) {
  processUploadedImageFile(file, 800, 0.78)
    .then((dataUrl) => callback(dataUrl))
    .catch((err) => {
      if (typeof onError === "function") {
        onError(err);
      } else {
        playSfx("error");
        showToast(err?.message || "Could not load that image.");
      }
    });
}

function createImageUploader(initialValue, assetFolderHint, onChange) {
  const box = document.createElement("div");
  box.className = "upload-box";

  let currentValue = initialValue || "";

  const previewRow = document.createElement("div");
  previewRow.className = "upload-preview-row";

  const previewImg = document.createElement("img");
  previewImg.className = "upload-preview-img";
  previewImg.alt = "Image preview";
  if (currentValue) {
    previewImg.src = currentValue;
  } else {
    previewImg.style.display = "none";
  }

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
  fileInput.className = "file-pick-input";

  const pickBtn = document.createElement("button");
  pickBtn.type = "button";
  pickBtn.className = "file-pick-label";
  pickBtn.textContent = "Upload JPG / PNG / WEBP";
  pickBtn.addEventListener("click", () => {
    fileInput.value = "";
    fileInput.click();
  });

  const clearImgBtn = document.createElement("button");
  clearImgBtn.type = "button";
  clearImgBtn.className = "mini-link-btn danger-btn";
  clearImgBtn.textContent = "Remove Image";
  clearImgBtn.style.display = currentValue ? "inline-flex" : "none";

  const pathInput = createTextInput(
    currentValue.startsWith("data:") ? "" : currentValue,
    `Or GitHub file path (e.g. ${assetFolderHint}my-image.jpg)`
  );

  const note = document.createElement("p");
  note.className = "cms-note";
  note.textContent = `Uploaded images sync live via Firebase when you save. For large collections or GitHub Pages, you can also put files in ${assetFolderHint}, enter the path above, and Download script.js.`;

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (!isAcceptedImageFile(file)) {
      playSfx("error");
      showToast("Please choose a JPG, JPEG, PNG, or WEBP image.");
      return;
    }
    try {
      const dataUrl = await processUploadedImageFile(file, 800, 0.78);
      currentValue = dataUrl;
      previewImg.src = dataUrl;
      previewImg.style.display = "block";
      clearImgBtn.style.display = "inline-flex";
      onChange(currentValue);
      playSfx("open");
      showToast(`Preview ready (${file.name}). Remember to tap Save!`);
    } catch (err) {
      playSfx("error");
      showToast(err?.message || "Could not load that image.");
    }
  });

  pathInput.addEventListener("input", () => {
    currentValue = pathInput.value.trim();
    if (currentValue) {
      previewImg.src = currentValue;
      previewImg.style.display = "block";
      clearImgBtn.style.display = "inline-flex";
    } else {
      previewImg.style.display = "none";
      clearImgBtn.style.display = "none";
    }
    onChange(currentValue);
  });

  clearImgBtn.addEventListener("click", () => {
    currentValue = "";
    fileInput.value = "";
    pathInput.value = "";
    previewImg.style.display = "none";
    clearImgBtn.style.display = "none";
    onChange("");
    playSfx("click");
  });

  previewRow.appendChild(previewImg);
  previewRow.appendChild(fileInput);
  previewRow.appendChild(pickBtn);
  previewRow.appendChild(clearImgBtn);

  box.appendChild(previewRow);
  box.appendChild(pathInput);
  box.appendChild(note);

  return {
    el: box,
    getValue: () => currentValue
  };
}

function renderCmsWindow(body) {
  if (!isOwnerMode()) {
    body.innerHTML = "";
    return;
  }
  body.innerHTML = "";

  // Top Cloud Sync / Publish / Account Bar
  const pubBar = document.createElement("div");
  pubBar.className = "cms-publish-bar";

  const statusText = document.createElement("span");
  statusText.className = "cms-note";
  statusText.style.color = "var(--ink)";
  statusText.style.fontWeight = "600";
  statusText.textContent = appState.hasCloudSaved
    ? "Cloud sync active — edits save live for all visitors."
    : `Owner Mode (${appState.ownerEmail || "keeelisha@gmail.com"}) — edits publish live to visitors.`;

  const pubActions = document.createElement("div");
  pubActions.className = "btn-row";
  pubActions.style.marginTop = "0";

  const syncAllBtn = document.createElement("button");
  syncAllBtn.type = "button";
  syncAllBtn.className = "mini-link-btn yellow";
  syncAllBtn.textContent = "Sync All to Cloud";
  syncAllBtn.addEventListener("click", () => {
    persistCmsConfig("all");
    playSfx("open");
    showToast("Syncing all sections to cloud...");
  });

  const dlBtn = document.createElement("button");
  dlBtn.type = "button";
  dlBtn.className = "mini-link-btn";
  dlBtn.textContent = "Download script.js";
  dlBtn.addEventListener("click", () => exportUpdatedScript(body));

  const signOutBtn = document.createElement("button");
  signOutBtn.type = "button";
  signOutBtn.className = "mini-link-btn danger-btn";
  signOutBtn.textContent = "Sign Out";
  signOutBtn.addEventListener("click", async () => {
    await window.__EL_FIREBASE_BRIDGE__?.signOutOwner?.();
    closeObjectWindow("cms");
    playSfx("close");
    showToast("Signed out of Owner Mode.");
  });

  pubActions.appendChild(syncAllBtn);
  pubActions.appendChild(dlBtn);
  pubActions.appendChild(signOutBtn);
  pubBar.appendChild(statusText);
  pubBar.appendChild(pubActions);
  body.appendChild(pubBar);

  // Two-column CMS shell (scrollable tabs on tablet/mobile)
  const shell = document.createElement("div");
  shell.className = "cms-shell";

  const nav = document.createElement("nav");
  nav.className = "cms-nav";
  nav.setAttribute("aria-label", "Editing panel sections");

  CMS_SECTIONS.forEach((sec) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cms-nav-btn ${appState.activeCmsSection === sec.key ? "is-active" : ""}`;
    btn.textContent = sec.label;
    btn.addEventListener("click", () => {
      appState.activeCmsSection = sec.key;
      appState.cmsConfirmKey = null;
      playSfx("click");
      renderCmsWindow(body);
    });
    nav.appendChild(btn);
  });

  const main = document.createElement("div");
  main.className = "cms-main";

  switch (appState.activeCmsSection) {
    case "poster": renderCmsPoster(main); break;
    case "books": renderCmsBooks(main); break;
    case "projects": renderCmsProjects(main); break;
    case "photography": renderCmsPhotography(main); break;
    case "art": renderCmsArt(main); break;
    case "music": renderCmsMusic(main); break;
    case "secretMessages": renderCmsSecretMessages(main); break;
    case "achievements": renderCmsAchievements(main); break;
    case "hiddenPages": renderCmsHiddenPages(main); break;
    case "instagram": renderCmsInstagram(main); break;
    case "writing": renderCmsWriting(main); break;
    case "comfortZone": renderCmsComfortZone(main); break;
  }

  shell.appendChild(nav);
  shell.appendChild(main);
  body.appendChild(shell);
}

/* --- CMS SECTION 0: MANAGE LEVI ACKERMAN POSTER --- */
function renderCmsPoster(container) {
  const savedPoster = PORTFOLIO_CONFIG.posterImage || "";
  const stagedSrc = appState.posterDraftImage !== null ? appState.posterDraftImage : savedPoster;
  const hasDraft = appState.posterDraftImage !== null;

  const panel = document.createElement("div");
  panel.className = "pixel-panel";

  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = "Wall Poster Frame (Levi Ackerman)";
  panel.appendChild(heading);

  const sub = document.createElement("p");
  sub.className = "meta-line";
  sub.textContent = "Upload JPG, JPEG, PNG, or WEBP. Aspect ratio is always preserved so Levi's face is never cropped.";
  panel.appendChild(sub);

  // Live Preview Stage (Preview BEFORE saving)
  const previewStage = document.createElement("div");
  previewStage.className = "poster-preview-stage";

  if (stagedSrc) {
    const img = document.createElement("img");
    img.src = stagedSrc;
    img.alt = "Levi Ackerman poster preview";
    img.addEventListener("error", () => {
      previewStage.innerHTML = "";
      const errMsg = document.createElement("p");
      errMsg.className = "cms-note";
      errMsg.textContent = "Preview could not load that path. Choose an image file or check the ./assets/images/ filename.";
      previewStage.appendChild(errMsg);
    });
    previewStage.appendChild(img);
  } else {
    const emptyText = document.createElement("p");
    emptyText.className = "cms-note";
    emptyText.textContent = "Clean empty wall frame placeholder (no poster uploaded yet).";
    previewStage.appendChild(emptyText);
  }

  panel.appendChild(previewStage);

  // Hidden file input + explicit button for reliable Android tablet picker
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
  fileInput.className = "file-pick-input";

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";

  const pickBtn = document.createElement("button");
  pickBtn.type = "button";
  pickBtn.className = "pixel-btn";
  pickBtn.textContent = stagedSrc ? "Replace Poster Image" : "Upload Poster Image";
  pickBtn.addEventListener("click", () => {
    fileInput.value = "";
    fileInput.click();
  });

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (!isAcceptedImageFile(file)) {
      playSfx("error");
      showToast("Please pick a JPG, JPEG, PNG, or WEBP image.");
      return;
    }
    try {
      const dataUrl = await processUploadedImageFile(file, 800, 0.78);
      appState.posterDraftImage = dataUrl;
      playSfx("open");
      showToast(`Preview ready (${file.name}). Tap Save Poster to update the room!`);
      renderCmsWindow(container.closest(".win-body"));
    } catch (err) {
      playSfx("error");
      showToast(err?.message || "Could not load that image.");
    }
  });

  btnRow.appendChild(fileInput);
  btnRow.appendChild(pickBtn);

  if (hasDraft) {
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "pixel-btn primary-btn";
    saveBtn.textContent = "Save Poster";
    saveBtn.addEventListener("click", () => {
      PORTFOLIO_CONFIG.posterImage = appState.posterDraftImage || "";
      appState.posterDraftImage = null;
      persistCmsConfig("poster");
      syncPosterRoomImage();
      playSfx("unlock");
      showToast("Wall poster saved and updated in the room!");
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(saveBtn);

    const cancelDraftBtn = document.createElement("button");
    cancelDraftBtn.type = "button";
    cancelDraftBtn.className = "pixel-btn";
    cancelDraftBtn.textContent = "Cancel Preview";
    cancelDraftBtn.addEventListener("click", () => {
      appState.posterDraftImage = null;
      playSfx("click");
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelDraftBtn);
  }

  if (savedPoster || stagedSrc) {
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "pixel-btn danger-btn";
    removeBtn.textContent = "Remove Image";
    removeBtn.addEventListener("click", () => {
      appState.posterDraftImage = null;
      PORTFOLIO_CONFIG.posterImage = "";
      persistCmsConfig("poster");
      syncPosterRoomImage();
      playSfx("close");
      showToast("Poster image removed (showing clean frame placeholder).");
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(removeBtn);
  }

  panel.appendChild(btnRow);

  // Optional GitHub Pages relative image path field
  const pathForm = document.createElement("form");
  pathForm.className = "cms-form-grid";
  pathForm.style.marginTop = "12px";

  const pathInput = createTextInput(
    stagedSrc.startsWith("data:") ? "" : stagedSrc,
    "./assets/images/levi.jpg"
  );
  pathForm.appendChild(createLabeledField("Or GitHub Repository Image Path (Permanent for all visitors)", pathInput));

  const pathRow = document.createElement("div");
  pathRow.className = "btn-row";
  pathRow.style.marginTop = "0";
  const previewPathBtn = document.createElement("button");
  previewPathBtn.type = "button";
  previewPathBtn.className = "mini-link-btn";
  previewPathBtn.textContent = "Preview Path";
  previewPathBtn.addEventListener("click", () => {
    appState.posterDraftImage = pathInput.value.trim();
    playSfx("click");
    renderCmsWindow(container.closest(".win-body"));
  });

  const savePathBtn = document.createElement("button");
  savePathBtn.type = "submit";
  savePathBtn.className = "mini-link-btn yellow";
  savePathBtn.textContent = "Save Path to Poster";
  pathRow.appendChild(previewPathBtn);
  pathRow.appendChild(savePathBtn);
  pathForm.appendChild(pathRow);

  pathForm.addEventListener("submit", (e) => {
    e.preventDefault();
    PORTFOLIO_CONFIG.posterImage = pathInput.value.trim();
    appState.posterDraftImage = null;
    persistCmsConfig("poster");
    syncPosterRoomImage();
    playSfx("unlock");
    showToast(PORTFOLIO_CONFIG.posterImage ? "Poster path saved!" : "Poster cleared.");
    renderCmsWindow(container.closest(".win-body"));
  });

  panel.appendChild(pathForm);

  const infoBox = document.createElement("div");
  infoBox.className = "cms-banner";
  infoBox.style.marginTop = "12px";
  infoBox.style.marginBottom = "0";
  infoBox.textContent = "Owner Mode Note: Uploaded poster images publish live via Firebase for everyone visiting your site. You can also place an image in ./assets/images/, save its path, or Download script.js above for static GitHub Pages backups.";
  panel.appendChild(infoBox);

  container.appendChild(panel);
}

async function exportUpdatedScript(body) {
  const configCode = `const DEFAULT_PORTFOLIO_CONFIG = ${JSON.stringify(PORTFOLIO_CONFIG, null, 2)};`;
  try {
    const res = await fetch("./script.js");
    if (!res.ok) throw new Error("fetch failed");
    const source = await res.text();
    const startTag = "/* __CONFIG_START__ */";
    const endTag = "/* __CONFIG_END__ */";
    const sIdx = source.indexOf(startTag);
    const eIdx = source.indexOf(endTag);
    if (sIdx === -1 || eIdx === -1) throw new Error("markers missing");

    const updatedSource = source.slice(0, sIdx + startTag.length) + "\n" + configCode + "\n" + source.slice(eIdx);
    const blob = new Blob([updatedSource], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "script.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    playSfx("unlock");
    showToast("Downloaded updated script.js! Upload it to your GitHub repo to publish.");
  } catch {
    // Fallback when opened locally via file:// where fetch is restricted
    const existing = body.querySelector(".cms-export-fallback");
    if (existing) existing.remove();
    const box = document.createElement("div");
    box.className = "pixel-panel cms-export-fallback";
    const p = document.createElement("p");
    p.className = "cms-note";
    p.textContent = "Copy this block and replace DEFAULT_PORTFOLIO_CONFIG at the top of script.js on GitHub:";
    const ta = createTextArea(configCode, "");
    ta.style.minHeight = "140px";
    ta.readOnly = true;
    box.appendChild(p);
    box.appendChild(ta);
    body.prepend(box);
    playSfx("click");
  }
}

/* --- CMS SECTION 1: MANAGE BOOKS --- */
function renderCmsBooks(container) {
  const editing = appState.cmsEditingBookId
    ? PORTFOLIO_CONFIG.books.find((b) => b.id === appState.cmsEditingBookId)
    : null;

  const formPanel = document.createElement("div");
  formPanel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Book: ${editing.title}` : "Add New Book";
  formPanel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";

  const titleIn = createTextInput(editing?.title, "Book title");
  const authorIn = createTextInput(editing?.author, "Author name");
  const ratingIn = createTextInput(editing?.rating, "e.g. 5 / 5");
  const statusSelect = document.createElement("select");
  statusSelect.className = "cms-select";
  ["Finished", "Reading", "Want to Read", "Re-reading"].forEach((st) => {
    const opt = document.createElement("option");
    opt.value = st;
    opt.textContent = st;
    if ((editing?.readingStatus || "Finished") === st) opt.selected = true;
    statusSelect.appendChild(opt);
  });

  const colorSelect = document.createElement("select");
  colorSelect.className = "cms-select";
  const spineChoices = [
    { v: "#B5185F", l: "Cherry Rose" },
    { v: "#35C1C2", l: "Strong Cyan" },
    { v: "#D0E86E", l: "Lime Cream" },
    { v: "#FEFEE0", l: "Light Yellow" },
    { v: "#8B5A3C", l: "Warm Wood" }
  ];
  if (editing?.spineColor && !spineChoices.some((c) => c.v === editing.spineColor)) {
    spineChoices.push({ v: editing.spineColor, l: `Saved (${editing.spineColor})` });
  }
  spineChoices.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.v;
    opt.textContent = c.l;
    if ((editing?.spineColor || "#B5185F") === c.v) opt.selected = true;
    colorSelect.appendChild(opt);
  });

  let coverVal = editing?.coverImage || "";
  const coverUploader = createImageUploader(coverVal, "./assets/images/", (val) => { coverVal = val; });

  const descIn = createTextArea(editing?.description, "Book description...");
  const thoughtsIn = createTextArea(editing?.thoughts, "Your personal thoughts...");

  form.appendChild(createLabeledField("Book Title *", titleIn));
  form.appendChild(createLabeledField("Author", authorIn));
  form.appendChild(createLabeledField("Reading Status", statusSelect));
  form.appendChild(createLabeledField("Personal Rating", ratingIn));
  form.appendChild(createLabeledField("Shelf Spine Color", colorSelect));
  form.appendChild(createLabeledField("Book Cover Image (Optional)", coverUploader.el));
  form.appendChild(createLabeledField("Description", descIn));
  form.appendChild(createLabeledField("Personal Thoughts", thoughtsIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Book" : "Add Book";
  btnRow.appendChild(saveBtn);

  if (editing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "pixel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      appState.cmsEditingBookId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelBtn);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!titleIn.value.trim()) {
      playSfx("error");
      showToast("Please enter a book title.");
      return;
    }
    const payload = {
      id: editing ? editing.id : `book-${Date.now()}`,
      title: titleIn.value.trim(),
      author: authorIn.value.trim(),
      coverImage: coverVal,
      spineColor: colorSelect.value,
      rating: ratingIn.value.trim(),
      readingStatus: statusSelect.value,
      description: descIn.value.trim(),
      thoughts: thoughtsIn.value.trim()
    };
    if (editing) {
      const idx = PORTFOLIO_CONFIG.books.findIndex((b) => b.id === editing.id);
      if (idx !== -1) PORTFOLIO_CONFIG.books[idx] = payload;
      appState.cmsEditingBookId = null;
    } else {
      PORTFOLIO_CONFIG.books.push(payload);
    }
    persistCmsConfig("books");
    playSfx("open");
    showToast("Bookshelf updated!");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  formPanel.appendChild(form);
  container.appendChild(formPanel);

  // List of current books
  const listHeading = document.createElement("h3");
  listHeading.className = "panel-heading";
  listHeading.textContent = `Books on Shelf (${PORTFOLIO_CONFIG.books.length})`;
  container.appendChild(listHeading);

  PORTFOLIO_CONFIG.books.forEach((book) => {
    const row = document.createElement("div");
    row.className = "cms-list-item";

    const info = document.createElement("div");
    info.innerHTML = "";
    const t = document.createElement("strong");
    t.textContent = book.title;
    const m = document.createElement("p");
    m.className = "meta-line";
    m.style.margin = "2px 0 0";
    m.textContent = [book.author, book.readingStatus, book.rating].filter(Boolean).join(" · ");
    info.appendChild(t);
    info.appendChild(m);

    const actions = document.createElement("div");
    actions.className = "btn-row";
    actions.style.marginTop = "0";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "mini-link-btn yellow";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      appState.cmsEditingBookId = book.id;
      playSfx("click");
      renderCmsWindow(container.closest(".win-body"));
    });

    const delKey = `book-${book.id}`;
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = appState.cmsConfirmKey === delKey ? "Confirm?" : "Delete";
    delBtn.addEventListener("click", () => {
      if (appState.cmsConfirmKey !== delKey) {
        appState.cmsConfirmKey = delKey;
        renderCmsWindow(container.closest(".win-body"));
        return;
      }
      PORTFOLIO_CONFIG.books = PORTFOLIO_CONFIG.books.filter((b) => b.id !== book.id);
      if (appState.cmsEditingBookId === book.id) appState.cmsEditingBookId = null;
      appState.cmsConfirmKey = null;
      persistCmsConfig("books");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    if (book.coverImage) {
      const thumb = document.createElement("img");
      thumb.className = "cms-item-thumb";
      thumb.src = book.coverImage;
      thumb.alt = book.title;
      row.appendChild(thumb);
    }
    row.appendChild(info);
    row.appendChild(actions);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 2: MANAGE PROJECTS --- */
function renderCmsProjects(container) {
  const editing = appState.cmsEditingProjectId
    ? PORTFOLIO_CONFIG.projects.find((p) => p.id === appState.cmsEditingProjectId)
    : null;

  const formPanel = document.createElement("div");
  formPanel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Project: ${editing.title}` : "Add New Project";
  formPanel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";

  const codeIn = createTextInput(editing?.code, `e.g. PROJECT 00${PORTFOLIO_CONFIG.projects.length + 1}`);
  const titleIn = createTextInput(editing?.title, "Project title");
  const statusIn = createTextInput(editing?.status, "e.g. In progress / Unfinished game");
  const dateIn = createTextInput(editing?.createdDate, "", "date");
  const descIn = createTextArea(editing?.description, "Project description...");
  const techIn = createTextInput(editing?.technologies, "e.g. HTML5, JavaScript, CSS");
  const ghIn = createTextInput(editing?.githubUrl, "https://github.com/...", "url");
  const demoIn = createTextInput(editing?.demoUrl, "https://...", "url");
  const notesIn = createTextArea(editing?.devNotes, "Development notes...");

  // Multi-screenshot manager inside project form
  const draftKey = editing ? `proj-${editing.id}` : "proj-new";
  if (!appState.cmsDraftMedia[draftKey]) {
    appState.cmsDraftMedia[draftKey] = editing ? cloneDeep(getProjectScreenshots(editing)) : [];
  }
  const shotsList = appState.cmsDraftMedia[draftKey];

  const shotsPanel = document.createElement("div");
  shotsPanel.className = "pixel-panel";
  shotsPanel.style.background = "var(--teal-inset)";
  const shotsHead = document.createElement("strong");
  shotsHead.textContent = `Project Screenshots (${shotsList.length})`;
  shotsPanel.appendChild(shotsHead);

  shotsList.forEach((shot, idx) => {
    const sRow = document.createElement("div");
    sRow.className = "cms-list-item";
    sRow.style.marginTop = "8px";
    const img = document.createElement("img");
    img.className = "cms-item-thumb";
    img.src = shot.src;
    img.alt = `Screenshot ${idx + 1}`;
    const cap = document.createElement("span");
    cap.textContent = shot.caption || `Screenshot ${idx + 1}`;
    const rmBtn = document.createElement("button");
    rmBtn.type = "button";
    rmBtn.className = "mini-link-btn danger-btn";
    rmBtn.textContent = "Remove";
    rmBtn.addEventListener("click", () => {
      shotsList.splice(idx, 1);
      renderCmsWindow(container.closest(".win-body"));
    });
    sRow.appendChild(img);
    sRow.appendChild(cap);
    sRow.appendChild(rmBtn);
    shotsPanel.appendChild(sRow);
  });

  let newShotSrc = "";
  const newShotUploader = createImageUploader("", "./assets/images/", (val) => { newShotSrc = val; });
  const newShotCap = createTextInput("", "Optional screenshot caption");
  const addShotBtn = document.createElement("button");
  addShotBtn.type = "button";
  addShotBtn.className = "mini-link-btn";
  addShotBtn.textContent = "+ Add Screenshot to List";
  addShotBtn.addEventListener("click", () => {
    if (!newShotSrc) {
      playSfx("error");
      showToast("Upload an image or type a file path first.");
      return;
    }
    shotsList.push({ src: newShotSrc, caption: newShotCap.value.trim() });
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  });

  shotsPanel.appendChild(newShotUploader.el);
  shotsPanel.appendChild(newShotCap);
  const addShotRow = document.createElement("div");
  addShotRow.className = "btn-row";
  addShotRow.appendChild(addShotBtn);
  shotsPanel.appendChild(addShotRow);

  form.appendChild(createLabeledField("Project Label / Code", codeIn));
  form.appendChild(createLabeledField("Project Title *", titleIn));
  form.appendChild(createLabeledField("Development Status", statusIn));
  form.appendChild(createLabeledField("Creation Date", dateIn));
  form.appendChild(createLabeledField("Description", descIn));
  form.appendChild(createLabeledField("Technologies Used", techIn));
  form.appendChild(createLabeledField("GitHub Repository URL", ghIn));
  form.appendChild(createLabeledField("Live Demo URL", demoIn));
  form.appendChild(createLabeledField("Development Notes", notesIn));
  form.appendChild(shotsPanel);

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Project" : "Add Project";
  btnRow.appendChild(saveBtn);

  if (editing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "pixel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      delete appState.cmsDraftMedia[draftKey];
      appState.cmsEditingProjectId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelBtn);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!titleIn.value.trim()) {
      playSfx("error");
      showToast("Please enter a project title.");
      return;
    }
    const payload = {
      id: editing ? editing.id : `project-${Date.now()}`,
      code: codeIn.value.trim() || `PROJECT 00${PORTFOLIO_CONFIG.projects.length + 1}`,
      title: titleIn.value.trim(),
      status: statusIn.value.trim() || "In progress",
      createdDate: dateIn.value,
      description: descIn.value.trim(),
      technologies: techIn.value.trim(),
      githubUrl: ghIn.value.trim(),
      demoUrl: demoIn.value.trim(),
      devNotes: notesIn.value.trim(),
      screenshots: cloneDeep(shotsList)
    };
    if (editing) {
      const idx = PORTFOLIO_CONFIG.projects.findIndex((p) => p.id === editing.id);
      if (idx !== -1) PORTFOLIO_CONFIG.projects[idx] = payload;
      appState.cmsEditingProjectId = null;
    } else {
      PORTFOLIO_CONFIG.projects.push(payload);
    }
    delete appState.cmsDraftMedia[draftKey];
    persistCmsConfig("projects");
    playSfx("open");
    showToast("Projects updated!");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  formPanel.appendChild(form);
  container.appendChild(formPanel);

  PORTFOLIO_CONFIG.projects.forEach((proj) => {
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const info = document.createElement("div");
    const t = document.createElement("strong");
    t.textContent = `${proj.code ? proj.code + ": " : ""}${proj.title}`;
    const m = document.createElement("p");
    m.className = "meta-line";
    m.style.margin = "2px 0 0";
    m.textContent = `${proj.status} · ${getProjectScreenshots(proj).length} screenshots`;
    info.appendChild(t);
    info.appendChild(m);

    const actions = document.createElement("div");
    actions.className = "btn-row";
    actions.style.marginTop = "0";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "mini-link-btn yellow";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      appState.cmsEditingProjectId = proj.id;
      delete appState.cmsDraftMedia[`proj-${proj.id}`];
      playSfx("click");
      renderCmsWindow(container.closest(".win-body"));
    });

    const delKey = `proj-${proj.id}`;
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = appState.cmsConfirmKey === delKey ? "Confirm?" : "Delete";
    delBtn.addEventListener("click", () => {
      if (appState.cmsConfirmKey !== delKey) {
        appState.cmsConfirmKey = delKey;
        renderCmsWindow(container.closest(".win-body"));
        return;
      }
      PORTFOLIO_CONFIG.projects = PORTFOLIO_CONFIG.projects.filter((p) => p.id !== proj.id);
      appState.cmsConfirmKey = null;
      persistCmsConfig("projects");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    row.appendChild(info);
    row.appendChild(actions);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 3: MANAGE PHOTOGRAPHY --- */
function renderCmsPhotography(container) {
  const editing = appState.cmsEditingPhotoId
    ? PORTFOLIO_CONFIG.photos.find((p) => p.id === appState.cmsEditingPhotoId)
    : null;

  const formPanel = document.createElement("div");
  formPanel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? "Edit Photograph" : "Upload New Photograph";
  formPanel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";

  let photoSrc = editing?.src || "";
  const uploader = createImageUploader(photoSrc, "./assets/images/", (val) => { photoSrc = val; });
  const capIn = createTextInput(editing?.caption || editing?.title, "Photo caption");
  const dateIn = createTextInput(editing?.date, "", "date");
  const locIn = createTextInput(editing?.location, "Optional location");

  form.appendChild(createLabeledField("Photograph Image *", uploader.el));
  form.appendChild(createLabeledField("Caption", capIn));
  form.appendChild(createLabeledField("Date", dateIn));
  form.appendChild(createLabeledField("Location (Optional)", locIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Photograph" : "Add Photograph";
  btnRow.appendChild(saveBtn);

  if (editing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "pixel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      appState.cmsEditingPhotoId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelBtn);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!photoSrc) {
      playSfx("error");
      showToast("Please upload a photo or provide a file path.");
      return;
    }
    const payload = {
      id: editing ? editing.id : `photo-${Date.now()}`,
      src: photoSrc,
      title: capIn.value.trim() || "Photograph",
      caption: capIn.value.trim(),
      date: dateIn.value,
      location: locIn.value.trim()
    };
    if (editing) {
      const idx = PORTFOLIO_CONFIG.photos.findIndex((p) => p.id === editing.id);
      if (idx !== -1) PORTFOLIO_CONFIG.photos[idx] = payload;
      appState.cmsEditingPhotoId = null;
    } else {
      PORTFOLIO_CONFIG.photos.unshift(payload);
    }
    persistCmsConfig("photos");
    playSfx("open");
    showToast("Photography gallery updated!");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  formPanel.appendChild(form);
  container.appendChild(formPanel);

  PORTFOLIO_CONFIG.photos.forEach((photo, idx) => {
    if (!photo.id) photo.id = `photo-legacy-${idx}`;
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const thumb = document.createElement("img");
    thumb.className = "cms-item-thumb";
    thumb.src = photo.src;
    thumb.alt = photo.caption || "Photo";

    const info = document.createElement("div");
    const t = document.createElement("strong");
    t.textContent = photo.caption || photo.title || "Untitled Photo";
    const m = document.createElement("p");
    m.className = "meta-line";
    m.style.margin = "2px 0 0";
    m.textContent = [photo.date, photo.location].filter(Boolean).join(" · ");
    info.appendChild(t);
    info.appendChild(m);

    const actions = document.createElement("div");
    actions.className = "btn-row";
    actions.style.marginTop = "0";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "mini-link-btn yellow";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      appState.cmsEditingPhotoId = photo.id;
      renderCmsWindow(container.closest(".win-body"));
    });
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      PORTFOLIO_CONFIG.photos = PORTFOLIO_CONFIG.photos.filter((p) => p.id !== photo.id);
      persistCmsConfig("photos");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    row.appendChild(thumb);
    row.appendChild(info);
    row.appendChild(actions);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 4: MANAGE ART GALLERY --- */
function findArtworkById(artId) {
  for (const cat of ART_CATEGORIES) {
    const arr = PORTFOLIO_CONFIG.artwork[cat.key] || [];
    const found = arr.find((a) => a.id === artId);
    if (found) return { item: found, category: cat.key };
  }
  return null;
}

function renderCmsArt(container) {
  const found = appState.cmsEditingArtId ? findArtworkById(appState.cmsEditingArtId) : null;
  const editing = found?.item || null;

  const formPanel = document.createElement("div");
  formPanel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Artwork: ${editing.title}` : "Upload New Artwork";
  formPanel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";

  let artSrc = editing?.src || "";
  const uploader = createImageUploader(artSrc, "./assets/artwork/", (val) => { artSrc = val; });
  const titleIn = createTextInput(editing?.title, "Artwork title");

  const catSelect = document.createElement("select");
  catSelect.className = "cms-select";
  ART_CATEGORIES.forEach((cat) => {
    const opt = document.createElement("option");
    opt.value = cat.key;
    opt.textContent = cat.label;
    if ((found?.category || "digital") === cat.key) opt.selected = true;
    catSelect.appendChild(opt);
  });

  const dateIn = createTextInput(editing?.date, "", "date");
  const descIn = createTextArea(editing?.description, "Description...");
  const noteIn = createTextArea(editing?.note, "Optional personal notes...");

  form.appendChild(createLabeledField("Artwork Image *", uploader.el));
  form.appendChild(createLabeledField("Title *", titleIn));
  form.appendChild(createLabeledField("Category", catSelect));
  form.appendChild(createLabeledField("Date", dateIn));
  form.appendChild(createLabeledField("Description", descIn));
  form.appendChild(createLabeledField("Personal Notes (Optional)", noteIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Artwork" : "Add Artwork";
  btnRow.appendChild(saveBtn);

  if (editing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "pixel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      appState.cmsEditingArtId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelBtn);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!artSrc || !titleIn.value.trim()) {
      playSfx("error");
      showToast("Please add an image and a title.");
      return;
    }
    const targetCat = catSelect.value;
    const payload = {
      id: editing ? editing.id : `art-${Date.now()}`,
      src: artSrc,
      title: titleIn.value.trim(),
      description: descIn.value.trim(),
      date: dateIn.value,
      note: noteIn.value.trim()
    };

    if (editing && found) {
      PORTFOLIO_CONFIG.artwork[found.category] = PORTFOLIO_CONFIG.artwork[found.category].filter((a) => a.id !== editing.id);
      appState.cmsEditingArtId = null;
    }
    if (!Array.isArray(PORTFOLIO_CONFIG.artwork[targetCat])) {
      PORTFOLIO_CONFIG.artwork[targetCat] = [];
    }
    PORTFOLIO_CONFIG.artwork[targetCat].unshift(payload);

    persistCmsConfig("artwork");
    playSfx("open");
    showToast("Art Gallery updated!");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  formPanel.appendChild(form);
  container.appendChild(formPanel);

  ART_CATEGORIES.forEach((cat) => {
    const list = PORTFOLIO_CONFIG.artwork[cat.key] || [];
    list.forEach((item, idx) => {
      if (!item.id) item.id = `art-${cat.key}-${idx}`;
      const row = document.createElement("div");
      row.className = "cms-list-item";
      const thumb = document.createElement("img");
      thumb.className = "cms-item-thumb";
      thumb.src = item.src;
      thumb.alt = item.title;

      const info = document.createElement("div");
      const t = document.createElement("strong");
      t.textContent = item.title;
      const m = document.createElement("p");
      m.className = "meta-line";
      m.style.margin = "2px 0 0";
      m.textContent = [cat.label, item.date].filter(Boolean).join(" · ");
      info.appendChild(t);
      info.appendChild(m);

      const actions = document.createElement("div");
      actions.className = "btn-row";
      actions.style.marginTop = "0";
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "mini-link-btn yellow";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        appState.cmsEditingArtId = item.id;
        renderCmsWindow(container.closest(".win-body"));
      });
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mini-link-btn danger-btn";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        PORTFOLIO_CONFIG.artwork[cat.key] = PORTFOLIO_CONFIG.artwork[cat.key].filter((a) => a.id !== item.id);
        persistCmsConfig("artwork");
        playSfx("close");
        renderCmsWindow(container.closest(".win-body"));
      });
      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      row.appendChild(thumb);
      row.appendChild(info);
      row.appendChild(actions);
      container.appendChild(row);
    });
  });
}

/* --- CMS SECTION 5: MANAGE MUSIC --- */
function renderCmsMusic(container) {
  const addPanel = document.createElement("div");
  addPanel.className = "pixel-panel";
  const addHead = document.createElement("h3");
  addHead.className = "panel-heading";
  addHead.textContent = "Add New Artist";
  addPanel.appendChild(addHead);

  const addRow = document.createElement("div");
  addRow.className = "btn-row";
  const newArtistIn = createTextInput("", "Artist name");
  newArtistIn.style.flex = "1";
  const addArtistBtn = document.createElement("button");
  addArtistBtn.type = "button";
  addArtistBtn.className = "pixel-btn primary-btn";
  addArtistBtn.textContent = "Add Artist";
  addArtistBtn.addEventListener("click", () => {
    if (!newArtistIn.value.trim()) {
      playSfx("error");
      showToast("Type an artist name first.");
      return;
    }
    PORTFOLIO_CONFIG.music.push({
      artistId: `artist-${Date.now()}`,
      artistName: newArtistIn.value.trim(),
      artistImage: "",
      playlistPlaceholder: "",
      playlistUrl: "",
      albums: [],
      notes: "",
      tracks: []
    });
    appState.cmsEditingArtistIdx = PORTFOLIO_CONFIG.music.length - 1;
    persistCmsConfig("music");
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  });
  addRow.appendChild(newArtistIn);
  addRow.appendChild(addArtistBtn);
  addPanel.appendChild(addRow);
  container.appendChild(addPanel);

  if (!PORTFOLIO_CONFIG.music.length) return;
  if (appState.cmsEditingArtistIdx >= PORTFOLIO_CONFIG.music.length) appState.cmsEditingArtistIdx = 0;

  const tabs = document.createElement("div");
  tabs.className = "section-tabs";
  PORTFOLIO_CONFIG.music.forEach((a, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn ${appState.cmsEditingArtistIdx === idx ? "is-active" : ""}`;
    btn.textContent = a.artistName;
    btn.addEventListener("click", () => {
      appState.cmsEditingArtistIdx = idx;
      appState.cmsEditingTrackIdx = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    tabs.appendChild(btn);
  });
  container.appendChild(tabs);

  const artist = PORTFOLIO_CONFIG.music[appState.cmsEditingArtistIdx];
  const editPanel = document.createElement("div");
  editPanel.className = "pixel-panel";
  const form = document.createElement("form");
  form.className = "cms-form-grid";

  const nameIn = createTextInput(artist.artistName, "Artist name");
  let artistImg = artist.artistImage || "";
  const imgUploader = createImageUploader(artistImg, "./assets/images/", (val) => { artistImg = val; });
  const albumsVal = Array.isArray(artist.albums) ? artist.albums.join(", ") : (artist.albumPlaceholder || "");
  const albumsIn = createTextInput(albumsVal, "Favorite albums (separate with commas)");
  const plUrlIn = createTextInput(artist.playlistUrl, "External playlist URL (Spotify, YouTube, etc.)", "url");
  const notesIn = createTextArea(artist.notes, "Personal notes about this artist...");

  form.appendChild(createLabeledField("Artist Name *", nameIn));
  form.appendChild(createLabeledField("Artist Image (Optional)", imgUploader.el));
  form.appendChild(createLabeledField("Favorite Albums (comma-separated)", albumsIn));
  form.appendChild(createLabeledField("Playlist URL", plUrlIn));
  form.appendChild(createLabeledField("Personal Notes", notesIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveArtistBtn = document.createElement("button");
  saveArtistBtn.type = "submit";
  saveArtistBtn.className = "pixel-btn primary-btn";
  saveArtistBtn.textContent = "Save Artist Info";

  const delArtistBtn = document.createElement("button");
  delArtistBtn.type = "button";
  delArtistBtn.className = "pixel-btn danger-btn";
  delArtistBtn.textContent = "Delete Artist";
  delArtistBtn.addEventListener("click", () => {
    PORTFOLIO_CONFIG.music.splice(appState.cmsEditingArtistIdx, 1);
    appState.cmsEditingArtistIdx = 0;
    persistCmsConfig("music");
    playSfx("close");
    renderCmsWindow(container.closest(".win-body"));
  });

  btnRow.appendChild(saveArtistBtn);
  btnRow.appendChild(delArtistBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    artist.artistName = nameIn.value.trim() || artist.artistName;
    artist.artistImage = artistImg;
    artist.albums = albumsIn.value.split(",").map((s) => s.trim()).filter(Boolean);
    artist.playlistUrl = plUrlIn.value.trim();
    artist.notes = notesIn.value.trim();
    persistCmsConfig("music");
    playSfx("open");
    showToast(`Saved ${artist.artistName}!`);
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  editPanel.appendChild(form);
  container.appendChild(editPanel);

  // Favorite Songs / Tracks for this artist
  const trackPanel = document.createElement("div");
  trackPanel.className = "pixel-panel";
  const tHead = document.createElement("h3");
  tHead.className = "panel-heading";
  tHead.textContent = `Songs for ${artist.artistName}`;
  trackPanel.appendChild(tHead);

  const editTrack = appState.cmsEditingTrackIdx !== null ? artist.tracks[appState.cmsEditingTrackIdx] : null;
  const tForm = document.createElement("form");
  tForm.className = "cms-form-grid";
  const songTitleIn = createTextInput(editTrack?.title, "Song title");
  const songAlbumIn = createTextInput(editTrack?.album, "Album name");
  const songSrcIn = createTextInput(editTrack?.src, "Audio path or URL (e.g. ./assets/sounds/song.mp3)");

  tForm.appendChild(createLabeledField("Song Title *", songTitleIn));
  tForm.appendChild(createLabeledField("Album", songAlbumIn));
  tForm.appendChild(createLabeledField("Audio File Path (.mp3 / .wav / .ogg)", songSrcIn));

  const tBtnRow = document.createElement("div");
  tBtnRow.className = "btn-row";
  const addSongBtn = document.createElement("button");
  addSongBtn.type = "submit";
  addSongBtn.className = "pixel-btn secondary-btn";
  addSongBtn.textContent = editTrack ? "Save Song" : "Add Song";
  tBtnRow.appendChild(addSongBtn);

  if (editTrack) {
    const cancelSongBtn = document.createElement("button");
    cancelSongBtn.type = "button";
    cancelSongBtn.className = "pixel-btn";
    cancelSongBtn.textContent = "Cancel";
    cancelSongBtn.addEventListener("click", () => {
      appState.cmsEditingTrackIdx = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    tBtnRow.appendChild(cancelSongBtn);
  }

  tForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!songTitleIn.value.trim()) {
      playSfx("error");
      showToast("Enter a song title.");
      return;
    }
    const trackObj = {
      title: songTitleIn.value.trim(),
      album: songAlbumIn.value.trim(),
      src: songSrcIn.value.trim()
    };
    if (!Array.isArray(artist.tracks)) artist.tracks = [];
    if (editTrack) {
      artist.tracks[appState.cmsEditingTrackIdx] = trackObj;
      appState.cmsEditingTrackIdx = null;
    } else {
      artist.tracks.push(trackObj);
    }
    persistCmsConfig("music");
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  });

  tForm.appendChild(tBtnRow);
  trackPanel.appendChild(tForm);

  (artist.tracks || []).forEach((tr, idx) => {
    const row = document.createElement("div");
    row.className = "cms-list-item";
    row.style.marginTop = "8px";
    const info = document.createElement("div");
    info.textContent = `${tr.title}${tr.album ? ` · ${tr.album}` : ""}`;
    const acts = document.createElement("div");
    acts.className = "btn-row";
    acts.style.marginTop = "0";

    const ed = document.createElement("button");
    ed.type = "button";
    ed.className = "mini-link-btn yellow";
    ed.textContent = "Edit";
    ed.addEventListener("click", () => {
      appState.cmsEditingTrackIdx = idx;
      renderCmsWindow(container.closest(".win-body"));
    });
    const del = document.createElement("button");
    del.type = "button";
    del.className = "mini-link-btn danger-btn";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      artist.tracks.splice(idx, 1);
      appState.cmsEditingTrackIdx = null;
      persistCmsConfig("music");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });
    acts.appendChild(ed);
    acts.appendChild(del);
    row.appendChild(info);
    row.appendChild(acts);
    trackPanel.appendChild(row);
  });

  container.appendChild(trackPanel);
}

/* --- CMS SECTION 6: MANAGE SECRET MESSAGES --- */
function renderCmsSecretMessages(container) {
  const list = PORTFOLIO_CONFIG.secrets.secretMessages;
  const editing = appState.cmsEditingSecretMsgId
    ? list.find((m) => m.id === appState.cmsEditingSecretMsgId)
    : null;

  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? "Edit Secret Message" : "Add Secret Message";
  panel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";
  const msgIn = createTextArea(editing?.message, "Write your secret message...");
  const trigSelect = document.createElement("select");
  trigSelect.className = "cms-select";
  ROOM_TRIGGER_OPTIONS.forEach((optData) => {
    const opt = document.createElement("option");
    opt.value = optData.value;
    opt.textContent = optData.label;
    if ((editing?.triggerObject || "drawer") === optData.value) opt.selected = true;
    trigSelect.appendChild(opt);
  });

  form.appendChild(createLabeledField("Secret Message *", msgIn));
  form.appendChild(createLabeledField("Where Visitors Discover It", trigSelect));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Message" : "Add Secret Message";
  btnRow.appendChild(saveBtn);

  if (editing) {
    const cBtn = document.createElement("button");
    cBtn.type = "button";
    cBtn.className = "pixel-btn";
    cBtn.textContent = "Cancel";
    cBtn.addEventListener("click", () => {
      appState.cmsEditingSecretMsgId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cBtn);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!msgIn.value.trim()) {
      playSfx("error");
      showToast("Write a secret message first.");
      return;
    }
    const obj = {
      id: editing ? editing.id : `smsg-${Date.now()}`,
      message: msgIn.value.trim(),
      triggerObject: trigSelect.value
    };
    if (editing) {
      const idx = list.findIndex((m) => m.id === editing.id);
      if (idx !== -1) list[idx] = obj;
      appState.cmsEditingSecretMsgId = null;
    } else {
      list.push(obj);
    }
    persistCmsConfig("secrets");
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  panel.appendChild(form);
  container.appendChild(panel);

  list.forEach((entry, idx) => {
    const item = typeof entry === "string" ? { id: `smsg-leg-${idx}`, message: entry, triggerObject: "drawer" } : entry;
    list[idx] = item;
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const info = document.createElement("div");
    const m = document.createElement("strong");
    m.textContent = item.message;
    const sub = document.createElement("p");
    sub.className = "meta-line";
    sub.style.margin = "2px 0 0";
    sub.textContent = `Trigger: ${item.triggerObject || "drawer"}`;
    info.appendChild(m);
    info.appendChild(sub);

    const acts = document.createElement("div");
    acts.className = "btn-row";
    acts.style.marginTop = "0";
    const ed = document.createElement("button");
    ed.type = "button";
    ed.className = "mini-link-btn yellow";
    ed.textContent = "Edit";
    ed.addEventListener("click", () => {
      appState.cmsEditingSecretMsgId = item.id;
      renderCmsWindow(container.closest(".win-body"));
    });
    const del = document.createElement("button");
    del.type = "button";
    del.className = "mini-link-btn danger-btn";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      PORTFOLIO_CONFIG.secrets.secretMessages = list.filter((x) => x.id !== item.id);
      persistCmsConfig("secrets");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });
    acts.appendChild(ed);
    acts.appendChild(del);
    row.appendChild(info);
    row.appendChild(acts);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 7: MANAGE ACHIEVEMENTS --- */
function renderCmsAchievements(container) {
  const list = PORTFOLIO_CONFIG.secrets.achievements;
  const editing = appState.cmsEditingAchievementId
    ? list.find((a) => a.id === appState.cmsEditingAchievementId)
    : null;

  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Achievement` : "Create New Achievement";
  panel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";
  const titleIn = createTextInput(editing?.title, "Achievement name");
  const descIn = createTextArea(editing?.description || editing?.detail, "Description / how to earn it");

  const iconSelect = document.createElement("select");
  iconSelect.className = "cms-select";
  ["star", "heart", "book", "music", "camera", "crown"].forEach((ic) => {
    const opt = document.createElement("option");
    opt.value = ic;
    opt.textContent = ic.charAt(0).toUpperCase() + ic.slice(1);
    if ((editing?.icon || "star") === ic) opt.selected = true;
    iconSelect.appendChild(opt);
  });

  const condSelect = document.createElement("select");
  condSelect.className = "cms-select";
  [
    { v: "manual", l: "Manual (toggle Locked / Unlocked below)" },
    { v: "find_eggs", l: "Automatic: Find all 3 room easter eggs" },
    { v: "open_notebook", l: "Automatic: Unlock the password notebook" },
    { v: "save_thought", l: "Automatic: Write a thought in Window" },
    { v: "visit_main_objects", l: "Automatic: Click all 10 main objects" }
  ].forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.v;
    opt.textContent = c.l;
    if ((editing?.unlockCondition || "manual") === c.v) opt.selected = true;
    condSelect.appendChild(opt);
  });

  const stateSelect = document.createElement("select");
  stateSelect.className = "cms-select";
  [
    { v: "false", l: "Locked" },
    { v: "true", l: "Unlocked" }
  ].forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.v;
    opt.textContent = s.l;
    if (String(Boolean(editing?.unlocked)) === s.v) opt.selected = true;
    stateSelect.appendChild(opt);
  });

  form.appendChild(createLabeledField("Achievement Name *", titleIn));
  form.appendChild(createLabeledField("Description", descIn));
  form.appendChild(createLabeledField("Icon", iconSelect));
  form.appendChild(createLabeledField("Unlock Condition", condSelect));
  form.appendChild(createLabeledField("Initial State", stateSelect));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Achievement" : "Add Achievement";
  btnRow.appendChild(saveBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!titleIn.value.trim()) {
      playSfx("error");
      showToast("Enter an achievement name.");
      return;
    }
    const obj = {
      id: editing ? editing.id : `ach-${Date.now()}`,
      title: titleIn.value.trim(),
      description: descIn.value.trim(),
      icon: iconSelect.value,
      unlockCondition: condSelect.value,
      unlocked: stateSelect.value === "true"
    };
    if (editing) {
      const idx = list.findIndex((a) => a.id === editing.id);
      if (idx !== -1) list[idx] = obj;
      appState.cmsEditingAchievementId = null;
    } else {
      list.push(obj);
    }
    persistCmsConfig("secrets");
    evaluateAutoAchievements();
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  panel.appendChild(form);
  container.appendChild(panel);

  list.forEach((ach, idx) => {
    if (!ach.id) ach.id = `ach-leg-${idx}`;
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const info = document.createElement("div");
    const t = document.createElement("strong");
    t.textContent = ach.title;
    const sub = document.createElement("p");
    sub.className = "meta-line";
    sub.style.margin = "2px 0 0";
    sub.textContent = `${ach.unlocked ? "Unlocked" : "Locked"} · ${ach.unlockCondition || "manual"}`;
    info.appendChild(t);
    info.appendChild(sub);

    const acts = document.createElement("div");
    acts.className = "btn-row";
    acts.style.marginTop = "0";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "mini-link-btn";
    toggleBtn.textContent = ach.unlocked ? "Lock" : "Unlock";
    toggleBtn.addEventListener("click", () => {
      ach.unlocked = !ach.unlocked;
      persistCmsConfig("secrets");
      renderCmsWindow(container.closest(".win-body"));
    });

    const edBtn = document.createElement("button");
    edBtn.type = "button";
    edBtn.className = "mini-link-btn yellow";
    edBtn.textContent = "Edit";
    edBtn.addEventListener("click", () => {
      appState.cmsEditingAchievementId = ach.id;
      renderCmsWindow(container.closest(".win-body"));
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      PORTFOLIO_CONFIG.secrets.achievements = list.filter((a) => a.id !== ach.id);
      persistCmsConfig("secrets");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });

    acts.appendChild(toggleBtn);
    acts.appendChild(edBtn);
    acts.appendChild(delBtn);
    row.appendChild(info);
    row.appendChild(acts);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 8: MANAGE HIDDEN PAGES --- */
function renderCmsHiddenPages(container) {
  const list = PORTFOLIO_CONFIG.secrets.hiddenPages;
  const editing = appState.cmsEditingHiddenPageId
    ? list.find((p) => p.id === appState.cmsEditingHiddenPageId)
    : null;

  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Hidden Page: ${editing.title}` : "Create New Hidden Page";
  panel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";
  const titleIn = createTextInput(editing?.title, "Page title");
  const textIn = createTextArea(editing?.text, "Hidden page text...");
  let pageImg = editing?.image || "";
  const imgUploader = createImageUploader(pageImg, "./assets/images/", (val) => { pageImg = val; });

  const methodSelect = document.createElement("select");
  methodSelect.className = "cms-select";
  [
    { v: "open", l: "Open directly inside Hidden Drawer" },
    { v: "passcode", l: "Unlock with a secret word / passcode" },
    { v: "eggs", l: "Unlock by finding all 3 room easter eggs" }
  ].forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.v;
    opt.textContent = m.l;
    if ((editing?.unlockMethod || "open") === m.v) opt.selected = true;
    methodSelect.appendChild(opt);
  });

  const codeIn = createTextInput(editing?.unlockCode, "Secret code (if passcode unlock selected)");

  form.appendChild(createLabeledField("Page Title *", titleIn));
  form.appendChild(createLabeledField("Text", textIn));
  form.appendChild(createLabeledField("Optional Image", imgUploader.el));
  form.appendChild(createLabeledField("How Visitors Unlock It", methodSelect));
  form.appendChild(createLabeledField("Secret Passcode", codeIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Hidden Page" : "Create Hidden Page";
  btnRow.appendChild(saveBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!titleIn.value.trim()) {
      playSfx("error");
      showToast("Enter a title for the hidden page.");
      return;
    }
    const obj = {
      id: editing ? editing.id : `hpage-${Date.now()}`,
      title: titleIn.value.trim(),
      text: textIn.value.trim(),
      image: pageImg,
      unlockMethod: methodSelect.value,
      unlockCode: codeIn.value.trim()
    };
    if (editing) {
      const idx = list.findIndex((p) => p.id === editing.id);
      if (idx !== -1) list[idx] = obj;
      appState.cmsEditingHiddenPageId = null;
    } else {
      list.push(obj);
    }
    persistCmsConfig("secrets");
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  panel.appendChild(form);
  container.appendChild(panel);

  list.forEach((page, idx) => {
    if (!page.id) page.id = `hpage-leg-${idx}`;
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const info = document.createElement("div");
    const t = document.createElement("strong");
    t.textContent = page.title;
    const sub = document.createElement("p");
    sub.className = "meta-line";
    sub.style.margin = "2px 0 0";
    sub.textContent = `Unlock: ${page.unlockMethod || "open"}`;
    info.appendChild(t);
    info.appendChild(sub);

    const acts = document.createElement("div");
    acts.className = "btn-row";
    acts.style.marginTop = "0";
    const edBtn = document.createElement("button");
    edBtn.type = "button";
    edBtn.className = "mini-link-btn yellow";
    edBtn.textContent = "Edit";
    edBtn.addEventListener("click", () => {
      appState.cmsEditingHiddenPageId = page.id;
      renderCmsWindow(container.closest(".win-body"));
    });
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      PORTFOLIO_CONFIG.secrets.hiddenPages = list.filter((p) => p.id !== page.id);
      persistCmsConfig("secrets");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });
    acts.appendChild(edBtn);
    acts.appendChild(delBtn);
    row.appendChild(info);
    row.appendChild(acts);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 9: MANAGE INSTAGRAM --- */
function renderCmsInstagram(container) {
  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = "Instagram Contact (Mailbox)";
  panel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";

  const userIn = createTextInput(PORTFOLIO_CONFIG.instagram.username, "@your_username");
  const urlIn = createTextInput(PORTFOLIO_CONFIG.instagram.url, "https://instagram.com/your_username", "url");
  let profImg = PORTFOLIO_CONFIG.instagram.profileImage || "";
  const imgUploader = createImageUploader(profImg, "./assets/images/", (val) => { profImg = val; });

  userIn.addEventListener("input", () => {
    const clean = userIn.value.trim().replace(/^@/, "");
    if (clean && (!urlIn.value || urlIn.value.includes("instagram.com/"))) {
      urlIn.value = `https://instagram.com/${clean}`;
    }
  });

  form.appendChild(createLabeledField("Instagram Username *", userIn));
  form.appendChild(createLabeledField("Instagram Profile URL *", urlIn));
  form.appendChild(createLabeledField("Optional Profile Image", imgUploader.el));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = "Save Instagram";
  btnRow.appendChild(saveBtn);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let handle = userIn.value.trim() || "@YOUR_USERNAME";
    if (!handle.startsWith("@")) handle = "@" + handle;
    PORTFOLIO_CONFIG.instagram = {
      username: handle,
      url: urlIn.value.trim() || `https://instagram.com/${handle.slice(1)}`,
      profileImage: profImg
    };
    persistCmsConfig("instagram");
    playSfx("open");
    showToast("Mailbox Instagram updated!");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  panel.appendChild(form);
  container.appendChild(panel);
}

/* --- CMS SECTION 10: MANAGE WRITING --- */
function renderCmsWriting(container) {
  const entries = loadThoughts();
  const editing = appState.cmsEditingThoughtId
    ? entries.find((e) => e.id === appState.cmsEditingThoughtId)
    : null;

  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Writing: ${editing.title}` : "New Writing Entry";
  panel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";
  const titleIn = createTextInput(editing?.title, "Entry title");
  const dateIn = createTextInput(editing?.date || new Date().toISOString().slice(0, 10), "", "date");
  const bodyIn = createTextArea(editing?.body, "Write here... (published to cloud or saved as private draft)");

  form.appendChild(createLabeledField("Title", titleIn));
  form.appendChild(createLabeledField("Date", dateIn));
  form.appendChild(createLabeledField("Writing", bodyIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const pubBtn = document.createElement("button");
  pubBtn.type = "submit";
  pubBtn.className = "pixel-btn primary-btn";
  pubBtn.textContent = editing ? "Save Entry" : "Save Entry";

  const draftBtn = document.createElement("button");
  draftBtn.type = "button";
  draftBtn.className = "pixel-btn secondary-btn";
  draftBtn.textContent = "Save Draft";

  const saveEntry = (isDraft) => {
    if (!titleIn.value.trim() && !bodyIn.value.trim()) {
      playSfx("error");
      showToast("Write a title or some text first.");
      return;
    }
    const list = loadThoughts();
    if (editing) {
      const idx = list.findIndex((i) => i.id === editing.id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          title: titleIn.value.trim() || "Untitled",
          date: dateIn.value || new Date().toISOString().slice(0, 10),
          body: bodyIn.value.trim(),
          isDraft
        };
      }
      appState.cmsEditingThoughtId = null;
    } else {
      list.unshift({
        id: String(Date.now()),
        title: titleIn.value.trim() || "Untitled",
        date: dateIn.value || new Date().toISOString().slice(0, 10),
        body: bodyIn.value.trim(),
        isDraft
      });
    }
    saveThoughts(list);
    refreshOpenVisitorWindows();
    playSfx("open");
    renderCmsWindow(container.closest(".win-body"));
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    saveEntry(false);
  });
  draftBtn.addEventListener("click", () => saveEntry(true));

  btnRow.appendChild(pubBtn);
  btnRow.appendChild(draftBtn);
  if (editing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "pixel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      appState.cmsEditingThoughtId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelBtn);
  }

  form.appendChild(btnRow);
  panel.appendChild(form);
  container.appendChild(panel);

  if (!entries.length) {
    const empty = document.createElement("div");
    empty.className = "empty-gallery-box";
    empty.textContent = "No writing entries yet.";
    container.appendChild(empty);
    return;
  }

  entries.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const info = document.createElement("div");
    const t = document.createElement("strong");
    t.textContent = entry.title;
    const sub = document.createElement("p");
    sub.className = "meta-line";
    sub.style.margin = "2px 0 0";
    sub.textContent = entry.isDraft ? `${entry.date} · Draft` : entry.date;
    info.appendChild(t);
    info.appendChild(sub);

    const acts = document.createElement("div");
    acts.className = "btn-row";
    acts.style.marginTop = "0";
    const edBtn = document.createElement("button");
    edBtn.type = "button";
    edBtn.className = "mini-link-btn yellow";
    edBtn.textContent = "Edit";
    edBtn.addEventListener("click", () => {
      appState.cmsEditingThoughtId = entry.id;
      renderCmsWindow(container.closest(".win-body"));
    });
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      saveThoughts(loadThoughts().filter((i) => i.id !== entry.id));
      refreshOpenVisitorWindows();
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });
    acts.appendChild(edBtn);
    acts.appendChild(delBtn);
    row.appendChild(info);
    row.appendChild(acts);
    container.appendChild(row);
  });
}

/* --- CMS SECTION 11: MANAGE COMFORT ZONE --- */
function renderCmsComfortZone(container) {
  const zones = PORTFOLIO_CONFIG.comfortZone;
  const editing = appState.cmsEditingComfortId
    ? zones.find((z) => z.id === appState.cmsEditingComfortId)
    : null;

  const panel = document.createElement("div");
  panel.className = "pixel-panel";
  const heading = document.createElement("h3");
  heading.className = "panel-heading";
  heading.textContent = editing ? `Edit Fandom: ${editing.name}` : "Add New Fandom";
  panel.appendChild(heading);

  const form = document.createElement("form");
  form.className = "cms-form-grid";
  const nameIn = createTextInput(editing?.name, "Fandom or comfort show/game name");
  let zoneImg = editing?.image || "";
  const imgUploader = createImageUploader(zoneImg, "./assets/images/", (val) => { zoneImg = val; });
  const charIn = createTextArea(editing?.characters, "Favorite characters...");
  const momIn = createTextArea(editing?.moments, "Favorite moments...");
  const notesIn = createTextArea(editing?.notes, "Personal notes...");

  form.appendChild(createLabeledField("Fandom Name *", nameIn));
  form.appendChild(createLabeledField("Optional Image", imgUploader.el));
  form.appendChild(createLabeledField("Favorite Characters", charIn));
  form.appendChild(createLabeledField("Favorite Moments", momIn));
  form.appendChild(createLabeledField("Personal Notes", notesIn));

  const btnRow = document.createElement("div");
  btnRow.className = "btn-row";
  const saveBtn = document.createElement("button");
  saveBtn.type = "submit";
  saveBtn.className = "pixel-btn primary-btn";
  saveBtn.textContent = editing ? "Save Fandom" : "Add Fandom";
  btnRow.appendChild(saveBtn);

  if (editing) {
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "pixel-btn";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      appState.cmsEditingComfortId = null;
      renderCmsWindow(container.closest(".win-body"));
    });
    btnRow.appendChild(cancelBtn);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!nameIn.value.trim()) {
      playSfx("error");
      showToast("Enter a fandom name.");
      return;
    }
    const obj = {
      id: editing ? editing.id : `comfort-${Date.now()}`,
      name: nameIn.value.trim(),
      image: zoneImg,
      characters: charIn.value.trim(),
      moments: momIn.value.trim(),
      notes: notesIn.value.trim()
    };
    if (editing) {
      const idx = zones.findIndex((z) => z.id === editing.id);
      if (idx !== -1) zones[idx] = obj;
      appState.cmsEditingComfortId = null;
    } else {
      zones.push(obj);
    }
    persistCmsConfig("comfortZone");
    playSfx("open");
    showToast("Comfort Zone updated!");
    renderCmsWindow(container.closest(".win-body"));
  });

  form.appendChild(btnRow);
  panel.appendChild(form);
  container.appendChild(panel);

  zones.forEach((z) => {
    const row = document.createElement("div");
    row.className = "cms-list-item";
    const info = document.createElement("div");
    const t = document.createElement("strong");
    t.textContent = z.name;
    info.appendChild(t);

    const acts = document.createElement("div");
    acts.className = "btn-row";
    acts.style.marginTop = "0";
    const edBtn = document.createElement("button");
    edBtn.type = "button";
    edBtn.className = "mini-link-btn yellow";
    edBtn.textContent = "Edit";
    edBtn.addEventListener("click", () => {
      appState.cmsEditingComfortId = z.id;
      renderCmsWindow(container.closest(".win-body"));
    });
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-link-btn danger-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      PORTFOLIO_CONFIG.comfortZone = zones.filter((item) => item.id !== z.id);
      if (appState.cmsEditingComfortId === z.id) appState.cmsEditingComfortId = null;
      persistCmsConfig("comfortZone");
      playSfx("close");
      renderCmsWindow(container.closest(".win-body"));
    });
    acts.appendChild(edBtn);
    acts.appendChild(delBtn);
    row.appendChild(info);
    row.appendChild(acts);
    container.appendChild(row);
  });
}

/* ==========================================================================
   MEDIA LIGHTBOX (ART, PHOTOGRAPHY & PROJECT SCREENSHOTS)
   ========================================================================== */
function setupLightbox() {
  const modal = document.getElementById("media-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  closeBtn.addEventListener("click", () => {
    modal.classList.add("is-hidden");
    playSfx("close");
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("is-hidden");
      playSfx("close");
    }
  });
}

function openLightbox(src, title, caption) {
  const modal = document.getElementById("media-lightbox");
  document.getElementById("lightbox-title").textContent = title;
  const img = document.getElementById("lightbox-img");
  img.src = src;
  img.alt = title;
  document.getElementById("lightbox-caption").textContent = caption;
  modal.classList.remove("is-hidden");
  playSfx("open");
}
