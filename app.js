// Christmas Sliding Puzzle (4x4) - Vanilla JS
// Features: Start timer, Scramble, Reset to original scramble, Finish only if solved,
// Name prompt + leaderboard (localStorage), hover zoom, glow top ranks, slide+shake animations.

const SIZE = 4; // 4x4 grid
const SHUFFLE_MOVES = 140; // higher = more mixed
const STORAGE_KEY = "xmas_puzzle_leaderboard_v1";

const boardEl = document.getElementById("board");
const timerEl = document.getElementById("timer");
const movesEl = document.getElementById("moves");
const statusEl = document.getElementById("status");
const welcomeEl = document.getElementById("welcome");

const startBtn = document.getElementById("startBtn");
const shuffleBtn = document.getElementById("shuffleBtn"); // label changed in HTML only
const resetBtn = document.getElementById("resetBtn");
const finishBtn = document.getElementById("finishBtn");
const clearScoresBtn = document.getElementById("clearScoresBtn");

const imageSelect = document.getElementById("imageSelect");

const modalBackdrop = document.getElementById("modalBackdrop");
const finalTimeEl = document.getElementById("finalTime");
const nameInput = document.getElementById("nameInput");
const saveScoreBtn = document.getElementById("saveScoreBtn");
const cancelSaveBtn = document.getElementById("cancelSaveBtn");

const leaderboardEl = document.getElementById("leaderboard");

// --- Inline SVG "holiday pictures" as data URIs (no external files needed)
function svgDataUri(svg) {
  return `url("data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}")`;
}

const IMAGES = {
  tree: svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0a2a1f"/><stop offset="1" stop-color="#0b1540"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#bg)"/>
      <circle cx="120" cy="120" r="70" fill="#ffffff11"/>
      <circle cx="500" cy="140" r="90" fill="#ffffff10"/>
      <polygon points="300,80 160,260 440,260" fill="#2ee59d"/>
      <polygon points="300,170 140,380 460,380" fill="#24c985"/>
      <polygon points="300,270 120,520 480,520" fill="#1fb777"/>
      <rect x="270" y="500" width="60" height="80" rx="10" fill="#8b5a2b"/>
      <circle cx="300" cy="60" r="18" fill="#ffd86b"/>
      <g opacity="0.95">
        <circle cx="250" cy="230" r="10" fill="#ff4d6d"/>
        <circle cx="340" cy="250" r="10" fill="#4cc3ff"/>
        <circle cx="290" cy="330" r="10" fill="#ffd86b"/>
        <circle cx="220" cy="410" r="10" fill="#ff4d6d"/>
        <circle cx="360" cy="420" r="10" fill="#4cc3ff"/>
      </g>
      <text x="300" y="575" text-anchor="middle" font-size="36" fill="#eaf0ff" font-family="Arial" font-weight="800">Merry Christmas</text>
    </svg>
  `),

  snowman: svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0b1540"/><stop offset="1" stop-color="#0a2a1f"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#sky)"/>
      <rect y="430" width="600" height="170" fill="#ffffff22"/>
      <circle cx="300" cy="390" r="120" fill="#eaf0ff"/>
      <circle cx="300" cy="240" r="95" fill="#f4f7ff"/>
      <circle cx="300" cy="125" r="70" fill="#ffffff"/>
      <circle cx="275" cy="110" r="10" fill="#0b1020"/>
      <circle cx="325" cy="110" r="10" fill="#0b1020"/>
      <polygon points="300,130 360,150 300,165" fill="#ff9c3a"/>
      <path d="M270 155 Q300 175 330 155" stroke="#0b1020" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="300" cy="220" r="10" fill="#0b1020"/>
      <circle cx="300" cy="255" r="10" fill="#0b1020"/>
      <circle cx="300" cy="295" r="10" fill="#0b1020"/>
      <rect x="215" y="65" width="170" height="30" rx="14" fill="#ff4d6d"/>
      <rect x="245" y="25" width="110" height="55" rx="16" fill="#ff4d6d"/>
      <text x="300" y="565" text-anchor="middle" font-size="34" fill="#eaf0ff" font-family="Arial" font-weight="800">Let it snow</text>
    </svg>
  `),

  santa: svgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
      <defs>
        <radialGradient id="bg" cx="30%" cy="20%" r="90%">
          <stop offset="0" stop-color="#1d4b3a"/><stop offset="1" stop-color="#0b1540"/>
        </radialGradient>
      </defs>
      <rect width="600" height="600" fill="url(#bg)"/>
      <circle cx="300" cy="300" r="170" fill="#ffd1b0"/>
      <path d="M140 330 Q300 520 460 330" fill="#ffffff"/>
      <circle cx="240" cy="280" r="16" fill="#0b1020"/>
      <circle cx="360" cy="280" r="16" fill="#0b1020"/>
      <circle cx="300" cy="330" r="18" fill="#ff7b7b"/>
      <path d="M250 370 Q300 410 350 370" stroke="#0b1020" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M150 210 Q300 70 450 210" fill="#ff4d6d"/>
      <circle cx="455" cy="210" r="26" fill="#eaf0ff"/>
      <rect x="170" y="210" width="260" height="40" rx="20" fill="#eaf0ff"/>
      <text x="300" y="565" text-anchor="middle" font-size="36" fill="#eaf0ff" font-family="Arial" font-weight="800">Ho Ho Ho</text>
    </svg>
  `)
};

// --- Game state
let state = [];
let solved = [];
let initialScramble = [];
let moves = 0;

let running = false;
let startTimeMs = 0;
let timerHandle = null;
let elapsedMs = 0;

// --- Init
function init() {
  solved = Array.from({ length: SIZE * SIZE }, (_, i) => i);
  disableGameButtons(true);
  renderLeaderboard();
  setStatus("Press Start to begin.");
  buildBoardDOM();
  setImage(IMAGES[imageSelect.value]);
  setTimer(0);
  setMoves(0);

  newGameScramble();
  applyStateToTiles(true);
}

function disableGameButtons(disabled) {
  shuffleBtn.disabled = disabled;
  resetBtn.disabled = disabled;
  finishBtn.disabled = disabled;
}

function setStatus(msg) {
  statusEl.textContent = msg || "";
}

function setTimer(ms) {
  timerEl.textContent = formatTime(ms);
}

function setMoves(n) {
  moves = n;
  movesEl.textContent = String(n);
}

// --- Board DOM
let tileEls = [];
function buildBoardDOM() {
  boardEl.innerHTML = "";
  tileEls = [];

  for (let val = 0; val < SIZE * SIZE; val++) {
    const tile = document.createElement("div");
    tile.className = "tile" + (val === SIZE * SIZE - 1 ? " empty" : "");
    tile.dataset.val = String(val);

    tile.style.width = `${100 / SIZE}%`;
    tile.style.height = `${100 / SIZE}%`;

    const row = Math.floor(val / SIZE);
    const col = val % SIZE;
    tile.style.setProperty("--bgSize", `${SIZE * 100}% ${SIZE * 100}%`);
    tile.style.setProperty("--bgPos", `${(col * 100) / (SIZE - 1)}% ${(row * 100) / (SIZE - 1)}%`);

    tile.addEventListener("click", () => onTileClick(val));
    boardEl.appendChild(tile);
    tileEls[val] = tile;
  }

  window.addEventListener("resize", () => {
    applyStateToTiles(true);
  });
}

function setImage(imgCssUrl) {
  tileEls.forEach((t) => t.style.setProperty("--img", imgCssUrl));
}

// --- Game mechanics
function newGameScramble() {
  state = solved.slice();
  let emptyIdx = state.indexOf(SIZE * SIZE - 1);

  for (let i = 0; i < SHUFFLE_MOVES; i++) {
    const neighbors = neighborIndices(emptyIdx);
    const swapWith = neighbors[Math.floor(Math.random() * neighbors.length)];
    state = swapIndices(state, emptyIdx, swapWith);
    emptyIdx = swapWith;
  }

  if (isSolved(state)) {
    const n = neighborIndices(emptyIdx)[0];
    state = swapIndices(state, emptyIdx, n);
  }

  initialScramble = state.slice();
  setMoves(0);
  setStatus("Scrambled. Press Start to begin timing.");
}

function scrambleAgain() {
  let emptyIdx = state.indexOf(SIZE * SIZE - 1);

  for (let i = 0; i < Math.floor(SHUFFLE_MOVES * 0.75); i++) {
    const neighbors = neighborIndices(emptyIdx);
    const swapWith = neighbors[Math.floor(Math.random() * neighbors.length)];
    state = swapIndices(state, emptyIdx, swapWith);
    emptyIdx = swapWith;
  }

  if (isSolved(state)) {
    const n = neighborIndices(emptyIdx)[0];
    state = swapIndices(state, emptyIdx, n);
  }

  setMoves(0);
  setStatus("Scrambled again. Keep going!");
  applyStateToTiles(false);
}

function resetToInitialScramble() {
  state = initialScramble.slice();
  setMoves(0);
  setStatus("Reset to the original scramble.");
  applyStateToTiles(false);
}

function neighborIndices(idx) {
  const r = Math.floor(idx / SIZE);
  const c = idx % SIZE;
  const out = [];
  if (r > 0) out.push(idx - SIZE);
  if (r < SIZE - 1) out.push(idx + SIZE);
  if (c > 0) out.push(idx - 1);
  if (c < SIZE - 1) out.push(idx + 1);
  return out;
}

function swapIndices(arr, i, j) {
  const copy = arr.slice();
  [copy[i], copy[j]] = [copy[j], copy[i]];
  return copy;
}

function onTileClick(val) {
  if (!running) return;

  const tileIndex = state.indexOf(val);
  const emptyIndex = state.indexOf(SIZE * SIZE - 1);
  const neighbors = neighborIndices(emptyIndex);

  if (!neighbors.includes(tileIndex)) {
    boardEl.classList.remove("shake");
    void boardEl.offsetWidth;
    boardEl.classList.add("shake");
    setStatus("That tile can't move — try one next to the empty space.");
    return;
  }

  state = swapIndices(state, tileIndex, emptyIndex);
  setMoves(moves + 1);
  applyStateToTiles(false);

  if (isSolved(state)) {
    setStatus("Solved! Press Finish to record your time.");
  } else {
    setStatus("");
  }
}

function isSolved(arr) {
  for (let i = 0; i < arr.length; i++) if (arr[i] !== solved[i]) return false;
  return true;
}

function applyStateToTiles(instant) {
  const boardRect = boardEl.getBoundingClientRect();
  const tileW = boardRect.width / SIZE;
  const tileH = boardRect.height / SIZE;

  tileEls.forEach((tile) => {
    const val = Number(tile.dataset.val);
    const posIndex = state.indexOf(val);
    const r = Math.floor(posIndex / SIZE);
    const c = posIndex % SIZE;

    if (instant) tile.style.transition = "none";
    else tile.style.transition = "transform 140ms ease";

    tile.style.setProperty("--x", `${c * tileW}px`);
    tile.style.setProperty("--y", `${r * tileH}px`);
  });

  if (instant) {
    requestAnimationFrame(() => {
      tileEls.forEach((t) => (t.style.transition = "transform 140ms ease"));
    });
  }
}

// --- Timer
function startTimer() {
  running = true;
  startTimeMs = Date.now() - elapsedMs;
  if (timerHandle) clearInterval(timerHandle);

  timerHandle = setInterval(() => {
    elapsedMs = Date.now() - startTimeMs;
    setTimer(elapsedMs);
  }, 200);
}

function stopTimer() {
  running = false;
  if (timerHandle) clearInterval(timerHandle);
  timerHandle = null;
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  return `${mm}:${ss}`;
}

// --- Leaderboard
function loadScores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveScores(scores) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
}

function renderLeaderboard() {
  const scores = loadScores().sort((a, b) => a.timeMs - b.timeMs).slice(0, 20);

  leaderboardEl.innerHTML = "";
  if (scores.length === 0) {
    const li = document.createElement("li");
    li.className = "leaderItem";
    li.innerHTML = `<span class="name">No scores yet</span><span class="time">—</span>`;
    leaderboardEl.appendChild(li);
    return;
  }

  scores.forEach((s, idx) => {
    const li = document.createElement("li");
    li.className = "leaderItem";
    if (idx === 0) li.classList.add("glow1");
    if (idx === 1) li.classList.add("glow2");
    if (idx === 2) li.classList.add("glow3");

    const rank = idx + 1;
    li.innerHTML = `
      <span class="rank">#${rank}</span>
      <span class="name" title="${escapeHtml(s.name)}">${escapeHtml(s.name)}</span>
      <span class="time">${formatTime(s.timeMs)}</span>
    `;
    leaderboardEl.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// --- Modal
function openModal(finalMs) {
  finalTimeEl.textContent = formatTime(finalMs);
  nameInput.value = "";
  modalBackdrop.classList.remove("hidden");
  nameInput.focus();
}

function closeModal() {
  modalBackdrop.classList.add("hidden");
}

// --- Events
startBtn.addEventListener("click", () => {
  welcomeEl.style.display = "none";
  disableGameButtons(false);

  elapsedMs = 0;
  setTimer(0);
  setMoves(0);

  state = initialScramble.slice();
  applyStateToTiles(false);
  setStatus("Go!");
  startTimer();
});

shuffleBtn.addEventListener("click", () => {
  if (!running) {
    setStatus("Press Start first.");
    return;
  }
  scrambleAgain();
});

resetBtn.addEventListener("click", () => {
  if (!running) {
    resetToInitialScramble();
    return;
  }
  resetToInitialScramble();
});

finishBtn.addEventListener("click", () => {
  if (!running) {
    setStatus("Press Start first.");
    return;
  }

  if (!isSolved(state)) {
    boardEl.classList.remove("shake");
    void boardEl.offsetWidth;
    boardEl.classList.add("shake");
    setStatus("You can only finish AFTER the puzzle is solved.");
    return;
  }

  stopTimer();
  setStatus("Recording score...");
  openModal(elapsedMs);
});

saveScoreBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.classList.add("shake");
    setTimeout(() => nameInput.classList.remove("shake"), 250);
    return;
  }

  const scores = loadScores();
  scores.push({
    name,
    timeMs: elapsedMs,
    createdAt: new Date().toISOString()
  });
  saveScores(scores);
  renderLeaderboard();

  closeModal();

  elapsedMs = 0;
  setTimer(0);
  setMoves(0);
  newGameScramble();
  applyStateToTiles(false);

  setStatus("Score saved! Press Start to play again.");
  welcomeEl.style.display = "block";
  disableGameButtons(true);
});

cancelSaveBtn.addEventListener("click", () => {
  closeModal();

  elapsedMs = 0;
  setTimer(0);
  setMoves(0);
  newGameScramble();
  applyStateToTiles(false);

  setStatus("Not saved. Press Start to play again.");
  welcomeEl.style.display = "block";
  disableGameButtons(true);
});

clearScoresBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderLeaderboard();
  setStatus("Leaderboard cleared.");
});

imageSelect.addEventListener("change", () => {
  setImage(IMAGES[imageSelect.value]);
  applyStateToTiles(true);
});

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") saveScoreBtn.click();
});

// Initial boot
init();
