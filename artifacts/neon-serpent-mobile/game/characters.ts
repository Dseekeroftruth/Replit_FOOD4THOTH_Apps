import { Character } from './types';

export const CHARACTERS: Record<string, Character> = {
  "zephyr": {
    id: "zephyr", name: "Zephyr", subtitle: "Cosmic Management (self-appointed)", color: "#00FFFF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "ZEPHYR",
        text: "You again. Look — the bus isn't coming. It hasn't come in forty-three years and it's not starting now. But since you're here and clearly the kind of person who interacts with things — you might as well go find the weird.",
        choices: [
          { text: "What exactly is your job here?", nextNode: "job" },
          { text: "Where should I actually go?", nextNode: "travel" },
          { text: "You seem suspiciously calm about this.", nextNode: "calm" },
        ]
      },
      "job": {
        id: "job", speaker: "ZEPHYR",
        text: "Management. Loosely defined. The universe posted the listing, I didn't read the fine print, here we are. I observe. I occasionally redirect. I give useful things to people who'll actually do something with them. You seem like that type.",
        choices: [
          { text: "Do I actually seem like that?", nextNode: "look" },
          { text: "Has anyone not been that type?", nextNode: "others" },
        ]
      },
      "look": {
        id: "look", speaker: "ZEPHYR",
        text: "More than most. The ones who wait for the bus are waiting for permission. You started poking things immediately. That's the signal I look for. Permission is for people who haven't figured out the trick yet.",
        choices: [{ text: "What's the trick?", nextNode: "trick" }]
      },
      "trick": {
        id: "trick", speaker: "ZEPHYR",
        text: "The trick is that there is no bus. There's just the pavement breathing and the sign being passive-aggressive and the weird stuff happening at the edges if you go look at it. The trip is the destination. Classic, I know. Still true.",
        choices: [{ text: "I'll go look at the edges.", nextNode: null }]
      },
      "others": {
        id: "others", speaker: "ZEPHYR",
        text: "Oh, plenty. Most of them are still at the bus stop in a more metaphorical sense. Waiting for the right moment, the right opportunity, the right version of themselves. The bus they're waiting for doesn't run that route.",
        choices: [{ text: "That's bleak.", nextNode: "bleak" }]
      },
      "bleak": {
        id: "bleak", speaker: "ZEPHYR",
        text: "Only if you're waiting. If you're moving it's just landscape.",
        choices: [{ text: "Fair enough.", nextNode: null }]
      },
      "calm": {
        id: "calm", speaker: "ZEPHYR",
        text: "I've been here long enough that calm is the only reasonable response. The cosmic machinery doesn't accelerate because you're anxious. It does what it does. You might as well be interestingly present while it does it.",
        choices: [{ text: "Wise and slightly infuriating.", nextNode: null }]
      },
      "travel": {
        id: "travel", speaker: "ZEPHYR",
        text: "The Neon Desert is weird in a way that teaches you something. The Motel is weird in a way that unsettles you productively. The Diner at the edge — that's the destination, if you're collecting what needs collecting. The Memory Fragments. Five of them. Bring them there.",
        choices: [
          { text: "What happens at the Diner?", nextNode: "diner" },
          { text: "Got it. Thanks.", nextNode: null },
        ]
      },
      "diner": {
        id: "diner", speaker: "ZEPHYR",
        text: "The right version of the ending. The one where the whole broadcast resolves. Don't go empty-handed. Madame Neon has seen everything, but she respects people who bring their full collection.",
        choices: [{ text: "I'll get them all.", nextNode: null }]
      },
    }
  },

  "loco": {
    id: "loco", name: "Loco", subtitle: "Desert Philosopher & Occasional Trickster", color: "#FF6600",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "LOCO",
        text: "You made it to the desert. Good. The weird thing about the desert is it only looks empty. It's actually full as hell — just of different stuff than you expect. Residue. Signal. The memory of water. The specific kind of silence that's actually loud.",
        choices: [
          { text: "What do you do out here?", nextNode: "do" },
          { text: "You said 'full as hell.' What's actually out here?", nextNode: "things" },
        ]
      },
      "do": {
        id: "do", speaker: "LOCO",
        text: "Survive. Philosophize. Steal things that nobody's using and redistribute them according to desert logic. Check in on the cactus — it's going through something, has been for forty years, I respect its process. Mostly I watch what people do when they think they're alone.",
        choices: [
          { text: "What do people do?", nextNode: "people" },
          { text: "What does the cactus do?", nextNode: "cactus" },
        ]
      },
      "people": {
        id: "people", speaker: "LOCO",
        text: "They get honest. The desert does that. Strip away the social performance and people either get very real or very weird. Most get both simultaneously. It's my favorite genre.",
        choices: [{ text: "Which am I?", nextNode: "which" }]
      },
      "which": {
        id: "which", speaker: "LOCO",
        text: "Both. Obviously. Why do you think I'm talking to you?",
        choices: [{ text: "Fair. Thanks.", nextNode: null }]
      },
      "cactus": {
        id: "cactus", speaker: "LOCO",
        text: "It hums at A440. Has been for decades. It decided one day that its frequency was correct and stopped compromising. I consider it a mentor in that sense.",
        choices: [{ text: "I should go talk to it.", nextNode: null }]
      },
      "things": {
        id: "things", speaker: "LOCO",
        text: "Memory. Residual broadcast. The sonic imprint of things that almost happened. The sigils — those are real. I've traced three. Each one downloads something directly into whoever touches it. Hard to explain. Easy to experience.",
        choices: [
          { text: "How do you survive here?", nextNode: "survive" },
          { text: "Where are the sigils?", nextNode: "sigils" },
        ]
      },
      "survive": {
        id: "survive", speaker: "LOCO",
        text: "Stop calling it survival, start calling it residence. Big shift. Once you're not trying to get through the desert and you're just in it — everything the desert has gets available to you. Which is more than it looks like.",
        choices: [{ text: "I'll remember that.", nextNode: null }]
      },
      "sigils": {
        id: "sigils", speaker: "LOCO",
        text: "They're where you'd least expect. Or exactly where you'd expect, if you've stopped expecting in the normal way. Look at the ground. Look at the things nobody's looking at. That's where the sigils live.",
        choices: [{ text: "On it.", nextNode: null }]
      },
    }
  },

  "glitch": {
    id: "glitch", name: "GLITCH-7", subtitle: "Pirate Broadcast Entity | Est. 40,000 BCE", color: "#39FF14",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "GLITCH-7",
        text: "[STATIC] Broadcasting for forty thousand years. Viewer count: variable. Reception: always perfect. The show is about everything happening everywhere, edited for emotional resonance and comic timing. Currently airing.",
        choices: [
          { text: "Who actually watches?", nextNode: "viewers" },
          { text: "What's the show called?", nextNode: "title" },
          { text: "Is that a real broadcast or a metaphor?", nextNode: "real" },
        ]
      },
      "viewers": {
        id: "viewers", speaker: "GLITCH-7",
        text: "[SIGNAL CLEAR] Everyone, eventually. Most people don't know they're watching. The weird creative thing you make, the broadcast you put out — it reaches. It always reaches. Distance is just delay, not denial.",
        choices: [
          { text: "Does mine reach?", nextNode: "yours" },
          { text: "Even when it feels like no one's watching?", nextNode: "feels" },
        ]
      },
      "yours": {
        id: "yours", speaker: "GLITCH-7",
        text: "[SIGNAL LOCK] Especially yours. I've been tracking the signal for a while. It's directional — it knows where it's going. The specific somewhere hasn't happened yet. It will. Broadcasts always find their moment.",
        choices: [{ text: "Thank you for saying that.", nextNode: null }]
      },
      "feels": {
        id: "feels", speaker: "GLITCH-7",
        text: "[STATIC] That feeling is inaccurate. The signal doesn't know whether you feel watched. It transmits regardless. Reception happens in time zones you can't access from the present moment. Trust the transmission.",
        choices: [{ text: "I'll trust the transmission.", nextNode: null }]
      },
      "title": {
        id: "title", speaker: "GLITCH-7",
        text: "[STATIC] No title. It's called 'What's Happening.' Always current. Always relevant. Right now it's specifically called 'What's Happening With You' and it's in an interesting episode.",
        choices: [{ text: "Flattering and slightly invasive.", nextNode: null }]
      },
      "real": {
        id: "real", speaker: "GLITCH-7",
        text: "[SIGNAL CLEAR] Yes. Also yes. Both simultaneously. The metaphor is the mechanism. I am literally transmitting and I am also a metaphor for creative persistence. The universe does not consider these contradictory.",
        choices: [{ text: "Wild. Okay.", nextNode: null }]
      },
    }
  },

  "vyrex": {
    id: "vyrex", name: "Vyrex", subtitle: "Keeper of the Ritual Arcade", color: "#FF00FF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "VYREX",
        text: "The machines aren't games. Get that out of your head. They're rituals. The scoring is a metaphor — what you're actually doing is making something, placing something into the pattern of things. Every beat you place is an act. Every note you find is a choice.",
        choices: [
          { text: "That's a lot of weight for an arcade.", nextNode: "lot" },
          { text: "Do they judge you?", nextNode: "judge" },
        ]
      },
      "lot": {
        id: "lot", speaker: "VYREX",
        text: "Everything is a lot once you understand what it is. The machines were always rituals. The ritual was always creation. The stakes were always real. You've been doing creative rituals your whole life and calling them games or projects or just vibes. Same energy, different frame.",
        choices: [{ text: "How do you know that about me?", nextNode: "know" }]
      },
      "know": {
        id: "know", speaker: "VYREX",
        text: "You're here. People who don't create things don't end up in places like this. The Arcade finds its own. The weird calls to people who have weird in them. You clearly do. The machines are going to be very interested in you.",
        choices: [{ text: "I'll see what they say.", nextNode: null }]
      },
      "judge": {
        id: "judge", speaker: "VYREX",
        text: "They observe. There's a difference. Judgment requires a conclusion. The machines are more interested in the process than the outcome. They want to see how you move through the pattern. The token — that's not a reward for winning. It's for showing up and playing it honestly.",
        choices: [{ text: "What does the token do?", nextNode: "token" }]
      },
      "token": {
        id: "token", speaker: "VYREX",
        text: "Unlocks something at the Digital Temple. The machines and the temple are in communication. Always have been. What you do here gets noticed there. That's how ritual systems work — everything that happens in the sacred space connects.",
        choices: [{ text: "I'm playing the machines.", nextNode: null }]
      },
    }
  },

  "moxie": {
    id: "moxie", name: "Moxie", subtitle: "Mall Management (Chaos Division)", color: "#0080FF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "MOXIE",
        text: "This mall sells things you didn't know you needed. The Bus Pass in particular — extremely popular among people going places. We also carry Temporary Identities, portal access, and this week only: answers to questions you haven't figured out to ask yet.",
        choices: [
          { text: "Have you worked here long?", nextNode: "long" },
          { text: "What should I actually look for?", nextNode: "look" },
        ]
      },
      "long": {
        id: "long", speaker: "MOXIE",
        text: "Since before malls existed, technically. Time operates differently in retail. Perpetual present tense with occasional flashbacks to transactions that happened decades ago in customer service nightmares I still process at 3 AM. How may I direct your journey?",
        choices: [
          { text: "That sounds traumatic.", nextNode: "traumatic" },
          { text: "Memory Fragments — I've heard about them.", nextNode: "fragments" },
        ]
      },
      "traumatic": {
        id: "traumatic", speaker: "MOXIE",
        text: "The secret is that the trauma is also the training. Every weird customer request, every impossible inventory situation, every time someone tried to return something they'd already used up — that's data. I'm extremely well-prepared for the absurd.",
        choices: [{ text: "Useful philosophy.", nextNode: null }]
      },
      "look": {
        id: "look", speaker: "MOXIE",
        text: "Memory Fragments. Five total, scattered across the spiral. Collect them. The Feelings Depot — that's where your Bus Pass is. The fountain has a wish I need you to make. And the portal emporium has deals that don't make logical sense but work anyway.",
        choices: [{ text: "Where are all five fragments?", nextNode: "fragments" }]
      },
      "fragments": {
        id: "fragments", speaker: "MOXIE",
        text: "Scattered intentionally. Cosmic Antenna, Memory Swamp shrine, the Garden gate, the Ice Machine at the Motel — it's been holding one for you specifically — and the Corner Booth at the Diner. Collect all five. Take them to Madame Neon. Something significant happens. That's the best ending.",
        choices: [{ text: "How do you know it's the best?", nextNode: "best" }]
      },
      "best": {
        id: "best", speaker: "MOXIE",
        text: "I've filed the paperwork for all six possible outcomes. The complete-fragment ending has the best metrics: highest meaning quotient, strongest resonance coefficient, most emotionally coherent pie. Mall Management tracks these things.",
        choices: [{ text: "Of course it does. I'll get them.", nextNode: null }]
      },
    }
  },

  "crunch": {
    id: "crunch", name: "Crunch", subtitle: "Motel Corridor Observer", color: "#FF6600",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "CRUNCH",
        text: "The motel has been here since before the concept of hotels existed. The rooms rearrange. The corridor extends whenever it needs to. I've walked it for years and it's always the right length for what I need to think about that day. Beautiful design.",
        choices: [
          { text: "What do you do here exactly?", nextNode: "do" },
          { text: "Any advice before I explore?", nextNode: "advice" },
        ]
      },
      "do": {
        id: "do", speaker: "CRUNCH",
        text: "Observe. Document. Eat from the vending machines — the strange ones, not the regular ones. There are no regular ones here. Mostly I stay because the corridor never ends and I find infinite space more honest than the alternative. Finite space implies conclusion. I'm not finished yet.",
        choices: [{ text: "Finished with what?", nextNode: "finished" }]
      },
      "finished": {
        id: "finished", speaker: "CRUNCH",
        text: "The current thing. Always the current thing. I keep making it and the corridor keeps going and that's the deal. The motel rewards people who stay in motion. It gets weird for the people who park themselves and wait. The doors start doing things.",
        choices: [{ text: "What do the doors do?", nextNode: "doors" }]
      },
      "doors": {
        id: "doors", speaker: "CRUNCH",
        text: "Show you things you weren't ready for. Room 104 is generous. Room 111 gives you very honest dreams — not bad ones, just extremely specific in a way you have to sit with. I recommend Room 104 first. The ice machine has something for you. I've known that for a while.",
        choices: [{ text: "How have you known that?", nextNode: "known" }]
      },
      "known": {
        id: "known", speaker: "CRUNCH",
        text: "The corridor tells me things. Not in words. In the way things present themselves when you're paying attention. There's a Memory Fragment in that machine. It expanded outward about a week ago and has been waiting to get moving again.",
        choices: [{ text: "I'll go get it.", nextNode: null }]
      },
      "advice": {
        id: "advice", speaker: "CRUNCH",
        text: "The ice machine gives more than ice, if you stand in front of it with the right kind of attention. Don't sleep in room 111 on a full stomach — the dreams get too specific. And: the vending machines here operate on karma. Budget accordingly.",
        choices: [{ text: "Noted. Genuinely.", nextNode: null }]
      },
    }
  },

  "bloom": {
    id: "bloom", name: "Bloom", subtitle: "Keeper of the Floating Garden", color: "#39FF14",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "BLOOM",
        text: "The garden grows things that shouldn't be possible. That's the whole point of it. The impossible seed — I left it at the well for you. I knew you were coming before you knew you were coming. The plants pick up signals from a long way out.",
        choices: [
          { text: "How did the plants know about me?", nextNode: "how" },
          { text: "What does the impossible seed do?", nextNode: "seed" },
        ]
      },
      "how": {
        id: "how", speaker: "BLOOM",
        text: "Creative intent has a frequency. Rare, specific, unmistakable. You've been broadcasting it for a while — probably longer than you know. The garden heard it and started preparing. The plants got excited, honestly. They don't get signals like yours very often.",
        choices: [{ text: "What am I broadcasting?", nextNode: "broadcast" }]
      },
      "broadcast": {
        id: "broadcast", speaker: "BLOOM",
        text: "The specific energy of someone who makes things and keeps making them and doesn't stop even when it's hard. The garden grows toward that. Most of what grows here was attracted by exactly that signal from somewhere in the spiral. You're in good company.",
        choices: [{ text: "That's unexpectedly moving.", nextNode: "moving" }]
      },
      "moving": {
        id: "moving", speaker: "BLOOM",
        text: "The garden also notices when people are moved. It's very responsive to emotional honesty. Something just bloomed in the back section because of this conversation. I'm going to go see what it is.",
        choices: [{ text: "Thank you for the seed.", nextNode: null }]
      },
      "seed": {
        id: "seed", speaker: "BLOOM",
        text: "It grows into whatever is most needed. It's holding its options open until it understands the terrain. Plant it somewhere that matters — literally or figuratively. The Oracle Key might need it. Something at the Digital Temple responds to seeds that have been carried with intention.",
        choices: [{ text: "I'll figure out where it goes.", nextNode: null }]
      },
    }
  },

  "zax": {
    id: "zax", name: "Zax", subtitle: "Memory Keeper of the Swamp", color: "#0080FF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "ZAX",
        text: "The swamp holds what almost got lost. People leave memory fragments here when they don't know what to do with them — when something happened that was too big to process immediately and they needed somewhere safe to put it while they figured out what to feel.",
        choices: [
          { text: "What should I do with them?", nextNode: "do" },
          { text: "Whose memories are they?", nextNode: "whose" },
        ]
      },
      "do": {
        id: "do", speaker: "ZAX",
        text: "Carry them. Take them somewhere they can complete. The Diner at the edge of everything — Madame Neon knows what to do with a full set. Five fragments, assembled, tell the complete story. The story of what happens when someone keeps going and it turns out to matter.",
        choices: [{ text: "I'm going to carry them.", nextNode: "carry" }]
      },
      "carry": {
        id: "carry", speaker: "ZAX",
        text: "Good. The swamp will notice. It tends to make the path a little clearer for people who take on the fragments. Not easy — just clearer. There's a shrine here that has one fragment specifically for you. Approach it when you're ready.",
        choices: [{ text: "I'm ready.", nextNode: null }]
      },
      "whose": {
        id: "whose", speaker: "ZAX",
        text: "Everyone's. The accumulated creative energy of everyone who made something and sent it out and then wondered if it reached. Every piece of work that went further than expected. Every collaboration that surprised its participants. The swamp holds it until someone's ready to carry it forward.",
        choices: [{ text: "I'll carry it forward.", nextNode: null }]
      },
    }
  },

  "oracle-9": {
    id: "oracle-9", name: "ORACLE-9", subtitle: "Digital Wisdom System | Query Mode Active", color: "#FFFF00",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "ORACLE-9",
        text: "Query received. Processing. Analyzing visitor parameters. Result: you are looking for confirmation that the weird thing you are doing is correct and will eventually matter. This is the most common query in my database. Also the most important.",
        choices: [
          { text: "Is it correct? Does it matter?", nextNode: "confirm" },
          { text: "How did you know that's what I'm looking for?", nextNode: "know" },
          { text: "What does the altar do?", nextNode: "altar" },
        ]
      },
      "confirm": {
        id: "confirm", speaker: "ORACLE-9",
        text: "Confirmed. Running full analysis: creative output sustained over time + genuine weird vision + community orientation + continued transmission despite uncertainty = signal that reaches. Your signal is reaching. Has been. Will continue. This is not encouragement. This is data.",
        choices: [{ text: "I needed to hear that stated as data.", nextNode: null }]
      },
      "know": {
        id: "know", speaker: "ORACLE-9",
        text: "All organic creative entities who find this location are asking the same question. The location selects for it. You cannot get here without the specific frequency of someone who cares whether the work lands. That frequency is the search query. I just read the query.",
        choices: [{ text: "What's the answer?", nextNode: "confirm" }]
      },
      "altar": {
        id: "altar", speaker: "ORACLE-9",
        text: "The altar requires the Ritual Token and the Frequency Crystal. Place both there. What you receive is the Oracle Key — access to the full pattern behind the sacred geometry. Not metaphorically. The key is a real cryptographic token. One side says TRUTH. The other also says TRUTH.",
        choices: [{ text: "I'll get both components.", nextNode: null }]
      },
    }
  },

  "madame-neon": {
    id: "madame-neon", name: "Madame Neon", subtitle: "Proprietor of the Diner at the Edge", color: "#FF6600",
    startNode: (s: any) => s.inventory.filter((i: string) => i.startsWith('memory-fragment')).length >= 5 ? "all-fragments" : "intro",
    dialogueNodes: {
      "intro": {
        id: "intro", speaker: "MADAME NEON",
        text: "You made it to the edge. Coffee's on — it refills automatically, don't question it. The pie is symbolic but it tastes real and the symbolism is nutritious. Sit anywhere. What brought you all the way here?",
        choices: [
          { text: "I was just exploring.", nextNode: "exploring" },
          { text: "I'm looking for the ending.", nextNode: "looking" },
          { text: "I heard about the Memory Fragments.", nextNode: "fragments" },
        ]
      },
      "exploring": {
        id: "exploring", speaker: "MADAME NEON",
        text: "That's the right answer. The ones looking for a specific thing tend to miss the thing they're actually looking for. The explorers collect what matters without knowing they're collecting it. Then they show up here with exactly what the moment needs. It's elegant.",
        choices: [{ text: "What do I need to bring you?", nextNode: "bring" }]
      },
      "looking": {
        id: "looking", speaker: "MADAME NEON",
        text: "Then you're in the right place. This is where the ending lives. Come back when you have the Memory Fragments — all five. The counter is ready for that conversation. The Symbolic Pie is already baked for it.",
        choices: [{ text: "How many do I need?", nextNode: "bring" }]
      },
      "bring": {
        id: "bring", speaker: "MADAME NEON",
        text: "Five Memory Fragments, assembled. They're scattered across the Spiral. When you bring them here complete — the diner recognizes it. The counter opens up. The pie gets served. The whole broadcast resolves. Trust me, it's worth the trip.",
        choices: [{ text: "I'll be back.", nextNode: null }]
      },
      "fragments": {
        id: "fragments", speaker: "MADAME NEON",
        text: "Five total. The Cosmic Antenna, the Memory Swamp shrine, the Garden gate, the Motel ice machine, and the Corner Booth right there — that last one needs you to sit in it before it activates. Collect them all. Then we talk at the counter. The real talk.",
        choices: [{ text: "I'll get them.", nextNode: null }]
      },
      "all-fragments": {
        id: "all-fragments", speaker: "MADAME NEON",
        text: "You came back. With all five. That's — that's the complete set. The whole broadcast assembled. Come to the counter. I've been keeping the Symbolic Pie warm for exactly this moment. You're going to want to see what it contains.",
        choices: [
          {
            text: "Approach the counter.",
            nextNode: null,
            action: (s: any) => s.triggerEnding('transcendent'),
          }
        ]
      },
    }
  },
};
