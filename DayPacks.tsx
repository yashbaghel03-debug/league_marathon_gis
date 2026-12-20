import { useMemo, useState } from 'react';
import { Check, Copy, Eye, EyeOff, Play, Search } from 'lucide-react';
import { ALL_DAYS, getDayPack } from '../data/days';
import { OptionLetter } from '../types';

interface DayPacksProps {
  selectedDayNumber: number;
  onSelectDay: (day: number) => void;
  onPlayDay: (day: number) => void;
}

const WEEK_FILTERS = [
  { id: 'all', label: 'All 30' },
  { id: '1', label: 'Week 1' },
  { id: '2', label: 'Week 2' },
  { id: '3', label: 'Week 3' },
  { id: '4', label: 'Week 4' },
] as const;

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

export function DayPacks({
  selectedDayNumber,
  onSelectDay,
  onPlayDay,
}: DayPacksProps) {
  const [weekFilter, setWeekFilter] = useState<'all' | '1' | '2' | '3' | '4'>('all');
  const [search, setSearch] = useState('');
  const [showAnswers, setShowAnswers] = useState(true);
  const [copiedScript, setCopiedScript] = useState(false);

  const filteredDays = useMemo(() => {
    const query = search.trim().toLowerCase();
    return ALL_DAYS.filter((day) => {
      if (weekFilter !== 'all' && String(day.week) !== weekFilter) return false;
      if (!query) return true;
      return (
        day.title.toLowerCase().includes(query) ||
        day.theme.toLowerCase().includes(query) ||
        String(day.day).includes(query) ||
        (day.tag?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [weekFilter, search]);

  const activePack = useMemo(() => getDayPack(selectedDayNumber), [selectedDayNumber]);

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(activePack.hostScript);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      setCopiedScript(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 md:py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--color-line)] pb-6">
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Complete Host Archive · 30 Days · 300 Questions
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-ink)] mt-1">
            Day Pack Studio
          </h1>
          <p className="text-sm text-[var(--color-ink-muted)] mt-2 max-w-[60ch]">
            Every day follows strict host order: Yesterday’s Reveal, Today’s Story Hook,
            all 10 tagged questions, Answer Key with 1-line English explanations, and a
            ready-to-post WhatsApp or Discord script.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onPlayDay(activePack.day)}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Play className="w-4 h-4" />
          Play Day {activePack.day}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Directory */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
          <div className="relative">
            <Search className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search theme, day, or title..."
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-[var(--color-surface-muted)] rounded-lg overflow-x-auto">
            {WEEK_FILTERS.map((wf) => {
              const active = weekFilter === wf.id;
              return (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => setWeekFilter(wf.id)}
                  className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                      : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {wf.label}
                </button>
              );
            })}
          </div>

          <div className="border border-[var(--color-line)] rounded-xl bg-[var(--color-surface)] divide-y divide-[var(--color-line)] max-h-[560px] overflow-y-auto">
            {filteredDays.length === 0 ? (
              <div className="p-6 text-center text-sm text-[var(--color-ink-muted)]">
                No matching day packs found.
              </div>
            ) : (
              filteredDays.map((day) => {
                const active = day.day === activePack.day;
                return (
                  <button
                    key={day.day}
                    type="button"
                    onClick={() => {
                      onSelectDay(day.day);
                      setCopiedScript(false);
                    }}
                    className={`w-full text-left px-4 py-3.5 transition-colors ${
                      active
                        ? 'bg-[var(--color-accent-soft)]'
                        : 'hover:bg-[var(--color-surface-muted)]/60'
                    }`}
                  >
                    <p className="text-xs text-[var(--color-ink-muted)] tabular-nums">
                      Day {day.day} · Week {day.week}
                      {day.tag ? ` · ${day.tag}` : ''}
                    </p>
                    <p
                      className={`text-sm font-semibold mt-0.5 truncate ${
                        active ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                      }`}
                    >
                      {day.title}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)] truncate mt-0.5">
                      {day.theme}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Active Day Strict-Format Reader */}
        <article className="lg:col-span-8 space-y-8">
          <div className="p-6 md:p-8 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-line)] pb-5">
              <div>
                <p className="text-xs text-[var(--color-ink-muted)]">
                  Day {activePack.day} · Week {activePack.week} · {activePack.theme}
                  {activePack.tag ? ` · ${activePack.tag}` : ''}
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--color-ink)] mt-1">
                  {activePack.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAnswers((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[var(--color-ink)] border border-[var(--color-line)] bg-[var(--color-canvas)] hover:bg-[var(--color-surface-muted)] rounded-lg whitespace-nowrap shrink-0"
              >
                {showAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showAnswers ? 'Hide Answer Key' : 'Show Answer Key'}
              </button>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[var(--color-ink-muted)]">
                01. Yesterday’s Cliffhanger Reveal
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--color-ink)] mt-1.5">
                {activePack.cliffhangerReveal}
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--color-line)]">
              <h3 className="text-xs font-semibold text-[var(--color-ink-muted)]">
                02. Today’s Mini-Story Hook
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--color-ink)] mt-1.5">
                {activePack.storyHook}
              </p>
            </div>

            {activePack.isBountyDay && activePack.bountyNote && (
              <div className="p-4 rounded-lg bg-[var(--color-wager-soft)] border border-amber-200 text-sm text-amber-950">
                <span className="font-semibold">Bounty Rule: </span>
                {activePack.bountyNote}
              </div>
            )}

            {/* 10 Questions List */}
            <div className="pt-5 border-t border-[var(--color-line)] space-y-6">
              <h3 className="text-xs font-semibold text-[var(--color-ink-muted)]">
                03. Ten Tagged Questions
              </h3>

              <div className="divide-y divide-[var(--color-line)]">
                {activePack.questions.map((q) => (
                  <div key={q.number} className="py-5 first:pt-0 last:pb-0 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
                      <span>
                        Q{q.number} · {q.tier}
                        {q.sublabel ? ` · ${q.sublabel}` : ''}
                      </span>
                      <span className="font-mono tabular-nums">{q.basePoints} pts</span>
                    </div>

                    <p className="text-[15px] font-semibold text-[var(--color-ink)] leading-snug">
                      {q.prompt}
                    </p>

                    {q.artifact && (
                      <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap p-4 rounded-lg bg-[var(--color-surface-muted)] border border-[var(--color-line)] text-[var(--color-ink)]">
                        {q.artifact}
                      </pre>
                    )}

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                      {OPTION_LETTERS.map((letter) => {
                        const isCorrect = showAnswers && q.answer === letter;
                        return (
                          <li
                            key={letter}
                            className={`px-3 py-2 rounded-lg border ${
                              isCorrect
                                ? 'border-emerald-500 bg-[var(--color-accent-soft)] text-emerald-950 font-medium'
                                : 'border-[var(--color-line)] bg-[var(--color-canvas)] text-[var(--color-ink-muted)]'
                            }`}
                          >
                            <span className="font-mono font-semibold mr-2">{letter}.</span>
                            {q.options[letter]}
                          </li>
                        );
                      })}
                    </ul>

                    {showAnswers && (
                      <p className="text-xs leading-relaxed text-[var(--color-ink-muted)] pt-1">
                        <span className="font-semibold text-[var(--color-accent)]">
                          Answer {q.answer}:
                        </span>{' '}
                        {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Host Script Copy Box */}
            <div className="pt-6 border-t border-[var(--color-line)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-semibold text-[var(--color-ink-muted)]">
                    04. Ready-to-Post WhatsApp / Discord Host Script
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopyScript}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-[var(--color-ink)] hover:bg-[var(--color-accent)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedScript ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedScript ? 'Copied' : 'Copy Script'}
                </button>
              </div>
              <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap p-5 rounded-lg bg-[var(--color-surface-muted)] border border-[var(--color-line)] text-[var(--color-ink)]">
                {activePack.hostScript}
              </pre>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
