const BRAND = {
  primary: "#92d1ff",
  primaryDark: "#4da3e8",
  bg: "#09090a",
  card: "#17171a",
  text: "#ffffff",
  muted: "#7b7d8e",
};

export function createMotionAnimation(canvas, options = {}) {
  const {
    headline = "Crypto.com Exchange",
    subtitle = "Multi-Asset Broker",
    stats = ["$4.2B TVL", "350+ Pairs", "24/7"],
    duration = 3000,
    onComplete,
  } = options;

  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext("2d");

  let startTime = null;
  let animationId = null;
  const frames = [];

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function drawFrame(progress) {
    const w = canvas.width;
    const h = canvas.height;

    // Clear
    ctx.fillStyle = BRAND.bg;
    ctx.fillRect(0, 0, w, h);

    // Animated gradient glow
    const glowProgress = easeInOutQuad(Math.min(progress * 2, 1));
    const glow = ctx.createRadialGradient(
      w * 0.5, h * 0.4, 0,
      w * 0.5, h * 0.4, w * 0.5 * glowProgress
    );
    glow.addColorStop(0, `rgba(146, 209, 255, ${0.1 * glowProgress})`);
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Gradient bar slide in from left
    const barProgress = easeOutCubic(Math.min(progress * 3, 1));
    const barGradient = ctx.createLinearGradient(0, 0, w * barProgress, 0);
    barGradient.addColorStop(0, BRAND.primary);
    barGradient.addColorStop(1, BRAND.primaryDark);
    ctx.fillStyle = barGradient;
    ctx.fillRect(0, 0, w * barProgress, 4);

    // Headline - typing animation
    const headlineProgress = Math.max(0, Math.min((progress - 0.1) * 2.5, 1));
    const charsToShow = Math.floor(headline.length * easeOutCubic(headlineProgress));
    const displayHeadline = headline.substring(0, charsToShow);

    ctx.font = "bold 64px Inter, sans-serif";
    ctx.fillStyle = BRAND.text;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(displayHeadline, w / 2, h * 0.38);

    // Cursor blink
    if (headlineProgress < 1 && Math.floor(progress * 10) % 2 === 0) {
      const textWidth = ctx.measureText(displayHeadline).width;
      ctx.fillStyle = BRAND.primary;
      ctx.fillRect(w / 2 + textWidth / 2 + 4, h * 0.38 - 30, 3, 60);
    }

    // Subtitle fade in
    const subtitleProgress = Math.max(0, Math.min((progress - 0.4) * 3, 1));
    ctx.font = "400 28px Inter, sans-serif";
    ctx.fillStyle = `rgba(149, 151, 168, ${subtitleProgress})`;
    ctx.fillText(subtitle, w / 2, h * 0.48);

    // Stats counter animation
    const statsProgress = Math.max(0, Math.min((progress - 0.5) * 2.5, 1));
    if (statsProgress > 0) {
      const statsY = h * 0.65;
      const cardWidth = 280;
      const totalWidth = stats.length * cardWidth + (stats.length - 1) * 20;
      const startX = (w - totalWidth) / 2;

      stats.forEach((stat, i) => {
        const cardDelay = i * 0.15;
        const cardProgress = easeOutCubic(
          Math.max(0, Math.min((statsProgress - cardDelay) * 3, 1))
        );

        const cardX = startX + i * (cardWidth + 20);
        const offsetY = (1 - cardProgress) * 30;

        ctx.globalAlpha = cardProgress;

        // Card background
        ctx.fillStyle = BRAND.card;
        ctx.beginPath();
        ctx.roundRect(cardX, statsY + offsetY, cardWidth, 80, 12);
        ctx.fill();

        // Card border
        ctx.strokeStyle = `rgba(146, 209, 255, ${0.2 * cardProgress})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Stat text
        ctx.font = "600 22px Inter, sans-serif";
        ctx.fillStyle = BRAND.primary;
        ctx.textAlign = "center";
        ctx.fillText(stat, cardX + cardWidth / 2, statsY + offsetY + 45);

        ctx.globalAlpha = 1;
      });
    }

    // Bottom brand
    const brandProgress = Math.max(0, Math.min((progress - 0.7) * 4, 1));
    ctx.font = "500 18px Inter, sans-serif";
    ctx.fillStyle = `rgba(146, 209, 255, ${brandProgress * 0.8})`;
    ctx.textAlign = "center";
    ctx.fillText("Crypto.com Exchange", w / 2, h * 0.88);
  }

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);

    drawFrame(progress);

    if (progress < 1) {
      animationId = requestAnimationFrame(animate);
    } else {
      if (onComplete) onComplete();
    }
  }

  function start() {
    startTime = null;
    animationId = requestAnimationFrame(animate);
  }

  function stop() {
    if (animationId) cancelAnimationFrame(animationId);
  }

  function captureFrames(fps = 15) {
    const totalFrames = Math.ceil((duration / 1000) * fps);
    const capturedFrames = [];

    for (let i = 0; i <= totalFrames; i++) {
      const progress = i / totalFrames;
      drawFrame(progress);
      capturedFrames.push(canvas.toDataURL("image/png"));
    }

    return capturedFrames;
  }

  return { start, stop, captureFrames, drawFrame };
}

export async function exportAsGif(canvas, options = {}) {
  const animation = createMotionAnimation(canvas, options);
  const frames = animation.captureFrames(12);

  // Create an animated preview by cycling frames
  return {
    frames,
    frameCount: frames.length,
    duration: options.duration || 3000,
  };
}
