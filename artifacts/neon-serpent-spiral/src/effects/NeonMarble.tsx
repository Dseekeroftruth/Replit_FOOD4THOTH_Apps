import React, { useEffect, useRef } from 'react';

export const NeonMarble = ({ color1 = "#FF00FF", color2 = "#00FFFF" }) => {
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
      time += 0.01;
      
      const grad = ctx.createLinearGradient(
        Math.sin(time)*canvas.width, 
        Math.cos(time)*canvas.height, 
        canvas.width, 
        canvas.height
      );
      grad.addColorStop(0, color1);
      grad.addColorStop(0.5, "#000000");
      grad.addColorStop(1, color2);
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw wavy lines
      ctx.strokeStyle = color2;
      ctx.lineWidth = 4;
      ctx.beginPath();
      for(let i=0; i<5; i++) {
        for(let x=0; x<canvas.width; x+=20) {
          const y = canvas.height/2 + Math.sin(x*0.01 + time + i)*100 * Math.cos(time*0.5 + i);
          if (x===0) ctx.moveTo(x,y);
          else ctx.lineTo(x,y);
        }
      }
      ctx.stroke();

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [color1, color2]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full -z-10 opacity-70" />;
};
