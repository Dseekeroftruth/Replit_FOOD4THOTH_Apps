import React, { useEffect, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useGameStore } from '../game/gameState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ENDINGS: Record<string, { title: string; subtitle: string; text: string; color: string; gradient: string[] }> = {
  'transcendent': {
    title: 'THE COMPLETE BROADCAST',
    subtitle: 'The Best Ending',
    color: '#FFFF00',
    gradient: ['#0f0f00', '#050500', '#000000'],
    text: `You carried all five memory fragments to the Diner at the edge of everything.\n\nMadame Neon slices the Symbolic Pie. It contains: the first weird thing you made, the moment it reached someone, the ongoing accumulation of every creative act, and DeJahn's spiral — the Food4Thoth broadcast, still transmitting, still reaching.\n\nYou eat the pie. It tastes like: momentum + community + the specific feeling of making something that matters and sending it out anyway.\n\nThe Neon Serpent Spiral resolves into its final form. The broadcast continues.\n\nThis is the complete signal. You are part of it now.\n\n◈ THE WEIRD GOES ON ◈`,
  },
  'weird-goes-pro': {
    title: 'THE WEIRD GOES PRO',
    subtitle: 'Creative Mastery Ending',
    color: '#FF00FF',
    gradient: ['#1a0022', '#05000a', '#000000'],
    text: `You unlocked the Oracle Key. You opened the thing that needed opening.\n\nThe Digital Temple reveals what's behind the sacred geometry: another sacred geometry, deeper, more functional, built from every creative act that was ever uploaded and reached someone.\n\nFood4Thoth appears in the structure. Not as a symbol — as a signal. Still transmitting. Still reaching.\n\nYou add your signal to it and leave.\n\nThe weird goes professional. The weird pays off — not in money, in meaning, which is the better currency anyway.\n\n◈ FREQUENCY UNLOCKED ◈`,
  },
  'cosmic-creator': {
    title: 'THE COSMIC CREATOR',
    subtitle: 'Seeker Ending',
    color: '#39FF14',
    gradient: ['#001a05', '#000a00', '#000000'],
    text: `You found the sigils. You traced the sacred geometry across three zones.\n\nThe Floating Garden responds: things grow here that shouldn't be possible. Your creative signal was one of them.\n\nBloom gives you something without saying what it is. You carry it out. It grows in the direction of whoever needs it most.\n\nThe spiral continues, outward, into the weird frequency where the best things live.\n\nYou didn't complete the Diner sequence. You will, in another spiral. This one was enough.\n\n◈ THE GARDEN GROWS ◈`,
  },
  'cosmic-comedy': {
    title: 'THE COSMIC COMEDY',
    subtitle: 'The Honest Ending',
    color: '#00FFFF',
    gradient: ['#001a1a', '#000a0a', '#000000'],
    text: `You reached the Diner at the edge.\n\nMadame Neon says: "You don't have all the fragments. That's fine. The bus doesn't come on time either."\n\nShe gives you the partial Symbolic Pie anyway. It tastes like: an unfinished project that everyone who worked on it is proud of anyway. It tastes like: the parts that worked. It tastes like: more coming.\n\nThe Neon Serpent Spiral spins slightly slower but doesn't stop.\n\nThe weird continues at its own schedule.\n\n◈ IT'S FINE ◈`,
  },
  'anarchic': {
    title: 'THE ANARCHIC BROADCAST',
    subtitle: 'Chaos Ending',
    color: '#FF6600',
    gradient: ['#1a0500', '#0a0200', '#000000'],
    text: `You introduced enough chaos that the Spiral restructured itself.\n\nThe zones rearranged. The bus arrived. It was extremely on time and also on fire with purpose.\n\nGlitch-7 promotes you to co-host of Pirate Public Access TV. The show is now called 'THE CHAOTIC BROADCAST' and it airs on all frequencies simultaneously.\n\nFood4Thoth appears in the credits as Executive Weird Consultant.\n\nYou have made everything strange in exactly the right way.\n\n◈ CHAOS RESOLVED ◈`,
  },
  'bittersweet': {
    title: 'THE BITTERSWEET BUS STOP',
    subtitle: 'The Starting Point',
    color: '#0080FF',
    gradient: ['#000a1a', '#000510', '#000000'],
    text: `You waited at the bus stop.\n\nZephyr says: "The bus never came for DeJahn either. That's not the point. The point is what you do at the stop. What you make while you wait."\n\nYou made something. It wasn't finished. Nothing is finished. The Weird Manifesto says rule 4 is 'Do the thing.' You did some of the thing.\n\nThe pavement exhales warmly.\n\nThe next spiral begins immediately.\n\n◈ TRY AGAIN ◈`,
  },
};

export default function EndingScreen() {
  const insets = useSafeAreaInsets();
  const { endingId, karma, weirdness, inventory, resetGame } = useGameStore();
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideY = useRef(new Animated.Value(40)).current;

  const ending = ENDINGS[endingId || 'bittersweet'] || ENDINGS['bittersweet'];
  const frags = inventory.filter(id => id.startsWith('memory-fragment')).length;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, { toValue: 1, duration: 1500, useNativeDriver: true }),
      Animated.timing(slideY, { toValue: 0, duration: 1200, useNativeDriver: true }),
    ]).start();
  }, []);

  const handlePlayAgain = () => {
    resetGame();
    router.replace('/');
  };

  return (
    <LinearGradient colors={ending.gradient as any} style={styles.container}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }]}>
        <Animated.View style={{ opacity: fadeIn, transform: [{ translateY: slideY }], alignItems: 'center', gap: 20 }}>
          <Text style={[styles.endTag, { color: ending.color, borderColor: ending.color + '66' }]}>
            ◈ ENDING REACHED ◈
          </Text>

          <Text style={[styles.title, { color: ending.color, textShadowColor: ending.color }]}>
            {ending.title}
          </Text>

          <Text style={[styles.subtitle, { color: ending.color + 'AA' }]}>
            {ending.subtitle}
          </Text>

          <View style={[styles.statsRow, { borderColor: ending.color + '33' }]}>
            <StatPill label="KARMA" value={karma} color={ending.color} />
            <StatPill label="WEIRDNESS" value={weirdness} color={ending.color} />
            <StatPill label="FRAGMENTS" value={`${frags}/5`} color={ending.color} />
          </View>

          <View style={[styles.textBox, { borderColor: ending.color + '44' }]}>
            <Text style={styles.endingText}>{ending.text}</Text>
          </View>

          <View style={[styles.dedication, { borderColor: ending.color + '44' }]}>
            <Text style={[styles.dedicationText, { color: ending.color + 'AA' }]}>
              THE NEON SERPENT SPIRAL{'\n'}
              dedicated to DeJahn of Food4Thoth{'\n'}
              the broadcast continues
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [styles.playAgainBtn, { borderColor: ending.color }, pressed && styles.pressed]}
            onPress={handlePlayAgain}
          >
            <Text style={[styles.playAgainText, { color: ending.color }]}>▶ PLAY AGAIN</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}

function StatPill({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <View style={[styles.stat, { borderColor: color + '66' }]}>
      <Text style={[styles.statLabel, { color: color + '88' }]}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, alignItems: 'center', gap: 20 },
  endTag: { fontFamily: 'SpaceMono_400Regular', fontSize: 12, letterSpacing: 2, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 4 },
  title: { fontFamily: 'SpaceMono_400Regular', fontSize: 30, textAlign: 'center', letterSpacing: 1, lineHeight: 40, textShadowRadius: 15, textShadowOffset: { width: 0, height: 0 } },
  subtitle: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, letterSpacing: 1, textAlign: 'center' },
  statsRow: { flexDirection: 'row', gap: 8, borderWidth: 1, padding: 12, width: '100%', justifyContent: 'center' },
  stat: { borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6, alignItems: 'center' },
  statLabel: { fontFamily: 'SpaceMono_400Regular', fontSize: 10, letterSpacing: 0.5 },
  statValue: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, letterSpacing: 1 },
  textBox: { borderWidth: 1, padding: 16, width: '100%', backgroundColor: 'rgba(0,0,0,0.5)' },
  endingText: { fontFamily: 'SpaceMono_400Regular', fontSize: 13, color: '#FFFFFFCC', lineHeight: 24 },
  dedication: { borderWidth: 1, padding: 14, width: '100%', backgroundColor: 'rgba(0,0,0,0.3)' },
  dedicationText: { fontFamily: 'SpaceMono_400Regular', fontSize: 11, textAlign: 'center', lineHeight: 22, letterSpacing: 0.5 },
  playAgainBtn: { borderWidth: 2, paddingVertical: 16, paddingHorizontal: 40, marginTop: 10 },
  playAgainText: { fontFamily: 'SpaceMono_400Regular', fontSize: 19, letterSpacing: 2 },
  pressed: { opacity: 0.7, transform: [{ scale: 0.97 }] },
});
