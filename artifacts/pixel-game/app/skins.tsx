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
import { SkinCard } from '@/components/SkinCard';
import Colors from '@/constants/colors';
import { SKINS, type SkinId } from '@/constants/theme';
import { useGame } from '@/contexts/GameContext';

export default function SkinsScreen() {
  const insets = useSafeAreaInsets();
  const { currentSkin, setCurrentSkin, purchasedSkins, purchaseSkin, highScores } = useGame();
  const [trialing, setTrialing] = useState<SkinId | null>(null);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const botPad = Platform.OS === 'web' ? 34 : insets.bottom;

  const handleSelect = async (skinId: SkinId) => {
    if (!purchasedSkins[skinId]) return;
    await Haptics.selectionAsync();
    setCurrentSkin(skinId);
  };

  const handleTrial = async (skinId: SkinId) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTrialing(skinId);
    setCurrentSkin(skinId);
    router.push('/game');
    setTimeout(() => {
      setCurrentSkin('bit');
      setTrialing(null);
    }, 500);
  };

  const handlePurchase = async (skinId: SkinId) => {
    const skin = SKINS[skinId];
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      `Unlock ${skin.name}`,
      `Get full access to the ${skin.name} skin for $${skin.price}`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: `Buy $${skin.price}`,
          onPress: async () => {
            await purchaseSkin(skinId);
            await setCurrentSkin(skinId);
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert('Unlocked!', `${skin.name} is now available!`);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: topPad }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn} activeOpacity={0.7}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>GAME SKINS</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: botPad + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Choose your style. Trial any skin free, unlock forever for a small price.</Text>

        <View style={styles.cards}>
          {(Object.keys(SKINS) as SkinId[]).map(skinId => {
            const best = (highScores[skinId] ?? [])[0] ?? 0;
            const isLocked = !purchasedSkins[skinId];
            const isSelected = currentSkin === skinId;
            return (
              <SkinCard
                key={skinId}
                skinId={skinId}
                isSelected={isSelected}
                isLocked={isLocked}
                highScore={best}
                onSelect={() => handleSelect(skinId)}
                onTrial={() => handleTrial(skinId)}
                onPurchase={() => handlePurchase(skinId)}
              />
            );
          })}
        </View>

        <View style={styles.infoBox}>
          <Feather name="info" size={14} color={Colors.textMuted} />
          <Text style={styles.infoText}>
            Each skin has unique sprites and atmosphere. Purchases are per skin — mix and match as you like!
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  title: { color: Colors.text, fontFamily: 'Inter_700Bold', fontSize: 16, letterSpacing: 2 },
  scroll: { padding: 20, gap: 16 },
  subtitle: { color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 13, lineHeight: 20, marginBottom: 4 },
  cards: { gap: 12 },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.bgMid,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoText: { flex: 1, color: Colors.textMuted, fontFamily: 'Inter_400Regular', fontSize: 12, lineHeight: 18 },
});
