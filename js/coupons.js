// ============================================================
// COUPONS.JS — Dompet kupon. Status: AVAILABLE | USED.
// Kupon tidak pernah dihapus, hanya berubah status.
// ============================================================

import { getData, setData, KEYS } from "./storage.js";

export const STATUS = { AVAILABLE: "AVAILABLE", USED: "USED" };

function uniqueId() {
  return `cp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function getWallet() {
  return getData(KEYS.COUPON_WALLET, []);
}

function saveWallet(wallet) {
  setData(KEYS.COUPON_WALLET, wallet);
}

// Tambah kupon baru ke dompet (dipanggil oleh gacha.js). Mengembalikan entry.
export function addCoupon(coupon) {
  const wallet = getWallet();
  const entry = {
    walletId: uniqueId(),
    couponId: coupon.id,
    title: coupon.title,
    desc: coupon.desc,
    obtainedDate: new Date().toISOString(),
    status: STATUS.AVAILABLE,
    usedDate: null,
  };
  wallet.push(entry);
  saveWallet(wallet);
  return entry;
}

export function useCoupon(walletId) {
  const wallet = getWallet();
  const item = wallet.find((c) => c.walletId === walletId);
  if (!item || item.status === STATUS.USED) return false;
  item.status = STATUS.USED;
  item.usedDate = new Date().toISOString();
  saveWallet(wallet);
  return true;
}

export function getStats() {
  const wallet = getWallet();
  const used = wallet.filter((c) => c.status === STATUS.USED).length;
  return { total: wallet.length, available: wallet.length - used, used };
}
