import { Item } from './types';

export const INVENTORY_ITEMS: Record<string, Item> = {
  'bus-pass':          { id: 'bus-pass',          name: 'Cosmic Bus Pass',       description: 'Allows fast travel between zones. The holographic signature reads "VALID FOREVER OR UNTIL SOMETHING BETTER COMES ALONG."', icon: '🎫', color: '#00FFFF' },
  'manifesto':         { id: 'manifesto',          name: 'The Weird Manifesto',   description: 'A crumpled document smelling of blue raspberry. Contains 7 rules for existing unusually. Rule 4 is "Do the thing."', icon: '📄', color: '#FF00FF' },
  'ritual-token':      { id: 'ritual-token',       name: 'Ritual Token',          description: 'Earned from the Rhythm Ritual. It vibrates gently at 120 BPM and occasionally plays itself.', icon: '◈', color: '#39FF14' },
  'frequency-crystal': { id: 'frequency-crystal',  name: 'Frequency Crystal',     description: 'Tuned to a frequency that exists between AM and FM. Broadcasts something meaningful to the right receiver.', icon: '💎', color: '#FF00FF' },
  'memory-fragment-1': { id: 'memory-fragment-1',  name: 'Memory Fragment I',     description: '"The beginning of the weird thing." — warm, slightly caffeinated.', icon: '◈', color: '#FF6600' },
  'memory-fragment-2': { id: 'memory-fragment-2',  name: 'Memory Fragment II',    description: '"The part where it started working." — tastes like momentum.', icon: '◈', color: '#FF6600' },
  'memory-fragment-3': { id: 'memory-fragment-3',  name: 'Memory Fragment III',   description: '"The collaborative part." — warm from other hands.', icon: '◈', color: '#FF6600' },
  'memory-fragment-4': { id: 'memory-fragment-4',  name: 'Memory Fragment IV',    description: '"The part where it reached further than expected." — expanding.', icon: '◈', color: '#FF6600' },
  'memory-fragment-5': { id: 'memory-fragment-5',  name: 'Memory Fragment V',     description: '"The part that is still going." — ongoing, unresolved in the best way.', icon: '◈', color: '#FF6600' },
  'impossible-seed':   { id: 'impossible-seed',    name: 'Impossible Seed',       description: "Bloom's gift. Will grow into whatever is most needed. Currently holding its options open.", icon: '🌱', color: '#39FF14' },
  'oracle-key':        { id: 'oracle-key',         name: 'Oracle-9 Key',          description: 'A cryptographic token. One side says TRUTH. The other side says ALSO TRUTH.', icon: '🗝️', color: '#FFFF00' },
  'glitch-tape':       { id: 'glitch-tape',        name: 'Glitch Tape',           description: 'A cassette that plays differently every time. All versions are correct.', icon: '📼', color: '#39FF14' },
  'temp-identity':     { id: 'temp-identity',      name: 'Temporary Identity',    description: 'From the vending machine. Expiration: "When You Find A Better One." Comes with a bonus middle name.', icon: '🪪', color: '#FF00FF' },
  'crunch-snack':      { id: 'crunch-snack',       name: 'Crunch Snack',          description: "Crunch's special. Made from \"everything leftover at the end of probability.\" Delicious.", icon: '🍫', color: '#FF6600' },
};

export const getItem = (id: string): Item | undefined => INVENTORY_ITEMS[id];
