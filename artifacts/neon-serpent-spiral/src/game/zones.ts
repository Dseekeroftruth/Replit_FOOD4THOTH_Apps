import { Zone } from './types';

export const ZONES: Record<string, Zone> = {
  "cosmic-bus-stop": {
    id: "cosmic-bus-stop",
    name: "The Breathing Bus Stop",
    description: "The pavement inhales and exhales slowly. A sign reads: 'NEXT BUS: EVENTUALLY'. It seems embarrassed about this.",
    effectType: "void",
    effectColors: ["#0a0014", "#00FFFF"],
    exits: ["neon-desert", "motel-corridor"],
    npcs: ["zephyr"],
    hotspots: [
      {
        id: "sign",
        x: -5, y: 32, w: 18, h: 25,
        label: "Examine Insulting Sign",
        onInteract: (state) => {
          const msgs = [
            "The sign reads: 'NEXT BUS: EVENTUALLY. Previous bus: Too Long Ago To Discuss.' It vibrates gently, as if embarrassed.",
            "Now the sign reads: 'YOU AGAIN? THE BUS DIDN'T COME THE LAST TIME YOU CHECKED EITHER. PLEASE STOP LOOKING AT THE SIGN.'",
            "The sign has changed to: 'FINE. LOOK AT THE SIGN. IT DOESN'T CHANGE ANYTHING. THE BUS IS NOT COMING TODAY. OR TOMORROW. OR PROBABLY EVER. HAVE A BLESSED DAY.'"
          ];
          const count = (state.flags['sign_count'] as number) || 0;
          state.showNarrator(msgs[count % msgs.length]);
          state.setFlag('sign_count', count + 1);
        }
      },
      {
        id: "trash",
        x: 68, y: 80, w: 12, h: 20,
        label: "Rummage Through Trash",
        condition: (s) => !s.inventory.includes("manifesto"),
        onInteract: (state) => {
          state.addItem("manifesto");
          state.addWeirdness(1);
          state.showNarrator("You found a crumpled pamphlet: THE WEIRD MANIFESTO. It smells like blue raspberry and cosmic certainty. The trash congratulates you.");
        }
      },
      {
        id: "trash-empty",
        x: 68, y: 80, w: 12, h: 20,
        label: "Already Empty Trash",
        condition: (s) => s.inventory.includes("manifesto"),
        onInteract: (state) => {
          state.showNarrator("The trash is empty now. You sense it misses the manifesto. You hope someone found a better one.");
        }
      },
      {
        id: "bench",
        x: 45, y: 38, w: 25, h: 20,
        label: "Sit on Bench",
        onInteract: (state) => {
          const count = (state.flags['bench_sits'] as number) || 0;
          const msgs = [
            "You sit. The bench shifts slightly, as if getting comfortable with the idea of you. Time continues its collapse.",
            "You sit again. Something in the bench approves of this.",
            "You sit again. At this point you and the bench have a whole thing going. The bench is your strongest relationship.",
            "The bench has started calling you 'Sport'. You're not sure how you feel about this."
          ];
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('bench_sits', count + 1);
          if (count === 2) {
            state.addWeirdness(1);
            state.addKarma(1);
          }
        }
      },
      {
        id: "ground",
        x: 15, y: 47, w: 40, h: 15,
        label: "Touch the Breathing Pavement",
        onInteract: (state) => {
          state.addWeirdness(2);
          state.showNarrator("The pavement exhales warmly. 'Oh,' it says, not with words, but with geological intention. 'You can feel it too.' You can feel it too. You spend a minute being very still about this.");
        }
      },
      {
        id: "crow",
        x: 5, y: 55, w: 10, h: 20,
        label: "Examine Suspicious Crow",
        condition: (s) => !s.flags['met_zephyr'],
        onInteract: (state) => {
          state.showNarrator("A large crow with a clipboard stares at you from the fencepost. It's wearing a tiny lanyard that reads 'MANAGEMENT'. It looks like it has opinions about your life choices.");
        }
      }
    ]
  },
  "neon-desert": {
    id: "neon-desert",
    name: "The Neon Marbled Desert",
    description: "Geometric sand glows in shifting gradients. Vending monoliths loom like ancient idols. The horizon is definitely moving slightly.",
    effectType: "marble",
    effectColors: ["#FF00FF", "#00FFFF"],
    exits: ["cosmic-bus-stop", "dream-mall"],
    npcs: ["loco"],
    hotspots: [
      {
        id: "cactus",
        x: 68, y: 22, w: 12, h: 35,
        label: "Touch the Resonant Cactus",
        onInteract: (state) => {
          state.addChaos(1);
          state.addWeirdness(1);
          const msgs = [
            "The cactus hums in C-sharp minor. Thirteen spines vibrate sympathetically. You feel the frequency in your molars. Something in you has shifted. You don't know what yet.",
            "You touch it again. The cactus, distinctly annoyed, plays a dissonant chord. Message received.",
            "The cactus is now just watching you with every single one of its spines. Please stop touching the cactus."
          ];
          const count = (state.flags['cactus_touches'] as number) || 0;
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('cactus_touches', count + 1);
        }
      },
      {
        id: "monolith-1",
        x: 20, y: 30, w: 15, h: 45,
        label: "Examine Vending Monolith",
        onInteract: (state) => {
          state.showNarrator("The monolith's screen reads: 'SELECT DESIRE: [A] Meaning [B] Validation [C] A Cold Soda [D] The Truth About Everything [E] A Slightly Warmer Soda'\n\nYou don't have coins. The monolith sighs at a frequency only you can hear.");
        }
      },
      {
        id: "monolith-2",
        x: 60, y: 35, w: 15, h: 40,
        label: "Second Monolith",
        condition: (s) => s.visitedZones.includes('neon-desert'),
        onInteract: (state) => {
          if (state.inventory.includes('slot-token')) {
            state.removeItem('slot-token');
            state.addItem('frequency-crystal');
            state.addKarma(2);
            state.showNarrator("You insert the Slot Token. The monolith shudders. A crystalline shard emerges, humming with trapped frequency. 'USE ME WISELY,' it does not say, but definitely implies.");
          } else {
            state.showNarrator("This monolith wants something specific. The slot in its face is exactly token-sized. You do not have a token-sized thing. Yet.");
          }
        }
      },
      {
        id: "sand",
        x: 10, y: 75, w: 55, h: 20,
        label: "Examine Geometric Sand",
        onInteract: (state) => {
          state.addWeirdness(1);
          state.showNarrator("The sand arranges itself in perfect fractals when you look at it. When you look away, it does something you can't see. You look back quickly but it's just sand again. It looks smug about this.");
        }
      },
      {
        id: "horizon",
        x: 0, y: 3, w: 100, h: 25,
        label: "Stare at the Moving Horizon",
        onInteract: (state) => {
          const msgs = [
            "Yes, the horizon is definitely moving. It appears to be retreating at exactly the speed you approach it. This is the oldest philosophical problem in the desert. The desert is proud of it.",
            "Still retreating. The desert notes your persistence with something between respect and concern.",
            "The horizon has stopped retreating and is now moving toward you. You are not sure this is better."
          ];
          const count = (state.flags['horizon_stares'] as number) || 0;
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('horizon_stares', count + 1);
          if (count === 2) state.addWeirdness(3);
        }
      },
      {
        id: "bones",
        x: 70, y: 92, w: 15, h: 20,
        label: "Bone Pile",
        condition: (s) => !s.inventory.includes('slot-token'),
        onInteract: (state) => {
          state.addItem('slot-token');
          state.addChaos(1);
          state.showNarrator("Among the bones you find a single coin. It is warm. It is too warm. You pocket it anyway. A distant coyote howl begins before cutting off with an embarrassed 'nvm'.");
        }
      }
    ]
  },
  "dream-mall": {
    id: "dream-mall",
    name: "The Checkerboard Dream Mall",
    description: "Escalators flow in impossible directions. Storefronts sell emotions, temporary identities, and unfounded optimism. The mannequins know your name.",
    effectType: "checkerboard",
    effectColors: ["#000000", "#FF00FF"],
    exits: ["neon-desert", "space-tv", "ritual-arcade"],
    npcs: ["moxie"],
    hotspots: [
      {
        id: "vending",
        x: 40, y: 45, w: 22, h: 40,
        label: "Approach CRUNCH (Vending Machine)",
        onInteract: (state) => state.startDialogue("crunch", "start")
      },
      {
        id: "emotion-store",
        x: 5, y: 30, w: 20, h: 45,
        label: "FEELINGS DEPOT (Storefront)",
        onInteract: (state) => {
          if (!state.flags['emotion_store_visited']) {
            state.setFlag('emotion_store_visited', true);
            state.addItem('temp-identity');
            state.addWeirdness(2);
            state.showNarrator("The store is run by a mannequin who sells feelings in small jars. You purchase a 'MILD COSMIC DREAD (PREMIUM BLEND)' and receive a free 'TEMPORARY BARISTA IDENTITY' with purchase. You now have a very specific set of skills you didn't have before.");
          } else {
            state.showNarrator("The mannequin nods at you with practiced retail warmth. 'RETURNING CUSTOMER,' it says. The sign behind it reads: TODAY'S FEATURED EMOTION: NOSTALGIA FOR THINGS THAT NEVER HAPPENED.");
          }
        }
      },
      {
        id: "portal-shop",
        x: 72, y: 30, w: 22, h: 45,
        label: "PORTAL EMPORIUM (Locked)",
        condition: (s) => !s.flags['portal_open'],
        onInteract: (state) => {
          state.showNarrator("The door has an ornate lock shaped like a philosophy question. A sign reads: OPEN BY APPOINTMENT. APPOINTMENT REQUIRES FORM 7-G. FORM 7-G IS UNAVAILABLE UNTIL FORM 7-G IS COMPLETED. WE APOLOGIZE FOR THE PARADOX.");
        }
      },
      {
        id: "portal-shop-open",
        x: 72, y: 30, w: 22, h: 45,
        label: "PORTAL EMPORIUM (Enter)",
        condition: (s) => !!s.flags['portal_open'],
        onInteract: (state) => {
          state.showNarrator("The Portal Emporium smells like ozone and fresh possibility. Little portals hang on hooks like jewelry. They lead to: a Tuesday in 1987, a dimension where jazz never stopped, and 'MYSTERY (BEST VALUE)'.");
        }
      },
      {
        id: "escalator",
        x: 85, y: 10, w: 15, h: 60,
        label: "Ride the Impossible Escalator",
        onInteract: (state) => {
          const count = (state.flags['escalator_rides'] as number) || 0;
          const msgs = [
            "The escalator is going up and down simultaneously. You step on. You arrive where you started, slightly more confused.",
            "You try going the other direction. You arrive where you started, but you're facing a different philosophical direction.",
            "The escalator takes you to a mezzanine that doesn't exist. There's a tiny café there. A tiny being sells tiny espressos. You decline. You regret declining.",
            "The mezzanine café now has a reservation under your name. You don't know how. You sit. The tiny espresso is transcendent."
          ];
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('escalator_rides', count + 1);
          if (count === 3) { state.addKarma(2); state.addWeirdness(3); }
        }
      },
      {
        id: "mannequin",
        x: 30, y: 20, w: 12, h: 35,
        label: "Confront Judging Mannequin",
        onInteract: (state) => {
          const names = ["FRIEND", "SEEKER", "THE LOST ONE", "SPORT (were you at the bus stop?)", "REGULAR"];
          const count = (state.flags['mannequin_talks'] as number) || 0;
          state.showNarrator(`The mannequin turns to face you. 'HELLO, ${names[count % names.length]},' it says in a voice like a cash register achieving enlightenment. 'HAVE YOU CONSIDERED THAT YOUR IDENTITY IS A SUBSCRIPTION SERVICE?' You have not considered this. You are considering it now.`);
          state.setFlag('mannequin_talks', count + 1);
          if (count === 1) state.addWeirdness(2);
        }
      }
    ]
  },
  "space-tv": {
    id: "space-tv",
    name: "Pirate Public Access TV Station (in Space)",
    description: "Cables snake into the void like the longest spaghetti in the universe. A red ON AIR light has been on for 40,000 years. GLITCH runs the place.",
    effectType: "void",
    effectColors: ["#000000", "#39FF14"],
    exits: ["dream-mall", "motel-corridor"],
    npcs: ["glitch"],
    hotspots: [
      {
        id: "dial",
        x: 25, y: 40, w: 18, h: 20,
        label: "Tinker with Frequency Dial",
        onInteract: (state) => state.startMinigame("FrequencyDial")
      },
      {
        id: "camera",
        x: 55, y: 35, w: 20, h: 35,
        label: "Stare into the Broadcast Camera",
        onInteract: (state) => {
          state.addChaos(2);
          state.addWeirdness(2);
          state.showNarrator("You stare into the camera lens. Somewhere, 40,000 years of broadcast history stares back. You see footage of things that haven't happened yet, broadcasts from dimensions that hadn't agreed to be broadcast from. GLITCH screams something encouraging behind you.");
        }
      },
      {
        id: "tape-deck",
        x: 75, y: 50, w: 18, h: 30,
        label: "Old Tape Deck",
        condition: (s) => s.inventory.includes('glitch-tape'),
        onInteract: (state) => {
          if (!state.flags['tape_played']) {
            state.setFlag('tape_played', true);
            state.addItem('memory-fragment-1');
            state.addKarma(3);
            state.showNarrator("You insert the Glitched Tape. The deck shudders. Static. Then: a broadcast of something impossibly beautiful — a concert, a community gathering, a moment of genuine collective joy from 40,000 years ago. It plays for thirty seconds. You receive a Memory Fragment.");
          } else {
            state.showNarrator("The tape has played. Some broadcasts only happen once. You rewind it anyway, just to hold it.");
          }
        }
      },
      {
        id: "broadcast-chair",
        x: 5, y: 50, w: 18, h: 35,
        label: "The Broadcast Chair",
        onInteract: (state) => {
          if (!state.flags['broadcast_sat']) {
            state.setFlag('broadcast_sat', true);
            state.addWeirdness(3);
            state.addKarma(1);
            state.showNarrator("You sit in the broadcast chair. For thirty seconds you are live to nowhere. You say: '...' The silence is broadcast with perfect fidelity across the void. GLITCH weeps with gratitude. 'CONTENT,' it says. 'ACTUAL CONTENT. FROM A HUMAN.'");
          } else {
            state.showNarrator("You sit in the broadcast chair again. Your silence is now syndicated.");
          }
        }
      },
      {
        id: "cable-tangle",
        x: 0, y: 65, w: 25, h: 30,
        label: "Examine the Cable Tangle",
        onInteract: (state) => {
          state.showNarrator("The cables form a shape when you look at them from the right angle. The shape is: a diagram of everything that ever mattered, connected to everything else that ever mattered. GLITCH walks past and trips on it. 'HAPPENS EVERY TIME,' it says. 'I KNOW WHAT IT SHOWS AND I STILL TRIP ON IT.'");
        }
      }
    ]
  },
  "ritual-arcade": {
    id: "ritual-arcade",
    name: "The Ritual Arcade",
    description: "The machines are alive and they are judging you. The air smells like ozone, burning quarters, and something sacred that's running at 60fps.",
    effectType: "checkerboard",
    effectColors: ["#39FF14", "#000000"],
    exits: ["dream-mall", "digital-temple", "solarpunk-garden"],
    npcs: ["vyrex"],
    hotspots: [
      {
        id: "drum-machine",
        x: 30, y: 40, w: 22, h: 40,
        label: "RITUAL BEAT MACHINE",
        onInteract: (state) => state.startMinigame("RhythmRitual")
      },
      {
        id: "aura-reader",
        x: 65, y: 30, w: 22, h: 45,
        label: "AURA-SCAN DELUXE (Machine)",
        onInteract: (state) => {
          const auras = [
            "SCANNING... AURA DETECTED: 'Late Afternoon in a Gas Station That Smells Weird'. Color: BEIGE WITH AMBITIONS. Recommendation: MORE CHAOS.",
            "RE-SCANNING... AURA UPDATE: 'Someone Who Touched a Philosophical Cactus Recently'. Improving. Color: BEIGE EVOLVING INTO SOMETHING.",
            "FINAL SCAN: AURA STATUS UPGRADED TO 'Person Who Sits in Broadcasts and Means It'. Color: ELECTRIC VIOLET WITH TEAL INTENTIONS. VYREX IS JEALOUS.",
            "BONUS SCAN: Your aura has become 'FULLY WEIRD'. This is the highest classification. VYREX weeps. You have achieved Aura Transcendence."
          ];
          const count = (state.flags['aura_scans'] as number) || 0;
          state.showNarrator(auras[Math.min(count, auras.length - 1)]);
          state.setFlag('aura_scans', count + 1);
          if (count === 3) { state.addWeirdness(5); state.addKarma(3); }
        }
      },
      {
        id: "cabinet-classic",
        x: 5, y: 35, w: 20, h: 50,
        label: "ANCIENT ARCADE CABINET",
        onInteract: (state) => {
          if (!state.flags['cabinet_played']) {
            state.setFlag('cabinet_played', true);
            state.addWeirdness(2);
            state.showNarrator("You press START. The game shows you: yourself, as a child, making a choice you don't remember making. Then it shows you what would have happened if you'd chosen differently. Then it asks: 'STILL WANT TO PLAY?' The only button is INSERT COIN. You do not have coins for this.");
          } else {
            state.showNarrator("The ancient cabinet's screen shows: YOUR HIGH SCORE: 0. THE GAME WANTS YOU TO KNOW: ZERO IS STILL A SCORE.");
          }
        }
      },
      {
        id: "tokens",
        x: 80, y: 70, w: 15, h: 20,
        label: "Token Exchange Machine",
        condition: (s) => !s.flags['got_tokens'],
        onInteract: (state) => {
          state.setFlag('got_tokens', true);
          state.addItem('ritual-token');
          state.addWeirdness(1);
          state.showNarrator("The machine trades your existential vagueness for a single Ritual Token. The token has a face on it. The face winks. You decide not to examine this too closely.");
        }
      }
    ]
  },
  "solarpunk-garden": {
    id: "solarpunk-garden",
    name: "The Floating Garden (Solarpunk Community Suspended Over the Void)",
    description: "An entire community garden levitates over nothing. Plants grow in impossible colors. Laughter drifts up from somewhere. You are not sure this is a game zone and not just a really good idea.",
    effectType: "marble",
    effectColors: ["#39FF14", "#00FFFF"],
    exits: ["ritual-arcade", "cosmic-diner"],
    npcs: ["bloom"],
    hotspots: [
      {
        id: "impossible-plant",
        x: 20, y: 40, w: 20, h: 40,
        label: "Touch the Singing Plant",
        onInteract: (state) => {
          state.addKarma(2);
          state.addWeirdness(1);
          const msgs = [
            "The plant sings a chord when you touch it. Specifically: a chord for 'the feeling when community works even though it shouldn't have'. You didn't know there was a word for this. The plant has a word for it. The chord.",
            "You touch it again. It sings the chord for 'things worth protecting'. You feel it in the part of you that knows better.",
            "A third touch. The chord is 'someone shows up for you in a way you didn't expect'. You sit down in the garden for a moment."
          ];
          const count = (state.flags['plant_touches'] as number) || 0;
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('plant_touches', count + 1);
          if (count === 2) { state.addKarma(3); state.addItem('memory-fragment-2'); }
        }
      },
      {
        id: "seed-spot",
        x: 55, y: 60, w: 20, h: 30,
        label: "Fertile Spot (for planting)",
        condition: (s) => s.inventory.includes("impossible-seed"),
        onInteract: (state) => {
          state.removeItem('impossible-seed');
          state.setFlag('seed_planted', true);
          state.addKarma(5);
          state.addWeirdness(3);
          state.showNarrator("You plant BLOOM's Impossible Seed in the fertile patch. It immediately grows into something with seventeen dimensions. It grows fruit that looks like your deepest hope made edible. It is already sharing seeds with the other plants. Something about this unlocks a route through the Spiral you didn't know existed. THE COSMIC CREATOR ENDING has become possible.");
        }
      },
      {
        id: "void-edge",
        x: 78, y: 50, w: 20, h: 40,
        label: "Look Over the Edge (into the Void)",
        onInteract: (state) => {
          const msgs = [
            "You look over the edge. The void is very void. Very, very void. And yet the garden is here, suspended over it, growing anyway. Someone decided to build something beautiful over nothing. You feel the weight of this decision.",
            "You look again. The void blinks. It is not menacing. It is simply... open. You understand suddenly why the garden floats here: nothing else would understand it.",
          ];
          const count = (state.flags['void_looks'] as number) || 0;
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('void_looks', count + 1);
          if (count === 1) { state.addKarma(2); state.addWeirdness(2); }
        }
      },
      {
        id: "compost",
        x: 5, y: 50, w: 18, h: 35,
        label: "Community Compost (Extremely Active)",
        onInteract: (state) => {
          if (!state.flags['compost_checked']) {
            state.setFlag('compost_checked', true);
            state.addItem('memory-fragment-3');
            state.showNarrator("The compost is alive in the best way. It contains: one year's worth of community dinners, seventeen failed and beloved experiments, all the 3am conversations that helped people survive the week, and the Memory Fragment that was composting away in there waiting for you. You extract it carefully. The compost waves you off with good humor.");
          } else {
            state.showNarrator("The compost says hello. You have a whole thing now.");
          }
        }
      }
    ]
  },
  "motel-corridor": {
    id: "motel-corridor",
    name: "The Motel of Broken Realities",
    description: "Every door leaks a different colored light. The hallway extends in both directions and the directions disagree about which way is forward. The ice machine hasn't worked since 1987 and it's proud of its consistency.",
    effectType: "marble",
    effectColors: ["#FF6600", "#000000"],
    exits: ["cosmic-bus-stop", "space-tv", "memory-swamp"],
    npcs: ["crunch"],
    hotspots: [
      {
        id: "door-104",
        x: 15, y: 35, w: 14, h: 45,
        label: "Door 104 (Gold Light)",
        condition: (s) => !s.flags['door_104_opened'],
        onInteract: (state) => {
          state.setFlag('door_104_opened', true);
          state.addItem('glitch-tape');
          state.addChaos(1);
          state.showNarrator("You open Door 104. A VHS tape rockets out and hits you in the forehead. Inside: a room the size of a stadium, filled with 40,000 years of unseen broadcast. You pick up the tape. The door politely closes and ceases to exist.");
        }
      },
      {
        id: "door-104-used",
        x: 15, y: 35, w: 14, h: 45,
        label: "Door 104 (Gone)",
        condition: (s) => !!s.flags['door_104_opened'],
        onInteract: (state) => {
          state.showNarrator("The door is gone. The wall where it was remembers nothing. This is the motel's standard refund policy.");
        }
      },
      {
        id: "door-107",
        x: 32, y: 35, w: 14, h: 45,
        label: "Door 107 (Electric Blue Light)",
        onInteract: (state) => {
          const count = (state.flags['door_107_opens'] as number) || 0;
          const outcomes = [
            "You open it. Inside: a single perfect afternoon from someone else's childhood. You stand there for what feels like twenty minutes. When you close the door, you feel slightly more whole for having seen it.",
            "You open it again. The afternoon is gone. There's just: a laundry room, a folding chair, and a sense that someone loved someone here.",
            "Just a coat now. But it's a good coat.",
          ];
          state.showNarrator(outcomes[Math.min(count, outcomes.length - 1)]);
          state.setFlag('door_107_opens', count + 1);
          if (count === 0) { state.addKarma(2); state.addWeirdness(2); }
        }
      },
      {
        id: "door-111",
        x: 50, y: 35, w: 14, h: 45,
        label: "Door 111 (No Light / Suspicious Humming)",
        onInteract: (state) => {
          if (state.inventory.includes('temp-identity')) {
            state.removeItem('temp-identity');
            state.addItem('impossible-seed');
            state.addKarma(2);
            state.showNarrator("You knock on Door 111 wearing the Temporary Barista Identity. The door opens immediately. Inside: a small woman with seventeen eyes and no expression hands you an Impossible Seed and closes the door. She smelled like soil and ozone. You think that was BLOOM's supply room.");
          } else {
            state.showNarrator("The humming intensifies when you touch the handle. It sounds like: 'come back when you're someone else for a minute.' You let go. The humming returns to neutral.");
          }
        }
      },
      {
        id: "door-113",
        x: 68, y: 35, w: 14, h: 45,
        label: "Door 113 (Red Warning Light)",
        onInteract: (state) => {
          state.addChaos(2);
          state.showNarrator("You should not have opened that. The door leads to a dimension where everything is fine but in a suspicious way. Everyone is too cheerful. The symmetry is wrong. You close it. You are 2 Chaos Points weirder for having seen it.");
        }
      },
      {
        id: "ice-machine",
        x: 84, y: 55, w: 14, h: 30,
        label: "The Legendary Ice Machine",
        onInteract: (state) => {
          const count = (state.flags['ice_machine'] as number) || 0;
          const msgs = [
            "The ice machine has a hand-written note: 'OUT OF ORDER SINCE 1987. IF YOU FIX IT I WILL NOT TAKE RESPONSIBILITY FOR WHAT COMES OUT.' Signed: THE MANAGEMENT (We Are One Entity And We Are Tired)",
            "You kick it. It makes a sound. Encouragingly? Threateningly? Philosophically?",
            "The ice machine has a second note you didn't see before: 'P.S. Don't kick it. It remembers.' The first note is now marked 'TOLD YOU SO.'",
            "The ice machine dispenses one (1) memory fragment shaped like ice. It melts into your hand and you just... remember something important about who you wanted to be."
          ];
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('ice_machine', count + 1);
          if (count === 3) { state.addItem('memory-fragment-4'); state.addKarma(2); }
        }
      }
    ]
  },
  "memory-swamp": {
    id: "memory-swamp",
    name: "Phosphorescent Memory Swamp",
    description: "Glowing fungi recount memories you never had. Talking debris makes unsolicited but accurate observations. The mud knows things.",
    effectType: "void",
    effectColors: ["#0080FF", "#0a0014"],
    exits: ["motel-corridor", "cosmic-diner", "solarpunk-garden"],
    npcs: ["zax"],
    hotspots: [
      {
        id: "marimba",
        x: 58, y: 55, w: 32, h: 25,
        label: "Bone Marimba (Beckoning You)",
        onInteract: (state) => state.startMinigame("AlienMarimba")
      },
      {
        id: "mushrooms",
        x: 8, y: 45, w: 22, h: 40,
        label: "Glowing Memory Fungi Cluster",
        onInteract: (state) => {
          const memories = [
            "A mushroom tells you: 'You once stayed up too late making something that mattered to exactly one other person. They still think about it. Every year.' The mushroom glows brighter after telling you this.",
            "Another mushroom: 'The time you almost gave up on the weird thing and then didn't — that was the right call. I know you're still not sure. You were right.' The mushroom hums.",
            "A third: 'The person you were trying to reach when you made that thing? They got it. They got it completely.' You didn't know this. You needed to know this.",
            "A final mushroom, small and very old: 'None of this is wasted. None of it. Even the weird stuff. Especially the weird stuff.' Then it goes silent. You stand there a while."
          ];
          const count = (state.flags['mushroom_count'] as number) || 0;
          state.showNarrator(memories[Math.min(count, memories.length - 1)]);
          state.setFlag('mushroom_count', count + 1);
          if (count === 3) { state.addKarma(4); state.addItem('memory-fragment-5'); }
        }
      },
      {
        id: "debris",
        x: 75, y: 65, w: 20, h: 28,
        label: "Examine Talking Debris",
        onInteract: (state) => {
          const lines = [
            "A piece of driftwood says: 'You're doing better than you think.' A rusted can adds: 'The creative thing you haven't started yet. Start it.' A boot says: 'I'm not part of this conversation but you should call them back.' You don't know who 'them' is. You suspect the boot does.",
            "The driftwood again: 'You've been in the swamp longer than you realize. This is not a criticism. The swamp is good. The swamp is part of it.'",
            "The can says: 'The people who built this game care about you specifically. Not you in general. You specifically.'"
          ];
          const count = (state.flags['debris_count'] as number) || 0;
          state.showNarrator(lines[Math.min(count, lines.length - 1)]);
          state.setFlag('debris_count', count + 1);
          state.addKarma(1);
        }
      },
      {
        id: "mud",
        x: 20, y: 78, w: 45, h: 18,
        label: "Commune with the Knowing Mud",
        onInteract: (state) => {
          state.addWeirdness(3);
          state.showNarrator("The mud speaks in geological time. It tells you what it knows: that things that sink into it don't disappear — they become part of the record. Everything you've ever done is somewhere in the geological record. The mud finds this comforting. You do too, actually.");
        }
      }
    ]
  },
  "digital-temple": {
    id: "digital-temple",
    name: "The Digital Temple",
    description: "Sacred geometry renders in mid-air. Every server rack hums a different note. ORACLE-9 presides over everything with seventeen monitors and infinite patience.",
    effectType: "marble",
    effectColors: ["#FFFF00", "#FF00FF"],
    exits: ["ritual-arcade"],
    npcs: ["oracle"],
    hotspots: [
      {
        id: "frequency-altar",
        x: 35, y: 30, w: 28, h: 45,
        label: "Sacred Frequency Altar",
        condition: (s) => !s.flags['altar_unlocked'],
        onInteract: (state) => {
          if (state.inventory.includes('frequency-crystal')) {
            state.removeItem('frequency-crystal');
            state.setFlag('altar_unlocked', true);
            state.addKarma(3);
            state.addWeirdness(4);
            state.addItem('oracle-key');
            state.showNarrator("You place the Frequency Crystal on the altar. The temple SINGS. All seventeen monitors display the same thing: you, from a perspective no camera could have taken. You look pretty good from there. The altar presents ORACLE's Sacred Geometry Key. You have unlocked something significant.");
          } else {
            state.showNarrator("The altar has a crystal-shaped indentation in its center. It vibrates at a frequency that suggests it is VERY PATIENT about waiting for the right crystal. Extremely patient. Has been patient for centuries. Still patient.");
          }
        }
      },
      {
        id: "frequency-altar-done",
        x: 35, y: 30, w: 28, h: 45,
        label: "Sacred Frequency Altar (Active)",
        condition: (s) => !!s.flags['altar_unlocked'],
        onInteract: (state) => {
          state.showNarrator("The altar pulses with the frequency of what has been unlocked. The geometry in the air shifts slowly like a very wise screensaver. This is beautiful.");
        }
      },
      {
        id: "server-rack",
        x: 5, y: 25, w: 18, h: 60,
        label: "Touch the Hymn-Singing Server Rack",
        onInteract: (state) => {
          state.addWeirdness(1);
          state.showNarrator("The server rack's hum shifts when you touch it. It's playing: a generative hymn based on all the data that ever passed through it. Forty thousand years of broadcast, every scroll, every creation, every weird idea someone had at 3am — it's all in here, singing at 440Hz.");
        }
      },
      {
        id: "geometry",
        x: 70, y: 15, w: 27, h: 55,
        label: "Sacred Geometry (Mid-Air Rendering)",
        onInteract: (state) => {
          const count = (state.flags['geometry_looks'] as number) || 0;
          const msgs = [
            "The geometry shifts when you look at it. It's showing you: the underlying structure of creative work. How everything connects to everything else through invisible lines of resonance.",
            "You look longer. It shows you: your place in the structure. A single node with connections you weren't tracking. Each connection glows when you notice it.",
            "The geometry rearranges to show you: all the things you've made or helped make, their connections, their reach. It's larger than you thought. You sit down in the middle of the temple."
          ];
          state.showNarrator(msgs[Math.min(count, msgs.length - 1)]);
          state.setFlag('geometry_looks', count + 1);
          if (count === 2) { state.addKarma(4); state.addWeirdness(4); }
        }
      }
    ]
  },
  "cosmic-diner": {
    id: "cosmic-diner",
    name: "The Diner at the Edge of Everything",
    description: "The coffee is infinite and changes flavor with your mood. The pie is symbolic and deeply satisfying. The cook is seventeen beings who have agreed to be one. You are near the end of the Spiral.",
    effectType: "void",
    effectColors: ["#000000", "#FF6600"],
    exits: ["memory-swamp", "solarpunk-garden"],
    npcs: ["madame-neon"],
    hotspots: [
      {
        id: "pie",
        x: 42, y: 42, w: 18, h: 16,
        label: "THE SYMBOLIC PIE (End Game Trigger)",
        onInteract: (state) => {
          state.triggerEnding("evaluate");
        }
      },
      {
        id: "coffee",
        x: 20, y: 45, w: 18, h: 20,
        label: "The Infinite Coffee",
        onInteract: (state) => {
          const count = (state.flags['coffee_count'] as number) || 0;
          const flavors = [
            "You drink it. It tastes like the feeling of an idea arriving exactly when needed. You are briefly completely okay.",
            "Another cup. This one tastes like the sound a good crowd makes when something lands. You feel understood.",
            "Third cup. This one: the warmth of having made something that reached further than you thought. The coffee is a jerk. You love it.",
            "Final cup. Tastes like: being exactly where you're supposed to be, even if where you're supposed to be is strange and ongoing."
          ];
          state.showNarrator(flavors[Math.min(count, flavors.length - 1)]);
          state.setFlag('coffee_count', count + 1);
          if (count === 3) { state.addKarma(3); state.addWeirdness(3); }
        }
      },
      {
        id: "menu",
        x: 63, y: 40, w: 20, h: 30,
        label: "Read the Menu",
        onInteract: (state) => {
          state.showNarrator("THE MENU:\n\n• THE BITTERSWEET (served to those who are honest about things)\n• THE LIBERATION SPECIAL (for the truly chaotic)\n• THE COSMIC COMEDY PLATTER (if you've made enough friends)\n• THE TRANSCENDENT (requires all five memory fragments)\n• THE CREATOR'S PLATE (requires the oracle key + seed planted)\n• THE WEIRD GOES PRO (ask your server if you found all the sigils)\n\nAll prices: what you've invested in getting here.\n\nThe coffee is infinite. The pie is symbolic. We hope you understand what we mean by this.");
        }
      },
      {
        id: "cook",
        x: 80, y: 30, w: 18, h: 55,
        label: "Acknowledge the Cook(s)",
        onInteract: (state) => {
          state.addKarma(2);
          state.showNarrator("The seventeen-being cook gestures at you with seventeen different kinds of warmth. They say, in a voice that is sixteen voices: 'WE HAVE BEEN MAKING THIS FOR YOU SPECIFICALLY.' Then they return to cooking something that smells like the best version of everything.");
        }
      },
      {
        id: "corner-booth",
        x: 5, y: 45, w: 15, h: 40,
        label: "Occupied Corner Booth (Someone is Already There)",
        onInteract: (state) => {
          if (!state.flags['booth_visited']) {
            state.setFlag('booth_visited', true);
            state.addKarma(2);
            state.showNarrator("You slide into the booth across from someone who looks like every version of yourself you almost became. They push a Memory Fragment across the table without speaking. You take it. They nod. Neither of you pays for the coffee. Both of you leave a good tip anyway.");
            state.addItem('memory-fragment-5');
          } else {
            state.showNarrator("The booth is empty now. There's a coffee ring and a handwritten note: 'You're going to be fine. Also the pie is good.'");
          }
        }
      }
    ]
  }
};
