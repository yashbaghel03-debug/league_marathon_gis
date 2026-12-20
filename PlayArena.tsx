import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldAlert,
  TrendingUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ALL_DAYS, TOTAL_QUESTIONS, getDayPack } from '../data/days';
import { HERO_IMAGE, PERSONAS, getPersonaById } from '../data/personas';
import {
  CompletedDayResult,
  OptionLetter,
  Persona,
  QuizQuestion,
  TeamRecord,
} from '../types';
import { SafeImage } from './SafeImage';

interface PlayArenaProps {
  selectedPersonaId: Persona['id'];
  onSelectPersona: (id: Persona['id']) => void;
  selectedDayNumber: number;
  onSelectDay: (day: number) => void;
  completedResults: Record<number, CompletedDayResult>;
  onCompleteDay: (result: CompletedDayResult, targetTeamId?: string) => void;
  teams: TeamRecord[];
  onJumpToDayPacks: (day: number) => void;
}

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];
const WAGER_OPTIONS = [10, 20, 30] as const;

type SessionStage = 'intro' | 'playing' | 'summary';

export function PlayArena({
  selectedPersonaId,
  onSelectPersona,
  selectedDayNumber,
  onSelectDay,
  completedResults,
  onCompleteDay,
  teams,
  onJumpToDayPacks,
}: PlayArenaProps) {
  const dayPack = useMemo(() => getDayPack(selectedDayNumber), [selectedDayNumber]);
  const persona = getPersonaById(selectedPersonaId);

  const [stage, setStage] = useState<SessionStage>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [lockedWagers, setLockedWagers] = useState<Record<number, number>>({});
  const [answers, setAnswers] = useState<Record<number, OptionLetter>>({});
  const [saveTeamId, setSaveTeamId] = useState<string>(teams[0]?.id ?? '');
  const [savedNotice, setSavedNotice] = useState(false);

  const currentQuestion: QuizQuestion = dayPack.questions[questionIndex];
  const isWagerQuestion = currentQuestion.tier === 'Confidence Wager';
  const currentWager = lockedWagers[currentQuestion.number];
  const needsWagerLock = isWagerQuestion && currentWager === undefined;
  const selectedAnswer = answers[currentQuestion.number];
  const isAnswered = selectedAnswer !== undefined;

  const totalCompleted = Object.keys(completedResults).length;
  const totalEarnedPts = Object.values(completedResults).reduce(
    (sum, r) => sum + r.pointsEarned,
    0
  );
  const simulatedNetWorth = persona.startingCapital + totalEarnedPts;

  const startSession = (dayToPlay?: number) => {
    if (dayToPlay !== undefined && dayToPlay !== selectedDayNumber) {
      onSelectDay(dayToPlay);
    }
    setStage('playing');
    setQuestionIndex(0);
    setLockedWagers({});
    setAnswers({});
    setSavedNotice(false);
  };

  const resetToIntro = () => {
    setStage('intro');
    setQuestionIndex(0);
    setLockedWagers({});
    setAnswers({});
    setSavedNotice(false);
  };

  const handleSelectDayAndPreview = (day: number) => {
    onSelectDay(day);
    resetToIntro();
  };

  const handleLockWager = (stake: number) => {
    setLockedWagers((prev) => ({
      ...prev,
      [currentQuestion.number]: stake,
    }));
  };

  const handlePickOption = (letter: OptionLetter) => {
    if (isAnswered || needsWagerLock) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.number]: letter,
    }));
  };

  const computeScore = () => {
    let pointsEarned = 0;
    let correctCount = 0;
    let wagerNet = 0;
    let trapCaught = false;
    let bossChoice: OptionLetter = 'A';

    for (const q of dayPack.questions) {
      const picked = answers[q.number];
      if (!picked) continue;
      const correct = picked === q.answer;
      if (correct) correctCount += 1;

      if (q.tier === 'Confidence Wager') {
        const stake = lockedWagers[q.number] ?? 10;
        if (correct) {
          pointsEarned += stake;
          wagerNet += stake;
        } else {
          pointsEarned -= stake;
          wagerNet -= stake;
        }
      } else if (correct) {
        pointsEarned += q.basePoints;
      }

      if (q.tier === 'Trap Audit' && correct) {
        trapCaught = true;
      }

      if (q.tier === 'Boss Cliffhanger') {
        bossChoice = picked;
      }
    }

    return { pointsEarned, correctCount, wagerNet, trapCaught, bossChoice };
  };

  const handleNext = () => {
    if (questionIndex < dayPack.questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      return;
    }

    const stats = computeScore();
    const result: CompletedDayResult = {
      day: dayPack.day,
      personaId: selectedPersonaId,
      pointsEarned: stats.pointsEarned,
      correctCount: stats.correctCount,
      wagerNet: stats.wagerNet,
      trapCaught: stats.trapCaught,
      bossChoice: stats.bossChoice,
      completedAt: new Date().toISOString(),
    };
    onCompleteDay(result);
    setStage('summary');
  };

  const handleSaveToTeam = () => {
    if (!saveTeamId || savedNotice) return;
    const stats = computeScore();
    const result: CompletedDayResult = {
      day: dayPack.day,
      personaId: selectedPersonaId,
      pointsEarned: stats.pointsEarned,
      correctCount: stats.correctCount,
      wagerNet: stats.wagerNet,
      trapCaught: stats.trapCaught,
      bossChoice: stats.bossChoice,
      completedAt: new Date().toISOString(),
    };
    onCompleteDay(result, saveTeamId);
    setSavedNotice(true);
  };

  const summaryStats = computeScore();

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 md:py-12 space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div className="space-y-5">
            <p className="text-xs font-medium text-[var(--color-ink-muted)]">
              30-Day Campus Edition · {TOTAL_QUESTIONS} Scenarios · Pure English
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] text-[var(--color-ink)]">
              Outsmart hidden fees before graduation hits.
            </h1>
            <p className="text-base text-[var(--color-ink-muted)] leading-relaxed max-w-[54ch]">
              Run a fictional campus startup for 30 days. Start with ₹1,000 in virtual capital,
              lock confidence wagers before seeing options, audit shady receipts, and survive
              every weekly finale without going broke.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startSession(selectedDayNumber)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Start Day {selectedDayNumber}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onJumpToDayPacks(selectedDayNumber)}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[var(--color-ink)] bg-[var(--color-surface)] border border-[var(--color-line)] hover:bg-[var(--color-surface-muted)] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Open Host Script
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[var(--color-line)] min-h-[280px] lg:min-h-[360px]">
          <SafeImage
            src={HERO_IMAGE}
            alt="College students reviewing their FinLeague 30 quiz scores around a campus courtyard table"
            fallbackLabel="FinLeague 30 Campus Courtyard"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-6 text-white">
            <p className="text-xs text-white/80">
              Active Persona · {persona.name}
            </p>
            <p className="font-display text-xl font-semibold mt-1">
              Day {dayPack.day}: {dayPack.title}
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Stat Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[var(--color-line)] rounded-xl bg-[var(--color-surface)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--color-line)]">
        <div className="p-5">
          <p className="text-xs text-[var(--color-ink-muted)]">Personal Net Worth</p>
          <p className="font-mono text-2xl font-semibold text-[var(--color-ink)] tabular-nums mt-1">
            ₹{simulatedNetWorth.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="p-5 border-l border-[var(--color-line)] lg:border-l-0">
          <p className="text-xs text-[var(--color-ink-muted)]">Days Completed</p>
          <p className="font-mono text-2xl font-semibold text-[var(--color-ink)] tabular-nums mt-1">
            {totalCompleted} / {ALL_DAYS.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[var(--color-ink-muted)]">Total Questions</p>
          <p className="font-mono text-2xl font-semibold text-[var(--color-ink)] tabular-nums mt-1">
            {TOTAL_QUESTIONS}
          </p>
        </div>
        <div className="p-5 border-l border-[var(--color-line)] lg:border-l-0">
          <p className="text-xs text-[var(--color-ink-muted)]">Selected Day Theme</p>
          <p className="font-display text-base font-semibold text-[var(--color-ink)] mt-1.5 truncate">
            {dayPack.theme}
          </p>
        </div>
      </section>

      {/* Interactive Day Runner */}
      <section
        id="active-arena"
        className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[var(--color-line)] flex flex-wrap items-center justify-between gap-4 bg-[var(--color-surface-muted)]/60">
          <div className="min-w-0">
            <p className="text-xs text-[var(--color-ink-muted)]">
              Week {dayPack.week} · Day {dayPack.day} of 30 · {dayPack.theme}
              {dayPack.tag ? ` · ${dayPack.tag}` : ''}
            </p>
            <h2 className="font-display text-xl font-bold text-[var(--color-ink)] truncate mt-0.5">
              {dayPack.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectDayAndPreview(Math.max(1, selectedDayNumber - 1))}
              disabled={selectedDayNumber === 1}
              aria-label="Previous day"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] disabled:opacity-40 hover:bg-[var(--color-surface-muted)]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <label className="sr-only" htmlFor="day-select">
              Choose day
            </label>
            <select
              id="day-select"
              value={selectedDayNumber}
              onChange={(e) => handleSelectDayAndPreview(Number(e.target.value))}
              className="h-9 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-sm font-medium text-[var(--color-ink)] tabular-nums"
            >
              {ALL_DAYS.map((d) => (
                <option key={d.day} value={d.day}>
                  Day {d.day}{completedResults[d.day] ? ' (Played)' : ''}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => handleSelectDayAndPreview(Math.min(30, selectedDayNumber + 1))}
              disabled={selectedDayNumber === 30}
              aria-label="Next day"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] disabled:opacity-40 hover:bg-[var(--color-surface-muted)]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {stage === 'intro' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="text-xs font-semibold text-[var(--color-ink-muted)] mb-1.5">
                    Yesterday’s Cliffhanger Reveal
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">
                    {dayPack.cliffhangerReveal}
                  </p>
                </div>

                <div className="pt-6 border-t border-[var(--color-line)]">
                  <h3 className="text-xs font-semibold text-[var(--color-ink-muted)] mb-1.5">
                    Today’s Mini-Story Hook
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[var(--color-ink)]">
                    {dayPack.storyHook}
                  </p>
                </div>

                {dayPack.isBountyDay && dayPack.bountyNote && (
                  <div className="p-4 rounded-lg bg-[var(--color-wager-soft)] border border-amber-200/80 text-sm text-amber-950">
                    <span className="font-semibold">Bounty Day Rule: </span>
                    {dayPack.bountyNote}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => startSession()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Play 10 Questions
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToDayPacks(dayPack.day)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] whitespace-nowrap shrink-0"
                  >
                    View Full Printable Pack
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[var(--color-line)] lg:pl-8 space-y-4">
                <h3 className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  Scoring Structure
                </h3>
                <ul className="space-y-3 text-sm text-[var(--color-ink)]">
                  <li className="flex items-center justify-between gap-4 pb-2.5 border-b border-[var(--color-line)]">
                    <span>Q1–Q2 Warm-Up</span>
                    <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">10 pts each</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 pb-2.5 border-b border-[var(--color-line)]">
                    <span>Q3–Q5 Core Scenarios</span>
                    <span className="font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">15 pts each</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 pb-2.5 border-b border-[var(--color-line)]">
                    <span>Q6–Q7 Confidence Wagers</span>
                    <span className="font-mono text-xs text-[var(--color-wager)] tabular-nums">±10 / 20 / 30 pts</span>
                  </li>
                  <li className="flex items-center justify-between gap-4 pb-2.5 border-b border-[var(--color-line)]">
                    <span>Q8–Q9 Trap Audits</span>
                    <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">25 pts each</span>
                  </li>
                  <li className="flex items-center justify-between gap-4">
                    <span>Q10 Boss Cliffhanger</span>
                    <span className="font-mono text-xs text-[var(--color-ink)] font-semibold tabular-nums">30 pts</span>
                  </li>
                </ul>

                {completedResults[dayPack.day] && (
                  <div className="mt-4 p-4 rounded-lg bg-[var(--color-accent-soft)] border border-emerald-200 text-sm text-emerald-950">
                    <p className="font-semibold">Previous Run Recorded</p>
                    <p className="mt-1 tabular-nums text-emerald-900/90">
                      {completedResults[dayPack.day].correctCount}/10 correct ·{' '}
                      {completedResults[dayPack.day].pointsEarned >= 0 ? '+' : ''}
                      {completedResults[dayPack.day].pointsEarned} pts
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {stage === 'playing' && (
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)]">
                  <span>
                    Question <span className="font-mono tabular-nums text-[var(--color-ink)]">{currentQuestion.number}</span> of 10 · {currentQuestion.tier}
                    {currentQuestion.sublabel ? ` · ${currentQuestion.sublabel}` : ''}
                  </span>
                  <span className="font-mono tabular-nums">
                    {isWagerQuestion && currentWager !== undefined
                      ? `Wager Locked: ${currentWager} pts`
                      : `${currentQuestion.basePoints} pts`}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--color-surface-muted)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-accent)] transition-all duration-200"
                    style={{ width: `${(currentQuestion.number / 10) * 100}%` }}
                  />
                </div>
              </div>

              {/* Prompt */}
              <h3 className="font-display text-2xl font-semibold leading-snug text-[var(--color-ink)]">
                {currentQuestion.prompt}
              </h3>

              {/* Artifact snippet for Trap Audits */}
              {currentQuestion.artifact && (
                <pre className="font-mono text-xs md:text-sm leading-relaxed whitespace-pre-wrap p-5 rounded-lg bg-[var(--color-surface-muted)] border border-[var(--color-line)] text-[var(--color-ink)]">
                  {currentQuestion.artifact}
                </pre>
              )}

              {/* Pre-Option Wager Lock */}
              {needsWagerLock ? (
                <div className="p-6 rounded-xl bg-[var(--color-wager-soft)] border border-amber-200 space-y-4">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-[var(--color-wager)] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display text-base font-semibold text-amber-950">
                        Lock your confidence wager before revealing options
                      </p>
                      <p className="text-sm text-amber-900/90 mt-1">
                        Right answer adds your wager to Net Worth. Wrong answer subtracts the exact same stake.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {WAGER_OPTIONS.map((stake) => (
                      <button
                        key={stake}
                        type="button"
                        onClick={() => handleLockWager(stake)}
                        className="px-5 py-2.5 rounded-lg border border-amber-300 bg-white hover:bg-amber-100 text-sm font-semibold text-amber-950 font-mono tabular-nums transition-colors whitespace-nowrap shrink-0"
                      >
                        Wager {stake} pts
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {OPTION_LETTERS.map((letter) => {
                    const isPicked = selectedAnswer === letter;
                    const isRight = letter === currentQuestion.answer;

                    let cardStyle =
                      'border-[var(--color-line)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] text-[var(--color-ink)]';
                    if (isAnswered) {
                      if (isRight) {
                        cardStyle =
                          'border-emerald-600 bg-[var(--color-accent-soft)] text-emerald-950';
                      } else if (isPicked && !isRight) {
                        cardStyle =
                          'border-red-600 bg-[var(--color-loss-soft)] text-red-950';
                      } else {
                        cardStyle =
                          'border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] opacity-75';
                      }
                    }

                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handlePickOption(letter)}
                        className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start justify-between gap-4 ${cardStyle}`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="font-mono text-sm font-semibold w-6 shrink-0 pt-0.5">
                            {letter}.
                          </span>
                          <span className="text-[15px] leading-snug">
                            {currentQuestion.options[letter]}
                          </span>
                        </div>
                        {isAnswered && isRight && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 whitespace-nowrap shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                            Correct
                          </span>
                        )}
                        {isAnswered && isPicked && !isRight && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-800 whitespace-nowrap shrink-0">
                            <XCircle className="w-4 h-4" />
                            Your Pick
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Explanation Feedback */}
              {isAnswered && (
                <div
                  className={`p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    selectedAnswer === currentQuestion.answer
                      ? 'bg-[var(--color-accent-soft)] border-emerald-200 text-emerald-950'
                      : 'bg-[var(--color-loss-soft)] border-red-200 text-red-950'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold">
                      {selectedAnswer === currentQuestion.answer
                        ? currentQuestion.tier === 'Trap Audit'
                          ? 'Trap Caught (+25 pts)'
                          : `Correct Answer (${currentQuestion.answer})`
                        : `Incorrect — Right Answer is ${currentQuestion.answer}`}
                    </p>
                    <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--color-ink)] hover:bg-[var(--color-accent)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {questionIndex < 9 ? 'Next Question' : 'See Results'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={resetToIntro}
                  className="text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                >
                  Exit to Day Overview
                </button>
                <span className="text-xs text-[var(--color-ink-muted)] font-mono tabular-nums">
                  Playing as {persona.name}
                </span>
              </div>
            </div>
          )}

          {stage === 'summary' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center space-y-2 pb-6 border-b border-[var(--color-line)]">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)] mb-2">
                  <Trophy className="w-6 h-6" />
                </div>
                <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                  Day {dayPack.day} Complete · {persona.name}
                </p>
                <h3 className="font-display text-3xl font-bold text-[var(--color-ink)]">
                  {summaryStats.pointsEarned >= 0 ? '+' : ''}
                  {summaryStats.pointsEarned} pts Net Worth Shift
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-xl bg-[var(--color-surface-muted)]">
                  <p className="text-xs text-[var(--color-ink-muted)]">Accuracy</p>
                  <p className="font-mono text-xl font-semibold text-[var(--color-ink)] tabular-nums mt-1">
                    {summaryStats.correctCount}/10
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--color-surface-muted)]">
                  <p className="text-xs text-[var(--color-ink-muted)]">Wager Net</p>
                  <p className="font-mono text-xl font-semibold text-[var(--color-ink)] tabular-nums mt-1">
                    {summaryStats.wagerNet >= 0 ? '+' : ''}
                    {summaryStats.wagerNet}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[var(--color-surface-muted)]">
                  <p className="text-xs text-[var(--color-ink-muted)]">Trap Audit</p>
                  <p className="font-display text-base font-semibold text-[var(--color-ink)] mt-1.5">
                    {summaryStats.trapCaught ? 'Caught' : 'Missed'}
                  </p>
                </div>
              </div>

              {/* Save to Team Ledger */}
              {teams.length > 0 && (
                <div className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[var(--color-ink)] flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[var(--color-accent)]" />
                      Post Score to Team Leaderboard
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                      Adds today’s earned points and increments that squad’s streak.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label="Choose team"
                      value={saveTeamId}
                      onChange={(e) => setSaveTeamId(e.target.value)}
                      className="h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)]"
                    >
                      {teams.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleSaveToTeam}
                      disabled={savedNotice}
                      className="h-10 px-4 rounded-lg text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                    >
                      {savedNotice ? 'Saved' : 'Add Score'}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startSession(dayPack.day)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] border border-[var(--color-line)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] rounded-lg whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  Replay Day {dayPack.day}
                </button>
                {dayPack.day < 30 && (
                  <button
                    type="button"
                    onClick={() => startSession(dayPack.day + 1)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg whitespace-nowrap shrink-0"
                  >
                    Play Day {dayPack.day + 1}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Startup Personas Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--color-ink)]">
              Choose Your Startup Persona
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1">
              Every persona starts with ₹1,000 capital and represents a distinct campus cash-flow story.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PERSONAS.map((item) => {
            const active = item.id === selectedPersonaId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPersona(item.id)}
                className={`text-left rounded-xl overflow-hidden border transition-colors bg-[var(--color-surface)] flex flex-col ${
                  active
                    ? 'border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]'
                    : 'border-[var(--color-line)] hover:border-[var(--color-ink-muted)]'
                }`}
              >
                <div className="aspect-square w-full overflow-hidden bg-[var(--color-surface-muted)]">
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      {active ? 'Selected · ' : ''}₹{item.startingCapital.toLocaleString('en-IN')} Capital
                    </p>
                    <h3 className="font-display text-base font-semibold text-[var(--color-ink)] mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed mt-1.5">
                      {item.tagline}
                    </p>
                  </div>
                  <p className="text-xs text-[var(--color-ink)] pt-2 border-t border-[var(--color-line)]">
                    {item.strength}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
