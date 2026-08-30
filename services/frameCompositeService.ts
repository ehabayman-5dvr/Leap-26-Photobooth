/**
 * Frame Compositing Service
 * Composites the Futuristic Cyber HUD Frame directly onto generated portraits
 * so the image uploaded to Cloudinary and scanned via QR code includes the full frame overlay.
 */

export const CYBER_FRAME_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="1200" height="1800">
  <defs>
    <!-- Linear Gradient: Cyan -> Indigo -> Magenta -->
    <linearGradient id="cyber-frame-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00E5FF" />
      <stop offset="25%" stop-color="#00A3FF" />
      <stop offset="75%" stop-color="#8A2BE2" />
      <stop offset="100%" stop-color="#D946EF" />
    </linearGradient>

    <!-- Cyan Glow -->
    <filter id="cyan-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Purple Glow -->
    <filter id="purple-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Dual Glow -->
    <filter id="dual-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.5" result="blur1" />
      <feGaussianBlur stdDeviation="6" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Outer Main Bezel Outline -->
  <path
    d="M 70 20 L 330 20 L 380 70 L 380 530 L 330 580 L 70 580 L 20 530 L 20 70 Z"
    fill="none"
    stroke="url(#cyber-frame-grad)"
    stroke-width="3.5"
    stroke-linejoin="round"
    filter="url(#dual-glow)"
  />

  <!-- Secondary Outer Thin Wireframe -->
  <path
    d="M 85 12 L 315 12 M 388 85 L 388 515 M 315 588 L 85 588 M 12 515 L 12 85"
    fill="none"
    stroke="url(#cyber-frame-grad)"
    stroke-width="1.2"
    opacity="0.6"
    stroke-dasharray="4 6"
  />

  <!-- Corner Notch Accents - Top Left -->
  <path
    d="M 14 90 L 14 65 L 65 14 L 90 14"
    fill="none"
    stroke="#00E5FF"
    stroke-width="2.5"
    filter="url(#cyan-glow)"
  />
  <!-- Corner Notch Accents - Top Right -->
  <path
    d="M 310 14 L 335 14 L 386 65 L 386 90"
    fill="none"
    stroke="#D946EF"
    stroke-width="2.5"
    filter="url(#purple-glow)"
  />
  <!-- Corner Notch Accents - Bottom Right -->
  <path
    d="M 386 510 L 386 535 L 335 586 L 310 586"
    fill="none"
    stroke="#D946EF"
    stroke-width="2.5"
    filter="url(#purple-glow)"
  />
  <!-- Corner Notch Accents - Bottom Left -->
  <path
    d="M 90 586 L 65 586 L 14 535 L 14 510"
    fill="none"
    stroke="#00E5FF"
    stroke-width="2.5"
    filter="url(#cyan-glow)"
  />

  <!-- Top Center Tech Tab with Luminous Node -->
  <g>
    <path
      d="M 150 16 L 165 24 L 235 24 L 250 16 Z"
      fill="#060A1D"
      stroke="url(#cyber-frame-grad)"
      stroke-width="1.5"
    />
    <line x1="170" y1="20" x2="230" y2="20" stroke="#00E5FF" stroke-width="2" filter="url(#cyan-glow)" />
    <circle cx="200" cy="20" r="3.5" fill="#FFFFFF" filter="url(#cyan-glow)" />
  </g>

  <!-- Bottom Center Tech Tab with Luminous Node -->
  <g>
    <path
      d="M 150 584 L 165 576 L 235 576 L 250 584 Z"
      fill="#060A1D"
      stroke="url(#cyber-frame-grad)"
      stroke-width="1.5"
    />
    <line x1="170" y1="580" x2="230" y2="580" stroke="#8A2BE2" stroke-width="2" filter="url(#purple-glow)" />
    <circle cx="200" cy="580" r="3.5" fill="#FFFFFF" filter="url(#purple-glow)" />
  </g>

  <!-- Side Tech Indicators - Left Cyan -->
  <line x1="18" y1="260" x2="18" y2="340" stroke="#00E5FF" stroke-width="4" stroke-linecap="round" filter="url(#cyan-glow)" />
  <circle cx="18" cy="245" r="2" fill="#00E5FF" />
  <circle cx="18" cy="355" r="2" fill="#00E5FF" />

  <!-- Side Tech Indicators - Right Purple -->
  <line x1="382" y1="260" x2="382" y2="340" stroke="#D946EF" stroke-width="4" stroke-linecap="round" filter="url(#purple-glow)" />
  <circle cx="382" cy="245" r="2" fill="#D946EF" />
  <circle cx="382" cy="355" r="2" fill="#D946EF" />

  <!-- Inner Corner Grid Marks inside viewport -->
  <path d="M 28 36 L 28 28 L 36 28" fill="none" stroke="#00E5FF" stroke-width="2" opacity="0.6" />
  <path d="M 372 36 L 372 28 L 364 28" fill="none" stroke="#D946EF" stroke-width="2" opacity="0.6" />
  <path d="M 28 564 L 28 572 L 36 572" fill="none" stroke="#00E5FF" stroke-width="2" opacity="0.6" />
  <path d="M 372 564 L 372 572 L 364 572" fill="none" stroke="#D946EF" stroke-width="2" opacity="0.6" />
</svg>
`;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

/**
 * Composites the given image with the Cyber HUD frame and Logos banner.
 * Produces a high-resolution 1200x1800 2:3 vertical photo with the static Cyber HUD frame overlay and bottom logos bar.
 */
export async function compositeImageWithFrame(rawImageSrc: string): Promise<string> {
  try {
    const [img, logoImg] = await Promise.all([
      loadImage(rawImageSrc),
      loadImage('/Logos-Frame.png').catch((err) => {
        console.warn('[Frame Composite] Could not load Logos-Frame.png:', err);
        return null;
      })
    ]);

    const width = 1200;
    const height = 1800;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      return rawImageSrc;
    }

    // 1. Dark Cyber Background for corner margins
    ctx.fillStyle = '#040612';
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Clipped Image inside the chamfered HUD Frame
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(width * 0.175, height * 0.0333);
    ctx.lineTo(width * 0.825, height * 0.0333);
    ctx.lineTo(width * 0.95, height * 0.1167);
    ctx.lineTo(width * 0.95, height * 0.8833);
    ctx.lineTo(width * 0.825, height * 0.9667);
    ctx.lineTo(width * 0.175, height * 0.9667);
    ctx.lineTo(width * 0.05, height * 0.8833);
    ctx.lineTo(width * 0.05, height * 0.1167);
    ctx.closePath();
    ctx.clip();

    // Calculate aspect fill
    const imgRatio = img.width / img.height;
    const targetRatio = width / height;
    let drawW = width;
    let drawH = height;
    let drawX = 0;
    let drawY = 0;

    if (imgRatio > targetRatio) {
      drawW = height * imgRatio;
      drawX = (width - drawW) / 2;
    } else {
      drawH = width / imgRatio;
      drawY = (height - drawH) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // 2.5 Draw Logos-Frame banner at the bottom inside the chamfer cut
    if (logoImg) {
      const barY = height * 0.855;
      const barH = height - barY;

      // Draw continuous background gradient across full width of cut frame base
      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, '#42b8ff');
      grad.addColorStop(0.4, '#5f8dff');
      grad.addColorStop(0.8, '#7c63ff');
      grad.addColorStop(1, '#8b4dff');

      ctx.fillStyle = grad;
      ctx.fillRect(0, barY, width, barH);

      // Draw Logos safely inset away from side chamfers and bottom bezel
      const logoScale = 0.76;
      const logoW = width * logoScale;
      const logoH = logoW / (logoImg.width / logoImg.height);
      const logoX = (width - logoW) / 2;
      const logoY = 1555;
      ctx.drawImage(logoImg, logoX, logoY, logoW, logoH);
    }

    ctx.restore();

    // 3. Draw Static SVG Frame Overlay
    const svgBlob = new Blob([CYBER_FRAME_SVG], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    try {
      const frameImg = await loadImage(svgUrl);
      ctx.drawImage(frameImg, 0, 0, width, height);
    } finally {
      URL.revokeObjectURL(svgUrl);
    }

    return canvas.toDataURL('image/jpeg', 0.95);
  } catch (err) {
    console.error('[Frame Composite] Error during composition:', err);
    return rawImageSrc;
  }
}
