export type QuestionTier =
  | 'Warm-Up'
  | 'Core Scenario'
  | 'Confidence Wager'
  | 'Trap Audit'
  | 'Boss Cliffhanger';

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface QuizQuestion {
  number: number; // 1 to 10
  tier: QuestionTier;
  prompt: string;
  sublabel?: string; // e.g., "Needs vs. Traps" or "Myth or Math" or receipt snippet
  artifact?: string; // receipt/UPI/term sheet text for Q9 Trap Audit or dilemma card
  options: Record<OptionLetter, string>;
  answer: OptionLetter;
  explanation: string; // crisp 1-line English explanation
  basePoints: number;
}

export interface DayPack {
  day: number; // 1 to 30
  week: 1 | 2 | 3 | 4;
  theme: string;
  title: string;
  tag?: string; // e.g., "Season Kickoff", "Bounty Day", "Audit Day", "Portfolio Shock", "Finale Day"
  isBountyDay?: boolean;
  bountyNote?: string;
  cliffhangerReveal: string; // 2 lines (or Season Kickoff for Day 1)
  storyHook: string; // 3-4 lines
  questions: QuizQuestion[]; // exactly 10
  hostScript: string; // ready-to-post WhatsApp/Discord template
}

export interface Persona {
  id: 'chai' | 'freelancer' | 'mess' | 'thrift';
  name: string;
  tagline: string;
  startingCapital: number;
  strength: string;
  image: string;
}

export interface TeamRecord {
  id: string;
  name: string;
  personaId: Persona['id'];
  members: string;
  netWorth: number;
  streak: number;
  shields: number;
  bountyWins: number;
  completedDays: number[];
  bestCatch: string;
}

export interface RoastEntry {
  id: string;
  day: number;
  teamName: string;
  kind: 'Roast' | 'Hall of Fame';
  quote: string;
  note: string;
}

export interface CompletedDayResult {
  day: number;
  personaId: Persona['id'];
  pointsEarned: number;
  correctCount: number;
  wagerNet: number;
  trapCaught: boolean;
  bossChoice: OptionLetter;
  completedAt: string;
}

export interface FinaleWeekPack {
  week: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  platformPlan: {
    platform: 'Wayground (Quizizz)' | 'Mentimeter' | 'Kahoot!';
    freeLimitNote: string;
    bestFor: string;
  }[];
  timeline: {
    slot: string;
    duration: string;
    segment: string;
    cue: string;
  }[];
  tieBreakers: {
    title: string;
    question: string;
    answer: string;
    hostLine: string;
  }[];
  hostCues: string[];
}

export type ActiveTab = 'arena' | 'days' | 'leaderboard' | 'studio' | 'finales';
