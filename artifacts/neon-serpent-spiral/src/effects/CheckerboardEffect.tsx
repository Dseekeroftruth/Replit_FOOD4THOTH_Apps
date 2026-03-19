import React, { useEffect, useRef } from 'react';

export const CheckerboardEffect = ({ color1 = "#000000", color2 = "#FF00FF" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      time += 0.02;
      const size = 60;
      
      ctx.fillStyle = color1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = color2;
      ctx.save();
      ctx.translate(canvas.width/2, canvas.height/2);
      ctx.rotate(Math.sin(time * 0.5) * 0.1);
      
      for (let x = -canvas.width; x < canvas.width; x += size) {
        for (let y = -canvas.height; y < canvas.height; y += size) {
          if ((Math.floor(x / size) + Math.floor(y / size)) % 2 === 0) {
            const waveX = x + Math.sin(y * 0.01 + time) * 20;
            const waveY = y + Math.cos(x * 0.01 + time) * 20;
            ctx.fillRect(waveX, waveY, size + 1, size + 1); // +1 prevents gaps
          }
        }
      }
      ctx.restore();
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [color1, color2]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full -z-10 opacity-60" />;
};
