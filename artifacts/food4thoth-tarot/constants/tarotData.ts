// FOOD4THOTH Sacred Geometry Tarot — Card Data
// Images: https://www.food4thoth.com/TarotSacredGeometry/images/
// Descriptions: https://github.com/Dseekeroftruth/Food4Thoth/tree/main/TarotSacredGeometry/full_descriptions

export type TarotSuit = "major" | "wands" | "cups" | "swords" | "pentacles";

export interface TarotCard {
  id: number;
  name: string;
  suit: TarotSuit;
  number: string;
  keywords: string[];
  imageUrl: string;
  descriptionUrl: string;
  element?: string;
  planet?: string;
  zodiac?: string;
}

const BASE_IMG = "https://www.food4thoth.com/TarotSacredGeometry/images";
const BASE_TXT = "https://raw.githubusercontent.com/Dseekeroftruth/Food4Thoth/main/TarotSacredGeometry/full_descriptions";

export const ALL_CARDS: TarotCard[] = [
  { id:1, name:"The Fool", suit:"major", number:"0", keywords:["beginnings","innocence","spontaneity","free spirit"], imageUrl:`${BASE_IMG}/FOOL.PNG`, descriptionUrl:`${BASE_TXT}/1_0TheFoolMajorArcana.txt`, element:"Air", planet:"Uranus", zodiac:undefined },
  { id:2, name:"The Magician", suit:"major", number:"I", keywords:["manifestation","power","skill","willpower"], imageUrl:`${BASE_IMG}/MAGICIAN.PNG`, descriptionUrl:`${BASE_TXT}/2_1TheMagicianMajorArcana.txt`, element:"Air", planet:"Mercury", zodiac:undefined },
  { id:3, name:"The High Priestess", suit:"major", number:"II", keywords:["intuition","mystery","subconscious","inner knowledge"], imageUrl:`${BASE_IMG}/HIGHPRIESTESS.PNG`, descriptionUrl:`${BASE_TXT}/3_2TheHighPriestessMajorArcana.txt`, element:"Water", planet:"Moon", zodiac:undefined },
  { id:4, name:"The Empress", suit:"major", number:"III", keywords:["femininity","beauty","nature","abundance"], imageUrl:`${BASE_IMG}/EMPRESS.PNG`, descriptionUrl:`${BASE_TXT}/4_3TheEmpressMajorArcana.txt`, element:"Earth", planet:"Venus", zodiac:undefined },
  { id:5, name:"The Emperor", suit:"major", number:"IV", keywords:["authority","structure","control","fatherhood"], imageUrl:`${BASE_IMG}/EMPEROR.PNG`, descriptionUrl:`${BASE_TXT}/5_4TheEmperorMajorArcana.txt`, element:"Fire", planet:undefined, zodiac:"Aries" },
  { id:6, name:"The Hierophant", suit:"major", number:"V", keywords:["tradition","conformity","spiritual wisdom","institutions"], imageUrl:`${BASE_IMG}/HIEROPHANT.PNG`, descriptionUrl:`${BASE_TXT}/6_5TheHierophantMajorArcana.txt`, element:"Earth", planet:undefined, zodiac:"Taurus" },
  { id:7, name:"The Lovers", suit:"major", number:"VI", keywords:["love","harmony","relationships","values alignment"], imageUrl:`${BASE_IMG}/LOVERS.PNG`, descriptionUrl:`${BASE_TXT}/7_6TheLoversMajorArcana.txt`, element:"Air", planet:undefined, zodiac:"Gemini" },
  { id:8, name:"The Chariot", suit:"major", number:"VII", keywords:["willpower","determination","victory","control"], imageUrl:`${BASE_IMG}/CHARIOT.PNG`, descriptionUrl:`${BASE_TXT}/8_7TheChariotMajorArcana.txt`, element:"Water", planet:undefined, zodiac:"Cancer" },
  { id:9, name:"Strength", suit:"major", number:"VIII", keywords:["courage","persuasion","influence","compassion"], imageUrl:`${BASE_IMG}/STRENGTH.PNG`, descriptionUrl:`${BASE_TXT}/9_8StrengthMajorArcana.txt`, element:"Fire", planet:undefined, zodiac:"Leo" },
  { id:10, name:"The Hermit", suit:"major", number:"IX", keywords:["introspection","solitude","inner guidance","wisdom"], imageUrl:`${BASE_IMG}/HERMIT.PNG`, descriptionUrl:`${BASE_TXT}/10_9TheHermitMajorArcana.txt`, element:"Earth", planet:undefined, zodiac:"Virgo" },
  { id:11, name:"Wheel of Fortune", suit:"major", number:"X", keywords:["good luck","karma","life cycles","destiny","turning point"], imageUrl:`${BASE_IMG}/WHEEL_OF_FORTUNE.PNG`, descriptionUrl:`${BASE_TXT}/11_10TheWheelofFortuneMajorArcana.txt`, element:"Fire", planet:"Jupiter", zodiac:undefined },
  { id:12, name:"Justice", suit:"major", number:"XI", keywords:["fairness","truth","cause and effect","law"], imageUrl:`${BASE_IMG}/JUSTICE.PNG`, descriptionUrl:`${BASE_TXT}/12_11JusticeMajorArcana.txt`, element:"Air", planet:undefined, zodiac:"Libra" },
  { id:13, name:"The Hanged Man", suit:"major", number:"XII", keywords:["suspension","letting go","new perspectives","sacrifice"], imageUrl:`${BASE_IMG}/HANGEDMAN.PNG`, descriptionUrl:`${BASE_TXT}/13_12TheHangedManMajorArcana.txt`, element:"Water", planet:"Neptune", zodiac:undefined },
  { id:14, name:"Death", suit:"major", number:"XIII", keywords:["endings","change","transformation","transition"], imageUrl:`${BASE_IMG}/DEATH.PNG`, descriptionUrl:`${BASE_TXT}/14_13DeathMajorArcana.txt`, element:"Water", planet:"Pluto", zodiac:"Scorpio" },
  { id:15, name:"Temperance", suit:"major", number:"XIV", keywords:["balance","moderation","patience","purpose"], imageUrl:`${BASE_IMG}/TEMPERANCE.PNG`, descriptionUrl:`${BASE_TXT}/15_14TemperanceMajorArcana.txt`, element:"Fire", planet:undefined, zodiac:"Sagittarius" },
  { id:16, name:"The Devil", suit:"major", number:"XV", keywords:["shadow self","attachment","addiction","restriction"], imageUrl:`${BASE_IMG}/DEVIL.PNG`, descriptionUrl:`${BASE_TXT}/16_15TheDevilMajorArcana.txt`, element:"Earth", planet:"Saturn", zodiac:"Capricorn" },
  { id:17, name:"The Tower", suit:"major", number:"XVI", keywords:["sudden change","upheaval","chaos","revelation"], imageUrl:`${BASE_IMG}/TOWER.PNG`, descriptionUrl:`${BASE_TXT}/17_16TheTowerMajorArcana.txt`, element:"Fire", planet:"Mars", zodiac:undefined },
  { id:18, name:"The Star", suit:"major", number:"XVII", keywords:["hope","faith","purpose","renewal","spirituality"], imageUrl:`${BASE_IMG}/STAR.PNG`, descriptionUrl:`${BASE_TXT}/18_17TheStarMajorArcana.txt`, element:"Air", planet:undefined, zodiac:"Aquarius" },
  { id:19, name:"The Moon", suit:"major", number:"XVIII", keywords:["illusion","fear","the unconscious","subconscious"], imageUrl:`${BASE_IMG}/MOON.PNG`, descriptionUrl:`${BASE_TXT}/19_18TheMoonMajorArcana.txt`, element:"Water", planet:"Moon", zodiac:"Pisces" },
  { id:20, name:"The Sun", suit:"major", number:"XIX", keywords:["joy","success","positivity","vitality","celebration"], imageUrl:`${BASE_IMG}/SUN.PNG`, descriptionUrl:`${BASE_TXT}/20_19TheSunMajorArcana.txt`, element:"Fire", planet:"Sun", zodiac:undefined },
  { id:21, name:"Judgement", suit:"major", number:"XX", keywords:["reflection","reckoning","awakening","absolution"], imageUrl:`${BASE_IMG}/JUDGEMENT.PNG`, descriptionUrl:`${BASE_TXT}/21_20JudgementMajorArcana.txt`, element:"Fire", planet:"Pluto", zodiac:undefined },
  { id:22, name:"The World", suit:"major", number:"XXI", keywords:["completion","integration","accomplishment","travel"], imageUrl:`${BASE_IMG}/WORLD.PNG`, descriptionUrl:`${BASE_TXT}/22_21TheWorldMajorArcana.txt`, element:"Earth", planet:"Saturn", zodiac:undefined },
  { id:23, name:"Ace of Wands", suit:"wands", number:"Ace", keywords:["inspiration","new opportunities","growth","potential"], imageUrl:`${BASE_IMG}/ACEWANDS.PNG`, descriptionUrl:`${BASE_TXT}/23_1AceofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:24, name:"2 of Wands", suit:"wands", number:"2", keywords:["future planning","progress","decisions","discovery"], imageUrl:`${BASE_IMG}/2WANDS.PNG`, descriptionUrl:`${BASE_TXT}/24_2ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:25, name:"3 of Wands", suit:"wands", number:"3", keywords:["progress","expansion","foresight","overseas"], imageUrl:`${BASE_IMG}/3WANDS.PNG`, descriptionUrl:`${BASE_TXT}/25_3ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:26, name:"4 of Wands", suit:"wands", number:"4", keywords:["celebration","joy","harmony","relaxation","homecoming"], imageUrl:`${BASE_IMG}/4WANDS.PNG`, descriptionUrl:`${BASE_TXT}/26_4ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:27, name:"5 of Wands", suit:"wands", number:"5", keywords:["conflict","disagreements","competition","tension"], imageUrl:`${BASE_IMG}/5WANDS.PNG`, descriptionUrl:`${BASE_TXT}/27_5ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:28, name:"6 of Wands", suit:"wands", number:"6", keywords:["success","public recognition","victory","progress"], imageUrl:`${BASE_IMG}/6WANDS.PNG`, descriptionUrl:`${BASE_TXT}/28_6ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:29, name:"7 of Wands", suit:"wands", number:"7", keywords:["challenge","competition","protection","perseverance"], imageUrl:`${BASE_IMG}/7WANDS.PNG`, descriptionUrl:`${BASE_TXT}/29_7ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:30, name:"8 of Wands", suit:"wands", number:"8", keywords:["movement","fast-paced change","action","alignment"], imageUrl:`${BASE_IMG}/8WANDS.PNG`, descriptionUrl:`${BASE_TXT}/30_8ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:31, name:"9 of Wands", suit:"wands", number:"9", keywords:["resilience","persistence","test of faith","boundaries"], imageUrl:`${BASE_IMG}/9WANDS.PNG`, descriptionUrl:`${BASE_TXT}/31_9ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:32, name:"10 of Wands", suit:"wands", number:"10", keywords:["burden","extra responsibility","hard work","completion"], imageUrl:`${BASE_IMG}/10WANDS.PNG`, descriptionUrl:`${BASE_TXT}/32_10ofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:33, name:"Page of Wands", suit:"wands", number:"Page", keywords:["exploration","excitement","freedom","adventure"], imageUrl:`${BASE_IMG}/PAGEWANDS.PNG`, descriptionUrl:`${BASE_TXT}/33_11PageofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:34, name:"Knight of Wands", suit:"wands", number:"Knight", keywords:["energy","passion","inspired action","adventure"], imageUrl:`${BASE_IMG}/KNIGHTWANDS.PNG`, descriptionUrl:`${BASE_TXT}/34_12KnightofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:35, name:"Queen of Wands", suit:"wands", number:"Queen", keywords:["courage","confidence","independence","determination"], imageUrl:`${BASE_IMG}/QUEENWANDS.PNG`, descriptionUrl:`${BASE_TXT}/35_13QueenofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:36, name:"King of Wands", suit:"wands", number:"King", keywords:["natural leader","vision","entrepreneur","honour"], imageUrl:`${BASE_IMG}/KINGWANDS.PNG`, descriptionUrl:`${BASE_TXT}/36_14KingofWandsMinorArcana.txt`, element:"Fire", planet:undefined, zodiac:undefined },
  { id:37, name:"Ace of Cups", suit:"cups", number:"Ace", keywords:["love","new relationships","compassion","creativity"], imageUrl:`${BASE_IMG}/ACECUPS.PNG`, descriptionUrl:`${BASE_TXT}/37_1AceofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:38, name:"2 of Cups", suit:"cups", number:"2", keywords:["unified love","partnership","mutual attraction"], imageUrl:`${BASE_IMG}/2CUPS.PNG`, descriptionUrl:`${BASE_TXT}/38_2ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:39, name:"3 of Cups", suit:"cups", number:"3", keywords:["celebration","friendship","creativity","collaborations"], imageUrl:`${BASE_IMG}/3CUPS.PNG`, descriptionUrl:`${BASE_TXT}/39_3ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:40, name:"4 of Cups", suit:"cups", number:"4", keywords:["contemplation","apathy","re-evaluation","boredom"], imageUrl:`${BASE_IMG}/4CUPS.PNG`, descriptionUrl:`${BASE_TXT}/40_4ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:41, name:"5 of Cups", suit:"cups", number:"5", keywords:["grief","loss","despair","bereavement"], imageUrl:`${BASE_IMG}/5CUPS.PNG`, descriptionUrl:`${BASE_TXT}/41_5ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:42, name:"6 of Cups", suit:"cups", number:"6", keywords:["revisiting the past","childhood memories","innocence"], imageUrl:`${BASE_IMG}/6CUPS.PNG`, descriptionUrl:`${BASE_TXT}/42_6ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:43, name:"7 of Cups", suit:"cups", number:"7", keywords:["choices","fantasy","illusion","wishful thinking"], imageUrl:`${BASE_IMG}/7CUPS.PNG`, descriptionUrl:`${BASE_TXT}/43_7ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:44, name:"8 of Cups", suit:"cups", number:"8", keywords:["disappointment","abandonment","withdrawal","escapism"], imageUrl:`${BASE_IMG}/8CUPS.PNG`, descriptionUrl:`${BASE_TXT}/44_8ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:45, name:"9 of Cups", suit:"cups", number:"9", keywords:["contentment","satisfaction","gratitude","wish come true"], imageUrl:`${BASE_IMG}/9CUPS.PNG`, descriptionUrl:`${BASE_TXT}/45_9ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:46, name:"10 of Cups", suit:"cups", number:"10", keywords:["divine love","blissful relationships","harmony","alignment"], imageUrl:`${BASE_IMG}/10CUPS.PNG`, descriptionUrl:`${BASE_TXT}/46_10ofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:47, name:"Page of Cups", suit:"cups", number:"Page", keywords:["creative opportunities","curiosity","possibility"], imageUrl:`${BASE_IMG}/PAGECUPS.PNG`, descriptionUrl:`${BASE_TXT}/47_11PageofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:48, name:"Knight of Cups", suit:"cups", number:"Knight", keywords:["romance","charm","imagination","beauty"], imageUrl:`${BASE_IMG}/KNIGHTCUPS.PNG`, descriptionUrl:`${BASE_TXT}/48_12KnightofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:49, name:"Queen of Cups", suit:"cups", number:"Queen", keywords:["compassionate","caring","emotionally stable","intuitive"], imageUrl:`${BASE_IMG}/QUEENCUPS.PNG`, descriptionUrl:`${BASE_TXT}/49_13QueenofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:50, name:"King of Cups", suit:"cups", number:"King", keywords:["emotionally balanced","compassionate","diplomatic"], imageUrl:`${BASE_IMG}/KINGCUPS.PNG`, descriptionUrl:`${BASE_TXT}/50_14KingofCupsMinorArcana.txt`, element:"Water", planet:undefined, zodiac:undefined },
  { id:51, name:"Ace of Swords", suit:"swords", number:"Ace", keywords:["breakthrough","clarity","sharp mind","success"], imageUrl:`${BASE_IMG}/ACESWORDS.PNG`, descriptionUrl:`${BASE_TXT}/51_1AceofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:52, name:"2 of Swords", suit:"swords", number:"2", keywords:["difficult decisions","weighing options","stalemate"], imageUrl:`${BASE_IMG}/2SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/52_2ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:53, name:"3 of Swords", suit:"swords", number:"3", keywords:["heartbreak","sorrow","grief","hurt"], imageUrl:`${BASE_IMG}/3SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/53_3ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:54, name:"4 of Swords", suit:"swords", number:"4", keywords:["rest","restoration","contemplation","recuperation"], imageUrl:`${BASE_IMG}/4SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/54_4ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:55, name:"5 of Swords", suit:"swords", number:"5", keywords:["conflict","disagreements","competition","defeat"], imageUrl:`${BASE_IMG}/5SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/55_5ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:56, name:"6 of Swords", suit:"swords", number:"6", keywords:["transition","change","rite of passage","moving on"], imageUrl:`${BASE_IMG}/6SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/56_6ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:57, name:"7 of Swords", suit:"swords", number:"7", keywords:["betrayal","deception","getting away","strategy"], imageUrl:`${BASE_IMG}/7SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/57_7ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:58, name:"8 of Swords", suit:"swords", number:"8", keywords:["imprisonment","entrapment","self-victimization","slavery"], imageUrl:`${BASE_IMG}/8SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/58_8ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:59, name:"9 of Swords", suit:"swords", number:"9", keywords:["anxiety","worry","fear","depression","nightmares"], imageUrl:`${BASE_IMG}/9SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/59_9ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:60, name:"10 of Swords", suit:"swords", number:"10", keywords:["painful endings","deep wounds","betrayal","loss"], imageUrl:`${BASE_IMG}/10SWORDS.PNG`, descriptionUrl:`${BASE_TXT}/60_10ofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:61, name:"Page of Swords", suit:"swords", number:"Page", keywords:["new ideas","curiosity","thirst for knowledge","new ways"], imageUrl:`${BASE_IMG}/PAGESWORDS.PNG`, descriptionUrl:`${BASE_TXT}/61_11PageofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:62, name:"Knight of Swords", suit:"swords", number:"Knight", keywords:["ambitious","action-oriented","driven","fast-thinking"], imageUrl:`${BASE_IMG}/KNIGHTSWORDS.PNG`, descriptionUrl:`${BASE_TXT}/62_12KnightofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:63, name:"Queen of Swords", suit:"swords", number:"Queen", keywords:["independent","unbiased judgment","clear boundaries"], imageUrl:`${BASE_IMG}/QUEENSWORDS.PNG`, descriptionUrl:`${BASE_TXT}/63_13QueenofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:64, name:"King of Swords", suit:"swords", number:"King", keywords:["mental clarity","intellectual power","authority","truth"], imageUrl:`${BASE_IMG}/KINGSWORDS.PNG`, descriptionUrl:`${BASE_TXT}/64_14KingofSwordsMinorArcana.txt`, element:"Air", planet:undefined, zodiac:undefined },
  { id:65, name:"Ace of Pentacles", suit:"pentacles", number:"Ace", keywords:["opportunity","prosperity","new venture","manifestation"], imageUrl:`${BASE_IMG}/ACEPENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/65_1AceofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:66, name:"2 of Pentacles", suit:"pentacles", number:"2", keywords:["multiple priorities","time management","adaptability"], imageUrl:`${BASE_IMG}/2PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/66_2ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:67, name:"3 of Pentacles", suit:"pentacles", number:"3", keywords:["teamwork","collaboration","learning","implementation"], imageUrl:`${BASE_IMG}/3PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/67_3ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:68, name:"4 of Pentacles", suit:"pentacles", number:"4", keywords:["conservation","frugality","security","scarcity","control"], imageUrl:`${BASE_IMG}/4PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/68_4ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:69, name:"5 of Pentacles", suit:"pentacles", number:"5", keywords:["financial loss","poverty","lack mindset","isolation"], imageUrl:`${BASE_IMG}/5PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/69_5ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:70, name:"6 of Pentacles", suit:"pentacles", number:"6", keywords:["generosity","charity","giving","receiving","sharing wealth"], imageUrl:`${BASE_IMG}/6PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/70_6ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:71, name:"7 of Pentacles", suit:"pentacles", number:"7", keywords:["long-term view","sustainable results","perseverance"], imageUrl:`${BASE_IMG}/7PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/71_7ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:72, name:"8 of Pentacles", suit:"pentacles", number:"8", keywords:["apprenticeship","repetitive tasks","mastery","skill"], imageUrl:`${BASE_IMG}/8PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/72_8ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:73, name:"9 of Pentacles", suit:"pentacles", number:"9", keywords:["abundance","luxury","self-sufficiency","financial independence"], imageUrl:`${BASE_IMG}/9PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/73_9ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:74, name:"10 of Pentacles", suit:"pentacles", number:"10", keywords:["wealth","financial security","family","long-term success"], imageUrl:`${BASE_IMG}/10PENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/74_10ofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:75, name:"Page of Pentacles", suit:"pentacles", number:"Page", keywords:["manifestation","financial opportunity","skill development"], imageUrl:`${BASE_IMG}/PAGEPENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/75_11PageofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:76, name:"Knight of Pentacles", suit:"pentacles", number:"Knight", keywords:["hard work","productivity","routine","conservatism"], imageUrl:`${BASE_IMG}/KNIGHTPENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/76_12KnightofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:77, name:"Queen of Pentacles", suit:"pentacles", number:"Queen", keywords:["practical","homebody","motherly","down-to-earth","security"], imageUrl:`${BASE_IMG}/QUEENPENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/77_13QueenofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
  { id:78, name:"King of Pentacles", suit:"pentacles", number:"King", keywords:["wealth","business","leadership","security","discipline"], imageUrl:`${BASE_IMG}/KINGPENTACLES.PNG`, descriptionUrl:`${BASE_TXT}/78_14KingofPentaclesMinorArcana.txt`, element:"Earth", planet:undefined, zodiac:undefined },
];

export const CARD_BY_ID: Record<number, TarotCard> = Object.fromEntries(ALL_CARDS.map(c => [c.id, c]));

export const SUIT_LABELS: Record<TarotSuit, string> = {
  major: "Major Arcana",
  wands: "Wands",
  cups: "Cups",
  swords: "Swords",
  pentacles: "Pentacles",
};

export const SUIT_COLORS: Record<TarotSuit, string> = {
  major: "#D4AF37",
  wands: "#FF6B35",
  cups: "#4FC3F7",
  swords: "#CE93D8",
  pentacles: "#81C784",
};
