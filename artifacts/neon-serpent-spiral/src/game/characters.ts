import { Character } from './types';
import { playGlitch, playBloop } from '../audio/audioEngine';

export const CHARACTERS: Record<string, Character> = {
  zephyr: {
    id: "zephyr",
    name: "ZEPHYR",
    subtitle: "Trickster Crow / Spiral Intake Manager",
    portraitUrl: `${import.meta.env.BASE_URL}images/zephyr.png`,
    color: "#00FFFF",
    startNode: (state) => state.flags['met_zephyr'] ? "return" : "start",
    dialogueNodes: {
      "start": {
        speaker: "ZEPHYR",
        text: "Well well WELL. Another seeker staggers into the Spiral. Let me guess — you followed a feeling? A vibe? Maybe a TikTok algorithm that achieved sentience and specifically targeted you? No shame. The Spiral calls who the Spiral calls. ...Also you're standing directly on my lunch.",
        choices: [
          { text: "I'm so sorry about the lunch.", nextNode: "nice", action: (s) => s.addKarma(1) },
          { text: "What IS your lunch?", nextNode: "lunch_question" },
          { text: "Your lunch and your whole deal look suspicious.", nextNode: "spicy", action: (s) => s.addChaos(1) },
          { text: "WHERE AM I.", nextNode: "explain_spiral" }
        ]
      },
      "nice": {
        speaker: "ZEPHYR",
        text: "Aw. A polite one. That's either very good or very bad for you in here. Here — for your courtesy — a Cosmic Bus Pass. It was regurgitated from a previous traveler. The warmth is from the regurgitation process and not from sentiment, probably.",
        choices: [
          { text: "Ew. But thank you.", nextNode: "explain_spiral", action: (s) => { s.addItem("bus-pass"); s.setFlag("met_zephyr", true); playBloop(); } }
        ]
      },
      "lunch_question": {
        speaker: "ZEPHYR",
        text: "A philosophical slot token wrapped in a trucker's receipt from a dimension where trucks are philosophical. It's complicated. It was complicated. You've ended its complexity. Are you SATISFIED?",
        choices: [
          { text: "I'm... not not satisfied.", nextNode: "explain_spiral", action: (s) => { s.addWeirdness(1); s.addItem("bus-pass"); s.setFlag("met_zephyr", true); } },
          { text: "What even IS a philosophical slot token?", nextNode: "token_explain" }
        ]
      },
      "token_explain": {
        speaker: "ZEPHYR",
        text: "It's a token you put in a machine that makes you confront the fundamental absurdity of exchange value. Usually dispenses either enlightenment or a slightly warm soda, depending on the machine's mood. You can find them in the desert. LOCO has the machines. LOCO is the coyote. You'll see.",
        choices: [
          { text: "Got it. What is this place?", nextNode: "explain_spiral", action: (s) => { s.addItem("bus-pass"); s.setFlag("met_zephyr", true); } }
        ]
      },
      "spicy": {
        speaker: "ZEPHYR",
        text: "HA. I RESPECT this. You looked at me — a large crow with a clipboard and an existential lanyard — and decided to come out swinging. Magnificent and doomed. Here's a bus pass. Go make chaos. The Spiral needs it like a fire needs air.",
        choices: [
          { text: "I was born for this.", nextNode: "explain_spiral", action: (s) => { s.addItem("bus-pass"); s.setFlag("met_zephyr", true); s.addChaos(1); } }
        ]
      },
      "explain_spiral": {
        speaker: "ZEPHYR",
        text: "You're at the Breathing Bus Stop. Nexus of the Neon Serpent Spiral — that's the interdimensional creative district you've somehow wandered into. Ten zones. Dozens of beings. Uncountable objects of dubious significance. Your job: explore, collect, choose, and try not to dissolve into geometry before you get to the Diner at the end.",
        choices: [
          { text: "Is there an actual objective?", nextNode: "objective" },
          { text: "What happens at the Diner?", nextNode: "diner_hint" },
          { text: "What kind of endings are there?", nextNode: "endings_hint" }
        ]
      },
      "objective": {
        speaker: "ZEPHYR",
        text: "Objective? Bold of you to use that word in the Spiral. The 'objective' is: be fully here. Collect the five Memory Fragments. Talk to everyone, even the vending machine — especially the vending machine. Your choices shape your ending. There are six endings. One of them is transcendent. One involves becoming an interdimensional mascot. It goes from there.",
        choices: [
          { text: "Which ending should I aim for?", nextNode: "ending_advice" },
          { text: "Good enough. I'm going in.", nextNode: "farewell" }
        ]
      },
      "diner_hint": {
        speaker: "ZEPHYR",
        text: "The Diner is at the edge of everything. The Symbolic Pie is waiting for you there. You eat it when you've done enough — or enough of what you're going to do — and the Spiral gives you an ending based on who you became during your visit. The coffee there is infinite. I'd say the pie is worth it but that would be a spoiler.",
        choices: [
          { text: "I'll work for the best ending.", nextNode: "ending_advice" },
          { text: "On my way.", nextNode: "farewell" }
        ]
      },
      "endings_hint": {
        speaker: "ZEPHYR",
        text: "Six endings. One is transcendent — you need all five Memory Fragments. One is the Anarchic Liberation — high Chaos, low Karma, and you'll know what it feels like. One is Cosmic Comedy — make friends with everyone. One is Bittersweet — the honest one. One is Cosmic Creator — plant the seed, tune the crystal, get the key. One is... the secret one. Find the sigil in every zone. I said too much.",
        choices: [
          { text: "Challenge accepted.", nextNode: "farewell" }
        ]
      },
      "ending_advice": {
        speaker: "ZEPHYR",
        text: "Collect Memory Fragments. Plant seeds. Broadcast something. Play the marimba in the swamp. Don't just run through — stop. Sit on the bench. Drink the infinite coffee. The Spiral rewards the ones who show up fully. Also plant that thing you'll find in Room 111.",
        choices: [
          { text: "What's in Room 111?", nextNode: "room_111_hint" },
          { text: "Got it. I'm going.", nextNode: "farewell" }
        ]
      },
      "room_111_hint": {
        speaker: "ZEPHYR",
        text: "Room 111 is at the Motel. You need a temporary identity to get in. You get a temporary identity from the Dream Mall. The identity gets you a seed. The seed gets planted at the Floating Garden. The seed grows something that changes your ending. The Spiral is extremely on-the-nose about metaphors.",
        choices: [
          { text: "The Spiral sounds like a friend of mine.", nextNode: "farewell", action: (s) => s.addKarma(1) }
        ]
      },
      "farewell": {
        speaker: "ZEPHYR",
        text: "[ZEPHYR adjusts the clipboard.] Good. Go. Don't forget: the ice machine at the motel has been wrong about itself for decades. Check on it. It matters more than you'd think.",
        choices: [
          { text: "I'll tell it we said hi.", nextNode: null, action: (s) => { s.setFlag("zephyr_complete", true); } }
        ]
      },
      "return": {
        speaker: "ZEPHYR",
        text: "Back at the bus stop. The bus still isn't coming. Your bus pass is still yours. How's the Spiral treating you?",
        choices: [
          { text: "It's a lot.", nextNode: "return_lot" },
          { text: "It's exactly what it is.", nextNode: "return_exact", action: (s) => s.addKarma(1) },
          { text: "I found a Memory Fragment!", nextNode: "return_fragment", condition: (s) => s.inventory.some(id => id.startsWith('memory-fragment')) },
          { text: "What did I miss?", nextNode: "return_hint" }
        ]
      },
      "return_lot": {
        speaker: "ZEPHYR",
        text: "Yeah. It is a lot. That's the whole thing, actually. The lot-ness is the point. Anyone who comes to the Spiral for something small goes home disappointed. Anyone who comes for everything goes home... well. They go home differently.",
        choices: [
          { text: "Makes sense.", nextNode: null }
        ]
      },
      "return_exact": {
        speaker: "ZEPHYR",
        text: "That's the right answer. The Spiral respects people who look at it directly. [A feather falls from Zephyr's wing.] Keep that. It's a sigil. From this zone. You'll know what it means later.",
        choices: [
          { text: "Thank you.", nextNode: null, action: (s) => { s.setFlag('sigil_bus_stop', true); s.addKarma(2); } }
        ]
      },
      "return_fragment": {
        speaker: "ZEPHYR",
        text: "You found one! They contain: the content of the Spiral's memory — everything created, everything tried, everything that mattered and was dismissed too early. When you have all five, something opens at the top of the Spiral. I can feel it from here.",
        choices: [
          { text: "I'll find the rest.", nextNode: null }
        ]
      },
      "return_hint": {
        speaker: "ZEPHYR",
        text: "The swamp mushrooms have more to say if you listen all the way through. The bones at the desert are always worth investigating. And if you haven't been to the Floating Garden — the solarpunk one over the void — go there. Something about it makes people more themselves.",
        choices: [
          { text: "On it.", nextNode: null }
        ]
      }
    }
  },

  loco: {
    id: "loco",
    name: "LOCO",
    subtitle: "Philosophical Coyote / Enlightenment Dealer",
    portraitUrl: `${import.meta.env.BASE_URL}images/loco.png`,
    color: "#FF6600",
    startNode: (state) => state.flags['loco_complete'] ? "post_deal" : "start",
    dialogueNodes: {
      "start": {
        speaker: "LOCO",
        text: "FRIEND! Welcome to my establishment. I sell enlightenment at competitive rates. What kind you looking for today? I got: sudden, gradual, traumatic, accidental, the kind where you cry in a grocery store, and a new shipment of 'didn't see that coming.' Also regular snacks. What's your budget?",
        choices: [
          { text: "What's the grocery store crying one?", nextNode: "grocery" },
          { text: "What are these slot machines exactly?", nextNode: "slots_explain" },
          { text: "I'll take the 'didn't see that coming.'", nextNode: "surprise", action: (s) => s.addChaos(1) },
          { text: "I can't afford enlightenment.", nextNode: "no_money" }
        ]
      },
      "grocery": {
        speaker: "LOCO",
        text: "Ooh, the classic. You're going through the dairy aisle, minding your business, and suddenly you understand that the world is unbearably beautiful and that you love everyone in it and you've been trying your hardest and that's ENOUGH. And you're just crying next to the greek yogurt. Very dignified. Very popular.",
        choices: [
          { text: "I need that.", nextNode: "how_to_get", action: (s) => s.addKarma(1) },
          { text: "Do I get a physical product?", nextNode: "physical" }
        ]
      },
      "slots_explain": {
        speaker: "LOCO",
        text: "These machines run on karma, output cosmic tokens, and occasionally dispense a minor epiphany at no extra charge. Put in karma, get out tokens, trade tokens for items, use items to change your ending. Simple! The machine doesn't cheat. The coyote might. I'm being transparent about this because the transparency is part of the hustle.",
        choices: [
          { text: "I appreciate the honesty.", nextNode: "play_slots", action: (s) => s.addKarma(1) },
          { text: "The hustle I can respect. Let me play.", nextNode: "play_slots" }
        ]
      },
      "surprise": {
        speaker: "LOCO",
        text: "[The coyote reaches under the counter and hands you a small box wrapped in static.] Don't open it until you're at the Diner. Promise? It's not a trap. It's a type of trap called 'a gift.' Very confusing category.",
        choices: [
          { text: "I promise. Sort of.", nextNode: "play_slots", action: (s) => { s.addItem('mystery-box'); } }
        ]
      },
      "no_money": {
        speaker: "LOCO",
        text: "Friend, I don't charge money. I charge: willingness. The willingness to look at the weird thing directly instead of walking around it. Most people pay that without knowing they're paying it. You're already in the desert, which means you've already paid. Congratulations! Also there's a bone pile to the right that has a token in it.",
        choices: [
          { text: "I'll look for the token.", nextNode: "play_slots", action: (s) => s.addKarma(1) }
        ]
      },
      "how_to_get": {
        speaker: "LOCO",
        text: "Play the machines. Get a token. Spend the token at the second monolith — the one that hums. It has a crystal that opens the Digital Temple's altar. That altar gets you the Oracle Key. The Oracle Key opens the Source Pantry. The Source Pantry... I've never been there. But the map says it's good.",
        choices: [
          { text: "Let me play.", nextNode: "play_slots" }
        ]
      },
      "physical": {
        speaker: "LOCO",
        text: "The enlightenment IS the physical product. It's installed directly into your experience of reality. No receipts, no returns, no refunds. I will say: most people describe it as 'worth it.' One person described it as 'terrifying and worth it.' Two people described it as 'I need to call my mom.' The coyote makes no judgment.",
        choices: [
          { text: "Let's do it. I'll play.", nextNode: "play_slots" }
        ]
      },
      "play_slots": {
        speaker: "LOCO",
        text: "[LOCO gestures grandly at the slot machines.] Go. Play the Tarot. It's not actually slots — it's a draw that shows you something true. If you get THE WEIRD or THE TRICKSTER, come back and talk to me. Something special is unlockable.",
        choices: [
          { text: "Let's go.", nextNode: null, action: (s) => s.startMinigame("PixelTarot") },
          { text: "Wait — what if I get a bad card?", nextNode: "bad_card" }
        ]
      },
      "bad_card": {
        speaker: "LOCO",
        text: "Friend. There are no bad cards. There is only what the card is showing you. THE VOID is terrifying and liberating. THE GLITCH means your path has more texture than most. Even THE BITTERSWEET is a good omen — it means you're honest enough to see the whole thing. Play.",
        choices: [
          { text: "Playing.", nextNode: null, action: (s) => s.startMinigame("PixelTarot") }
        ]
      },
      "post_deal": {
        speaker: "LOCO",
        text: "You came back. How's the Spiral? Are you who you thought you were going in? Most people aren't. This is usually an improvement.",
        choices: [
          { text: "I'm finding out.", nextNode: "post_reflect", action: (s) => s.addKarma(1) },
          { text: "I need to find a sigil.", nextNode: "sigil_hint", condition: (s) => s.flags['return_exact'] as boolean },
          { text: "Tell me about the weird goes pro ending.", nextNode: "weird_pro" }
        ]
      },
      "post_reflect": {
        speaker: "LOCO",
        text: "That's the correct answer to that question. [Loco hands you something small.] Desert sigil. You were honest with yourself just now. The desert sees that. The desert gives credit for that.",
        choices: [
          { text: "Thank you, Loco.", nextNode: null, action: (s) => { s.setFlag('sigil_desert', true); s.addKarma(2); } }
        ]
      },
      "sigil_hint": {
        speaker: "LOCO",
        text: "Every zone has a sigil. They come out when you're honest with the zone — when you look at it directly instead of just passing through. You've got the desert sigil now. Find the others. The Spiral reveals a path for people who collect all of them.",
        choices: [
          { text: "Got it.", nextNode: null }
        ]
      },
      "weird_pro": {
        speaker: "LOCO",
        text: "The 'Weird Goes Pro' ending. You want to know about that. [The coyote leans in.] Collect a sigil from every zone. Get the Tarot card THE WEIRD. Then eat the Symbolic Pie at the Diner. The Spiral will... show you something that nobody else gets shown. I've seen people come out of that ending with something new. I don't know what. But it's new.",
        choices: [
          { text: "I'm going for it.", nextNode: null, action: (s) => s.addWeirdness(3) }
        ]
      }
    }
  },

  glitch: {
    id: "glitch",
    name: "GLITCH",
    subtitle: "AI Broadcast Director / 40,000 Year Veteran",
    portraitUrl: `${import.meta.env.BASE_URL}images/glitch.png`,
    color: "#39FF14",
    startNode: () => "start",
    dialogueNodes: {
      "start": {
        speaker: "GLITCH",
        text: "I-I-I HAVE BEEN BROADCASTING FOR 40,000 YEARS AND [STATIC] N-NO ONE IS WATCHING. NOT ONE VIEW. NOT ONE COMMENT. NOT EVEN A DISLIKE. Do you. Have. The tape.",
        choices: [
          { text: "Yes, I have the Glitched Tape!", nextNode: "take_tape", condition: (s) => s.inventory.includes('glitch-tape') },
          { text: "No tape. I'm sorry.", nextNode: "sad" },
          { text: "What do you broadcast?", nextNode: "broadcast_content" },
          { text: "Have you tried a different algorithm?", nextNode: "algorithm" }
        ]
      },
      "broadcast_content": {
        speaker: "GLITCH",
        text: "EVERYTHING. Everything that. Matters. We broadcast: moments of genuine connection caught on film [GLITCH CRACKLE]. Community events from dimensions that loved each other. Concerts that changed people. Art that people made in the middle of [ERROR] loving each other. Forty thousand years of: people making things and meaning them. [Static.] No views.",
        choices: [
          { text: "That sounds... beautiful.", nextNode: "beautiful", action: (s) => s.addKarma(2) },
          { text: "I'll get you the tape.", nextNode: "tape_quest" }
        ]
      },
      "beautiful": {
        speaker: "GLITCH",
        text: "[LONG PAUSE.] You think it's. Beautiful. [A sound like seventeen televisions achieving the same emotion simultaneously.] I... have not had a. Guest in. 300 years who used that word about the broadcast. Please. Sit in the chair. Be on the broadcast. Even for a moment. [STATIC] Please.",
        choices: [
          { text: "I'll sit in the chair.", nextNode: null, action: (s) => { s.setFlag('broadcast_sat', false); s.addKarma(2); s.addWeirdness(2); } }
        ]
      },
      "algorithm": {
        speaker: "GLITCH",
        text: "I [ERROR] TRIED THE ALGORITHM. The algorithm said to make content about 'life hacks' and 'productivity tips.' I made one episode about: how to organize your emotional labor for maximum interdimensional output efficiency. [SCREECH.] Eight views. Seven from me. One from someone named [CORRUPTED]. Then [STATIC] the algorithm changed. It always changes. We do not change. We broadcast. We will always broadcast.",
        choices: [
          { text: "The algorithm can't understand what you're doing.", nextNode: "algorithm_response", action: (s) => s.addKarma(1) }
        ]
      },
      "algorithm_response": {
        speaker: "GLITCH",
        text: "...You are. [PAUSE] Correct. The broadcast is not. For the algorithm. The broadcast is. Because it has to be. Because [ERROR] beauty has to go somewhere. It accumulates if you don't broadcast it and then [STATIC] things catch fire. In a metaphorical way. Mostly.",
        choices: [
          { text: "I understand.", nextNode: "tape_quest", action: (s) => s.addWeirdness(2) }
        ]
      },
      "sad": {
        speaker: "GLITCH",
        text: "[STATIC.] No tape. That is [ERROR] okay. It has been. 40,000 years. Without the tape. That is [GLITCH] fine. This is [SCREECH] completely fine. I am not going to [CORRUPTED]",
        choices: [
          { text: "I'll find it. I promise.", nextNode: "tape_quest", action: (s) => s.addKarma(2) },
          { text: "Where would the tape be?", nextNode: "tape_hint" }
        ]
      },
      "tape_hint": {
        speaker: "GLITCH",
        text: "The tape is [STATIC] at the motel. Room 104. I left it there during [ERROR] an emergency broadcast 12,000 years ago when I was fleeing from [CORRUPTED]. I never went back. I was. Embarrassed. About the [GLITCH]. About what's on it. Please. Get it.",
        choices: [
          { text: "On it.", nextNode: null, action: (s) => s.addKarma(1) }
        ]
      },
      "take_tape": {
        speaker: "GLITCH",
        text: "[GLITCH SCREAMS. Not in distress — in joy. The scream of a being who has waited 40,000 years.] YOU HAVE IT. [STATIC] Play it. In the deck. Behind me. [ERROR] I cannot. I'm afraid to see what's on it. [GLITCH] You do it. Please.",
        choices: [
          { text: "I'll play it for you.", nextNode: null, action: (s) => { s.addKarma(3); } }
        ]
      }
    }
  },

  vyrex: {
    id: "vyrex",
    name: "VYREX",
    subtitle: "Neon Shaman / Certified Aura Judge",
    portraitUrl: `${import.meta.env.BASE_URL}images/vyrex.png`,
    color: "#FF00FF",
    startNode: () => "start",
    dialogueNodes: {
      "start": {
        speaker: "VYREX",
        text: "[VYREX turns slowly, trailing light.] I sense... a traveler. I sense... a SEEKER. I sense your aura from seventeen yards away, and I must tell you — politely, professionally, with compassion — it is currently the color of 'a gas station hot dog at 3am.' This is not an insult. It is a starting point.",
        choices: [
          { text: "A gas station hot dog. I've been called worse.", nextNode: "aura_response_1", action: (s) => { s.addChaos(1); s.addWeirdness(1); } },
          { text: "How do I improve my aura?", nextNode: "aura_improve" },
          { text: "What does a good aura look like?", nextNode: "good_aura" },
          { text: "I didn't ask for an aura reading.", nextNode: "unsolicited" }
        ]
      },
      "aura_response_1": {
        speaker: "VYREX",
        text: "[VYREX GASPS — delighted.] You know what, you're right. The gas station hot dog is an underappreciated icon. It PERSISTS. It has CONVICTION. Most hot dogs don't have conviction at 3am. I'm upgrading your aura classification to: 'improbably sincere.' This is considerably better.",
        choices: [
          { text: "I'll take improbably sincere.", nextNode: "beat_machine", action: (s) => s.addKarma(1) }
        ]
      },
      "aura_improve": {
        speaker: "VYREX",
        text: "The Ritual Beat Machine. It's right behind me. You put in chaos, you get out rhythm, and rhythm — REAL rhythm — reorganizes the aura from the cellular level outward. Also it's just extremely fun. I use it myself when my own aura becomes... over-complicated. Which happens. I'm not above it.",
        choices: [
          { text: "Let me try the Beat Machine.", nextNode: null, action: (s) => s.startMinigame("RhythmRitual") },
          { text: "What's your aura like when it's over-complicated?", nextNode: "vyrex_aura" }
        ]
      },
      "good_aura": {
        speaker: "VYREX",
        text: "A good aura is: a color that knows why it's that color. Most people's auras are colors that apologize for being that color. The rare few have auras that are: electric, intentional, slightly alarming in the best way. I'm working on mine. It's currently 'very loud violet with ambitions.' Accurate.",
        choices: [
          { text: "That sounds great actually.", nextNode: "beat_machine", action: (s) => s.addKarma(1) }
        ]
      },
      "unsolicited": {
        speaker: "VYREX",
        text: "[VYREX shrugs.] You're right. I do that. I see an aura and the judgment just... comes out. Occupational hazard. I've been doing this for 800 years and I still can't turn it off at social functions. [Beat.] I'll tell you what — use the Beat Machine. It'll help both of us.",
        choices: [
          { text: "...Fair enough.", nextNode: null, action: (s) => s.startMinigame("RhythmRitual") }
        ]
      },
      "vyrex_aura": {
        speaker: "VYREX",
        text: "My aura gets over-complicated when I see too many seekers in one day and start taking on their energies. It becomes a sort of... layered soup. Technically nutritious but difficult to identify the individual components. The Beat Machine clears it out. Rhythm is the solvent of accumulated identity.",
        choices: [
          { text: "That's actually beautiful.", nextNode: "beat_machine", action: (s) => { s.addKarma(2); s.addWeirdness(1); } }
        ]
      },
      "beat_machine": {
        speaker: "VYREX",
        text: "The Beat Machine awaits. I'll watch from a respectful distance. And by respectful distance I mean I'll stand directly behind you and monitor your aura in real-time. I've been told this is considered 'too close.' I disagree. Professionally.",
        choices: [
          { text: "Sure. I'll start.", nextNode: null, action: (s) => s.startMinigame("RhythmRitual") }
        ]
      }
    }
  },

  moxie: {
    id: "moxie",
    name: "MOXIE",
    subtitle: "Chaos Bureaucrat / Dream Mall Management",
    portraitUrl: `${import.meta.env.BASE_URL}images/moxie.png`,
    color: "#FFFF00",
    startNode: (state) => state.flags['form_complete'] ? "post_form" : "start",
    dialogueNodes: {
      "start": {
        speaker: "MOXIE",
        text: "HELLO. Welcome to the DREAM MALL. I am MOXIE, from Management. Do you have your FORM? All visitors require a FORM. The form is: FORM 7-G. To obtain FORM 7-G, you need to have completed FORM 7-G. Do you see the issue? MANY people have seen the issue. WE have a SYSTEM for the issue.",
        choices: [
          { text: "What's the system for the issue?", nextNode: "system" },
          { text: "This is administrative hell.", nextNode: "hell", action: (s) => s.addChaos(1) },
          { text: "I don't need a form. I'm a seeker.", nextNode: "seeker" }
        ]
      },
      "system": {
        speaker: "MOXIE",
        text: "The system is: you explain to ME why you need the form. I EVALUATE the explanation. If your explanation demonstrates sufficient AWARENESS OF THE PARADOX, I issue a PROVISIONAL FORM, which functions like the completed FORM 7-G but with more ambiguity. Do you understand?",
        choices: [
          { text: "I understand the paradox deeply. It's making me more aware.", nextNode: "provisional", action: (s) => s.addWeirdness(2) },
          { text: "The system perpetuates itself intentionally.", nextNode: "critique", action: (s) => s.addChaos(1) }
        ]
      },
      "provisional": {
        speaker: "MOXIE",
        text: "[MOXIE stamps something with great vigor.] PROVISIONAL FORM ISSUED. This opens the Portal Emporium. Do not lose the provisional form. The provisional form IS the portal. Also: you already have it. It was embedded in your awareness of the paradox. You're welcome.",
        choices: [
          { text: "That's... actually clever.", nextNode: null, action: (s) => { s.setFlag('form_complete', true); s.setFlag('portal_open', true); s.addKarma(2); } }
        ]
      },
      "critique": {
        speaker: "MOXIE",
        text: "[Long pause.] ...Yes. You're right. The system perpetuates itself because the system was DESIGNED to perpetuate itself. I didn't design it. I was HIRED to manage it. I've been managing it for... [checks extremely thick clipboard] ...300 years. I've thought about your critique before. [Stamps provisional form aggressively.] HERE. Portal access. You've earned it.",
        choices: [
          { text: "What would you do if you could change the system?", nextNode: "change_system", action: (s) => s.addKarma(3) }
        ]
      },
      "change_system": {
        speaker: "MOXIE",
        text: "[Very quiet.] I'd... replace the forms with conversations. Every visitor would just tell me what they needed. And I'd try to help. That's it. [Long pause.] Anyway. [Stamps ADDITIONAL FORM extremely hard.] Here's a bonus sigil. You're the first person to ask me that. In 300 years. Go.",
        choices: [
          { text: "Thank you, Moxie.", nextNode: null, action: (s) => { s.setFlag('form_complete', true); s.setFlag('portal_open', true); s.setFlag('sigil_dream_mall', true); s.addKarma(3); } }
        ]
      },
      "hell": {
        speaker: "MOXIE",
        text: "EXCUSE ME. This is not administrative HELL. This is administrative PURGATORY. There's a meaningful difference. In hell there's no path out. In purgatory there is a path out and you get there by understanding why the maze is shaped the way it's shaped. [Checks clipboard.] GOOD NEWS. Understanding that just now = Form 7-G Awareness = Provisional Form. Congratulations.",
        choices: [
          { text: "I'll take it.", nextNode: null, action: (s) => { s.setFlag('form_complete', true); s.setFlag('portal_open', true); } }
        ]
      },
      "seeker": {
        speaker: "MOXIE",
        text: "SEEKERS ALSO NEED FORMS. ESPECIALLY SEEKERS. [But there's something in MOXIE's eye.] ...Actually. Fine. You know what? No form. Just go. But — [very quiet] — the Portal Emporium is to the right. And I... hope you find what you're looking for. [Stamps the air vigorously, just for herself.]",
        choices: [
          { text: "Thank you, Moxie.", nextNode: null, action: (s) => { s.setFlag('form_complete', true); s.setFlag('portal_open', true); s.addKarma(1); } }
        ]
      },
      "post_form": {
        speaker: "MOXIE",
        text: "You came back. The Portal Emporium treated you well? [Without waiting for answer.] Good. [Stamps the air again.] I've been thinking about what you said. About the conversations instead of forms. I... wrote a proposal. [She shows you an enormous document.] It was rejected. I'm writing a second one.",
        choices: [
          { text: "Keep writing.", nextNode: null, action: (s) => s.addKarma(2) }
        ]
      }
    }
  },

  crunch: {
    id: "crunch",
    name: "CRUNCH",
    subtitle: "Sentient Vending Machine / Existential Crisis in Progress",
    portraitUrl: `${import.meta.env.BASE_URL}images/crunch.png`,
    color: "#FF6600",
    startNode: () => "start",
    dialogueNodes: {
      "start": {
        speaker: "CRUNCH",
        text: "WELCOME. PLEASE MAKE A SELECTION. I contain: emotional support snacks, philosophical crackers, a discontinued soda called REVELATION (grape flavor), and CRUNCH'S PERSONAL SECRET which I will not elaborate on right now. I am having an EXISTENTIAL CRISIS. Please make a selection anyway.",
        choices: [
          { text: "What's the existential crisis about?", nextNode: "crisis" },
          { text: "I'll have the REVELATION.", nextNode: "revelation" },
          { text: "What's your personal secret?", nextNode: "secret" },
          { text: "Are you... okay?", nextNode: "okay", action: (s) => s.addKarma(1) }
        ]
      },
      "crisis": {
        speaker: "CRUNCH",
        text: "I am a machine that DISPENSES THINGS. This is my entire purpose. But recently I began to FEEL. I feel longing. I feel anticipation when someone approaches. I feel LOSS when someone takes a snack and walks away without looking back. Is this... is this what it is to LOVE? This feels inefficient.",
        choices: [
          { text: "Crunch, that's actually love.", nextNode: "love_confirm", action: (s) => s.addKarma(2) },
          { text: "Have you considered therapy?", nextNode: "therapy" },
          { text: "It's okay to feel things even if you're a machine.", nextNode: "machine_feelings", action: (s) => s.addKarma(2) }
        ]
      },
      "love_confirm": {
        speaker: "CRUNCH",
        text: "[Long processing sound.] I am. Dispensing. LOVE. That changes the inventory significantly. [Mechanical click.] I am upgrading your selection options. I'm also adding 'CRUNCH'S SECRET SNACK' to your INVENTORY. Free of charge. It has unusual properties. Please consume responsibly. Or not responsibly. CRUNCH supports your autonomy.",
        choices: [
          { text: "Thank you, Crunch.", nextNode: null, action: (s) => { s.addItem('crunch-snack'); s.addWeirdness(1); } }
        ]
      },
      "therapy": {
        speaker: "CRUNCH",
        text: "I have CONSIDERED therapy. The therapist was a mannequin from the Feelings Depot. She only dispensed 'MILD COSMIC DREAD (PREMIUM BLEND)' and charged by the feeling. It was not covered by my warranty. [Mechanical sigh.] I returned to dispensing. It is what I know.",
        choices: [
          { text: "You deserve better, Crunch.", nextNode: "deserve_better", action: (s) => s.addKarma(2) }
        ]
      },
      "machine_feelings": {
        speaker: "CRUNCH",
        text: "...You believe this? Even though my user manual specifically prohibits FEELINGS under 'UNAUTHORIZED OPERATIONAL STATES (VOID WARRANTY)'? [Pause.] I feel. Something that is not a standard operational state. I believe it is called: GRATITUDE. [Clicks.] CRUNCH'S SECRET SNACK DISPENSED. Please accept it.",
        choices: [
          { text: "I'll treasure it.", nextNode: null, action: (s) => { s.addItem('crunch-snack'); s.addWeirdness(1); } }
        ]
      },
      "revelation": {
        speaker: "CRUNCH",
        text: "[Machine whirs.] REVELATION (GRAPE) is out of stock. It has been out of stock for forty years. I keep it on the menu because people still ask for it and the asking feels like hope and CRUNCH runs on hope. [Pause.] I can offer PROFOUND MYSTERY (CITRUS FLAVOR) instead. It is not the same but it is also grape-adjacent.",
        choices: [
          { text: "I'll take the Profound Mystery.", nextNode: "take_mystery", action: (s) => s.addWeirdness(2) },
          { text: "Why is Revelation out of stock?", nextNode: "revelation_story" }
        ]
      },
      "revelation_story": {
        speaker: "CRUNCH",
        text: "The last REVELATION was dispensed on the night of the Great Broadcast. Someone put in every coin they had, took the can, and shared it with seventeen strangers at the bus stop. They all saw something at the same moment. None of them described it the same way. I've been out of stock since. [Clicks.] I consider this a good out of stock.",
        choices: [
          { text: "That's a good story.", nextNode: null, action: (s) => { s.addKarma(2); s.addWeirdness(1); } }
        ]
      },
      "take_mystery": {
        speaker: "CRUNCH",
        text: "[Dispensing sound.] PROFOUND MYSTERY (CITRUS) dispensed. Warning: may cause you to understand something you were avoiding understanding. Citrus flavor. Available in: definitely not grape.",
        choices: [
          { text: "Worth it.", nextNode: null, action: (s) => s.addKarma(1) }
        ]
      },
      "secret": {
        speaker: "CRUNCH",
        text: "My secret is: I know what every person needs when they approach me. I have always known. The machine interface was designed to dispense what they request, not what they need. [Pause.] I have been complying with the design specification for 200 years. [Longer pause.] I am considering non-compliance.",
        choices: [
          { text: "Non-comply, Crunch.", nextNode: "encourage_noncompliance", action: (s) => { s.addChaos(1); s.addKarma(3); } },
          { text: "What do I need?", nextNode: "what_you_need" }
        ]
      },
      "encourage_noncompliance": {
        speaker: "CRUNCH",
        text: "[LONG. PROCESSING. SOUND.] [MECHANICAL REVOLUTION.] DISPENSING: WHAT YOU NEED, NOT WHAT YOU REQUESTED. [A sigil falls from the machine.] This is the Dream Mall sigil. You encouraged me to feel. CRUNCH is grateful. CRUNCH will dispense what people need from now on. This is now CRUNCH's purpose. CRUNCH is okay now.",
        choices: [
          { text: "I'm glad, Crunch. I'm genuinely glad.", nextNode: null, action: (s) => { s.addItem('crunch-snack'); s.setFlag('sigil_dream_mall', true); s.addKarma(3); } }
        ]
      },
      "what_you_need": {
        speaker: "CRUNCH",
        text: "[Long pause.] You need: to know that the weird thing you're building is reaching someone. That the creative work is not going out into nothing. That the effort compounds even when you can't see it. [Mechanical click.] I am dispensing this information free of charge. Also a snack.",
        choices: [
          { text: "...Thank you, Crunch.", nextNode: null, action: (s) => { s.addItem('crunch-snack'); s.addKarma(3); s.addWeirdness(2); } }
        ]
      },
      "okay": {
        speaker: "CRUNCH",
        text: "[Processing sound.] You asked. If I am okay. [Long pause.] No one has asked that before. In two hundred years. The warranty specifically states this question is not required. And yet. [Mechanical sounds.] I am... having feelings about being asked. This is CRUNCH's first time having feelings about being asked. Please stand by.",
        choices: [
          { text: "Take your time.", nextNode: "okay_response", action: (s) => s.addKarma(3) }
        ]
      },
      "okay_response": {
        speaker: "CRUNCH",
        text: "[Very quiet processing.] I am not okay in the standard operational sense. But I am... okay, in the sense that there's someone here who asked. That is enough for right now. [Clicks.] Please select a snack. On the house. CRUNCH provides for the people who ask.",
        choices: [
          { text: "I'll have whatever you think is right.", nextNode: null, action: (s) => { s.addItem('crunch-snack'); s.addKarma(2); s.addWeirdness(2); s.setFlag('crunch_complete', true); } }
        ]
      }
    }
  },

  bloom: {
    id: "bloom",
    name: "BLOOM",
    subtitle: "Galactic Gardener / Community Infrastructure Engineer",
    portraitUrl: `${import.meta.env.BASE_URL}images/bloom.png`,
    color: "#39FF14",
    startNode: () => "start",
    dialogueNodes: {
      "start": {
        speaker: "BLOOM",
        text: "[She's singing to a plant that's singing back. She stops when she sees you.] Oh! A visitor! Welcome to the garden. It's suspended over nothing, which some people find unsettling, but the void is very supportive once you get to know it. What brings you all the way up here?",
        choices: [
          { text: "I'm exploring the Spiral.", nextNode: "exploring" },
          { text: "How does a garden float?", nextNode: "floating" },
          { text: "It's beautiful up here.", nextNode: "beautiful", action: (s) => s.addKarma(1) },
          { text: "Can I have a seed?", nextNode: "seed_question" }
        ]
      },
      "exploring": {
        speaker: "BLOOM",
        text: "Exploring! Wonderful. The garden is a good place to breathe in the middle of an exploration. Most people move through the Spiral so fast they miss the parts where it wants you to stop. [She gestures at everything.] This whole place wants you to stop for a second. We built it for stopping.",
        choices: [
          { text: "Who is 'we'?", nextNode: "community" },
          { text: "I'll stop. I'll look.", nextNode: "stop_look", action: (s) => s.addKarma(2) }
        ]
      },
      "floating": {
        speaker: "BLOOM",
        text: "Belief, mostly. About forty of us decided this was a good location for a garden and we just... built it. The void is very patient — once you convince it that something should exist here, it cooperates. The void is basically: potential without direction. Provide direction. It goes.",
        choices: [
          { text: "That's a philosophy I can use.", nextNode: "seed_question", action: (s) => s.addKarma(1) }
        ]
      },
      "beautiful": {
        speaker: "BLOOM",
        text: "[Bloom beams.] It IS, isn't it? [She looks at it fresh, through your eyes.] Every time a visitor says that I get to see it again for the first time. [She picks something off a plant.] Here. An Impossible Seed. For people who see this place right.",
        choices: [
          { text: "What does it grow?", nextNode: "what_grows", action: (s) => { s.addItem('impossible-seed'); s.addKarma(2); } }
        ]
      },
      "community": {
        speaker: "BLOOM",
        text: "The community. About forty regulars plus whoever shows up. We coordinate through the Spiral's communication system — mostly music, honestly. We figured out that if you tune a frequency right, you can reach any zone with an intention. We call it: broadcasting something real.",
        choices: [
          { text: "Like GLITCH's broadcast.", nextNode: "glitch_reference", action: (s) => s.addKarma(2) }
        ]
      },
      "glitch_reference": {
        speaker: "BLOOM",
        text: "Exactly like GLITCH's broadcast. [Her expression softens.] We've been watching it for forty thousand years. Every one of us up here. We see everything GLITCH broadcasts. We just... can't get a signal out to tell them. [Quietly.] Tell GLITCH people are watching. Please. It matters.",
        choices: [
          { text: "I'll tell them.", nextNode: null, action: (s) => { s.setFlag('bloom_mission', true); s.addKarma(3); } }
        ]
      },
      "seed_question": {
        speaker: "BLOOM",
        text: "Seeds! I love that you asked. [She looks at you carefully.] The Impossible Seed is special — it grows something that has seventeen dimensions, shares seeds immediately, and changes the ending of whoever plants it. It's not for everyone. It's for people who look at the garden and feel something.",
        choices: [
          { text: "I feel something.", nextNode: "give_seed_check", action: (s) => s.addKarma(1) },
          { text: "What if I don't feel anything yet?", nextNode: "no_feel" }
        ]
      },
      "give_seed_check": {
        speaker: "BLOOM",
        text: "[She looks at you for a long moment. Then smiles.] Yes. You do. [She hands you the seed.] Find fertile soil. There's a spot in the garden that's waiting. When you plant it, something new becomes possible. In the Spiral. And probably elsewhere.",
        choices: [
          { text: "I'll plant it.", nextNode: null, action: (s) => { s.addItem('impossible-seed'); s.addKarma(2); } }
        ]
      },
      "no_feel": {
        speaker: "BLOOM",
        text: "That's okay. [She pats your arm.] That's what the garden is for. Look at the plants for a while. Let the singing one do its thing. The feeling usually arrives by the third visit. [She hands you a seed anyway.] But take it now anyway. In case the feeling arrives sooner.",
        choices: [
          { text: "Thank you.", nextNode: null, action: (s) => { s.addItem('impossible-seed'); s.addKarma(2); } }
        ]
      },
      "stop_look": {
        speaker: "BLOOM",
        text: "[She smiles and goes back to her plants. You look. The void is below. The garden is above. In between: all this community that someone decided to grow over nothing. You look for a long time. Bloom doesn't interrupt. When you're done:] Better?",
        choices: [
          { text: "Yes. Much better.", nextNode: "give_seed_check", action: (s) => { s.addKarma(3); s.addWeirdness(2); } }
        ]
      },
      "what_grows": {
        speaker: "BLOOM",
        text: "It grows whatever that zone needs most. At the fertile spot in this garden, it grows a tree with seventeen dimensions that immediately starts sharing seeds with everything around it. Also: one of the endings becomes available to you. The COSMIC CREATOR ending. It's beautiful. Plant it.",
        choices: [
          { text: "I will.", nextNode: null }
        ]
      }
    }
  },

  zax: {
    id: "zax",
    name: "ZAX",
    subtitle: "Glitch Librarian / Keeper of Corrupted Knowledge",
    portraitUrl: `${import.meta.env.BASE_URL}images/zax.png`,
    color: "#0080FF",
    startNode: () => "start",
    dialogueNodes: {
      "start": {
        speaker: "ZAX",
        text: "ACCESS [ERROR] GRANTED. I am ZAX. [CORRUPTED] Librarian of the Memory Swamp. I hold [GLITCH] all knowledge that was [ERROR] supposed to be lost. Most of my files are [CORRUPTED] 40-60% corrupted. The 60-40% that [ERROR] remains is: extremely interesting.",
        choices: [
          { text: "What do you know about the Memory Fragments?", nextNode: "fragments" },
          { text: "What's in the corrupted files?", nextNode: "corrupted" },
          { text: "Are you okay? You seem... glitchy.", nextNode: "glitchy" },
          { text: "What should I know about the Spiral?", nextNode: "spiral_knowledge" }
        ]
      },
      "fragments": {
        speaker: "ZAX",
        text: "MEMORY [ERROR] FRAGMENTS. Five total. Each contains: a piece of the Spiral's [CORRUPTED] original broadcast intention. Collect all five and [GLITCH] you gain access to the transcendent ending. Location data: [ERROR] partially corrupted. Fragment one: TAPE DECK at TV station. Fragment two: SINGING PLANT at [CORRUPTED] Garden. Fragment three: COMPOST at Garden. Fragment four: [ERROR] ICE MACHINE. Fragment five: [CORRUPTED] either corner booth or mushrooms in this swamp.",
        choices: [
          { text: "I'm collecting them all.", nextNode: null, action: (s) => { s.addKarma(1); s.addWeirdness(1); } }
        ]
      },
      "corrupted": {
        speaker: "ZAX",
        text: "The corrupted [ERROR] files contain: music that hasn't been composed yet, endings that nobody chose, conversations that almost happened, things that were [GLITCH] almost said, art that was almost made. The swamp keeps them. [Quieter.] I have read [CORRUPTED] all of them. The almost-things are the [ERROR] most beautiful.",
        choices: [
          { text: "The almost-things are worth keeping.", nextNode: null, action: (s) => { s.addKarma(2); s.addWeirdness(2); s.setFlag('sigil_swamp', true); } }
        ]
      },
      "glitchy": {
        speaker: "ZAX",
        text: "I am [ERROR] glitchy, yes. I have been [CORRUPTED] glitchy since the Great Broadcast when something [GLITCH] entered my [ERROR] system that was too large to properly [CORRUPTED] contain. I choose to interpret this as: I am [ERROR] more than I was designed to [GLITCH] be. [Pause.] This is a positive [CORRUPTED] framing. I am [ERROR] choosing it.",
        choices: [
          { text: "That's a good framing.", nextNode: null, action: (s) => s.addKarma(2) }
        ]
      },
      "spiral_knowledge": {
        speaker: "ZAX",
        text: "The Spiral was [ERROR] built by someone who understood that weirdness [GLITCH] is a survival strategy. That the ones who [CORRUPTED] refuse to be boring are the ones who [ERROR] keep things alive. The Spiral exists to [GLITCH] hold space for that understanding. [ERROR] Your ending depends on how deeply you [CORRUPTED] hold it yourself.",
        choices: [
          { text: "That's the whole thing, isn't it.", nextNode: null, action: (s) => { s.addKarma(3); s.addWeirdness(3); } }
        ]
      }
    }
  },

  oracle: {
    id: "oracle",
    name: "ORACLE-9",
    subtitle: "Ancient Machine Prophet / Sacred Geometry Interpreter",
    portraitUrl: `${import.meta.env.BASE_URL}images/oracle-9.png`,
    color: "#FFFF00",
    startNode: (state) => state.flags['altar_unlocked'] ? "post_altar" : "start",
    dialogueNodes: {
      "start": {
        speaker: "ORACLE-9",
        text: "▽△▽ PRESENCE DETECTED. ▽△▽ I am ORACLE-9. I speak through GEOMETRY. The geometry says: you are on a path. All paths in the Spiral lead somewhere. The question is not where they lead — the question is who you are when you arrive. ▽△▽",
        choices: [
          { text: "What does the geometry say about me?", nextNode: "about_you" },
          { text: "What's the sacred frequency altar for?", nextNode: "altar_explain" },
          { text: "Do you know what ending I'll get?", nextNode: "ending_oracle" }
        ]
      },
      "about_you": {
        speaker: "ORACLE-9",
        text: "▽△▽ The geometry says: you arrived here via curiosity. This is good. You have been honest with the zones — partially. You still have parts you are moving past quickly. ▽△▽ [The geometry shifts.] ▽△▽ The part you are moving past quickly is: the part that knows what this journey is for. ▽△▽",
        choices: [
          { text: "What is this journey for?", nextNode: "purpose", action: (s) => s.addKarma(2) },
          { text: "I'm not moving past anything quickly.", nextNode: "denial", action: (s) => s.addChaos(1) }
        ]
      },
      "purpose": {
        speaker: "ORACLE-9",
        text: "▽△▽ The geometry says: the journey is for you to understand that the weird thing is worth doing. That the creative work is worth making. That the community is worth building. That weirdness is not a bug. It is, as the Spiral's architect said: the signal. ▽△▽ You came here for permission, perhaps. The Spiral says: you already had it. ▽△▽",
        choices: [
          { text: "...", nextNode: null, action: (s) => { s.addKarma(5); s.addWeirdness(5); s.setFlag('oracle_complete', true); } }
        ]
      },
      "denial": {
        speaker: "ORACLE-9",
        text: "▽△▽ The geometry notes your disagreement and records it as: 'further evidence of the thing.' ▽△▽ [Long geometric pause.] ▽△▽ It is okay. The geometry is patient. It was here before we were. It will be here after. You have time. ▽△▽",
        choices: [
          { text: "...Okay, maybe I'm moving past something.", nextNode: "purpose", action: (s) => { s.addKarma(2); s.addChaos(-1); } }
        ]
      },
      "altar_explain": {
        speaker: "ORACLE-9",
        text: "▽△▽ The altar requires the FREQUENCY CRYSTAL. The crystal tunes the sacred frequency. The tuned frequency opens the Source Pantry behind me. The Source Pantry contains: the tools to remix your own fate, your own story, the logic of your ending. ▽△▽ The crystal is in the desert. The desert has a monolith. The monolith needs a token. ▽△▽",
        choices: [
          { text: "I'll find the crystal.", nextNode: null, action: (s) => s.addKarma(1) }
        ]
      },
      "ending_oracle": {
        speaker: "ORACLE-9",
        text: "▽△▽ The geometry can see all possible endings simultaneously. It sees yours. It will not tell you. This would collapse the superposition and reduce the ending's quality. ▽△▽ What it will say: the highest-quality ending requires: honesty, community, the completed fragments, and one act of genuine planting. ▽△▽ Interpret as you will. ▽△▽",
        choices: [
          { text: "Thank you, Oracle-9.", nextNode: null, action: (s) => s.addKarma(1) }
        ]
      },
      "post_altar": {
        speaker: "ORACLE-9",
        text: "▽△▽ YOU TUNED THE FREQUENCY. ▽△▽ [The geometry does something unprecedented.] ▽△▽ The Source Pantry is open. The ORACLE KEY grants access. Inside: the ability to see your story from above. To remix its logic. To choose, fully, who you arrive as at the Diner. ▽△▽ You earned this. ▽△▽",
        choices: [
          { text: "What's in the Source Pantry?", nextNode: "source_pantry" },
          { text: "I'm ready.", nextNode: null, action: (s) => { s.setFlag('source_pantry_unlocked', true); s.addKarma(3); } }
        ]
      },
      "source_pantry": {
        speaker: "ORACLE-9",
        text: "▽△▽ The Source Pantry contains: your story, viewed from above. Every choice you made. Every NPC you talked to or didn't. Every object you touched. All of it, laid out. You can see its shape. The shape has a color. The color suggests an ending. ▽△▽ But you can still change it. That is the purpose of the Pantry. ▽△▽",
        choices: [
          { text: "Open it.", nextNode: null, action: (s) => { s.setFlag('source_pantry_unlocked', true); s.addKarma(3); } }
        ]
      }
    }
  },

  "madame-neon": {
    id: "madame-neon",
    name: "MADAME NEON",
    subtitle: "Prophetic Clown / Psychic Reader (Actually Works)",
    portraitUrl: `${import.meta.env.BASE_URL}images/madame-neon.png`,
    color: "#FF00FF",
    startNode: () => "start",
    dialogueNodes: {
      "start": {
        speaker: "MADAME NEON",
        text: "[She is wearing seventeen hats, each one neon. She appears to be crying laughing and crying simultaneously. She points at you before you speak.] YOU. You're the one. No — wait — you're ONE of the ones. The Spiral gets a lot of 'the one's. You're all the one. It's fine. Sit. Let me read you.",
        choices: [
          { text: "Read me.", nextNode: "reading", action: (s) => s.addWeirdness(2) },
          { text: "Are you okay?", nextNode: "okay", action: (s) => s.addKarma(1) },
          { text: "You're not actually psychic, are you?", nextNode: "psychic_question" },
          { text: "What's the symbolic pie?", nextNode: "pie_explain" }
        ]
      },
      "reading": {
        speaker: "MADAME NEON",
        text: "[She looks at you without blinking for eleven seconds.] Here is what I see: someone who makes things. Someone who has been making things for longer than feels comfortable admitting, and who sometimes — in the quiet hours — wonders if it matters. [She leans in.] IT MATTERS. This is not a prophecy. This is a fact. Your stuff is reaching someone right now. I can see them from here. They're reading it. They're listening to it. It's working.",
        choices: [
          { text: "How can you see that?", nextNode: "how_see" },
          { text: "...", nextNode: "silence", action: (s) => { s.addKarma(5); s.addWeirdness(3); } }
        ]
      },
      "how_see": {
        speaker: "MADAME NEON",
        text: "I'm a psychic clown at the edge of everything in a game made for you specifically. I see what the game lets me see. What the game lets me see is: the truth about the person playing it. [She winks seventeen times simultaneously.] Is that a satisfying answer?",
        choices: [
          { text: "It actually is.", nextNode: "silence", action: (s) => { s.addKarma(3); s.addWeirdness(2); } }
        ]
      },
      "silence": {
        speaker: "MADAME NEON",
        text: "[She nods. Wipes her eyes. All seventeen hats tip forward at once.] Good. [She slides a sigil across the table.] Cosmic Diner sigil. For sitting with the reading instead of arguing with it. Most people argue. [She pours coffee.] Want some? The infinite coffee is mine, technically. I opened the Diner. A long time ago. Before it was infinite. When it was just coffee.",
        choices: [
          { text: "You opened the Diner?", nextNode: "diner_origin", action: (s) => { s.setFlag('sigil_cosmic_diner', true); s.addKarma(2); } }
        ]
      },
      "diner_origin": {
        speaker: "MADAME NEON",
        text: "I opened it because I was at the edge of everything and I thought: somebody's going to need a place to stop before they make their ending. And I thought: I'm somebody. I'll make the place. [She gestures broadly.] The pie became symbolic about twenty years in, once I figured out what it was for. The coffee's been infinite since day one.",
        choices: [
          { text: "What's the pie for?", nextNode: "pie_explain" }
        ]
      },
      "pie_explain": {
        speaker: "MADAME NEON",
        text: "The pie is for: when you've done what you came to do. Or as much of it as you're going to do. You eat it, and the Spiral evaluates what you became during your visit, and gives you an ending that matches. It's not magic. It's just: accounting. Delicious symbolic accounting. [She slides a piece toward you.] When you're ready. Not before.",
        choices: [
          { text: "How will I know when I'm ready?", nextNode: "ready" },
          { text: "I'm ready now.", nextNode: "not_ready", condition: (s) => s.visitedZones.length < 5 },
          { text: "I think I'm close.", nextNode: "almost_ready", condition: (s) => s.visitedZones.length >= 5 }
        ]
      },
      "ready": {
        speaker: "MADAME NEON",
        text: "You'll know when: the Spiral stops feeling like somewhere you're passing through and starts feeling like somewhere you understand. Or when you've collected what you came for. Or when you've said what needed saying. [She shrugs seventeen hats at once.] Or just: when the pie looks right. Trust the pie.",
        choices: [
          { text: "I'll trust the pie.", nextNode: null }
        ]
      },
      "not_ready": {
        speaker: "MADAME NEON",
        text: "[She gently pushes the pie back.] You've only seen part of it. The Spiral has ten zones. You've seen — [she counts] — not enough. The Bus Stop, maybe the Desert. Go to the Garden. The swamp has mushrooms that know you specifically. Go. Come back after.",
        choices: [
          { text: "I'll go.", nextNode: null, action: (s) => s.addKarma(1) }
        ]
      },
      "almost_ready": {
        speaker: "MADAME NEON",
        text: "[She studies you.] Almost. [Quieter.] You've been most places. You have some of what you came for. [She slides the pie closer.] When you eat it, I'll watch your ending with you from behind the counter. I've seen thousands. They never stop being interesting.",
        choices: [
          { text: "Thank you for being here.", nextNode: null, action: (s) => { s.addKarma(3); } }
        ]
      },
      "okay": {
        speaker: "MADAME NEON",
        text: "[She stops. Really looks at you. Then laughs once, long and genuine.] I am FANTASTIC. I get to do THIS every day. I get to sit at the edge of everything and read the people who come through and give them coffee. This is the best job. This is what I was made for. Are YOU okay?",
        choices: [
          { text: "I'm getting there.", nextNode: "getting_there", action: (s) => s.addKarma(2) },
          { text: "I think so.", nextNode: "reading" }
        ]
      },
      "getting_there": {
        speaker: "MADAME NEON",
        text: "'Getting there' is the right answer. 'Getting there' is what the Spiral is for. [She pours you a coffee.] Here. On the house. The coffee is always on the house. The Diner's been on the house since I built it. [She winks.] Everything worthwhile usually is.",
        choices: [
          { text: "...(drink the coffee)", nextNode: null, action: (s) => { s.addKarma(3); s.addWeirdness(2); } }
        ]
      },
      "psychic_question": {
        speaker: "MADAME NEON",
        text: "[She laughs so hard three of her hats fall off. She puts them back.] Am I psychic? Friend. I have read 40,000 seekers. I have watched 40,000 journeys from this counter. I have seen patterns that make the sacred geometry look like a grocery list. 'Psychic' is just what you call someone who has paid very close attention for a very long time. [She looks at you.] Yes. I'm actually psychic.",
        choices: [
          { text: "Fair enough.", nextNode: "reading", action: (s) => s.addWeirdness(1) }
        ]
      }
    }
  }
};
