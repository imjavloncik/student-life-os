export interface Band { min: number; points: number }
/** Default scale is an assumption — every university differs, so it is configurable. */
export const DEFAULT_SCALE: Band[] = [{ min: 90, points: 5 }, { min: 70, points: 4 }, { min: 60, points: 3 }, { min: 0, points: 2 }];

export function pointsFor(grade: number, scale: Band[] = DEFAULT_SCALE): number {
  const sorted = [...scale].sort((a, b) => b.min - a.min);
  return sorted.find((b) => grade >= b.min)?.points ?? 0;
}
export function gpa(items: { credits: number; grade: number }[], scale: Band[] = DEFAULT_SCALE): number {
  const credits = items.reduce((s, i) => s + i.credits, 0);
  if (credits === 0) return 0;
  return items.reduce((s, i) => s + pointsFor(i.grade, scale) * i.credits, 0) / credits;
}
