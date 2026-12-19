import * as THREE from 'three';

export interface WashiTextureBundle {
  albedo: THREE.CanvasTexture;
  bump: THREE.CanvasTexture;
}

/**
 * Generates seamless-feel organic Japanese kozo mulberry washi paper textures
 * in Rice Paper (#F5F0E7) and Soft Beige (#D9CBB8) tones.
 */
export function createWashiTextures(size = 512): WashiTextureBundle {
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Base Rice Paper fill
  ctx.fillStyle = '#F5F0E7';
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle organic paper pulp mottling
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 18 + Math.random() * 68;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    const isWarm = Math.random() > 0.45;
    grad.addColorStop(0, isWarm ? 'rgba(217, 203, 184, 0.085)' : 'rgba(255, 252, 246, 0.14)');
    grad.addColorStop(1, 'rgba(245, 240, 231, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    const bGrad = bCtx.createRadialGradient(x, y, 0, x, y, r * 0.7);
    bGrad.addColorStop(0, isWarm ? 'rgba(110, 110, 110, 0.14)' : 'rgba(165, 165, 165, 0.14)');
    bGrad.addColorStop(1, 'rgba(128, 128, 128, 0)');
    bCtx.fillStyle = bGrad;
    bCtx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Fine criss-crossing kozo mulberry fibers
  for (let i = 0; i < 1600; i++) {
    const x1 = Math.random() * size;
    const y1 = Math.random() * size;
    const len = 8 + Math.random() * 34;
    const angle = Math.random() * Math.PI * 2;
    const cx = x1 + Math.cos(angle + 0.3) * (len * 0.5);
    const cy = y1 + Math.sin(angle + 0.3) * (len * 0.5);
    const x2 = x1 + Math.cos(angle) * len;
    const y2 = y1 + Math.sin(angle) * len;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle =
      Math.random() > 0.35 ? 'rgba(217, 203, 184, 0.28)' : 'rgba(255, 253, 249, 0.45)';
    ctx.lineWidth = 0.55 + Math.random() * 0.9;
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(x1, y1);
    bCtx.quadraticCurveTo(cx, cy, x2, y2);
    bCtx.strokeStyle =
      Math.random() > 0.5 ? 'rgba(195, 195, 195, 0.32)' : 'rgba(92, 92, 92, 0.25)';
    bCtx.lineWidth = 0.7 + Math.random() * 0.8;
    bCtx.stroke();
  }

  // Tiny botanical flecks authentic to handmade Japanese paper
  for (let i = 0; i < 85; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle = 'rgba(155, 134, 110, 0.16)';
    ctx.fillRect(x, y, 1 + Math.random() * 1.4, 1 + Math.random() * 1.2);
  }

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;
  albedo.repeat.set(2, 2);

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(2, 2);

  return { albedo, bump };
}

/**
 * Self-painting Japanese sumi-e ink-wash landscape texture on translucent washi.
 * Drives ink diffusion, misty mountain ridges, cherry branch strokes, and blooms.
 */
export class SumieLandscapePainter {
  public readonly canvas: HTMLCanvasElement;
  public readonly texture: THREE.CanvasTexture;
  private readonly ctx: CanvasRenderingContext2D;
  private lastProgress = -1;

  private readonly blossoms: Array<{ x: number; y: number; r: number; t: number; rot: number }>;

  constructor(width = 1024, height = 640) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;

    // Pre-seeded deterministic sakura clusters along the right-side bough
    this.blossoms = [
      { x: 0.78, y: 0.25, r: 16, t: 0.66, rot: 0.2 },
      { x: 0.83, y: 0.2, r: 21, t: 0.69, rot: 1.1 },
      { x: 0.71, y: 0.31, r: 15, t: 0.71, rot: 0.5 },
      { x: 0.64, y: 0.36, r: 19, t: 0.74, rot: 2.0 },
      { x: 0.76, y: 0.39, r: 14, t: 0.76, rot: 0.8 },
      { x: 0.57, y: 0.42, r: 17, t: 0.78, rot: 1.4 },
      { x: 0.88, y: 0.29, r: 18, t: 0.8, rot: 2.4 },
      { x: 0.67, y: 0.23, r: 13, t: 0.83, rot: 0.1 },
      { x: 0.52, y: 0.35, r: 12, t: 0.86, rot: 1.7 },
      { x: 0.92, y: 0.18, r: 16, t: 0.88, rot: 0.9 },
      { x: 0.61, y: 0.29, r: 14, t: 0.9, rot: 2.8 },
      { x: 0.48, y: 0.44, r: 11, t: 0.92, rot: 0.4 },
    ];
    this.render(0);
  }

  public render(rawProgress: number): void {
    const p = Math.max(0, Math.min(1, rawProgress));
    if (Math.abs(p - this.lastProgress) < 0.004 && p !== 0 && p !== 1) return;
    this.lastProgress = p;

    const { width: w, height: h } = this.canvas;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, w, h);

    // 1. Soft dawn sun / rice-paper mist wash (0.0 -> 0.4)
    const mistAlpha = Math.min(1, p / 0.35);
    if (mistAlpha > 0.01) {
      const sunGrad = ctx.createRadialGradient(w * 0.28, h * 0.32, 10, w * 0.28, h * 0.32, w * 0.38);
      sunGrad.addColorStop(0, `rgba(232, 181, 193, ${0.22 * mistAlpha})`);
      sunGrad.addColorStop(0.55, `rgba(217, 203, 184, ${0.14 * mistAlpha})`);
      sunGrad.addColorStop(1, 'rgba(245, 240, 231, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Distant Sumi-e mountain ridge (0.08 -> 0.55)
    const farMtnP = Math.max(0, Math.min(1, (p - 0.06) / 0.42));
    if (farMtnP > 0.01) {
      this.drawInkRidge(
        ctx,
        w,
        h,
        [
          [0.0, 0.72],
          [0.14, 0.58],
          [0.27, 0.63],
          [0.41, 0.51],
          [0.56, 0.61],
          [0.73, 0.54],
          [0.88, 0.64],
          [1.0, 0.6],
        ],
        farMtnP,
        'rgba(41, 41, 41, 0.14)',
        'rgba(217, 203, 184, 0.02)',
        0.78
      );
    }

    // 3. Midground Kyoto hills with ink diffusion blur (0.22 -> 0.68)
    const midMtnP = Math.max(0, Math.min(1, (p - 0.22) / 0.44));
    if (midMtnP > 0.01) {
      this.drawInkRidge(
        ctx,
        w,
        h,
        [
          [0.0, 0.8],
          [0.18, 0.71],
          [0.34, 0.75],
          [0.52, 0.66],
          [0.68, 0.76],
          [0.86, 0.7],
          [1.0, 0.77],
        ],
        midMtnP,
        'rgba(41, 41, 41, 0.26)',
        'rgba(41, 41, 41, 0.02)',
        0.88
      );
    }

    // 4. Tranquil Kamo River brushstroke ribbons (0.36 -> 0.75)
    const riverP = Math.max(0, Math.min(1, (p - 0.36) / 0.36));
    if (riverP > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.04, h * 0.84);
      ctx.bezierCurveTo(
        w * (0.04 + 0.28 * riverP),
        h * 0.81,
        w * (0.04 + 0.56 * riverP),
        h * 0.88,
        w * (0.04 + 0.86 * riverP),
        h * 0.83
      );
      ctx.strokeStyle = `rgba(41, 41, 41, ${0.15 * riverP})`;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(w * 0.14, h * 0.89);
      ctx.bezierCurveTo(
        w * (0.14 + 0.25 * riverP),
        h * 0.91,
        w * (0.14 + 0.45 * riverP),
        h * 0.87,
        w * (0.14 + 0.68 * riverP),
        h * 0.9
      );
      ctx.strokeStyle = `rgba(217, 203, 184, ${0.42 * riverP})`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // 5. Overhanging Sakura Branch Sumi-e Brushstroke (0.45 -> 0.86)
    const branchP = Math.max(0, Math.min(1, (p - 0.45) / 0.38));
    if (branchP > 0.01) {
      this.drawTaperingBranch(
        ctx,
        [
          [w * 1.02, h * 0.12],
          [w * 0.85, h * 0.22],
          [w * 0.71, h * 0.31],
          [w * 0.58, h * 0.37],
          [w * 0.47, h * 0.44],
        ],
        branchP,
        14
      );
      if (branchP > 0.35) {
        const subP = Math.min(1, (branchP - 0.35) / 0.65);
        this.drawTaperingBranch(
          ctx,
          [
            [w * 0.78, h * 0.26],
            [w * 0.72, h * 0.2],
            [w * 0.65, h * 0.22],
          ],
          subP,
          6
        );
        this.drawTaperingBranch(
          ctx,
          [
            [w * 0.67, h * 0.33],
            [w * 0.63, h * 0.41],
            [w * 0.54, h * 0.43],
          ],
          subP,
          5
        );
      }
    }

    // 6. Cherry Blossoms blooming along branch (0.64 -> 0.98)
    for (const b of this.blossoms) {
      const localP = Math.max(0, Math.min(1, (p - b.t) / 0.14));
      if (localP > 0.01) {
        this.drawWatercolorBlossom(ctx, b.x * w, b.y * h, b.r * localP, b.rot, localP);
      }
    }

    // 7. Subtle Vermilion Hanko Mark on landscape corner (0.85 -> 1.0)
    const sealP = Math.max(0, Math.min(1, (p - 0.85) / 0.15));
    if (sealP > 0.02) {
      ctx.save();
      ctx.globalAlpha = sealP * 0.75;
      ctx.fillStyle = '#B84940';
      const sx = w * 0.085;
      const sy = h * 0.68;
      ctx.fillRect(sx, sy, 22, 22);
      ctx.strokeStyle = '#F5F0E7';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(sx + 3.5, sy + 3.5, 15, 15);
      ctx.restore();
    }

    this.texture.needsUpdate = true;
  }

  private drawInkRidge(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    pts: Array<[number, number]>,
    progress: number,
    topColor: string,
    bottomColor: string,
    bottomYRatio: number
  ): void {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w * progress, h);
    ctx.clip();

    ctx.beginPath();
    ctx.moveTo(pts[0][0] * w, pts[0][1] * h);
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const midX = ((prev[0] + curr[0]) * 0.5) * w;
      const midY = ((prev[1] + curr[1]) * 0.5) * h;
      ctx.quadraticCurveTo(prev[0] * w, prev[1] * h, midX, midY);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0] * w, last[1] * h);
    ctx.lineTo(w, h * bottomYRatio);
    ctx.lineTo(0, h * bottomYRatio);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, h * 0.48, 0, h * bottomYRatio);
    grad.addColorStop(0, topColor);
    grad.addColorStop(0.65, topColor);
    grad.addColorStop(1, bottomColor);
    ctx.fillStyle = grad;
    ctx.filter = 'blur(3.5px)';
    ctx.fill();
    ctx.filter = 'none';
    ctx.restore();
  }

  private drawTaperingBranch(
    ctx: CanvasRenderingContext2D,
    pts: Array<[number, number]>,
    progress: number,
    baseWidth: number
  ): void {
    const segCount = 32;
    const activeSteps = Math.floor(segCount * progress);
    if (activeSteps < 2) return;

    ctx.save();
    ctx.strokeStyle = 'rgba(41, 41, 41, 0.82)';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let i = 0; i < activeSteps; i++) {
      const t0 = i / segCount;
      const t1 = (i + 1) / segCount;
      const p0 = this.samplePolyline(pts, t0);
      const p1 = this.samplePolyline(pts, t1);
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineWidth = Math.max(1.2, baseWidth * (1 - t0 * 0.84));
      ctx.stroke();
    }
    ctx.restore();
  }

  private samplePolyline(pts: Array<[number, number]>, t: number): [number, number] {
    const clamped = Math.max(0, Math.min(1, t));
    const scaled = clamped * (pts.length - 1);
    const idx = Math.min(pts.length - 2, Math.floor(scaled));
    const frac = scaled - idx;
    return [
      pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * frac,
      pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac,
    ];
  }

  private drawWatercolorBlossom(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    rotation: number,
    alpha: number
  ): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.globalAlpha = 0.88 * alpha;

    // 5 notched sakura petals
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-radius * 0.48, -radius * 0.38, -radius * 0.42, -radius * 0.96, -radius * 0.1, -radius);
      ctx.lineTo(0, -radius * 0.82);
      ctx.lineTo(radius * 0.1, -radius);
      ctx.bezierCurveTo(radius * 0.42, -radius * 0.96, radius * 0.48, -radius * 0.38, 0, 0);
      ctx.closePath();

      const grad = ctx.createRadialGradient(0, -radius * 0.25, 1, 0, -radius * 0.55, radius);
      grad.addColorStop(0, '#F5F0E7');
      grad.addColorStop(0.55, '#E8B5C1');
      grad.addColorStop(1, 'rgba(212, 148, 164, 0.72)');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }

    // Tiny vermilion stamen dot
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1.5, radius * 0.11), 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(184, 73, 64, 0.75)';
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Creates the printed inner letterpress canvas texture for the 3D unfolding wedding card.
 */
export function createInvitationInnerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d')!;

  // Warm rice-paper stock
  ctx.fillStyle = '#FAF6EE';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper vignette
  const edgeGrad = ctx.createRadialGradient(512, 640, 260, 512, 640, 760);
  edgeGrad.addColorStop(0, 'rgba(255,255,255,0)');
  edgeGrad.addColorStop(1, 'rgba(217, 203, 184, 0.35)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Delicate outer & inner charcoal hairline frame
  ctx.strokeStyle = 'rgba(41, 41, 41, 0.18)';
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, canvas.width - 92, canvas.height - 92);

  ctx.strokeStyle = 'rgba(184, 73, 64, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(64, 64, canvas.width - 128, canvas.height - 128);

  // Corner botanical flourishes
  const corners: Array<[number, number, number, number]> = [
    [64, 64, 1, 1],
    [canvas.width - 64, 64, -1, 1],
    [64, canvas.height - 64, 1, -1],
    [canvas.width - 64, canvas.height - 64, -1, -1],
  ];
  ctx.strokeStyle = 'rgba(41, 41, 41, 0.32)';
  ctx.lineWidth = 1.5;
  for (const [cx, cy, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * 32);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * 32, cy);
    ctx.stroke();
  }

  // Soft sakura emblem watermark in upper-center
  ctx.save();
  ctx.translate(512, 320);
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-34, -26, -30, -68, -6, -74);
    ctx.lineTo(0, -60);
    ctx.lineTo(6, -74);
    ctx.bezierCurveTo(30, -68, 34, -26, 0, 0);
    ctx.fillStyle = '#E8B5C1';
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Subtle printed English & Japanese lines inside the 3D folded card
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(184, 73, 64, 0.78)';
  ctx.font = '500 22px "Shippori Mincho", serif';
  ctx.fillText('桜夢  ·  二〇二七年四月十日', 512, 465);

  ctx.fillStyle = 'rgba(41, 41, 41, 0.72)';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Together with our families', 512, 540);

  ctx.fillStyle = '#292929';
  ctx.font = '400 72px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Haruto  &  Mei', 512, 650);

  ctx.fillStyle = 'rgba(41, 41, 41, 0.62)';
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('A THOUSAND PETALS, ONE LOVE', 512, 725);

  ctx.fillStyle = 'rgba(41, 41, 41, 0.75)';
  ctx.font = '400 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Sōgetsutei Gardens · Higashiyama, Kyoto', 512, 825);

  // Small vermilion hanko seal on bottom-center of card
  ctx.fillStyle = '#B84940';
  ctx.fillRect(486, 955, 52, 52);
  ctx.strokeStyle = '#FAF6EE';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(492, 961, 40, 40);
  ctx.fillStyle = '#FAF6EE';
  ctx.font = '600 22px "Shippori Mincho", serif';
  ctx.fillText('寿', 512, 995);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates the outer decorative washi cover texture for the closed 3D gate-fold wings.
 */
export function createInvitationWingTexture(side: 'left' | 'right'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ECE2D2';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle vertical washi weave lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 1;
  for (let x = 16; x < canvas.width; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Border near meeting seam
  ctx.strokeStyle = 'rgba(184, 73, 64, 0.35)';
  ctx.lineWidth = 3;
  const seamX = side === 'left' ? canvas.width - 18 : 18;
  ctx.beginPath();
  ctx.moveTo(seamX, 72);
  ctx.lineTo(seamX, canvas.height - 72);
  ctx.stroke();

  // Half sakura crest along the closing seam so when folded shut it forms one unified crest
  ctx.save();
  ctx.translate(side === 'left' ? canvas.width : 0, 640);
  ctx.strokeStyle = 'rgba(41, 41, 41, 0.32)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(184, 73, 64, 0.48)';
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
