import { DayPack } from '../types';
import { DAYS_WEEK_1 } from './daysWeek1';
import { DAYS_WEEK_2 } from './daysWeek2';
import { DAYS_WEEK_3 } from './daysWeek3';
import { DAYS_WEEK_4 } from './daysWeek4';

export const ALL_DAYS: DayPack[] = [
  ...DAYS_WEEK_1,
  ...DAYS_WEEK_2,
  ...DAYS_WEEK_3,
  ...DAYS_WEEK_4,
];

export const TOTAL_DAYS = ALL_DAYS.length;
export const TOTAL_QUESTIONS = ALL_DAYS.reduce((sum, day) => sum + day.questions.length, 0);

export function getDayPack(dayNumber: number): DayPack {
  return ALL_DAYS.find((d) => d.day === dayNumber) ?? ALL_DAYS[0];
}
