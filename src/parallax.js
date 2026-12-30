(() => {
  const scene = document.querySelector(".scene");
  const layers = [...document.querySelectorAll("[data-depth]")];
  if (!scene || !layers.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
  let frame = 0;

  const setTarget = (x, y) => {
    targetX = x;
    targetY = y;
    if (!frame && !reduceMotion) frame = requestAnimationFrame(render);
  };

  function render() {
    const ease = 0.075;
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;
    layers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || 0);
      const x = currentX * depth * 34;
      const y = currentY * depth * 25;
      const scale = layer.classList.contains("sky") ? 1.08 : 1;
      layer.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) scale(${scale})`;
    });
    if (Math.abs(targetX-currentX) > .001 || Math.abs(targetY-currentY) > .001) {
      frame = requestAnimationFrame(render);
    } else frame = 0;
  }

  const onPointer = (event) => {
    const rect = scene.getBoundingClientRect();
    setTarget(((event.clientX - rect.left) / rect.width - .5) * 2,
      ((event.clientY - rect.top) / rect.height - .5) * 2);
  };
  scene.addEventListener("pointermove", onPointer, { passive: true });
  scene.addEventListener("pointerleave", () => setTarget(0, 0), { passive: true });

  // Gentle scroll response. It is clamped to keep the artwork inside the frame.
  let scrollFrame = 0;
  const onScroll = () => {
    if (scrollFrame || reduceMotion) return;
    scrollFrame = requestAnimationFrame(() => {
      const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, scene.offsetHeight)));
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth || 0);
        const y = progress * depth * -42;
        layer.style.setProperty("--scroll-y", `${y}px`);
      });
      scrollFrame = 0;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  if (reduceMotion) scene.classList.add("reduced-motion");
})();