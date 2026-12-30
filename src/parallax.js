(() => {
  const scene = document.querySelector(".parallax-scene");
  const layers = [...document.querySelectorAll(".scene-layer[data-depth]")];
  if (!scene || !layers.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  const state = { pointerX: 0, pointerY: 0, scroll: 0, currentX: 0, currentY: 0, currentScroll: 0 };
  let raf = 0;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const requestRender = () => {
    if (!raf && !reduceMotion) raf = requestAnimationFrame(render);
  };

  function render() {
    const smoothing = 0.085;
    state.currentX += (state.pointerX - state.currentX) * smoothing;
    state.currentY += (state.pointerY - state.currentY) * smoothing;
    state.currentScroll += (state.scroll - state.currentScroll) * 0.09;

    for (const layer of layers) {
      const depth = Number(layer.dataset.depth) || 0;
      const x = state.currentX * depth * (mobile ? 17 : 27);
      const pointerY = state.currentY * depth * (mobile ? 12 : 19);
      const scrollY = state.currentScroll * depth * (mobile ? -32 : -46);
      const baseScale = layer.classList.contains("sky") ? 1.08 : 1;
      layer.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${(pointerY + scrollY).toFixed(2)}px), 0) scale(${baseScale})`;
    }

    const moving = Math.abs(state.pointerX-state.currentX) > .015 ||
      Math.abs(state.pointerY-state.currentY) > .015 ||
      Math.abs(state.scroll-state.currentScroll) > .001;
    if (moving) raf = requestAnimationFrame(render);
    else raf = 0;
  }

  function updatePointer(event) {
    const rect = scene.getBoundingClientRect();
    state.pointerX = clamp(((event.clientX - rect.left) / rect.width - .5) * 2, -1, 1);
    state.pointerY = clamp(((event.clientY - rect.top) / rect.height - .5) * 2, -1, 1);
    requestRender();
  }
  function resetPointer() {
    state.pointerX = 0;
    state.pointerY = 0;
    requestRender();
  }
  function updateScroll() {
    const distance = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.scroll = clamp(window.scrollY / distance, 0, 1);
    requestRender();
  }

  scene.addEventListener("pointermove", updatePointer, { passive: true });
  scene.addEventListener("pointerleave", resetPointer, { passive: true });
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();

  if (reduceMotion) {
    scene.classList.add("motion-reduced");
    layers.forEach((layer) => { layer.style.transform = "translate3d(-50%, -50%, 0)"; });
  }
})();