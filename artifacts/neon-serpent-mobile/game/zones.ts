import { Zone } from './types';

export const ZONES: Record<string, Zone> = {
  "cosmic-bus-stop": {
    id: "cosmic-bus-stop",
    name: "The Breathing Bus Stop",
    description: "The pavement inhales and exhales. A sign reads: NEXT BUS: EVENTUALLY.",
    gradientColors: ["#0a0014", "#001122", "#000a1a"],
    accentColor: "#00FFFF",
    exits: ["neon-desert", "motel-corridor"],
    npcs: ["zephyr"],
    hotspots: [
      { id: "sign", label: "Insulting Sign", icon: "📋", color: "#00FFFF", x:5, y:20, w:28, h:25,
        onInteract: (s) => {
          const c = (s.flags['sign_count']||0);
          const msgs = ["The sign reads: 'NEXT BUS: EVENTUALLY. It vibrates gently, as if embarrassed.","Now it reads: 'YOU AGAIN? THE BUS DIDN'T COME THE LAST TIME EITHER.'","'FINE. THE BUS IS NOT COMING. HAVE A BLESSED DAY.'"];
          s.showNarrator(msgs[c%msgs.length]); s.setFlag('sign_count',c+1);
        }},
      { id: "trash", label: "Rummage Trash", icon: "🗑️", color: "#888888", x:72, y:55, w:18, h:28,
        condition: (s) => !s.inventory.includes('manifesto'),
        onInteract: (s) => { s.addItem('manifesto'); s.addWeirdness(1); s.showNarrator("You found THE WEIRD MANIFESTO. It smells like blue raspberry and cosmic certainty."); }},
      { id: "bench", label: "Sit on Bench", icon: "🪑", color: "#FFFF00", x:30, y:55, w:35, h:22,
        onInteract: (s) => {
          const c=(s.flags['bench_sits']||0);
          const msgs=["You sit. The bench shifts as if getting comfortable with the idea of you.","Something in the bench approves of this.","You and the bench have a whole thing going now.","The bench has started calling you 'Sport'."];
          s.showNarrator(msgs[Math.min(c,msgs.length-1)]); s.setFlag('bench_sits',c+1);
          if(c===2){s.addWeirdness(1);s.addKarma(1);}
        }},
      { id: "ground", label: "Touch Pavement", icon: "⬡", color: "#00FFFF", x:62, y:76, w:34, h:16,
        onInteract: (s) => { s.addWeirdness(2); s.showNarrator("The pavement exhales warmly. 'Oh,' it says with geological intention. 'You can feel it too.'"); }},
      { id: "synth-console", label: "Cosmic Synth", icon: "", color: "#00FFFF", x:3, y:78, w:22, h:18,
        onInteract: (s) => s.startMinigame('SynthConsole') },
      { id: "tarot-stand", label: "Tarot Stand", icon: "", color: "#FF00FF", x:75, y:15, w:20, h:32,
        onInteract: (s) => s.startMinigame('TarotDraw') },
    ]
  },
  "neon-desert": {
    id: "neon-desert",
    name: "The Neon Marbled Desert",
    description: "Geometric sand glows in shifting gradients. Vending monoliths loom like ancient idols.",
    gradientColors: ["#1a0022", "#0a001a", "#1a000a"],
    accentColor: "#FF00FF",
    exits: ["cosmic-bus-stop", "dream-mall"],
    npcs: ["loco"],
    hotspots: [
      { id: "cactus", label: "Resonant Cactus", icon: "🌵", color: "#39FF14", x:60, y:25, w:18, h:45,
        onInteract: (s) => { s.addWeirdness(1); s.showNarrator("The cactus hums at A440. It has been tuning itself since the desert formed. It sounds like patience made audible."); }},
      { id: "vending", label: "Strange Vending Machine", icon: "🎰", color: "#FF00FF", x:5, y:35, w:22, h:55,
        onInteract: (s) => s.startMinigame('VendingMachine') },
      { id: "sigil-desert", label: "Glowing Sigil", icon: "✦", color: "#FF00FF", x:40, y:58, w:20, h:15,
        condition: (s) => !s.flags['sigil_desert'],
        onInteract: (s) => { s.setFlag('sigil_desert',true); s.addKarma(2); s.showNarrator("You trace the sigil. It copies itself into your memory. Now you carry it."); }},
      { id: "horizon", label: "Moving Horizon", icon: "🌅", color: "#FF6600", x:20, y:13, w:60, h:12,
        onInteract: (s) => { s.addWeirdness(2); s.showNarrator("The horizon is definitely moving. You watch it for a while. It watches back."); }},
      { id: "cactus-harp", label: "Cactus Harp", icon: "", color: "#39FF14", x:2, y:64, w:24, h:36,
        onInteract: (s) => s.startMinigame('CactusHarp') },
      { id: "slot-machine", label: "Karma Slots", icon: "", color: "#FFD700", x:65, y:73, w:30, h:20,
        onInteract: (s) => s.startMinigame('SlotMachine') },
    ]
  },
  "dream-mall": {
    id: "dream-mall",
    name: "The Checkerboard Dream Mall",
    description: "The mall has been open since before malls existed. The storefronts sell emotions.",
    gradientColors: ["#0a000a", "#1a0014", "#0a0014"],
    accentColor: "#FF00FF",
    exits: ["neon-desert", "space-tv", "ritual-arcade"],
    npcs: ["moxie"],
    hotspots: [
      { id: "feelings-depot", label: "Feelings Depot", icon: "🏪", color: "#FF00FF", x:3, y:-5, w:25, h:45,
        onInteract: (s) => {
          if(!s.inventory.includes('bus-pass')){ s.addItem('bus-pass'); s.showNarrator("Feelings Depot had a sale on Cosmic Bus Passes! The clerk said 'you were going to need this eventually.'"); }
          else { s.showNarrator("Feelings Depot is closed for inventory. They're reorganizing the melancholy section again."); }
        }},
      { id: "portal", label: "Portal Emporium", icon: "🌀", color: "#00FFFF", x:72, y:-5, w:25, h:45,
        onInteract: (s) => { s.addWeirdness(2); s.showNarrator("The Portal Emporium sells destinations. Today's special: 'Somewhere better' (sold out), 'Somewhere weirder' (2 for 1), 'Right where you are but different' (always in stock)."); }},
      { id: "fountain", label: "Inexplicable Fountain", icon: "⛲", color: "#00FFFF", x:38, y:38, w:24, h:35,
        onInteract: (s) => {
          if(!s.flags['fountain_wish']){ s.setFlag('fountain_wish',true); s.addKarma(3); s.showNarrator("You make a wish. The coin you throw comes back to you with a note attached: 'WISH RECEIVED. PROCESSING. ALLOW 3-5 ETERNITIES.'"); }
          else { s.showNarrator("The fountain is still processing your wish. It blinks apologetically."); }
        }},
      { id: "emotion-mixer", label: "Emotion Mixer", icon: "", color: "#FF00FF", x:38, y:2, w:24, h:25,
        onInteract: (s) => s.startMinigame('EmotionMixer') },
      { id: "portal-oracle", label: "Portal Oracle", icon: "", color: "#00FFFF", x:3, y:78, w:22, h:17,
        onInteract: (s) => s.startMinigame('PortalOracle') },
    ]
  },
  "space-tv": {
    id: "space-tv",
    name: "Pirate Public Access TV",
    description: "Broadcasting from space since before space was invented. Currently airing.",
    gradientColors: ["#000a00", "#00000a", "#000505"],
    accentColor: "#39FF14",
    exits: ["dream-mall", "motel-corridor"],
    npcs: ["glitch"],
    hotspots: [
      { id: "camera", label: "Broadcast Camera", icon: "📷", color: "#39FF14", x:5, y:25, w:20, h:35,
        onInteract: (s) => { s.addWeirdness(2); s.addKarma(1); s.showNarrator("You look into the camera. Somewhere, 40,000 years away, someone receives the broadcast of your face looking into the camera and feels briefly less alone."); }},
      { id: "tape", label: "Mysterious Tape", icon: "📼", color: "#FF6600", x:72, y:33, w:20, h:25,
        condition: (s) => !s.inventory.includes('glitch-tape'),
        onInteract: (s) => { s.addItem('glitch-tape'); s.showNarrator("You find a glitch tape. It plays differently every time. You suspect all versions are correct."); }},
      { id: "antenna", label: "Cosmic Antenna", icon: "📡", color: "#39FF14", x:40, y:16, w:20, h:25,
        onInteract: (s) => {
          const c=(s.flags['antenna_count']||0); s.setFlag('antenna_count',c+1);
          if(c===0){s.addItem('memory-fragment-1'); s.showNarrator("You adjust the antenna. A memory fragment downloads from the signal. It tastes like momentum.");}
          else { s.showNarrator("The antenna is already tuned. The broadcast is already happening."); }
        }},
      { id: "glitch-mixer", label: "Glitch Mixer", icon: "", color: "#39FF14", x:5, y:65, w:22, h:25,
        onInteract: (s) => s.startMinigame('GlitchMixer') },
      { id: "arcade-cabinet", label: "Arcade Cabinet", icon: "", color: "#FF00FF", x:72, y:5, w:20, h:35,
        onInteract: (s) => s.startMinigame('ArcadeBlast') },
    ]
  },
  "ritual-arcade": {
    id: "ritual-arcade",
    name: "The Ritual Arcade",
    description: "The machines are alive and judging you. The air smells like ozone and something sacred.",
    gradientColors: ["#001400", "#000a00", "#001a00"],
    accentColor: "#39FF14",
    exits: ["dream-mall", "digital-temple", "solarpunk-garden"],
    npcs: ["vyrex"],
    hotspots: [
      { id: "drum-machine", label: "Rhythm Ritual", icon: "🥁", color: "#39FF14", x:5, y:8, w:28, h:55,
        onInteract: (s) => s.startMinigame('RhythmRitual') },
      { id: "frequency-booth", label: "Frequency Dial", icon: "📻", color: "#FF00FF", x:37, y:8, w:28, h:55,
        onInteract: (s) => s.startMinigame('FrequencyDial') },
      { id: "marimba-cabinet", label: "Alien Marimba", icon: "🎵", color: "#00FFFF", x:68, y:8, w:28, h:55,
        onInteract: (s) => s.startMinigame('AlienMarimba') },
      { id: "beat-pad", label: "Beat Pad", icon: "", color: "#39FF14", x:3, y:78, w:28, h:17,
        onInteract: (s) => s.startMinigame('BeatPad') },
      { id: "portal-alignment", label: "Portal Alignment", icon: "", color: "#00FFFF", x:35, y:3, w:30, h:17,
        onInteract: (s) => s.startMinigame('PortalAlignment') },
      { id: "oracle-arcade", label: "Oracle Arcade", icon: "", color: "#FF00FF", x:68, y:78, w:28, h:17,
        onInteract: (s) => s.startMinigame('OracleArcade') },
    ]
  },
  "solarpunk-garden": {
    id: "solarpunk-garden",
    name: "The Floating Garden",
    description: "A garden that exists between frequencies. Things grow here that shouldn't be possible.",
    gradientColors: ["#001a05", "#000a00", "#00150a"],
    accentColor: "#39FF14",
    exits: ["ritual-arcade", "cosmic-diner"],
    npcs: ["bloom"],
    hotspots: [
      { id: "singing-plant", label: "Singing Plant", icon: "🌿", color: "#39FF14", x:5, y:38, w:22, h:45,
        onInteract: (s) => { s.addKarma(2); s.showNarrator("The plant is singing at a frequency that means 'everything is going to be interesting.' You stay to listen for a moment. You feel better about things."); }},
      { id: "seed-well", label: "Seed Well", icon: "🪣", color: "#00FFFF", x:38, y:47, w:24, h:35,
        condition: (s) => !s.inventory.includes('impossible-seed'),
        onInteract: (s) => { s.addItem('impossible-seed'); s.showNarrator("Bloom left an Impossible Seed at the well for you. It glows faintly with potential."); }},
      { id: "garden-gate", label: "Memory Gate", icon: "🚪", color: "#FFFF00", x:72, y:33, w:20, h:50,
        condition: (s) => !s.inventory.includes('memory-fragment-3'),
        onInteract: (s) => { s.addItem('memory-fragment-3'); s.showNarrator("The gate opens to reveal a Memory Fragment — the collaborative part. It feels warm from other hands."); }},
      { id: "chime-tree", label: "Chime Tree", icon: "", color: "#39FF14", x:28, y:5, w:22, h:30,
        onInteract: (s) => s.startMinigame('ChimeTree') },
      { id: "growth-puzzle", label: "Growth Puzzle", icon: "", color: "#39FF14", x:72, y:78, w:22, h:17,
        onInteract: (s) => s.startMinigame('GrowthPuzzle') },
    ]
  },
  "motel-corridor": {
    id: "motel-corridor",
    name: "The Motel of Broken Realities",
    description: "The corridor goes on longer than the building. The carpet knows things.",
    gradientColors: ["#0a0500", "#080300", "#0a0600"],
    accentColor: "#FF6600",
    exits: ["cosmic-bus-stop", "space-tv", "memory-swamp"],
    npcs: ["crunch"],
    hotspots: [
      { id: "room-104", label: "Room 104", icon: "🚪", color: "#FFD700", x:3, y:25, w:18, h:50,
        onInteract: (s) => {
          if(!s.flags['room104']){ s.setFlag('room104',true); s.addKarma(2); s.showNarrator("Room 104 contains: a perfectly made bed, a window that shows a different city than the one outside, and a complimentary note that says 'YOU'RE DOING BETTER THAN YOU THINK.'"); }
          else { s.showNarrator("Room 104 is being cleaned. The housekeeper gives you a look that says 'I know what you found in here.'"); }
        }},
      { id: "ice-machine", label: "Ice Machine", icon: "🧊", color: "#00FFFF", x:40, y:30, w:20, h:40,
        onInteract: (s) => {
          const c=(s.flags['ice_count']||0); s.setFlag('ice_count',c+1);
          if(c===0){s.addItem('memory-fragment-4'); s.showNarrator("The ice machine dispenses a Memory Fragment instead of ice. The fragment expands outward. You realize the machine has been holding this for you.");}
          else { s.showNarrator("The ice machine looks at you and sighs with refrigerant. It has given all it has."); }
        }},
      { id: "vending-motel", label: "Vending Machine", icon: "🎰", color: "#FF00FF", x:75, y:25, w:20, h:50,
        onInteract: (s) => s.startMinigame('VendingMachine') },
      { id: "jukebox", label: "Motel Jukebox", icon: "", color: "#FF6600", x:23, y:75, w:15, h:20,
        onInteract: (s) => s.startMinigame('JukeboxConsole') },
      { id: "dream-maze-door", label: "Room 111", icon: "", color: "#FFFF00", x:57, y:5, w:15, h:22,
        onInteract: (s) => s.startMinigame('DreamMaze') },
    ]
  },
  "memory-swamp": {
    id: "memory-swamp",
    name: "The Phosphorescent Memory Swamp",
    description: "The swamp glows blue with accumulated memory. Things float up that you forgot.",
    gradientColors: ["#000814", "#00050f", "#000a18"],
    accentColor: "#0080FF",
    exits: ["motel-corridor", "cosmic-diner", "solarpunk-garden"],
    npcs: ["zax"],
    hotspots: [
      { id: "memory-pool", label: "Glowing Pool", icon: "🌊", color: "#0080FF", x:25, y:35, w:50, h:35,
        onInteract: (s) => { s.addWeirdness(3); s.showNarrator("You look into the pool. Memories float up — not yours. Someone left them here on purpose. They are beautiful and they are not sad."); }},
      { id: "catfish", label: "Ancient Catfish", icon: "🐟", color: "#0080FF", x:5, y:55, w:20, h:25,
        onInteract: (s) => {
          if(!s.flags['catfish_met']){ s.setFlag('catfish_met',true); s.addKarma(3); s.showNarrator("The catfish is 400 years old. It has seen everything. It tells you: 'Whatever you're worried about — it works out. Not perfectly. But it works out.'"); }
          else { s.showNarrator("The catfish nods at you. It has already told you what it needed to."); }
        }},
      { id: "shrine", label: "Swamp Shrine", icon: "⛩️", color: "#FFFF00", x:72, y:25, w:20, h:50,
        condition: (s) => !s.flags['sigil_swamp'],
        onInteract: (s) => { s.setFlag('sigil_swamp',true); s.addKarma(3); s.showNarrator("You approach the shrine. A Memory Fragment activates inside you without warning. You gain something you didn't know you were missing."); s.addItem('memory-fragment-2'); }},
      { id: "fog-drum", label: "Fog Drum", icon: "", color: "#0080FF", x:5, y:15, w:20, h:35,
        onInteract: (s) => s.startMinigame('FogDrum') },
      { id: "memory-sequencer", label: "Memory Sequencer", icon: "", color: "#0080FF", x:65, y:76, w:28, h:18,
        onInteract: (s) => s.startMinigame('MemorySequencer') },
    ]
  },
  "digital-temple": {
    id: "digital-temple",
    name: "The Digital Temple",
    description: "Sacred geometry rendered in cascading light. The Oracle resides here.",
    gradientColors: ["#0a0a00", "#050500", "#0f0f00"],
    accentColor: "#FFFF00",
    exits: ["ritual-arcade"],
    npcs: ["oracle-9"],
    hotspots: [
      { id: "altar", label: "Sacred Altar", icon: "⛩️", color: "#FFFF00", x:30, y:20, w:40, h:40,
        onInteract: (s) => {
          if(s.inventory.includes('ritual-token') && s.inventory.includes('frequency-crystal') && !s.flags['altar_complete']){
            s.setFlag('altar_complete',true); s.addItem('oracle-key'); s.addKarma(5); s.showNarrator("You place the Ritual Token and Frequency Crystal on the altar. They activate. The Oracle Key materializes from the pattern. Something significant has happened.");
          } else if(s.flags['altar_complete']) { s.showNarrator("The altar glows with completion. You have already done what needed to be done here."); }
          else { s.showNarrator("The altar requires the Ritual Token and the Frequency Crystal. Something should go here. You can feel the shape of it."); }
        }},
      { id: "server-banks", label: "Server Banks", icon: "🖥️", color: "#39FF14", x:3, y:25, w:22, h:50,
        onInteract: (s) => { s.addWeirdness(3); s.showNarrator("The server banks hum with accumulated meaning. Every creative act that was ever uploaded passes through here on its way to becoming signal."); }},
      { id: "terminal", label: "Oracle Terminal", icon: "💻", color: "#FFFF00", x:75, y:25, w:22, h:50,
        onInteract: (s) => {
          if(!s.flags['sigil_temple']){ s.setFlag('sigil_temple',true); s.addKarma(3); s.showNarrator("The terminal accepts your input. It outputs a single word: YES. A sigil burns into your memory."); }
          else { s.showNarrator("The terminal blinks. YES, it repeats. It will keep saying this."); }
        }},
      { id: "circuit-patcher", label: "Circuit Patcher", icon: "", color: "#FFFF00", x:3, y:78, w:22, h:17,
        onInteract: (s) => s.startMinigame('CircuitPatcher') },
      { id: "feedback-organ", label: "Feedback Organ", icon: "", color: "#FFFF00", x:75, y:78, w:22, h:17,
        onInteract: (s) => s.startMinigame('FeedbackOrgan') },
    ]
  },
  "cosmic-diner": {
    id: "cosmic-diner",
    name: "The Diner at the Edge of Everything",
    description: "The coffee is infinite. The pie is symbolic. This is where it ends, or begins.",
    gradientColors: ["#0f0500", "#0a0300", "#0f0600"],
    accentColor: "#FF6600",
    exits: ["memory-swamp", "solarpunk-garden"],
    npcs: ["madame-neon"],
    hotspots: [
      { id: "coffee", label: "Infinite Coffee", icon: "☕", color: "#FF6600", x:2, y:44, w:22, h:35,
        onInteract: (s) => {
          const c=(s.flags['coffee_count']||0);
          const flavors=["You drink it. It tastes like the feeling of an idea arriving exactly when needed.","Another cup. This one tastes like the sound a good crowd makes when something lands.","Third cup. Tastes like: having made something that reached further than you thought.","Final cup. Tastes like: being exactly where you're supposed to be, even if it's strange and ongoing."];
          s.showNarrator(flavors[Math.min(c,flavors.length-1)]); s.setFlag('coffee_count',c+1);
          if(c===3){s.addKarma(3);s.addWeirdness(3);}
        }},
      { id: "corner-booth", label: "Corner Booth", icon: "🪑", color: "#FF6600", x:72, y:65, w:20, h:40,
        onInteract: (s) => {
          if(!s.flags['booth_visited']){ s.setFlag('booth_visited',true); s.addKarma(2); s.addItem('memory-fragment-5'); s.showNarrator("You slide into the booth across from someone who looks like every version of yourself you almost became. They push a Memory Fragment across without speaking."); }
          else { s.showNarrator("The booth is empty. There's a coffee ring and a note: 'You're going to be fine. Also the pie is good.'"); }
        }},
      { id: "trigger-ending", label: "Approach the Counter", icon: "✨", color: "#FF6600", x:25, y:52, w:45, h:40,
        onInteract: (s) => s.triggerEnding('auto') },
      { id: "diner-jukebox", label: "Diner Jukebox", icon: "", color: "#FF6600", x:5, y:8, w:22, h:23,
        onInteract: (s) => s.startMinigame('DinerJukebox') },
      { id: "pie-oracle", label: "Pie Oracle", icon: "", color: "#FF6600", x:72, y:8, w:20, h:23,
        onInteract: (s) => s.startMinigame('PieOracle') },
    ]
  },
};
