import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState } from './types';
import { playDrone, stopAll, playItemPickup, playZoneTransition } from '../audio/audioEngine';

const evaluateEnding = (state: Omit<GameState, 'setPhase' | 'gotoZone' | 'addItem' | 'removeItem' | 'setFlag' | 'addKarma' | 'addChaos' | 'addWeirdness' | 'startDialogue' | 'continueDialogue' | 'endDialogue' | 'startMinigame' | 'endMinigame' | 'showNarrator' | 'hideNarrator' | 'triggerEnding' | 'resetGame'>): string => {
  const memFragments = state.inventory.filter(id => id.startsWith('memory-fragment')).length;
  const sigils = [
    state.flags['sigil_bus_stop'], state.flags['sigil_desert'], state.flags['sigil_dream_mall'],
    state.flags['sigil_swamp'], state.flags['sigil_cosmic_diner'], state.flags['sigil_arcade']
  ].filter(Boolean).length;
  const hasWeirdCard = state.inventory.includes('tarot-the-weird');
  const seedPlanted = state.flags['seed_planted'];
  const oracleKey = state.inventory.includes('oracle-key');
  const allFriendsAre = state.flags['crunch_complete'] && state.flags['zephyr_complete'] && state.flags['bloom_mission'] && state.flags['oracle_complete'];

  // Secret ending: all sigils + weird card
  if (sigils >= 5 && hasWeirdCard) return 'weird-goes-pro';

  // Transcendent: all 5 memory fragments
  if (memFragments >= 5) return 'transcendent';

  // Cosmic Creator: seed planted + oracle key
  if (seedPlanted && oracleKey) return 'cosmic-creator';

  // Cosmic Comedy: made friends with everyone
  if (allFriendsAre || (state.karma >= 20 && state.visitedZones.length >= 8)) return 'cosmic-comedy';

  // Anarchic: high chaos, high weirdness
  if (state.chaosLevel >= 12 && state.weirdness >= 10) return 'anarchic';

  // Bittersweet: default for honest explorers
  return 'bittersweet';
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      phase: 'title',
      currentZone: 'cosmic-bus-stop',
      inventory: [],
      visitedZones: [],
      flags: {},
      karma: 0,
      chaosLevel: 0,
      weirdness: 0,
      
      activeDialogue: null,
      activeMinigame: null,
      narratorMessage: null,
      endingId: null,

      setPhase: (phase) => set({ phase }),
      
      gotoZone: (zoneId) => {
        playZoneTransition();
        set((state) => ({ 
          currentZone: zoneId,
          visitedZones: state.visitedZones.includes(zoneId) ? state.visitedZones : [...state.visitedZones, zoneId],
          narratorMessage: null,
          activeDialogue: null
        }));
        setTimeout(() => playDrone(zoneId), 700);
      },
      
      addItem: (itemId) => {
        const current = get().inventory;
        if (current.includes(itemId)) return;
        playItemPickup();
        set({ inventory: [...current, itemId] });
      },
      
      removeItem: (itemId) => set((state) => ({ 
        inventory: state.inventory.filter(id => id !== itemId) 
      })),
      
      setFlag: (flagId, value) => set((state) => ({ 
        flags: { ...state.flags, [flagId]: value } 
      })),
      
      addKarma: (amount) => set((state) => ({ karma: Math.max(0, state.karma + amount) })),
      addChaos: (amount) => set((state) => ({ chaosLevel: Math.max(0, state.chaosLevel + amount) })),
      addWeirdness: (amount) => set((state) => ({ weirdness: Math.max(0, state.weirdness + amount) })),
      
      startDialogue: (characterId, nodeId) => {
        set({ activeDialogue: { characterId, nodeId: nodeId || 'start' }, narratorMessage: null });
      },
      
      continueDialogue: (nodeId) => {
        if (!nodeId) {
          set({ activeDialogue: null });
        } else {
          set((state) => ({ 
            activeDialogue: state.activeDialogue ? { ...state.activeDialogue, nodeId } : null 
          }));
        }
      },
      
      endDialogue: () => set({ activeDialogue: null }),
      
      startMinigame: (gameId) => set({ activeMinigame: gameId, activeDialogue: null, narratorMessage: null }),
      endMinigame: () => set({ activeMinigame: null }),
      
      showNarrator: (msg) => set({ narratorMessage: msg, activeDialogue: null }),
      hideNarrator: () => set({ narratorMessage: null }),
      
      triggerEnding: (endingId) => {
        stopAll();
        if (endingId === 'evaluate') {
          const state = get();
          const finalEnding = evaluateEnding(state);
          set({ phase: 'ending', endingId: finalEnding });
        } else {
          set({ phase: 'ending', endingId });
        }
      },
      
      resetGame: () => {
        stopAll();
        set({
          phase: 'title', currentZone: 'cosmic-bus-stop', inventory: [], visitedZones: [],
          flags: {}, karma: 0, chaosLevel: 0, weirdness: 0, endingId: null,
          activeDialogue: null, activeMinigame: null, narratorMessage: null
        });
      }
    }),
    { name: 'neon-serpent-save' }
  )
);
