// ============================================================
// APP.JS — Titik masuk. Menghubungkan semua modul ke DOM.
// ============================================================

import { CONFIG } from "./config.js";
import { isLoggedIn, tryLogin, logout } from "./auth.js";
import { initNavigation, goToTab } from "./navigation.js";
import { startRelationshipCounter, startCapsuleCountdown, isCapsuleUnlocked } from "./countdown.js";
import { initMusicPlayer } from "./music.js";
import { initPuzzle, restartPuzzle } from "./puzzle.js";
import { spin, hasSpunToday, getTodayCoupon } from "./gacha.js";
import { getWallet, useCoupon, getStats, STATUS } from "./coupons.js";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function fmtDate(iso) {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

// ---------- Toast ----------
function showToast(message) {
  const container = $("#toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("toast--show"));
  setTimeout(() => {
    toast.classList.remove("toast--show");
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

// ---------- Confetti (lazy, aman kalau CDN gagal dimuat) ----------
function fireConfetti() {
  if (typeof window.confetti === "function") {
    window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#D9829B", "#F2C6D2", "#927B6D", "#FFFCF7"] });
  }
}

// ---------- Login ----------
function setupLogin() {
  const form = $("#login-form");
  const input = $("#login-input");
  const errorEl = $("#login-error");
  const logoutBtn = $("#logout-btn");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = tryLogin(input.value);
    if (ok) {
      errorEl.textContent = "";
      showMainApp();
    } else {
      errorEl.textContent = "Sepertinya tanggal atau passcode-nya belum pas, coba cek lagi ya.";
      form.classList.remove("shake");
      void form.offsetWidth;
      form.classList.add("shake");
    }
  });

  logoutBtn.addEventListener("click", () => {
    logout();
    clearLoveLetterSession();
    $("#screen-main").classList.remove("screen--active");
    $("#screen-login").classList.add("screen--active");
    input.value = "";
  });
}

function showMainApp() {
  $("#screen-login").classList.remove("screen--active");
  $("#screen-main").classList.add("screen--active");
  document.body.classList.add("sparkle-once");
  setTimeout(() => document.body.classList.remove("sparkle-once"), 1600);
  maybeShowLoveLetter();
}

// ---------- 300 Days Love Letter Dialog ----------
const LOVE_LETTER_SESSION_KEY = "scrapbook_love_letter_seen";
let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
}

async function closeTopLayer(dialog) {
  if (!dialog?.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function renderLoveLetterContent() {
  const letter = CONFIG.loveLetter;
  if (!letter) return;

  const headingEl = $("#love-letter-heading");
  const bodyEl = $("#love-letter-body");
  const closingEl = $("#love-letter-closing");
  const signatureEl = $("#love-letter-signature");

  if (headingEl) headingEl.textContent = letter.heading;
  if (closingEl) closingEl.textContent = letter.closing;
  if (signatureEl) signatureEl.textContent = letter.signature;

  if (bodyEl) {
    bodyEl.innerHTML = "";
    letter.paragraphs.forEach((item) => {
      const p = document.createElement("p");
      p.textContent = item.text;
      if (item.strong) p.className = "love-letter__strong";
      bodyEl.appendChild(p);
    });
  }
}

function setupLoveLetterDialog() {
  const dialog = $("#love-letter-dialog");
  const closeBtn = $("#love-letter-close");
  if (!dialog) return;

  renderLoveLetterContent();

  closeBtn?.addEventListener("click", () => closeTopLayer(dialog));

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeTopLayer(dialog);
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const paper = dialog.querySelector(".love-letter__paper") || dialog;
      const r = paper.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => { pressedOutside = isOutside(e); });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayer(dialog);
    });
  }
}

function clearLoveLetterSession() {
  try {
    window.sessionStorage.removeItem(LOVE_LETTER_SESSION_KEY);
  } catch (e) { /* ignore */ }
}

function maybeShowLoveLetter() {
  const dialog = $("#love-letter-dialog");
  if (!dialog || dialog.open) return;

  let alreadySeen = false;
  try {
    alreadySeen = window.sessionStorage.getItem(LOVE_LETTER_SESSION_KEY) === "1";
    if (!alreadySeen) window.sessionStorage.setItem(LOVE_LETTER_SESSION_KEY, "1");
  } catch (e) { /* private mode fallback: show once per login call */ }

  if (alreadySeen) return;

  setTimeout(() => {
    if (!dialog.open && $("#screen-main")?.classList.contains("screen--active")) {
      dialog.showModal();
      const scrollBox = dialog.querySelector(".love-letter__scroll");
      if (scrollBox) scrollBox.scrollTop = 0;
    }
  }, 220);
}

// ---------- Home ----------
function setupHome() {
  $("#hero-partner-name").textContent = CONFIG.partnerName;
  $("#hero-anniversary-date").textContent = fmtDate(CONFIG.anniversaryStartDate);

  startRelationshipCounter(
    CONFIG.anniversaryStartDate,
    {
      days: $("#counter-days"),
      hours: $("#counter-hours"),
      minutes: $("#counter-minutes"),
      seconds: $("#counter-seconds"),
    },
    $("#counter-message")
  );

  const preview = $("#home-memory-preview");
  CONFIG.memories.slice(0, 3).forEach((mem) => {
    preview.appendChild(buildMiniMemoryCard(mem));
  });

  $("#home-go-timeline").addEventListener("click", () => goToTab("timeline"));
  $("#home-go-gacha").addEventListener("click", () => goToTab("gacha"));

  refreshHomeCouponStatus();
}

function refreshHomeCouponStatus() {
  const el = $("#home-coupon-status");
  if (hasSpunToday()) {
    const c = getTodayCoupon();
    el.textContent = `Kupon hari ini sudah kamu ambil: "${c?.title ?? ""}"`;
  } else {
    el.textContent = "Kupon hari ini masih menunggu—coba putar dulu, yuk.";
  }
}

const CAMERA_ICON_SVG = `<svg class="icon icon--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`;

function populatePolaroidPhoto(photoEl, mem) {
  photoEl.innerHTML = mem.image ? "" : CAMERA_ICON_SVG;
  if (!mem.image) return;
  const img = document.createElement("img");
  img.src = mem.image;
  img.alt = mem.title;
  img.loading = "lazy";
  img.className = "polaroid__img";
  img.onerror = () => {
    photoEl.innerHTML = CAMERA_ICON_SVG;
  };
  photoEl.appendChild(img);
}

function buildMiniMemoryCard(mem) {
  const div = document.createElement("div");
  div.className = "mini-memory";
  div.style.cursor = "pointer";
  div.innerHTML = `
    <div class="polaroid polaroid--mini">
      <div class="polaroid__photo" data-placeholder></div>
    </div>
    <p class="mini-memory__title">${mem.title}</p>
  `;
  populatePolaroidPhoto(div.querySelector(".polaroid__photo"), mem);
  div.addEventListener("click", () => openMemoryModal(mem));
  return div;
}

// ---------- Timeline ----------
function setupTimeline() {
  const list = $("#timeline-list");
  CONFIG.memories.forEach((mem, idx) => {
    const rotation = (idx % 2 === 0 ? -1 : 1) * (3 + ((idx * 7) % 5));
    const card = document.createElement("article");
    card.className = "memory-card";
    card.style.setProperty("--rotate", `${rotation}deg`);
    card.innerHTML = `
      <div class="polaroid">
        <div class="washi-tape"></div>
        <div class="polaroid__photo" data-placeholder></div>
        <p class="polaroid__caption">${fmtDate(mem.date)}</p>
      </div>
      <div class="memory-card__body">
        <h3>${mem.title}</h3>
        <p>${mem.story}</p>
      </div>
    `;
    populatePolaroidPhoto(card.querySelector(".polaroid__photo"), mem);
    card.addEventListener("click", () => openMemoryModal(mem));
    list.appendChild(card);
  });
}

function openMemoryModal(mem) {
  $("#modal-memory-title").textContent = mem.title;
  $("#modal-memory-date").textContent = fmtDate(mem.date);
  $("#modal-memory-story").textContent = mem.story;
  populatePolaroidPhoto($("#modal-memory-photo"), mem);
  openModal("#memory-modal");
}

// ---------- Modal (generik untuk memory modal) ----------
function openModal(selector) {
  const modal = $(selector);
  modal.classList.add("modal--open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal(selector) {
  const modal = $(selector);
  modal.classList.remove("modal--open");
  modal.setAttribute("aria-hidden", "true");
}
function setupModals() {
  $$(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(`#${modal.id}`);
    });
    modal.querySelector("[data-modal-close]")?.addEventListener("click", () => closeModal(`#${modal.id}`));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $$(".modal--open").forEach((modal) => closeModal(`#${modal.id}`));
    }
  });
}

// ---------- Puzzle ----------
function setupPuzzle() {
  const winMsgEl = $(".puzzle-win__message");
  if (winMsgEl && CONFIG.puzzle.winMessage) {
    winMsgEl.textContent = CONFIG.puzzle.winMessage;
  }
  initPuzzle(
    {
      containerEl: $("#puzzle-board"),
      progressEl: $("#puzzle-progress"),
      winOverlayEl: $("#puzzle-win"),
    },
    () => {
      fireConfetti();
      showToast("Puzzle selesai, fotonya sudah utuh kembali.");
    }
  );
  $("#puzzle-restart").addEventListener("click", () => restartPuzzle());
  $("#puzzle-play-again").addEventListener("click", () => restartPuzzle());
}

// ---------- Time Capsule ----------
function setupCapsule() {
  const envelope = $("#capsule-envelope");
  const openBtn = $("#capsule-open-btn");
  const letterBox = $("#capsule-letter");
  const lockedMsg = $("#capsule-locked-msg");
  const envelopeTitle = envelope.querySelector(".envelope__title");
  if (envelopeTitle && CONFIG.timeCapsule.letterTitle) {
    envelopeTitle.textContent = CONFIG.timeCapsule.letterTitle;
  }

  function renderLetter() {
    const letter = CONFIG.timeCapsule;
    letterBox.innerHTML = `
      <h3>${letter.letterTitle}</h3>
      <p class="letter__greeting">${letter.greeting}</p>
      ${letter.paragraphs.map((p) => `<p>${p}</p>`).join("")}
      <p class="letter__closing">${letter.closing}</p>
      <p class="letter__signature">${letter.signature}</p>
    `;
  }

  function unlock() {
    envelope.classList.add("envelope--unlocked");
    openBtn.disabled = false;
    lockedMsg.textContent = "";
  }

  startCapsuleCountdown(
    CONFIG.timeCapsule.openDate,
    {
      days: $("#capsule-days"),
      hours: $("#capsule-hours"),
      minutes: $("#capsule-minutes"),
      seconds: $("#capsule-seconds"),
    },
    unlock
  );

  if (isCapsuleUnlocked(CONFIG.timeCapsule.openDate)) unlock();
  else lockedMsg.textContent = "Surat ini masih dikunci rapat. Sabar sebentar lagi sampai waktunya tiba ya.";

  openBtn.addEventListener("click", () => {
    if (!isCapsuleUnlocked(CONFIG.timeCapsule.openDate)) return; // validasi ulang, bukan cuma andalkan status tombol
    renderLetter();
    envelope.classList.add("envelope--open");
    letterBox.classList.add("letter--show");
  });
}

// ---------- Gacha ----------
function setupGacha() {
  const spinBtn = $("#gacha-spin-btn");
  const resultCard = $("#gacha-result");
  const statusMsg = $("#gacha-status");
  let spinning = false;

  function renderIdleState() {
    if (hasSpunToday()) {
      const today = getTodayCoupon();
      const matched =
        CONFIG.coupons.find((c) => c.id === today?.couponId) ||
        getWallet().find((w) => w.walletId === today?.walletId);
      spinBtn.disabled = true;
      statusMsg.textContent = "Jatah kupon hari ini sudah kamu ambil. Besok mampir lagi ya.";
      resultCard.classList.add("gacha-result--show");
      resultCard.querySelector("[data-coupon-title]").textContent = today?.title ?? "";
      resultCard.querySelector("[data-coupon-desc]").textContent = matched?.desc ?? "";
    } else {
      spinBtn.disabled = false;
      statusMsg.textContent = "";
    }
  }

  spinBtn.addEventListener("click", () => {
    if (spinning || hasSpunToday()) return;
    spinning = true;
    spinBtn.disabled = true;
    spinBtn.classList.add("gacha-spin-btn--spinning");
    statusMsg.textContent = "Sebentar, lagi mengacak kupon buat kamu...";

    setTimeout(() => {
      spinBtn.classList.remove("gacha-spin-btn--spinning");
      const result = spin();
      spinning = false;
      if (!result) {
        renderIdleState();
        return;
      }
      resultCard.classList.add("gacha-result--show");
      resultCard.querySelector("[data-coupon-title]").textContent = result.coupon.title;
      resultCard.querySelector("[data-coupon-desc]").textContent = result.coupon.desc;
      fireConfetti();
      showToast("Kupon baru masuk ke My Coupon Wallet.");
      statusMsg.textContent = "Jatah kupon hari ini sudah kamu ambil. Besok mampir lagi ya.";
      refreshHomeCouponStatus();
    }, 1400);
  });

  renderIdleState();
}

// ---------- Coupon Wallet ----------
function setupWallet() {
  renderWallet();
}

function renderWallet() {
  const listEl = $("#wallet-list");
  const emptyEl = $("#wallet-empty");
  const wallet = getWallet();
  const stats = getStats();

  $("#wallet-total").textContent = stats.total;
  $("#wallet-available").textContent = stats.available;
  $("#wallet-used").textContent = stats.used;

  listEl.innerHTML = "";
  if (wallet.length === 0) {
    emptyEl.classList.remove("hidden");
    return;
  }
  emptyEl.classList.add("hidden");

  wallet
    .slice()
    .reverse()
    .forEach((item) => {
      const card = document.createElement("div");
      card.className = "coupon-card";
      const isUsed = item.status === STATUS.USED;
      card.innerHTML = `
        ${isUsed ? '<div class="coupon-card__stamp">USED</div>' : ""}
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <p class="coupon-card__date">Diperoleh: ${new Date(item.obtainedDate).toLocaleDateString("id-ID")}</p>
        <button type="button" class="btn btn--small" data-wallet-id="${item.walletId}" ${isUsed ? "disabled" : ""}>
          ${isUsed ? "Sudah Digunakan" : "Use Coupon"}
        </button>
      `;
      card.querySelector("button").addEventListener("click", (e) => {
        const id = e.target.dataset.walletId;
        const confirmed = window.confirm(`Gunakan kupon "${item.title}" sekarang?`);
        if (!confirmed) return;
        if (useCoupon(id)) {
          showToast("Kupon sudah dipakai. Selamat menikmati waktu berdua.");
          renderWallet();
        }
      });
      listEl.appendChild(card);
    });
}

// ---------- Back to top ----------
function setupBackToTop() {
  const btn = $("#back-to-top");
  const content = $(".app-content");
  if (!content) return;
  content.addEventListener("scroll", () => {
    btn.classList.toggle("hidden", content.scrollTop < 300);
  });
  btn.addEventListener("click", () => content.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---------- Music ----------
function setupMusic() {
  initMusicPlayer({
    audioEl: $("#bgm-audio"),
    playBtn: $("#bgm-play"),
    titleEl: $("#bgm-title"),
    equalizerEl: $("#bgm-eq"),
    volumeEl: $("#bgm-volume"),
    progressEl: $("#bgm-progress"),
    timeEl: $("#bgm-time"),
  });
}

// ---------- Boot ----------
function boot() {
  setupLogin();
  setupModals();
  setupLoveLetterDialog();
  setupHome();
  setupTimeline();
  setupPuzzle();
  setupCapsule();
  setupGacha();
  setupWallet();
  setupMusic();
  setupBackToTop();
  initNavigation((tabId) => {
    if (tabId === "gacha") refreshHomeCouponStatus();
    if (tabId === "wallet") renderWallet();
  });

  if (isLoggedIn()) {
    $("#screen-login").classList.remove("screen--active");
    $("#screen-main").classList.add("screen--active");
  } else {
    $("#screen-main").classList.remove("screen--active");
    $("#screen-login").classList.add("screen--active");
  }
}

document.addEventListener("DOMContentLoaded", boot);
