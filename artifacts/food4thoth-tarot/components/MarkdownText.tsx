import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors from "@/constants/colors";

interface MarkdownTextProps {
  text: string;
  accentColor?: string;
}

function parseInline(text: string, accentColor: string, baseKey: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <Text key={`${baseKey}_b${i}`} style={[styles.bold, { color: accentColor }]}>
          {part.slice(2, -2)}
        </Text>
      );
    }
    return <Text key={`${baseKey}_t${i}`}>{part}</Text>;
  });
}

export function MarkdownText({ text, accentColor = Colors.gold }: MarkdownTextProps) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      elements.push(
        <Text key={i} style={[styles.h3, { color: accentColor }]}>
          {line.slice(4)}
        </Text>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <Text key={i} style={[styles.h2, { color: accentColor }]}>
          {line.slice(3)}
        </Text>
      );
    } else if (line.startsWith("# ")) {
      elements.push(
        <Text key={i} style={[styles.h1, { color: accentColor }]}>
          {line.slice(2)}
        </Text>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const content = line.replace(/^\d+\.\s/, "");
      const num = line.match(/^(\d+)\./)?.[1];
      elements.push(
        <View key={i} style={styles.listItem}>
          <Text style={[styles.listNum, { color: accentColor }]}>{num}.</Text>
          <Text style={styles.listText}>{parseInline(content, accentColor, String(i))}</Text>
        </View>
      );
    } else if (line.startsWith("   - ") || line.startsWith("- ")) {
      const content = line.replace(/^\s*-\s/, "");
      elements.push(
        <View key={i} style={styles.bulletItem}>
          <Text style={[styles.bullet, { color: accentColor }]}>•</Text>
          <Text style={styles.bulletText}>{parseInline(content, accentColor, String(i))}</Text>
        </View>
      );
    } else if (line.trim() === "") {
      elements.push(<View key={i} style={styles.spacer} />);
    } else {
      elements.push(
        <Text key={i} style={styles.body}>
          {parseInline(line, accentColor, String(i))}
        </Text>
      );
    }
    i++;
  }

  return <>{elements}</>;
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "Cinzel_700Bold",
    marginTop: 20,
    marginBottom: 8,
    lineHeight: 30,
  },
  h2: {
    fontSize: 18,
    fontWeight: "700",
    fontFamily: "Cinzel_700Bold",
    marginTop: 18,
    marginBottom: 6,
    lineHeight: 26,
  },
  h3: {
    fontSize: 15,
    fontWeight: "700",
    fontFamily: "Cinzel_700Bold",
    marginTop: 16,
    marginBottom: 4,
    lineHeight: 22,
  },
  body: {
    fontSize: 14,
    color: Colors.cream,
    lineHeight: 22,
    marginBottom: 4,
    opacity: 0.9,
  },
  bold: {
    fontWeight: "700",
  },
  listItem: {
    flexDirection: "row",
    marginBottom: 4,
    paddingLeft: 8,
    gap: 6,
  },
  listNum: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 22,
    minWidth: 24,
  },
  listText: {
    flex: 1,
    fontSize: 14,
    color: Colors.cream,
    lineHeight: 22,
    opacity: 0.9,
  },
  bulletItem: {
    flexDirection: "row",
    marginBottom: 4,
    paddingLeft: 16,
    gap: 6,
  },
  bullet: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "700",
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    color: Colors.cream,
    lineHeight: 22,
    opacity: 0.9,
  },
  spacer: {
    height: 6,
  },
});
