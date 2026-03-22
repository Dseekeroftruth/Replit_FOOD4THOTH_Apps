export interface MoonData {
  phase: string;
  emoji: string;
  lunarDay: number;
  illumination: number;
}

export interface SeasonData {
  season: string;
  emoji: string;
}

export interface CelestialData {
  moonPhase: string;
  moonEmoji: string;
  lunarDay: number;
  season: string;
  seasonEmoji: string;
}

const KNOWN_NEW_MOON = new Date("2000-01-06T18:14:00Z");
const SYNODIC_MONTH = 29.53058867;

export function getMoonData(date: Date = new Date()): MoonData {
  const elapsed =
    (date.getTime() - KNOWN_NEW_MOON.getTime()) / (1000 * 60 * 60 * 24);
  const lunarAge = ((elapsed % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const illumination =
    (1 - Math.cos((2 * Math.PI * lunarAge) / SYNODIC_MONTH)) / 2;

  let phase: string;
  let emoji: string;

  if (lunarAge < 1.84566) {
    phase = "New Moon";
    emoji = "🌑";
  } else if (lunarAge < 7.38264) {
    phase = "Waxing Crescent";
    emoji = "🌒";
  } else if (lunarAge < 9.2283) {
    phase = "First Quarter";
    emoji = "🌓";
  } else if (lunarAge < 14.76529) {
    phase = "Waxing Gibbous";
    emoji = "🌔";
  } else if (lunarAge < 16.61095) {
    phase = "Full Moon";
    emoji = "🌕";
  } else if (lunarAge < 22.14793) {
    phase = "Waning Gibbous";
    emoji = "🌖";
  } else if (lunarAge < 23.99359) {
    phase = "Last Quarter";
    emoji = "🌗";
  } else {
    phase = "Waning Crescent";
    emoji = "🌘";
  }

  return {
    phase,
    emoji,
    lunarDay: Math.floor(lunarAge) + 1,
    illumination: Math.round(illumination * 100),
  };
}

export function getSeasonData(date: Date = new Date()): SeasonData {
  const month = date.getMonth();
  if (month >= 2 && month <= 4) return { season: "Spring", emoji: "🌱" };
  if (month >= 5 && month <= 7) return { season: "Summer", emoji: "☀️" };
  if (month >= 8 && month <= 10) return { season: "Autumn", emoji: "🍂" };
  return { season: "Winter", emoji: "❄️" };
}

export function getCelestialData(date: Date = new Date()): CelestialData {
  const moon = getMoonData(date);
  const season = getSeasonData(date);
  return {
    moonPhase: moon.phase,
    moonEmoji: moon.emoji,
    lunarDay: moon.lunarDay,
    season: season.season,
    seasonEmoji: season.emoji,
  };
}

export function getDayOfWeek(date: Date = new Date()): string {
  return date.toLocaleDateString("en-US", { weekday: "long" });
}
