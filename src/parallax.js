(() => {
  const scene = document.querySelector(".parallax-scene");
  const layers = [...document.querySelectorAll(".scene-layer[data-depth]")];
  if (!scene || layers.length !== 5) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const state = { pointerX: 0, pointerY: 0, targetX: 0, targetY: 0, scroll: 0, targetScroll: 0 };
  let raf = 0;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function schedule() {
    if (!raf && !reduceMotion) raf = requestAnimationFrame(render);
  }

  function render() {
    const pointerEase = 0.18;
    const scrollEase = 0.13;
    state.pointerX += (state.targetX - state.pointerX) * pointerEase;
    state.pointerY += (state.targetY - state.pointerY) * pointerEase;
    state.scroll += (state.targetScroll - state.scroll) * scrollEase;

    const mobile = mobileQuery.matches;
    const scrollTravel = mobile ? 270 : 390;
    const pointerTravel = mobile ? 8 : 14;
    layers.forEach(layer => {
      const depth = Number(layer.dataset.depth) || 0;
      const x = state.pointerX * depth * pointerTravel;
      const pointerY = state.pointerY * depth * (mobile ? 6 : 10);
      const scrollY = -state.scroll * depth * scrollTravel;
      layer.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${(pointerY + scrollY).toFixed(2)}px), 0)`;
    });

    const active =
      Math.abs(state.targetX - state.pointerX) > 0.001 ||
      Math.abs(state.targetY - state.pointerY) > 0.001 ||
      Math.abs(state.targetScroll - state.scroll) > 0.0005;
    raf = active ? requestAnimationFrame(render) : 0;
  }

  function updatePointer(event) {
    const rect = scene.getBoundingClientRect();
    state.targetX = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    state.targetY = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    schedule();
  }

  function resetPointer() {
    state.targetX = 0;
    state.targetY = 0;
    schedule();
  }

  function updateScroll() {
    const runway = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.targetScroll = clamp(window.scrollY / runway, 0, 1);
    schedule();
  }

  if (!reduceMotion) {
    scene.addEventListener("pointermove", updatePointer, { passive: true });
    scene.addEventListener("pointerleave", resetPointer, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    updateScroll();
  }
})();
