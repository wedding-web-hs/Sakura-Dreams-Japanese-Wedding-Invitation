import React, { useEffect, useRef } from 'react';

export type ArtworkKey =
  | 'couple-portrait'
  | 'rain-blossoms'
  | 'rings-washi'
  | 'tea-engawa'
  | 'lantern-river'
  | 'couple-cranes';

interface SakuraArtCanvasProps {
  artKey: ArtworkKey;
  width?: number;
  height?: number;
  className?: string;
}

function drawBlossomCluster(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  count: number,
  spread: number,
  seedOffset = 0
): void {
  for (let i = 0; i < count; i++) {
    const a = ((i + seedOffset) * 2.39996) % (Math.PI * 2);
    const r = ((i % 7) / 7) * spread;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r * 0.72;
    const size = 6 + ((i * 5) % 8);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    for (let p = 0; p < 5; p++) {
      ctx.save();
      ctx.rotate((p * Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-size * 0.48, -size * 0.36, -size * 0.42, -size * 0.94, -size * 0.1, -size);
      ctx.lineTo(0, -size * 0.8);
      ctx.lineTo(size * 0.1, -size);
      ctx.bezierCurveTo(size * 0.42, -size * 0.94, size * 0.48, -size * 0.36, 0, 0);
      ctx.fillStyle = p % 2 === 0 ? 'rgba(232, 181, 193, 0.88)' : 'rgba(245, 240, 231, 0.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.14)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 1.6, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(184, 73, 64, 0.78)';
    ctx.fill();
    ctx.restore();
  }
}

function drawWashiBase(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#F7F3EA');
  bg.addColorStop(0.5, '#F5F0E7');
  bg.addColorStop(1, '#EDE4D5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Delicate pulp fibers
  for (let i = 0; i < 240; i++) {
    const x = ((i * 79) % 1000) * (w / 1000);
    const y = ((i * 173) % 1000) * (h / 1000);
    const len = 10 + (i % 18);
    const ang = (i * 0.618) % (Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(217, 203, 184, 0.28)' : 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }
}

export const SakuraArtCanvas: React.FC<SakuraArtCanvasProps> = ({
  artKey,
  width = 640,
  height = 480,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);

    drawWashiBase(ctx, width, height);

    if (artKey === 'couple-portrait') {
      // Soft rising sakura dawn orb
      const orb = ctx.createRadialGradient(width * 0.5, height * 0.3, 10, width * 0.5, height * 0.3, width * 0.44);
      orb.addColorStop(0, 'rgba(232, 181, 193, 0.44)');
      orb.addColorStop(0.65, 'rgba(217, 203, 184, 0.18)');
      orb.addColorStop(1, 'rgba(245, 240, 231, 0)');
      ctx.fillStyle = orb;
      ctx.fillRect(0, 0, width, height);

      // Misty Kyoto sanctuary horizon
      ctx.beginPath();
      ctx.moveTo(0, height * 0.72);
      ctx.quadraticCurveTo(width * 0.28, height * 0.63, width * 0.58, height * 0.69);
      ctx.quadraticCurveTo(width * 0.82, height * 0.73, width, height * 0.65);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = 'rgba(217, 203, 184, 0.38)';
      ctx.fill();

      // Cedar veranda linework
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.26)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, height * 0.84);
      ctx.lineTo(width * 0.92, height * 0.84);
      ctx.stroke();

      // Stylized Groom silhouette in charcoal haori
      ctx.fillStyle = '#292929';
      ctx.beginPath();
      ctx.arc(width * 0.42, height * 0.48, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(width * 0.36, height * 0.53);
      ctx.quadraticCurveTo(width * 0.42, height * 0.51, width * 0.48, height * 0.54);
      ctx.lineTo(width * 0.5, height * 0.84);
      ctx.lineTo(width * 0.34, height * 0.84);
      ctx.closePath();
      ctx.fill();

      // Stylized Bride silhouette in layered ivory & sakura kimono
      ctx.fillStyle = '#292929';
      ctx.beginPath();
      ctx.arc(width * 0.57, height * 0.51, 15.5, 0, Math.PI * 2);
      ctx.fill();
      // Vermilion hair ornament
      ctx.beginPath();
      ctx.arc(width * 0.605, height * 0.495, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#B84940';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(width * 0.52, height * 0.56);
      ctx.quadraticCurveTo(width * 0.57, height * 0.54, width * 0.63, height * 0.57);
      ctx.lineTo(width * 0.68, height * 0.84);
      ctx.lineTo(width * 0.49, height * 0.84);
      ctx.closePath();
      ctx.fillStyle = '#FAF7F2';
      ctx.fill();
      ctx.strokeStyle = '#292929';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Soft sakura obi sash
      ctx.fillStyle = '#E8B5C1';
      ctx.fillRect(width * 0.525, height * 0.65, width * 0.1, 14);
      ctx.strokeStyle = '#B84940';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(width * 0.525, height * 0.657);
      ctx.lineTo(width * 0.625, height * 0.657);
      ctx.stroke();

      // Sweeping sakura bough overhead
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.78)';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, height * 0.14);
      ctx.bezierCurveTo(width * 0.25, height * 0.2, width * 0.48, height * 0.12, width * 0.78, height * 0.23);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(width * 0.32, height * 0.16);
      ctx.quadraticCurveTo(width * 0.42, height * 0.25, width * 0.56, height * 0.26);
      ctx.stroke();

      drawBlossomCluster(ctx, width * 0.22, height * 0.17, 9, 44, 1);
      drawBlossomCluster(ctx, width * 0.52, height * 0.2, 11, 52, 3);
      drawBlossomCluster(ctx, width * 0.75, height * 0.23, 8, 36, 6);
    } else if (artKey === 'rain-blossoms') {
      // Soft rain canal mist
      const mist = ctx.createLinearGradient(0, 0, 0, height);
      mist.addColorStop(0, 'rgba(217, 203, 184, 0.26)');
      mist.addColorStop(0.6, 'rgba(245, 240, 231, 0.05)');
      mist.addColorStop(1, 'rgba(41, 41, 41, 0.12)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, 0, width, height);

      // Diagonal spring rain threads
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.09)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 65; i++) {
        const rx = ((i * 53) % width);
        const ry = ((i * 97) % (height * 0.75));
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 14, ry + 48);
        ctx.stroke();
      }

      // Couple silhouettes under cream wagasa umbrella
      ctx.fillStyle = 'rgba(41, 41, 41, 0.84)';
      ctx.beginPath();
      ctx.moveTo(width * 0.43, height * 0.56);
      ctx.lineTo(width * 0.49, height * 0.85);
      ctx.lineTo(width * 0.39, height * 0.85);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(41, 41, 41, 0.68)';
      ctx.beginPath();
      ctx.moveTo(width * 0.52, height * 0.58);
      ctx.lineTo(width * 0.58, height * 0.85);
      ctx.lineTo(width * 0.48, height * 0.85);
      ctx.closePath();
      ctx.fill();

      // Glowing rice-paper wagasa canopy
      ctx.beginPath();
      ctx.arc(width * 0.49, height * 0.56, 78, Math.PI * 1.06, Math.PI * -0.06);
      ctx.closePath();
      ctx.fillStyle = '#FAF6EE';
      ctx.fill();
      ctx.strokeStyle = '#B84940';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Wagasa ribs
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.28)';
      ctx.lineWidth = 1;
      for (let k = -3; k <= 3; k++) {
        ctx.beginPath();
        ctx.moveTo(width * 0.49, height * 0.44);
        ctx.lineTo(width * 0.49 + k * 21, height * 0.55);
        ctx.stroke();
      }

      // Canal water reflections
      ctx.strokeStyle = 'rgba(232, 181, 193, 0.55)';
      ctx.lineWidth = 2;
      for (let j = 0; j < 7; j++) {
        ctx.beginPath();
        ctx.moveTo(width * 0.24 + j * 14, height * 0.89 + (j % 3) * 8);
        ctx.lineTo(width * 0.42 + j * 18, height * 0.89 + (j % 3) * 8);
        ctx.stroke();
      }

      // Hanging blossom branch
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.72)';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(width, height * 0.1);
      ctx.quadraticCurveTo(width * 0.68, height * 0.22, width * 0.28, height * 0.17);
      ctx.stroke();
      drawBlossomCluster(ctx, width * 0.36, height * 0.18, 10, 42, 2);
      drawBlossomCluster(ctx, width * 0.72, height * 0.18, 13, 55, 5);
    } else if (artKey === 'rings-washi') {
      // Deckle handmade paper card sheet on warm beige linen
      ctx.fillStyle = '#E6DACA';
      ctx.fillRect(0, 0, width, height);

      // Hand-torn deckle sheet shadow & fill
      ctx.save();
      ctx.shadowColor = 'rgba(41, 41, 41, 0.14)';
      ctx.shadowBlur = 24;
      ctx.shadowOffsetX = 6;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(width * 0.15, height * 0.12, width * 0.7, height * 0.76);
      ctx.restore();

      // Delicate inner gold/beige frame
      ctx.strokeStyle = 'rgba(217, 203, 184, 0.9)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(width * 0.19, height * 0.16, width * 0.62, height * 0.68);

      // Two intertwined brushed wedding rings
      ctx.save();
      ctx.lineWidth = 8.5;
      ctx.strokeStyle = '#C9B393';
      ctx.beginPath();
      ctx.arc(width * 0.45, height * 0.5, 42, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#292929';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(width * 0.45, height * 0.5, 46, 0, Math.PI * 2);
      ctx.stroke();

      ctx.lineWidth = 8.5;
      ctx.strokeStyle = '#DECBB2';
      ctx.beginPath();
      ctx.arc(width * 0.55, height * 0.52, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Small vermilion hanko stamp
      ctx.fillStyle = '#B84940';
      ctx.fillRect(width * 0.67, height * 0.66, 36, 36);
      ctx.strokeStyle = '#FAF7F2';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(width * 0.67 + 4, height * 0.66 + 4, 28, 28);

      // Delicate cherry twig
      ctx.strokeStyle = '#292929';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(width * 0.16, height * 0.25);
      ctx.quadraticCurveTo(width * 0.34, height * 0.28, width * 0.46, height * 0.22);
      ctx.stroke();
      drawBlossomCluster(ctx, width * 0.34, height * 0.25, 7, 30, 8);
    } else if (artKey === 'tea-engawa') {
      // Cedar veranda wooden plank lines
      ctx.fillStyle = '#E8DEC8';
      ctx.fillRect(0, height * 0.56, width, height * 0.44);
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.16)';
      ctx.lineWidth = 1.2;
      for (let y = height * 0.62; y < height; y += 34) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Soft morning light garden mist behind
      const haze = ctx.createRadialGradient(width * 0.5, height * 0.28, 20, width * 0.5, height * 0.28, width * 0.45);
      haze.addColorStop(0, 'rgba(232, 181, 193, 0.32)');
      haze.addColorStop(1, 'rgba(245, 240, 231, 0)');
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, width, height * 0.56);

      // Woven linen runner
      ctx.fillStyle = '#F5F0E7';
      ctx.fillRect(width * 0.22, height * 0.64, width * 0.56, height * 0.24);
      ctx.strokeStyle = 'rgba(41, 41, 41, 0.12)';
      ctx.strokeRect(width * 0.22, height * 0.64, width * 0.56, height * 0.24);

      // Two stoneware ceramic chawan bowls
      const drawBowl = (cx: number, cy: number, rimColor: string) => {
        ctx.beginPath();
        ctx.ellipse(cx, cy + 28, 36, 9, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(41, 41, 41, 0.12)';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(cx - 42, cy - 16);
        ctx.bezierCurveTo(cx - 40, cy + 24, cx - 22, cy + 28, cx, cy + 28);
        ctx.bezierCurveTo(cx + 22, cy + 28, cx + 40, cy + 24, cx + 42, cy - 16);
        ctx.closePath();
        ctx.fillStyle = '#D9CBB8';
        ctx.fill();
        ctx.strokeStyle = '#292929';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(cx, cy - 16, 42, 11, 0, 0, Math.PI * 2);
        ctx.fillStyle = rimColor;
        ctx.fill();
        ctx.strokeStyle = '#292929';
        ctx.stroke();
      };

      drawBowl(width * 0.4, height * 0.72, '#EAE1D2');
      drawBowl(width * 0.61, height * 0.74, '#F1D4DB');

      drawBlossomCluster(ctx, width * 0.51, height * 0.76, 4, 22, 4);
      drawBlossomCluster(ctx, width * 0.77, height * 0.24, 9, 44, 1);
    } else if (artKey === 'lantern-river') {
      // Twilight warm charcoal wash sky
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#363230');
      sky.addColorStop(0.55, '#594E4B');
      sky.addColorStop(0.7, '#D9CBB8');
      sky.addColorStop(1, '#2D2B2A');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Crescent moon
      ctx.fillStyle = '#F5F0E7';
      ctx.beginPath();
      ctx.arc(width * 0.78, height * 0.22, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3F3A38';
      ctx.beginPath();
      ctx.arc(width * 0.798, height * 0.205, 19, 0, Math.PI * 2);
      ctx.fill();

      // Bridge & glowing paper lanterns
      ctx.strokeStyle = '#292929';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, height * 0.7);
      ctx.quadraticCurveTo(width * 0.5, height * 0.6, width * 0.92, height * 0.7);
      ctx.stroke();

      const lanterns = [
        [width * 0.26, height * 0.63],
        [width * 0.5, height * 0.59],
        [width * 0.74, height * 0.63],
      ];
      for (const [lx, ly] of lanterns) {
        const glow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 48);
        glow.addColorStop(0, 'rgba(245, 240, 231, 0.92)');
        glow.addColorStop(0.45, 'rgba(232, 181, 193, 0.36)');
        glow.addColorStop(1, 'rgba(232, 181, 193, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(lx - 50, ly - 50, 100, 100);

        ctx.fillStyle = '#F5F0E7';
        ctx.fillRect(lx - 7, ly - 10, 14, 20);
        ctx.strokeStyle = '#B84940';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(lx - 7, ly - 10, 14, 20);

        // Mirror reflection in river
        const ref = ctx.createRadialGradient(lx, height * 0.84, 2, lx, height * 0.84, 34);
        ref.addColorStop(0, 'rgba(245, 240, 231, 0.42)');
        ref.addColorStop(1, 'rgba(245, 240, 231, 0)');
        ctx.fillStyle = ref;
        ctx.fillRect(lx - 40, height * 0.74, 80, 65);
      }

      drawBlossomCluster(ctx, width * 0.18, height * 0.24, 11, 46, 3);
    } else if (artKey === 'couple-cranes') {
      // Ceremonial gold-beige sun disc behind twin cranes
      const sun = ctx.createRadialGradient(width * 0.5, height * 0.42, 12, width * 0.5, height * 0.42, width * 0.32);
      sun.addColorStop(0, 'rgba(232, 181, 193, 0.48)');
      sun.addColorStop(0.7, 'rgba(217, 203, 184, 0.25)');
      sun.addColorStop(1, 'rgba(245, 240, 231, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, width, height);

      // Stylized Twin Cranes (Tsuru) facing together
      const drawCrane = (x: number, y: number, dir: 1 | -1) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(dir, 1);

        // Graceful curving body & wings
        ctx.beginPath();
        ctx.moveTo(-48, 12);
        ctx.quadraticCurveTo(-15, -32, 34, -8);
        ctx.quadraticCurveTo(10, 22, -48, 12);
        ctx.fillStyle = '#FAF7F2';
        ctx.fill();
        ctx.strokeStyle = '#292929';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Charcoal tail feathers
        ctx.beginPath();
        ctx.moveTo(-48, 12);
        ctx.lineTo(-76, 4);
        ctx.lineTo(-68, 22);
        ctx.closePath();
        ctx.fillStyle = '#292929';
        ctx.fill();

        // Slender neck & head
        ctx.beginPath();
        ctx.moveTo(28, -4);
        ctx.quadraticCurveTo(44, -36, 36, -64);
        ctx.strokeStyle = '#292929';
        ctx.lineWidth = 4.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(36, -66, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FAF7F2';
        ctx.fill();
        ctx.strokeStyle = '#292929';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Vermilion red crown
        ctx.beginPath();
        ctx.arc(35, -71, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#B84940';
        ctx.fill();

        ctx.restore();
      };

      drawCrane(width * 0.36, height * 0.56, 1);
      drawCrane(width * 0.64, height * 0.59, -1);

      drawBlossomCluster(ctx, width * 0.24, height * 0.22, 8, 36, 2);
      drawBlossomCluster(ctx, width * 0.76, height * 0.26, 9, 40, 7);
    }

    ctx.restore();
  }, [artKey, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        objectFit: 'cover',
      }}
      aria-hidden="true"
    />
  );
};
