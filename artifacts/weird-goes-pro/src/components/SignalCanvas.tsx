import { useEffect, useRef, useState } from "react";
import { Gamepad2 } from "lucide-react";

export default function SignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let width = 0;
    let height = 0;

    const player = { x: 120, y: 120, r: 18, speed: 4.5 };
    const orb = { x: 300, y: 220, r: 12 };
    const keys: Record<string, boolean> = {};

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * devicePixelRatio);
      canvas.height = Math.floor(height * devicePixelRatio);
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };

    const randomizeOrb = () => {
      orb.x = 40 + Math.random() * (width - 80);
      orb.y = 40 + Math.random() * (height - 80);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = true;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    let touchStartX = 0;
    let touchStartY = 0;
    let touchTimeout: number | null = null;

    const clearTouch = () => {
      keys.arrowup = false;
      keys.arrowdown = false;
      keys.arrowleft = false;
      keys.arrowright = false;
      keys.w = false;
      keys.a = false;
      keys.s = false;
      keys.d = false;
    };

    const setDir = (dir: "up" | "down" | "left" | "right") => {
      clearTouch();
      if (dir === "up") keys.arrowup = keys.w = true;
      if (dir === "down") keys.arrowdown = keys.s = true;
      if (dir === "left") keys.arrowleft = keys.a = true;
      if (dir === "right") keys.arrowright = keys.d = true;

      if (touchTimeout) window.clearTimeout(touchTimeout);
      touchTimeout = window.setTimeout(clearTouch, 200);
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      e.preventDefault();
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) > Math.abs(dy)) {
        setDir(dx > 0 ? "right" : "left");
      } else {
        setDir(dy > 0 ? "down" : "up");
      }
      e.preventDefault();
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep dark cyberpunk gradient background
      const bg = ctx.createRadialGradient(
        width * 0.5, height * 0.5, 20,
        width * 0.5, height * 0.5, width * 0.8
      );
      bg.addColorStop(0, "rgba(83, 249, 255, 0.03)");
      bg.addColorStop(1, "rgba(0, 0, 0, 0.5)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 40) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, height); ctx.stroke();
      }
      for (let i = 0; i < height; i += 40) {
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(width, i); ctx.stroke();
      }

      // Movement
      if (keys.arrowup || keys.w) player.y -= player.speed;
      if (keys.arrowdown || keys.s) player.y += player.speed;
      if (keys.arrowleft || keys.a) player.x -= player.speed;
      if (keys.arrowright || keys.d) player.x += player.speed;

      player.x = Math.max(player.r, Math.min(width - player.r, player.x));
      player.y = Math.max(player.r, Math.min(height - player.r, player.y));

      // Player glow
      const playerGlow = ctx.createRadialGradient(player.x, player.y, 0, player.x, player.y, player.r * 2.5);
      playerGlow.addColorStop(0, "rgba(255, 255, 255, 0.4)");
      playerGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = playerGlow;
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Player core
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
      ctx.fill();

      // Orb glow
      const orbGlow = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r * 3.5);
      orbGlow.addColorStop(0, "rgba(83, 249, 255, 0.9)");
      orbGlow.addColorStop(1, "rgba(83, 249, 255, 0)");
      ctx.fillStyle = orbGlow;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r * 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Orb core
      ctx.fillStyle = "#53f9ff";
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      ctx.fill();

      // Collision
      const dx = player.x - orb.x;
      const dy = player.y - orb.y;
      if (Math.hypot(dx, dy) < player.r + orb.r) {
        setScore((s) => s + 1);
        randomizeOrb();
      }

      animationFrame = requestAnimationFrame(loop);
    };

    resize();
    randomizeOrb();
    loop();

    window.addEventListener("resize", resize);
    window.addEventListener("keydown", onKeyDown, { passive: false });
    window.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-mono text-[var(--muted)] flex items-center gap-2">
          <Gamepad2 className="w-4 h-4 text-[var(--cyan)]" />
          WASD / ARROWS / SWIPE
        </div>
        <div className="px-4 py-1.5 rounded-full bg-[rgba(83,249,255,0.1)] border border-[rgba(83,249,255,0.2)] text-[var(--cyan)] font-bold font-mono tracking-wider shadow-[0_0_15px_rgba(83,249,255,0.15)]">
          SIG: {score.toString().padStart(3, '0')}
        </div>
      </div>
      <canvas 
        ref={canvasRef} 
        className="w-full aspect-[16/10] block rounded-[18px] bg-black border border-[var(--line)] cursor-crosshair focus:outline-none focus:border-[var(--cyan)] transition-colors"
        tabIndex={0}
      />
    </div>
  );
}
