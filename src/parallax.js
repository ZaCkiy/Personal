(() => {
  const track = document.querySelector(".parallax-track");
  const stage = document.querySelector(".parallax-stage");
  const layers = [...document.querySelectorAll(".layer[data-layer]")];
  if (!track || !stage || layers.length !== 5) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const layerSpeeds = Object.freeze({
    sky: 0.06,
    clouds: 0.11,
    waterfall: -0.03,
    house: -0.05,
    island: -0.08
  });
  const state = { progress: 0, raf: 0 };

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function paint() {
    state.raf = 0;
    const stageHeight = stage.clientHeight;
    if (!stageHeight) return;

    const availableTrack = Math.max(1, track.offsetHeight - window.innerHeight);
    const rawProgress = -track.getBoundingClientRect().top / availableTrack;
    state.progress = clamp(rawProgress, 0, 1);

    for (const layer of layers) {
      const name = layer.dataset.layer;
      const speed = layerSpeeds[name];
      if (typeof speed !== "number") continue;

      // Travel is proportional to the actual 16:9 stage height, so browser
      // zoom and viewport changes preserve the same composition and depth.
      const deltaY = stageHeight * state.progress * speed;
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
