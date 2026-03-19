import React, { useEffect, useRef } from 'react';

interface Props {
  color1?: string;
  color2?: string;
}

export const CheckerboardEffect = ({ color1 = '#000000', color2 = '#FF00FF' }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const SIZE = 60;

    const draw = () => {
      time += 0.02;
      const { width, height } = canvas;
      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      const angle = Math.sin(time * 0.5) * 0.1;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.translate(-cx, -cy);

      const cols = Math.ceil(width / SIZE) + 4;
      const rows = Math.ceil(height / SIZE) + 4;
      const startCol = -2;
      const startRow = -2;

      for (let row = startRow; row < rows; row++) {
        for (let col = startCol; col < cols; col++) {
          const gx = col * SIZE;
          const gy = row * SIZE;

          const wx = gx + Math.sin(gy * 0.01 + time) * 20;
          const wy = gy + Math.cos(gx * 0.01 + time) * 20;

          ctx.fillStyle = (col + row) % 2 === 0 ? color1 : color2;
          ctx.fillRect(wx, wy, SIZE + 1, SIZE + 1);
        }
      }

      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [color1, color2]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.6,
        zIndex: -10,
        pointerEvents: 'none',
      }}
    />
  );
};
