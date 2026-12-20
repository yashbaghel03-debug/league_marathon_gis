import { DayPack, OptionLetter, QuestionTier, QuizQuestion } from '../types';

export interface CompactQuestionInput {
  tier: QuestionTier;
  sublabel?: string;
  artifact?: string;
  prompt: string;
  options: [string, string, string, string];
  answer: OptionLetter;
  explanation: string;
  basePoints?: number;
}

const DEFAULT_TIER_POINTS: Record<QuestionTier, number> = {
  'Warm-Up': 10,
  'Core Scenario': 15,
  'Confidence Wager': 20,
  'Trap Audit': 25,
  'Boss Cliffhanger': 30,
};

export function makeQuestions(items: CompactQuestionInput[]): QuizQuestion[] {
  return items.map((item, idx) => ({
    number: idx + 1,
    tier: item.tier,
    sublabel: item.sublabel,
    artifact: item.artifact,
    prompt: item.prompt,
    options: {
      A: item.options[0],
      B: item.options[1],
      C: item.options[2],
      D: item.options[3],
    },
    answer: item.answer,
    explanation: item.explanation,
    basePoints: item.basePoints ?? DEFAULT_TIER_POINTS[item.tier],
  }));
}

export function buildHostScript(pack: {
  day: number;
  week: number;
  theme: string;
  title: string;
  tag?: string;
  isBountyDay?: boolean;
  bountyNote?: string;
  cliffhangerReveal: string;
  storyHook: string;
}): string {
  const header = `FINLEAGUE 30 — Day ${pack.day} (Week ${pack.week})${pack.tag ? ` | ${pack.tag}` : ''}`;
  const bountyLine = pack.isBountyDay && pack.bountyNote ? `\nBOUNTY RULE: ${pack.bountyNote}\n` : '';
  return `${header}
${pack.title} · Theme: ${pack.theme}

YESTERDAY'S REVEAL
${pack.cliffhangerReveal}

TODAY'S STORY HOOK
${pack.storyHook}
${bountyLine}
HOW TO PLAY (6 min)
• Q1–Q2 Warm-Up: 10 pts each
• Q3–Q5 Core Scenarios: 15 pts each
• Q6–Q7 Confidence Wagers: lock 10 / 20 / 30 pts BEFORE seeing options
• Q8–Q9 Trap Audits: spot the hidden fee or scam (+25 pts)
• Q10 Boss Cliffhanger: risky choice sets up tomorrow's opening (+30 pts)

Reply with your team name, locked wagers, and answers (A/B/C/D) before 10:30 PM. Funniest miss goes straight to the Roast Wall.`;
}

export function createDayPack(
  input: Omit<DayPack, 'questions' | 'hostScript'> & { questions: CompactQuestionInput[] }
): DayPack {
  const questions = makeQuestions(input.questions);
  return {
    day: input.day,
    week: input.week,
    theme: input.theme,
    title: input.title,
    tag: input.tag,
    isBountyDay: input.isBountyDay,
    bountyNote: input.bountyNote,
    cliffhangerReveal: input.cliffhangerReveal,
    storyHook: input.storyHook,
    questions,
    hostScript: buildHostScript(input),
  };
}
