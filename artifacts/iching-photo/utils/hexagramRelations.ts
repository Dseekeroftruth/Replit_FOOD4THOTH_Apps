import { LineValue } from "@/context/IChingContext";
import { HEXAGRAM_MAP } from "@/assets/hexagram-map";

function lookupHexagram(lines: LineValue[]): number | undefined {
  const key = lines.slice().reverse().join(",");
  return HEXAGRAM_MAP[key];
}

export function getNuclearLines(lines: LineValue[]): LineValue[] {
  return [lines[1], lines[2], lines[3], lines[2], lines[3], lines[4]];
}

export function getInverseLines(lines: LineValue[]): LineValue[] {
  return [...lines].reverse() as LineValue[];
}

export function getComplementLines(lines: LineValue[]): LineValue[] {
  return lines.map((l) => (l === "open" ? "closed" : "open")) as LineValue[];
}

export function getNuclearNumber(lines: LineValue[]): number | undefined {
  return lookupHexagram(getNuclearLines(lines));
}

export function getInverseNumber(lines: LineValue[]): number | undefined {
  const invLines = getInverseLines(lines);
  const num = lookupHexagram(invLines);
  return num;
}

export function getComplementNumber(lines: LineValue[]): number | undefined {
  return lookupHexagram(getComplementLines(lines));
}

export interface RelatedHexagrams {
  nuclear: number | undefined;
  inverse: number | undefined;
  complement: number | undefined;
}

export function getRelatedHexagrams(lines: LineValue[]): RelatedHexagrams {
  return {
    nuclear: getNuclearNumber(lines),
    inverse: getInverseNumber(lines),
    complement: getComplementNumber(lines),
  };
}
