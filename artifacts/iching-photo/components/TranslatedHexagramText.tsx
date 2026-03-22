import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useColorScheme } from "react-native";
import Colors from "@/constants/colors";
import { useIChing } from "@/context/IChingContext";
import { useTranslation } from "@/context/TranslationContext";
import { useTypography } from "@/context/TypographyContext";

interface TranslatedHexagramTextProps {
  hexagramNumber: number;
  fallbackJudgement?: string;
  fallbackImage?: string;
}

export function TranslatedHexagramText({
  hexagramNumber,
  fallbackJudgement,
  fallbackImage,
}: TranslatedHexagramTextProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const { findHexagramByNumber } = useIChing();
  const { activeTranslation, translationInfo } = useTranslation();
  const { T } = useTypography();

  const hex = findHexagramByNumber(hexagramNumber);
  const t = hex?.translations?.[activeTranslation];

  const judgement = t?.judgement ?? fallbackJudgement;
  const image = t?.image ?? fallbackImage;

  if (!judgement && !image) return null;

  return (
    <View style={styles.container}>
      <View style={[styles.attributionRow, { borderColor: C.border }]}>
        <Text style={[styles.attribution, { color: C.textMuted }]}>
          {translationInfo.label} · {translationInfo.author}, {translationInfo.year}
        </Text>
      </View>

      {judgement ? (
        <View style={[styles.section, { borderTopColor: C.border }]}>
          <Text style={[styles.sectionLabel, { color: C.accent }, T.sectionLabel]}>
            Judgement
          </Text>
          <Text style={[styles.oracleText, { color: C.textSecondary }, T.oracleText]}>
            {judgement}
          </Text>
        </View>
      ) : null}

      {image ? (
        <View style={[styles.section, { borderTopColor: C.border }]}>
          <Text style={[styles.sectionLabel, { color: C.accent }, T.sectionLabel]}>
            The Image
          </Text>
          <Text style={[styles.oracleText, { color: C.textSecondary }, T.oracleText]}>
            {image}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 0,
  },
  attributionRow: {
    borderRadius: 0,
    marginBottom: 2,
  },
  attribution: {
    fontSize: 10,
    fontWeight: "500",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 4,
    marginTop: 12,
  },
  section: {
    borderTopWidth: 1,
    paddingTop: 14,
    marginTop: 0,
    gap: 8,
    paddingBottom: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  oracleText: {
    fontSize: 15,
    lineHeight: 24,
    fontStyle: "italic",
  },
});
