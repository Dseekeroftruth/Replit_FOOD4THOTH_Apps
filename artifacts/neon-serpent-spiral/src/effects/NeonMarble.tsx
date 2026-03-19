import React, { useEffect, useRef } from 'react';

interface Props {
  color1?: string;
  color2?: string;
  speed?: number;
}

export const NeonMarble = ({ color1 = "#FF00FF", color2 = "#00FFFF", speed = 1 }: Props) => {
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

    const draw = () => {
      t += 0.008 * speed;
      const { width, height } = canvas;

      // Dark base
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // === MARBLE VEINS ===
      // Multiple layered sinusoidal veins with turbulence
      const numVeins = 12;
      for (let v = 0; v < numVeins; v++) {
        const phase = (v / numVeins) * Math.PI * 2;
        const vSpeed = 0.6 + v * 0.07;
        const alpha = 0.08 + Math.sin(t * 0.4 + phase) * 0.04;

        // Alternate between two colors
        const isFirst = v % 3 !== 2;
        ctx.strokeStyle = isFirst ? color1 : color2;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1 + Math.sin(t + phase) * 0.5;

        ctx.beginPath();
        for (let x = 0; x <= width; x += 3) {
          // Multi-frequency sine with turbulence
          const y = height / 2
            + Math.sin(x * 0.005 * vSpeed + t + phase) * height * 0.22
            + Math.sin(x * 0.012 * vSpeed - t * 0.7 + phase * 1.3) * height * 0.12
            + Math.sin(x * 0.003 * vSpeed + t * 1.2 + phase * 2.1) * height * 0.08
            + Math.cos(x * 0.008 + t * 0.9 + phase) * height * 0.06;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      // === PLASMA FIELD ===
      // Layered radial gradients that orbit the center
      const plasmaLayers = [
        { r: 0.35, phase: 0, colorA: color1, colorB: '#000000' },
        { r: 0.28, phase: Math.PI * 0.66, colorA: color2, colorB: '#000000' },
        { r: 0.22, phase: Math.PI * 1.33, colorA: '#000000', colorB: color1 },
      ];

      plasmaLayers.forEach(({ r, phase: ph, colorA, colorB }) => {
        const orbX = width / 2 + Math.cos(t * 0.3 + ph) * width * 0.25;
        const orbY = height / 2 + Math.sin(t * 0.2 + ph) * height * 0.2;
        const rad = Math.min(width, height) * (r + Math.sin(t * 0.5 + ph) * 0.05);

        const grad = ctx.createRadialGradient(orbX, orbY, 0, orbX, orbY, rad);
        grad.addColorStop(0, colorA + '44');
        grad.addColorStop(0.4, colorA + '22');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // === NEON SPIRAL ARMS ===
      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.rotate(t * 0.05);

      for (let arm = 0; arm < 3; arm++) {
        const armAngle = (arm / 3) * Math.PI * 2;
        ctx.strokeStyle = arm === 0 ? color1 : arm === 1 ? color2 : '#FFFFFF';
        ctx.globalAlpha = 0.12;
        ctx.lineWidth = 1.5;
        ctx.beginPath();

        for (let r = 0; r < Math.min(width, height) * 0.5; r += 2) {
          const angle = armAngle + r * 0.025 + Math.sin(r * 0.01 + t) * 0.4;
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r;
          r === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.restore();

      // === PARTICLE DUST ===
      ctx.save();
      for (let i = 0; i < 80; i++) {
        const seed = i * 137.508; // golden angle
        const px = (Math.sin(seed + t * 0.15) * 0.5 + 0.5) * width;
        const py = (Math.cos(seed * 1.618 + t * 0.12) * 0.5 + 0.5) * height;
        const alpha2 = 0.15 + Math.sin(seed * 0.1 + t * 1.5) * 0.1;
        const pSize = 1.5 + Math.sin(seed + t) * 0.5;

        ctx.globalAlpha = alpha2;
        ctx.fillStyle = i % 2 === 0 ? color1 : color2;
        ctx.shadowColor = i % 2 === 0 ? color1 : color2;
        ctx.shadowBlur = 6;
        ctx.fillRect(px - pSize / 2, py - pSize / 2, pSize, pSize);
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      ctx.restore();

      // === VIGNETTE ===
      const vgrad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height) * 0.75);
      vgrad.addColorStop(0, 'transparent');
      vgrad.addColorStop(1, 'rgba(0,0,0,0.7)');
      ctx.fillStyle = vgrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle chromatic aberration glitch
      if (Math.random() < 0.008) {
        ctx.globalAlpha = 0.06;
        ctx.fillStyle = color2;
        ctx.fillRect(2, 0, width, height);
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [color1, color2, speed]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full -z-10" style={{ opacity: 0.85 }} />;
};
