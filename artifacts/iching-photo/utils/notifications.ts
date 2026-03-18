import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const REMINDER_ID_KEY = "iching_reminder_id";
const REMINDER_HOUR_KEY = "iching_reminder_hour";
const REMINDER_MIN_KEY = "iching_reminder_min";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === "granted") return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === "granted";
}

export async function scheduleDailyReminder(
  hour: number,
  minute: number
): Promise<boolean> {
  if (Platform.OS === "web") return false;
  const granted = await requestNotificationPermissions();
  if (!granted) return false;

  await cancelDailyReminder();

  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "I Ching Oracle",
      body: "Your daily reading awaits. 🌿 Consult the Book of Changes.",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });

  await AsyncStorage.multiSet([
    [REMINDER_ID_KEY, id],
    [REMINDER_HOUR_KEY, String(hour)],
    [REMINDER_MIN_KEY, String(minute)],
  ]);
  return true;
}

export async function cancelDailyReminder(): Promise<void> {
  if (Platform.OS === "web") return;
  const id = await AsyncStorage.getItem(REMINDER_ID_KEY);
  if (id) {
    await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
    await AsyncStorage.multiRemove([REMINDER_ID_KEY, REMINDER_HOUR_KEY, REMINDER_MIN_KEY]);
  }
}

export async function getReminderSettings(): Promise<{
  enabled: boolean;
  hour: number;
  minute: number;
}> {
  const [id, hour, min] = await AsyncStorage.multiGet([
    REMINDER_ID_KEY,
    REMINDER_HOUR_KEY,
    REMINDER_MIN_KEY,
  ]);
  return {
    enabled: !!id[1],
    hour: id[1] ? parseInt(hour[1] ?? "8", 10) : 8,
    minute: id[1] ? parseInt(min[1] ?? "0", 10) : 0,
  };
}
