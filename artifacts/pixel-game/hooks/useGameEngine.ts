import { useCallback, useEffect, useRef, useState } from 'react';

export interface GameEntity {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  angle?: number;
  pattern?: number;
}

export interface PowerUp extends GameEntity {
  type: 'speed' | 'invincible' | 'multiplier';
}

export interface GameState {
  player: {
    x: number;
    y: number;
    size: number;
    moveX: number;
    moveY: number;
    speed: number;
    invincible: boolean;
    invincibleTime: number;
  };
  gems: GameEntity[];
  enemies: GameEntity[];
  powerUps: PowerUp[];
  score: number;
  multiplier: number;
  multiplierTime: number;
  level: number;
  lives: number;
  gameOver: boolean;
  started: boolean;
  canvasWidth: number;
  canvasHeight: number;
}

export type DifficultyLevel = 'easy' | 'normal' | 'hard';
const DIFFICULTY_SPEED: Record<DifficultyLevel, number> = { easy: 0.65, normal: 1.0, hard: 1.5 };

const MOVEMENT_PATTERNS = [
  (e: GameEntity) => { e.x += e.speedX; e.y += e.speedY; },
  (e: GameEntity) => { e.x += e.speedX; e.y += Math.sin(e.x / 20) * 5; },
  (e: GameEntity) => {
    e.angle = (e.angle ?? 0) + 0.05;
    e.x += Math.cos(e.angle) * Math.abs(e.speedX);
    e.y += Math.sin(e.angle) * Math.abs(e.speedY);
  },
  (e: GameEntity) => {
    e.angle = (e.angle ?? 0) + 0.06;
    e.x += Math.cos(e.angle) * 4;
    e.y += Math.sin(e.angle) * 4;
  },
  (e: GameEntity) => {
    e.x += (Math.random() - 0.5) * Math.abs(e.speedX) * 2;
    e.y += (Math.random() - 0.5) * Math.abs(e.speedY) * 2;
  },
];

function rnd(max: number, buf = 0) {
  return Math.floor(Math.random() * (max - buf * 2)) + buf;
}

function makeGem(w: number, h: number): GameEntity {
  return { x: rnd(w, 20), y: rnd(h, 20), size: 40, speedX: 0, speedY: 0 };
}

function makeEnemy(w: number, h: number, speed: number, pattern: number): GameEntity {
  const sx = (Math.random() > 0.5 ? 1 : -1) * (speed + Math.random() * 2);
  const sy = (Math.random() > 0.5 ? 1 : -1) * (speed + Math.random() * 2);
  return {
    x: rnd(w, 30), y: rnd(h, 30),
    size: 48, speedX: sx, speedY: sy,
    angle: Math.random() * Math.PI * 2,
    pattern,
  };
}

function makePowerUp(w: number, h: number): PowerUp {
  const types: PowerUp['type'][] = ['speed', 'invincible', 'multiplier'];
  return {
    x: rnd(w, 30), y: rnd(h, 30), size: 44, speedX: 0, speedY: 0,
    type: types[Math.floor(Math.random() * types.length)],
  };
}

function makeInitialState(w: number, h: number, diffMult: number): GameState {
  return {
    player: { x: w / 2 - 24, y: h / 2 - 24, size: 48, moveX: 0, moveY: 0, speed: 5, invincible: false, invincibleTime: 0 },
    gems: Array.from({ length: 8 }, () => makeGem(w, h)),
    enemies: Array.from({ length: 3 }, () => makeEnemy(w, h, 2 * diffMult, 0)),
    powerUps: [],
    score: 0, multiplier: 1, multiplierTime: 0, level: 1, lives: 3,
    gameOver: false, started: false, canvasWidth: w, canvasHeight: h,
  };
}

function snapshotState(s: GameState): GameState {
  return {
    player: { ...s.player },
    gems: s.gems.map(g => ({ ...g })),
    enemies: s.enemies.map(e => ({ ...e })),
    powerUps: s.powerUps.map(p => ({ ...p })),
    score: s.score, multiplier: s.multiplier, multiplierTime: s.multiplierTime,
    level: s.level, lives: s.lives, gameOver: s.gameOver,
    started: s.started, canvasWidth: s.canvasWidth, canvasHeight: s.canvasHeight,
  };
}

export function useGameEngine(canvasWidth: number, canvasHeight: number, difficulty: DifficultyLevel = 'normal') {
  const diffMult = DIFFICULTY_SPEED[difficulty];
  const [gameState, setGameState] = useState<GameState>(() => makeInitialState(canvasWidth, canvasHeight, diffMult));

  // Mutable working copy — mutated each frame for performance
  const workRef = useRef<GameState>(gameState);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const directionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const diffRef = useRef<DifficultyLevel>(difficulty);
  const onGemRef = useRef<(() => void) | null>(null);
  const onGameOverRef = useRef<(() => void) | null>(null);
  const onLevelUpRef = useRef<((level: number) => void) | null>(null);

  useEffect(() => { diffRef.current = difficulty; }, [difficulty]);

  const startGame = useCallback((w: number, h: number) => {
    const dm = DIFFICULTY_SPEED[diffRef.current];
    const fresh = makeInitialState(w, h, dm);
    fresh.started = true;
    workRef.current = fresh;
    directionRef.current = { x: 0, y: 0 };
    lastTimeRef.current = 0;
    setGameState(snapshotState(fresh));
  }, []);

  const setDirection = useCallback((dx: number, dy: number) => {
    directionRef.current = { x: dx, y: dy };
  }, []);

  const setCallbacks = useCallback(
    (onGem: () => void, onGameOver: () => void, onLevelUp: (level: number) => void) => {
      onGemRef.current = onGem;
      onGameOverRef.current = onGameOver;
      onLevelUpRef.current = onLevelUp;
    },
    []
  );

  useEffect(() => {
    let animId: number;

    const loop = (timestamp: number) => {
      const s = workRef.current;

      if (!s.started || s.gameOver) {
        animId = requestAnimationFrame(loop);
        return;
      }

      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = timestamp;

      const { player } = s;
      const { x: dx, y: dy } = directionRef.current;
      const spd = player.speed * (player.invincible ? 1.3 : 1);

      if (dx !== 0 || dy !== 0) {
        player.moveX = dx;
        player.moveY = dy;
      }
      player.x = Math.max(0, Math.min(player.x + player.moveX * spd, s.canvasWidth - player.size));
      player.y = Math.max(0, Math.min(player.y + player.moveY * spd, s.canvasHeight - player.size));

      if (player.invincible) {
        player.invincibleTime -= dt;
        if (player.invincibleTime <= 0) { player.invincible = false; player.invincibleTime = 0; }
      }
      if (s.multiplierTime > 0) {
        s.multiplierTime -= dt;
        if (s.multiplierTime <= 0) { s.multiplier = 1; s.multiplierTime = 0; }
      }

      const pattern = (s.level - 1) % MOVEMENT_PATTERNS.length;
      const moveFn = MOVEMENT_PATTERNS[pattern];
      for (const e of s.enemies) {
        moveFn(e);
        if (e.x < 0 || e.x > s.canvasWidth - e.size) { e.speedX *= -1; e.x = Math.max(0, Math.min(e.x, s.canvasWidth - e.size)); }
        if (e.y < 0 || e.y > s.canvasHeight - e.size) { e.speedY *= -1; e.y = Math.max(0, Math.min(e.y, s.canvasHeight - e.size)); }
      }

      const px = player.x + player.size / 2;
      const py = player.y + player.size / 2;

      s.gems = s.gems.filter(g => {
        const dist = Math.hypot(px - (g.x + g.size / 2), py - (g.y + g.size / 2));
        if (dist < (player.size + g.size) / 2.2) {
          s.score += 10 * s.multiplier;
          onGemRef.current?.();
          s.gems.push(makeGem(s.canvasWidth, s.canvasHeight));
          const prevLevel = s.level;
          s.level = Math.floor(s.score / 10) + 1;
          if (s.level !== prevLevel) {
            const dm2 = DIFFICULTY_SPEED[diffRef.current];
            const cap = Math.floor(s.level / 2) + 3;
            while (s.enemies.length < cap) {
              s.enemies.push(makeEnemy(s.canvasWidth, s.canvasHeight, (2 + s.level * 0.3) * dm2, pattern));
            }
            onLevelUpRef.current?.(s.level);
          }
          if (Math.random() < 0.12) s.powerUps.push(makePowerUp(s.canvasWidth, s.canvasHeight));
          return false;
        }
        return true;
      });

      s.powerUps = s.powerUps.filter(pu => {
        const dist = Math.hypot(px - (pu.x + pu.size / 2), py - (pu.y + pu.size / 2));
        if (dist < (player.size + pu.size) / 2) {
          if (pu.type === 'speed') player.speed = Math.min(player.speed + 2, 14);
          if (pu.type === 'invincible') { player.invincible = true; player.invincibleTime = 5; }
          if (pu.type === 'multiplier') { s.multiplier = 2; s.multiplierTime = 8; }
          return false;
        }
        return true;
      });

      if (!player.invincible) {
        for (const e of s.enemies) {
          const dist = Math.hypot(px - (e.x + e.size / 2), py - (e.y + e.size / 2));
          if (dist < (player.size + e.size) / 2.5) {
            s.lives -= 1;
            player.invincible = true;
            player.invincibleTime = 2;
            if (s.lives <= 0) {
              s.gameOver = true;
              onGameOverRef.current?.();
            }
            break;
          }
        }
      }

      // Push a new snapshot so React re-renders the UI
      setGameState(snapshotState(s));

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []); // runs once — accesses everything through stable refs

  return { gameState, startGame, setDirection, setCallbacks };
}
