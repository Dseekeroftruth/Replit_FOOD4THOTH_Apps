import { useCallback, useEffect, useRef, useState } from 'react';
import type { SkinId } from '@/constants/theme';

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

export type Direction = 'up' | 'down' | 'left' | 'right' | 'upleft' | 'upright' | 'downleft' | 'downright';

const MOVEMENT_PATTERNS = [
  // straight
  (e: GameEntity) => { e.x += e.speedX; e.y += e.speedY; },
  // zigzag
  (e: GameEntity) => { e.x += e.speedX; e.y += Math.sin(e.x / 20) * 5; },
  // spiral
  (e: GameEntity) => {
    e.angle = (e.angle ?? 0) + 0.05;
    e.x += Math.cos(e.angle) * Math.abs(e.speedX);
    e.y += Math.sin(e.angle) * Math.abs(e.speedY);
  },
  // circular
  (e: GameEntity) => {
    e.angle = (e.angle ?? 0) + 0.06;
    e.x += Math.cos(e.angle) * 4;
    e.y += Math.sin(e.angle) * 4;
  },
  // random
  (e: GameEntity) => {
    e.x += (Math.random() - 0.5) * Math.abs(e.speedX) * 2;
    e.y += (Math.random() - 0.5) * Math.abs(e.speedY) * 2;
  },
];

function rnd(max: number, buf = 0) {
  return Math.floor(Math.random() * (max - buf * 2)) + buf;
}

function makeGem(w: number, h: number): GameEntity {
  return { x: rnd(w, 20), y: rnd(h, 20), size: 20, speedX: 0, speedY: 0 };
}

function makeEnemy(w: number, h: number, speed: number, pattern: number): GameEntity {
  const sx = (Math.random() > 0.5 ? 1 : -1) * (speed + Math.random() * 2);
  const sy = (Math.random() > 0.5 ? 1 : -1) * (speed + Math.random() * 2);
  return {
    x: rnd(w, 30),
    y: rnd(h, 30),
    size: 32,
    speedX: sx,
    speedY: sy,
    angle: Math.random() * Math.PI * 2,
    pattern,
  };
}

function makePowerUp(w: number, h: number): PowerUp {
  const types: PowerUp['type'][] = ['speed', 'invincible', 'multiplier'];
  return {
    x: rnd(w, 30),
    y: rnd(h, 30),
    size: 28,
    speedX: 0,
    speedY: 0,
    type: types[Math.floor(Math.random() * types.length)],
  };
}

function initialState(w: number, h: number): GameState {
  return {
    player: { x: w / 2, y: h / 2, size: 36, moveX: 0, moveY: 0, speed: 6, invincible: false, invincibleTime: 0 },
    gems: Array.from({ length: 10 }, () => makeGem(w, h)),
    enemies: Array.from({ length: 3 }, () => makeEnemy(w, h, 2, 0)),
    powerUps: [],
    score: 0,
    multiplier: 1,
    multiplierTime: 0,
    level: 1,
    lives: 3,
    gameOver: false,
    started: false,
    canvasWidth: w,
    canvasHeight: h,
  };
}

export type DifficultyLevel = 'easy' | 'normal' | 'hard';
const DIFFICULTY_SPEED: Record<DifficultyLevel, number> = { easy: 0.65, normal: 1.0, hard: 1.5 };

export function useGameEngine(canvasWidth: number, canvasHeight: number, difficulty: DifficultyLevel = 'normal') {
  const stateRef = useRef<GameState>(initialState(canvasWidth, canvasHeight));
  const [renderTick, setRenderTick] = useState(0);
  const lastTimeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const directionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const difficultyRef = useRef<DifficultyLevel>(difficulty);
  const onGemRef = useRef<(() => void) | null>(null);
  const onGameOverRef = useRef<(() => void) | null>(null);
  const onLevelUpRef = useRef<((level: number) => void) | null>(null);

  useEffect(() => { difficultyRef.current = difficulty; }, [difficulty]);

  const getState = useCallback(() => stateRef.current, []);

  const startGame = useCallback((w: number, h: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const diffMult = DIFFICULTY_SPEED[difficultyRef.current];
    const state = initialState(w, h);
    state.enemies = Array.from({ length: 3 }, () => makeEnemy(w, h, 2 * diffMult, 0));
    stateRef.current = state;
    stateRef.current.started = true;
    directionRef.current = { x: 0, y: 0 };
    lastTimeRef.current = 0;
    setRenderTick(t => t + 1);
  }, []);

  const setDirection = useCallback((dx: number, dy: number) => {
    directionRef.current = { x: dx, y: dy };
  }, []);

  const setCallbacks = useCallback((onGem: () => void, onGameOver: () => void, onLevelUp: (level: number) => void) => {
    onGemRef.current = onGem;
    onGameOverRef.current = onGameOver;
    onLevelUpRef.current = onLevelUp;
  }, []);

  const update = useCallback((timestamp: number) => {
    const s = stateRef.current;
    if (!s.started || s.gameOver) return;

    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05);
    lastTimeRef.current = timestamp;

    const { player } = s;
    const { x: dx, y: dy } = directionRef.current;

    const spd = player.speed * (s.multiplierTime > 0 && s.multiplier > 1 ? 1 : 1) * (player.invincible ? 1.3 : 1);

    if (dx !== 0 || dy !== 0) {
      player.moveX = dx;
      player.moveY = dy;
    }
    player.x += player.moveX * spd;
    player.y += player.moveY * spd;
    player.x = Math.max(0, Math.min(player.x, s.canvasWidth - player.size));
    player.y = Math.max(0, Math.min(player.y, s.canvasHeight - player.size));

    if (player.invincible) {
      player.invincibleTime -= dt;
      if (player.invincibleTime <= 0) player.invincible = false;
    }
    if (s.multiplierTime > 0) {
      s.multiplierTime -= dt;
      if (s.multiplierTime <= 0) { s.multiplier = 1; s.multiplierTime = 0; }
    }

    const pattern = (s.level - 1) % MOVEMENT_PATTERNS.length;
    const moveFn = MOVEMENT_PATTERNS[pattern];

    for (const e of s.enemies) {
      moveFn(e);
      if (e.x < 0 || e.x > s.canvasWidth - e.size) e.speedX *= -1;
      if (e.y < 0 || e.y > s.canvasHeight - e.size) e.speedY *= -1;
      e.x = Math.max(0, Math.min(e.x, s.canvasWidth - e.size));
      e.y = Math.max(0, Math.min(e.y, s.canvasHeight - e.size));
    }

    const px = player.x + player.size / 2;
    const py = player.y + player.size / 2;

    s.gems = s.gems.filter(g => {
      const gx = g.x + g.size / 2;
      const gy = g.y + g.size / 2;
      const dist = Math.hypot(px - gx, py - gy);
      if (dist < (player.size + g.size) / 2.2) {
        s.score += 10 * s.multiplier;
        onGemRef.current?.();
        s.gems.push(makeGem(s.canvasWidth, s.canvasHeight));
        const prevLevel = s.level;
        s.level = Math.floor(s.score / 10) + 1;
        if (s.level !== prevLevel) {
          const diffMult = DIFFICULTY_SPEED[difficultyRef.current];
          const extraEnemy = Math.floor(s.level / 2) + 3;
          while (s.enemies.length < extraEnemy) {
            s.enemies.push(makeEnemy(s.canvasWidth, s.canvasHeight, (2 + s.level * 0.3) * diffMult, pattern));
          }
          onLevelUpRef.current?.(s.level);
        }
        if (Math.random() < 0.15) s.powerUps.push(makePowerUp(s.canvasWidth, s.canvasHeight));
        return false;
      }
      return true;
    });

    s.powerUps = s.powerUps.filter(pu => {
      const px2 = pu.x + pu.size / 2;
      const py2 = pu.y + pu.size / 2;
      const dist = Math.hypot(px - px2, py - py2);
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
        const ex = e.x + e.size / 2;
        const ey = e.y + e.size / 2;
        const dist = Math.hypot(px - ex, py - ey);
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

    setRenderTick(t => t + 1);
  }, []);

  useEffect(() => {
    const loop = (ts: number) => {
      update(ts);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [update]);

  return { getState, startGame, setDirection, setCallbacks, renderTick };
}
