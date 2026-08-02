/**
 * Certificate Renderer Service
 * High-definition, pure HTML5 Canvas 2D rendering engine.
 * 
 * Immune to Tailwind v4 oklch CSS color parsing bugs, CORS tainted canvas errors,
 * and DOM clone rendering issues on deployed platforms.
 */

export interface CertificateData {
  recipientName?: string;
  senderName?: string;
  date?: string;
  roleDescription?: string;
  message?: string;
}

/**
 * Safe rounded rectangle helper with fallback for older browsers (e.g. Safari < 16)
 */
function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  if (typeof (ctx as any).roundRect === 'function') {
    ctx.beginPath();
    (ctx as any).roundRect(x, y, w, h, r);
  } else {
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
}

/**
 * Draws a decorative vintage corner flourish on the canvas
 */
function drawCornerFlourish(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, flipX: boolean, flipY: boolean) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

  ctx.strokeStyle = '#fbbf24';
  ctx.fillStyle = '#fbbf24';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Corner L-Bracket
  ctx.beginPath();
  ctx.moveTo(0, size);
  ctx.lineTo(0, 0);
  ctx.lineTo(size, 0);
  ctx.stroke();

  // Inner decorative arc
  ctx.beginPath();
  ctx.lineWidth = 1.5;
  ctx.arc(0, 0, size * 0.65, 0, Math.PI / 2);
  ctx.stroke();

  // Corner diamond ornament
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(size * 0.25, size * 0.08);
  ctx.lineTo(size * 0.08, size * 0.25);
  ctx.closePath();
  ctx.fill();

  // Leaf flourish
  ctx.beginPath();
  ctx.arc(size * 0.35, size * 0.35, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draws the official gold ribbon medal / seal
 */
function drawSeal(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number) {
  ctx.save();

  // Ribbons hanging down
  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.moveTo(cx - 20, cy + radius * 0.5);
  ctx.lineTo(cx - 38, cy + radius * 1.5);
  ctx.lineTo(cx - 20, cy + radius * 1.3);
  ctx.lineTo(cx - 2, cy + radius * 1.5);
  ctx.lineTo(cx - 10, cy + radius * 0.5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(cx + 10, cy + radius * 0.5);
  ctx.lineTo(cx + 2, cy + radius * 1.5);
  ctx.lineTo(cx + 20, cy + radius * 1.3);
  ctx.lineTo(cx + 38, cy + radius * 1.5);
  ctx.lineTo(cx + 20, cy + radius * 0.5);
  ctx.closePath();
  ctx.fill();

  // Radiating rays / Starburst
  const numPoints = 24;
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  for (let i = 0; i < numPoints * 2; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.86;
    const angle = (i * Math.PI) / numPoints;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Outer gold circle
  const grad = ctx.createRadialGradient(cx - 10, cy - 10, 5, cx, cy, radius * 0.85);
  grad.addColorStop(0, '#fef08a');
  grad.addColorStop(0.5, '#fbbf24');
  grad.addColorStop(1, '#b45309');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.85, 0, Math.PI * 2);
  ctx.fill();

  // Inner ring
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  // Star in seal
  ctx.fillStyle = '#78350f';
  ctx.font = `bold ${Math.round(radius * 0.7)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★', cx, cy + 2);

  ctx.restore();
}

/**
 * Generates an Ultra-HD 4K Certificate Canvas
 */
export async function generateCertificateCanvas(data: CertificateData = {}): Promise<HTMLCanvasElement> {
  const {
    recipientName = 'Dhanushka',
    senderName = 'Your Best Friend & Brother, Prudhvi',
    date = 'Friendship Day 2026',
    roleDescription = 'My Best Friend · My Sister · My Forever Family',
    message = 'Thank you for every smile, every memory, every laugh, every moment, every support, and for always being there. You are recognized forever as my Lifetime Best Friend.',
  } = data;

  // Make sure fonts are loaded or ready
  if (document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading error
    }
  }

  const width = 2400;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    throw new Error('Canvas 2D context not available');
  }

  // 1. Rich Background
  const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, width * 0.75);
  bgGrad.addColorStop(0, '#1e1b4b');   // Deep indigo center
  bgGrad.addColorStop(0.65, '#0f172a'); // Slate dark
  bgGrad.addColorStop(1, '#020617');    // Midnight edge
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle starry dust
  ctx.save();
  for (let i = 0; i < 180; i++) {
    const sx = Math.sin(i * 997) * width * 0.5 + width * 0.5;
    const sy = Math.cos(i * 353) * height * 0.5 + height * 0.5;
    const rad = (Math.sin(i * 13) + 1.2) * 1.5;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(251, 191, 36, 0.45)' : 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(sx, sy, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. Outer Ornate Golden Borders
  const m1 = 50; // Outer margin
  ctx.save();
  ctx.shadowColor = 'rgba(251, 191, 36, 0.4)';
  ctx.shadowBlur = 25;
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 6;
  ctx.strokeRect(m1, m1, width - m1 * 2, height - m1 * 2);
  ctx.restore();

  // Secondary thin border
  const m2 = 68;
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(m2, m2, width - m2 * 2, height - m2 * 2);

  // Third inner border
  const m3 = 82;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1;
  ctx.strokeRect(m3, m3, width - m3 * 2, height - m3 * 2);

  // 3. Corner Ornaments (All 4 corners)
  const flourishSize = 130;
  drawCornerFlourish(ctx, m3 + 8, m3 + 8, flourishSize, false, false); // Top Left
  drawCornerFlourish(ctx, width - m3 - 8, m3 + 8, flourishSize, true, false); // Top Right
  drawCornerFlourish(ctx, m3 + 8, height - m3 - 8, flourishSize, false, true); // Bottom Left
  drawCornerFlourish(ctx, width - m3 - 8, height - m3 - 8, flourishSize, true, true); // Bottom Right

  // 4. Top Header Emblem & Subtitle
  const cx = width / 2;
  
  // Award seal badge
  drawSeal(ctx, cx, 190, 48);

  // "OFFICIAL MEMORY DIPLOMA"
  ctx.save();
  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 24px "Poppins", "Inter", sans-serif';
  try {
    (ctx as any).letterSpacing = '8px';
  } catch {
    // ignore
  }
  ctx.textAlign = 'center';
  ctx.fillText('★  OFFICIAL MEMORY DIPLOMA  ★', cx, 285);
  ctx.restore();

  // 5. Main Title: "Certificate of Lifetime Best Friendship"
  ctx.save();
  ctx.shadowColor = 'rgba(251, 191, 36, 0.6)';
  ctx.shadowBlur = 20;
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 64px "Playfair Display", "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.fillText('Certificate of Lifetime Best Friendship', cx, 380);
  ctx.restore();

  // Decorative divider below title
  ctx.save();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 350, 415);
  ctx.lineTo(cx + 350, 415);
  ctx.stroke();

  // Center diamond on divider
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.moveTo(cx, 407);
  ctx.lineTo(cx + 8, 415);
  ctx.lineTo(cx, 423);
  ctx.lineTo(cx - 8, 415);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // 6. "PROUDLY PRESENTED TO"
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.font = '500 22px "Poppins", "Inter", sans-serif';
  ctx.letterSpacing = '6px';
  ctx.textAlign = 'center';
  ctx.fillText('PROUDLY PRESENTED TO', cx, 475);
  ctx.restore();

  // 7. Recipient Name: "Dhanushka" (Grand Calligraphy)
  ctx.save();
  ctx.shadowColor = 'rgba(244, 114, 182, 0.8)';
  ctx.shadowBlur = 30;
  const nameGrad = ctx.createLinearGradient(cx - 300, 560, cx + 300, 560);
  nameGrad.addColorStop(0, '#f472b6');
  nameGrad.addColorStop(0.5, '#fbcfe8');
  nameGrad.addColorStop(1, '#f472b6');
  ctx.fillStyle = nameGrad;
  ctx.font = '145px "Great Vibes", "Allura", "Brush Script MT", cursive';
  ctx.textAlign = 'center';
  ctx.fillText(recipientName, cx, 620);
  ctx.restore();

  // 8. Role / Relationship Badge
  ctx.save();
  ctx.fillStyle = '#fef3c7';
  ctx.font = 'italic 34px "Playfair Display", "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.fillText(`For being:  ${roleDescription}`, cx, 715);
  ctx.restore();

  // 9. Heartfelt Citation Box (Glass Panel)
  const boxW = 1600;
  const boxH = 220;
  const boxX = (width - boxW) / 2;
  const boxY = 780;
  const boxR = 24;

  ctx.save();
  // Panel background
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, boxR);
  ctx.fill();

  // Panel border
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, boxR);
  ctx.stroke();

  // Citation text inside panel
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.font = '300 28px "Poppins", "Inter", sans-serif';
  ctx.textAlign = 'center';

  // Multi-line wrap
  const maxLineW = boxW - 140;
  const words = message.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const testWidth = ctx.measureText(testLine).width;
    if (testWidth > maxLineW && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const startTextY = boxY + (boxH - (lines.length - 1) * 44) / 2 + 10;
  lines.forEach((line, idx) => {
    ctx.fillText(line, cx, startTextY + idx * 44);
  });
  ctx.restore();

  // 10. Footer Dividers & Signatures
  const footerY = 1140;

  // Signature line
  ctx.save();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(m3 + 80, footerY);
  ctx.lineTo(width - m3 - 80, footerY);
  ctx.stroke();
  ctx.restore();

  // Left side: Signature
  ctx.save();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 24px "Poppins", "Inter", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Signed With Love:', m3 + 90, footerY + 50);

  ctx.fillStyle = '#ffffff';
  ctx.font = '56px "Great Vibes", "Allura", cursive';
  ctx.fillText(`❤️ ${senderName}`, m3 + 90, footerY + 125);
  ctx.restore();

  // Center: Wax Seal Stamp watermark
  ctx.save();
  ctx.translate(cx, footerY + 90);
  ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
  ctx.beginPath();
  ctx.arc(0, 0, 75, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 16px "Poppins", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LIFETIME BEST FRIEND', 0, -18);
  ctx.font = '24px sans-serif';
  ctx.fillText('★ FOREVER ★', 0, 10);
  ctx.font = 'bold 14px "Poppins", sans-serif';
  ctx.fillText('2026 OFFICIAL', 0, 34);
  ctx.restore();

  // Right side: Date
  ctx.save();
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 24px "Poppins", "Inter", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('Date Issued:', width - m3 - 90, footerY + 50);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.font = '400 32px "Playfair Display", "Georgia", serif';
  ctx.fillText(date, width - m3 - 90, footerY + 115);
  ctx.restore();

  // Micro bottom watermark
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.font = '400 16px "Poppins", "Inter", sans-serif';
  ctx.letterSpacing = '3px';
  ctx.textAlign = 'center';
  ctx.fillText('A TOKEN OF ETERNAL BOND AND SIBLINGHOOD', cx, height - m1 - 20);
  ctx.restore();

  return canvas;
}
