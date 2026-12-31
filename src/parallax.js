import { PARALLAX_CONFIG } from "./parallax-config.js";

(() => {
  const track = document.querySelector(".parallax-track");
  const stage = document.querySelector(".parallax-stage");
  const layers = [...document.querySelectorAll(".layer[data-layer]")];
  if (!track || !stage || layers.length !== Object.keys(PARALLAX_CONFIG.layers).length) return;
  if (layers.some((layer) => !Object.hasOwn(PARALLAX_CONFIG.layers, layer.dataset.layer))) return;

  for (const [name, config] of Object.entries(PARALLAX_CONFIG.layers)) {
    if (Number.isFinite(config.scalePx)) {
      stage.style.setProperty(`--${name}-scale`, `${config.scalePx}px`);
    }
    if (Number.isFinite(config.offsetPx)) {
      stage.style.setProperty(`--${name}-offset`, `${config.offsetPx}px`);
    }
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = { progress: 0, raf: 0 };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function paint() {
    state.raf = 0;
    const stageHeight = stage.clientHeight;
    if (!stageHeight) return;

    const availableTrack = Math.max(1, track.offsetHeight - window.innerHeight);
    state.progress = clamp(-track.getBoundingClientRect().top / availableTrack, 0, 1);

    for (const layer of layers) {
      const config = PARALLAX_CONFIG.layers[layer.dataset.layer];
      if (!config) continue;
      const deltaY = stageHeight * state.progress * config.speed;
      layer.style.transform = `translate3d(0, ${deltaY.toFixed(2)}px, 0)`;
    }
  }

  function schedulePaint() {
    if (prefersReducedMotion.matches) {
      for (const layer of layers) layer.style.transform = "none";
      return;
    }
    if (!state.raf) state.raf = window.requestAnimationFrame(paint);
  }

  if (prefersReducedMotion.matches) {
    for (const layer of layers) layer.style.transform = "none";
    return;
  }

  window.addEventListener("scroll", schedulePaint, { passive: true });
  window.addEventListener("resize", schedulePaint, { passive: true });
  window.addEventListener("orientationchange", schedulePaint, { passive: true });

  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(schedulePaint);
    observer.observe(stage);
    observer.observe(track);
  }

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", schedulePaint);
  }

  schedulePaint();
})();
