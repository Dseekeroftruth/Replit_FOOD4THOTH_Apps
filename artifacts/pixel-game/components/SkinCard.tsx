import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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

function KidPreview() {
  return (
    <ImageBackground
      source={require('../assets/game/kid/images/background.png')}
      style={styles.preview}
      resizeMode="cover"
    >
      <View style={styles.previewInner}>
        <Image source={require('../assets/game/kid/images/enemy.png')} style={styles.previewEnemy} resizeMode="contain" />
        <Image source={require('../assets/game/kid/images/player.png')} style={styles.previewPlayer} resizeMode="contain" />
        <Image source={require('../assets/game/kid/images/gem.png')} style={styles.previewGem} resizeMode="contain" />
      </View>
    </ImageBackground>
  );
}

function WizardPreview() {
  return (
    <ImageBackground
      source={require('../assets/game/wizard/images/2background.png')}
      style={styles.preview}
      resizeMode="cover"
    >
      <View style={styles.previewInner}>
        <Image source={require('../assets/game/wizard/images/enemy6.png')} style={styles.previewEnemy} resizeMode="contain" />
        <Image source={require('../assets/game/wizard/images/player3.png')} style={styles.previewPlayer} resizeMode="contain" />
        <Image source={require('../assets/game/wizard/images/gem3.png')} style={styles.previewGem} resizeMode="contain" />
      </View>
    </ImageBackground>
  );
}

function BitPreview({ color }: { color: string }) {
  return (
    <View style={[styles.preview, { backgroundColor: '#0a0e1a' }]}>
      <View style={styles.previewInner}>
        <View style={[styles.bitEnemy, { backgroundColor: '#ef4444' }]} />
        <View style={[styles.bitPlayer, { backgroundColor: color }]} />
        <View style={[styles.bitGem, { backgroundColor: '#22d3ee' }]} />
      </View>
    </View>
  );
}

export function SkinCard({ skinId, isSelected, isLocked, highScore, onSelect, onTrial, onPurchase }: Props) {
  const skin = SKINS[skinId];
  const color = skin.color;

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

      {skinId === 'kid' ? <KidPreview /> : skinId === 'wizard' ? <WizardPreview /> : <BitPreview color={color} />}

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
        <TouchableOpacity
          style={[styles.playBtn, { backgroundColor: isSelected ? color : color + '22', borderColor: color }]}
          onPress={onSelect}
          activeOpacity={0.8}
        >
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
    height: 100,
    borderRadius: 10,
    overflow: 'hidden',
  },
  previewInner: {
    flex: 1,
    position: 'relative',
  },
  previewPlayer: {
    position: 'absolute',
    left: 24,
    top: 20,
    width: 56,
    height: 56,
  },
  previewEnemy: {
    position: 'absolute',
    right: 30,
    top: 18,
    width: 52,
    height: 52,
  },
  previewGem: {
    position: 'absolute',
    left: '45%',
    top: 10,
    width: 36,
    height: 36,
  },
  bitPlayer: { position: 'absolute', left: 30, top: 38, width: 22, height: 22 },
  bitEnemy: { position: 'absolute', right: 36, top: 35, width: 22, height: 22 },
  bitGem: { position: 'absolute', left: '45%', top: 20, width: 14, height: 14 },
  info: { gap: 3 },
  name: { fontFamily: 'Inter_700Bold', fontSize: 14, letterSpacing: 0.5 },
  tagline: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  scoreText: { color: Colors.gold, fontFamily: 'Inter_600SemiBold', fontSize: 11 },
  lockedActions: { flexDirection: 'row', gap: 8 },
  trialBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 5, paddingVertical: 10, borderRadius: 8, borderWidth: 1,
  },
  trialText: { fontFamily: 'Inter_700Bold', fontSize: 12, letterSpacing: 1 },
  buyBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 5, paddingVertical: 10, borderRadius: 8,
  },
  buyText: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 12 },
  playBtn: { paddingVertical: 10, borderRadius: 8, alignItems: 'center', borderWidth: 1 },
  playText: { fontFamily: 'Inter_700Bold', fontSize: 12, letterSpacing: 1 },
});
