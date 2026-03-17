export interface SpreadPosition {
  id: number;
  label: string;
  description: string;
  x: number;
  y: number;
  rotated?: boolean;
}

export interface Spread {
  id: string;
  name: string;
  subtitle: string;
  category: "featured" | "classic" | "sacred";
  cardCount: number;
  containerWidth: number;
  containerHeight: number;
  positions: SpreadPosition[];
}

export const SPREADS: Spread[] = [
  {
    id: "one-card",
    name: "One Card",
    subtitle: "Universally useful",
    category: "classic",
    cardCount: 1,
    containerWidth: 300,
    containerHeight: 160,
    positions: [
      { id: 1, label: "The Card", description: "The central message or guidance for your question", x: 150, y: 80 },
    ],
  },
  {
    id: "past-present-future",
    name: "Past, Present & Future",
    subtitle: "Metaphors of time",
    category: "featured",
    cardCount: 3,
    containerWidth: 300,
    containerHeight: 140,
    positions: [
      { id: 1, label: "Past", description: "What has shaped the situation — past influences or energies", x: 55, y: 70 },
      { id: 2, label: "Present", description: "The current energy, what is happening right now", x: 150, y: 70 },
      { id: 3, label: "Future", description: "Where things are heading if the current path continues", x: 245, y: 70 },
    ],
  },
  {
    id: "substance-shadow",
    name: "Substance & Shadow",
    subtitle: "Light and dark aspects",
    category: "featured",
    cardCount: 2,
    containerWidth: 300,
    containerHeight: 140,
    positions: [
      { id: 1, label: "Substance", description: "The conscious, visible, or manifest aspect of the situation", x: 90, y: 70 },
      { id: 2, label: "Shadow", description: "The hidden, unconscious, or shadow aspect beneath the surface", x: 210, y: 70 },
    ],
  },
  {
    id: "what-why-how",
    name: "What, Why & How",
    subtitle: "Clarity of purpose",
    category: "featured",
    cardCount: 3,
    containerWidth: 300,
    containerHeight: 140,
    positions: [
      { id: 1, label: "What", description: "What is happening — the nature of the situation", x: 55, y: 70 },
      { id: 2, label: "Why", description: "The underlying reason or root cause", x: 150, y: 70 },
      { id: 3, label: "How", description: "How to move forward — the recommended action", x: 245, y: 70 },
    ],
  },
  {
    id: "spirit-spread",
    name: "The Spirit Spread",
    subtitle: "Analyze a person or situation",
    category: "featured",
    cardCount: 5,
    containerWidth: 300,
    containerHeight: 290,
    positions: [
      { id: 1, label: "Crown", description: "The highest spiritual influence or ideal to aspire toward", x: 150, y: 44 },
      { id: 2, label: "Left Path", description: "External influences, other people, or obstacles on the left", x: 44, y: 145 },
      { id: 3, label: "Heart", description: "The central truth — the core of the person or situation", x: 150, y: 145 },
      { id: 4, label: "Right Path", description: "Inner resources, strengths, and abilities to call upon", x: 256, y: 145 },
      { id: 5, label: "Foundation", description: "The subconscious foundation, what underlies everything", x: 150, y: 246 },
    ],
  },
  {
    id: "mind-body-spirit",
    name: "Mind, Body & Spirit",
    subtitle: "Holistic self-awareness",
    category: "sacred",
    cardCount: 3,
    containerWidth: 300,
    containerHeight: 140,
    positions: [
      { id: 1, label: "Mind", description: "Your thoughts, beliefs, and mental state around the situation", x: 55, y: 70 },
      { id: 2, label: "Body", description: "The physical reality, practical matters, and tangible actions", x: 150, y: 70 },
      { id: 3, label: "Spirit", description: "Soul-level guidance and your higher purpose in this moment", x: 245, y: 70 },
    ],
  },
  {
    id: "celtic-cross",
    name: "Modern Celtic Cross",
    subtitle: "For long-term analysis",
    category: "featured",
    cardCount: 10,
    containerWidth: 300,
    containerHeight: 390,
    positions: [
      { id: 1, label: "Present", description: "The heart of the matter — your current situation", x: 95, y: 155 },
      { id: 2, label: "Challenge", description: "What crosses you — the obstacle or opposing force", x: 155, y: 155 },
      { id: 3, label: "Foundation", description: "The root or subconscious basis of the situation", x: 95, y: 260 },
      { id: 4, label: "Recent Past", description: "Events or energies that have recently passed", x: 30, y: 155 },
      { id: 5, label: "Crown", description: "The best outcome you can hope for; your ideal goal", x: 95, y: 50 },
      { id: 6, label: "Near Future", description: "What is coming in the near future", x: 155, y: 50 },
      { id: 7, label: "Self", description: "How you see yourself in this situation", x: 240, y: 50 },
      { id: 8, label: "Environment", description: "External influences — how others see you", x: 240, y: 155 },
      { id: 9, label: "Hopes & Fears", description: "Your deepest hopes and fears about the outcome", x: 240, y: 260 },
      { id: 10, label: "Outcome", description: "The likely outcome if things continue on this path", x: 240, y: 350 },
    ],
  },
  {
    id: "horseshoe",
    name: "The Horseshoe Spread",
    subtitle: "A classic and versatile spread",
    category: "classic",
    cardCount: 7,
    containerWidth: 300,
    containerHeight: 290,
    positions: [
      { id: 1, label: "Distant Past", description: "Distant past influences that still affect the situation", x: 44, y: 246 },
      { id: 2, label: "Recent Past", description: "Events or energies that have recently passed", x: 44, y: 145 },
      { id: 3, label: "Present", description: "The current state of affairs", x: 44, y: 44 },
      { id: 4, label: "Future", description: "What is coming if the current path continues", x: 150, y: 44 },
      { id: 5, label: "External Influences", description: "Outside forces, other people, or environment affecting you", x: 256, y: 44 },
      { id: 6, label: "Recommended Action", description: "The best course of action to take right now", x: 256, y: 145 },
      { id: 7, label: "Outcome", description: "The most likely outcome based on all the other cards", x: 256, y: 246 },
    ],
  },
  {
    id: "astrological",
    name: "The Astrological Spread",
    subtitle: "A description of the next twelve months",
    category: "classic",
    cardCount: 12,
    containerWidth: 300,
    containerHeight: 320,
    positions: [
      { id: 1, label: "House I · Self", description: "You, your identity, appearance, and beginnings", x: 150, y: 50 },
      { id: 2, label: "House II · Possessions", description: "Finances, material possessions, self-worth, and values", x: 205, y: 65 },
      { id: 3, label: "House III · Communication", description: "Communication, siblings, short journeys, and learning", x: 245, y: 105 },
      { id: 4, label: "House IV · Home", description: "Home, family, roots, and your emotional foundation", x: 258, y: 160 },
      { id: 5, label: "House V · Creativity", description: "Creativity, romance, children, and self-expression", x: 245, y: 215 },
      { id: 6, label: "House VI · Health", description: "Health, routines, work environment, and daily life", x: 205, y: 255 },
      { id: 7, label: "House VII · Relationships", description: "Partnerships, marriage, open enemies, and contracts", x: 150, y: 270 },
      { id: 8, label: "House VIII · Transformation", description: "Death, transformation, shared resources, and the occult", x: 95, y: 255 },
      { id: 9, label: "House IX · Philosophy", description: "Higher learning, travel, philosophy, and spirituality", x: 55, y: 215 },
      { id: 10, label: "House X · Career", description: "Career, public reputation, ambition, and life path", x: 42, y: 160 },
      { id: 11, label: "House XI · Community", description: "Friends, groups, hopes, wishes, and social causes", x: 55, y: 105 },
      { id: 12, label: "House XII · Hidden Realm", description: "Hidden enemies, the unconscious, solitude, and karma", x: 95, y: 65 },
    ],
  },
  {
    id: "sacred-triangle",
    name: "Sacred Triangle",
    subtitle: "Sacred geometry wisdom",
    category: "sacred",
    cardCount: 3,
    containerWidth: 300,
    containerHeight: 240,
    positions: [
      { id: 1, label: "Above", description: "Divine guidance — what the higher forces are saying", x: 150, y: 48 },
      { id: 2, label: "Below Left", description: "The earthly foundation — material and physical reality", x: 66, y: 192 },
      { id: 3, label: "Below Right", description: "Inner wisdom — the soul's perspective on the matter", x: 234, y: 192 },
    ],
  },
  {
    id: "merkaba",
    name: "Merkaba Spread",
    subtitle: "Six-pointed star of sacred geometry",
    category: "sacred",
    cardCount: 7,
    containerWidth: 300,
    containerHeight: 310,
    positions: [
      { id: 1, label: "Center", description: "The core truth at the heart of your question", x: 150, y: 155 },
      { id: 2, label: "Peak", description: "Aspiration — your highest potential in this situation", x: 150, y: 45 },
      { id: 3, label: "Upper Right", description: "Your external actions and how they appear to others", x: 248, y: 100 },
      { id: 4, label: "Lower Right", description: "What you need to release or let go of", x: 248, y: 210 },
      { id: 5, label: "Base", description: "Your foundation — what you are standing on", x: 150, y: 265 },
      { id: 6, label: "Lower Left", description: "What you are drawing toward you or manifesting", x: 52, y: 210 },
      { id: 7, label: "Upper Left", description: "Hidden gifts and spiritual resources available to you", x: 52, y: 100 },
    ],
  },
];

export const SPREAD_BY_ID = Object.fromEntries(SPREADS.map((s) => [s.id, s]));

export const CATEGORIES: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  { key: "featured", label: "Featured" },
  { key: "sacred", label: "Sacred Geometry" },
  { key: "classic", label: "Classic" },
];
