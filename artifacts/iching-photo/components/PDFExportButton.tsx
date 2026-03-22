import React, { useState } from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from "react-native";
import { useColorScheme } from "react-native";
import Colors from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { Reading } from "@/context/IChingContext";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

interface PDFExportButtonProps {
  readings: Reading[];
  label?: string;
}

function readingToHTML(r: Reading): string {
  const date = new Date(r.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const method = { coin: "Coin Toss", manual: "Manual Input", fractal: "Fractal Oracle", photo: "Photo Oracle" }[r.method] ?? r.method;
  const celestial = [
    r.moonEmoji && r.moonPhase ? `${r.moonEmoji} ${r.moonPhase}` : null,
    r.seasonEmoji && r.season ? `${r.seasonEmoji} ${r.season}` : null,
  ]
    .filter(Boolean)
    .join("  ·  ");

  const changingLinesHTML = r.primaryHexagram.changingLines.length > 0
    ? `<div class="section-title">Changing Lines</div>
       ${r.primaryHexagram.changingLines
         .map((cl) => `<p class="line-text"><strong>Line ${cl.line}:</strong> ${cl.meaning}</p>`)
         .join("")}`
    : "";

  const changedHTML = r.changedHexagram
    ? `<div class="section-title">Transforms To</div>
       <p class="transform"><strong>${r.changedHexagram.number}. ${r.changedHexagram.name}</strong><br/>${r.changedHexagram.description}</p>
       ${r.changedHexagram.judgement ? `<p class="oracle-text italic">${r.changedHexagram.judgement}</p>` : ""}`
    : "";

  const noteHTML = r.note
    ? `<div class="section-title">Personal Note</div><p class="note-text">"${r.note}"</p>`
    : "";

  return `
    <div class="reading">
      <div class="reading-header">
        <div class="hex-number">Hexagram ${r.primaryHexagram.number}</div>
        <div class="hex-name">${r.primaryHexagram.name}</div>
        <div class="reading-meta">${date}  ·  ${method}${celestial ? "  ·  " + celestial : ""}</div>
      </div>
      <p class="description">${r.primaryHexagram.description}</p>
      ${r.primaryHexagram.judgement ? `<div class="section-title">Judgement</div><p class="oracle-text italic">${r.primaryHexagram.judgement}</p>` : ""}
      ${r.primaryHexagram.image ? `<div class="section-title">The Image</div><p class="oracle-text italic">${r.primaryHexagram.image}</p>` : ""}
      ${changingLinesHTML}
      ${changedHTML}
      ${noteHTML}
    </div>
  `;
}

function buildHTML(readings: Reading[]): string {
  const readingsHTML = readings.map(readingToHTML).join('<div class="divider"></div>');
  const generatedDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Georgia', serif; background: #0a0a0a; color: #e8e0d0; padding: 40px; max-width: 720px; margin: 0 auto; }
  h1 { font-size: 28px; color: #c9a84c; letter-spacing: 1px; margin-bottom: 6px; }
  .subtitle { color: #7a6a50; font-size: 13px; margin-bottom: 40px; letter-spacing: 0.5px; }
  .reading { margin-bottom: 32px; }
  .reading-header { margin-bottom: 14px; }
  .hex-number { font-size: 12px; color: #7a6a50; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 4px; }
  .hex-name { font-size: 22px; color: #c9a84c; font-weight: bold; letter-spacing: 0.5px; margin-bottom: 6px; }
  .reading-meta { font-size: 11px; color: #5a4a30; }
  .description { font-size: 14px; color: #b8a898; line-height: 1.7; margin-bottom: 14px; }
  .section-title { font-size: 10px; color: #7a6a50; text-transform: uppercase; letter-spacing: 2px; margin-top: 14px; margin-bottom: 6px; }
  .oracle-text { font-size: 14px; color: #c8baa8; line-height: 1.75; }
  .italic { font-style: italic; }
  .line-text { font-size: 13px; color: #b0a090; line-height: 1.6; margin-bottom: 6px; }
  .transform { font-size: 14px; color: #c0b0a0; line-height: 1.6; }
  .note-text { font-size: 14px; color: #9a8a7a; line-height: 1.7; font-style: italic; }
  .divider { border-top: 1px solid #2a2018; margin: 30px 0; }
  .footer { font-size: 11px; color: #3a3028; text-align: center; margin-top: 60px; border-top: 1px solid #1a1810; padding-top: 20px; }
</style>
</head>
<body>
  <h1>I Ching Oracle Journal</h1>
  <div class="subtitle">Food4Thoth  ·  ${readings.length} Reading${readings.length !== 1 ? "s" : ""}  ·  Generated ${generatedDate}</div>
  ${readingsHTML}
  <div class="footer">Food4Thoth I Ching Oracle — Personal Reading Journal</div>
</body>
</html>
  `;
}

export function PDFExportButton({ readings, label = "Export Journal PDF" }: PDFExportButtonProps) {
  const scheme = useColorScheme();
  const C = Colors[scheme ?? "dark"];
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    if (readings.length === 0) {
      Alert.alert("No Readings", "Save some readings first before exporting.");
      return;
    }

    try {
      setLoading(true);
      const html = buildHTML(readings);

      if (Platform.OS === "web") {
        const win = window.open("", "_blank");
        if (win) {
          win.document.write(html);
          win.document.close();
          setTimeout(() => win.print(), 300);
        }
        return;
      }

      const { uri } = await Print.printToFileAsync({ html, base64: false });
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: "application/pdf",
          dialogTitle: "Export Reading Journal",
          UTI: "com.adobe.pdf",
        });
      } else {
        await Print.printAsync({ uri });
      }
    } catch (e) {
      Alert.alert("Export Failed", "Could not generate the PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Pressable
      style={[styles.btn, { backgroundColor: C.surface, borderColor: C.border }]}
      onPress={handleExport}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color={C.accent} />
      ) : (
        <Feather name="file-text" size={15} color={C.accent} />
      )}
      <Text style={[styles.label, { color: C.accent }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
});
