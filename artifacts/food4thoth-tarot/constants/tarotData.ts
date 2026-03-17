export type TarotSuit = "major" | "wands" | "cups" | "swords" | "pentacles";

export interface TarotCard {
  id: number;
  name: string;
  suit: TarotSuit;
  number: string;
  keywords: string[];
  description: string;
  upright: string;
  reversed: string;
  imageFile: string;
  textFile: string;
  element?: string;
  planet?: string;
  zodiac?: string;
}

const majorArcana: TarotCard[] = [
  {
    id: 0,
    name: "The Fool",
    suit: "major",
    number: "0",
    keywords: ["beginnings", "innocence", "spontaneity", "free spirit"],
    element: "Air",
    planet: "Uranus",
    description:
      "The Fool represents new beginnings, a leap of faith, and the start of a journey. Standing at the edge of a cliff, the Fool embodies pure potential — unencumbered by past experience, ready to embrace whatever comes next. Sacred geometry flows around this figure: the infinite spiral of the Fibonacci sequence, the ever-expanding golden ratio, reminding us that all journeys begin with a single sacred step into the unknown.",
    upright:
      "New beginnings, innocence, adventure, idealism, freedom, unlimited potential, embracing the unknown with an open heart.",
    reversed:
      "Recklessness, risk-taking, foolishness, lack of direction, naivety that borders on dangerous.",
    imageFile: "00_the_fool",
    textFile: "00_the_fool.txt",
  },
  {
    id: 1,
    name: "The Magician",
    suit: "major",
    number: "I",
    keywords: ["manifestation", "power", "skill", "willpower"],
    element: "Air",
    planet: "Mercury",
    description:
      "The Magician channels the divine will of the universe through focused intention. With one hand raised to the heavens and one pointed to earth, this figure embodies the hermetic principle 'As above, so below.' The four sacred tools — wand, cup, sword, and pentacle — represent the four elements and the four suits of the minor arcana. Sacred geometry pulses around the Magician: the Vesica Piscis, gateway between worlds, frames this master of manifestation.",
    upright:
      "Manifestation, resourcefulness, power, inspired action, willpower, creation, skill, concentration.",
    reversed:
      "Manipulation, poor planning, untapped talents, deceit, illusion.",
    imageFile: "01_the_magician",
    textFile: "01_the_magician.txt",
  },
  {
    id: 2,
    name: "The High Priestess",
    suit: "major",
    number: "II",
    keywords: ["intuition", "mystery", "subconscious", "inner knowledge"],
    element: "Water",
    planet: "Moon",
    description:
      "The High Priestess sits between the twin pillars of duality — the sacred and the mundane — guarding the veil between the seen and unseen worlds. She holds the scroll of sacred knowledge close, sharing only what the seeker is ready to receive. The crescent moon at her feet and the crown of phases above her head mark her as a keeper of lunar mysteries. Sacred geometry surrounds her: the double helix of creation, the sacred spiral of the divine feminine.",
    upright:
      "Intuition, sacred knowledge, divine feminine, the subconscious mind, mystery, patience, inner wisdom.",
    reversed:
      "Secrets, disconnection from intuition, withdrawal, confusion, repressed feelings.",
    imageFile: "02_the_high_priestess",
    textFile: "02_the_high_priestess.txt",
  },
  {
    id: 3,
    name: "The Empress",
    suit: "major",
    number: "III",
    keywords: ["fertility", "abundance", "nature", "nurturing"],
    element: "Earth",
    planet: "Venus",
    description:
      "The Empress embodies the great creative force of nature — the divine mother who births all life into being. Surrounded by lush greenery, her crown of twelve stars represents the twelve zodiac signs, her domain the entire cosmic year. She is fertility, abundance, and the primal creative power that weaves all living things together. Sacred geometry illuminates her: the golden spiral of the nautilus shell, the perfect Phi ratio found in all natural growth.",
    upright:
      "Femininity, beauty, nature, nurturing, abundance, sensuality, fertility, creativity, growth.",
    reversed:
      "Creative block, dependence on others, smothering, lack of growth, disharmony with nature.",
    imageFile: "03_the_empress",
    textFile: "03_the_empress.txt",
  },
  {
    id: 4,
    name: "The Emperor",
    suit: "major",
    number: "IV",
    keywords: ["authority", "structure", "stability", "leadership"],
    element: "Fire",
    zodiac: "Aries",
    description:
      "The Emperor sits upon his throne of stone, an immovable force of order and authority. His ram-headed scepter speaks of Aries, the initiating force of creation. Where the Empress is flow, the Emperor is form — the sacred masculine principle that gives structure to all things. The sacred geometry of his realm: perfect squares and right angles, the sacred cross of the four directions, the stability of foundation stones.",
    upright:
      "Authority, structure, a father figure, solid foundation, stability, leadership, discipline, logic.",
    reversed:
      "Domination, rigidity, inflexibility, tyranny, stubborn refusal to change.",
    imageFile: "04_the_emperor",
    textFile: "04_the_emperor.txt",
  },
  {
    id: 5,
    name: "The Hierophant",
    suit: "major",
    number: "V",
    keywords: ["tradition", "wisdom", "spiritual guidance", "conformity"],
    element: "Earth",
    zodiac: "Taurus",
    description:
      "The Hierophant is the bridge between heaven and earth, the keeper of sacred traditions and the interpreter of divine law for human understanding. Seated between twin pillars of sacred knowledge, he blesses two disciples with the mysteries of structured spiritual practice. His triple crown marks three levels of consciousness. Sacred geometry flows through his teaching: the pentagram of the five sacred wounds, the hexagram of Solomon's seal.",
    upright:
      "Spiritual wisdom, religious beliefs, tradition, conformity, moral code, institutions, conventional wisdom.",
    reversed:
      "Personal beliefs, freedom, challenging the status quo, unorthodox methods.",
    imageFile: "05_the_hierophant",
    textFile: "05_the_hierophant.txt",
  },
  {
    id: 6,
    name: "The Lovers",
    suit: "major",
    number: "VI",
    keywords: ["love", "choice", "alignment", "relationships"],
    element: "Air",
    zodiac: "Gemini",
    description:
      "The Lovers stand beneath the angel Raphael, blessed by divine love that transcends the merely physical. This card speaks of sacred union — not just between two people, but between all dualities: masculine and feminine, light and shadow, conscious and unconscious. The choice presented here is always a sacred one: alignment with your highest values. Sacred geometry of the Lovers: the Vesica Piscis, born where two circles overlap in sacred union.",
    upright:
      "Love, harmony, relationships, values, choices, alignment, perfect union, sacred partnership.",
    reversed:
      "Self-love issues, disharmony, imbalance, misalignment of values, poor choices.",
    imageFile: "06_the_lovers",
    textFile: "06_the_lovers.txt",
  },
  {
    id: 7,
    name: "The Chariot",
    suit: "major",
    number: "VII",
    keywords: ["control", "victory", "willpower", "determination"],
    element: "Water",
    zodiac: "Cancer",
    description:
      "The Charioteer rides forth in a celestial vehicle powered by two sphinxes — one black, one white — twin forces of opposing nature that must be mastered through focused will rather than reins. The stars on his canopy mirror the sacred cosmos above. Victory comes not from domination but from the mastery of inner contradictions. Sacred geometry of the Chariot: the perfect balance of the equilateral triangle, the ternary force made manifest.",
    upright:
      "Control, willpower, victory, assertion, determination, discipline, hard work, triumph.",
    reversed:
      "Self-discipline lost, opposition, lack of direction, aggression without purpose.",
    imageFile: "07_the_chariot",
    textFile: "07_the_chariot.txt",
  },
  {
    id: 8,
    name: "Strength",
    suit: "major",
    number: "VIII",
    keywords: ["courage", "patience", "compassion", "inner strength"],
    element: "Fire",
    zodiac: "Leo",
    description:
      "A graceful figure gently closes the jaws of a lion — not through force, but through love and quiet confidence. True strength is never aggression; it is the infinite compassion that tames the wildest forces within and without. The infinity symbol above her head speaks of eternal, limitless power flowing through patient love. Sacred geometry of Strength: the lemniscate, the figure-eight of infinite becoming, the eternal circulation of life force.",
    upright:
      "Courage, patience, compassion, soft control, inner strength, bravery, self-confidence.",
    reversed:
      "Inner doubt, self-criticism, weakness, insecurity, letting fear win.",
    imageFile: "08_strength",
    textFile: "08_strength.txt",
  },
  {
    id: 9,
    name: "The Hermit",
    suit: "major",
    number: "IX",
    keywords: ["soul searching", "solitude", "inner guidance", "wisdom"],
    element: "Earth",
    zodiac: "Virgo",
    description:
      "The Hermit stands alone on a snow-capped mountain peak, lantern raised to light the path — not for himself, but for those who follow. His light is the six-pointed Star of David, the integration of above and below. The Hermit's solitude is not isolation but sacred withdrawal into the inner temple of self-knowledge. Sacred geometry of the Hermit: the Star of David within his lantern, the hexagram of perfect integration.",
    upright:
      "Soul searching, introspection, being alone, inner guidance, wisdom, spiritual enlightenment.",
    reversed:
      "Isolation, loneliness, withdrawal, loss of inner guidance, anti-social.",
    imageFile: "09_the_hermit",
    textFile: "09_the_hermit.txt",
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    suit: "major",
    number: "X",
    keywords: ["fate", "change", "cycles", "good luck"],
    element: "Fire",
    planet: "Jupiter",
    description:
      "The great Wheel turns perpetually — rising and falling, cycling through seasons of fortune and challenge. At the wheel's rim, the symbols of the fixed signs anchor the four corners of manifest reality. The serpent descends as wisdom entering the world; Anubis rises as consciousness evolving. The Sphinx at the top represents the mystery at the center of all cycles. Sacred geometry: the wheel itself, the sacred circle of eternal becoming.",
    upright:
      "Good luck, karma, life cycles, fate, change, fortune, destiny, turning point.",
    reversed:
      "Bad luck, resistance to change, breaking cycles, no control, clinging to the past.",
    imageFile: "10_wheel_of_fortune",
    textFile: "10_wheel_of_fortune.txt",
  },
  {
    id: 11,
    name: "Justice",
    suit: "major",
    number: "XI",
    keywords: ["fairness", "truth", "cause and effect", "law"],
    element: "Air",
    zodiac: "Libra",
    description:
      "Justice sits between twin pillars as the impartial arbiter of universal law. Her sword of truth cuts through all illusion; her scales weigh every action against the feather of cosmic truth. There is no escaping justice — not the punitive kind, but the precise mathematical law of cause and effect woven into the fabric of reality itself. Sacred geometry of Justice: the perfect balance of the scales, the mathematical precision of divine law.",
    upright:
      "Justice, fairness, truth, cause and effect, law, balance, integrity, accountability.",
    reversed:
      "Unfairness, lack of accountability, dishonesty, legal complications, avoiding responsibility.",
    imageFile: "11_justice",
    textFile: "11_justice.txt",
  },
  {
    id: 12,
    name: "The Hanged Man",
    suit: "major",
    number: "XII",
    keywords: ["pause", "surrender", "new perspective", "enlightenment"],
    element: "Water",
    planet: "Neptune",
    description:
      "The Hanged Man dangles by one foot from the World Tree, his expression serene — even beatific. This is voluntary surrender, the willing sacrifice of the old self to gain new perspective. His crossed legs form the number four; his arms behind his back form a triangle. His halo of gold speaks of the illumination that comes only through stillness and release. Sacred geometry: the inverted triangle within the square, perfect stability found through surrender.",
    upright:
      "Pause, surrender, letting go, new perspectives, enlightenment, seeing from a new angle.",
    reversed:
      "Delays, resistance, stalling, indecision, refusing to make sacrifices.",
    imageFile: "12_the_hanged_man",
    textFile: "12_the_hanged_man.txt",
  },
  {
    id: 13,
    name: "Death",
    suit: "major",
    number: "XIII",
    keywords: ["transformation", "endings", "change", "transition"],
    element: "Water",
    zodiac: "Scorpio",
    description:
      "Death rides forth on a pale horse — not as destroyer, but as the greatest transformer. The sun rises between twin towers as Death passes: endings always carry within them the seed of new beginnings. The black flag with its white rose speaks of beauty within transition. Nothing truly dies; everything transforms. Sacred geometry of Death: the scythe's arc, the sacred crescent of the moon marking the eternal cycle of endings and beginnings.",
    upright:
      "Endings, beginnings, change, transformation, transition, letting go, release.",
    reversed:
      "Resistance to change, inability to move on, stagnation, decay.",
    imageFile: "13_death",
    textFile: "13_death.txt",
  },
  {
    id: 14,
    name: "Temperance",
    suit: "major",
    number: "XIV",
    keywords: ["balance", "moderation", "patience", "purpose"],
    element: "Fire",
    zodiac: "Sagittarius",
    description:
      "The angel of Temperance pours water between two cups — always flowing, never spilling. One foot on land, one in water: the perfect balance of earth and spirit. The triangle within a square on the angel's robe speaks of the divine masculine (fire/triangle) perfectly integrated within the material (square/earth). Sacred geometry of Temperance: the sacred mixing of elements, the alchemical marriage of opposites into perfect harmony.",
    upright:
      "Balance, moderation, patience, purpose, meaning, adaptability, flow.",
    reversed:
      "Imbalance, excess, self-healing needed, re-alignment required.",
    imageFile: "14_temperance",
    textFile: "14_temperance.txt",
  },
  {
    id: 15,
    name: "The Devil",
    suit: "major",
    number: "XV",
    keywords: ["bondage", "addiction", "materialism", "shadow self"],
    element: "Earth",
    zodiac: "Capricorn",
    description:
      "The Devil enthroned represents the chains we forge ourselves — the addictions, attachments, and shadow aspects we refuse to acknowledge. Yet look closely: the chains around the necks of the two figures are loose. They could remove them at any moment. The Devil's power is our own unconscious shadow projected outward. Sacred geometry of the Devil: the inverted pentagram, the sacred five points reversed, matter dominating spirit.",
    upright:
      "Shadow self, attachment, addiction, materialism, bondage, playfulness, raw energy.",
    reversed:
      "Releasing limiting beliefs, exploring dark thoughts, detachment, freedom.",
    imageFile: "15_the_devil",
    textFile: "15_the_devil.txt",
  },
  {
    id: 16,
    name: "The Tower",
    suit: "major",
    number: "XVI",
    keywords: ["sudden change", "upheaval", "chaos", "revelation"],
    element: "Fire",
    planet: "Mars",
    description:
      "Lightning strikes the crown of the Tower, blasting away all false constructions. What falls was built on sand — on ego, illusion, and false pride. The Tower's destruction is always ultimately merciful, clearing ground for what is true. Two figures fall into the abyss below: old versions of self, old stories, old limitations. Sacred geometry of the Tower: the lightning bolt itself, the divine zigzag that shatters crystallized forms to free the spirit within.",
    upright:
      "Sudden change, upheaval, chaos, revelation, awakening, breaking through lies.",
    reversed:
      "Personal transformation, fear of change, averting disaster, delaying the inevitable.",
    imageFile: "16_the_tower",
    textFile: "16_the_tower.txt",
  },
  {
    id: 17,
    name: "The Star",
    suit: "major",
    number: "XVII",
    keywords: ["hope", "faith", "rejuvenation", "inspiration"],
    element: "Air",
    zodiac: "Aquarius",
    description:
      "After the Tower's destruction, the Star appears — the great cosmic healer and hope-bringer. A naked figure kneels by a pool of universal water, pouring sacred streams back into the earth and the cosmic ocean simultaneously. Above her, eight stars shine: the great star of hope and seven smaller companions. Sacred geometry of the Star: the eight-pointed star of Ishtar, Venus's sacred journey, the eternal return of light after darkness.",
    upright:
      "Hope, faith, rejuvenation, inspiration, serenity, finding your inner light.",
    reversed:
      "Hopelessness, despair, lack of faith, discouragement, disconnection.",
    imageFile: "17_the_star",
    textFile: "17_the_star.txt",
  },
  {
    id: 18,
    name: "The Moon",
    suit: "major",
    number: "XVIII",
    keywords: ["illusion", "fear", "subconscious", "intuition"],
    element: "Water",
    zodiac: "Pisces",
    description:
      "The Moon illuminates the mysterious path between twin towers stretching toward the horizon. From the pool of the collective unconscious, a crayfish emerges. A wolf and dog howl at the lunar face — wild instinct and domesticated mind both subject to the Moon's pull. All is veiled in dream and illusion here. Sacred geometry of the Moon: the triple goddess symbol, the waxing-full-waning trinity that governs the tides of emotion.",
    upright:
      "Illusion, fear, the unconscious, intuition, confusion, complexity, dreams.",
    reversed:
      "Release of fear, repressed emotion, inner confusion being revealed.",
    imageFile: "18_the_moon",
    textFile: "18_the_moon.txt",
  },
  {
    id: 19,
    name: "The Sun",
    suit: "major",
    number: "XIX",
    keywords: ["positivity", "fun", "warmth", "success"],
    element: "Fire",
    planet: "Sun",
    description:
      "The Sun blazes with unambiguous joy. A naked child rides a white horse beneath the radiant solar disk, arms outstretched in pure celebration of being alive. Behind the child, a wall of sunflowers turns their faces toward the light. The Sun card offers no ambiguity — it is pure vitality, clarity, and the cosmic YES to existence. Sacred geometry of the Sun: the radiant mandala, sunlight as the visible expression of the golden ratio spiraling outward.",
    upright:
      "Positivity, fun, warmth, success, vitality, joy, clarity, confidence.",
    reversed:
      "Inner child issues, feeling blocked, overly optimistic, temporary setbacks.",
    imageFile: "19_the_sun",
    textFile: "19_the_sun.txt",
  },
  {
    id: 20,
    name: "Judgement",
    suit: "major",
    number: "XX",
    keywords: ["reflection", "reckoning", "awakening", "absolution"],
    element: "Fire",
    planet: "Pluto",
    description:
      "The angel Gabriel sounds the celestial trumpet and the dead rise from their coffins — not with dread, but with arms outstretched in welcome. This is the great awakening, the cosmic reckoning where all of who we are is seen clearly and called forth. Judgement is not punishment but invitation: rise up, you are called to your higher purpose. Sacred geometry of Judgement: the cross within the circle, the sacred mandorla of integration.",
    upright:
      "Judgement, rebirth, inner calling, absolution, awakening to purpose.",
    reversed:
      "Self-doubt, inner critic, ignoring the call, fear of judgement.",
    imageFile: "20_judgement",
    textFile: "20_judgement.txt",
  },
  {
    id: 21,
    name: "The World",
    suit: "major",
    number: "XXI",
    keywords: ["completion", "integration", "accomplishment", "travel"],
    element: "Earth",
    planet: "Saturn",
    description:
      "The World dancer moves in eternal celebration within a wreath of laurel — the crown of completion. In her hands, two wands: what was in the Magician's hand is now complete. The four fixed signs anchor the four corners: the journey of the fool is accomplished. This is not an ending but a sacred completion that contains within it the seed of the next great beginning. Sacred geometry of the World: the mandorla of the vesica piscis, the divine oval of perfect integration.",
    upright:
      "Completion, integration, accomplishment, travel, wholeness, cosmic consciousness.",
    reversed:
      "Seeking closure, lack of completion, incomplete goals, stagnation.",
    imageFile: "21_the_world",
    textFile: "21_the_world.txt",
  },
];

function makeMinorCard(
  id: number,
  suit: TarotSuit,
  number: string,
  name: string,
  keywords: string[],
  description: string,
  upright: string,
  reversed: string,
  element: string
): TarotCard {
  const suitName = suit.charAt(0).toUpperCase() + suit.slice(1);
  const fileBaseName =
    `${String(id).padStart(2, "0")}_${name.toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "")}_of_${suit}`;
  return {
    id,
    name: `${name} of ${suitName}`,
    suit,
    number,
    keywords,
    element,
    description,
    upright,
    reversed,
    imageFile: fileBaseName,
    textFile: `${fileBaseName}.txt`,
  };
}

const wandsData: Omit<TarotCard, "id" | "suit" | "imageFile" | "textFile" | "element">[] = [
  {
    name: "Ace of Wands",
    number: "Ace",
    keywords: ["inspiration", "new beginnings", "potential", "creativity"],
    description:
      "The Ace of Wands bursts with pure creative fire — a hand emerging from a cloud grasping a living wand that sprouts fresh leaves. This is the spark of divine inspiration, the moment before creation when all possibilities exist simultaneously. Sacred geometry: the ascending flame, the upward-pointing triangle of fire in its purest, most potential state.",
    upright: "Inspiration, new opportunities, growth, potential, creation.",
    reversed: "Delays, lack of motivation, creative blocks, not following through.",
  },
  {
    name: "Two of Wands",
    number: "II",
    keywords: ["planning", "future vision", "discovery", "expansion"],
    description:
      "A figure stands at the edge of a castle wall gazing over the world with a globe in hand. The Two of Wands invites you to expand beyond the familiar — to hold the world in your hands and choose your direction. Sacred geometry: the binary principle, two points defining the first sacred line of possibility.",
    upright: "Future planning, exploration, discovery, expansion, confidence.",
    reversed: "Fear of unknown, lack of planning, playing it safe.",
  },
  {
    name: "Three of Wands",
    number: "III",
    keywords: ["expansion", "foresight", "enterprise", "leadership"],
    description:
      "A figure watches ships sail toward the horizon — ventures already launched, returns awaited. The Three of Wands speaks of the expansion that comes when the first step has been taken and now the world responds. Sacred geometry: the triad, the triangle of stability that holds the first complete form.",
    upright: "Expansion, foresight, leadership, long-term vision, enterprise.",
    reversed: "Obstacles, delays, frustration with lack of progress.",
  },
  {
    name: "Four of Wands",
    number: "IV",
    keywords: ["celebration", "homecoming", "harmony", "community"],
    description:
      "Flowers garland four wands forming a canopy of celebration. Beneath it, figures dance in joyful community. The Four of Wands is sacred homecoming — the moment of completion when the community gathers to honor what has been built. Sacred geometry: the square, the foundation of the physical world, the four directions stabilizing sacred space.",
    upright: "Celebration, harmony, homecoming, community, joyful reunion.",
    reversed: "Conflict at home, transition, seeking stability.",
  },
  {
    name: "Five of Wands",
    number: "V",
    keywords: ["conflict", "disagreement", "competition", "diversity"],
    description:
      "Five figures brandish wands at each other in apparent conflict — yet look closely and see that no one is truly harmed. This is creative conflict, the productive friction of diverse perspectives. Sacred geometry: the five-pointed star, the pentagram where all five elements meet in dynamic tension.",
    upright: "Conflict, competition, disagreement, diversity of opinion, creative tension.",
    reversed: "Avoiding conflict, respecting differences, ending competition.",
  },
  {
    name: "Six of Wands",
    number: "VI",
    keywords: ["victory", "recognition", "success", "public reward"],
    description:
      "A victorious rider wears a laurel wreath and holds aloft a wand crowned with victory. The crowd celebrates as success is publicly recognized. The Six of Wands honors earned achievement and the moment when effort meets its rightful reward. Sacred geometry: the hexagram, the Star of David, perfect integration of above and below in the moment of victory.",
    upright: "Victory, public recognition, success, progress, confidence.",
    reversed: "Ego, failure, lack of recognition, delays.",
  },
  {
    name: "Seven of Wands",
    number: "VII",
    keywords: ["perseverance", "defensiveness", "maintaining position", "conviction"],
    description:
      "A figure stands on high ground, wand raised to defend against six others rising from below. The Seven of Wands speaks of holding your position and maintaining your hard-won ground against all challengers. Sacred geometry: the seven-pointed star, the sacred heptagram of deep spiritual conviction.",
    upright: "Perseverance, defensiveness, competition, standing your ground, conviction.",
    reversed: "Giving up, feeling overwhelmed, questioning your position.",
  },
  {
    name: "Eight of Wands",
    number: "VIII",
    keywords: ["speed", "swift action", "momentum", "movement"],
    description:
      "Eight wands streak through the sky in parallel formation, aimed toward the earth. The Eight of Wands is pure momentum — the swift current of aligned action bringing matters rapidly to completion. Sacred geometry: the eight-pointed star of Venus, the swift planetary messenger in perfect formation.",
    upright: "Speed, swift action, air travel, movement, quick decisions.",
    reversed: "Delays, waiting, rushing too much, miscommunication.",
  },
  {
    name: "Nine of Wands",
    number: "IX",
    keywords: ["resilience", "courage", "persistence", "last stand"],
    description:
      "A weary but unbowed figure leans on one wand while eight others stand behind. Battle-scarred but undefeated, this is the ninth hour before completion. Sacred geometry: the nine-pointed star, the sacred ennead of all wisdom hard-won through experience.",
    upright: "Resilience, courage, persistence, test of faith, nearly there.",
    reversed: "Exhaustion, giving up, paranoia, defensiveness.",
  },
  {
    name: "Ten of Wands",
    number: "X",
    keywords: ["burden", "extra responsibility", "hard work", "completion"],
    description:
      "A figure struggles forward bearing ten heavy wands, nearly bent double under the load, yet the destination is in sight. The Ten of Wands honors the weight of responsibility and the effort required to bring great things to completion. Sacred geometry: the ten points of the Tree of Life, the complete manifestation of all creative fire.",
    upright: "Burden, responsibility, hard work, stress, achievement through effort.",
    reversed: "Taking on too much, delegation needed, releasing burden.",
  },
  {
    name: "Page of Wands",
    number: "Page",
    keywords: ["exploration", "enthusiasm", "discovery", "free spirit"],
    description:
      "The Page of Wands stands in a desert landscape, grasping a tall wand and gazing upward with eager curiosity. This youthful energy is pure potential — all fire and enthusiasm without yet knowing which direction to channel it. Sacred geometry: the upward-pointing triangle of fire in its youthful, enthusiastic expression.",
    upright: "Exploration, excitement, freedom, adventure, discovery.",
    reversed: "Lack of direction, procrastination, recklessness.",
  },
  {
    name: "Knight of Wands",
    number: "Knight",
    keywords: ["action", "adventure", "impulsiveness", "energy"],
    description:
      "The Knight of Wands charges forward on a rearing horse, salamanders decorating his armor — symbols of fire's ability to withstand flame. This is passion in motion, inspired action carried into bold adventure. Sacred geometry: the triangle of fire in dynamic, kinetic expression.",
    upright: "Action, adventure, passion, impulsiveness, charming energy.",
    reversed: "Haste, delays, frustration, volatile energy, reckless action.",
  },
  {
    name: "Queen of Wands",
    number: "Queen",
    keywords: ["courage", "confidence", "independence", "social butterfly"],
    description:
      "The Queen of Wands sits confidently upon a throne adorned with lions and sunflowers. A black cat rests at her feet — shadow integrated. She is fire made gracious: passionate, magnetic, and warmly confident. Sacred geometry: the solar mandala, fire's perfect feminine expression radiating warmth and creative authority.",
    upright: "Courage, independence, vivacious, passionate, determination.",
    reversed: "Self-doubt, jealousy, demanding, temperamental.",
  },
  {
    name: "King of Wands",
    number: "King",
    keywords: ["natural-born leader", "vision", "entrepreneur", "honour"],
    description:
      "The King of Wands sits on his throne of lions and salamanders, a living wand in hand, surveying his domain with visionary authority. He is the master builder, the inspired leader who turns creative fire into lasting achievement. Sacred geometry: the upward-pointing triangle of fire in its most complete, sovereign expression.",
    upright: "Natural-born leader, vision, honour, entrepreneur, inspiration.",
    reversed: "Impulsiveness, haste, ruthlessness, high expectations.",
  },
];

const cupsData: Omit<TarotCard, "id" | "suit" | "imageFile" | "textFile" | "element">[] = [
  {
    name: "Ace of Cups",
    number: "Ace",
    keywords: ["new feelings", "overflowing love", "intuition", "overflow"],
    description:
      "A great cup overflows from a divine hand — five streams of water cascading down, representing the five senses flooded with new emotional experience. A dove descends with a sacred wafer: spirit meeting matter in the chalice of the heart. Sacred geometry: the circle of the cup, the sacred vessel of water in its purest potential.",
    upright: "New feelings, intuition, intimacy, love, spiritual experience.",
    reversed: "Emotional loss, blocked creativity, emptiness.",
  },
  {
    name: "Two of Cups",
    number: "II",
    keywords: ["unified love", "partnership", "mutual attraction", "connection"],
    description:
      "Two figures exchange cups in sacred pledge, the caduceus of Hermes and a lion's head above them blessing the union. The Two of Cups is the moment hearts recognize each other across time and space. Sacred geometry: the Vesica Piscis where two circles overlap — the sacred space of meeting and union.",
    upright: "Unified love, partnership, mutual attraction, harmony.",
    reversed: "Broken communication, tension, withdrawal in love.",
  },
  {
    name: "Three of Cups",
    number: "III",
    keywords: ["celebration", "friendship", "creativity", "community"],
    description:
      "Three women dance in joyful celebration, cups raised to the sky in toast. Flowers crown their heads; abundance surrounds them. This is the sacred circle of sisterhood and friendship, the communal overflow of shared joy. Sacred geometry: the triangle of three in its most celebratory, flowing expression.",
    upright: "Celebration, friendship, creativity, community, gatherings.",
    reversed: "Isolation, overindulgence, gossip, cliques.",
  },
  {
    name: "Four of Cups",
    number: "IV",
    keywords: ["meditation", "contemplation", "apathy", "reevaluation"],
    description:
      "A figure sits in meditation beneath a tree as a divine hand offers a cup — which is refused or unnoticed. Three cups sit before him. The Four of Cups speaks of the inward turning necessary to discern what truly nourishes the soul. Sacred geometry: the square of stability, used here for contemplation and discernment.",
    upright: "Meditation, contemplation, apathy, reevaluation, introspection.",
    reversed: "Motivation, renewed enthusiasm, saying yes, awareness.",
  },
  {
    name: "Five of Cups",
    number: "V",
    keywords: ["regret", "failure", "disappointment", "pessimism"],
    description:
      "A cloaked figure mourns three spilled cups while failing to notice two still standing behind. The Five of Cups invites the wisdom of grief without the trap of dwelling only on loss. Turn around — something remains. Sacred geometry: the five-pointed star where one point falls, the reminder that even in loss, wholeness is still possible.",
    upright: "Regret, failure, disappointment, pessimism, grief.",
    reversed: "Personal setbacks, self-forgiveness, moving on.",
  },
  {
    name: "Six of Cups",
    number: "VI",
    keywords: ["revisiting the past", "childhood memories", "innocence", "joy"],
    description:
      "A child offers a cup filled with flowers to a smaller companion in a courtyard of memory. The Six of Cups breathes the sweet air of innocence reclaimed and the healing power of returning to simpler joys. Sacred geometry: the hexagram as sacred childhood, the six-petaled flower of simple, open-hearted giving.",
    upright: "Revisiting the past, childhood memories, innocence, joy.",
    reversed: "Stuck in the past, naivety, unrealistic nostalgia.",
  },
  {
    name: "Seven of Cups",
    number: "VII",
    keywords: ["opportunities", "wishful thinking", "illusion", "choices"],
    description:
      "Seven cups appear in the clouds, each containing a vision — castle, jewels, wreath, dragon, veiled figure, serpent, overflowing riches. But which is real and which is illusion? The Seven of Cups warns against the intoxication of infinite possibilities. Sacred geometry: the seven-pointed star, the magic mirror showing infinite reflections of desire.",
    upright: "Opportunities, wishful thinking, choices, fantasy, imagination.",
    reversed: "Alignment, clarity, sobriety, reality check.",
  },
  {
    name: "Eight of Cups",
    number: "VIII",
    keywords: ["disappointment", "abandonment", "withdrawal", "escapism"],
    description:
      "A figure walks away from eight carefully stacked cups toward a mountain path under the eclipse of the moon. Something built with care is now left behind — not in anger but in the quiet recognition that it is time to move on. Sacred geometry: the eight-pointed star of transition, the octagon of renewal through release.",
    upright: "Disappointment, abandonment, withdrawal, moving on, seeking meaning.",
    reversed: "Trying one more time, indecision, aimless drifting.",
  },
  {
    name: "Nine of Cups",
    number: "IX",
    keywords: ["contentment", "satisfaction", "gratitude", "wish fulfillment"],
    description:
      "A well-fed, contented figure sits with arms crossed before a semicircle of nine cups displayed like prizes. The Nine of Cups is the wish fulfilled — contentment and satisfaction in their most complete material expression. Sacred geometry: the nine-pointed star, the sacred ennead of completed emotional satisfaction.",
    upright: "Contentment, satisfaction, gratitude, wish fulfillment, pleasure.",
    reversed: "Inner happiness, materialism, dissatisfaction, indulgence.",
  },
  {
    name: "Ten of Cups",
    number: "X",
    keywords: ["divine love", "blissful relationships", "harmony", "abundance"],
    description:
      "A couple embraces beneath a rainbow arc of ten cups as their children dance nearby. This is the fullest expression of emotional fulfillment — the sacred family, the loving community, the home of the heart completely realized. Sacred geometry: the rainbow arc, the covenant of divine love spanning heaven and earth.",
    upright: "Divine love, blissful relationships, harmony, alignment, family.",
    reversed: "Broken family, disconnection, loss of alignment.",
  },
  {
    name: "Page of Cups",
    number: "Page",
    keywords: ["creative opportunities", "intuitive messages", "curiosity", "wonder"],
    description:
      "The Page of Cups stands by the sea, gazing in delight as a fish peers up from the cup in hand. This is the heart's first wonder — the innocent openness to the messages that come from the intuitive, emotional depths. Sacred geometry: the chalice of receptivity, water in its most open, wondering state.",
    upright: "Creative opportunities, intuitive messages, curiosity, possibility.",
    reversed: "New ideas blocked, emotional immaturity, self-doubt.",
  },
  {
    name: "Knight of Cups",
    number: "Knight",
    keywords: ["creativity", "romance", "charm", "imagination"],
    description:
      "The Knight of Cups rides peacefully on a white horse, extending a cup as an offer of the heart. His winged helmet speaks of the imagination in flight. This is the romantic ideal in motion — the poet, the artist, the bearer of beautiful visions. Sacred geometry: the flowing spiral, water in graceful, seeking motion.",
    upright: "Creativity, romance, charm, imagination, beauty.",
    reversed: "Overactive imagination, unrealistic, moodiness.",
  },
  {
    name: "Queen of Cups",
    number: "Queen",
    keywords: ["compassion", "calm", "comfort", "intuition"],
    description:
      "The Queen of Cups holds an ornate covered cup — its mysteries sealed even to her, for her wisdom comes from deep intuitive knowing rather than rational analysis. Enthroned by the sea, she is the embodiment of compassionate emotional mastery. Sacred geometry: the sacred circle of the cup, water in its most deeply reflective, compassionate expression.",
    upright: "Compassion, calm, comfort, emotional security, intuition.",
    reversed: "Martyrdom, insecurity, emotional manipulation.",
  },
  {
    name: "King of Cups",
    number: "King",
    keywords: ["emotionally balanced", "compassionate", "diplomatic", "wisdom"],
    description:
      "The King of Cups sits enthroned on a stone block amid choppy waters, maintaining perfect calm and balance. A fish leaps to his right while a ship sails behind him. He is the master of emotional wisdom — feeling deeply while remaining unswayed by the storm. Sacred geometry: the square throne of stability rising above turbulent water, order maintaining itself within chaos.",
    upright: "Emotional balance, compassionate, diplomatic, deep wisdom.",
    reversed: "Emotional manipulation, moodiness, volatility.",
  },
];

const swordsData: Omit<TarotCard, "id" | "suit" | "imageFile" | "textFile" | "element">[] = [
  {
    name: "Ace of Swords",
    number: "Ace",
    keywords: ["breakthroughs", "new ideas", "mental clarity", "success"],
    description:
      "A hand emerges from a cloud grasping an upright sword crowned with a golden crown and wreathed with the olive of peace and the palm of victory. The Ace of Swords is the purest cut of truth — the moment of breakthrough when the mind pierces through all confusion. Sacred geometry: the upward-pointing sword as the axis mundi, the vertical line of pure mental clarity.",
    upright: "Breakthrough, clarity, sharp mind, truth, new ideas.",
    reversed: "Confusion, brutality, chaos, miscommunication.",
  },
  {
    name: "Two of Swords",
    number: "II",
    keywords: ["difficult decisions", "blocked emotions", "stalemate", "denial"],
    description:
      "A blindfolded figure holds two crossed swords before her heart while a crescent moon rises behind over still water. The Two of Swords represents the paralysis of a difficult choice — the mind's attempt to hold two opposing truths simultaneously. Sacred geometry: the X of crossed swords, the sacred crossing point where decisions must be made.",
    upright: "Difficult decisions, stalemate, blocked emotions, denial.",
    reversed: "Indecision releasing, lies revealed, confusion clearing.",
  },
  {
    name: "Three of Swords",
    number: "III",
    keywords: ["heartbreak", "emotional pain", "sorrow", "grief"],
    description:
      "Three swords pierce a heart suspended in stormy skies. The Three of Swords does not flinch from depicting pain directly — it honors the reality of heartbreak as a sacred and universal human experience. Sacred geometry: the triad of swords forming the downward-pointing triangle of water in grief.",
    upright: "Heartbreak, emotional pain, sorrow, grief, release.",
    reversed: "Negative self-talk, releasing pain, optimism returning.",
  },
  {
    name: "Four of Swords",
    number: "IV",
    keywords: ["rest", "recovery", "contemplation", "peace"],
    description:
      "A knight's effigy lies in repose on a stone tomb, three swords hanging above and one beneath. The Four of Swords grants sacred rest — the deliberate withdrawal from battle to restore body, mind and spirit. Sacred geometry: the square of stability, here used as the sacred chamber of recuperation.",
    upright: "Rest, recovery, contemplation, peace, sanctuary.",
    reversed: "Restlessness, burnout, stress, need for recuperation.",
  },
  {
    name: "Five of Swords",
    number: "V",
    keywords: ["conflict", "disagreements", "competition", "defeat"],
    description:
      "A figure collects three swords while two defeated opponents walk away. The Five of Swords asks: what is truly won when others are made to lose? Victory that leaves others diminished carries its own hollowness. Sacred geometry: the five-pointed star where one point is turned downward, the shadow of victory.",
    upright: "Conflict, defeat, winning at all costs, betrayal.",
    reversed: "Reconciliation, making amends, past resentment releasing.",
  },
  {
    name: "Six of Swords",
    number: "VI",
    keywords: ["transition", "leaving behind", "moving on", "calm after storm"],
    description:
      "A ferryman poles a boat across still water, carrying two hooded passengers and six swords. Ahead the water is calmer — the storm is being left behind. The Six of Swords is the grace of passage from turmoil toward peace. Sacred geometry: the hexagram of perfect balance, harmony restoring itself after turbulence.",
    upright: "Transition, leaving behind, moving on, travel, calmer waters.",
    reversed: "Stuck in past, unable to move, incomplete healing.",
  },
  {
    name: "Seven of Swords",
    number: "VII",
    keywords: ["betrayal", "deception", "getting away", "stealth"],
    description:
      "A figure sneaks away from a military camp carrying five swords, leaving two behind. The Seven of Swords speaks of the temptation to take shortcuts, to act in shadows. Sacred geometry: the seven-pointed star, the heptagram of hidden wisdom that can be used for good or ill.",
    upright: "Betrayal, deception, getting away with something, strategy.",
    reversed: "Confession, coming clean, conscience awoken.",
  },
  {
    name: "Eight of Swords",
    number: "VIII",
    keywords: ["negative thoughts", "self-imposed restriction", "imprisonment", "victim"],
    description:
      "A bound and blindfolded figure stands surrounded by eight swords — yet the bonds are loose. The swords form a cage only so long as the figure believes herself trapped. The Eight of Swords reveals the prison of limiting beliefs and how easily it dissolves when we simply remove our blindfold. Sacred geometry: the octagon of restriction — eight sides, eight swords — the paradox of self-created limitation.",
    upright: "Negative thoughts, self-imposed restriction, isolation, feeling trapped.",
    reversed: "Self-limiting beliefs released, open to new perspective.",
  },
  {
    name: "Nine of Swords",
    number: "IX",
    keywords: ["anxiety", "worry", "fear", "despair"],
    description:
      "A figure sits up in bed, head in hands, in the darkest hour of the night. Nine swords hang on the wall above. This is the anxiety that wakes us at 3am — the mind's own torment. Sacred geometry: the nine-pointed star, the sacred ennead reflecting back the darkest mirror of the mind's fears.",
    upright: "Anxiety, worry, fear, despair, nightmares.",
    reversed: "Inner turmoil, hopelessness, releasing fear.",
  },
  {
    name: "Ten of Swords",
    number: "X",
    keywords: ["painful endings", "deep wounds", "betrayal", "loss"],
    description:
      "A figure lies face down with ten swords in his back, yet the dawn rises brilliantly on the horizon. The Ten of Swords marks the absolute nadir — the moment of complete defeat from which only one direction remains: up. Sacred geometry: the ten swords completing the Tree of Life cycle, Malkuth reached through suffering.",
    upright: "Painful endings, deep wounds, betrayal, loss, crisis.",
    reversed: "Recovery, regeneration, resisting an inevitable end.",
  },
  {
    name: "Page of Swords",
    number: "Page",
    keywords: ["new ideas", "curiosity", "thirst for knowledge", "vigilance"],
    description:
      "The Page of Swords stands on a hilltop with sword raised, buffeted by wind, eyes watchful. This quick, curious mind is eager to cut through to truth, to learn, to observe. Sacred geometry: the upward sword of youth, the first sharp line of emerging mental clarity.",
    upright: "New ideas, curiosity, communication, vigilance, truth-seeking.",
    reversed: "Haste, scattering energy, acting without thinking.",
  },
  {
    name: "Knight of Swords",
    number: "Knight",
    keywords: ["ambition", "action", "drive", "fearlessness"],
    description:
      "The Knight of Swords charges forward at full gallop, sword raised in complete commitment to the charge. This is pure mental energy in motion — brilliant, fast, cutting, unstoppable. Sacred geometry: the forward slash of the sword in full kinetic expression.",
    upright: "Ambition, action, drive, fearlessness, fast thinking.",
    reversed: "No direction, disregard for consequences, aggression.",
  },
  {
    name: "Queen of Swords",
    number: "Queen",
    keywords: ["complex, quick thinker", "honest", "direct", "experience"],
    description:
      "The Queen of Swords sits upright, sword raised and directed outward, her left hand open in receiving gesture. Her crown of butterflies speaks of transformation; a single bird flies free above. She has suffered and has transformed that suffering into wisdom and clear sight. Sacred geometry: the vertical axis of truth, the sword's perfect perpendicular sovereignty.",
    upright: "Quick thinking, honest, direct communication, experience, clarity.",
    reversed: "Coldness, bitterness, cruelty, critical nature.",
  },
  {
    name: "King of Swords",
    number: "King",
    keywords: ["mental clarity", "intellectual power", "authority", "truth"],
    description:
      "The King of Swords holds his sword upright, seated in stern authority. His throne features butterflies and sylphs; his robe holds the crescent and waning moon. He is the highest expression of the rational mind — clear, authoritative, just. Sacred geometry: the perfect vertical axis of the sword, absolute mental clarity made sovereign.",
    upright: "Mental clarity, intellectual power, authority, truth, analytical.",
    reversed: "Quiet power, inner truth, misuse of power.",
  },
];

const pentaclesData: Omit<TarotCard, "id" | "suit" | "imageFile" | "textFile" | "element">[] = [
  {
    name: "Ace of Pentacles",
    number: "Ace",
    keywords: ["opportunity", "prosperity", "new venture", "abundance"],
    description:
      "A divine hand offers a pentacle through an opening in the clouds above a garden of possibility. This is the seed of material manifestation — the first form that pure potential takes in the physical realm. Sacred geometry: the pentagram itself, the five-pointed star of earth and matter in its most perfect potential state.",
    upright: "Opportunity, prosperity, new venture, abundance, manifestation.",
    reversed: "Lost opportunity, lack of planning, financial insecurity.",
  },
  {
    name: "Two of Pentacles",
    number: "II",
    keywords: ["multiple priorities", "time management", "adaptability", "balance"],
    description:
      "A juggler balances two pentacles within a figure-eight of infinity as ships rise and fall on turbulent waves behind. The Two of Pentacles is the dance of balance — managing life's fluctuations with fluid grace. Sacred geometry: the lemniscate, the figure-eight of infinite balance connecting two pentacles.",
    upright: "Multiple priorities, time management, adaptability, balance.",
    reversed: "Over-committed, disorganized, reprioritization needed.",
  },
  {
    name: "Three of Pentacles",
    number: "III",
    keywords: ["teamwork", "initial fulfillment", "collaboration", "building"],
    description:
      "A stonecutter works in a cathedral as two figures consult plans. The Three of Pentacles honors the sacred art of craft and the power of collaborative skill. This is mastery in service to something greater. Sacred geometry: the triangle of three within the cathedral arch, sacred proportions in physical manifestation.",
    upright: "Teamwork, initial fulfillment, collaboration, building mastery.",
    reversed: "Lack of teamwork, disorganized, poor work quality.",
  },
  {
    name: "Four of Pentacles",
    number: "IV",
    keywords: ["saving money", "security", "conservatism", "scarcity"],
    description:
      "A figure clings to four pentacles — one crowned on the head, one clutched to chest, two underfoot. The Four of Pentacles speaks of the shadow of security: when holding on becomes constriction. Sacred geometry: the square of material stability, here gripped too tightly.",
    upright: "Saving, security, conservatism, scarcity mindset.",
    reversed: "Over-spending, greed releasing, generosity opening.",
  },
  {
    name: "Five of Pentacles",
    number: "V",
    keywords: ["financial loss", "poverty", "lack mentality", "isolation"],
    description:
      "Two impoverished figures struggle through the snow past a stained glass window glowing warmly. Help is available if they would only look up and enter. The Five of Pentacles speaks of the moment of material hardship and the blindness that can accompany it. Sacred geometry: the five-pointed star with one point down, the human form in its most vulnerable, earthly suffering.",
    upright: "Financial loss, poverty, lack mindset, isolation, need.",
    reversed: "Recovery from financial loss, spiritual poverty releasing.",
  },
  {
    name: "Six of Pentacles",
    number: "VI",
    keywords: ["giving", "receiving", "sharing", "generosity"],
    description:
      "A prosperous merchant holds balanced scales and distributes coins to the poor while others look on. The Six of Pentacles embodies the sacred circulation of abundance — the understanding that what is given freely returns multiplied. Sacred geometry: the hexagram of perfect balance, giving and receiving in equal measure.",
    upright: "Giving, generosity, sharing, charity, power and authority.",
    reversed: "Strings attached giving, debt, underpaid.",
  },
  {
    name: "Seven of Pentacles",
    number: "VII",
    keywords: ["long-term vision", "sustainable results", "perseverance", "investment"],
    description:
      "A farmer leans on his hoe and contemplates seven pentacles growing on a vine. The harvest is not yet ready. The Seven of Pentacles asks for the patience to tend what has been planted and trust in the long arc of growth. Sacred geometry: the seven-pointed star, the sacred heptagram of time and patient cultivation.",
    upright: "Long-term vision, sustainable results, perseverance, patience.",
    reversed: "Lack of reward, limited success, poor investment.",
  },
  {
    name: "Eight of Pentacles",
    number: "VIII",
    keywords: ["apprenticeship", "repetitive tasks", "mastery", "skill development"],
    description:
      "An artisan works diligently on pentacles displayed before him, deeply absorbed in his craft. The Eight of Pentacles honors the sacred practice of dedicated skill development — the willingness to do the work until mastery is achieved. Sacred geometry: the octagon of material mastery, eight pentacles as the fruits of disciplined practice.",
    upright: "Apprenticeship, skill development, mastery, dedication, quality.",
    reversed: "Lack of focus, mediocrity, perfectionism.",
  },
  {
    name: "Nine of Pentacles",
    number: "IX",
    keywords: ["abundance", "luxury", "self-sufficiency", "financial independence"],
    description:
      "An elegant figure in golden robes strolls through a vineyard heavy with pentacles, a falcon on her wrist. This is hard-won self-sufficiency — abundance cultivated through discipline and patience. Sacred geometry: the nine-pointed star, the sacred ennead of complete material independence.",
    upright: "Abundance, luxury, self-sufficiency, financial independence.",
    reversed: "Self-worth issues, reckless spending, overworking.",
  },
  {
    name: "Ten of Pentacles",
    number: "X",
    keywords: ["wealth", "financial security", "family", "long-term success"],
    description:
      "An elder sits surrounded by family and dogs beneath an archway where ten pentacles form the Tree of Life pattern. This is the fullest expression of material fulfillment — legacy, family, and lasting security spanning generations. Sacred geometry: the complete Tree of Life with ten Sephiroth expressed as pentacles, all of creation manifested in material abundance.",
    upright: "Wealth, financial security, family, long-term success, legacy.",
    reversed: "The dark side of wealth, financial failure, loss.",
  },
  {
    name: "Page of Pentacles",
    number: "Page",
    keywords: ["ambition", "desire", "diligence", "manifestation"],
    description:
      "The Page of Pentacles holds a golden pentacle aloft in careful hands, gazing at it with focused concentration. This is the earth element in its most receptive form — the student of manifestation, earnest and diligent. Sacred geometry: the pentagram held in examination, earth's first form beginning to understand itself.",
    upright: "Ambition, desire, diligence, manifestation, new financial opportunity.",
    reversed: "Lack of progress, procrastination, carelessness.",
  },
  {
    name: "Knight of Pentacles",
    number: "Knight",
    keywords: ["hard work", "productivity", "routine", "responsibility"],
    description:
      "The Knight of Pentacles sits motionless on a heavy horse in a plowed field, examining the pentacle with methodical thoroughness. Unlike the other knights, this one does not charge — he plans, he persists, he delivers. Sacred geometry: the stable square of earth in kinetic yet deliberate motion.",
    upright: "Hard work, productivity, routine, responsibility, thoroughness.",
    reversed: "Self-discipline lost, laziness, no ambition.",
  },
  {
    name: "Queen of Pentacles",
    number: "Queen",
    keywords: ["nurturing", "practical", "providing financially", "a working parent"],
    description:
      "The Queen of Pentacles sits in a lush garden, cradling a golden pentacle as tenderly as a child. Roses bloom around her throne; a rabbit leaps nearby. She is practical wisdom and nurturing abundance — the one who creates prosperity through care and attention. Sacred geometry: the sacred spiral of natural abundance, earth's nurturing feminine in perfect expression.",
    upright: "Nurturing, practical, financial provider, motherly warmth.",
    reversed: "Financial independence, self-care, work-home imbalance.",
  },
  {
    name: "King of Pentacles",
    number: "King",
    keywords: ["abundance", "prosperity", "security", "ambition"],
    description:
      "The King of Pentacles sits on a throne decorated with bulls and vines, robes covered in fruit and flowers, ankle resting on a smaller pentacle. He has built his domain through steady effort and wise stewardship. Sacred geometry: the perfect square of material mastery, earth in its most abundant, sovereign expression.",
    upright: "Abundance, prosperity, security, leadership, ambition fulfilled.",
    reversed: "Financially inept, obsessed with wealth, stubborn.",
  },
];

function buildSuit(
  suit: TarotSuit,
  element: string,
  data: typeof wandsData,
  startId: number
): TarotCard[] {
  return data.map((card, i) => {
    const id = startId + i;
    const suitName = suit.charAt(0).toUpperCase() + suit.slice(1);
    const courtTitles = ["Page", "Knight", "Queen", "King"];
    const isCourt = courtTitles.includes(card.number);
    const numStr = isCourt ? card.number.toLowerCase() : card.number.toLowerCase().replace(/\s+/g, "_");
    const cardNumPad = String(id).padStart(2, "0");
    const fileBase = `${cardNumPad}_${numStr}_of_${suit}`;
    return {
      ...card,
      id,
      suit,
      element,
      imageFile: fileBase,
      textFile: `${fileBase}.txt`,
    };
  });
}

const wands = buildSuit("wands", "Fire", wandsData, 22);
const cups = buildSuit("cups", "Water", cupsData, 36);
const swords = buildSuit("swords", "Air", swordsData, 50);
const pentacles = buildSuit("pentacles", "Earth", pentaclesData, 64);

export const ALL_CARDS: TarotCard[] = [
  ...majorArcana,
  ...wands,
  ...cups,
  ...swords,
  ...pentacles,
];

export const MAJOR_ARCANA = majorArcana;
export const MINOR_ARCANA = [...wands, ...cups, ...swords, ...pentacles];

export function getCardById(id: number): TarotCard | undefined {
  return ALL_CARDS.find((c) => c.id === id);
}

export function getCardsBySuit(suit: TarotSuit): TarotCard[] {
  return ALL_CARDS.filter((c) => c.suit === suit);
}

export const SUIT_COLORS: Record<TarotSuit, string> = {
  major: "#D4AF37",
  wands: "#E85D04",
  cups: "#0096C7",
  swords: "#9B5DE5",
  pentacles: "#4CAF50",
};

export const SUIT_LABELS: Record<TarotSuit, string> = {
  major: "Major Arcana",
  wands: "Wands",
  cups: "Cups",
  swords: "Swords",
  pentacles: "Pentacles",
};
