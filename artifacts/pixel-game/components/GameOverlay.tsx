import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '@/constants/colors';
import type { SkinId } from '@/constants/theme';
import { SKINS } from '@/constants/theme';

interface StartOverlayProps {
  skin: SkinId;
  highScore: number;
  onStart: () => void;
}

export function StartOverlay({ skin, highScore, onStart }: StartOverlayProps) {
  const skinData = SKINS[skin];
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <View style={[styles.skinBadge, { backgroundColor: skinData.color + '22', borderColor: skinData.color }]}>
          <Text style={[styles.skinName, { color: skinData.color }]}>{skinData.name}</Text>
          <Text style={[styles.skinTagline, { color: skinData.accentColor }]}>{skinData.tagline}</Text>
        </View>
        <Text style={styles.title}>PIXEL QUEST</Text>
        {highScore > 0 && (
          <View style={styles.highScoreRow}>
            <Feather name="award" size={14} color={Colors.gold} />
            <Text style={styles.highScoreText}>Best: {highScore.toLocaleString()}</Text>
          </View>
        )}
        <View style={styles.tips}>
          <Text style={styles.tipText}>Swipe to move · Collect gems · Dodge enemies</Text>
          <Text style={styles.tipText}>Every gem = +10 pts · New level every 10 pts</Text>
        </View>
        <TouchableOpacity style={[styles.startBtn, { backgroundColor: skinData.color }]} onPress={onStart} activeOpacity={0.85}>
          <Text style={styles.startBtnText}>TAP TO START</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface GameOverProps {
  score: number;
  highScore: number;
  skin: SkinId;
  onRestart: () => void;
  onMenu: () => void;
}

export function GameOverOverlay({ score, highScore, skin, onRestart, onMenu }: GameOverProps) {
  const skinData = SKINS[skin];
  const isNewHighScore = score >= highScore && score > 0;
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Feather name="x-circle" size={48} color={Colors.danger} />
        <Text style={styles.gameOverTitle}>GAME OVER</Text>
        {isNewHighScore && (
          <View style={styles.newHighScore}>
            <Feather name="star" size={14} color={Colors.gold} />
            <Text style={styles.newHighScoreText}>NEW HIGH SCORE!</Text>
          </View>
        )}
        <Text style={[styles.finalScore, { color: skinData.color }]}>{score.toLocaleString()}</Text>
        <Text style={styles.highScoreLabel}>Best: {highScore.toLocaleString()}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={[styles.btn, { backgroundColor: skinData.color }]} onPress={onRestart} activeOpacity={0.85}>
            <Feather name="refresh-cw" size={16} color="#fff" />
            <Text style={styles.btnText}>RETRY</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.menuBtn]} onPress={onMenu} activeOpacity={0.85}>
            <Feather name="home" size={16} color={Colors.text} />
            <Text style={styles.btnText}>MENU</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

interface PauseOverlayProps {
  onResume: () => void;
  onMenu: () => void;
}

export function PauseOverlay({ onResume, onMenu }: PauseOverlayProps) {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Feather name="pause-circle" size={48} color={Colors.textMuted} />
        <Text style={styles.pauseTitle}>PAUSED</Text>
        <TouchableOpacity style={[styles.btn, { backgroundColor: Colors.primary }]} onPress={onResume} activeOpacity={0.85}>
          <Feather name="play" size={16} color="#fff" />
          <Text style={styles.btnText}>RESUME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.menuBtn, { marginTop: 10 }]} onPress={onMenu} activeOpacity={0.85}>
          <Feather name="home" size={16} color={Colors.text} />
          <Text style={styles.btnText}>MAIN MENU</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

interface LevelUpBannerProps {
  level: number;
}

export function LevelUpBanner({ level }: LevelUpBannerProps) {
  return (
    <View style={[styles.levelBanner, { pointerEvents: 'none' }]}>
      <View style={styles.levelBannerInner}>
        <Text style={styles.levelBannerText}>LEVEL {level}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  card: {
    backgroundColor: Colors.bgMid,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    width: 300,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  skinBadge: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    marginBottom: 4,
  },
  skinName: { fontSize: 12, fontFamily: 'Inter_700Bold', letterSpacing: 1 },
  skinTagline: { fontSize: 10, fontFamily: 'Inter_400Regular', marginTop: 2 },
  title: { fontSize: 28, fontFamily: 'Inter_700Bold', color: Colors.text, letterSpacing: 3 },
  highScoreRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  highScoreText: { color: Colors.gold, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  tips: { gap: 4, alignItems: 'center' },
  tipText: { color: Colors.textMuted, fontSize: 11, fontFamily: 'Inter_400Regular', textAlign: 'center' },
  startBtn: { paddingHorizontal: 40, paddingVertical: 14, borderRadius: 12, marginTop: 8 },
  startBtnText: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 15, letterSpacing: 2 },
  gameOverTitle: { fontSize: 26, fontFamily: 'Inter_700Bold', color: Colors.text, letterSpacing: 3, marginTop: 8 },
  newHighScore: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  newHighScoreText: { color: Colors.gold, fontFamily: 'Inter_700Bold', fontSize: 13, letterSpacing: 1 },
  finalScore: { fontSize: 52, fontFamily: 'Inter_700Bold' },
  highScoreLabel: { color: Colors.textMuted, fontFamily: 'Inter_500Medium', fontSize: 12 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  btn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  menuBtn: { backgroundColor: Colors.bgLight, borderWidth: 1, borderColor: Colors.border },
  btnText: { color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 13, letterSpacing: 1 },
  pauseTitle: { fontSize: 22, fontFamily: 'Inter_700Bold', color: Colors.text, letterSpacing: 3, marginTop: 4 },
  levelBanner: {
    position: 'absolute',
    top: '40%',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 50,
  },
  levelBannerInner: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.gold,
  },
  levelBannerText: {
    color: Colors.gold,
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    letterSpacing: 4,
  },
});
