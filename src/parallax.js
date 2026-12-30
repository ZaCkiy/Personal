(() => {
  const scene = document.querySelector(".parallax-scene");
  const layers = [...document.querySelectorAll(".scene-layer[data-depth]")];
  if (!scene || layers.length !== 5) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  const state = {
    pointerX: 0, pointerY: 0,
    targetX: 0, targetY: 0,
    scroll: 0, targetScroll: 0
  };
  let raf = 0;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function schedule() {
    if (!raf && !reduceMotion) raf = requestAnimationFrame(render);
  }

  function render() {
    // Exponential easing keeps motion consistent across refresh rates.
    const ease = 1 - Math.pow(0.001, 1 / 60);
    state.pointerX += (state.targetX - state.pointerX) * ease * 0.34;
    state.pointerY += (state.targetY - state.pointerY) * ease * 0.34;
    state.scroll += (state.targetScroll - state.scroll) * ease * 0.22;

    const mobile = mobileQuery.matches;
    layers.forEach(layer => {
      const depth = Number(layer.dataset.depth) || 0;
      const pointerRange = mobile ? 9 : 15;
      const scrollRange = mobile ? 210 : 290;
      const x = state.pointerX * depth * pointerRange;
      const pointerY = state.pointerY * depth * (mobile ? 7 : 11);
      const scrollY = -state.scroll * depth * scrollRange;
      const scale = layer.classList.contains("sky") ? 1.04 : 1;
      layer.style.transform =
        `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${(pointerY + scrollY).toFixed(2)}px), 0) scale(${scale})`;
    });

    const active =
      Math.abs(state.targetX - state.pointerX) > 0.002 ||
      Math.abs(state.targetY - state.pointerY) > 0.002 ||
      Math.abs(state.targetScroll - state.scroll) > 0.0005;
    raf = active ? requestAnimationFrame(render) : 0;
  }

  function onPointer(event) {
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
