const BRAND_COLORS = {
  primary: "#92d1ff",
  primaryDark: "#4da3e8",
  background: "#09090a",
  card: "#17171a",
  muted: "#1c1d21",
  border: "#28292e",
  text: "#ffffff",
  textSecondary: "#9597a8",
  success: "#09b870",
  warning: "#f7b721",
  destructive: "#fc3055",
};

const SIZES = {
  twitter: { width: 1200, height: 675, label: "Twitter/LinkedIn (1200×675)" },
  instagram: { width: 1080, height: 1080, label: "Instagram (1080×1080)" },
  story: { width: 1080, height: 1920, label: "Story (1080×1920)" },
};

function createGradient(ctx, width, height, colors) {
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  colors.forEach((color, i) => {
    gradient.addColorStop(i / (colors.length - 1), color);
  });
  return gradient;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let currentLine = "";

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth) {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export function renderDataCard(canvas, options) {
  const {
    headline = "Trade RWA Products 24/7",
    stats = ["$4.2B TVL", "340% Growth", "24/7 Access"],
    category = "RWA",
    size = "twitter",
  } = options;

  const { width, height } = SIZES[size] || SIZES.twitter;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // Background
  ctx.fillStyle = BRAND_COLORS.background;
  ctx.fillRect(0, 0, width, height);

  // Gradient accent strip at top
  const accentGradient = ctx.createLinearGradient(0, 0, width, 0);
  accentGradient.addColorStop(0, BRAND_COLORS.primary);
  accentGradient.addColorStop(1, BRAND_COLORS.primaryDark);
  ctx.fillStyle = accentGradient;
  ctx.fillRect(0, 0, width, 4);

  // Radial glow
  const glow = ctx.createRadialGradient(
    width * 0.7, height * 0.3, 0,
    width * 0.7, height * 0.3, width * 0.5
  );
  glow.addColorStop(0, "rgba(146, 209, 255, 0.08)");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Category badge
  const badgeText = category.toUpperCase();
  ctx.font = `bold ${Math.round(width * 0.014)}px Inter, sans-serif`;
  const badgeWidth = ctx.measureText(badgeText).width + 24;
  const badgeX = width * 0.06;
  const badgeY = height * 0.12;

  drawRoundedRect(ctx, badgeX, badgeY, badgeWidth, 28, 14);
  ctx.fillStyle = "rgba(146, 209, 255, 0.12)";
  ctx.fill();
  ctx.strokeStyle = "rgba(146, 209, 255, 0.3)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = BRAND_COLORS.primary;
  ctx.textBaseline = "middle";
  ctx.fillText(badgeText, badgeX + 12, badgeY + 14);

  // Headline
  const headlineSize = Math.round(width * 0.042);
  ctx.font = `600 ${headlineSize}px Inter, sans-serif`;
  ctx.fillStyle = BRAND_COLORS.text;
  ctx.textBaseline = "top";

  const headlineLines = wrapText(ctx, headline, width * 0.7);
  const headlineY = height * 0.28;
  headlineLines.forEach((line, i) => {
    ctx.fillText(line, width * 0.06, headlineY + i * (headlineSize * 1.3));
  });

  // Stats cards
  if (stats.length > 0) {
    const statsY = height * 0.58;
    const cardGap = 16;
    const cardWidth = (width * 0.88 - cardGap * (stats.length - 1)) / stats.length;
    const cardHeight = height * 0.2;

    stats.forEach((stat, i) => {
      const cardX = width * 0.06 + i * (cardWidth + cardGap);

      drawRoundedRect(ctx, cardX, statsY, cardWidth, cardHeight, 12);
      ctx.fillStyle = BRAND_COLORS.card;
      ctx.fill();
      ctx.strokeStyle = BRAND_COLORS.border;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.font = `600 ${Math.round(width * 0.024)}px Inter, sans-serif`;
      ctx.fillStyle = BRAND_COLORS.primary;
      ctx.textBaseline = "middle";
      ctx.fillText(stat, cardX + 16, statsY + cardHeight / 2);
    });
  }

  // Footer branding
  const footerY = height * 0.88;
  ctx.font = `600 ${Math.round(width * 0.016)}px Inter, sans-serif`;
  ctx.fillStyle = BRAND_COLORS.textSecondary;
  ctx.textBaseline = "top";
  ctx.fillText("Crypto.com Exchange", width * 0.06, footerY);

  // Footer accent line
  ctx.fillStyle = BRAND_COLORS.primary;
  ctx.fillRect(width * 0.06, footerY + 24, 40, 2);
}

export function renderAbstractGradient(canvas, options) {
  const {
    headline = "The Future of Trading",
    subtitle = "Multi-asset. 24/7. Institutional grade.",
    category = "RWA",
    size = "twitter",
  } = options;

  const { width, height } = SIZES[size] || SIZES.twitter;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // Dark base
  ctx.fillStyle = BRAND_COLORS.background;
  ctx.fillRect(0, 0, width, height);

  // Mesh gradient blobs
  const blobs = [
    { x: width * 0.2, y: height * 0.3, r: width * 0.35, color: "rgba(146, 209, 255, 0.07)" },
    { x: width * 0.8, y: height * 0.6, r: width * 0.4, color: "rgba(77, 163, 232, 0.05)" },
    { x: width * 0.5, y: height * 0.8, r: width * 0.3, color: "rgba(146, 209, 255, 0.04)" },
    { x: width * 0.1, y: height * 0.9, r: width * 0.25, color: "rgba(9, 184, 112, 0.03)" },
  ];

  blobs.forEach(({ x, y, r, color }) => {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  });

  // Particle dots
  ctx.fillStyle = "rgba(146, 209, 255, 0.15)";
  for (let i = 0; i < 40; i++) {
    const px = Math.random() * width;
    const py = Math.random() * height;
    const pr = Math.random() * 2 + 0.5;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Connection lines between some particles
  ctx.strokeStyle = "rgba(146, 209, 255, 0.06)";
  ctx.lineWidth = 0.5;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * width, Math.random() * height);
    ctx.lineTo(Math.random() * width, Math.random() * height);
    ctx.stroke();
  }

  // Center content area
  const centerY = height * 0.35;

  // Headline
  const headlineSize = Math.round(width * 0.048);
  ctx.font = `700 ${headlineSize}px Inter, sans-serif`;
  ctx.fillStyle = BRAND_COLORS.text;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  const headlineLines = wrapText(ctx, headline, width * 0.75);
  headlineLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, centerY + i * (headlineSize * 1.3));
  });

  // Subtitle
  const subtitleY = centerY + headlineLines.length * (headlineSize * 1.3) + 24;
  ctx.font = `400 ${Math.round(width * 0.02)}px Inter, sans-serif`;
  ctx.fillStyle = BRAND_COLORS.textSecondary;
  ctx.fillText(subtitle, width / 2, subtitleY);

  // Bottom brand bar
  const barY = height - 60;
  ctx.textAlign = "center";
  ctx.font = `500 ${Math.round(width * 0.014)}px Inter, sans-serif`;
  ctx.fillStyle = BRAND_COLORS.primary;
  ctx.fillText("Crypto.com Exchange", width / 2, barY);

  // Gradient line below brand
  const lineGradient = ctx.createLinearGradient(width * 0.3, 0, width * 0.7, 0);
  lineGradient.addColorStop(0, "transparent");
  lineGradient.addColorStop(0.5, BRAND_COLORS.primary);
  lineGradient.addColorStop(1, "transparent");
  ctx.fillStyle = lineGradient;
  ctx.fillRect(width * 0.3, barY + 20, width * 0.4, 1);

  ctx.textAlign = "start";
}

export function canvasToBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob(resolve, "image/png");
  });
}

export function downloadCanvas(canvas, filename = "crypto-com-banner.png") {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export { SIZES, BRAND_COLORS };
