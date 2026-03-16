import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useSubscription } from "@/lib/revenuecat";
import Colors from "@/constants/colors";
import type { PurchasesPackage } from "react-native-purchases";

const C = Colors.dark;

const TIER_META: Record<string, { emoji: string; category: string; categoryEmoji: string }> = {
  donation_coffee_pkg:       { emoji: "☕", category: "Basic donations",    categoryEmoji: "👍" },
  donation_lunch_pkg:        { emoji: "🥗", category: "Basic donations",    categoryEmoji: "👍" },
  donation_dog_toy_pkg:      { emoji: "🐕", category: "VIP Donor",          categoryEmoji: "👤" },
  donation_family_meal_pkg:  { emoji: "🍲", category: "Family VIP Donor",   categoryEmoji: "👨‍👩‍👧‍👦" },
  donation_musical_toy_pkg:  { emoji: "🎵", category: "Family VIP Donor",   categoryEmoji: "👨‍👩‍👧‍👦" },
  donation_real_value_pkg:   { emoji: "❤️", category: "Family VIP Donor",   categoryEmoji: "👨‍👩‍👧‍👦" },
};

const CATEGORY_ORDER = ["Basic donations", "VIP Donor", "Family VIP Donor"];

const BASIC_NOTE = "Note: Donating the 2 basic donations entitles you to VIP donor status. Thank you for supporting Arp Synth Seq!";

function ConfirmModal({
  pkg,
  onConfirm,
  onCancel,
}: {
  pkg: PurchasesPackage;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const meta = TIER_META[pkg.identifier] ?? { emoji: "💛", category: "", categoryEmoji: "" };
  return (
    <Modal transparent animationType="fade" visible onRequestClose={onCancel}>
      <View style={styles.modalBackdrop}>
        <View style={styles.confirmCard}>
          <Text style={styles.confirmEmoji}>{meta.emoji}</Text>
          <Text style={styles.confirmTitle}>{pkg.product.title}</Text>
          <Text style={styles.confirmPrice}>{pkg.product.priceString}</Text>
          <Text style={styles.confirmSub}>
            This is a one-time donation to support Arp Synth Sequencer. Thank you! 🙏
          </Text>
          <View style={styles.confirmButtons}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
              <Text style={styles.confirmBtnText}>Donate {pkg.product.priceString}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default function DonateScreen() {
  const insets = useSafeAreaInsets();
  const { offerings, isLoading, isDonor, purchase, restore, isPurchasing, isRestoring } = useSubscription();

  const [pendingPkg, setPendingPkg] = useState<PurchasesPackage | null>(null);
  const [lastPurchased, setLastPurchased] = useState<string | null>(null);

  const allPackages: PurchasesPackage[] = offerings?.current?.availablePackages ?? [];

  const byCategory = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    categoryEmoji: TIER_META[allPackages.find((p) => TIER_META[p.identifier]?.category === cat)?.identifier ?? ""]?.categoryEmoji ?? "💛",
    packages: allPackages.filter((p) => TIER_META[p.identifier]?.category === cat),
  })).filter((g) => g.packages.length > 0);

  async function handleSelect(pkg: PurchasesPackage) {
    if (isPurchasing) return;
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    setPendingPkg(pkg);
  }

  async function handleConfirmPurchase() {
    if (!pendingPkg) return;
    const pkg = pendingPkg;
    setPendingPkg(null);
    try {
      await purchase(pkg);
      setLastPurchased(pkg.identifier);
      if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (err: any) {
      if (err?.userCancelled) return;
      Alert.alert("Purchase failed", err?.message ?? "Something went wrong. Please try again.");
    }
  }

  async function handleRestore() {
    try {
      await restore();
      Alert.alert("Restored", "Your past donations have been restored. Thank you!");
    } catch {
      Alert.alert("Restore failed", "Could not restore previous donations.");
    }
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Donations</Text>
        <Text style={styles.headerSub}>Support the project</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Donor badge */}
        {isDonor && (
          <View style={styles.donorBadge}>
            <MaterialCommunityIcons name="star-circle" size={20} color={C.gold} />
            <Text style={styles.donorBadgeText}>You're a valued donor — thank you! 🙏</Text>
          </View>
        )}

        {/* Loading */}
        {isLoading && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color={C.tintLight} size="large" />
            <Text style={styles.loadingText}>Loading donation options…</Text>
          </View>
        )}

        {/* Empty */}
        {!isLoading && allPackages.length === 0 && (
          <View style={styles.emptyBox}>
            <Feather name="alert-circle" size={40} color={C.textSecondary} />
            <Text style={styles.emptyTitle}>Donations unavailable</Text>
            <Text style={styles.emptySub}>Please check your connection and try again.</Text>
          </View>
        )}

        {/* Tiers */}
        {byCategory.map(({ category, categoryEmoji, packages }) => (
          <View key={category} style={styles.group}>
            <View style={styles.categoryRow}>
              <Text style={styles.categoryEmoji}>{categoryEmoji}</Text>
              <Text style={styles.categoryLabel}>{category}</Text>
            </View>

            <View style={styles.tierCard}>
              {packages.map((pkg, idx) => {
                const meta = TIER_META[pkg.identifier];
                const isSelected = lastPurchased === pkg.identifier;
                const isLast = idx === packages.length - 1;
                return (
                  <React.Fragment key={pkg.identifier}>
                    <Pressable
                      style={({ pressed }) => [
                        styles.tierRow,
                        isSelected && styles.tierRowSelected,
                        pressed && styles.tierRowPressed,
                      ]}
                      onPress={() => handleSelect(pkg)}
                      disabled={!!isPurchasing}
                    >
                      <Text style={styles.tierEmoji}>{meta?.emoji ?? "💛"}</Text>
                      <Text style={styles.tierLabel}>{pkg.product.title || pkg.product.description}</Text>
                      <Text style={styles.tierPrice}>
                        {isPurchasing && pendingPkg === null && isSelected
                          ? "…"
                          : pkg.product.priceString}
                      </Text>
                      <View style={[styles.radio, isSelected && styles.radioSelected]} />
                    </Pressable>
                    {!isLast && <View style={styles.tierDivider} />}
                  </React.Fragment>
                );
              })}
            </View>

            {category === "Basic donations" && (
              <Text style={styles.groupNote}>{BASIC_NOTE}</Text>
            )}
          </View>
        ))}

        {/* Rating */}
        {!isLoading && allPackages.length > 0 && (
          <View style={styles.ratingBox}>
            <Text style={styles.trophyText}>🏆</Text>
            <Text style={styles.ratingScore}>4.9</Text>
            <Text style={styles.ratingMax}>/5</Text>
            <Text style={styles.ratingSub}>Join other happy supporters</Text>
            <Text style={styles.stars}>★★★★★</Text>
          </View>
        )}

        {/* Restore */}
        <TouchableOpacity style={styles.restoreBtn} onPress={handleRestore} disabled={isRestoring}>
          {isRestoring ? (
            <ActivityIndicator size="small" color={C.tintLight} />
          ) : (
            <Text style={styles.restoreText}>Restore previous donations</Text>
          )}
        </TouchableOpacity>

        {/* Store badges */}
        <View style={styles.badgeRow}>
          <View style={[styles.badge, styles.badgeApple]}>
            <Feather name="smartphone" size={12} color="#ddd" />
            <Text style={styles.badgeTextApple}> Apple IAP</Text>
          </View>
          <View style={[styles.badge, styles.badgeGoogle]}>
            <MaterialCommunityIcons name="google-play" size={12} color="#7fb3f5" />
            <Text style={styles.badgeTextGoogle}> Google Play</Text>
          </View>
        </View>
      </ScrollView>

      {/* Purchase confirm modal */}
      {pendingPkg && (
        <ConfirmModal
          pkg={pendingPkg}
          onConfirm={handleConfirmPurchase}
          onCancel={() => setPendingPkg(null)}
        />
      )}

      {/* Purchasing overlay */}
      {isPurchasing && (
        <View style={styles.purchasingOverlay}>
          <ActivityIndicator size="large" color={C.tintLight} />
          <Text style={styles.purchasingText}>Processing donation…</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.background },

  header: {
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    backgroundColor: C.surface,
  },
  headerTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 22,
    color: C.text,
    letterSpacing: -0.4,
  },
  headerSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    marginTop: 2,
  },

  scroll: { flex: 1 },
  scrollContent: { paddingTop: 20, paddingHorizontal: 20 },

  donorBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(240,192,64,0.1)",
    borderWidth: 1,
    borderColor: "rgba(240,192,64,0.25)",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
  },
  donorBadgeText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
    color: C.gold,
    flex: 1,
  },

  loadingBox: { alignItems: "center", paddingVertical: 60, gap: 16 },
  loadingText: { fontFamily: "Inter_400Regular", fontSize: 14, color: C.textSecondary },

  emptyBox: { alignItems: "center", paddingVertical: 60, gap: 10 },
  emptyTitle: { fontFamily: "Inter_600SemiBold", fontSize: 18, color: C.text },
  emptySub: { fontFamily: "Inter_400Regular", fontSize: 13, color: C.textSecondary, textAlign: "center" },

  group: { marginBottom: 24 },
  categoryRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  categoryEmoji: { fontSize: 14 },
  categoryLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 12,
    color: C.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  tierCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    overflow: "hidden",
  },
  tierRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  tierRowSelected: { backgroundColor: "rgba(123,94,167,0.18)" },
  tierRowPressed: { backgroundColor: "rgba(255,255,255,0.05)" },
  tierEmoji: { fontSize: 18, width: 26, textAlign: "center" },
  tierLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 15,
    color: C.text,
    flex: 1,
  },
  tierPrice: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: C.textSecondary,
    minWidth: 50,
    textAlign: "right",
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
  },
  radioSelected: {
    borderColor: C.tintLight,
    backgroundColor: C.tintLight,
  },
  tierDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.06)",
    marginLeft: 54,
  },

  groupNote: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    marginTop: 8,
    lineHeight: 17,
  },

  ratingBox: { alignItems: "center", paddingVertical: 20 },
  trophyText: { fontSize: 28 },
  ratingScore: {
    fontFamily: "Inter_700Bold",
    fontSize: 36,
    color: C.gold,
    marginTop: 4,
  },
  ratingMax: {
    fontFamily: "Inter_400Regular",
    fontSize: 16,
    color: C.textSecondary,
  },
  ratingSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    marginTop: 4,
  },
  stars: {
    fontSize: 22,
    color: C.gold,
    letterSpacing: 4,
    marginTop: 4,
  },

  restoreBtn: {
    alignItems: "center",
    paddingVertical: 14,
    minHeight: 44,
    justifyContent: "center",
  },
  restoreText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    color: C.tintLight,
    textDecorationLine: "underline",
  },

  badgeRow: { flexDirection: "row", justifyContent: "center", gap: 10, marginTop: 4 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeApple: {
    backgroundColor: "rgba(0,0,0,0.4)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  badgeGoogle: {
    backgroundColor: "rgba(66,133,244,0.12)",
    borderWidth: 1,
    borderColor: "rgba(66,133,244,0.3)",
  },
  badgeTextApple: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: "#ddd" },
  badgeTextGoogle: { fontFamily: "Inter_600SemiBold", fontSize: 11, color: "#7fb3f5" },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  confirmCard: {
    backgroundColor: C.surfaceRaised,
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    width: "100%",
    maxWidth: 340,
    borderWidth: 1,
    borderColor: C.border,
    gap: 8,
  },
  confirmEmoji: { fontSize: 44, marginBottom: 4 },
  confirmTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 18,
    color: C.text,
    textAlign: "center",
  },
  confirmPrice: {
    fontFamily: "Inter_700Bold",
    fontSize: 28,
    color: C.tintLight,
  },
  confirmSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    textAlign: "center",
    lineHeight: 19,
    marginTop: 4,
  },
  confirmButtons: { flexDirection: "row", gap: 10, marginTop: 12, width: "100%" },
  cancelBtn: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelText: { fontFamily: "Inter_500Medium", fontSize: 15, color: C.text },
  confirmBtn: {
    flex: 2,
    backgroundColor: C.tint,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  confirmBtnText: { fontFamily: "Inter_700Bold", fontSize: 15, color: "#fff" },

  purchasingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  purchasingText: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    color: C.text,
  },
});
