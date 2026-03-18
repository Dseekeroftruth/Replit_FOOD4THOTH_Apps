import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Animated } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { CHARACTERS } from '../../game/characters';

export default function DialogueBox() {
  const { activeDialogue, continueDialogue, flags, inventory, karma, chaosLevel, weirdness } = useGameStore();
  const slideY = useRef(new Animated.Value(120)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const state = useGameStore();

  useEffect(() => {
    if (activeDialogue) {
      Animated.parallel([
        Animated.spring(slideY, { toValue: 0, useNativeDriver: true, tension: 80, friction: 12 }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideY, { toValue: 120, duration: 200, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [!!activeDialogue]);

  if (!activeDialogue) return null;

  const char = CHARACTERS[activeDialogue.characterId];
  if (!char) return null;
  const node = char.dialogueNodes[activeDialogue.nodeId];
  if (!node) return null;

  const validChoices = node.choices.filter(c => !c.condition || c.condition(state));

  const handleChoice = (choice: typeof node.choices[0]) => {
    if (choice.action) choice.action(state);
    continueDialogue(choice.nextNode);
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY: slideY }], opacity }]}>
      <View style={[styles.header, { borderBottomColor: char.color }]}>
        <Text style={[styles.speakerName, { color: char.color }]}>{node.speaker}</Text>
        {char.subtitle && <Text style={styles.speakerSub}>{char.subtitle}</Text>}
        <Pressable style={styles.closeBtn} onPress={() => continueDialogue(null)}>
          <Text style={[styles.closeBtnText, { color: char.color }]}>✕</Text>
        </Pressable>
      </View>

      <View style={styles.textBubble}>
        <Text style={styles.dialogueText}>{node.text}</Text>
      </View>

      <ScrollView style={styles.choices} contentContainerStyle={styles.choicesList}>
        {validChoices.map((c, i) => (
          <Pressable
            key={i}
            style={({ pressed }) => [styles.choiceBtn, { borderColor: char.color + '88' }, pressed && styles.choicePressed]}
            onPress={() => handleChoice(c)}
          >
            <Text style={[styles.choiceText, { color: char.color }]}>▶ {c.text}</Text>
          </Pressable>
        ))}
        {validChoices.length === 0 && (
          <Pressable style={[styles.choiceBtn, { borderColor: char.color + '88' }]} onPress={() => continueDialogue(null)}>
            <Text style={[styles.choiceText, { color: char.color }]}>▶ [end conversation]</Text>
          </Pressable>
        )}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.95)',
    borderTopWidth: 1, borderTopColor: '#FF00FF44',
    maxHeight: '55%',
  },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 1, gap: 8 },
  speakerName: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, letterSpacing: 1, flex: 1 },
  speakerSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 8, color: '#FFFFFF44' },
  closeBtn: { padding: 4 },
  closeBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 13 },
  textBubble: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#FFFFFF11' },
  dialogueText: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFFCC', lineHeight: 18 },
  choices: { maxHeight: 160 },
  choicesList: { padding: 10, gap: 6 },
  choiceBtn: { borderWidth: 1, paddingVertical: 10, paddingHorizontal: 14, backgroundColor: 'rgba(255,255,255,0.04)' },
  choicePressed: { backgroundColor: 'rgba(255,255,255,0.1)' },
  choiceText: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5 },
});
