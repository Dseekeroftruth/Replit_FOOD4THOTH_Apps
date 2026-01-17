import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
  runOnJS,
  FadeIn,
} from "react-native-reanimated";
import {
  Gesture,
  GestureDetector,
} from "react-native-gesture-handler";

import { ThemedText } from "@/components/ThemedText";
import { Colors, Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useGame } from "@/contexts/GameContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import GameOverModal from "@/components/GameOverModal";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
const GAME_AREA_SIZE = Math.min(SCREEN_WIDTH - 40, 360);
const CELL_SIZE = 20;
const GRID_SIZE = Math.floor(GAME_AREA_SIZE / CELL_SIZE);
const PLAYER_SIZE = CELL_SIZE - 4;
const ENEMY_SIZE = CELL_SIZE - 4;
const COLLECTIBLE_SIZE = CELL_SIZE - 6;

interface Position {
  x: number;
  y: number;
}

interface Enemy {
  id: number;
  position: Position;
  direction: Position;
}

interface PowerUp {
  id: number;
  position: Position;
  type: "speed" | "invincibility" | "multiplier";
}

interface Collectible {
  id: number;
  position: Position;
}

const getRandomPosition = (): Position => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

const getRandomDirection = (): Position => {
  const directions = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  return directions[Math.floor(Math.random() * directions.length)];
};

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { settings, addHighScore } = useGame();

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

  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const powerUpTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getDifficultySpeed = () => {
    switch (settings.difficulty) {
      case "easy": return 400;
      case "hard": return 150;
      default: return 250;
    }
  };

  const initGame = useCallback(() => {
    setScore(0);
    setLevel(1);
    setLives(3);
    setIsGameOver(false);
    setIsPaused(false);
    setPlayer({ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) });
    setActivePowerUp(null);
    setPowerUpTimer(0);

    const initialEnemies: Enemy[] = Array.from({ length: 2 }, (_, i) => ({
      id: i,
      position: getRandomPosition(),
      direction: getRandomDirection(),
    }));
    setEnemies(initialEnemies);

    const initialCollectibles: Collectible[] = Array.from({ length: 3 }, (_, i) => ({
      id: i,
      position: getRandomPosition(),
    }));
    setCollectibles(initialCollectibles);

    setPowerUps([]);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    if (isPaused || isGameOver) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    const speed = activePowerUp === "speed" ? getDifficultySpeed() * 0.6 : getDifficultySpeed();

    gameLoopRef.current = setInterval(() => {
      setEnemies((prev) =>
        prev.map((enemy) => {
          let newX = enemy.position.x + enemy.direction.x;
          let newY = enemy.position.y + enemy.direction.y;
          let newDirection = enemy.direction;

          if (newX < 0 || newX >= GRID_SIZE) {
            newDirection = { ...newDirection, x: -newDirection.x };
            newX = Math.max(0, Math.min(GRID_SIZE - 1, newX));
          }
          if (newY < 0 || newY >= GRID_SIZE) {
            newDirection = { ...newDirection, y: -newDirection.y };
            newY = Math.max(0, Math.min(GRID_SIZE - 1, newY));
          }

          if (Math.random() < 0.1) {
            newDirection = getRandomDirection();
          }

          return {
            ...enemy,
            position: { x: newX, y: newY },
            direction: newDirection,
          };
        })
      );
    }, speed);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [isPaused, isGameOver, activePowerUp, settings.difficulty]);

  useEffect(() => {
    if (activePowerUp && powerUpTimer > 0) {
      powerUpTimerRef.current = setInterval(() => {
        setPowerUpTimer((prev) => {
          if (prev <= 1) {
            setActivePowerUp(null);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (powerUpTimerRef.current) {
        clearInterval(powerUpTimerRef.current);
      }
    };
  }, [activePowerUp, powerUpTimer]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    for (const enemy of enemies) {
      if (
        Math.abs(player.x - enemy.position.x) < 1 &&
        Math.abs(player.y - enemy.position.y) < 1
      ) {
        if (activePowerUp === "invincibility") {
          continue;
        }
        if (settings.vibrationEnabled) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
        setLives((prev) => {
          const newLives = prev - 1;
          if (newLives <= 0) {
            setIsGameOver(true);
            addHighScore(score, level);
          }
          return newLives;
        });
        setPlayer({ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) });
        break;
      }
    }

    for (const collectible of collectibles) {
      if (
        Math.abs(player.x - collectible.position.x) < 1 &&
        Math.abs(player.y - collectible.position.y) < 1
      ) {
        if (settings.vibrationEnabled) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        const multiplier = activePowerUp === "multiplier" ? 2 : 1;
        setScore((prev) => {
          const newScore = prev + 10 * multiplier;
          if (newScore > 0 && newScore % 100 === 0) {
            setLevel((l) => l + 1);
            setEnemies((e) => [
              ...e,
              {
                id: Date.now(),
                position: getRandomPosition(),
                direction: getRandomDirection(),
              },
            ]);
          }
          return newScore;
        });
        setCollectibles((prev) =>
          prev.map((c) =>
            c.id === collectible.id
              ? { ...c, position: getRandomPosition() }
              : c
          )
        );

        if (Math.random() < 0.15) {
          const types: PowerUp["type"][] = ["speed", "invincibility", "multiplier"];
          setPowerUps((prev) => [
            ...prev,
            {
              id: Date.now(),
              position: getRandomPosition(),
              type: types[Math.floor(Math.random() * types.length)],
            },
          ]);
        }
      }
    }

    for (const powerUp of powerUps) {
      if (
        Math.abs(player.x - powerUp.position.x) < 1 &&
        Math.abs(player.y - powerUp.position.y) < 1
      ) {
        if (settings.vibrationEnabled) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        }
        setActivePowerUp(powerUp.type);
        setPowerUpTimer(10);
        setPowerUps((prev) => prev.filter((p) => p.id !== powerUp.id));
      }
    }
  }, [player, enemies, collectibles, powerUps, isPaused, isGameOver, activePowerUp, settings.vibrationEnabled, score, level, addHighScore]);

  const movePlayer = useCallback((dx: number, dy: number) => {
    if (isPaused || isGameOver) return;
    setPlayer((prev) => ({
      x: Math.max(0, Math.min(GRID_SIZE - 1, prev.x + dx)),
      y: Math.max(0, Math.min(GRID_SIZE - 1, prev.y + dy)),
    }));
  }, [isPaused, isGameOver]);

  const panGesture = Gesture.Pan()
    .onEnd((event) => {
      const { translationX, translationY } = event;
      if (Math.abs(translationX) > Math.abs(translationY)) {
        runOnJS(movePlayer)(translationX > 0 ? 1 : -1, 0);
      } else {
        runOnJS(movePlayer)(0, translationY > 0 ? 1 : -1);
      }
    });

  const tapGesture = Gesture.Tap()
    .onEnd((event) => {
      const gameAreaX = (SCREEN_WIDTH - GAME_AREA_SIZE) / 2;
      const tapX = event.x - gameAreaX;
      const tapY = event.y;
      const playerScreenX = player.x * CELL_SIZE + CELL_SIZE / 2;
      const playerScreenY = player.y * CELL_SIZE + CELL_SIZE / 2;
      const dx = tapX - playerScreenX;
      const dy = tapY - playerScreenY;
      
      if (Math.abs(dx) > Math.abs(dy)) {
        runOnJS(movePlayer)(dx > 0 ? 1 : -1, 0);
      } else {
        runOnJS(movePlayer)(0, dy > 0 ? 1 : -1);
      }
    });

  const composedGesture = Gesture.Race(panGesture, tapGesture);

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
            <ThemedText style={styles.statLabel}>LEVEL</ThemedText>
            <ThemedText style={styles.statValue}>{level}</ThemedText>
          </View>
        </View>

        <View style={styles.hudRight}>
          <View style={styles.livesContainer}>
            {Array.from({ length: 3 }, (_, i) => (
              <View
                key={i}
                style={[
                  styles.life,
                  { opacity: i < lives ? 1 : 0.3 },
                ]}
              />
            ))}
          </View>
          <Pressable
            onPress={() => setIsPaused(!isPaused)}
            style={styles.pauseButton}
          >
            <Feather
              name={isPaused ? "play" : "pause"}
              size={20}
              color={Colors.dark.primary}
            />
          </Pressable>
        </View>
      </View>

      {activePowerUp ? (
        <Animated.View 
          entering={FadeIn.duration(200)}
          style={[styles.powerUpIndicator, { backgroundColor: getPowerUpColor(activePowerUp) }]}
        >
          <ThemedText style={styles.powerUpText}>
            {activePowerUp.toUpperCase()} {powerUpTimer}s
          </ThemedText>
        </Animated.View>
      ) : null}

      <GestureDetector gesture={composedGesture}>
        <View style={styles.gameAreaContainer}>
          <View style={[styles.gameArea, { width: GAME_AREA_SIZE, height: GAME_AREA_SIZE }]}>
            <View style={styles.grid}>
              {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => (
                <View key={i} style={[styles.gridCell, { width: CELL_SIZE, height: CELL_SIZE }]} />
              ))}
            </View>

            {collectibles.map((collectible) => (
              <View
                key={`collectible-${collectible.id}`}
                style={[
                  styles.collectible,
                  {
                    left: collectible.position.x * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                    top: collectible.position.y * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                    width: COLLECTIBLE_SIZE,
                    height: COLLECTIBLE_SIZE,
                  },
                ]}
              />
            ))}

            {powerUps.map((powerUp) => (
              <View
                key={`powerup-${powerUp.id}`}
                style={[
                  styles.powerUp,
                  {
                    left: powerUp.position.x * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                    top: powerUp.position.y * CELL_SIZE + (CELL_SIZE - COLLECTIBLE_SIZE) / 2,
                    width: COLLECTIBLE_SIZE,
                    height: COLLECTIBLE_SIZE,
                    backgroundColor: getPowerUpColor(powerUp.type),
                  },
                ]}
              />
            ))}

            {enemies.map((enemy) => (
              <View
                key={`enemy-${enemy.id}`}
                style={[
                  styles.enemy,
                  {
                    left: enemy.position.x * CELL_SIZE + (CELL_SIZE - ENEMY_SIZE) / 2,
                    top: enemy.position.y * CELL_SIZE + (CELL_SIZE - ENEMY_SIZE) / 2,
                    width: ENEMY_SIZE,
                    height: ENEMY_SIZE,
                  },
                ]}
              />
            ))}

            <View
              style={[
                styles.player,
                activePowerUp === "invincibility" && styles.playerInvincible,
                {
                  left: player.x * CELL_SIZE + (CELL_SIZE - PLAYER_SIZE) / 2,
                  top: player.y * CELL_SIZE + (CELL_SIZE - PLAYER_SIZE) / 2,
                  width: PLAYER_SIZE,
                  height: PLAYER_SIZE,
                },
              ]}
            />
          </View>
        </View>
      </GestureDetector>

      <View style={[styles.controls, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <View style={styles.controlRow}>
          <Pressable onPress={() => movePlayer(0, -1)} style={styles.controlButton}>
            <Feather name="chevron-up" size={32} color={Colors.dark.primary} />
          </Pressable>
        </View>
        <View style={styles.controlRow}>
          <Pressable onPress={() => movePlayer(-1, 0)} style={styles.controlButton}>
            <Feather name="chevron-left" size={32} color={Colors.dark.primary} />
          </Pressable>
          <View style={styles.controlSpacer} />
          <Pressable onPress={() => movePlayer(1, 0)} style={styles.controlButton}>
            <Feather name="chevron-right" size={32} color={Colors.dark.primary} />
          </Pressable>
        </View>
        <View style={styles.controlRow}>
          <Pressable onPress={() => movePlayer(0, 1)} style={styles.controlButton}>
            <Feather name="chevron-down" size={32} color={Colors.dark.primary} />
          </Pressable>
        </View>
      </View>

      {isPaused && !isGameOver ? (
        <View style={styles.pauseOverlay}>
          <ThemedText style={styles.pauseText}>PAUSED</ThemedText>
          <Pressable
            onPress={() => setIsPaused(false)}
            style={styles.resumeButton}
          >
            <ThemedText style={styles.resumeButtonText}>RESUME</ThemedText>
          </Pressable>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.menuButton}
          >
            <ThemedText style={styles.menuButtonText}>MAIN MENU</ThemedText>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  hud: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  hudLeft: {
    flexDirection: "row",
    gap: Spacing.xl,
  },
  hudRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.lg,
  },
  statContainer: {
    alignItems: "flex-start",
  },
  statLabel: {
    ...Typography.pixel,
    fontSize: 8,
    color: Colors.dark.textSecondary,
  },
  statValue: {
    ...Typography.pixel,
    fontSize: 14,
    color: Colors.dark.primary,
  },
  livesContainer: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  life: {
    width: 12,
    height: 12,
    backgroundColor: Colors.dark.error,
    borderRadius: 2,
  },
  pauseButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  powerUpIndicator: {
    alignSelf: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  powerUpText: {
    ...Typography.pixel,
    fontSize: 10,
    color: "#FFFFFF",
  },
  gameAreaContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  gameArea: {
    backgroundColor: Colors.dark.backgroundDefault,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    borderRadius: BorderRadius.xs,
    position: "relative",
    overflow: "hidden",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    position: "absolute",
    top: 0,
    left: 0,
  },
  gridCell: {
    borderWidth: 0.5,
    borderColor: "rgba(0, 255, 255, 0.1)",
  },
  player: {
    position: "absolute",
    backgroundColor: Colors.dark.primary,
    borderRadius: 2,
    shadowColor: Colors.dark.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  playerInvincible: {
    backgroundColor: "#4169E1",
    shadowColor: "#4169E1",
  },
  enemy: {
    position: "absolute",
    backgroundColor: Colors.dark.error,
    borderRadius: 2,
    shadowColor: Colors.dark.error,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  collectible: {
    position: "absolute",
    backgroundColor: Colors.dark.success,
    borderRadius: 2,
    shadowColor: Colors.dark.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
  powerUp: {
    position: "absolute",
    borderRadius: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  controls: {
    alignItems: "center",
    paddingTop: Spacing.xl,
  },
  controlRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
    backgroundColor: Colors.dark.backgroundDefault,
    alignItems: "center",
    justifyContent: "center",
  },
  controlSpacer: {
    width: 60,
    height: 60,
  },
  pauseOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 10, 20, 0.9)",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xl,
  },
  pauseText: {
    ...Typography.pixelHuge,
    color: Colors.dark.primary,
    textShadowColor: Colors.dark.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  resumeButton: {
    paddingHorizontal: Spacing["3xl"],
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.dark.accent,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
  },
  resumeButtonText: {
    ...Typography.pixel,
    fontSize: 14,
    color: Colors.dark.backgroundRoot,
  },
  menuButton: {
    paddingHorizontal: Spacing["3xl"],
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.dark.primary,
  },
  menuButtonText: {
    ...Typography.pixel,
    fontSize: 12,
    color: Colors.dark.primary,
  },
});
