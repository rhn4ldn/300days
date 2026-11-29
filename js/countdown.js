// ============================================================
// COUNTDOWN.JS — Relationship counter (naik) & time capsule
// countdown (turun). Berbasis selisih Date asli, bukan hari statis.
// ============================================================

function diffParts(fromMs, toMs) {
  let deltaMs = toMs - fromMs;
  if (deltaMs < 0) deltaMs = 0; // jangan pernah tampil negatif
  const totalSeconds = Math.floor(deltaMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function renderParts(els, parts) {
  if (els.days) els.days.textContent = parts.days;
  if (els.hours) els.hours.textContent = pad2(parts.hours);
  if (els.minutes) els.minutes.textContent = pad2(parts.minutes);
  if (els.seconds) els.seconds.textContent = pad2(parts.seconds);
}

// Counter naik sejak tanggal jadian. Kalau tanggal jadian belum
// tercapai (misal config salah / di masa depan), tampilkan pesan khusus.
export function startRelationshipCounter(startDateStr, els, messageEl) {
  const startMs = new Date(`${startDateStr}T00:00:00`).getTime();

  function tick() {
    const now = Date.now();
    if (Number.isNaN(startMs)) return;
    if (now < startMs) {
      if (messageEl) messageEl.textContent = "Hitungan kita akan mulai sebentar lagi...";
      renderParts(els, { days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }
    if (messageEl) messageEl.textContent = "";
    renderParts(els, diffParts(startMs, now));
  }

  tick();
  const intervalId = setInterval(() => {
    if (document.visibilityState === "visible") tick();
  }, 1000);
  return () => clearInterval(intervalId);
}

// Countdown turun menuju tanggal pembukaan kapsul waktu.
// onUnlock dipanggil sekali (dan hanya sekali) saat waktu tercapai.
// Validasi SELALU berdasar waktu saat ini, bukan status tersimpan.
export function startCapsuleCountdown(openDateStr, els, onUnlocked) {
  const openMs = new Date(`${openDateStr}T00:00:00`).getTime();
  let unlockedFired = false;

  function tick() {
    const now = Date.now();
    const reached = !Number.isNaN(openMs) && now >= openMs;
    if (reached) {
      renderParts(els, { days: 0, hours: 0, minutes: 0, seconds: 0 });
      if (!unlockedFired) {
        unlockedFired = true;
        onUnlocked();
      }
      return true;
    }
    renderParts(els, diffParts(now, openMs));
    return false;
  }

  const alreadyUnlocked = tick();
  const intervalId = setInterval(() => {
    if (document.visibilityState !== "visible") return;
    const done = tick();
    if (done) clearInterval(intervalId);
  }, 1000);

  if (alreadyUnlocked) clearInterval(intervalId);
  return () => clearInterval(intervalId);
}

export function isCapsuleUnlocked(openDateStr) {
  const openMs = new Date(`${openDateStr}T00:00:00`).getTime();
  return !Number.isNaN(openMs) && Date.now() >= openMs;
}
