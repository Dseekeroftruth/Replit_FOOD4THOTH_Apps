export interface Item {
  id: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  text: string;
  choices: {
    text: string;
    nextNode: string | null;
    condition?: (state: any) => boolean;
    action?: (state: any) => void;
  }[];
}

export interface Character {
  id: string;
  name: string;
  subtitle?: string;
  color: string;
  dialogueNodes: Record<string, DialogueNode>;
  startNode: (state: any) => string;
}

export interface Hotspot {
  id: string;
  label: string;
  icon: string;
  color: string;
  x: number; y: number; w: number; h: number;
  condition?: (state: any) => boolean;
  onInteract: (state: any) => void;
}

export interface Zone {
  id: string;
  name: string;
  description: string;
  gradientColors: string[];
  accentColor: string;
  exits: string[];
  npcs: string[];
  hotspots: Hotspot[];
}

export interface GameState {
  phase: 'title' | 'exploration' | 'ending';
  currentZone: string;
  visitedZones: string[];
  inventory: string[];
  flags: Record<string, any>;
  karma: number;
  chaosLevel: number;
  weirdness: number;
  activeDialogue: { characterId: string; nodeId: string } | null;
  activeMinigame: string | null;
  narratorMessage: string | null;
  endingId: string | null;

  setPhase: (phase: GameState['phase']) => void;
  gotoZone: (id: string) => void;
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  setFlag: (key: string, value: any) => void;
  addKarma: (n: number) => void;
  addChaos: (n: number) => void;
  addWeirdness: (n: number) => void;
  startDialogue: (charId: string, nodeId: string) => void;
  continueDialogue: (nodeId: string | null) => void;
  showNarrator: (msg: string) => void;
  hideNarrator: () => void;
  startMinigame: (name: string) => void;
  endMinigame: () => void;
  triggerEnding: (id: string) => void;
  resetGame: () => void;
}
