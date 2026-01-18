import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#FFFFFF",
    textSecondary: "#8888A0",
    buttonText: "#FFFFFF",
    tabIconDefault: "#8888A0",
    tabIconSelected: "#FF0066",
    link: "#FF0066",
    primary: "#FF0066",
    accent: "#00FFCC",
    success: "#00FF88",
    error: "#FF3366",
    backgroundRoot: "#0A0A0F",
    backgroundDefault: "#1A1A24",
    backgroundSecondary: "#252530",
    backgroundTertiary: "#303040",
  },
  dark: {
    text: "#FFFFFF",
    textSecondary: "#8888A0",
    buttonText: "#FFFFFF",
    tabIconDefault: "#8888A0",
    tabIconSelected: "#FF0066",
    link: "#FF0066",
    primary: "#FF0066",
    accent: "#00FFCC",
    success: "#00FF88",
    error: "#FF3366",
    backgroundRoot: "#0A0A0F",
    backgroundDefault: "#1A1A24",
    backgroundSecondary: "#252530",
    backgroundTertiary: "#303040",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
    fontFamily: "Montserrat_700Bold",
  },
  h2: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "700" as const,
    fontFamily: "Montserrat_700Bold",
  },
  h3: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
  h4: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "500" as const,
    fontFamily: "Montserrat_500Medium",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500" as const,
    fontFamily: "Montserrat_500Medium",
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600" as const,
    fontFamily: "Montserrat_600SemiBold",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "Montserrat_400Regular",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "Montserrat_400Regular",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "Montserrat, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "Montserrat, sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const PadColors = [
  "#FF0066",
  "#00FFCC",
  "#FF6600",
  "#00FF88",
  "#FF00CC",
  "#FFCC00",
  "#0066FF",
  "#FF3366",
  "#00CCFF",
  "#99FF00",
  "#CC00FF",
  "#FF9900",
];
