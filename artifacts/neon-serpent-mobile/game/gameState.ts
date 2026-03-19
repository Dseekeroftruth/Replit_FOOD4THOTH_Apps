import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameState } from './types';
import { ZONES } from './zones';

const evaluateEnding = (state: Partial<GameState>): string => {
  const frags = (state.inventory || []).filter(id => id.startsWith('memory-fragment')).length;
  const sigils = [state.flags?.['sigil_desert'], state.flags?.['sigil_swamp'], state.flags?.['sigil_temple']].filter(Boolean).length;
  const karma = state.karma || 0;
  const chaos = state.chaosLevel || 0;
  const oracle = (state.inventory || []).includes('oracle-key');
  const seed = (state.inventory || []).includes('impossible-seed');

  if (frags >= 5 && oracle && seed && karma >= 20) return 'transcendent';
  if (frags >= 5 && oracle) return 'weird-goes-pro';
  if (frags >= 3 && sigils >= 2) return 'cosmic-creator';
  if (frags >= 3) return 'cosmic-comedy';
  if (chaos >= 8) return 'anarchic';
  return 'bittersweet';
};

const INITIAL_STATE = {
  phase: 'title' as const,
  currentZone: 'cosmic-bus-stop',
  visitedZones: ['cosmic-bus-stop'],
  inventory: [] as string[],
  flags: {} as Record<string, any>,
  karma: 0,
  chaosLevel: 0,
  weirdness: 0,
  activeDialogue: null,
  activeMinigame: null,
  narratorMessage: null,
  endingId: null,
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      setPhase: (phase) => set({ phase }),

      gotoZone: (zoneId) => set((s) => ({
        currentZone: zoneId,
        visitedZones: s.visitedZones.includes(zoneId) ? s.visitedZones : [...s.visitedZones, zoneId],
        narratorMessage: null,
        activeDialogue: null,
      })),

      addItem: (itemId) => set((s) => ({
        inventory: s.inventory.includes(itemId) ? s.inventory : [...s.inventory, itemId],
      })),

      removeItem: (itemId) => set((s) => ({
        inventory: s.inventory.filter(id => id !== itemId),
      })),

      setFlag: (key, value) => set((s) => ({
        flags: { ...s.flags, [key]: value },
      })),

      addKarma: (n) => set((s) => ({ karma: s.karma + n })),
      addChaos: (n) => set((s) => ({ chaosLevel: s.chaosLevel + n })),
      addWeirdness: (n) => set((s) => ({ weirdness: s.weirdness + n })),

      startDialogue: (charId, nodeId) => set({ activeDialogue: { characterId: charId, nodeId } }),

      continueDialogue: (nodeId) => {
        if (!nodeId) { set({ activeDialogue: null }); return; }
        set((s) => ({ activeDialogue: s.activeDialogue ? { ...s.activeDialogue, nodeId } : null }));
      },

      showNarrator: (msg) => set({ narratorMessage: msg }),
      hideNarrator: () => set({ narratorMessage: null }),

      startMinigame: (name) => set({ activeMinigame: name }),
      endMinigame: () => set({ activeMinigame: null }),

      triggerEnding: (id) => {
        const state = get();
        const endingId = id === 'auto' ? evaluateEnding(state) : id;
        set({ phase: 'ending', endingId, activeDialogue: null, activeMinigame: null, narratorMessage: null });
      },

      resetGame: () => set({ ...INITIAL_STATE, phase: 'title' }),
    }),
    {
      name: 'neon-serpent-save',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        phase: state.phase,
        currentZone: state.currentZone,
        visitedZones: state.visitedZones,
        inventory: state.inventory,
        flags: state.flags,
        karma: state.karma,
        chaosLevel: state.chaosLevel,
        weirdness: state.weirdness,
        endingId: state.endingId,
      }),
    }
  )
);
