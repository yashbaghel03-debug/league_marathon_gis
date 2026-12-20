import { RoastEntry, TeamRecord } from '../types';

export const INITIAL_TEAMS: TeamRecord[] = [
  {
    id: 'team-compound-crew',
    name: 'Compound Crew',
    personaId: 'chai',
    members: 'Aarav, Maya, Rohan',
    netWorth: 1480,
    streak: 9,
    shields: 2,
    bountyWins: 3,
    completedDays: [1, 2, 3, 4, 5],
    bestCatch: 'Caught the hidden ₹499 card fee disguised as a "lifetime free" renewal.',
  },
  {
    id: 'team-ledger-legends',
    name: 'Ledger Legends',
    personaId: 'mess',
    members: 'Diya, Kabir, Sam',
    netWorth: 1390,
    streak: 7,
    shields: 1,
    bountyWins: 2,
    completedDays: [1, 2, 3, 4],
    bestCatch: 'Flagged the collect-request UPI scam before the timer hit 10 seconds.',
  },
  {
    id: 'team-margin-makers',
    name: 'Margin Makers',
    personaId: 'thrift',
    members: 'Nisha, Dev, Tara',
    netWorth: 1320,
    streak: 6,
    shields: 1,
    bountyWins: 1,
    completedDays: [1, 2, 3],
    bestCatch: 'Calculated the exact break-even unit count on the custom hoodie drop.',
  },
  {
    id: 'team-zero-default',
    name: 'Zero Default',
    personaId: 'freelancer',
    members: 'Vikram, Anya, Neil',
    netWorth: 1260,
    streak: 5,
    shields: 2,
    bountyWins: 1,
    completedDays: [1, 2],
    bestCatch: 'Spotted the 10% TDS clause and reminded everyone to file for a refund.',
  },
];

export const INITIAL_ROASTS: RoastEntry[] = [
  {
    id: 'roast-1',
    day: 2,
    teamName: 'Margin Makers',
    kind: 'Roast',
    quote: '"I thought entering my UPI PIN twice doubles the cashback."',
    note: 'Pinned after losing 30 pts on a textbook phishing prompt.',
  },
  {
    id: 'roast-2',
    day: 4,
    teamName: 'Compound Crew',
    kind: 'Hall of Fame',
    quote: 'Wagered the full 30 pts before reading options on the Rule of 72 question and nailed it cold.',
    note: 'Cleanest pre-option confidence wager of Week 1.',
  },
  {
    id: 'roast-3',
    day: 10,
    teamName: 'Zero Default',
    kind: 'Roast',
    quote: '"Minimum amount due means the bank forgives the rest, right?"',
    note: 'Instantly followed by a 40% APR reality check from the host.',
  },
];

export interface SheetColumnSpec {
  col: string;
  header: string;
  description: string;
  example: string;
}

export const SHEET_COLUMNS: SheetColumnSpec[] = [
  { col: 'A', header: 'Team_Name', description: 'Unique squad display name', example: 'Compound Crew' },
  { col: 'B', header: 'Persona', description: 'Starting campus archetype', example: 'Tea-Cart Founder' },
  { col: 'C', header: 'Starting_Capital', description: 'Base Day 0 capital (₹)', example: '1000' },
  { col: 'D', header: 'Daily_Quiz_Pts', description: 'Sum of Q1–Q5 & Q8–Q10 earned points', example: '380' },
  { col: 'E', header: 'Wager_Net', description: 'Won wager pts minus lost wager pts', example: '60' },
  { col: 'F', header: 'Bounty_Bonus', description: 'Rivalry bounty steals & wins', example: '40' },
  { col: 'G', header: 'Shields_Used', description: 'Missed days protected by shields', example: '0' },
  { col: 'H', header: 'Penalty_Pts', description: 'Unshielded missed day penalties (-25 each)', example: '0' },
  { col: 'I', header: 'Net_Worth', description: 'Calculated total score', example: '=C2+D2+E2+F2-H2' },
  { col: 'J', header: 'Current_Streak', description: 'Consecutive days played', example: '9' },
  { col: 'K', header: 'Shield_Balance', description: 'Remaining streak shields', example: '2' },
  { col: 'L', header: 'League_Rank', description: 'Auto-ranked standing', example: '=RANK(I2,$I$2:$I$50,0)' },
];

export const SHEET_FORMULAS = [
  {
    title: 'Net Worth Formula (Column I)',
    formula: '=C2+D2+E2+F2-H2',
    explanation: 'Combines starting capital, quiz earnings, wager net, and bounty bonuses minus unshielded penalties.',
  },
  {
    title: 'Auto Leaderboard Rank (Column L)',
    formula: '=RANK(I2,$I$2:$I$50,0)',
    explanation: 'Ranks every team descending by Net Worth automatically without sorting manually.',
  },
  {
    title: 'Wager Outcome Check (Helper Cell)',
    formula: '=IF(UPPER(B2)=UPPER(C2), D2, -D2)',
    explanation: 'Compares submitted answer (B2) to answer key (C2) and applies positive or negative wager points (D2).',
  },
  {
    title: 'Streak Shield Freeze Logic',
    formula: '=IF(AND(Missed_Day=1, Shield_Balance>0), 0, -25)',
    explanation: 'Consumes one shield instead of applying the -25 point missed-day penalty.',
  },
  {
    title: 'Rivalry Bounty Payout',
    formula: '=IF(Challenger_Score>Defender_Score, 30, 0)',
    explanation: 'Awards +30 bonus points when a squad beats their targeted rival on Bounty Days.',
  },
];

export const PITCH_TEMPLATES = [
  {
    id: 'whatsapp-launch',
    channel: 'WhatsApp Cohort Announcement',
    audience: 'College Juniors',
    body: `FinLeague 30 starts tomorrow.\n\nForget boring finance lectures. For the next 30 days, your squad runs a campus startup starting with ₹1,000 fake Net Worth.\n\nEvery evening: 10 quick questions (~6 minutes).\n- Confidence Wagers: bet 10, 20, or 30 pts before seeing the options\n- Trap Audits: spot the hidden scam, card fee, or shady clause to steal points\n- Boss Cliffhanger: today's risky choice sets up tomorrow's story\n- Streak Shields: protect your rank if exams hit\n\nForm a team of 2–3, pick a persona (Tea-Cart Founder, Dorm Freelancer, Meal-Plan Syndicate, or Campus Thrift Curator), and drop your team name below.`,
  },
  {
    id: 'faculty-pitch',
    channel: 'Faculty / Club Advisor Pitch',
    audience: 'Student Affairs & Finance Club Leads',
    body: `Subject: Proposal for FinLeague 30 — 30-Day Applied Financial Literacy League\n\nHello Professor / Club Lead,\n\nWe are organizing FinLeague 30, a serialized 30-day financial literacy quiz league tailored for undergraduate students. Across 300 scenario-based questions in plain English, students practice compounding, UPI/phishing defense, credit utilization, BNPL math, inflation, insurance fine print, taxes, and side-hustle budgeting.\n\nEach week ends with a 30-minute live finale using free-tier tools (Wayground, Mentimeter, and Kahoot), backed by a transparent Google Sheets ledger. We would love your support to announce registrations across first- and second-year batches.`,
  },
  {
    id: 'discord-reminder',
    channel: 'Daily Discord Ping Template',
    audience: 'Registered Teams',
    body: `Evening check-in! Today's FinLeague 30 pack is live.\n\nFormat: Yesterday's Reveal → Story Hook → 10 Questions → Wagers → Trap Audit → Boss Choice.\nDeadline: Submit answers before 10:30 PM to keep your streak alive (or burn 1 Streak Shield).\nDrop your funniest wrong answer in #roast-wall after results post.`,
  },
  {
    id: 'poster-copy',
    channel: 'Campus Poster Headline & Blurb',
    audience: 'Noticeboards & Instagram Stories',
    body: `FINLEAGUE 30\n30 Days. 300 Scenarios. ₹1,000 Starting Capital.\n\nCan your squad survive hidden card fees, payment scams, inflation shocks, and tax deadlines without going broke?\n\nTeams of 2–3 | 6 Minutes Daily | Weekly Live Finales | Campus Cup Trophy`,
  },
];

export function buildTrackerCsv(teams: TeamRecord[]): string {
  const headers = [
    'Team_Name',
    'Persona',
    'Members',
    'Starting_Capital',
    'Daily_Quiz_Pts',
    'Wager_Net',
    'Bounty_Bonus',
    'Shields_Used',
    'Penalty_Pts',
    'Net_Worth',
    'Current_Streak',
    'Shield_Balance',
    'Best_Catch',
  ];

  const rows = teams.map((team) => {
    const dailyQuizPts = Math.max(0, team.netWorth - 1000 - team.bountyWins * 30);
    const bountyBonus = team.bountyWins * 30;
    const values = [
      team.name,
      team.personaId,
      team.members,
      1000,
      dailyQuizPts,
      0,
      bountyBonus,
      0,
      0,
      team.netWorth,
      team.streak,
      team.shields,
      team.bestCatch,
    ];
    return values.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}
