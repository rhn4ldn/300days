// ============================================================
// NAVIGATION.JS — Tab switching SPA sederhana. Semua section
// tetap ada di DOM (state game/data otomatis terjaga), cuma
// visibility yang di-toggle lewat class CSS.
// ============================================================

let onChangeCallback = null;

export function initNavigation(onTabChange) {
  onChangeCallback = onTabChange;
  const buttons = document.querySelectorAll("[data-tab-target]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => goToTab(btn.dataset.tabTarget));
  });
}

export function goToTab(tabId) {
  const sections = document.querySelectorAll(".tab-section");
  const buttons = document.querySelectorAll("[data-tab-target]");

  sections.forEach((sec) => {
    const isTarget = sec.id === `tab-${tabId}`;
    sec.classList.toggle("tab-section--active", isTarget);
  });

  buttons.forEach((btn) => {
    btn.classList.toggle("nav-btn--active", btn.dataset.tabTarget === tabId);
    btn.setAttribute("aria-selected", btn.dataset.tabTarget === tabId ? "true" : "false");
  });

  const content = document.querySelector(".app-content");
  if (content) content.scrollTo({ top: 0, behavior: "smooth" });
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (typeof onChangeCallback === "function") onChangeCallback(tabId);
}
