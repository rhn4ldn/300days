// ============================================================
// PUZZLE.JS — Jigsaw 3x3 berbasis tap-to-swap (bukan drag-drop,
// supaya nyaman di HP). Memakai background-position untuk
// memotong satu gambar jadi 9 bagian.
// ============================================================

import { CONFIG } from "./config.js";

const GRID = CONFIG.puzzle.gridSize || 3;
const TOTAL = GRID * GRID;

// Gradient CSS sebagai fallback kalau tidak ada foto / foto gagal dimuat.
// Dibuat dari CSS murni supaya tidak pernah "broken image" dan tidak
// pernah gagal load (tidak ada request jaringan).
const FALLBACK_BG = `
  radial-gradient(circle at 20% 20%, #f2c6d2 0%, transparent 45%),
  radial-gradient(circle at 80% 30%, #d9829b 0%, transparent 50%),
  radial-gradient(circle at 50% 80%, #e8d8c4 0%, transparent 55%),
  linear-gradient(135deg, #fffcf7, #f7f1e5)
`;

let state = {
  order: [],      // order[slot] = correct piece index yang sedang ada di slot itu
  selected: null,
  locked: false,
  els: null,
  onWin: null,
  bgImage: FALLBACK_BG,
  usingFallback: true,
};

function shuffledOrder() {
  const arr = Array.from({ length: TOTAL }, (_, i) => i);
  let isSolved = true;
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    isSolved = arr.every((v, i) => v === i);
  } while (isSolved);
  return arr;
}

function pieceBgStyle(correctIndex) {
  const row = Math.floor(correctIndex / GRID);
  const col = correctIndex % GRID;
  const step = 100 / (GRID - 1);
  if (state.usingFallback) {
    // Untuk fallback, setiap potongan tetap bagian dari satu gradient besar
    // yang sama (pakai background-size besar) supaya tetap terlihat menyatu.
    return {
      backgroundImage: state.bgImage,
      backgroundSize: `${GRID * 100}% ${GRID * 100}%`,
      backgroundPosition: `${col * step}% ${row * step}%`,
    };
  }
  return {
    backgroundImage: `url("${state.bgImage}")`,
    backgroundSize: `${GRID * 100}% ${GRID * 100}%`,
    backgroundPosition: `${col * step}% ${row * step}%`,
  };
}

function render() {
  const { containerEl, progressEl } = state.els;
  containerEl.innerHTML = "";
  containerEl.style.setProperty("--puzzle-grid", GRID);

  state.order.forEach((correctIndex, slot) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "puzzle-piece";
    tile.setAttribute("aria-label", `Potongan puzzle posisi ${slot + 1}`);
    const style = pieceBgStyle(correctIndex);
    Object.assign(tile.style, style);
    tile.dataset.slot = String(slot);
    if (state.selected === slot) tile.classList.add("puzzle-piece--selected");
    if (correctIndex === slot) tile.classList.add("puzzle-piece--correct");
    tile.addEventListener("click", () => handleTileClick(slot));
    containerEl.appendChild(tile);
  });

  const correctCount = state.order.filter((v, i) => v === i).length;
  if (progressEl) progressEl.textContent = `${correctCount} / ${TOTAL} benar`;
}

function checkWin() {
  const solved = state.order.every((v, i) => v === i);
  if (solved) {
    state.locked = true;
    const { winOverlayEl } = state.els;
    if (winOverlayEl) {
      winOverlayEl.classList.add("puzzle-win--show");
      winOverlayEl.style.backgroundImage = state.usingFallback
        ? state.bgImage
        : `url("${state.bgImage}")`;
    }
    if (typeof state.onWin === "function") state.onWin();
  }
}

function handleTileClick(slot) {
  if (state.locked) return;
  if (state.selected === null) {
    state.selected = slot;
    render();
    return;
  }
  if (state.selected === slot) {
    state.selected = null;
    render();
    return;
  }
  const a = state.selected;
  const b = slot;
  [state.order[a], state.order[b]] = [state.order[b], state.order[a]];
  state.selected = null;
  render();
  checkWin();
}

export function restartPuzzle() {
  const { winOverlayEl } = state.els;
  winOverlayEl?.classList.remove("puzzle-win--show");
  state.selected = null;
  state.locked = false;
  state.order = shuffledOrder();
  render();
}

export function initPuzzle(els, onWin) {
  state.els = els;
  state.onWin = onWin;

  const configuredImage = CONFIG.puzzle.image?.trim();
  if (!configuredImage) {
    state.usingFallback = true;
    state.bgImage = FALLBACK_BG;
    restartPuzzle();
    return;
  }

  // Coba muat gambar dulu; kalau gagal, fallback ke gradient (tidak crash).
  const probe = new Image();
  probe.onload = () => {
    state.usingFallback = false;
    state.bgImage = configuredImage;
    restartPuzzle();
  };
  probe.onerror = () => {
    state.usingFallback = true;
    state.bgImage = FALLBACK_BG;
    restartPuzzle();
  };
  probe.src = configuredImage;

  // Tampilkan sesuatu sambil menunggu probe gambar selesai.
  state.usingFallback = true;
  state.bgImage = FALLBACK_BG;
  restartPuzzle();
}
