import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/colors';
import { DONATION_TIERS } from '@/constants/theme';
import { useGame } from '@/contexts/GameContext';

const TIER_EMOJIS: Record<string, string> = {
  coffee: '☕',
  lunch: '🥗',
  toy_dog: '🐕',
  family_meal: '🍜',
  musical_toy: '🎵',
  true_value: '❤️',
};

const VIP_TIERS = ['toy_dog', 'family_meal', 'musical_toy', 'true_value'];
const BASIC_TIERS = ['coffee', 'lunch'];

export default function DonateScreen() {
  const insets = useSafeAreaInsets();
  const { donations, addDonation } = useGame();
  const [selected, setSelected] = useState<string | null>(null);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const totalDonations = donations.length;
  const basicDoneCount = BASIC_TIERS.filter(id => donations.includes(id)).length;
  const isVIP = basicDoneCount >= 2;
  const rating = Math.min(4.5 + totalDonations * 0.05, 5.0);

  const handleDonate = async (tierId: string, price: number, label: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Support the Project',
      `Donate "${label}" for $${price.toFixed(2)}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: `Donate $${price.toFixed(2)}`,
          onPress: async () => {
            await addDonation(tierId);
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert('Thank You!', 'Your support means the world to us! ❤️');
          },
        },
      ]
    );
  };

  const renderTier = (tierId: string) => {
    const tier = DONATION_TIERS.find(t => t.id === tierId);
    if (!tier) return null;
    const isDonated = donations.includes(tierId);

    return (
      <TouchableOpacity
        key={tierId}
        style={[
          styles.tierRow,
          selected === tierId && styles.tierRowSelected,
          isDonated && styles.tierRowDone,
        ]}
        onPress={() => {
          setSelected(tierId);
          handleDonate(tierId, tier.price, tier.label);
        }}
        activeOpacity={0.85}
      >
        <Text style={styles.tierEmoji}>{TIER_EMOJIS[tierId] ?? '🎁'}</Text>
        <Text style={[styles.tierLabel, isDonated && styles.tierLabelDone]}>{tier.label}</Text>
        <Text style={[styles.tierPrice, isDonated && { color: Colors.success }]}>
          {isDonated ? '✓' : `$${tier.price.toFixed(2)}`}
        </Text>
        <View style={styles.radio}>
          {selected === tierId ? <View style={styles.radioFill} /> : null}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="x" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Donations</Text>
        <Text style={styles.subtitle}>Support the project</Text>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: botPad + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Basic Donations */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>👍</Text>
            <Text style={styles.sectionTitle}>Basic donations</Text>
          </View>
          {BASIC_TIERS.map(renderTier)}
        </View>

        <View style={styles.noteBox}>
          <Text style={styles.noteText}>
            Note: Donating the 2 basic donations entitles you to VIP donor status. Thank you for supporting FOOD4THOTH!
          </Text>
        </View>

        {/* VIP Donor */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="user" size={16} color={isVIP ? Colors.gold : Colors.textMuted} />
            <Text style={[styles.sectionTitle, isVIP && { color: Colors.gold }]}>VIP Donor</Text>
            {isVIP && <View style={styles.vipBadge}><Text style={styles.vipBadgeText}>VIP</Text></View>}
          </View>
          {renderTier('toy_dog')}
        </View>

        {/* Family VIP Donor */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Feather name="users" size={16} color={Colors.textMuted} />
            <Text style={styles.sectionTitle}>Family VIP Donor</Text>
          </View>
          {['family_meal', 'musical_toy', 'true_value'].map(renderTier)}
        </View>

        {/* Rating */}
        <View style={styles.ratingCard}>
          <View style={styles.ratingRow}>
            <Text style={styles.trophyIcon}>🏆</Text>
            <Text style={styles.ratingScore}>{rating.toFixed(1)}</Text>
            <Text style={styles.ratingMax}>/5</Text>
          </View>
          <Text style={styles.ratingLabel}>Join other happy supporters</Text>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map(i => (
              <Text key={i} style={styles.star}>⭐</Text>
            ))}
          </View>
        </View>

        {/* Restore button */}
        <TouchableOpacity style={styles.restoreBtn} activeOpacity={0.7}>
          <Text style={styles.restoreText}>Restore previous donations</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgMid, borderRadius: 18 },
  title: { flex: 1, color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 18 },
  subtitle: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 13 },
  scroll: { padding: 20, gap: 16 },
  section: {
    backgroundColor: Colors.bgMid,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  sectionIcon: { fontSize: 16 },
  sectionTitle: { flex: 1, color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
  vipBadge: { backgroundColor: Colors.gold, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  vipBadgeText: { color: '#000', fontFamily: 'Inter_700Bold', fontSize: 10 },
  tierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 10,
  },
  tierRowSelected: { backgroundColor: Colors.bgLight },
  tierRowDone: { opacity: 0.7 },
  tierEmoji: { fontSize: 18 },
  tierLabel: { flex: 1, color: Colors.text, fontFamily: 'Inter_500Medium', fontSize: 14 },
  tierLabelDone: { color: Colors.textMuted },
  tierPrice: { color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioFill: { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  noteBox: {
    backgroundColor: Colors.bgMid,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  noteText: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 18 },
  ratingCard: {
    backgroundColor: Colors.bgMid,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4 },
  trophyIcon: { fontSize: 24 },
  ratingScore: { color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 32 },
  ratingMax: { color: Colors.textMuted, fontFamily: 'Inter_500Medium', fontSize: 18 },
  ratingLabel: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 13 },
  stars: { flexDirection: 'row', gap: 4, marginTop: 4 },
  star: { fontSize: 22 },
  restoreBtn: { alignItems: 'center', paddingVertical: 8 },
  restoreText: { color: Colors.secondary, fontFamily: 'Inter_500Medium', fontSize: 14 },
});
