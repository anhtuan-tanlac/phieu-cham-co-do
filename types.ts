export interface Scores {
  hygiene: string[];
  lessonReview: string[];
  discipline: string[];
}

export type ScoreCategory = keyof Scores;

export interface DailyViolation {
  description: string;
  points: string;
}

export type ViolationsLog = Record<string, DailyViolation>;