import { useState } from 'react';
import { CheckSquare, ChevronDown, ChevronUp, Square } from 'lucide-react';
import { FINALE_PACKS } from '../data/finales';

export function WeeklyFinales() {
  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4>(1);
  const [openTieBreakers, setOpenTieBreakers] = useState<Record<string, boolean>>({});
  const [checkedCues, setCheckedCues] = useState<Record<string, boolean>>({});

  const pack = FINALE_PACKS.find((p) => p.week === selectedWeek) ?? FINALE_PACKS[0];

  const toggleTie = (key: string) => {
    setOpenTieBreakers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCue = (key: string) => {
    setCheckedCues((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 md:py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--color-line)] pb-6">
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Live Show Run-of-Show · Free-Tier Platforms
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-ink)] mt-1">
            Weekly Live Finales
          </h1>
          <p className="text-sm text-[var(--color-ink-muted)] mt-2 max-w-[60ch]">
            Run 30-minute weekly showdowns with zero paid licenses using Wayground (Quizizz),
            Mentimeter, and Kahoot! one-device-per-captain rooms.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--color-surface-muted)] rounded-lg self-start sm:self-auto">
          {([1, 2, 3, 4] as const).map((week) => (
            <button
              key={week}
              type="button"
              onClick={() => setSelectedWeek(week)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                selectedWeek === week
                  ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              Week {week}
            </button>
          ))}
        </div>
      </div>

      {/* Finale Overview Header */}
      <section className="space-y-2">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-[var(--color-ink)]">
          {pack.title}
        </h2>
        <p className="text-sm text-[var(--color-ink-muted)]">{pack.subtitle}</p>
      </section>

      {/* Free-Tier Platform Strategy */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pack.platformPlan.map((item) => (
          <div
            key={item.platform}
            className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] space-y-2.5"
          >
            <p className="font-display text-base font-bold text-[var(--color-ink)]">
              {item.platform}
            </p>
            <p className="text-sm text-[var(--color-ink)] leading-relaxed">{item.bestFor}</p>
            <p className="text-xs text-[var(--color-ink-muted)] pt-2 border-t border-[var(--color-line)] leading-relaxed">
              {item.freeLimitNote}
            </p>
          </div>
        ))}
      </section>

      {/* Run-of-Show Timeline */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-bold text-[var(--color-ink)]">
          Live Timeline
        </h3>
        <div className="border border-[var(--color-line)] rounded-xl bg-[var(--color-surface)] divide-y divide-[var(--color-line)]">
          {pack.timeline.map((row) => (
            <div
              key={row.slot}
              className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs text-[var(--color-ink-muted)] tabular-nums">
                {row.slot} · {row.duration}
              </div>
              <div className="md:col-span-4 font-display text-base font-semibold text-[var(--color-ink)]">
                {row.segment}
              </div>
              <div className="md:col-span-5 text-sm text-[var(--color-ink-muted)] leading-relaxed">
                {row.cue}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tie-Breakers & Host Cue Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 space-y-4">
          <h3 className="font-display text-xl font-bold text-[var(--color-ink)]">
            Tie-Breaker Questions
          </h3>
          <div className="space-y-4">
            {pack.tieBreakers.map((tb, idx) => {
              const key = `${pack.week}-${idx}`;
              const revealed = !!openTieBreakers[key];
              return (
                <div
                  key={key}
                  className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] space-y-3"
                >
                  <p className="text-xs font-semibold text-[var(--color-ink-muted)]">
                    {tb.title}
                  </p>
                  <p className="text-[15px] font-medium text-[var(--color-ink)] leading-snug">
                    {tb.question}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleTie(key)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]"
                  >
                    {revealed ? (
                      <>
                        Hide Answer <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Reveal Answer <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  {revealed && (
                    <div className="pt-3 border-t border-[var(--color-line)] space-y-1">
                      <p className="text-sm font-semibold text-[var(--color-ink)]">
                        {tb.answer}
                      </p>
                      <p className="text-xs text-[var(--color-ink-muted)]">{tb.hostLine}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-5 space-y-4">
          <h3 className="font-display text-xl font-bold text-[var(--color-ink)]">
            Host Cue Checklist
          </h3>
          <div className="border border-[var(--color-line)] rounded-xl bg-[var(--color-surface)] divide-y divide-[var(--color-line)]">
            {pack.hostCues.map((cue, idx) => {
              const key = `${pack.week}-cue-${idx}`;
              const done = !!checkedCues[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleCue(key)}
                  className="w-full text-left p-4 flex items-start gap-3 hover:bg-[var(--color-canvas)] transition-colors"
                >
                  {done ? (
                    <CheckSquare className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-[var(--color-ink-muted)] shrink-0 mt-0.5" />
                  )}
                  <span
                    className={`text-sm leading-relaxed ${
                      done
                        ? 'text-[var(--color-ink-muted)] line-through'
                        : 'text-[var(--color-ink)]'
                    }`}
                  >
                    {cue}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
