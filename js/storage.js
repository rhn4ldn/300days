// ============================================================
// STORAGE.JS — Satu pintu untuk semua akses LocalStorage.
// ============================================================

const PREFIX = "scrapbook_";

// true kalau localStorage bisa dipakai (private mode / disabled bisa gagal)
let storageAvailable = true;
try {
  const testKey = `${PREFIX}__test__`;
  window.localStorage.setItem(testKey, "1");
  window.localStorage.removeItem(testKey);
} catch (e) {
  storageAvailable = false;
}

export const KEYS = {
  AUTH: `${PREFIX}auth`,
  GACHA_DATE: `${PREFIX}gacha_date`,
  GACHA_HISTORY: `${PREFIX}gacha_history`,
  COUPON_WALLET: `${PREFIX}coupon_wallet`,
  MUSIC_PREF: `${PREFIX}music_preference`,
};

export function getData(key, fallback) {
  if (!storageAvailable) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

export function setData(key, value) {
  if (!storageAvailable) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

export function removeData(key) {
  if (!storageAvailable) return false;
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (e) {
    return false;
  }
}

// Hapus hanya status login. Kupon & riwayat gacha tetap aman.
export function clearAuth() {
  removeData(KEYS.AUTH);
}

// Tanggal lokal perangkat, format YYYY-MM-DD (bukan timestamp mentah
// supaya tidak kena masalah zona waktu / jam).
export function getTodayDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
