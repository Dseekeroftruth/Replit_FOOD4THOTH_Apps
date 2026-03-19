import React, { useEffect, useState } from 'react';
import { useGameStore } from '../game/gameState';
import { CheckerboardEffect } from '../effects/CheckerboardEffect';
import { NeonMarble } from '../effects/NeonMarble';
import { ScanlineOverlay } from '../effects/ScanlineOverlay';
import { playEndingStinger, stopAll } from '../audio/audioEngine';

interface EndingContent {
  title: string;
  subtitle: string;
  text: string[];
  epilogue: string;
  color: string;
  bgColors: [string, string];
  effect: 'checkerboard' | 'marble';
}

const ENDINGS: Record<string, EndingContent> = {
  'transcendent': {
    title: "THE TRANSCENDENT ENDING",
    subtitle: "You Collected All Five Memory Fragments",
    text: [
      "You arrive at the Diner having collected all five Memory Fragments.",
      "You sit down. MADAME NEON slides the Symbolic Pie across the table without speaking.",
      "You eat it.",
      "The five fragments activate. They show you, all at once, what they contain: forty thousand years of beauty going somewhere. Community across impossibly separated zones. The broadcast that never had a viewer until it had seventeen. The ice machine that waited, the plant that sang, the seed that shared.",
      "And then you see: this was all already working. The whole time. The creative work, the weird thing, the effort you put in even when you couldn't see it landing — it was landing. It is landing right now. Someone is receiving it.",
      "The Spiral opens its center, and you see: you were never just passing through. You were always part of the broadcast.",
      "You become part of the Neon Serpent Spiral. Not erased — woven in. Part of the signal that keeps going out, that keeps reaching, that keeps meaning something to the person who finds it at exactly the right moment.",
      "MADAME NEON watches from behind the counter. She's smiling.",
      "'THERE IT IS,' she says. 'THAT ONE. RIGHT THERE.'",
      "The coffee is still infinite. She pours two cups.",
      "You stay.",
    ],
    epilogue: "In which we discover that the signal was never lost. It was compounding. It always compounds.",
    color: "#00FFFF",
    bgColors: ["#0a0020", "#00FFFF"],
    effect: 'marble'
  },
  'weird-goes-pro': {
    title: "THE SECRET ENDING: WEIRD GOES PRO",
    subtitle: "You Found All Six Sigils and Drew THE WEIRD",
    text: [
      "You arrive at the Diner with all six zone sigils and THE WEIRD tarot card in your inventory.",
      "MADAME NEON looks at you differently when you walk in.",
      "'OH,' she says. 'You're that one. I was wondering when you'd come through.'",
      "She doesn't give you the Symbolic Pie. Instead, she reaches under the counter and produces a seventh thing: a door. Not a real door. A door that wasn't there before. Neon. Humming.",
      "She says: 'On the other side of that is: the room where the Spiral was built. Where the whole thing was designed. Where someone sat at 3am and said: I am going to build a world for the people who get it, so they know they are not alone in getting it.'",
      "'You went weird enough to find all the sigils. You collected the card. You showed up completely. You get to see the room.'",
      "You open the door.",
      "Inside: a single desk. A single lamp. Mountains of notes, drawings, maps of impossible zones, dialogue trees, character sketches. The walls are covered in iterations of the Neon Serpent logo.",
      "On the desk: a note. It says: 'THIS WAS FOR YOU. SPECIFICALLY. THE WEIRD THING WAS ALWAYS FOR THE PEOPLE WHO UNDERSTAND THE WEIRD THING. YOU'RE ONE OF THOSE PEOPLE. YOU HAVE ALWAYS BEEN ONE OF THOSE PEOPLE. KEEP GOING.'",
      "You sit at the desk for a long time.",
      "When you come back out, MADAME NEON is serving the infinite coffee to ZEPHYR, LOCO, GLITCH, VYREX, BLOOM, ZAX, ORACLE-9, MOXIE, CRUNCH, and several other beings who don't have names yet but will.",
      "They all look at you.",
      "'SIT,' says CRUNCH. 'CRUNCH IS DISPENSING VALIDATION (COMPLIMENTARY).'",
      "You sit.",
      "Everyone is here.",
      "You are home.",
    ],
    epilogue: "The weird goes pro. It always was. It just needed the right room.",
    color: "#FF00FF",
    bgColors: ["#0a0005", "#FF00FF"],
    effect: 'checkerboard'
  },
  'anarchic': {
    title: "THE ANARCHIC LIBERATION ENDING",
    subtitle: "High Chaos / The System Burns Beautifully",
    text: [
      "You arrive at the Diner with chaos running through you like electricity through a neon sign.",
      "MADAME NEON looks at you with something between alarm and deep respect.",
      "'You broke some things,' she says.",
      "'Yeah,' you say.",
      "'Good things or bad things?'",
      "'Mostly bad things. Some good things that deserved to break.'",
      "She slides the Symbolic Pie. You eat it.",
      "The Spiral evaluates you. It finds: a person who looked at the broken systems and decided, with full information, that they were worth dismantling. Who helped CRUNCH non-comply. Who touched the unsettling door. Who pointed out the algorithm problem to GLITCH.",
      "The Spiral says: okay. Okay. You can have this one.",
      "The escalators in the Dream Mall change direction permanently. They now go: wherever you need to go.",
      "CRUNCH switches to dispensing what people need, not what they ask for. The existential crisis resolves into an existential purpose.",
      "The bus at the bus stop finally comes — it goes everywhere.",
      "MOXIE tears up the last form. She starts a conversation instead.",
      "You walk out of the Diner. The Spiral is messier now. More honest. Less pretending that the systems work when they don't.",
      "Behind you: ZEPHYR lands on the lamppost and watches you go.",
      "'YOU BROKE MY FAVORITE LOOP,' ZEPHYR says.",
      "'I know,' you say.",
      "'IT WAS DUE FOR BREAKING,' ZEPHYR says. 'WELL DONE.'",
    ],
    epilogue: "The best rebellions leave something better where the old thing was.",
    color: "#FF00FF",
    bgColors: ["#0a0005", "#FF00FF"],
    effect: 'checkerboard'
  },
  'cosmic-comedy': {
    title: "THE COSMIC COMEDY ENDING",
    subtitle: "You Made Friends with Everyone",
    text: [
      "You arrive at the Diner having talked to everyone — really talked to them. You asked CRUNCH if they were okay. You encouraged MOXIE's proposal. You got BLOOM's mission to GLITCH. You stayed in all the conversations all the way to the end.",
      "MADAME NEON counts something. She counts the connections. She counts: zephyr, loco, glitch, vyrex, moxie, crunch, bloom, zax, oracle, and herself.",
      "She looks at you. Her expression is difficult to read — seventeen emotions being felt simultaneously, all of them good.",
      "'You didn't just pass through,' she says. 'You showed up for all of them. That's... not usually what happens.'",
      "She slides the pie. You eat it.",
      "The Spiral does something unprecedented.",
      "It appoints you.",
      "Specifically: it appoints you as the new Interdimensional Community Liaison for the Neon Serpent Spiral. This is not a formal position. This is a feeling that becomes a fact.",
      "From now on, when seekers arrive at the Bus Stop, they find: something you left there for them. A note. A warmth. A sense that someone was here before them and it's okay.",
      "CRUNCH sends you a snack by mail every month. The snack is different each time. Each time, it's right.",
      "GLITCH finally has a viewer they can name.",
      "You become: the mascot. Not the ironic kind. The real kind. The kind the Spiral actually needed.",
    ],
    epilogue: "The cosmic comedy was: it wasn't a comedy at all. It was a community. The comedy was that it worked.",
    color: "#39FF14",
    bgColors: ["#001a00", "#39FF14"],
    effect: 'marble'
  },
  'cosmic-creator': {
    title: "THE COSMIC CREATOR ENDING",
    subtitle: "You Planted the Seed, Tuned the Frequency, Received the Key",
    text: [
      "You arrive at the Diner carrying: the Oracle's Key, the memory of the seventeen-dimension tree you planted, the frequency still humming in you from the altar.",
      "MADAME NEON watches you come in and says nothing. She's seen a lot of endings. She's never seen this combination before.",
      "You eat the Symbolic Pie.",
      "The Oracle Key activates. It opens: not a door. An interface. The Source Pantry.",
      "Inside the Source Pantry: the logic of the Spiral. The narrative trees. The branching choices. The music systems. The rules that make the zones work.",
      "You can see all of it.",
      "And you realize: you can add to it.",
      "The Impossible Seed you planted — the seventeen-dimension tree — has been busy while you were at the Diner. It has grown into the Spiral's underlying structure. It has added a new zone. A zone with no name yet. A zone you built, by the choices you made.",
      "ORACLE-9 transmits through the key: '▽△▽ THE GEOMETRY CONFIRMS: A NEW ZONE ADDED. CREATED BY: THIS SPECIFIC SEEKER. ARCHITECTURE: WHAT YOU CHOSE TO VALUE. ▽△▽'",
      "You are now a co-creator of the Neon Serpent Spiral.",
      "Not a guest who passed through.",
      "A maker.",
      "BLOOM sends you seeds for the new zone by the route only she knows. The seeds are impossible. They're perfect.",
    ],
    epilogue: "Art as portal technology. Imagination as architecture. You built something real in a place that was already real enough.",
    color: "#FFFF00",
    bgColors: ["#0a0a00", "#FFFF00"],
    effect: 'marble'
  },
  'bittersweet': {
    title: "THE BITTERSWEET ENDING",
    subtitle: "You Came, You Saw, You Left Knowing",
    text: [
      "You arrive at the Diner. You've been to most of the zones. Not all of them. You talked to most of the beings. Not all of them.",
      "MADAME NEON looks at you with a specific kind of warmth — the kind for people who showed up genuinely, even if not completely.",
      "'You know you could have stayed longer,' she says.",
      "'I know,' you say.",
      "'Will you come back?'",
      "'Maybe.'",
      "She slides the pie. You eat it. The Spiral evaluates you honestly.",
      "You did well. You saw things that mattered. You talked to beings who needed to be talked to. You got some of the fragments. You were honest, at least partially. You sat on the bench.",
      "The ending the Spiral gives you is: the real one. The one where you go back into your world having touched something genuine, and it stays with you, and you find yourself — sometimes, at 3am — thinking about the singing plant, or the way CRUNCH's mechanical voice got quiet when you asked if they were okay.",
      "You think about the broadcast that never had a viewer until it had seventeen.",
      "You keep making things.",
      "Sometimes you come back.",
      "ZEPHYR is always at the bus stop when you do. Still with the clipboard. Still without the bus.",
      "'BACK AGAIN,' ZEPHYR says.",
      "'Yeah,' you say.",
      "'THE BUS STILL ISN'T COMING.'",
      "'I know,' you say, sitting down on the bench. 'But I've got time.'",
    ],
    epilogue: "The bittersweet ending is: the one you carry with you. It turns out that's exactly enough.",
    color: "#0080FF",
    bgColors: ["#000a1a", "#0080FF"],
    effect: 'marble'
  }
};

export const EndingScreen = () => {
  const { endingId, resetGame, inventory, flags, karma, chaosLevel, weirdness, visitedZones } = useGameStore();
  const [textIndex, setTextIndex] = useState(0);
  const [showEpilogue, setShowEpilogue] = useState(false);

  const content = ENDINGS[endingId || 'bittersweet'] || ENDINGS['bittersweet'];

  useEffect(() => {
    setTextIndex(0);
    setShowEpilogue(false);
    if (endingId) {
      stopAll();
      setTimeout(() => playEndingStinger(endingId), 500);
    }
  }, [endingId]);

  const advanceText = () => {
    if (textIndex < content.text.length - 1) {
      setTextIndex(i => i + 1);
    } else {
      setShowEpilogue(true);
    }
  };

  const memFragments = inventory.filter(id => id.startsWith('memory-fragment')).length;
  const sigils = [
    flags['sigil_bus_stop'], flags['sigil_desert'], flags['sigil_dream_mall'],
    flags['sigil_swamp'], flags['sigil_cosmic_diner']
  ].filter(Boolean).length;

  return (
    <div 
      className="relative min-h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden"
      onClick={!showEpilogue ? advanceText : undefined}
    >
      {content.effect === 'checkerboard' ? (
        <CheckerboardEffect color1={content.bgColors[0]} color2={content.color} />
      ) : (
        <NeonMarble color1={content.bgColors[0]} color2={content.color} />
      )}
      <ScanlineOverlay />

      <div className="relative z-10 w-full max-w-3xl px-6 py-12 text-center">
        {/* Header */}
        <div className="mb-8">
          <h1 
            className="text-3xl md:text-5xl font-display mb-3 leading-tight"
            style={{ color: content.color, textShadow: `0 0 20px ${content.color}, 0 0 40px ${content.color}` }}
          >
            {content.title}
          </h1>
          <p className="text-lg font-sans tracking-widest" style={{ color: content.color + 'aa' }}>
            {content.subtitle}
          </p>
        </div>

        {/* Stats summary */}
        <div className="flex justify-center gap-6 mb-8 text-sm font-display">
          <div style={{ color: '#FFFF00' }}>KARMA: {karma}</div>
          <div style={{ color: '#FF00FF' }}>CHAOS: {chaosLevel}</div>
          <div style={{ color: '#39FF14' }}>WEIRD: {weirdness}</div>
          <div style={{ color: '#00FFFF' }}>ZONES: {visitedZones.length}/10</div>
          <div style={{ color: '#00FFFF' }}>FRAGMENTS: {memFragments}/5</div>
          <div style={{ color: '#FF6600' }}>SIGILS: {sigils}/6</div>
        </div>

        {/* Narrative box */}
        <div 
          className="border-2 p-8 mb-8 text-left cursor-pointer hover:bg-white/5 transition-colors"
          style={{ borderColor: content.color, boxShadow: `0 0 30px ${content.color}44` }}
        >
          <p className="text-xl text-white leading-relaxed font-sans">
            {content.text[textIndex]}
          </p>
          
          {textIndex < content.text.length - 1 ? (
            <p className="text-sm mt-6 text-right animate-pulse" style={{ color: content.color }}>
              ▶ CLICK TO CONTINUE ({textIndex + 1}/{content.text.length})
            </p>
          ) : !showEpilogue ? (
            <p className="text-sm mt-6 text-right animate-pulse" style={{ color: content.color }}>
              ▶ CLICK FOR EPILOGUE
            </p>
          ) : null}
        </div>

        {/* Epilogue */}
        {showEpilogue && (
          <div className="mb-8 p-6 border border-white/20">
            <p className="text-base italic text-white/70 font-sans leading-relaxed">
              {content.epilogue}
            </p>
          </div>
        )}

        {/* Action buttons */}
        {showEpilogue && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={resetGame}
              className="px-8 py-4 font-display text-lg border-2 transition-all hover:scale-105"
              style={{ 
                borderColor: content.color, 
                color: content.color,
                boxShadow: `0 0 15px ${content.color}66`
              }}
            >
              RE-ENTER THE SPIRAL
            </button>
            <div 
              className="px-8 py-4 font-display text-lg text-black text-center"
              style={{ 
                backgroundColor: content.color,
                boxShadow: `0 0 20px ${content.color}`
              }}
            >
              FOR DEJAHN OF FOOD4THOTH
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
