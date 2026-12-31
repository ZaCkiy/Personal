import { PARALLAX_LAYER_ENTRIES } from "./parallax-config.js?v=mobile-parallax-additive-500-20261231";

(() => {
  const track = document.querySelector(".parallax-track");
  const viewport = document.querySelector(".sticky-viewport");
  const stage = document.querySelector(".parallax-stage");
  const layers = [...document.querySelectorAll(".layer[data-layer]")];

  const configNames = PARALLAX_LAYER_ENTRIES.map(({ name }) => name);
  const configDuplicates = configNames.filter((name, index) => configNames.indexOf(name) !== index);
  const configs = new Map(PARALLAX_LAYER_ENTRIES.map((entry) => [entry.name, entry]));
  const foundNames = layers.map((layer) => layer.dataset.layer);
  const duplicateNames = foundNames.filter((name, index) => foundNames.indexOf(name) !== index);
  const missingNames = configNames.filter((name) => !foundNames.includes(name));
  const unknownNames = foundNames.filter((name) => !configs.has(name));
  const invalidScaleNames = PARALLAX_LAYER_ENTRIES
    .filter(({ scalePx }) => !Number.isFinite(scalePx) || scalePx < 0)
    .map(({ name }) => name);

  if (
    !track ||
    !viewport ||
    !stage ||
    configDuplicates.length ||
    duplicateNames.length ||
    missingNames.length ||
    unknownNames.length ||
    invalidScaleNames.length ||
    layers.length !== PARALLAX_LAYER_ENTRIES.length
  ) {
    console.error("[parallax] Duplicate or mismatched layer registration", {
      hasTrack: Boolean(track),
      hasViewport: Boolean(viewport),
      hasStage: Boolean(stage),
      configDuplicates,
      duplicateNames,
      missingNames,
      unknownNames,
      invalidScaleNames,
      expectedLayerCount: PARALLAX_LAYER_ENTRIES.length,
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
    if (config.scalePx === 0) return 1;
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
      const config = configs.get(layer.dataset.layer);
      const deltaY = prefersReducedMotion.matches
        ? 0
        : stageHeight * state.progress * config.speed;
      const scale = getScaleFactor(layer, config);
      layer.style.transform =
        `translate3d(0, ${deltaY.toFixed(2)}px, 0) scale(${scale.toFixed(6)})`;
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
