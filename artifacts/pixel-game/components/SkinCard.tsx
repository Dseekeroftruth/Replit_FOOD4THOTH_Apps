import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '@/constants/colors';
import { SKINS, type SkinId } from '@/constants/theme';

interface Props {
  skinId: SkinId;
  isSelected: boolean;
  isLocked: boolean;
  highScore: number;
  onSelect: () => void;
  onTrial: () => void;
  onPurchase: () => void;
}

export function SkinCard({ skinId, isSelected, isLocked, highScore, onSelect, onTrial, onPurchase }: Props) {
  const skin = SKINS[skinId];
  const color = skin.color;
  const accent = skin.accentColor;

  const SkinPreview = () => {
    if (skinId === 'bit') {
      return (
        <View style={[styles.preview, { backgroundColor: '#0a0e1a' }]}>
          <View style={[styles.bitEnemy, { backgroundColor: '#ef4444' }]} />
          <View style={[styles.bitPlayer, { backgroundColor: color }]} />
          <View style={[styles.bitGem, { backgroundColor: '#22d3ee' }]} />
        </View>
      );
    }
    if (skinId === 'kid') {
      return (
        <View style={[styles.preview, { backgroundColor: '#1a0a2e' }]}>
          <View style={[styles.roundEnemy, { backgroundColor: '#f97316' }]} />
          <View style={[styles.roundPlayer, { backgroundColor: color, borderRadius: 10 }]} />
          <View style={[styles.roundGem, { backgroundColor: '#34d399' }]} />
        </View>
      );
    }
    return (
      <View style={[styles.preview, { backgroundColor: '#0a0618' }]}>
        <View style={[styles.roundEnemy, { backgroundColor: '#ef4444' }]} />
        <View style={[styles.roundPlayer, { backgroundColor: color, borderRadius: 10 }]} />
        <View style={[styles.roundGem, { backgroundColor: '#f59e0b' }]} />
      </View>
    );
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected && { borderColor: color, borderWidth: 2 },
      ]}
      onPress={isLocked ? undefined : onSelect}
      activeOpacity={0.85}
    >
      {isSelected && (
        <View style={[styles.selectedBadge, { backgroundColor: color }]}>
          <Feather name="check" size={10} color="#fff" />
        </View>
      )}

      <SkinPreview />

      <View style={styles.info}>
        <Text style={[styles.name, { color }]}>{skin.name}</Text>
        <Text style={styles.tagline}>{skin.tagline}</Text>

        {highScore > 0 && (
          <View style={styles.scoreRow}>
            <Feather name="award" size={10} color={Colors.gold} />
            <Text style={styles.scoreText}>{highScore.toLocaleString()}</Text>
          </View>
        )}
      </View>

      {isLocked ? (
        <View style={styles.lockedActions}>
          <TouchableOpacity style={[styles.trialBtn, { borderColor: color }]} onPress={onTrial} activeOpacity={0.8}>
            <Feather name="play" size={12} color={color} />
            <Text style={[styles.trialText, { color }]}>TRY</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.buyBtn, { backgroundColor: color }]} onPress={onPurchase} activeOpacity={0.8}>
            <Feather name="lock" size={12} color="#fff" />
            <Text style={styles.buyText}>${skin.price}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={[styles.playBtn, { backgroundColor: isSelected ? color : color + '22', borderColor: color }]} onPress={onSelect} activeOpacity={0.8}>
          <Text style={[styles.playText, { color: isSelected ? '#fff' : color }]}>
            {isSelected ? 'SELECTED' : 'SELECT'}
          </Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bgMid,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  selectedBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  preview: {
    height: 80,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  bitPlayer: { position: 'absolute', left: 30, top: 28, width: 22, height: 22 },
  bitEnemy: { position: 'absolute', left: 90, top: 20, width: 22, height: 22 },
  bitGem: { position: 'absolute', left: 55, top: 12, width: 14, height: 14 },
  roundPlayer: { position: 'absolute', left: 28, top: 26, width: 24, height: 24 },
  roundEnemy: { position: 'absolute', left: 88, top: 18, width: 26, height: 26, borderRadius: 8 },
  roundGem: { position: 'absolute', left: 54, top: 10, width: 16, height: 16, borderRadius: 4 },
  info: { gap: 3 },
  name: { fontFamily: 'Inter_700Bold', fontSize: 14, letterSpacing: 0.5 },
  tagline: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  scoreText: { color: Colors.gold, fontFamily: 'Inter_600SemiBold', fontSize: 11 },
  lockedActions: { flexDirection: 'row', gap: 8 },
  trialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  trialText: { fontFamily: 'Inter_700Bold', fontSize: 12, letterSpacing: 1 },
  buyBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buyText: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 12 },
  playBtn: {
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  playText: { fontFamily: 'Inter_700Bold', fontSize: 12, letterSpacing: 1 },
});
