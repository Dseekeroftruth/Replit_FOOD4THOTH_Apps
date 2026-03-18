import React, { useEffect, useRef } from 'react';

interface Props {
  color1?: string;
  color2?: string;
  speed?: number;
}

const hexToRgb = (hex: string): [number, number, number] => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return [r, g, b];
};

export const CheckerboardEffect = ({ color1 = "#000000", color2 = "#FF00FF", speed = 1 }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const [r1, g1, b1] = hexToRgb(color1.length === 7 ? color1 : '#000000');
    const [r2, g2, b2] = hexToRgb(color2.length === 7 ? color2 : '#FF00FF');

    const draw = () => {
      t += 0.012 * speed;
      const { width, height } = canvas;

      ctx.fillStyle = color1;
      ctx.fillRect(0, 0, width, height);

      // Base cell size — breathes slightly
      const baseSize = 55 + Math.sin(t * 0.4) * 12;

      // Warp parameters
      const warpAmpX = 28 + Math.sin(t * 0.3) * 10;
      const warpAmpY = 22 + Math.cos(t * 0.25) * 8;
      const warpFreqX = 0.008 + Math.sin(t * 0.1) * 0.002;
      const warpFreqY = 0.007 + Math.cos(t * 0.12) * 0.002;

      // Rotation
      const rotAngle = Math.sin(t * 0.18) * 0.12;

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(rotAngle);

      const cols = Math.ceil(width / baseSize) + 4;
      const rows = Math.ceil(height / baseSize) + 4;
      const startX = -cols * baseSize / 2;
      const startY = -rows * baseSize / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const gx = startX + col * baseSize;
          const gy = startY + row * baseSize;

          // Perspective warp: cells near center shrink
          const dx = gx / width;
          const dy = gy / height;

          const wx = gx + Math.sin(gy * warpFreqX + t * 0.8) * warpAmpX
                       + Math.sin(gx * 0.006 + t * 0.5) * warpAmpX * 0.5;
          const wy = gy + Math.cos(gx * warpFreqY + t * 0.6) * warpAmpY
                       + Math.cos(gy * 0.007 + t * 0.7) * warpAmpY * 0.5;

          const isLight = (row + col) % 2 === 0;

          // Chromatic color shift based on distance from center
          const dist = Math.sqrt(dx * dx + dy * dy);
          const colorShift = Math.sin(dist * 3 + t) * 0.3;

          if (isLight) {
            // Neon color with glow shift
            const mixR = r2 + (r1 - r2) * colorShift;
            const mixG = g2 + (g1 - g2) * colorShift * 0.5;
            const mixB = b2 + (b1 - b2) * colorShift;
            ctx.fillStyle = `rgba(${Math.round(mixR * 255)},${Math.round(mixG * 255)},${Math.round(mixB * 255)},0.85)`;
          } else {
            ctx.fillStyle = color1;
          }

          ctx.fillRect(wx, wy, baseSize + 0.5, baseSize + 0.5);
        }
      }
      ctx.restore();

      // Vignette overlay
      const vgrad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) * 0.7);
      vgrad.addColorStop(0, 'transparent');
      vgrad.addColorStop(1, 'rgba(0,0,0,0.6)');
      ctx.fillStyle = vgrad;
      ctx.fillRect(0, 0, width, height);

      // Scanline flash occasionally
      if (Math.sin(t * 7.3) > 0.97) {
        ctx.fillStyle = `rgba(255,255,255,0.03)`;
        for (let y = 0; y < height; y += 4) {
          ctx.fillRect(0, y, width, 1);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [color1, color2, speed]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full -z-10" style={{ opacity: 0.7 }} />;
};
