import { PARALLAX_LAYER_ENTRIES, PARALLAX_OBJECT_LAYOUT } from "./parallax-config.js";

(() => {
  const track = document.querySelector(".parallax-track");
  const viewport = document.querySelector(".sticky-viewport");
  const rig = document.querySelector(".island-rig");
  const layers = [...document.querySelectorAll(".layer[data-layer]")];

  const configNames = PARALLAX_LAYER_ENTRIES.map(({ name }) => name);
  const configDuplicates = configNames.filter((name, index) => configNames.indexOf(name) !== index);
  const configs = new Map(PARALLAX_LAYER_ENTRIES.map((entry) => [entry.name, entry]));
  const foundNames = layers.map((layer) => layer.dataset.layer);
  const duplicateNames = foundNames.filter((name, index) => foundNames.indexOf(name) !== index);
  const missingNames = configNames.filter((name) => !foundNames.includes(name));
  const unknownNames = foundNames.filter((name) => !configs.has(name));

  if (
    !track ||
    !viewport ||
    !rig ||
    configDuplicates.length ||
    duplicateNames.length ||
    missingNames.length ||
    unknownNames.length ||
    layers.length !== PARALLAX_LAYER_ENTRIES.length
  ) {
    console.error("[parallax] Duplicate or mismatched layer registration", {
      hasTrack: Boolean(track),
      hasViewport: Boolean(viewport),
      hasRig: Boolean(rig),
      configDuplicates,
      duplicateNames,
      missingNames,
      unknownNames,
      expectedLayerCount: PARALLAX_LAYER_ENTRIES.length,
      foundLayerCount: layers.length
    });
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = { progress: 0, raf: 0 };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function applyObjectLayout(layer, name, isMobile) {
    const objCfg = PARALLAX_OBJECT_LAYOUT && PARALLAX_OBJECT_LAYOUT[name];
    if (!objCfg) return 1;
    const mode = isMobile ? objCfg.mobile : objCfg.desktop;
    if (!mode) return 1;

    layer.style.top = mode.top !== null && mode.top !== undefined ? `${mode.top}%` : "auto";
    layer.style.left = mode.left !== null && mode.left !== undefined ? `${mode.left}%` : "auto";
    layer.style.bottom = mode.bottom !== null && mode.bottom !== undefined ? `${mode.bottom}%` : "auto";
    layer.style.right = mode.right !== null && mode.right !== undefined ? `${mode.right}%` : "auto";
    return typeof mode.scale === "number" ? mode.scale : 1;
  }

  function paint() {
    state.raf = 0;
    const viewportHeight = viewport.clientHeight || window.innerHeight;
    const rigHeight = rig.clientHeight || viewportHeight;
    if (!viewportHeight) return;

    const availableTrack = Math.max(1, track.offsetHeight - viewportHeight);
    state.progress = clamp(-track.getBoundingClientRect().top / availableTrack, 0, 1);

    const isMobile = window.innerWidth <= 900;
    const rigTravelBase = isMobile
      ? Math.max(rigHeight, viewportHeight * 0.62)
      : Math.max(rigHeight, viewportHeight * 0.85);

    for (const layer of layers) {
      const name = layer.dataset.layer;
      const config = configs.get(name);
      const scale = applyObjectLayout(layer, name, isMobile);
      const base = config.group === "bg" ? viewportHeight : rigTravelBase;
      const deltaY = prefersReducedMotion.matches ? 0 : base * state.progress * config.speed;
      layer.style.transform = scale !== 1
        ? `translate3d(0, ${deltaY.toFixed(2)}px, 0) scale(${scale})`
        : `translate3d(0, ${deltaY.toFixed(2)}px, 0)`;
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
    observer.observe(viewport);
    observer.observe(rig);
    observer.observe(track);
  }

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", schedulePaint);
  } else if (typeof prefersReducedMotion.addListener === "function") {
    prefersReducedMotion.addListener(schedulePaint);
  }

  schedulePaint();
})();
