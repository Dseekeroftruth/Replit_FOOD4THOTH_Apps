import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#FFFFFF",
    textSecondary: "#A0A0B0",
    buttonText: "#0A0A14",
    tabIconDefault: "#687076",
    tabIconSelected: "#00FFFF",
    link: "#00FFFF",
    primary: "#00FFFF",
    accent: "#FF00FF",
    success: "#00FF41",
    error: "#FF0040",
    backgroundRoot: "#0A0A14",
    backgroundDefault: "#1A1A2E",
    backgroundSecondary: "#16213E",
    backgroundTertiary: "#252545",
    border: "#00FFFF",
  },
  dark: {
    text: "#FFFFFF",
    textSecondary: "#A0A0B0",
    buttonText: "#0A0A14",
    tabIconDefault: "#687076",
    tabIconSelected: "#00FFFF",
    link: "#00FFFF",
    primary: "#00FFFF",
    accent: "#FF00FF",
    success: "#00FF41",
    error: "#FF0040",
    backgroundRoot: "#0A0A14",
    backgroundDefault: "#1A1A2E",
    backgroundSecondary: "#16213E",
    backgroundTertiary: "#252545",
    border: "#00FFFF",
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
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  pixel: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: 12,
    lineHeight: 20,
  },
  pixelLarge: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: 18,
    lineHeight: 28,
  },
  pixelHuge: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: 24,
    lineHeight: 36,
  },
  pixelScore: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: 32,
    lineHeight: 44,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
    pixel: "PressStart2P_400Regular",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
    pixel: "PressStart2P_400Regular",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    pixel: "'Press Start 2P', monospace",
  },
});
