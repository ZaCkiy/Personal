(() => {
  const scene = document.querySelector(".parallax-scene");
  const layers = [...document.querySelectorAll(".scene-layer[data-depth]")];
  if (!scene || layers.length !== 5) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motionQuery = window.matchMedia("(max-width: 760px)");
  const state = { x: 0, y: 0, targetX: 0, targetY: 0, scroll: 0, targetScroll: 0 };
  let raf = 0;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function schedule() {
    if (!raf && !reduceMotion) raf = requestAnimationFrame(render);
  }
  function render() {
    state.x += (state.targetX - state.x) * 0.085;
    state.y += (state.targetY - state.y) * 0.085;
    state.scroll += (state.targetScroll - state.scroll) * 0.075;

    const mobile = motionQuery.matches;
    layers.forEach(layer => {
      const depth = Number(layer.dataset.depth) || 0;
      const px = state.x * depth * (mobile ? 14 : 24);
      const py = state.y * depth * (mobile ? 10 : 17);
      const sy = state.scroll * depth * (mobile ? -26 : -38);
      const scale = layer.classList.contains("sky") ? 1.06 : 1;
      layer.style.transform = `translate3d(calc(-50% + ${px.toFixed(2)}px), calc(-50% + ${(py + sy).toFixed(2)}px), 0) scale(${scale})`;
    });

    const active = Math.abs(state.targetX - state.x) > 0.012 ||
      Math.abs(state.targetY - state.y) > 0.012 ||
      Math.abs(state.targetScroll - state.scroll) > 0.001;
    raf = active ? requestAnimationFrame(render) : 0;
  }

  function onPointer(event) {
    const rect = scene.getBoundingClientRect();
    state.targetX = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    state.targetY = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    schedule();
  }
  function resetPointer() { state.targetX = 0; state.targetY = 0; schedule(); }
  function onScroll() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.targetScroll = clamp(window.scrollY / maxScroll, 0, 1);
    schedule();
  }

  scene.addEventListener("pointermove", onPointer, { passive: true });
  scene.addEventListener("pointerleave", resetPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
  if (reduceMotion) scene.classList.add("motion-reduced");
})();