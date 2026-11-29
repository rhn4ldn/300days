// ============================================================
// GACHA.JS — Satu kupon per perangkat per hari (tanggal lokal).
// Dibandingkan sebagai string YYYY-MM-DD, bukan timestamp mentah,
// supaya aman dari masalah jam/zona waktu.
// ============================================================

import { CONFIG } from "./config.js";
import { getData, setData, getTodayDate, KEYS } from "./storage.js";
import { addCoupon } from "./coupons.js";

function getHistory() {
  return getData(KEYS.GACHA_HISTORY, []);
}

function getLastSpinDate() {
  return getData(KEYS.GACHA_DATE, null);
}

export function hasSpunToday() {
  return getLastSpinDate() === getTodayDate();
}

// Kupon yang didapat hari ini (untuk ditampilkan kalau sudah spin).
export function getTodayCoupon() {
  if (!hasSpunToday()) return null;
  const history = getHistory();
  return history.find((h) => h.date === getTodayDate()) || null;
}

// Melakukan satu kali spin. Mengembalikan null kalau sudah spin hari ini
// (dicegah juga agar tidak bisa double-spin lewat klik berulang cepat).
export function spin() {
  if (hasSpunToday()) return null;

  const pool = CONFIG.coupons;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  const walletEntry = addCoupon(picked);

  const today = getTodayDate();
  setData(KEYS.GACHA_DATE, today);

  const history = getHistory();
  history.push({ date: today, couponId: picked.id, walletId: walletEntry.walletId, title: picked.title });
  setData(KEYS.GACHA_HISTORY, history);

  return { coupon: picked, walletEntry };
}

export function getHistoryList() {
  return getHistory();
}
