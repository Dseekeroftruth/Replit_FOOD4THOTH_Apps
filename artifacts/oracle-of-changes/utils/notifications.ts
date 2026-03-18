import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import hexagramTexts from "@/assets/hexagram-texts.json";
import hexagramsData from "@/assets/hexagrams.json";

const REMINDER_IDS_KEY = "oracle_reminder_ids";
const REMINDER_HOUR_KEY = "oracle_reminder_hour";
const REMINDER_MIN_KEY = "oracle_reminder_min";

const TEXTS = hexagramTexts as Record<string, { judgement: string; image: string }>;
const HEXAGRAMS = (hexagramsData as { hexagrams: { number: number; name: string }[] }).hexagrams;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === "granted") return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

function getDayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86400000);
}

function getHexagramForDay(date: Date): { number: number; name: string; judgement: string } {
  const dayNum = getDayOfYear(date);
  const hexNum = (dayNum % 64) + 1;
  const hex = HEXAGRAMS.find((h) => h.number === hexNum);
  const texts = TEXTS[String(hexNum)];
  const judgement = texts?.judgement ?? "The oracle awaits your question.";
  return {
    number: hexNum,
    name: hex?.name ?? `Hexagram ${hexNum}`,
    judgement,
  };
}

export async function scheduleDailyReminder(hour: number, minute: number): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const granted = await requestNotificationPermissions();
  if (!granted) return false;

  await cancelDailyReminder();

  const ids: string[] = [];
  const now = new Date();

  for (let dayOffset = 0; dayOffset <= 45; dayOffset++) {
    const date = new Date(now);
    date.setDate(date.getDate() + dayOffset);
    date.setHours(hour, minute, 0, 0);
    if (date.getTime() <= now.getTime()) continue;

    const { number, name, judgement } = getHexagramForDay(date);
    const shortBody =
      judgement.length > 110
        ? judgement.substring(0, 110).trimEnd() + "…"
        : judgement;

    try {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title: `Hexagram ${number}: ${name}`,
          body: shortBody,
          data: { hexagramNumber: number },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date,
        },
      });
      ids.push(id);
    } catch {}
  }

  await AsyncStorage.multiSet([
    [REMINDER_IDS_KEY, JSON.stringify(ids)],
    [REMINDER_HOUR_KEY, String(hour)],
    [REMINDER_MIN_KEY, String(minute)],
  ]);

  return ids.length > 0;
}

export async function cancelDailyReminder(): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    const raw = await AsyncStorage.getItem(REMINDER_IDS_KEY);
    if (raw) {
      const ids: string[] = JSON.parse(raw);
      await Promise.all(
        ids.map((id) =>
          Notifications.cancelScheduledNotificationAsync(id).catch(() => {})
        )
      );
    }
  } catch {}
  await AsyncStorage.multiRemove([REMINDER_IDS_KEY, REMINDER_HOUR_KEY, REMINDER_MIN_KEY]);
}

export async function getReminderSettings(): Promise<{
  enabled: boolean;
  hour: number;
  minute: number;
}> {
  const [[, idsRaw], [, hour], [, min]] = await AsyncStorage.multiGet([
    REMINDER_IDS_KEY,
    REMINDER_HOUR_KEY,
    REMINDER_MIN_KEY,
  ]);
  return {
    enabled: !!idsRaw && JSON.parse(idsRaw).length > 0,
    hour: idsRaw ? parseInt(hour ?? "8", 10) : 8,
    minute: idsRaw ? parseInt(min ?? "0", 10) : 0,
  };
}

export async function rescheduleIfNeeded(): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    const { enabled, hour, minute } = await getReminderSettings();
    if (!enabled) return;
    const raw = await AsyncStorage.getItem(REMINDER_IDS_KEY);
    const ids: string[] = raw ? JSON.parse(raw) : [];
    if (ids.length < 7) {
      await scheduleDailyReminder(hour, minute);
    }
  } catch {}
}
