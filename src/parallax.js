import { PARALLAX_CONFIG } from "./parallax-config.js?v=five-layer-single-scale-20261231";

(() => {
  const track = document.querySelector(".parallax-track");
  const viewport = document.querySelector(".sticky-viewport");
  const stage = document.querySelector(".parallax-stage");
  const layers = [...document.querySelectorAll(".layer[data-layer]")];
  const configs = PARALLAX_CONFIG.layers;
  const expectedNames = Object.keys(configs);
  const foundNames = layers.map((layer) => layer.dataset.layer);
  const missingNames = expectedNames.filter((name) => !foundNames.includes(name));
  const unknownNames = foundNames.filter((name) => !Object.hasOwn(configs, name));
  const duplicateNames = foundNames.filter((name, index) => foundNames.indexOf(name) !== index);

  if (
    !track ||
    !viewport ||
    !stage ||
    missingNames.length ||
    unknownNames.length ||
    duplicateNames.length ||
    layers.length !== expectedNames.length
  ) {
    console.error("[parallax] Layer configuration mismatch", {
      hasTrack: Boolean(track),
      hasViewport: Boolean(viewport),
      hasStage: Boolean(stage),
      missingNames,
      unknownNames,
      duplicateNames,
      expectedLayerCount: expectedNames.length,
      foundLayerCount: layers.length
    });
    return;
  }

  for (const layer of layers) {
    layer.style.transformOrigin = "top center";
    if (layer instanceof HTMLImageElement) {
      layer.style.objectPosition = "center top";
    }
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = { progress: 0, raf: 0 };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function getScaleFactor(layer, config) {
    if (!Number.isFinite(config.scalePx) || config.scalePx <= 0) return 1;
    const baseWidth = layer.offsetWidth;
    if (!baseWidth) return 1;
    return (baseWidth + config.scalePx) / baseWidth;
  }

  function paint() {
    state.raf = 0;
    const stageHeight = stage.clientHeight;
    if (!stageHeight) return;

    const viewportHeight = viewport.clientHeight || window.innerHeight;
    const availableTrack = Math.max(1, track.offsetHeight - viewportHeight);
    state.progress = clamp(-track.getBoundingClientRect().top / availableTrack, 0, 1);

    for (const layer of layers) {
      const config = configs[layer.dataset.layer];
      const deltaY = prefersReducedMotion.matches
        ? 0
        : stageHeight * state.progress * config.speed;
      const scale = getScaleFactor(layer, config);
      layer.style.transform =
        `translate3d(0, ${deltaY.toFixed(2)}px, 0) scale(${scale.toFixed(5)})`;
    }
  }

  function schedulePaint() {
    if (!state.raf) state.raf = window.requestAnimationFrame(paint);
  }

  window.addEventListener("scroll", schedulePaint, { passive: true });
  window.addEventListener("resize", schedulePaint, { passive: true });
  window.addEventListener("orientationchange", schedulePaint, { passive: true });
  window.addEventListener("load", schedulePaint, { once: true });

  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(schedulePaint);
    observer.observe(stage);
    observer.observe(track);
  }

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", schedulePaint);
  } else if (typeof prefersReducedMotion.addListener === "function") {
    prefersReducedMotion.addListener(schedulePaint);
  }

  schedulePaint();
})();
