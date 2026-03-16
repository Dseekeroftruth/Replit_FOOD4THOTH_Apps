import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Colors from "@/constants/colors";

interface DonationItem {
  id: string;
  emoji: string;
  label: string;
  price: number;
  icon: string;
}

interface DonationTier {
  id: string;
  tierIcon: string;
  tierLabel: string;
  tierColor: string;
  items: DonationItem[];
  note?: string;
}

const DONATION_TIERS: DonationTier[] = [
  {
    id: "basic",
    tierIcon: "thumbs-up",
    tierLabel: "Basic donations",
    tierColor: Colors.accent,
    note: "Note: Donating the 2 basic donations entitles you to VIP donor status. Thank you for supporting FOOD4THOTH!",
    items: [
      {
        id: "coffee",
        emoji: "☕",
        label: "1 Good Coffee",
        price: 4.99,
        icon: "cafe-outline",
      },
      {
        id: "lunch",
        emoji: "🥗",
        label: "1 Good Lunch",
        price: 14.99,
        icon: "restaurant-outline",
      },
    ],
  },
  {
    id: "vip",
    tierIcon: "person",
    tierLabel: "VIP Donor",
    tierColor: Colors.primary,
    items: [
      {
        id: "dog_toy",
        emoji: "🐕",
        label: "1 Toy for my Dog",
        price: 19.99,
        icon: "paw-outline",
      },
    ],
  },
  {
    id: "family",
    tierIcon: "people",
    tierLabel: "Family VIP Donor",
    tierColor: Colors.gold,
    items: [
      {
        id: "family_meal",
        emoji: "🍲",
        label: "1 Healthy Family Meal",
        price: 49.99,
        icon: "nutrition-outline",
      },
      {
        id: "musical_toy",
        emoji: "🎵",
        label: "1 Musical Toy",
        price: 59.99,
        icon: "musical-note-outline",
      },
      {
        id: "app_value",
        emoji: "❤️",
        label: "I Understand the Real App Value",
        price: 99.99,
        icon: "heart-outline",
      },
    ],
  },
];

export default function DonateScreen() {
  const insets = useSafeAreaInsets();
  const isWeb = Platform.OS === "web";
  const topPad = isWeb ? Math.max(67, insets.top) : insets.top;
  const bottomPad = isWeb ? 34 : insets.bottom;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [donating, setDonating] = useState(false);

  const handleSelect = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    Haptics.selectionAsync();
  };

  const handleDonate = async () => {
    if (!selectedId) {
      Alert.alert("Select a donation", "Please select a donation option first.");
      return;
    }
    setDonating(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await new Promise((r) => setTimeout(r, 1500));
    setDonating(false);
    Alert.alert(
      "Thank you! 🙏",
      "Your generous donation supports FOOD4THOTH and the development of this app. You are appreciated!",
      [{ text: "OK", onPress: () => setSelectedId(null) }]
    );
  };

  const handleRestore = () => {
    Alert.alert(
      "Restore Donations",
      "If you have previously donated, your benefits will be restored.",
      [{ text: "OK" }]
    );
    Haptics.selectionAsync();
  };

  const selectedItem = DONATION_TIERS.flatMap((t) => t.items).find(
    (i) => i.id === selectedId
  );

  return (
    <View style={[styles.container, { paddingTop: topPad }]}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Donations</Text>
        <Text style={styles.subtitle}>Support the project</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad + 80 }]}
        showsVerticalScrollIndicator={false}
      >
        {DONATION_TIERS.map((tier) => (
          <View key={tier.id} style={styles.tierSection}>
            <View style={styles.tierHeader}>
              <Ionicons
                name={tier.tierIcon as any}
                size={18}
                color={tier.tierColor}
              />
              <Text style={[styles.tierLabel, { color: tier.tierColor }]}>
                {tier.tierLabel}
              </Text>
            </View>

            <View style={styles.tierCard}>
              {tier.items.map((item, idx) => {
                const isSelected = selectedId === item.id;
                return (
                  <View key={item.id}>
                    {idx > 0 && <View style={styles.itemDivider} />}
                    <Pressable
                      onPress={() => handleSelect(item.id)}
                      style={({ pressed }) => [
                        styles.donationItem,
                        isSelected && styles.donationItemSelected,
                        pressed && styles.donationItemPressed,
                      ]}
                    >
                      <View style={styles.itemLeft}>
                        <Text style={styles.itemEmoji}>{item.emoji}</Text>
                        <Text style={styles.itemLabel}>{item.label}</Text>
                      </View>
                      <View style={styles.itemRight}>
                        <Text style={styles.itemPrice}>
                          ${item.price.toFixed(2)}
                        </Text>
                        <View
                          style={[
                            styles.radioCircle,
                            isSelected && styles.radioCircleSelected,
                          ]}
                        >
                          {isSelected && (
                            <View style={styles.radioInner} />
                          )}
                        </View>
                      </View>
                    </Pressable>
                  </View>
                );
              })}
            </View>

            {tier.note && (
              <Text style={styles.tierNote}>{tier.note}</Text>
            )}
          </View>
        ))}

        <View style={styles.ratingSection}>
          <Text style={styles.ratingTrophy}>🏆</Text>
          <View style={styles.ratingTextRow}>
            <Text style={styles.ratingScore}>4.9</Text>
            <Text style={styles.ratingOutOf}>/5</Text>
          </View>
          <Text style={styles.ratingCaption}>Join other happy supporters</Text>
          <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: bottomPad + 70 },
        ]}
      >
        {selectedItem && (
          <View style={styles.selectedSummary}>
            <Text style={styles.selectedEmoji}>{selectedItem.emoji}</Text>
            <Text style={styles.selectedLabel} numberOfLines={1}>
              {selectedItem.label}
            </Text>
            <Text style={styles.selectedPrice}>
              ${selectedItem.price.toFixed(2)}
            </Text>
          </View>
        )}

        <Pressable
          onPress={handleDonate}
          disabled={!selectedId || donating}
          style={({ pressed }) => [
            styles.donateBtn,
            !selectedId && styles.donateBtnDisabled,
            pressed && selectedId && styles.donateBtnPressed,
          ]}
        >
          {donating ? (
            <Text style={styles.donateBtnText}>Processing...</Text>
          ) : (
            <>
              <Ionicons name="heart" size={18} color={Colors.text} />
              <Text style={styles.donateBtnText}>
                {selectedId ? `Donate ${selectedItem ? `$${selectedItem.price.toFixed(2)}` : ""}` : "Select a Donation"}
              </Text>
            </>
          )}
        </Pressable>

        <Pressable onPress={handleRestore} style={styles.restoreBtn}>
          <Text style={styles.restoreText}>Restore previous donations</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerRow: {
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    color: Colors.text,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 20,
  },
  tierSection: {
    gap: 8,
  },
  tierHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 4,
    marginBottom: 2,
  },
  tierLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  tierCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: "hidden",
  },
  itemDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },
  donationItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  donationItemSelected: {
    backgroundColor: Colors.primaryGlow,
  },
  donationItemPressed: {
    opacity: 0.7,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  itemEmoji: {
    fontSize: 22,
  },
  itemLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
    color: Colors.text,
    flex: 1,
  },
  itemRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  itemPrice: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 15,
    color: Colors.text,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.textMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  radioCircleSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.text,
  },
  tierNote: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
    paddingHorizontal: 4,
  },
  ratingSection: {
    alignItems: "center",
    paddingVertical: 20,
    gap: 6,
  },
  ratingTrophy: {
    fontSize: 32,
  },
  ratingTextRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  ratingScore: {
    fontFamily: "Inter_700Bold",
    fontSize: 36,
    color: Colors.gold,
  },
  ratingOutOf: {
    fontFamily: "Inter_500Medium",
    fontSize: 18,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  ratingCaption: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: Colors.textSecondary,
  },
  stars: {
    fontSize: 24,
    letterSpacing: 4,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: 8,
  },
  selectedSummary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  selectedEmoji: {
    fontSize: 18,
  },
  selectedLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: Colors.textSecondary,
    flex: 1,
  },
  selectedPrice: {
    fontFamily: "Inter_700Bold",
    fontSize: 15,
    color: Colors.text,
  },
  donateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  donateBtnDisabled: {
    backgroundColor: Colors.surfaceElevated,
    shadowOpacity: 0,
  },
  donateBtnPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },
  donateBtnText: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    color: Colors.text,
  },
  restoreBtn: {
    alignItems: "center",
    paddingVertical: 4,
  },
  restoreText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: Colors.primary,
  },
});
