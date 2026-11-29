// ============================================================
// MUSIC.JS — Mini BGM player dengan auto-play (saat diizinkan
// browser atau pada interaksi pertama), repeat/loop otomatis,
// serta timeline progress bar yang bergerak mengikuti detik lagu.
// ============================================================

import { CONFIG } from "./config.js";
import { getData, setData, KEYS } from "./storage.js";

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function initMusicPlayer({
  audioEl,
  playBtn,
  titleEl,
  equalizerEl,
  volumeEl,
  progressEl,
  timeEl,
}) {
  const musicUrl = CONFIG.music.url?.trim();
  titleEl.textContent = CONFIG.music.title || "Our Song";

  if (!musicUrl) {
    playBtn.disabled = true;
    playBtn.title = "Belum ada musik diatur (isi music.url di config.js)";
    return;
  }

  audioEl.src = musicUrl;
  audioEl.loop = true;

  const pref = getData(KEYS.MUSIC_PREF, { volume: 0.7 });
  audioEl.volume = pref.volume;
  if (volumeEl) volumeEl.value = pref.volume;

  let pausedByUser = false;
  let isSeeking = false;
  let rafId = null;

  function updateTimeline() {
    const duration = audioEl.duration;
    const current = audioEl.currentTime || 0;
    const pct = Number.isFinite(duration) && duration > 0 ? Math.min(100, (current / duration) * 100) : 0;

    if (progressEl && !isSeeking) {
      progressEl.value = pct;
      progressEl.style.setProperty("--progress", `${pct}%`);
    }
    if (timeEl) {
      timeEl.textContent = `${fmtTime(current)} / ${fmtTime(duration)}`;
    }
  }

  function startTicker() {
    cancelAnimationFrame(rafId);
    const tick = () => {
      updateTimeline();
      if (!audioEl.paused) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
  }

  function attemptAutoPlay() {
    if (pausedByUser || !audioEl.paused) return;
    audioEl.play().catch(() => {
      // Browser memblokir autoplay sebelum ada interaksi pengguna;
      // pasang listener satu kali untuk memutar otomatis pada interaksi pertama.
      const unlockEvents = ["pointerdown", "keydown", "submit"];
      const onFirstInteract = () => {
        unlockEvents.forEach((ev) => document.removeEventListener(ev, onFirstInteract, true));
        if (!pausedByUser && audioEl.paused) {
          audioEl.play().catch(() => {});
        }
      };
      unlockEvents.forEach((ev) => document.addEventListener(ev, onFirstInteract, { capture: true, once: true }));
    });
  }

  playBtn.addEventListener("click", () => {
    if (audioEl.paused) {
      pausedByUser = false;
      audioEl.play().catch(() => {
        playBtn.disabled = true;
        playBtn.title = "Musik tidak bisa diputar (file tidak tersedia)";
      });
    } else {
      pausedByUser = true;
      audioEl.pause();
    }
  });

  audioEl.addEventListener("play", () => {
    playBtn.classList.add("is-playing");
    playBtn.setAttribute("aria-label", "Pause music");
    equalizerEl?.classList.add("equalizer--active");
    startTicker();
  });

  audioEl.addEventListener("pause", () => {
    playBtn.classList.remove("is-playing");
    playBtn.setAttribute("aria-label", "Play music");
    equalizerEl?.classList.remove("equalizer--active");
    cancelAnimationFrame(rafId);
    updateTimeline();
  });

  // Pengaman tambahan jika ada browser yang tidak menjalankan loop atribut
  audioEl.addEventListener("ended", () => {
    audioEl.currentTime = 0;
    audioEl.play().catch(() => {});
  });

  audioEl.addEventListener("loadedmetadata", updateTimeline);
  audioEl.addEventListener("timeupdate", updateTimeline);

  audioEl.addEventListener("error", () => {
    playBtn.disabled = true;
    playBtn.title = "File musik tidak ditemukan";
  });

  if (progressEl) {
    const seekTo = () => {
      const duration = audioEl.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      const pct = Number(progressEl.value);
      progressEl.style.setProperty("--progress", `${pct}%`);
      audioEl.currentTime = (pct / 100) * duration;
      if (timeEl) {
        timeEl.textContent = `${fmtTime(audioEl.currentTime)} / ${fmtTime(duration)}`;
      }
    };
    progressEl.addEventListener("pointerdown", () => { isSeeking = true; });
    progressEl.addEventListener("input", seekTo);
    progressEl.addEventListener("change", () => {
      seekTo();
      isSeeking = false;
    });
    progressEl.addEventListener("pointerup", () => { isSeeking = false; });
  }

  if (volumeEl) {
    volumeEl.addEventListener("input", (e) => {
      const vol = Number(e.target.value);
      audioEl.volume = vol;
      setData(KEYS.MUSIC_PREF, { volume: vol });
    });
  }

  updateTimeline();
  attemptAutoPlay();
}
