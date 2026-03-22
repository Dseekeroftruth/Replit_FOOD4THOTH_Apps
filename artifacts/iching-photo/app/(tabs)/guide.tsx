import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  UIManager,
  View,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { BackgroundArt } from "@/components/BackgroundArt";
import { useIChing } from "@/context/IChingContext";
import {
  getReminderSettings,
  scheduleDailyReminder,
  cancelDailyReminder,
} from "@/utils/notifications";
import { TypographyToggleButton } from "@/components/TypographyToggleButton";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const TRIGRAMS = [
  { symbol: "☰", name: "Qian", meaning: "Heaven · Creative force" },
  { symbol: "☷", name: "Kun", meaning: "Earth · Receptive force" },
  { symbol: "☳", name: "Zhen", meaning: "Thunder · Movement" },
  { symbol: "☴", name: "Xun", meaning: "Wind/Wood · Gentle penetration" },
  { symbol: "☵", name: "Kan", meaning: "Water · Danger, depth" },
  { symbol: "☲", name: "Li", meaning: "Fire · Clarity" },
  { symbol: "☶", name: "Gen", meaning: "Mountain · Stillness" },
  { symbol: "☱", name: "Dui", meaning: "Lake · Joy" },
];

const METHODS = [
  {
    icon: "refresh-cw" as const,
    title: "Coin Toss",
    color: "#C9A84C",
    body: `Tap "Cast All 6 Lines" for an instant, full hexagram. The app digitally tosses three coins six times — each toss determines one line from bottom to top.\n\nHeads = 3 pts · Tails = 2 pts\n• 6 (all tails) → Changing Yin ⚊\n• 7 → Stable Yang ━━━\n• 8 → Stable Yin ⚋\n• 9 (all heads) → Changing Yang ━━━`,
  },
  {
    icon: "edit-3" as const,
    title: "Manual Input",
    color: "#7B9EA8",
    body: `Switch to "Manual" mode and tap the coin area once per line to add each line individually. Choose from:\n\n• Open ⚋ — Yin (broken)\n• Closed ━━━ — Yang (solid)\n• Changing Open — Yin → Yang\n• Changing Closed — Yang → Yin\n\nMix manual and auto: add some lines by hand, let the app fill the rest. Useful when you have a partial reading or want deliberate control.`,
  },
  {
    icon: "aperture" as const,
    title: "Fractal Oracle",
    color: "#9B72CF",
    body: `Draw on the canvas by touching or clicking. Your strokes create generative fractal art — Flow Fields, Spirals, Trees, Julia Sets, Mandelbrot, Labyrinth, or Barnsley Fern.\n\nThe fractal's pixel color totals are summed, converted to base-8, and mapped to six line values. Mouse movement, touch pressure, and system time all influence the result — it almost never repeats.\n\nTap "Read Hexagram" to cast the hexagram from your artwork.`,
  },
  {
    icon: "camera" as const,
    title: "Photo Oracle",
    color: "#C97B4C",
    body: `Select any photo from your device. The app analyzes the image's base-64 color data — summing character codes across the entire file — to produce a deterministic hexagram that is unique to that specific image.\n\nEvery photo captures a moment in time. The color composition, brightness, and tonal values of your image become the oracle's voice. The same photo always yields the same hexagram.`,
  },
  {
    icon: "bookmark" as const,
    title: "Save & Revisit",
    color: "#4CAF7D",
    body: `After any hexagram is generated, tap "Save Reading" to store it. All readings are saved locally on your device.\n\nVisit the Readings tab to:\n• Browse all past readings\n• Filter by method (Coin, Manual, Fractal, Photo)\n• Search by hexagram name\n• Delete individual readings or clear all\n\nBuild a personal journal of insights over time and track how the oracle speaks to you across different moments.`,
  },
];

const STEPS = [
  {
    n: "1",
    title: "Prepare Your Space",
    body: "Find a quiet, calm place. Clear your mind and focus on the question or situation you seek guidance on. Formulate your question clearly — this frames your interpretation.",
  },
  {
    n: "2",
    title: "Choose Your Method",
    body: "Select Coin Toss for spontaneous randomness, Manual for deliberate control, Fractal for visual intuition, or Photo for capturing a personal moment's energy.",
  },
  {
    n: "3",
    title: "Cast the Hexagram",
    body: "Six lines are determined, each either Yin (broken ⚋) or Yang (solid ━━━), and optionally marked as Changing. Lines build from bottom to top, matching the traditional order.",
  },
  {
    n: "4",
    title: "Read the Primary Hexagram",
    body: "Look up the name, number, and description of the hexagram. This represents the current situation or the primary condition of your query.",
  },
  {
    n: "5",
    title: "Explore Changing Lines",
    body: "If any lines are changing (value 6 or 9), read their individual meanings. These lines reveal areas of transformation, tension, or movement within the situation.",
  },
  {
    n: "6",
    title: "Consult the Second Hexagram",
    body: "Changing lines flip to their opposites, generating a second hexagram. This represents the potential outcome, the future state, or where the energy is moving.",
  },
];

interface AccordionProps {
  title: string;
  icon: string;
  accent?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Accordion({ title, icon, accent, children, defaultOpen = false }: AccordionProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const [open, setOpen] = useState(defaultOpen);

  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen((v) => !v);
  };

  const col = accent ?? C.accent;

  return (
    <View style={[styles.accordion, { backgroundColor: C.surface, borderColor: C.border }]}>
      <Pressable style={styles.accordionHeader} onPress={toggle}>
        <View style={[styles.accordionIcon, { backgroundColor: col + "22" }]}>
          <Feather name={icon as any} size={16} color={col} />
        </View>
        <Text style={[styles.accordionTitle, { color: C.text }]}>{title}</Text>
        <Feather
          name={open ? "chevron-up" : "chevron-down"}
          size={16}
          color={C.textMuted}
        />
      </Pressable>
      {open && (
        <View style={[styles.accordionBody, { borderTopColor: C.border }]}>
          {children}
        </View>
      )}
    </View>
  );
}

function BodyText({ children }: { children: string }) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  return (
    <Text style={[styles.bodyText, { color: C.textSecondary }]}>{children}</Text>
  );
}

function BulletItem({ text, accent }: { text: string; accent?: string }) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  return (
    <View style={styles.bulletRow}>
      <View style={[styles.bullet, { backgroundColor: accent ?? C.accent }]} />
      <Text style={[styles.bulletText, { color: C.textSecondary }]}>{text}</Text>
    </View>
  );
}

function DailyReminderCard() {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const [enabled, setEnabled] = useState(false);
  const [hour, setHour] = useState(8);
  const [minute, setMinute] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (Platform.OS === "web") { setLoading(false); return; }
    getReminderSettings().then((s) => {
      setEnabled(s.enabled);
      setHour(s.hour);
      setMinute(s.minute);
      setLoading(false);
    });
  }, []);

  const handleToggle = async (val: boolean) => {
    setSaving(true);
    if (!val) {
      await cancelDailyReminder();
      setEnabled(false);
    } else {
      const ok = await scheduleDailyReminder(hour, minute);
      setEnabled(ok);
    }
    setSaving(false);
  };

  const handleSaveTime = async () => {
    if (!enabled) return;
    setSaving(true);
    await scheduleDailyReminder(hour, minute);
    setSaving(false);
  };

  const adjustHour = (delta: number) => setHour((h) => (h + delta + 24) % 24);
  const adjustMin = (delta: number) => setMinute((m) => (m + delta + 60) % 60);

  const ampm = hour < 12 ? "AM" : "PM";
  const h12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
  const timeStr = `${h12}:${String(minute).padStart(2, "0")} ${ampm}`;

  if (loading) {
    return <ActivityIndicator color={C.accent} style={{ marginVertical: 16 }} />;
  }

  if (Platform.OS === "web") {
    return (
      <Text style={{ color: C.textMuted, fontSize: 13, fontFamily: "Inter_400Regular", lineHeight: 20 }}>
        Daily reminders are available on iOS and Android. Install the app to enable this feature.
      </Text>
    );
  }

  return (
    <View style={reminderStyles.container}>
      <View style={reminderStyles.toggleRow}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[reminderStyles.toggleLabel, { color: C.text }]}>Daily Reminder</Text>
          <Text style={[reminderStyles.toggleSub, { color: C.textMuted }]}>
            {enabled ? `Scheduled at ${timeStr}` : "Off"}
          </Text>
        </View>
        <Switch
          value={enabled}
          onValueChange={handleToggle}
          trackColor={{ false: C.border, true: C.accent + "88" }}
          thumbColor={enabled ? C.accent : C.textMuted}
          disabled={saving}
        />
      </View>

      {enabled && (
        <View style={[reminderStyles.timePicker, { borderTopColor: C.border }]}>
          <Text style={[reminderStyles.timePickerLabel, { color: C.textMuted }]}>Reminder Time</Text>
          <View style={reminderStyles.timeRow}>
            <View style={reminderStyles.spinnerCol}>
              <Pressable onPress={() => adjustHour(1)} style={[reminderStyles.spinBtn, { borderColor: C.border }]} hitSlop={8}>
                <Feather name="chevron-up" size={16} color={C.accent} />
              </Pressable>
              <Text style={[reminderStyles.spinVal, { color: C.text }]}>{String(h12).padStart(2, "0")}</Text>
              <Pressable onPress={() => adjustHour(-1)} style={[reminderStyles.spinBtn, { borderColor: C.border }]} hitSlop={8}>
                <Feather name="chevron-down" size={16} color={C.accent} />
              </Pressable>
            </View>
            <Text style={[reminderStyles.colon, { color: C.accent }]}>:</Text>
            <View style={reminderStyles.spinnerCol}>
              <Pressable onPress={() => adjustMin(5)} style={[reminderStyles.spinBtn, { borderColor: C.border }]} hitSlop={8}>
                <Feather name="chevron-up" size={16} color={C.accent} />
              </Pressable>
              <Text style={[reminderStyles.spinVal, { color: C.text }]}>{String(minute).padStart(2, "0")}</Text>
              <Pressable onPress={() => adjustMin(-5)} style={[reminderStyles.spinBtn, { borderColor: C.border }]} hitSlop={8}>
                <Feather name="chevron-down" size={16} color={C.accent} />
              </Pressable>
            </View>
            <Text style={[reminderStyles.ampm, { color: C.textMuted }]}>{ampm}</Text>
          </View>
          <Pressable
            style={[reminderStyles.saveTimeBtn, { backgroundColor: C.accent }]}
            onPress={handleSaveTime}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color={C.background} size="small" />
            ) : (
              <Text style={[reminderStyles.saveTimeTxt, { color: C.background }]}>Save Time</Text>
            )}
          </Pressable>
        </View>
      )}
    </View>
  );
}

const reminderStyles = StyleSheet.create({
  container: { gap: 0 },
  toggleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  toggleLabel: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
  toggleSub: { fontFamily: "Inter_400Regular", fontSize: 13 },
  timePicker: { borderTopWidth: 1, paddingTop: 16, marginTop: 12, gap: 12 },
  timePickerLabel: { fontFamily: "Inter_500Medium", fontSize: 13, textTransform: "uppercase", letterSpacing: 0.8 },
  timeRow: { flexDirection: "row", alignItems: "center", gap: 10, justifyContent: "center" },
  spinnerCol: { alignItems: "center", gap: 6 },
  spinBtn: { borderWidth: 1, borderRadius: 8, padding: 6 },
  spinVal: { fontFamily: "Inter_700Bold", fontSize: 26, minWidth: 40, textAlign: "center" },
  colon: { fontFamily: "Inter_700Bold", fontSize: 28, marginBottom: 2 },
  ampm: { fontFamily: "Inter_600SemiBold", fontSize: 16, marginLeft: 4, alignSelf: "center" },
  saveTimeBtn: { paddingVertical: 12, borderRadius: 12, alignItems: "center" },
  saveTimeTxt: { fontFamily: "Inter_600SemiBold", fontSize: 15 },
});

function SoundToggleAccordion() {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { soundEnabled, setSoundEnabled } = useIChing();
  return (
    <Accordion title="Sound Effects" icon="volume-2" accent="#4CAF7D">
      <View style={{ gap: 12 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={{ fontFamily: "Inter_600SemiBold", fontSize: 15, color: C.text }}>
              Coin &amp; Yarrow Sounds
            </Text>
            <Text style={{ fontFamily: "Inter_400Regular", fontSize: 13, color: C.textMuted }}>
              {soundEnabled
                ? "Sounds play when coins are tossed or yarrow stalk animation starts"
                : "Sounds are muted"}
            </Text>
          </View>
          <Switch
            value={soundEnabled}
            onValueChange={setSoundEnabled}
            trackColor={{ false: C.border, true: "#4CAF7D88" }}
            thumbColor={soundEnabled ? "#4CAF7D" : C.textMuted}
          />
        </View>
        <BodyText>
          {`Synthesized audio plays via the Web Audio API — no audio files are downloaded. Coin toss produces a metallic ring; yarrow animation produces a soft paper-shuffle sound.\n\nThis setting is saved and restored when you reopen the app.`}
        </BodyText>
      </View>
    </Accordion>
  );
}

export default function GuideScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const isDark = (scheme ?? "dark") === "dark";

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const botPad = Platform.OS === "web" ? 34 : insets.bottom;

  return (
    <View style={[styles.root, { backgroundColor: C.background }]}>
      <BackgroundArt />
      <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: topPad + 16, paddingBottom: botPad + 100 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: C.accent }]}>Guide & About</Text>
      <Text style={[styles.subtitle, { color: C.textMuted }]}>
        Ancient wisdom · Modern divination
      </Text>

      {/* Hero banner */}
      <View style={[styles.hero, { backgroundColor: C.surface, borderColor: C.accent + "44" }]}>
        <Text style={[styles.heroSymbols, { color: C.accent }]}>☰ ☷ ☳ ☴ ☵ ☲ ☶ ☱</Text>
        <Text style={[styles.heroTitle, { color: C.text }]}>
          Food4Thoth I Ching Oracle
        </Text>
        <Text style={[styles.heroBody, { color: C.textSecondary }]}>
          A modern approach to the ancient Book of Changes — blending traditional coin
          divination with fractal generative art and personal photo analysis. Four paths,
          64 hexagrams, infinite insight.
        </Text>
      </View>

      {/* How to Use */}
      <Text style={[styles.sectionHeader, { color: C.textMuted }]}>HOW TO USE</Text>

      {METHODS.map((m) => (
        <Accordion key={m.title} title={m.title} icon={m.icon} accent={m.color}>
          <BodyText>{m.body}</BodyText>
        </Accordion>
      ))}

      {/* About I Ching */}
      <Text style={[styles.sectionHeader, { color: C.textMuted }]}>ABOUT I CHING</Text>

      <Accordion title="History & Origins" icon="book-open" defaultOpen>
        <BodyText>
          {`The I Ching (pronounced "yee jing"), also known as the Book of Changes, is one of the oldest Chinese classical texts, originating around 1000–750 BCE — though some components are believed to date back even further.\n\nIt is a deeply philosophical, spiritual, and divinatory work exploring the nature of change and the interaction of opposing yet complementary forces: Yin and Yang. The I Ching serves as both a manual of ancient wisdom and a living oracle, guiding reflection on life's constant movement.`}
        </BodyText>
        <BodyText>
          {`\nYin represents the receptive, passive, dark, and broken line ⚋\nYang represents the active, creative, light, and solid line ━━━\n\nCentral to the I Ching is the concept of change itself. Hexagrams and changing lines illustrate how situations transform, providing guidance for navigating life's uncertainties.`}
        </BodyText>
      </Accordion>

      <Accordion title="The 64 Hexagrams" icon="grid">
        <BodyText>
          {`The I Ching consists of 64 hexagrams — each composed of six stacked lines, either broken (Yin) or unbroken (Yang). These hexagrams symbolize different states of change, situations, and archetypal patterns of life.\n\nA hexagram is formed by stacking two trigrams. The lower trigram reflects the inner or foundational aspect; the upper reflects the outer or environmental aspect. Their interaction creates the full meaning.`}
        </BodyText>
      </Accordion>

      <Accordion title="The Eight Trigrams" icon="triangle">
        <BodyText>{"Each trigram represents a fundamental force of nature:\n"}</BodyText>
        <View style={styles.trigramGrid}>
          {TRIGRAMS.map((t) => (
            <View
              key={t.name}
              style={[styles.trigramCard, { backgroundColor: C.background, borderColor: C.border }]}
            >
              <Text style={[styles.trigramSymbol, { color: C.accent }]}>{t.symbol}</Text>
              <Text style={[styles.trigramName, { color: C.text }]}>{t.name}</Text>
              <Text style={[styles.trigramMeaning, { color: C.textMuted }]}>{t.meaning}</Text>
            </View>
          ))}
        </View>
      </Accordion>

      <Accordion title="Changing Lines" icon="git-branch">
        <BodyText>
          {`Changing lines are the dynamic heart of a reading. When a line has extreme value (6 = all tails, 9 = all heads), it is "changing" — it transforms to its opposite in a second hexagram.\n\n• A changing Yin (6) becomes Yang in the second hexagram\n• A changing Yang (9) becomes Yin in the second hexagram\n\nThe primary hexagram describes the present situation. The changing lines reveal the points of tension, movement, or insight. The secondary hexagram shows the potential transformation — where the energy is heading.`}
        </BodyText>
      </Accordion>

      {/* How to Read */}
      <Text style={[styles.sectionHeader, { color: C.textMuted }]}>READING GUIDE</Text>

      <Accordion title="Step-by-Step Reading" icon="list">
        {STEPS.map((s) => (
          <View key={s.n} style={styles.stepRow}>
            <View style={[styles.stepNum, { backgroundColor: C.accent }]}>
              <Text style={[styles.stepNumText, { color: C.background }]}>{s.n}</Text>
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[styles.stepTitle, { color: C.text }]}>{s.title}</Text>
              <Text style={[styles.bodyText, { color: C.textSecondary }]}>{s.body}</Text>
            </View>
          </View>
        ))}
      </Accordion>

      <Accordion title="Interpreting Your Reading" icon="compass">
        <BodyText>
          {`Approach the I Ching not as a predictive fortune-teller but as a philosophical mirror. It encourages introspection, offering perspectives you may not have considered.\n\n`}
        </BodyText>
        <BulletItem text="Primary Hexagram — The current situation or inner condition of your question." />
        <BulletItem text="Changing Lines — Areas of movement, tension, or transformation that deserve special attention." />
        <BulletItem text="Secondary Hexagram — The potential outcome or future direction once the changes unfold." />
        <BodyText>
          {`\nWhen doing an I Ching reading, approach it with an open mind. Allow its philosophical depth to guide your thoughts and actions. The I Ching is as much a tool for meditation as it is for divination.`}
        </BodyText>
      </Accordion>

      {/* Settings */}
      <Text style={[styles.sectionHeader, { color: C.textMuted }]}>SETTINGS</Text>

      <Accordion title="Typography Style" icon="type" accent="#C9A84C">
        <TypographyToggleButton />
      </Accordion>

      <SoundToggleAccordion />

      <Accordion title="Daily Reminder" icon="bell" accent="#7B9EA8">
        <DailyReminderCard />
      </Accordion>

      {/* About Food4Thoth */}
      <Text style={[styles.sectionHeader, { color: C.textMuted }]}>ABOUT</Text>

      <Accordion title="About Food4Thoth" icon="globe">
        <BodyText>
          {`Food4Thoth is a digital garden where ancient wisdom meets modern innovation — inspired by Thoth, the Egyptian deity of knowledge, writing, and creative intelligence.\n\nThe platform was created to celebrate art, mysticism, community, and curiosity. It brings together artists, mystics, and community builders in collaborative projects that span divination, generative art, interactive tools, and esoteric exploration.`}
        </BodyText>
        <View style={{ height: 12 }} />
        <BulletItem text="Creativity — A celebration of art, imagination, and innovation." accent="#C9A84C" />
        <BulletItem text="Exploration — Encouraging curiosity and the pursuit of knowledge." accent="#9B72CF" />
        <BulletItem text="Community — Building connections through shared wisdom and collaboration." accent="#4CAF7D" />
        <BulletItem text="Playfulness — Balancing deep inquiry with interactive, fun experiences." accent="#C97B4C" />
        <BulletItem text="Innovation — Bringing new dimensions to ancient practices through technology." accent="#7B9EA8" />
      </Accordion>

      <Accordion title="About This App" icon="smartphone">
        <BodyText>
          {`This app bridges the timeless wisdom of the I Ching with modern digital creativity. It was built to provide a deeply personal and immersive divination experience — whether you prefer the spontaneity of coin tosses, the deliberateness of manual input, the visual intuition of fractal art, or the intimate energy of personal photography.\n\nAll four methods resolve to the same 64-hexagram system, ensuring the traditional wisdom remains at the core regardless of how you generate your reading.`}
        </BodyText>
        <View style={{ height: 12 }} />
        <BulletItem text="Four divination methods — Coin, Manual, Fractal, Photo" />
        <BulletItem text="Full 64-hexagram library with names, descriptions, and changing lines" />
        <BulletItem text="Yarrow stalk ceremonial animation (toggleable)" />
        <BulletItem text="Persistent reading history stored on-device" />
        <BulletItem text="Dark & light mode with gold / parchment theme" />
        <BulletItem text="Seven fractal types: Flow Field, Spiral, Tree, Julia, Mandelbrot, Labyrinth, Fern" />
      </Accordion>

      {/* Native Platform Roadmap */}
      <Text style={[styles.sectionHeader, { color: C.textMuted }]}>PLATFORM ROADMAP</Text>

      <Accordion title="Native iOS Features (Planned)" icon="monitor" accent="#9B72CF">
        <BodyText>
          {`The following features require native iOS extensions outside the current Expo managed workflow. They are planned for a future native build:\n`}
        </BodyText>
        <BulletItem
          text="Home Screen Widget — Display today's hexagram, moon phase, and season at a glance without opening the app."
          accent="#9B72CF"
        />
        <BulletItem
          text="Apple Watch Companion — Cast a quick three-coin reading and read your hexagram from your wrist."
          accent="#7B9EA8"
        />
        <BulletItem
          text='Siri Shortcuts — Ask Siri "Cast my I Ching" to trigger a reading by voice and receive the hexagram name aloud.'
          accent="#C9A84C"
        />
        <BulletItem
          text="Live Activities — Show an active reading on the Dynamic Island and Lock Screen while consulting the oracle."
          accent="#4CAF7D"
        />
        <BodyText>
          {`\nThese features require a bare Expo workflow or native Xcode project with WidgetKit, WatchKit, App Intents, and ActivityKit frameworks. The architecture is designed for seamless integration when the native build is initiated.`}
        </BodyText>
      </Accordion>

      <Accordion title="Credits" icon="heart">
        <BodyText>
          {`Designed, coded, and curated by DeJahn under Artabillies & Food4Thoth.\n\nI Ching hexagram data drawn from the classical 64-hexagram tradition. Yarrow stalk animation artwork by Food4Thoth.\n\nThank you to all contributors and supporters who make this digital garden flourish.`}
        </BodyText>
        <View style={[styles.creditBox, { borderColor: C.border, backgroundColor: C.background }]}>
          <Text style={[styles.creditTitle, { color: C.accent }]}>Food4Thoth</Text>
          <Text style={[styles.creditSub, { color: C.textMuted }]}>
            food4thoth.com
          </Text>
          <Text style={[styles.creditYear, { color: C.textMuted }]}>
            © 2025 Food4Thoth · All rights reserved
          </Text>
        </View>
      </Accordion>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 20, gap: 12 },
  title: {
    fontSize: 30,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginTop: -6,
  },
  sectionHeader: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1.5,
    marginTop: 6,
    marginBottom: -4,
  },
  hero: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 10,
    alignItems: "center",
  },
  heroSymbols: {
    fontSize: 18,
    letterSpacing: 4,
    fontFamily: "Inter_400Regular",
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
    letterSpacing: -0.3,
  },
  heroBody: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    lineHeight: 22,
  },
  accordion: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  accordionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
  },
  accordionIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  accordionTitle: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  accordionBody: {
    padding: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    gap: 6,
  },
  bodyText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingVertical: 3,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    flexShrink: 0,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    lineHeight: 22,
  },
  trigramGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 4,
  },
  trigramCard: {
    width: "47%",
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    gap: 2,
  },
  trigramSymbol: {
    fontSize: 22,
  },
  trigramName: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  trigramMeaning: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    lineHeight: 17,
  },
  stepRow: {
    flexDirection: "row",
    gap: 14,
    paddingVertical: 8,
  },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    marginTop: 2,
  },
  stepNumText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  stepTitle: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  creditBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    alignItems: "center",
    gap: 4,
    marginTop: 10,
  },
  creditTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    letterSpacing: 1,
  },
  creditSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  creditYear: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
  },
});
