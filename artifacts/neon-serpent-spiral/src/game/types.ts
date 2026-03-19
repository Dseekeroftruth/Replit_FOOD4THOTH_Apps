export type GamePhase = 'title' | 'exploration' | 'ending';

export interface Item {
  id: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  combinableWith?: string[];
  onCombine?: (otherItemId: string) => void;
}

export interface Choice {
  text: string;
  nextNode: string | null; // null ends dialogue
  condition?: (state: GameState) => boolean;
  action?: (state: GameState) => void;
}

export interface DialogueNode {
  text: string;
  speaker: string;
  choices: Choice[];
}

export interface Character {
  id: string;
  name: string;
  subtitle?: string;
  portraitUrl: string;
  color: string;
  dialogueNodes: Record<string, DialogueNode>;
  startNode: (state: GameState) => string;
}

export interface Hotspot {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  w: number; // percentage 0-100
  h: number; // percentage 0-100
  label: string;
  onInteract: (state: GameState) => void;
  condition?: (state: GameState) => boolean;
}

export interface Zone {
  id: string;
  name: string;
  description: string;
  effectType: 'checkerboard' | 'marble' | 'void';
  effectColors: [string, string];
  exits: string[];
  hotspots: Hotspot[];
  npcs: string[];
}

export interface GameState {
  // Data
  phase: GamePhase;
  currentZone: string;
  inventory: string[];
  visitedZones: string[];
  flags: Record<string, any>;
  karma: number;
  chaosLevel: number;
  weirdness: number;
  
  // UI State
  activeDialogue: { characterId: string; nodeId: string } | null;
  activeMinigame: string | null;
  narratorMessage: string | null;
  endingId: string | null;

  // Actions
  setPhase: (phase: GamePhase) => void;
  gotoZone: (zoneId: string) => void;
  addItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  setFlag: (flagId: string, value: any) => void;
  addKarma: (amount: number) => void;
  addChaos: (amount: number) => void;
  addWeirdness: (amount: number) => void;
  startDialogue: (characterId: string, nodeId?: string) => void;
  continueDialogue: (nodeId: string | null) => void;
  endDialogue: () => void;
  startMinigame: (gameId: string) => void;
  endMinigame: () => void;
  showNarrator: (msg: string) => void;
  hideNarrator: () => void;
  triggerEnding: (endingId: string) => void;
  resetGame: () => void;
}
