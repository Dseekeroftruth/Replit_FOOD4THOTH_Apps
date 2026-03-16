export const SKINS = {
  bit: {
    id: 'bit',
    name: 'Old School Bit',
    tagline: 'Retro terminal vibes',
    price: null,
    locked: false,
    color: '#10b981',
    accentColor: '#34d399',
  },
  kid: {
    id: 'kid',
    name: 'New School Kid',
    tagline: 'Bright & playful sprites',
    price: 1.99,
    locked: true,
    color: '#f59e0b',
    accentColor: '#fbbf24',
  },
  wizard: {
    id: 'wizard',
    name: 'Wizard',
    tagline: 'Mystical arcane power',
    price: 1.99,
    locked: true,
    color: '#7c3aed',
    accentColor: '#a855f7',
  },
} as const;

export type SkinId = keyof typeof SKINS;

export const DONATION_TIERS = [
  { id: 'coffee', emoji: '☕', label: '1 Good Coffee', price: 4.99 },
  { id: 'lunch', emoji: '🥗', label: '1 Good Lunch', price: 14.99 },
  { id: 'toy_dog', emoji: '🐕', label: '1 Toy for my Dog', price: 19.99 },
  { id: 'family_meal', emoji: '🍜', label: '1 Healthy Family Meal', price: 49.99 },
  { id: 'musical_toy', emoji: '🎵', label: '1 Musical Toy', price: 59.99 },
  { id: 'true_value', emoji: '❤️', label: 'I Understand the Real App Value', price: 99.99 },
];
