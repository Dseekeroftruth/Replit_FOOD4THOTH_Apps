import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet, Animated } from 'react-native';
import { useGameStore } from '../../game/gameState';
import { CHARACTERS } from '../../game/characters';
import { CharacterSprite } from '../sprites/MobileSprites';
import { playBloop } from '../../game/SoundEngine';

export default function DialogueBox() {
  const { activeDialogue, continueDialogue } = useGameStore();
  const slideY       = useRef(new Animated.Value(140)).current;
  const opacity      = useRef(new Animated.Value(0)).current;
  const portraitScale = useRef(new Animated.Value(0.8)).current;

  const state = useGameStore();

  useEffect(() => {
    if (activeDialogue) {
      Animated.parallel([
        Animated.spring(slideY, { toValue: 0, useNativeDriver: true, tension: 70, friction: 12 }),
        Animated.timing(opacity, { toValue: 1, duration: 280, useNativeDriver: true }),
        Animated.spring(portraitScale, { toValue: 1, useNativeDriver: true, tension: 90, friction: 14 }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideY, { toValue: 140, duration: 220, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
      portraitScale.setValue(0.8);
    }
  }, [!!activeDialogue]);

  if (!activeDialogue) return null;

  const char = CHARACTERS[activeDialogue.characterId];
  if (!char) return null;
  const node = char.dialogueNodes[activeDialogue.nodeId];
  if (!node) return null;

  const validChoices = node.choices.filter(c => !c.condition || c.condition(state));

  const handleChoice = (choice: typeof node.choices[0]) => {
    playBloop();
    if (choice.action) choice.action(state);
    continueDialogue(choice.nextNode);
  };

  const handleClose = () => {
    playBloop();
    continueDialogue(null);
  };

  return (
    <>
      <Pressable style={styles.backdrop} onPress={handleClose} />
      <Animated.View style={[styles.container, { transform: [{ translateY: slideY }], opacity, borderTopColor: char.color + '88' }]}>
      <View style={[styles.accentBar, { backgroundColor: char.color }]} />

      <View style={[styles.header, { borderBottomColor: char.color + '44' }]}>
        <Animated.View style={[styles.portraitBox, { borderColor: char.color, transform: [{ scale: portraitScale }] }]}>
          <View style={[styles.portraitGlow, { backgroundColor: char.color + '18' }]} />
          <CharacterSprite characterId={activeDialogue.characterId} size={50} />
        </Animated.View>
        <View style={styles.headerText}>
          <Text style={[styles.speakerName, { color: char.color }]}>{node.speaker}</Text>
          {char.subtitle && <Text style={styles.speakerSub}>{char.subtitle}</Text>}
        </View>
        <Pressable style={styles.closeBtn} onPress={handleClose}>
          <Text style={[styles.closeBtnText, { color: char.color }]}>✕</Text>
        </Pressable>
      </View>

      <View style={[styles.textBubble, { borderLeftColor: char.color + '66', borderBottomColor: '#FFFFFF11' }]}>
        <Text style={styles.dialogueText}>{node.text}</Text>
      </View>

      <ScrollView style={styles.choices} contentContainerStyle={styles.choicesList} keyboardShouldPersistTaps="always">
        {validChoices.map((c, i) => (
          <Pressable
            key={i}
            style={({ pressed }) => [
              styles.choiceBtn,
              { borderColor: char.color + '66', backgroundColor: pressed ? char.color + '1A' : 'rgba(255,255,255,0.03)' },
            ]}
            onPress={() => handleChoice(c)}
          >
            <Text style={[styles.choiceArrow, { color: char.color }]}>▶</Text>
            <Text style={[styles.choiceText, { color: char.color + 'EE' }]}>{c.text}</Text>
          </Pressable>
        ))}
        {validChoices.length === 0 && (
          <Pressable
            style={[styles.choiceBtn, { borderColor: char.color + '44' }]}
            onPress={handleClose}
          >
            <Text style={[styles.choiceArrow, { color: char.color }]}>▶</Text>
            <Text style={[styles.choiceText, { color: char.color + 'AA' }]}>[end conversation]</Text>
          </Pressable>
        )}
      </ScrollView>
    </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 99,
  },
  container: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(4,0,12,0.97)',
    borderTopWidth: 2,
    maxHeight: '58%',
    zIndex: 100,
    elevation: 100,
  },
  accentBar: { height: 2, width: '100%' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 12, paddingVertical: 10,
    borderBottomWidth: 1, gap: 10,
  },
  portraitBox: {
    width: 56, height: 60, borderWidth: 2, borderRadius: 4,
    backgroundColor: 'rgba(0,0,0,0.7)', overflow: 'hidden',
    alignItems: 'center', justifyContent: 'center',
  },
  portraitGlow: { ...StyleSheet.absoluteFillObject },
  headerText: { flex: 1 },
  speakerName: { fontFamily: 'SpaceMono_400Regular', fontSize: 16, letterSpacing: 1.5, marginBottom: 2 },
  speakerSub: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, color: '#FFFFFF44', letterSpacing: 0.5 },
  closeBtn: { padding: 8 },
  closeBtnText: { fontFamily: 'SpaceMono_400Regular', fontSize: 19 },
  textBubble: {
    padding: 14, borderBottomWidth: 1,
    borderLeftWidth: 3, marginLeft: 0,
  },
  dialogueText: { fontFamily: 'SpaceMono_400Regular', fontSize: 15, color: '#FFFFFFCC', lineHeight: 26 },
  choices: { maxHeight: 200 },
  choicesList: { padding: 10, gap: 6 },
  choiceBtn: {
    borderWidth: 1, paddingVertical: 12, paddingHorizontal: 12,
    flexDirection: 'row', gap: 8, alignItems: 'flex-start',
  },
  choiceArrow: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, marginTop: 1 },
  choiceText: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, letterSpacing: 0.3, flex: 1, lineHeight: 22 },
});
