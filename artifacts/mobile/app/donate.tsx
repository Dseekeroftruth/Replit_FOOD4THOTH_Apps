import React, { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useSubscription } from "@/lib/revenuecat";

type TierMeta = { emoji: string; desc: string; label: string; price: string; tier: "basic" | "vip" | "family" };

const TIER_BY_ID: Record<string, TierMeta> = {
  donation_coffee:      { emoji: "☕", desc: "Keep the dev caffeinated!",         label: "1 Good Coffee",                  price: "$4.99",  tier: "basic"  },
  donation_lunch:       { emoji: "🥙", desc: "A basic donation tier",              label: "1 Good Lunch",                   price: "$14.99", tier: "basic"  },
  donation_lunch_1599:  { emoji: "🥙", desc: "A basic donation tier",              label: "Good Lunch v2",                  price: "$15.99", tier: "basic"  },
  donation_dog_toy:     { emoji: "🐕", desc: "VIP Donor — no more donations asked",label: "1 Toy for my Dog",               price: "$19.99", tier: "vip"    },
  donation_book:        { emoji: "🐕", desc: "VIP Donor — no more donations asked",label: "1 Toy for my Dog",               price: "$19.99", tier: "vip"    },
  donation_meal:        { emoji: "🍲", desc: "Family VIP Donor tier",              label: "1 Healthy Family Meal",          price: "$49.99", tier: "family" },
  donation_musical_toy: { emoji: "🎵", desc: "Family VIP Donor tier",              label: "1 Musical Toy",                  price: "$59.99", tier: "family" },
  donation_toy:         { emoji: "🎵", desc: "Family VIP Donor tier",              label: "1 Musical Toy",                  price: "$59.99", tier: "family" },
  donation_value:       { emoji: "❤️", desc: "Full supporter — real app value",    label: "I Understand the Real App Value",price: "$99.99", tier: "family" },
};

const PRODUCT_ORDER: string[] = [
  "donation_coffee",
  "donation_lunch", "donation_lunch_1599",
  "donation_dog_toy", "donation_book",
  "donation_meal",
  "donation_musical_toy", "donation_toy",
  "donation_value",
];

function getTierMeta(pkg: any): TierMeta {
  const id = pkg?.product?.identifier ?? "";
  return (
    TIER_BY_ID[id] ?? {
      emoji: "💙",
      desc: "",
      label: pkg?.product?.title || id,
      price: pkg?.product?.priceString || "",
      tier: "basic",
    }
  );
}

function getAllPackages(offerings: any): any[] {
  if (!offerings) return [];
  const seen = new Set<string>();
  const out: any[] = [];

  const addPkg = (pkg: any) => {
    const id = pkg?.product?.identifier;
    if (id && !seen.has(id)) {
      seen.add(id);
      out.push(pkg);
    }
  };

  // Try current offering first
  for (const pkg of offerings.current?.availablePackages ?? []) addPkg(pkg);

  // Fall back to all offerings
  if (out.length === 0) {
    for (const offering of Object.values(offerings.all ?? {})) {
      for (const pkg of (offering as any).availablePackages ?? []) addPkg(pkg);
    }
  }

  // Sort by our defined product order
  out.sort((a, b) => {
    const ai = PRODUCT_ORDER.indexOf(a?.product?.identifier ?? "");
    const bi = PRODUCT_ORDER.indexOf(b?.product?.identifier ?? "");
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });

  return out;
}

type DonationModalProps = {
  visible: boolean;
  pkg: any;
  onConfirm: () => void;
  onCancel: () => void;
};

function DonationConfirmModal({ visible, pkg, onConfirm, onCancel }: DonationModalProps) {
  if (!pkg) return null;
  const meta = getTierMeta(pkg);
  const price = pkg?.product?.priceString || meta.price;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={modal.overlay}>
        <View style={modal.card}>
          <Text style={modal.emoji}>{meta.emoji}</Text>
          <Text style={modal.title}>Confirm Donation</Text>
          <Text style={modal.name}>{meta.label}</Text>
          <Text style={modal.price}>{price}</Text>
          <Text style={modal.desc}>{meta.desc}</Text>
          <Text style={modal.thankYou}>
            Thank you for supporting Glo-CALCULATO and FOOD4THOTH! 🌈
          </Text>
          <View style={modal.buttons}>
            <Pressable style={[modal.btn, modal.cancelBtn]} onPress={onCancel}>
              <Text style={modal.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable style={[modal.btn, modal.confirmBtn]} onPress={onConfirm}>
              <Text style={modal.confirmText}>Donate {price}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

type TierSectionProps = {
  title: string;
  icon: string;
  note?: string;
  packages: any[];
  selectedPkg: any;
  onSelect: (pkg: any) => void;
};

function TierSection({ title, icon, note, packages, selectedPkg, onSelect }: TierSectionProps) {
  if (packages.length === 0) return null;
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionIcon}>{icon}</Text>
        <Text style={styles.sectionLabel}>{title}</Text>
      </View>
      {note ? <Text style={styles.noteText}>{note}</Text> : null}
      <View style={styles.tierCard}>
        {packages.map((pkg: any, i: number) => {
          const meta = getTierMeta(pkg);
          const price = pkg?.product?.priceString || meta.price;
          const isSelected = selectedPkg?.product?.identifier === pkg.product?.identifier;
          return (
            <React.Fragment key={pkg.product.identifier}>
              {i > 0 && <View style={styles.divider} />}
              <Pressable style={styles.tierRow} onPress={() => onSelect(pkg)}>
                <Text style={styles.tierEmoji}>{meta.emoji}</Text>
                <Text style={styles.tierName}>{meta.label}</Text>
                <Text style={styles.tierPrice}>{price}</Text>
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                  {isSelected && <View style={styles.radioDot} />}
                </View>
              </Pressable>
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
}

export default function DonateScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    offerings,
    offeringsError,
    isLoading,
    isPurchasing,
    purchase,
    isSupporter,
    customerInfo,
    restore,
    isRestoring,
    refetchOfferings,
  } = useSubscription();

  const [selectedPkg, setSelectedPkg] = useState<any>(null);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const packages = getAllPackages(offerings);

  const basicPkgs  = packages.filter(p => TIER_BY_ID[p?.product?.identifier]?.tier === "basic");
  const vipPkgs    = packages.filter(p => TIER_BY_ID[p?.product?.identifier]?.tier === "vip");
  const familyPkgs = packages.filter(p => TIER_BY_ID[p?.product?.identifier]?.tier === "family");
  // Any packages not in our map go into basic as a catch-all
  const unknownPkgs = packages.filter(p => !TIER_BY_ID[p?.product?.identifier]);

  const handleSelect = (pkg: any) => {
    setSelectedPkg(pkg);
    setErrorMsg(null);
  };

  const handleDonatePress = () => {
    if (!selectedPkg) return;
    setConfirmVisible(true);
  };

  const handleConfirm = async () => {
    setConfirmVisible(false);
    try {
      await purchase(selectedPkg);
      const name = getTierMeta(selectedPkg).label;
      setSuccessMsg(`Thank you for donating "${name}"! You're now a Glo-CALCULATO supporter! 🌈`);
      setSelectedPkg(null);
    } catch (e: any) {
      if (!e?.userCancelled) {
        setErrorMsg("Purchase failed. Please try again.");
      }
    }
  };

  const handleRestore = async () => {
    try {
      await restore();
      setSuccessMsg("Purchases restored successfully!");
    } catch {
      setErrorMsg("Could not restore purchases. Please try again.");
    }
  };

  const activeDonations = customerInfo
    ? Object.values(customerInfo.entitlements.active).map((e) => (e as any).productIdentifier)
    : [];

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.closeBtn} onPress={() => router.back()}>
          <Text style={styles.closeTxt}>✕</Text>
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Donations</Text>
          <Text style={styles.headerSub}>Support the project</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Supporter badge */}
        {isSupporter && (
          <View style={styles.supporterBadge}>
            <Text style={styles.supporterMedal}>🏅</Text>
            <Text style={styles.supporterTitle}>V.I.P. Donor</Text>
            <Text style={styles.supporterDesc}>
              Thank you for supporting Glo-CALCULATO, which enables continuous updates and new features!
            </Text>
          </View>
        )}

        {/* Donation history */}
        {activeDonations.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>You donated</Text>
            <View style={styles.tierCard}>
              {activeDonations.map((id) => {
                const meta = TIER_BY_ID[id] ?? { emoji: "💙", label: id, desc: "", price: "", tier: "basic" };
                return (
                  <View key={id} style={styles.historyRow}>
                    <Text style={styles.historyEmoji}>{meta.emoji}</Text>
                    <Text style={styles.historyName}>{meta.label}</Text>
                  </View>
                );
              })}
            </View>
            <Text style={styles.thankYouLine}>Thank you!</Text>
          </View>
        )}

        {/* Feedback messages */}
        {successMsg && (
          <View style={styles.successBox}>
            <Text style={styles.successTxt}>{successMsg}</Text>
          </View>
        )}
        {errorMsg && (
          <View style={styles.errorBox}>
            <Text style={styles.errorTxt}>{errorMsg}</Text>
          </View>
        )}

        {/* Loading */}
        {isLoading && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color="#00ff99" size="large" />
            <Text style={styles.loadingTxt}>Loading donation options...</Text>
          </View>
        )}

        {/* Offerings load error */}
        {!isLoading && offeringsError && (
          <View style={styles.errorBox}>
            <Text style={styles.errorTxt}>
              Could not load donation options.{"\n"}
              {offeringsError.message || "Please check your connection and try again."}
            </Text>
            <Pressable style={styles.retryBtn} onPress={() => refetchOfferings()}>
              <Text style={styles.retryTxt}>Tap to retry</Text>
            </Pressable>
          </View>
        )}

        {/* Empty — no error but nothing came back */}
        {!isLoading && !offeringsError && packages.length === 0 && (
          <View style={styles.loadingBox}>
            <Text style={styles.loadingTxt}>No donation options found.{"\n"}Pull down to refresh or tap below.</Text>
            <Pressable style={styles.retryBtn} onPress={() => refetchOfferings()}>
              <Text style={styles.retryTxt}>Retry</Text>
            </Pressable>
          </View>
        )}

        {/* Products — grouped by tier */}
        {!isLoading && packages.length > 0 && (
          <>
            <TierSection
              title="Basic donations"
              icon="👍"
              packages={[...basicPkgs, ...unknownPkgs]}
              selectedPkg={selectedPkg}
              onSelect={handleSelect}
              note="Note: Donating the 2 basic donations entitles you to VIP donor status. Thank you for supporting FOOD4THOTH!"
            />
            <TierSection
              title="VIP Donor"
              icon="👤"
              packages={vipPkgs}
              selectedPkg={selectedPkg}
              onSelect={handleSelect}
            />
            <TierSection
              title="Family VIP Donor"
              icon="👨‍👩‍👧‍👦"
              packages={familyPkgs}
              selectedPkg={selectedPkg}
              onSelect={handleSelect}
            />

            {/* Rating */}
            <View style={styles.ratingBox}>
              <Text style={styles.ratingTitle}>🏆 4.9 <Text style={styles.ratingOf}>/5</Text></Text>
              <Text style={styles.ratingCount}>Join other happy supporters</Text>
              <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
            </View>
          </>
        )}

        {/* Restore */}
        <Pressable style={styles.restoreBtn} onPress={handleRestore} disabled={isRestoring}>
          <Text style={styles.restoreTxt}>
            {isRestoring ? "Restoring..." : "Restore previous donations"}
          </Text>
        </Pressable>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Sticky donate button */}
      {selectedPkg && (
        <View style={[styles.stickyBar, { paddingBottom: insets.bottom + 12 }]}>
          <Text style={styles.stickyPrice}>
            {selectedPkg.product?.priceString || getTierMeta(selectedPkg).price} — one time only
          </Text>
          <Pressable
            style={[styles.donateBtn, isPurchasing && styles.donateBtnDisabled]}
            onPress={handleDonatePress}
            disabled={isPurchasing}
          >
            {isPurchasing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.donateBtnTxt}>
                Donate: {getTierMeta(selectedPkg).label} {getTierMeta(selectedPkg).emoji}
              </Text>
            )}
          </Pressable>
          <Text style={styles.stickyNote}>
            🎁 Thank you for supporting FOOD4THOTH and Glo-CALCULATO
          </Text>
        </View>
      )}

      <DonationConfirmModal
        visible={confirmVisible}
        pkg={selectedPkg}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmVisible(false)}
      />
    </View>
  );
}

const modal = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 20,
    padding: 28,
    width: "100%",
    alignItems: "center",
  },
  emoji: { fontSize: 40, marginBottom: 8 },
  title: { color: "#fff", fontSize: 20, fontWeight: "700", marginBottom: 4 },
  name: { color: "#ccc", fontSize: 16, marginBottom: 2 },
  price: { color: "#00ff99", fontSize: 22, fontWeight: "700", marginBottom: 8 },
  desc: { color: "#888", fontSize: 13, textAlign: "center", marginBottom: 8 },
  thankYou: { color: "#aaa", fontSize: 12, textAlign: "center", marginBottom: 20 },
  buttons: { flexDirection: "row", gap: 12, width: "100%" },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  cancelBtn: { backgroundColor: "#333" },
  confirmBtn: { backgroundColor: "#0077ff" },
  cancelText: { color: "#aaa", fontWeight: "600" },
  confirmText: { color: "#fff", fontWeight: "700" },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#111" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#2a2a2a",
    alignItems: "center",
    justifyContent: "center",
  },
  closeTxt: { color: "#fff", fontSize: 16 },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  headerSub: { color: "#888", fontSize: 12, marginTop: 2 },
  scroll: { padding: 16 },
  supporterBadge: {
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#00ff99",
  },
  supporterMedal: { fontSize: 40, marginBottom: 8 },
  supporterTitle: { color: "#fff", fontSize: 22, fontWeight: "700", marginBottom: 6 },
  supporterDesc: { color: "#888", fontSize: 13, textAlign: "center", lineHeight: 20 },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8, gap: 6 },
  sectionIcon: { fontSize: 16 },
  sectionLabel: { color: "#aaa", fontSize: 14, fontWeight: "600" },
  tierCard: { backgroundColor: "#1e1e1e", borderRadius: 14, overflow: "hidden" },
  tierRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  tierEmoji: { fontSize: 20, width: 26 },
  tierName: { flex: 1, color: "#ddd", fontSize: 15 },
  tierPrice: { color: "#aaa", fontSize: 14, marginRight: 8 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#555",
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: { borderColor: "#0077ff", backgroundColor: "#0077ff" },
  radioDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#fff" },
  divider: { height: 1, backgroundColor: "#2a2a2a", marginLeft: 52 },
  noteText: { color: "#666", fontSize: 12, marginBottom: 8, lineHeight: 18 },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  historyEmoji: { fontSize: 20 },
  historyName: { color: "#ddd", fontSize: 15 },
  thankYouLine: { color: "#888", fontSize: 13, marginTop: 8 },
  successBox: {
    backgroundColor: "#0f2d1a",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#00ff99",
  },
  successTxt: { color: "#00ff99", fontSize: 14, textAlign: "center" },
  errorBox: {
    backgroundColor: "#2d0f0f",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ff4444",
  },
  errorTxt: { color: "#ff4444", fontSize: 14, textAlign: "center" },
  loadingBox: { alignItems: "center", paddingVertical: 40, gap: 12 },
  loadingTxt: { color: "#888", fontSize: 14, textAlign: "center", lineHeight: 22 },
  retryBtn: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#0077ff",
  },
  retryTxt: { color: "#0077ff", fontSize: 14, fontWeight: "600" },
  ratingBox: { alignItems: "center", paddingVertical: 24, gap: 4 },
  ratingTitle: { color: "#fff", fontSize: 28, fontWeight: "700" },
  ratingOf: { color: "#888", fontSize: 16 },
  ratingCount: { color: "#888", fontSize: 13 },
  stars: { fontSize: 24, marginTop: 4 },
  restoreBtn: { alignItems: "center", paddingVertical: 16 },
  restoreTxt: { color: "#0077ff", fontSize: 14 },
  stickyBar: {
    backgroundColor: "#1a1a1a",
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
    paddingHorizontal: 16,
    paddingTop: 12,
    alignItems: "center",
    gap: 6,
  },
  stickyPrice: { color: "#888", fontSize: 12 },
  donateBtn: {
    backgroundColor: "#0077ff",
    borderRadius: 50,
    paddingVertical: 16,
    width: "100%",
    alignItems: "center",
  },
  donateBtnDisabled: { opacity: 0.6 },
  donateBtnTxt: { color: "#fff", fontSize: 16, fontWeight: "700" },
  stickyNote: { color: "#666", fontSize: 11, textAlign: "center" },
});
