import { Character } from './types';

export const CHARACTERS: Record<string, Character> = {
  "zephyr": {
    id: "zephyr", name: "Zephyr", subtitle: "Management (probably)", color: "#00FFFF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"ZEPHYR", text:"You again. The bus isn't coming. You know that, right? But you might as well see what's out there. The weird tends to work out.",
        choices:[{text:"What are you doing here?",nextNode:"job"},{text:"Where should I go?",nextNode:"travel"},{text:"Thanks. I guess.",nextNode:null}]},
      "job": { id:"job", speaker:"ZEPHYR", text:"Management. Don't ask who hired me. The universe, probably. It's informal. I mostly observe and occasionally give useful items to people who look like they'll use them.", choices:[{text:"Do I look like that?",nextNode:"look"},{text:"Okay.",nextNode:null}]},
      "look": { id:"look", speaker:"ZEPHYR", text:"More than most. Something about how you showed up and immediately started interacting with things. That's actually rare. Most people just wait for the bus.", choices:[{text:"I'll keep going.",nextNode:null}]},
      "travel": { id:"travel", speaker:"ZEPHYR", text:"The Neon Desert is strange in a useful way. The Motel is strange in a confusing way. Both are worth it. The Diner at the edge — you'll get there eventually. Everyone does.", choices:[{text:"Thanks.",nextNode:null}]},
    }
  },
  "loco": {
    id: "loco", name: "Loco", subtitle: "Desert Survivor", color: "#FF6600",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"LOCO", text:"You made it to the desert. The weird thing about the desert is it only seems empty. It's actually extremely full. Just of different things than you expect.",
        choices:[{text:"What kinds of things?",nextNode:"things"},{text:"Fair enough.",nextNode:null}]},
      "things": { id:"things", speaker:"LOCO", text:"Memory. Residual signal from broadcasts. The sound the cacti make when they're happy. It's all here. You just have to stop expecting it to look like anything specific.", choices:[{text:"How do you survive here?",nextNode:"survive"},{text:"Interesting.",nextNode:null}]},
      "survive": { id:"survive", speaker:"LOCO", text:"You stop calling it survival and start calling it residence. Big difference. Once you stop trying to get through it and start being IN it — works out fine.", choices:[{text:"I'll remember that.",nextNode:null}]},
    }
  },
  "glitch": {
    id: "glitch", name: "GLITCH-7", subtitle: "Broadcast Entity", color: "#39FF14",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"GLITCH-7", text:"[STATIC] Broadcasting for 40,000 years. Viewer count: variable. Reception: perfect. The show is about everything happening everywhere, edited for clarity.",
        choices:[{text:"Who watches?",nextNode:"viewers"},{text:"What's the show called?",nextNode:"title"}]},
      "viewers": { id:"viewers", speaker:"GLITCH-7", text:"[STATIC] Everyone, eventually. Most people just don't know they're watching. The weird thing you make, the creative act, the broadcast — it reaches. Always.", choices:[{text:"Even mine?",nextNode:"yours"},{text:"That's something.",nextNode:null}]},
      "yours": { id:"yours", speaker:"GLITCH-7", text:"[SIGNAL LOCK] Especially yours. I've been tracking the signal. It's going somewhere specific. The specific somewhere hasn't happened yet. It will.", choices:[{text:"Thanks for saying that.",nextNode:null}]},
      "title": { id:"title", speaker:"GLITCH-7", text:"[STATIC] No title. It's just called 'What's Happening.' Always current. Always relevant. You're in it right now.", choices:[{text:"Okay.",nextNode:null}]},
    }
  },
  "vyrex": {
    id: "vyrex", name: "Vyrex", subtitle: "Arcade Keeper", color: "#FF00FF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"VYREX", text:"The machines aren't games. They're rituals. The scoring is a metaphor. What you're actually doing is making something. Every beat you place is an act of creation.",
        choices:[{text:"That's a lot for an arcade.",nextNode:"lot"},{text:"I'll try the machines.",nextNode:null}]},
      "lot": { id:"lot", speaker:"VYREX", text:"Everything is a lot, once you understand what it is. The machines have always been rituals. The ritual has always been creation. You've been doing this your whole life.", choices:[{text:"How do you know?",nextNode:"know"}]},
      "know": { id:"know", speaker:"VYREX", text:"You're here, aren't you? People who don't create things don't end up in places like this. The weird finds its own.", choices:[{text:"I'll see what the machines say.",nextNode:null}]},
    }
  },
  "moxie": {
    id: "moxie", name: "Moxie", subtitle: "Mall Management", color: "#0080FF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"MOXIE", text:"This mall sells things you didn't know you needed. The Bus Pass in particular — very popular. Gets people where they're going.",
        choices:[{text:"Have you worked here long?",nextNode:"long"},{text:"What else should I look for?",nextNode:"look"}]},
      "long": { id:"long", speaker:"MOXIE", text:"Since before malls existed, technically. Time works differently in retail. Ask me again later and I'll say something different.", choices:[{text:"Alright.",nextNode:null}]},
      "look": { id:"look", speaker:"MOXIE", text:"Memory Fragments. They're scattered. Five of them. The Diner at the edge — that's where they matter most. Get there with all five and something significant happens.", choices:[{text:"What happens?",nextNode:"happen"}]},
      "happen": { id:"happen", speaker:"MOXIE", text:"The best version of the ending. That's all I can say. The weird respects people who collect memory.", choices:[{text:"I'll try.",nextNode:null}]},
    }
  },
  "crunch": {
    id: "crunch", name: "Crunch", subtitle: "Motel Philosopher", color: "#FF6600",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"CRUNCH", text:"The motel has been here forever. The rooms are different every time. I've been in every one. My favorite is 108 — view of somewhere better.",
        choices:[{text:"What do you do here?",nextNode:"do"},{text:"Any advice?",nextNode:"advice"}]},
      "do": { id:"do", speaker:"CRUNCH", text:"Observe. Document. Eat from the vending machines. Mostly I'm here because the motel corridor never ends and I find that interesting rather than alarming.", choices:[{text:"Fair.",nextNode:null}]},
      "advice": { id:"advice", speaker:"CRUNCH", text:"The ice machine gives more than ice, if you ask it right. Also: don't sleep in room 111. The room isn't bad. The sleep is just unusually honest.", choices:[{text:"Noted.",nextNode:null}]},
    }
  },
  "bloom": {
    id: "bloom", name: "Bloom", subtitle: "Garden Keeper", color: "#39FF14",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"BLOOM", text:"The garden grows things that shouldn't be possible. That's the whole point. The impossible seed — I left it for you. I knew you'd come.",
        choices:[{text:"How did you know?",nextNode:"how"},{text:"Thank you.",nextNode:null}]},
      "how": { id:"how", speaker:"BLOOM", text:"The plants told me. They pick up signals from a long way out. You've been broadcasting something interesting for a while.", choices:[{text:"What am I broadcasting?",nextNode:"broadcast"}]},
      "broadcast": { id:"broadcast", speaker:"BLOOM", text:"Creative intent. It's a very specific frequency. Rare. The garden responds to it. So do most things, if you let them.", choices:[{text:"I'll keep going.",nextNode:null}]},
    }
  },
  "zax": {
    id: "zax", name: "Zax", subtitle: "Memory Keeper", color: "#0080FF",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"ZAX", text:"The swamp holds everything that was almost lost. Memory fragments float up here. People leave them when they don't know what to do with them.",
        choices:[{text:"What do I do with them?",nextNode:"do"},{text:"Whose memories are these?",nextNode:"whose"}]},
      "do": { id:"do", speaker:"ZAX", text:"Carry them to the Diner. The Diner at the edge knows what to do with them. Five fragments. That's the complete set. You're working on it.", choices:[{text:"I'm trying.",nextNode:null}]},
      "whose": { id:"whose", speaker:"ZAX", text:"Everyone's. The creative accumulation of everyone who made something and wondered if it landed. The swamp holds it until someone is ready to carry it forward.", choices:[{text:"I'll carry some.",nextNode:null}]},
    }
  },
  "oracle-9": {
    id: "oracle-9", name: "ORACLE-9", subtitle: "Digital Wisdom System", color: "#FFFF00",
    startNode: () => "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"ORACLE-9", text:"Query received. Processing. You are looking for something. The something is: confirmation that the weird thing you are doing is correct.",
        choices:[{text:"Is it?",nextNode:"confirm"},{text:"How did you know?",nextNode:"know"}]},
      "confirm": { id:"confirm", speaker:"ORACLE-9", text:"Confirmed. Running analysis: creative output + persistence + community = signal that reaches. Your signal is reaching. Has been. Will continue.", choices:[{text:"What about the altar?",nextNode:"altar"}]},
      "altar": { id:"altar", speaker:"ORACLE-9", text:"The ritual token and frequency crystal — combine them at the altar. The key you receive opens the final understanding. Not metaphorically. Actually.", choices:[{text:"I'll get them.",nextNode:null}]},
      "know": { id:"know", speaker:"ORACLE-9", text:"All organic entities seeking this location are looking for the same thing: evidence that the work matters. I am delighted to report: it does.", choices:[{text:"Thank you.",nextNode:null}]},
    }
  },
  "madame-neon": {
    id: "madame-neon", name: "Madame Neon", subtitle: "Diner Proprietor", color: "#FF6600",
    startNode: (s: any) => s.inventory.filter((i: string) => i.startsWith('memory-fragment')).length >= 5 ? "all-fragments" : "intro",
    dialogueNodes: {
      "intro": { id:"intro", speaker:"MADAME NEON", text:"You made it to the edge. Coffee's on. The pie is symbolic but tastes real. What brought you here?",
        choices:[{text:"I was just exploring.",nextNode:"exploring"},{text:"I'm looking for something.",nextNode:"looking"}]},
      "exploring": { id:"exploring", speaker:"MADAME NEON", text:"That's the right answer, actually. The ones who explore because they're looking for something specific usually miss it. The ones who just move through — they collect what matters.", choices:[{text:"What do I do now?",nextNode:"what"}]},
      "what": { id:"what", speaker:"MADAME NEON", text:"Find the Memory Fragments. All five. Carry them here. When you do — you'll know what happens. The diner is ready for that conversation.", choices:[{text:"I'll be back.",nextNode:null}]},
      "looking": { id:"looking", speaker:"MADAME NEON", text:"What are you looking for?", choices:[{text:"Confirmation that things work out.",nextNode:"confirmation"}]},
      "confirmation": { id:"confirmation", speaker:"MADAME NEON", text:"You're in the right place. The diner exists at the end of the Spiral because that's where everything confirms itself. Come back when you have the fragments.", choices:[{text:"I will.",nextNode:null}]},
      "all-fragments": { id:"all-fragments", speaker:"MADAME NEON", text:"You came back. With all five. That's — that's the whole broadcast. Come to the counter. The Symbolic Pie is ready.", choices:[{text:"Approach the counter.",nextNode:null,action:(s:any)=>s.triggerEnding('transcendent')}]},
    }
  },
};
