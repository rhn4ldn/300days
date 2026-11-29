// ============================================================
// AUTH.JS — Login & logout. Ini cuma kunci tampilan di browser,
// BUKAN autentikasi aman (lihat catatan keamanan di config.js).
// ============================================================

import { CONFIG } from "./config.js";
import { getData, setData, clearAuth, KEYS } from "./storage.js";

// Normalisasi input tanggal: trim + ganti "/" atau "." jadi "-"
// shortcut: hanya menerima format YYYY-MM-DD (dengan separator bebas),
// belum mendukung format nama bulan ("3 Februari 2026"); upgrade kalau
// nanti user butuh input tanggal yang lebih fleksibel.
function normalizeDateInput(value) {
  return value.trim().replace(/[./]/g, "-");
}

function normalizePasscode(value) {
  return value.trim();
}

export function tryLogin(input) {
  const raw = String(input || "");
  const asDate = normalizeDateInput(raw);
  const asPasscode = normalizePasscode(raw);

  const ok =
    asDate === CONFIG.anniversaryStartDate ||
    asPasscode === CONFIG.passcode;

  if (ok) {
    setData(KEYS.AUTH, { loggedIn: true, since: Date.now() });
  }
  return ok;
}

export function isLoggedIn() {
  const auth = getData(KEYS.AUTH, null);
  return !!(auth && auth.loggedIn);
}

export function logout() {
  clearAuth();
}
