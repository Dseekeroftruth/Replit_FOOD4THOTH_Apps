import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '@/constants/colors';
import { SKINS, type SkinId } from '@/constants/theme';

interface Props {
  score: number;
  level: number;
  lives: number;
  multiplier: number;
  multiplierTime: number;
  skin: SkinId;
  onPause: () => void;
}

export function HUD({ score, level, lives, multiplier, multiplierTime, skin, onPause }: Props) {
  const skinData = SKINS[skin];
  const color = skinData.color;

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={[styles.scoreValue, { color }]}>{score.toLocaleString()}</Text>
        </View>

        <View style={styles.centerInfo}>
          <View style={[styles.levelBadge, { borderColor: color }]}>
            <Text style={[styles.levelText, { color }]}>LVL {level}</Text>
          </View>
        </View>

        <View style={styles.rightSide}>
          <View style={styles.livesRow}>
            {Array.from({ length: 3 }).map((_, i) => (
              <Feather key={i} name="heart" size={14} color={i < lives ? Colors.danger : Colors.border} style={{ marginLeft: 2 }} />
            ))}
          </View>
          <TouchableOpacity onPress={onPause} style={styles.pauseBtn} activeOpacity={0.7}>
            <Feather name="pause-circle" size={24} color={Colors.textMuted} />
          </TouchableOpacity>
        </View>
      </View>

      {multiplierTime > 0 && (
        <View style={[styles.multiplierBanner, { backgroundColor: Colors.secondary + '30', borderColor: Colors.secondary }]}>
          <Text style={[styles.multiplierText, { color: Colors.secondary }]}>
            ×{multiplier} SCORE MULTIPLIER  {Math.ceil(multiplierTime)}s
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: 'rgba(10,14,26,0.85)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  scoreBox: { flex: 1 },
  scoreLabel: { fontSize: 9, color: Colors.textMuted, fontFamily: 'Inter_500Medium', letterSpacing: 1.5 },
  scoreValue: { fontSize: 22, fontFamily: 'Inter_700Bold' },
  centerInfo: { flex: 1, alignItems: 'center' },
  levelBadge: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  levelText: { fontSize: 11, fontFamily: 'Inter_700Bold', letterSpacing: 1 },
  rightSide: { flex: 1, alignItems: 'flex-end' },
  livesRow: { flexDirection: 'row', marginBottom: 4 },
  pauseBtn: { marginTop: 2 },
  multiplierBanner: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  multiplierText: { fontSize: 11, fontFamily: 'Inter_700Bold', letterSpacing: 1.5 },
});
