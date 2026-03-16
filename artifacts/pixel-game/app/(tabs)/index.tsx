import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/colors';
import { SKINS, type SkinId } from '@/constants/theme';
import { useGame } from '@/contexts/GameContext';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { currentSkin, highScores, totalScore, purchasedSkins } = useGame();

  const skinData = SKINS[currentSkin];
  const topScore = (highScores[currentSkin] ?? [])[0] ?? 0;

  const handlePlay = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/game');
  };

  const handleSkins = async () => {
    await Haptics.selectionAsync();
    router.push('/skins');
  };

  const handleDonate = async () => {
    await Haptics.selectionAsync();
    router.push('/donate');
  };

  const handleSettings = async () => {
    await Haptics.selectionAsync();
    router.push('/settings');
  };

  const ownedCount = Object.keys(SKINS).filter(k => purchasedSkins[k]).length;

  return (
    <View style={[styles.container, { paddingTop: Platform.OS === 'web' ? 67 : insets.top }]}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>PIXEL</Text>
            <Text style={[styles.appNameAccent, { color: skinData.color }]}>QUEST</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn} onPress={handleSettings} activeOpacity={0.8}>
              <Feather name="settings" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.donateBtn} onPress={handleDonate} activeOpacity={0.85}>
              <Feather name="heart" size={14} color={Colors.danger} />
              <Text style={styles.donateBtnText}>Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Active skin card */}
        <TouchableOpacity
          style={[styles.activeSkin, { borderColor: skinData.color }]}
          onPress={handleSkins}
          activeOpacity={0.9}
        >
          <View style={[styles.skinPreview, { backgroundColor: skinData.color + '15' }]}>
            <SkinPreviewArt skinId={currentSkin} />
          </View>
          <View style={styles.skinInfo}>
            <View style={styles.skinNameRow}>
              <Text style={[styles.skinName, { color: skinData.color }]}>{skinData.name}</Text>
              <View style={[styles.activePill, { backgroundColor: skinData.color }]}>
                <Text style={styles.activePillText}>ACTIVE</Text>
              </View>
            </View>
            <Text style={styles.skinTagline}>{skinData.tagline}</Text>
            {topScore > 0 && (
              <View style={styles.scoreRow}>
                <Feather name="award" size={12} color={Colors.gold} />
                <Text style={styles.topScore}>{topScore.toLocaleString()}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatCard icon="star" label="Total Score" value={totalScore.toLocaleString()} color={Colors.gold} />
          <StatCard icon="layers" label="Skins" value={`${ownedCount}/${Object.keys(SKINS).length}`} color={Colors.primary} />
          <StatCard icon="award" label="Best" value={topScore.toLocaleString()} color={skinData.color} />
        </View>

        {/* Play button */}
        <TouchableOpacity
          style={[styles.playBtn, { backgroundColor: skinData.color }]}
          onPress={handlePlay}
          activeOpacity={0.85}
        >
          <Feather name="play" size={24} color="#fff" />
          <Text style={styles.playBtnText}>PLAY</Text>
        </TouchableOpacity>

        {/* Menu buttons */}
        <View style={styles.menuGrid}>
          <MenuButton icon="layers" label="Skins" sub="Change style" onPress={handleSkins} color={Colors.primary} />
          <MenuButton icon="settings" label="Settings" sub="Audio & more" onPress={handleSettings} color={Colors.cyan} />
          <MenuButton icon="heart" label="Donate" sub="Support us" onPress={handleDonate} color={Colors.danger} />
        </View>

        {/* Leaderboard preview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HIGH SCORES</Text>
          {Object.entries(SKINS).map(([id, skin]) => {
            const best = (highScores[id] ?? [])[0] ?? 0;
            const owned = !!purchasedSkins[id];
            return (
              <View key={id} style={styles.leaderRow}>
                <View style={[styles.skinDot, { backgroundColor: skin.color }]} />
                <Text style={styles.leaderSkinName}>{skin.name}</Text>
                {!owned && <Feather name="lock" size={12} color={Colors.textDim} style={{ marginRight: 8 }} />}
                <Text style={[styles.leaderScore, { color: owned ? skin.color : Colors.textDim }]}>
                  {best > 0 ? best.toLocaleString() : '---'}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

function SkinPreviewArt({ skinId }: { skinId: SkinId }) {
  const skin = SKINS[skinId];
  if (skinId === 'bit') {
    return (
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <View style={{ width: 18, height: 18, backgroundColor: skin.color }} />
        <View style={{ width: 14, height: 14, backgroundColor: '#22d3ee' }} />
        <View style={{ width: 20, height: 20, backgroundColor: '#ef4444' }} />
      </View>
    );
  }
  if (skinId === 'kid') {
    return (
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <View style={{ width: 20, height: 20, backgroundColor: skin.color, borderRadius: 6 }} />
        <View style={{ width: 15, height: 15, backgroundColor: '#34d399', borderRadius: 4 }} />
        <View style={{ width: 22, height: 22, backgroundColor: '#f97316', borderRadius: 7 }} />
      </View>
    );
  }
  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
      <View style={{ width: 20, height: 20, backgroundColor: skin.color, borderRadius: 6 }} />
      <View style={{ width: 15, height: 15, backgroundColor: '#f59e0b', borderRadius: 4 }} />
      <View style={{ width: 22, height: 22, backgroundColor: '#ef4444', borderRadius: 7 }} />
    </View>
  );
}

function StatCard({ icon, label, value, color }: { icon: any; label: string; value: string; color: string }) {
  return (
    <View style={styles.statCard}>
      <Feather name={icon} size={16} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function MenuButton({ icon, label, sub, onPress, color }: {
  icon: any; label: string; sub: string; onPress: () => void; color: string;
}) {
  return (
    <TouchableOpacity style={styles.menuBtn} onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.menuIconBg, { backgroundColor: color + '20' }]}>
        <Feather name={icon} size={22} color={color} />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Text style={styles.menuSub}>{sub}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 20, paddingBottom: 100, gap: 18 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.bgMid,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  appName: { fontSize: 30, fontFamily: 'Inter_700Bold', color: Colors.text, lineHeight: 32 },
  appNameAccent: { fontSize: 30, fontFamily: 'Inter_700Bold', lineHeight: 32 },
  donateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: Colors.bgMid,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  donateBtnText: { color: Colors.text, fontFamily: 'Inter_600SemiBold', fontSize: 13 },
  activeSkin: {
    flexDirection: 'row',
    backgroundColor: Colors.bgMid,
    borderRadius: 16,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  skinPreview: { width: 100, alignItems: 'center', justifyContent: 'center', padding: 12 },
  skinInfo: { flex: 1, padding: 14, justifyContent: 'center', gap: 5 },
  skinNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  skinName: { fontFamily: 'Inter_700Bold', fontSize: 15 },
  activePill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  activePillText: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 9, letterSpacing: 0.8 },
  skinTagline: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  topScore: { color: Colors.gold, fontFamily: 'Inter_600SemiBold', fontSize: 12 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: {
    flex: 1,
    backgroundColor: Colors.bgMid,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: { fontFamily: 'Inter_700Bold', fontSize: 16 },
  statLabel: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 10 },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 18,
    borderRadius: 16,
  },
  playBtnText: { color: '#fff', fontFamily: 'Inter_700Bold', fontSize: 20, letterSpacing: 3 },
  menuGrid: { flexDirection: 'row', gap: 12 },
  menuBtn: {
    flex: 1,
    backgroundColor: Colors.bgMid,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuIconBg: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 13 },
  menuSub: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 11 },
  section: { backgroundColor: Colors.bgMid, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: Colors.border, gap: 10 },
  sectionTitle: { color: Colors.textMuted, fontFamily: 'Inter_700Bold', fontSize: 11, letterSpacing: 2 },
  leaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  skinDot: { width: 8, height: 8, borderRadius: 4 },
  leaderSkinName: { flex: 1, color: Colors.text, fontFamily: 'Inter_500Medium', fontSize: 13 },
  leaderScore: { fontFamily: 'Inter_700Bold', fontSize: 13 },
});
