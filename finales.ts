import { FinaleWeekPack } from '../types';

export const FINALE_PACKS: FinaleWeekPack[] = [
  {
    week: 1,
    title: 'Week 1 Finale: The Liquidity Showdown',
    subtitle: 'Covers Days 1–7: money fundamentals, needs vs. wants, compounding, banking, and KYC hygiene.',
    platformPlan: [
      {
        platform: 'Wayground (Quizizz)',
        freeLimitNote: 'Supports live async and classroom modes cleanly; group students into 2–4 member squads to stay well inside free session limits.',
        bestFor: 'Main 12-question speed-and-accuracy circuit with streak multipliers.',
      },
      {
        platform: 'Mentimeter',
        freeLimitNote: 'Keep live slide decks focused on 2 question slides per free link, or rotate links for the final vote round.',
        bestFor: 'Audience polls for the Boss Dilemma and live tie-breaker confidence checks.',
      },
      {
        platform: 'Kahoot!',
        freeLimitNote: 'Free host tier caps live player count in basic rooms; have one captain device submit per team.',
        bestFor: 'Final 5-question sudden-death buzzer burst on stage or Discord voice.',
      },
    ],
    timeline: [
      {
        slot: '00:00 – 04:00',
        duration: '4 min',
        segment: 'Season Recap & Week 1 Audit',
        cue: 'Show top 3 teams on the Leaderboard and announce which squad earned the highest Streak Shield count.',
      },
      {
        slot: '04:00 – 14:00',
        duration: '10 min',
        segment: 'Round 1: Compounding & Cash Flow Sprint',
        cue: '8 fast multiple-choice prompts drawn from Days 1–7. No wagers yet—clean points to warm up the room.',
      },
      {
        slot: '14:00 – 22:00',
        duration: '8 min',
        segment: 'Round 2: Live Trap Audit',
        cue: 'Read two suspicious bank SMS or student account fee clauses aloud. First team to spot the exact hidden cost steals 40 pts.',
      },
      {
        slot: '22:00 – 28:00',
        duration: '6 min',
        segment: 'Round 3: Captain Confidence Wager',
        cue: 'Teams lock in 10, 20, or 30 pts in chat before seeing the Rule of 72 question.',
      },
      {
        slot: '28:00 – 30:00',
        duration: '2 min',
        segment: 'Awards & Week 2 Teaser',
        cue: 'Drop the Week 2 trailer: scams, UPI reversals, BNPL late fees, and credit score sabotage.',
      },
    ],
    tieBreakers: [
      {
        title: 'Tie-Breaker 1: Rule of 72 Precision',
        question: 'If your campus fund grows at 9% per year, roughly how many years does it take to double without adding another rupee?',
        answer: '8 years (72 ÷ 9 = 8).',
        hostLine: 'Nearest exact estimate wins; ties break on who submits fastest in chat.',
      },
      {
        title: 'Tie-Breaker 2: Emergency Buffer Math',
        question: 'Your bare-minimum monthly expenses are ₹6,000. What is a solid 4-month emergency buffer stored in a liquid savings account?',
        answer: '₹24,000 (₹6,000 × 4 months).',
        hostLine: 'Reminder: concert tickets and weekend upgrades do not belong in the emergency buffer calculation.',
      },
    ],
    hostCues: [
      'Appoint one device per team captain before opening the game code.',
      'Lock team wagers in the Discord or WhatsApp thread BEFORE sharing the question slide.',
      'Read every 1-line explanation out loud so defeated teams still learn the lesson.',
      'Award 1 Bonus Streak Shield to the highest-scoring Week 1 squad without a missed day.',
    ],
  },
  {
    week: 2,
    title: 'Week 2 Finale: The Fraud & Credit Courtroom',
    subtitle: 'Covers Days 8–14: UPI safety, phishing scams, credit scores, BNPL traps, and true interest math.',
    platformPlan: [
      {
        platform: 'Wayground (Quizizz)',
        freeLimitNote: 'Team captain mode keeps player slots lean while preserving leaderboards and power-ups off for fair scoring.',
        bestFor: 'Rapid-fire scam spotting (Real Alert vs. Fraud Link).',
      },
      {
        platform: 'Mentimeter',
        freeLimitNote: 'Use a free 2-slide poll link for live courtroom jury verdicts on the BNPL contract case.',
        bestFor: 'Live jury voting before revealing the hidden APR.',
      },
      {
        platform: 'Kahoot!',
        freeLimitNote: 'One device per squad keeps rooms well under free host limits.',
        bestFor: 'True-interest showdown round under a 20-second clock.',
      },
    ],
    timeline: [
      {
        slot: '00:00 – 03:00',
        duration: '3 min',
        segment: 'Opening & Roast Wall Spotlight',
        cue: 'Read the funniest Week 2 Roast entry aloud and hand out the Golden Skeptic badge mentally before round one.',
      },
      {
        slot: '03:00 – 13:00',
        duration: '10 min',
        segment: 'Round 1: Red-Flag Radar',
        cue: 'Show 6 payment requests, QR screenshots, and OTP texts. Teams mark Safe or Scam.',
      },
      {
        slot: '13:00 – 21:00',
        duration: '8 min',
        segment: 'Round 2: BNPL & Minimum-Due Trial',
        cue: 'Walk through a classic "Zero Cost EMI" phone purchase with processing fee and GST on interest.',
      },
      {
        slot: '21:00 – 27:00',
        duration: '6 min',
        segment: 'Round 3: Credit Score Rescue',
        cue: 'Two multi-choice scenarios on utilization ratios and hard inquiries with live confidence wagers.',
      },
      {
        slot: '27:00 – 30:00',
        duration: '3 min',
        segment: 'Scores & Week 3 Teaser',
        cue: 'Tease Week 3: inflation erosion, diversification, insurance deductibles, and the Portfolio Shock.',
      },
    ],
    tieBreakers: [
      {
        title: 'Tie-Breaker 1: Credit Utilization Cap',
        question: 'Your student credit card limit is ₹20,000. What is the maximum monthly balance you should keep to protect your credit score?',
        answer: '₹6,000 (30% of ₹20,000; staying under 10% is even better).',
        hostLine: 'High utilization signals cash stress even when you pay on time.',
      },
      {
        title: 'Tie-Breaker 2: The Collect-Request Rule',
        question: 'A buyer claims they are sending you ₹3,500 for your used bike and asks you to enter your UPI PIN to receive it. What happens if you enter the PIN?',
        answer: '₹3,500 is deducted from your account—you NEVER need a PIN to receive money.',
        hostLine: 'Repeat this rule twice so nobody in the room ever forgets it.',
      },
    ],
    hostCues: [
      'Mute spectators during the 10-second scam inspection window so clues are not leaked.',
      'Explain why "no-cost EMI" often hides a processing fee and lost upfront cash discount.',
      'Log any team that misses a scam question on the Roast Wall for good-natured banter.',
    ],
  },
  {
    week: 3,
    title: 'Week 3 Finale: Portfolio Shock Arena',
    subtitle: 'Covers Days 15–21: inflation, risk vs. return, diversification, insurance, and market drawdowns.',
    platformPlan: [
      {
        platform: 'Wayground (Quizizz)',
        freeLimitNote: 'Great for paced scenario cards where everyone reads the shock headline before answering.',
        bestFor: 'Main 10-prompt market volatility simulation.',
      },
      {
        platform: 'Mentimeter',
        freeLimitNote: 'Use a free ranking slide to let squads vote on asset allocation during a sudden campus inflation spike.',
        bestFor: 'Live portfolio allocation debate.',
      },
      {
        platform: 'Kahoot!',
        freeLimitNote: 'Best run with 1 device per team captain for the fast insurance-clause finale.',
        bestFor: 'Speed round on waiting periods, co-pays, and real returns.',
      },
    ],
    timeline: [
      {
        slot: '00:00 – 04:00',
        duration: '4 min',
        segment: 'Market Headline Drop',
        cue: 'Announce the mock headline: "Rent jumps 12%, broad index falls 14%, savings account still pays 3%."',
      },
      {
        slot: '04:00 – 14:00',
        duration: '10 min',
        segment: 'Round 1: Real Return Calculator',
        cue: 'Compute inflation-adjusted returns across cash, FD, debt fund, and equity index examples.',
      },
      {
        slot: '14:00 – 22:00',
        duration: '8 min',
        segment: 'Round 2: Diversification Stress Test',
        cue: 'Compare concentrated hype portfolios against diversified index-plus-cash baskets.',
      },
      {
        slot: '22:00 – 28:00',
        duration: '6 min',
        segment: 'Round 3: Insurance Fine-Print Trap',
        cue: 'Audit a health policy snippet with room-rent caps and 20% co-payment clauses.',
      },
      {
        slot: '28:00 – 30:00',
        duration: '2 min',
        segment: 'Week 4 Grand Finale Briefing',
        cue: 'Preview the final stretch: taxes, goal planning, side-hustle unit economics, and Day 30 Championship.',
      },
    ],
    tieBreakers: [
      {
        title: 'Tie-Breaker 1: Real Return Math',
        question: 'Your deposit earns 6.5% nominal interest while campus inflation runs at 5.5%. What is your approximate real return?',
        answer: '1% per year (6.5% − 5.5%).',
        hostLine: 'Big nominal numbers shrink fast once prices climb.',
      },
      {
        title: 'Tie-Breaker 2: The Recovery Paradox',
        question: 'If an investment drops 50% in value, what percentage gain does it need just to break even?',
        answer: '100% gain (from ₹50 back up to ₹100).',
        hostLine: 'Losses hurt mathematically more than equal-percentage gains help.',
      },
    ],
    hostCues: [
      'Remind teams that insurance protects against ruin while investments build wealth—never mix the two.',
      'Highlight patience over panic selling when revealing the Portfolio Shock curve.',
      'Record final Week 3 rankings before doubling Day 30 bounty stakes.',
    ],
  },
  {
    week: 4,
    title: 'Day 30 Grand Finale: The Campus Cup',
    subtitle: 'Covers Days 22–30 plus full-season callbacks: tax basics, goal math, side-hustle margins, and final showdown.',
    platformPlan: [
      {
        platform: 'Wayground (Quizizz)',
        freeLimitNote: 'Run the full-season mastery round with team captains logged in cleanly.',
        bestFor: '15-question comprehensive qualifying round.',
      },
      {
        platform: 'Mentimeter',
        freeLimitNote: 'Use a free poll link for the audience favorite award and Roast of the Season vote.',
        bestFor: 'Live crowd awards and final champion prediction.',
      },
      {
        platform: 'Kahoot!',
        freeLimitNote: 'Reserve the fastest 5 buzzer questions exclusively for the top finalist teams.',
        bestFor: 'High-drama championship final on stage.',
      },
    ],
    timeline: [
      {
        slot: '00:00 – 05:00',
        duration: '5 min',
        segment: 'Season Highlights & Finalist Walkout',
        cue: 'Recap Net Worth totals, top Trap Catcher, and Streak Shield survivors across all 30 days.',
      },
      {
        slot: '05:00 – 17:00',
        duration: '12 min',
        segment: 'Round 1: Full-Season Gauntlet',
        cue: '10 mixed questions covering compounding, UPI safety, credit scores, real returns, taxes, and margins.',
      },
      {
        slot: '17:00 – 26:00',
        duration: '9 min',
        segment: 'Round 2: Side-Hustle Term Sheet Audit',
        cue: 'Finalists dissect a fake influencer sponsorship + tax TDS + refund clause to find the real net profit.',
      },
      {
        slot: '26:00 – 33:00',
        duration: '7 min',
        segment: 'Round 3: Double-or-Nothing Boss Wager',
        cue: 'Teams wager up to 60 pts on the final capital-allocation dilemma.',
      },
      {
        slot: '33:00 – 35:00',
        duration: '2 min',
        segment: 'Trophy Presentation & Sheet Archive',
        cue: 'Export the final CSV ledger, crown the Campus Cup winner, and thank every cohort.',
      },
    ],
    tieBreakers: [
      {
        title: 'Tie-Breaker 1: Break-Even Hustle Units',
        question: 'Your club spends ₹4,000 printing custom tote bags. Each bag costs ₹120 to make and sells for ₹220. How many bags must you sell to break even?',
        answer: '40 bags (₹4,000 ÷ [₹220 − ₹120] = 40).',
        hostLine: 'Contribution margin per unit decides whether a hustle survives.',
      },
      {
        title: 'Tie-Breaker 2: Tax-Free vs. Pre-Tax Profit',
        question: 'A freelance client quotes ₹10,000 and deducts 10% TDS at source. How much lands in your bank account today, and is TDS always a lost fee?',
        answer: '₹9,000 today; TDS is a tax credit you can reclaim by filing your return if your income is below the taxable limit.',
        hostLine: 'Filing returns lets students claim refunds on over-deducted TDS.',
      },
    ],
    hostCues: [
      'Export the final Google Sheet CSV backup before revealing the Double-or-Nothing winner.',
      'Give separate shoutouts for Highest Net Worth, Best Trap Catcher, and Most Honest Roast Entry.',
      'Share the finished Day 30 Host Script in the campus group chat immediately after closing.',
    ],
  },
];
