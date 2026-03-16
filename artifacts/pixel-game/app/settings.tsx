import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/colors';
import type { Difficulty } from '@/contexts/GameContext';
import { useGame } from '@/contexts/GameContext';

const DIFFICULTIES: { id: Difficulty; label: string; desc: string }[] = [
  { id: 'easy', label: 'EASY', desc: 'Slower enemies, more forgiving' },
  { id: 'normal', label: 'NORMAL', desc: 'Balanced challenge' },
  { id: 'hard', label: 'HARD', desc: 'Fast enemies, quick reflexes needed' },
];

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { settings, updateSettings } = useGame();

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const toggle = (key: keyof typeof settings, value: boolean) => {
    if (settings.vibrationEnabled) Haptics.selectionAsync();
    updateSettings({ [key]: value });
  };

  const setDifficulty = (d: Difficulty) => {
    if (settings.vibrationEnabled) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    updateSettings({ difficulty: d });
  };

  const activeDiff = DIFFICULTIES.find(d => d.id === settings.difficulty);

  return (
    <View style={[styles.screen, { paddingTop: topPad }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={Colors.cyan} />
        </TouchableOpacity>
        <Text style={styles.title}>SETTINGS</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: botPad + 24 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* AUDIO */}
        <Text style={styles.sectionLabel}>AUDIO</Text>
        <View style={styles.card}>
          <SettingRow
            label="SOUND EFFECTS"
            sub="Game sounds and feedback"
            value={settings.sfxEnabled}
            onToggle={v => toggle('sfxEnabled', v)}
          />
          <View style={styles.divider} />
          <SettingRow
            label="MUSIC"
            sub="Background music"
            value={settings.musicEnabled}
            onToggle={v => toggle('musicEnabled', v)}
          />
        </View>

        {/* CONTROLS */}
        <Text style={styles.sectionLabel}>CONTROLS</Text>
        <View style={styles.card}>
          <SettingRow
            label="VIBRATION"
            sub="Haptic feedback on actions"
            value={settings.vibrationEnabled}
            onToggle={v => toggle('vibrationEnabled', v)}
          />
        </View>

        {/* DIFFICULTY */}
        <Text style={styles.sectionLabel}>DIFFICULTY</Text>
        <View style={styles.diffRow}>
          {DIFFICULTIES.map(d => {
            const isActive = settings.difficulty === d.id;
            return (
              <TouchableOpacity
                key={d.id}
                style={[
                  styles.diffBtn,
                  isActive && d.id === 'hard' && styles.diffBtnHard,
                  isActive && d.id === 'normal' && styles.diffBtnNormal,
                  isActive && d.id === 'easy' && styles.diffBtnEasy,
                  !isActive && styles.diffBtnInactive,
                ]}
                onPress={() => setDifficulty(d.id)}
                activeOpacity={0.8}
              >
                <Text style={[styles.diffText, isActive && styles.diffTextActive]}>
                  {d.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {activeDiff && (
          <Text style={styles.diffDesc}>{activeDiff.desc}</Text>
        )}

        {/* POWER-UPS */}
        <Text style={styles.sectionLabel}>POWER-UPS</Text>
        <View style={styles.card}>
          <PowerUpRow color="#f59e0b" label="SPEED" desc="Move faster" />
          <View style={styles.divider} />
          <PowerUpRow color="#3b82f6" label="INVINCIBILITY" desc="Cannot be hit" />
          <View style={styles.divider} />
          <PowerUpRow color="#a855f7" label="MULTIPLIER" desc="2x score" />
        </View>
      </ScrollView>
    </View>
  );
}

function SettingRow({
  label, sub, value, onToggle,
}: { label: string; sub: string; value: boolean; onToggle: (v: boolean) => void }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingInfo}>
        <Text style={styles.settingLabel}>{label}</Text>
        <Text style={styles.settingSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#374151', true: Colors.cyan }}
        thumbColor={value ? '#fff' : '#9ca3af'}
        ios_backgroundColor="#374151"
      />
    </View>
  );
}

function PowerUpRow({ color, label, desc }: { color: string; label: string; desc: string }) {
  return (
    <View style={styles.powerRow}>
      <View style={[styles.powerDot, { backgroundColor: color }]} />
      <Text style={styles.powerLabel}>{label}</Text>
      <Text style={styles.powerDesc}> - {desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0a0e1a' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(6,182,212,0.2)',
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  title: {
    color: Colors.cyan,
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    letterSpacing: 4,
  },
  scroll: { padding: 20, gap: 12 },
  sectionLabel: {
    color: Colors.cyan,
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    letterSpacing: 3,
    marginTop: 8,
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#111827',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.07)',
    marginHorizontal: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  settingInfo: { flex: 1 },
  settingLabel: {
    color: '#fff',
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    letterSpacing: 1,
    marginBottom: 3,
  },
  settingSub: {
    color: Colors.textMuted,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
  },
  diffRow: {
    flexDirection: 'row',
    gap: 10,
  },
  diffBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  diffBtnInactive: {
    backgroundColor: '#111827',
    borderColor: 'rgba(6,182,212,0.3)',
  },
  diffBtnEasy: { backgroundColor: '#10b981', borderColor: '#10b981' },
  diffBtnNormal: { backgroundColor: Colors.cyan, borderColor: Colors.cyan },
  diffBtnHard: { backgroundColor: '#ec4899', borderColor: '#ec4899' },
  diffText: {
    color: Colors.textMuted,
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    letterSpacing: 1.5,
  },
  diffTextActive: { color: '#fff' },
  diffDesc: {
    color: Colors.textMuted,
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
  },
  powerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  powerDot: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 14,
  },
  powerLabel: {
    color: '#fff',
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  powerDesc: {
    color: Colors.textMuted,
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
  },
});
