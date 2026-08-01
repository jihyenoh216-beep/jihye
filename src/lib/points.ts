// Points economy rules.

export const POINTS_PER_LOG = 10;

/** Bonus points awarded on the first log of a new day, scaling with streak. */
export function streakBonus(streak: number): number {
  return Math.min(streak, 7) * 2;
}

export interface LogReward {
  base: number;
  bonus: number;
  gained: number;
  streak: number;
  isNewDay: boolean;
}
