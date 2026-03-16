import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Dimensions, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GameCanvas } from '@/components/GameCanvas';
import { GameOverOverlay, LevelUpBanner, PauseOverlay, StartOverlay } from '@/components/GameOverlay';
import { HUD } from '@/components/HUD';
import { SwipeArea } from '@/components/SwipeArea';
import { DPad } from '@/components/DPad';
import { useAudioManager } from '@/components/AudioManager';
import { useGame } from '@/contexts/GameContext';
import { useGameEngine } from '@/hooks/useGameEngine';

type Phase = 'start' | 'playing' | 'paused' | 'gameover';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const { currentSkin, highScores, addHighScore, addToTotalScore, purchasedSkins, settings } = useGame();
  const activeSkin = purchasedSkins[currentSkin] ? currentSkin : 'bit';

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 34 : insets.bottom;
  const HUD_H = 60;
  const DPAD_H = 130;
  const gameAreaH = SCREEN_H - topPad - bottomPad;
  const gameH = Math.max(gameAreaH - HUD_H - DPAD_H, 150);
  const gameW = SCREEN_W;

  const { getState, startGame, setDirection, setCallbacks, renderTick } = useGameEngine(
    gameW, gameH, settings.difficulty
  );
  const { loadAndPlay, playGem, playGameOver, stopMusic, resumeMusic } = useAudioManager(
    activeSkin,
    { sfxEnabled: settings.sfxEnabled, musicEnabled: settings.musicEnabled }
  );

  const haptic = useCallback(async (fn: () => Promise<void>) => {
    if (settings.vibrationEnabled) await fn();
  }, [settings.vibrationEnabled]);

  const [phase, setPhase] = useState<Phase>('start');
  const [levelUpVisible, setLevelUpVisible] = useState(false);
  const levelUpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const highScore = (highScores[activeSkin] ?? [])[0] ?? 0;

  useEffect(() => {
    setCallbacks(
      () => { playGem(); },
      () => {
        playGameOver();
        haptic(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error));
        setPhase('gameover');
        const s = getState();
        addHighScore(activeSkin, s.score);
        addToTotalScore(s.score);
      },
      (_lvl: number) => {
        haptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
        setLevelUpVisible(true);
        if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
        levelUpTimerRef.current = setTimeout(() => setLevelUpVisible(false), 1500);
      }
    );
  }, [activeSkin, setCallbacks, playGem, playGameOver, getState, addHighScore, addToTotalScore, haptic]);

  const handleStart = useCallback(async () => {
    await loadAndPlay();
    startGame(gameW, gameH);
    setPhase('playing');
    haptic(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium));
  }, [gameW, gameH, loadAndPlay, startGame, haptic]);

  const handleRestart = useCallback(async () => {
    await loadAndPlay();
    startGame(gameW, gameH);
    setPhase('playing');
  }, [gameW, gameH, loadAndPlay, startGame]);

  const handlePause = useCallback(async () => {
    stopMusic();
    setPhase('paused');
    haptic(() => Haptics.selectionAsync());
  }, [stopMusic, haptic]);

  const handleResume = useCallback(() => {
    resumeMusic();
    setPhase('playing');
  }, [resumeMusic]);

  const handleMenu = useCallback(() => {
    stopMusic();
    router.back();
  }, [stopMusic]);

  const handleSwipe = useCallback((dx: number, dy: number) => {
    setDirection(dx, dy);
  }, [setDirection]);

  const handleTap = useCallback((x: number, y: number) => {
    const state = getState();
    if (!state) return;
    const px = state.player.x + state.player.size / 2;
    const py = state.player.y + state.player.size / 2;
    const rawDx = x - px;
    const rawDy = y - py;
    const len = Math.hypot(rawDx, rawDy);
    if (len > 0) {
      const angle = Math.atan2(rawDy, rawDx);
      const snap = Math.round(angle / (Math.PI / 4)) * (Math.PI / 4);
      setDirection(Math.cos(snap), Math.sin(snap));
    }
  }, [getState, setDirection]);

  const state = getState();

  return (
    <View style={[styles.screen, { paddingTop: topPad, paddingBottom: bottomPad }]}>
      <View style={{ height: HUD_H, position: 'relative' }}>
        {phase !== 'start' && (
          <HUD
            score={state.score}
            level={state.level}
            lives={state.lives}
            multiplier={state.multiplier}
            multiplierTime={state.multiplierTime}
            skin={activeSkin}
            onPause={handlePause}
          />
        )}
      </View>

      <SwipeArea
        onSwipe={handleSwipe}
        onTap={handleTap}
        style={{ width: gameW, height: gameH }}
      >
        <GameCanvas
          state={state}
          skin={activeSkin}
          width={gameW}
          height={gameH}
        />
        {levelUpVisible && <LevelUpBanner level={state.level} />}
      </SwipeArea>

      <View style={[styles.controls, { height: DPAD_H }]}>
        <DPad
          size={120}
          onDirection={(dx, dy) => setDirection(dx, dy)}
          onRelease={() => {}}
        />
      </View>

      {phase === 'start' && (
        <StartOverlay skin={activeSkin} highScore={highScore} onStart={handleStart} />
      )}
      {phase === 'gameover' && (
        <GameOverOverlay
          score={state.score}
          highScore={highScore}
          skin={activeSkin}
          onRestart={handleRestart}
          onMenu={handleMenu}
        />
      )}
      {phase === 'paused' && (
        <PauseOverlay onResume={handleResume} onMenu={handleMenu} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0a0e1a',
  },
  controls: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
  },
});
