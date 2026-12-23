(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "9999"
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(90, Math.max(35, Math.floor(width / 18)));
    flakes = Array.from({ length: count }, () => createFlake(true));
  }

  function createFlake(randomY) {
    const radius = 1.2 + Math.random() * 2.8;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -radius * 4,
      radius,
      speed: 0.35 + Math.random() * 1.15,
      drift: -0.35 + Math.random() * 0.7,
      sway: Math.random() * Math.PI * 2,
      opacity: 0.45 + Math.random() * 0.55
    };
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < flakes.length; i++) {
      const flake = flakes[i];
      flake.sway += 0.012;
      flake.y += flake.speed;
      flake.x += flake.drift + Math.sin(flake.sway) * 0.28;

      if (flake.y > height + flake.radius * 4 ||
          flake.x < -15 ||
          flake.x > width + 15) {
        flakes[i] = createFlake(false);
      }

      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255," + flake.opacity + ")";
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();
