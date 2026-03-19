export function drawCaptcha(
  code: string,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
) {
  const canvas = canvasRef.current;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const maxLength = 7;
  const text = code.slice(0, maxLength);

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background
  ctx.fillStyle = "#f3f4f6";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Noise lines
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, 0.5)`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.stroke();
  }

  // Noise dots
  for (let i = 0; i < 25; i++) {
    ctx.fillStyle = `rgba(${Math.random() * 150 + 50}, ${Math.random() * 150 + 50}, ${Math.random() * 150 + 50}, 0.5)`;
    ctx.beginPath();
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      1,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  // Draw characters
  const colors = [
    "#1e3a5f",
    "#0d9488",
    "#7c3aed",
    "#dc2626",
    "#ea580c",
    "#16a34a",
    "#ca8a04",
  ];
  ctx.font = "bold 18px Arial";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  const charSpacing = canvas.width / (maxLength + 1);

  for (let i = 0; i < text.length; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.save();

    const x = charSpacing * (i + 1);
    const y = canvas.height / 2 + (Math.random() * 6 - 3);
    const angle = (Math.random() * 16 - 8) * (Math.PI / 180);

    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillText(text[i], 0, 0);

    ctx.restore();
  }
}
