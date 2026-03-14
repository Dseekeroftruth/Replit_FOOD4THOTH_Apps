import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn } from "react-native-reanimated";
import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";
import { useAudioPlayer } from "expo-audio";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useGame } from "@/contexts/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import GameOverModal from "@/components/GameOverModal";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const CELL_SIZE = 20;
const RAW_AREA = Math.min(SCREEN_WIDTH - 40, 360);
const GRID_SIZE = Math.floor(RAW_AREA / CELL_SIZE);
const GAME_AREA_SIZE = GRID_SIZE * CELL_SIZE;

const ENTITY_SIZE = CELL_SIZE - 4;
const COLLECTIBLE_SIZE = CELL_SIZE - 6;

interface Position { x: number; y: number; }
interface Enemy { id: number; position: Position; direction: Position; }
interface PowerUp { id: number; position: Position; type: "speed" | "invincibility" | "multiplier"; }
interface Collectible { id: number; position: Position; }

const randomPos = (): Position => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

const CARDINAL_DIRS: Position[] = [
  { x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 },
];
const randomDir = (): Position => CARDINAL_DIRS[Math.floor(Math.random() * CARDINAL_DIRS.length)];

function angle8(dx: number, dy: number): Position {
  const deg = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
  const sector = Math.round(deg / 45) % 8;
  const map: Position[] = [
    { x: 1, y: 0 },   // 0 right
    { x: 1, y: 1 },   // 1 SE
    { x: 0, y: 1 },   // 2 down
    { x: -1, y: 1 },  // 3 SW
    { x: -1, y: 0 },  // 4 left
    { x: -1, y: -1 }, // 5 NW
    { x: 0, y: -1 },  // 6 up
    { x: 1, y: -1 },  // 7 NE
  ];
  return map[sector];
}

const ENEMY_SPEED: Record<string, number> = { easy: 400, normal: 250, hard: 150 };
const PLAYER_BASE_SPEED: Record<string, number> = { easy: 280, normal: 200, hard: 140 };
const PLAYER_SPEED_BOOST = 0.5;

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { settings, addHighScore } = useGame();

  const bgMusic = useAudioPlayer(require("../../assets/sounds/music-bg.mp3"));
  const collectSound = useAudioPlayer(require("../../assets/sounds/collect.mp3"));
  const gameOverSound = useAudioPlayer(require("../../assets/sounds/game-over.mp3"));

  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [player, setPlayer] = useState<Position>({ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) });
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [collectibles, setCollectibles] = useState<Collectible[]>([]);
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [activePowerUp, setActivePowerUp] = useState<PowerUp["type"] | null>(null);
  const [powerUpTimer, setPowerUpTimer] = useState(0);

  const directionRef = useRef<Position>({ x: 1, y: 0 });
  const isPausedRef = useRef(false);
  const isGameOverRef = useRef(false);
  const scoreRef = useRef(0);
  const levelRef = useRef(1);
  const livesRef = useRef(3);

  const playerLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const enemyLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const powerUpLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activePowerUpRef = useRef<PowerUp["type"] | null>(null);
  const enemiesRef = useRef<Enemy[]>([]);
  const collectiblesRef = useRef<Collectible[]>([]);
  const powerUpsRef = useRef<PowerUp[]>([]);
  const playerRef = useRef<Position>({ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) });

  useEffect(() => { activePowerUpRef.current = activePowerUp; }, [activePowerUp]);
  useEffect(() => { enemiesRef.current = enemies; }, [enemies]);
  useEffect(() => { collectiblesRef.current = collectibles; }, [collectibles]);
  useEffect(() => { powerUpsRef.current = powerUps; }, [powerUps]);
  useEffect(() => { playerRef.current = player; }, [player]);

  const playCollect = useCallback(() => {
    if (!settings.soundEnabled) return;
    try { collectSound.seekTo(0); collectSound.play(); } catch (_) {}
  }, [settings.soundEnabled, collectSound]);

  const playGameOver = useCallback(() => {
    if (!settings.soundEnabled) return;
    try { gameOverSound.seekTo(0); gameOverSound.play(); } catch (_) {}
  }, [settings.soundEnabled, gameOverSound]);

  useEffect(() => {
    if (!settings.musicEnabled) { try { bgMusic.pause(); } catch (_) {} return; }
    try {
      bgMusic.loop = true;
      bgMusic.play();
    } catch (_) {}
    return () => { try { bgMusic.pause(); } catch (_) {} };
  }, [settings.musicEnabled]);

  useEffect(() => {
    isPausedRef.current = isPaused;
    if (isPaused) { try { bgMusic.pause(); } catch (_) {} }
    else if (settings.musicEnabled) { try { bgMusic.play(); } catch (_) {} }
  }, [isPaused, settings.musicEnabled]);

  const setPlayerAndRef = (pos: Position) => {
    playerRef.current = pos;
    setPlayer(pos);
  };

  const handleHit = useCallback(() => {
    if (isGameOverRef.current) return;
    if (settings.vibrationEnabled) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    livesRef.current -= 1;
    setLives(livesRef.current);
    if (livesRef.current <= 0) {
      isGameOverRef.current = true;
      setIsGameOver(true);
      addHighScore(scoreRef.current, levelRef.current);
      playGameOver();
    } else {
      const center: Position = { x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) };
      playerRef.current = center;
      setPlayer(center);
    }
  }, [settings.vibrationEnabled, addHighScore, playGameOver]);

  const initGame = useCallback(() => {
    scoreRef.current = 0;
    levelRef.current = 1;
    livesRef.current = 3;
    isGameOverRef.current = false;
    isPausedRef.current = false;

    setScore(0);
    setLevel(1);
    setLives(3);
    setIsGameOver(false);
    setIsPaused(false);
    setActivePowerUp(null);
    setPowerUpTimer(0);

    activePowerUpRef.current = null;
    directionRef.current = { x: 1, y: 0 };

    const center: Position = { x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) };
    playerRef.current = center;
    setPlayer(center);

    const initEnemies = Array.from({ length: 2 }, (_, i): Enemy => ({
      id: i, position: randomPos(), direction: randomDir(),
    }));
    enemiesRef.current = initEnemies;
    setEnemies(initEnemies);

    const initCollectibles = Array.from({ length: 3 }, (_, i): Collectible => ({
      id: i, position: randomPos(),
    }));
    collectiblesRef.current = initCollectibles;
    setCollectibles(initCollectibles);

    powerUpsRef.current = [];
    setPowerUps([]);

    if (settings.musicEnabled) {
      try { bgMusic.loop = true; bgMusic.seekTo(0); bgMusic.play(); } catch (_) {}
    }
  }, [settings.musicEnabled, bgMusic]);

  useEffect(() => { initGame(); }, [initGame]);

  const startPlayerLoop = useCallback(() => {
    if (playerLoopRef.current) clearInterval(playerLoopRef.current);
    const baseSpeed = PLAYER_BASE_SPEED[settings.difficulty] ?? 200;
    const speed = activePowerUpRef.current === "speed"
      ? Math.round(baseSpeed * PLAYER_SPEED_BOOST)
      : baseSpeed;

    playerLoopRef.current = setInterval(() => {
      if (isPausedRef.current || isGameOverRef.current) return;

      const dir = directionRef.current;
      const prev = playerRef.current;
      const nx = Math.max(0, Math.min(GRID_SIZE - 1, prev.x + dir.x));
      const ny = Math.max(0, Math.min(GRID_SIZE - 1, prev.y + dir.y));
      const next: Position = { x: nx, y: ny };
      playerRef.current = next;
      setPlayer(next);

      const enemies = enemiesRef.current;
      for (const e of enemies) {
        if (nx === e.position.x && ny === e.position.y) {
          if (activePowerUpRef.current === "invincibility") continue;
          handleHit();
          return;
        }
      }

      const collectibles = collectiblesRef.current;
      let updatedCollectibles = [...collectibles];
      for (let i = 0; i < updatedCollectibles.length; i++) {
        const c = updatedCollectibles[i];
        if (nx === c.position.x && ny === c.position.y) {
          playCollect();
          if (settings.vibrationEnabled) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          const multiplier = activePowerUpRef.current === "multiplier" ? 2 : 1;
          scoreRef.current += 10 * multiplier;
          setScore(scoreRef.current);

          if (scoreRef.current > 0 && scoreRef.current % 100 === 0) {
            levelRef.current += 1;
            setLevel(levelRef.current);
            const newEnemy: Enemy = { id: Date.now(), position: randomPos(), direction: randomDir() };
            enemiesRef.current = [...enemiesRef.current, newEnemy];
            setEnemies(enemiesRef.current);
          }

          updatedCollectibles[i] = { ...c, position: randomPos() };

          if (Math.random() < 0.18) {
            const types: PowerUp["type"][] = ["speed", "invincibility", "multiplier"];
            const newPU: PowerUp = {
              id: Date.now(),
              position: randomPos(),
              type: types[Math.floor(Math.random() * types.length)],
            };
            powerUpsRef.current = [...powerUpsRef.current, newPU];
            setPowerUps(powerUpsRef.current);
          }
        }
      }
      if (updatedCollectibles !== collectibles) {
        collectiblesRef.current = updatedCollectibles;
        setCollectibles(updatedCollectibles);
      }

      const pus = powerUpsRef.current;
      for (const pu of pus) {
        if (nx === pu.position.x && ny === pu.position.y) {
          if (settings.vibrationEnabled) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          }
          activePowerUpRef.current = pu.type;
          setActivePowerUp(pu.type);
          setPowerUpTimer(10);
          powerUpsRef.current = pus.filter((p) => p.id !== pu.id);
          setPowerUps(powerUpsRef.current);
          startPlayerLoop();
        }
      }
    }, speed);
  }, [settings.difficulty, settings.vibrationEnabled, handleHit, playCollect]);

  const startEnemyLoop = useCallback(() => {
    if (enemyLoopRef.current) clearInterval(enemyLoopRef.current);
    const speed = ENEMY_SPEED[settings.difficulty] ?? 250;

    enemyLoopRef.current = setInterval(() => {
      if (isPausedRef.current || isGameOverRef.current) return;

      setEnemies((prev) => {
        const updated = prev.map((enemy) => {
          let nx = enemy.position.x + enemy.direction.x;
          let ny = enemy.position.y + enemy.direction.y;
          let nd = enemy.direction;

          if (nx < 0 || nx >= GRID_SIZE) { nd = { ...nd, x: -nd.x }; nx = Math.max(0, Math.min(GRID_SIZE - 1, nx)); }
          if (ny < 0 || ny >= GRID_SIZE) { nd = { ...nd, y: -nd.y }; ny = Math.max(0, Math.min(GRID_SIZE - 1, ny)); }
          if (Math.random() < 0.08) nd = randomDir();

          const newPos = { x: nx, y: ny };
          const p = playerRef.current;
          if (nx === p.x && ny === p.y && activePowerUpRef.current !== "invincibility") {
            handleHit();
          }

          return { ...enemy, position: newPos, direction: nd };
        });
        enemiesRef.current = updated;
        return updated;
      });
    }, speed);
  }, [settings.difficulty, handleHit]);

  const startPowerUpTimer = useCallback(() => {
    if (powerUpLoopRef.current) clearInterval(powerUpLoopRef.current);

    powerUpLoopRef.current = setInterval(() => {
      setPowerUpTimer((prev) => {
        if (prev <= 1) {
          activePowerUpRef.current = null;
          setActivePowerUp(null);
          startPlayerLoop();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [startPlayerLoop]);

  useEffect(() => {
    if (activePowerUp) startPowerUpTimer();
    return () => { if (powerUpLoopRef.current) clearInterval(powerUpLoopRef.current); };
  }, [activePowerUp]);

  useEffect(() => {
    if (isPaused || isGameOver) {
      if (playerLoopRef.current) clearInterval(playerLoopRef.current);
      if (enemyLoopRef.current) clearInterval(enemyLoopRef.current);
      return;
    }
    startPlayerLoop();
    startEnemyLoop();
    return () => {
      if (playerLoopRef.current) clearInterval(playerLoopRef.current);
      if (enemyLoopRef.current) clearInterval(enemyLoopRef.current);
    };
  }, [isPaused, isGameOver, startPlayerLoop, startEnemyLoop]);

  const setDirection = useCallback((dir: Position) => {
    if (isPausedRef.current || isGameOverRef.current) return;
    directionRef.current = dir;
    if (settings.vibrationEnabled) {
      Haptics.selectionAsync();
    }
  }, [settings.vibrationEnabled]);

  const handleSwipe = useCallback((dx: number, dy: number) => {
    const minSwipe = 10;
    if (Math.abs(dx) < minSwipe && Math.abs(dy) < minSwipe) return;
    setDirection(angle8(dx, dy));
  }, [setDirection]);

  const handleTap = useCallback((tapX: number, tapY: number) => {
    const p = playerRef.current;
    const playerScreenX = p.x * CELL_SIZE + CELL_SIZE / 2;
    const playerScreenY = p.y * CELL_SIZE + CELL_SIZE / 2;
    const dx = tapX - playerScreenX;
    const dy = tapY - playerScreenY;
    if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return;
    setDirection(angle8(dx, dy));
  }, [setDirection]);

  const panGesture = Gesture.Pan()
    .minDistance(8)
    .onEnd((e) => {
      runOnJS(handleSwipe)(e.translationX, e.translationY);
    });

  const tapGesture = Gesture.Tap()
    .onEnd((e) => {
      runOnJS(handleTap)(e.x, e.y);
    });

  const composedGesture = Gesture.Exclusive(panGesture, tapGesture);

  const getPowerUpColor = (type: PowerUp["type"]) => {
    switch (type) {
      case "speed": return "#FFA500";
      case "invincibility": return "#4169E1";
      case "multiplier": return "#9932CC";
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.md }]}>
      <View style={styles.hud}>
        <View style={styles.hudLeft}>
          <View style={styles.statContainer}>
            <ThemedText style={styles.statLabel}>SCORE</ThemedText>
            <ThemedText style={styles.statValue}>{score.toString().padStart(5, "0")}</ThemedText>
          </View>
          <View style={styles.statContainer}>
            <ThemedText style={styles.statLabel}>LVL</ThemedText>
            <ThemedText style={styles.statValue}>{level}</ThemedText>
          </View>
        </View>

        <View style={styles.hudCenter}>
          {activePowerUp ? (
            <Animated.View
              entering={FadeIn.duration(150)}
              style={[styles.powerUpPill, { backgroundColor: getPowerUpColor(activePowerUp) }]}
            >
              <ThemedText style={styles.powerUpText}>
                {activePowerUp === "speed" ? "SPEED" : activePowerUp === "invincibility" ? "SHIELD" : "2x"}{" "}{powerUpTimer}s
              </ThemedText>
            </Animated.View>
          ) : null}
        </View>

        <View style={styles.hudRight}>
          <View style={styles.livesRow}>
            {Array.from({ length: 3 }, (_, i) => (
              <View key={i} style={[styles.life, { opacity: i < lives ? 1 : 0.25 }]} />
            ))}
          </View>
          <Pressable testID="button-pause" onPress={() => setIsPaused(!isPaused)} style={styles.pauseBtn}>
            <Feather name={isPaused ? "play" : "pause"} size={18} color={Colors.dark.primary} />
          </Pressable>
        </View>
      </View>

      <GestureDetector gesture={composedGesture}>
        <View style={styles.gameAreaWrap}>
          <View style={[styles.gameArea, { width: GAME_AREA_SIZE, height: GAME_AREA_SIZE }]}>
            <View style={[styles.gridOverlay, { width: GAME_AREA_SIZE, height: GAME_AREA_SIZE }]}>
              {Array.from({ length: GRID_SIZE }, (_, row) =>
                Array.from({ length: GRID_SIZE }, (_, col) => (
                  <View
                    key={`${row}-${col}`}
                    style={[styles.gridCell, { width: CELL_SIZE, height: CELL_SIZE, left: col * CELL_SIZE, top: row * CELL_SIZE }]}
                  />
                ))
              )}
            </View>

            {collectibles.map((c) => (
              <View
                key={`c-${c.id}`}
                style={[styles.collectible, {
                  left: c.position.x * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                  top: c.position.y * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                  width: COLLECTIBLE_SIZE,
                  height: COLLECTIBLE_SIZE,
                }]}
              />
            ))}

            {powerUps.map((pu) => (
              <View
                key={`pu-${pu.id}`}
                style={[styles.powerUpSprite, {
                  left: pu.position.x * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                  top: pu.position.y * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                  width: COLLECTIBLE_SIZE,
                  height: COLLECTIBLE_SIZE,
                  backgroundColor: getPowerUpColor(pu.type),
                  shadowColor: getPowerUpColor(pu.type),
                }]}
              />
            ))}

            {enemies.map((e) => (
              <View
                key={`e-${e.id}`}
                style={[styles.enemy, {
                  left: e.position.x * CELL_SIZE + (CELL_SIZE - ENTITY_SIZE) / 2,
                  top: e.position.y * CELL_SIZE + (CELL_SIZE - ENTITY_SIZE) / 2,
                  width: ENTITY_SIZE,
                  height: ENTITY_SIZE,
                }]}
              />
            ))}

            <View
              style={[
                styles.player,
                activePowerUp === "invincibility" && styles.playerShield,
                activePowerUp === "speed" && styles.playerSpeed,
                {
                  left: player.x * CELL_SIZE + (CELL_SIZE - ENTITY_SIZE) / 2,
                  top: player.y * CELL_SIZE + (CELL_SIZE - ENTITY_SIZE) / 2,
                  width: ENTITY_SIZE,
                  height: ENTITY_SIZE,
                },
              ]}
            />
          </View>
        </View>
      </GestureDetector>

      <View style={[styles.controls, { paddingBottom: insets.bottom + Spacing.sm }]}>
        <View style={styles.dpadRow}>
          <View style={styles.dpadCorner} />
          <Pressable testID="button-up" onPress={() => setDirection({ x: 0, y: -1 })} style={styles.dpadBtn}>
            <Feather name="chevron-up" size={38} color={Colors.dark.primary} />
          </Pressable>
          <View style={styles.dpadCorner} />
        </View>
        <View style={styles.dpadRow}>
          <Pressable testID="button-left" onPress={() => setDirection({ x: -1, y: 0 })} style={styles.dpadBtn}>
            <Feather name="chevron-left" size={38} color={Colors.dark.primary} />
          </Pressable>
          <View style={styles.dpadCenter}>
            <View style={styles.dpadDot} />
          </View>
          <Pressable testID="button-right" onPress={() => setDirection({ x: 1, y: 0 })} style={styles.dpadBtn}>
            <Feather name="chevron-right" size={38} color={Colors.dark.primary} />
          </Pressable>
        </View>
        <View style={styles.dpadRow}>
          <View style={styles.dpadCorner} />
          <Pressable testID="button-down" onPress={() => setDirection({ x: 0, y: 1 })} style={styles.dpadBtn}>
            <Feather name="chevron-down" size={38} color={Colors.dark.primary} />
          </Pressable>
          <View style={styles.dpadCorner} />
        </View>
      </View>

      {isPaused && !isGameOver ? (
        <View style={styles.overlay}>
          <ThemedText style={styles.overlayTitle}>PAUSED</ThemedText>
          <Pressable onPress={() => setIsPaused(false)} style={styles.overlayBtn}>
            <ThemedText style={styles.overlayBtnText}>RESUME</ThemedText>
          </Pressable>
          <Pressable onPress={() => navigation.goBack()} style={styles.overlayBtnSecondary}>
            <ThemedText style={styles.overlayBtnSecondaryText}>MAIN MENU</ThemedText>
          </Pressable>
        </View>
      ) : null}

      <GameOverModal
        visible={isGameOver}
        score={score}
        level={level}
        onPlayAgain={initGame}
        onMainMenu={() => navigation.goBack()}
      />
    </View>
  );
}

const DPAD_BTN = 74;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  hud: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  hudLeft: {
    flexDirection: "row",
    gap: Spacing.xl,
  },
  hudCenter: {
    flex: 1,
    alignItems: "center",
  },
  hudRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  statContainer: { alignItems: "flex-start" },
  statLabel: { ...Typography.pixel, fontSize: 7, color: Colors.dark.textSecondary },
  statValue: { ...Typography.pixel, fontSize: 13, color: Colors.dark.primary },
  livesRow: { flexDirection: "row", gap: 5 },
  life: { width: 12, height: 12, backgroundColor: Colors.dark.error, borderRadius: 2 },
  pauseBtn: {
    width: 36, height: 36, borderRadius: 6,
    borderWidth: 2, borderColor: Colors.dark.primary,
    alignItems: "center", justifyContent: "center",
  },
  powerUpPill: {
    paddingHorizontal: 12, paddingVertical: 4,
    borderRadius: 20,
  },
  powerUpText: { ...Typography.pixel, fontSize: 9, color: "#fff" },

  gameAreaWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  gameArea: {
    backgroundColor: Colors.dark.backgroundDefault,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    position: "relative",
    overflow: "hidden",
  },
  gridOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  gridCell: {
    position: "absolute",
    borderWidth: 0.5,
    borderColor: "rgba(0,255,255,0.08)",
  },
  player: {
    position: "absolute",
    backgroundColor: Colors.dark.primary,
    borderRadius: 3,
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  },
  playerShield: {
    backgroundColor: "#4169E1",
    shadowColor: "#4169E1",
  },
  playerSpeed: {
    backgroundColor: "#FFD700",
    shadowColor: "#FFD700",
  },
  enemy: {
    position: "absolute",
    backgroundColor: Colors.dark.error,
    borderRadius: 2,
    shadowColor: Colors.dark.error,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  collectible: {
    position: "absolute",
    backgroundColor: Colors.dark.success,
    borderRadius: 2,
    shadowColor: Colors.dark.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  },
  powerUpSprite: {
    position: "absolute",
    borderRadius: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },

  controls: {
    alignItems: "center",
    paddingTop: Spacing.md,
  },
  dpadRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  dpadBtn: {
    width: DPAD_BTN,
    height: DPAD_BTN,
    backgroundColor: "rgba(0,255,255,0.12)",
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  dpadCenter: {
    width: DPAD_BTN,
    height: DPAD_BTN,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,255,255,0.05)",
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: Colors.dark.primary,
  },
  dpadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.dark.primary,
    opacity: 0.6,
  },
  dpadCorner: {
    width: DPAD_BTN,
    height: DPAD_BTN,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10,10,20,0.93)",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xl,
  },
  overlayTitle: {
    ...Typography.pixelHuge,
    color: Colors.dark.primary,
    textShadowColor: Colors.dark.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  overlayBtn: {
    width: 220,
    height: 52,
    backgroundColor: Colors.dark.accent,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  overlayBtnText: { ...Typography.pixel, fontSize: 14, color: Colors.dark.backgroundRoot },
  overlayBtnSecondary: {
    width: 220,
    height: 52,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  overlayBtnSecondaryText: { ...Typography.pixel, fontSize: 12, color: Colors.dark.primary },
});
