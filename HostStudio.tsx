import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  PITCH_TEMPLATES,
  SHEET_COLUMNS,
  SHEET_FORMULAS,
  buildTrackerCsv,
} from '../data/leagueDefaults';
import { TeamRecord } from '../types';

interface HostStudioProps {
  teams: TeamRecord[];
}

export function HostStudio({ teams }: HostStudioProps) {
  const [subTab, setSubTab] = useState<'sheet' | 'pitch'>('sheet');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownloadCsv = () => {
    const csv = buildTrackerCsv(teams);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'finleague-30-tracker-template.csv';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 md:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--color-line)] pb-6">
        <div>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Organizer Toolkit · Zero Setup Friction
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-ink)] mt-1">
            Host Studio
          </h1>
          <p className="text-sm text-[var(--color-ink-muted)] mt-2 max-w-[60ch]">
            Grab the ready-made Google Sheets tracker schema, exact league scoring formulas,
            a downloadable CSV template, and launch messages for cohorts or faculty advisors.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--color-surface-muted)] rounded-lg self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSubTab('sheet')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              subTab === 'sheet'
                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            Sheet Tracker
          </button>
          <button
            type="button"
            onClick={() => setSubTab('pitch')}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              subTab === 'pitch'
                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            Pitch Deck
          </button>
        </div>
      </div>

      {subTab === 'sheet' && (
        <div className="space-y-10">
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[var(--color-ink)]">
                  Google Sheets Column Schema
                </h2>
                <p className="text-sm text-[var(--color-ink-muted)] mt-0.5">
                  Import the CSV directly into Google Sheets and drop the formulas below into Row 2.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                Download CSV Template
              </button>
            </div>

            <div className="overflow-x-auto border border-[var(--color-line)] rounded-xl bg-[var(--color-surface)]">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[var(--color-line)] bg-[var(--color-surface-muted)]/60 text-xs font-semibold text-[var(--color-ink-muted)]">
                    <th className="py-3 px-4">Col</th>
                    <th className="py-3 px-4">Header</th>
                    <th className="py-3 px-4">Purpose</th>
                    <th className="py-3 px-4">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-line)] text-sm">
                  {SHEET_COLUMNS.map((spec) => (
                    <tr key={spec.col}>
                      <td className="py-3 px-4 font-mono font-semibold text-[var(--color-ink)]">
                        {spec.col}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[var(--color-accent)] font-medium">
                        {spec.header}
                      </td>
                      <td className="py-3 px-4 text-[var(--color-ink-muted)]">
                        {spec.description}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-[var(--color-ink)]">
                        {spec.example}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[var(--color-ink)]">
              Copy-Ready Scoring Formulas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SHEET_FORMULAS.map((item) => {
                const isCopied = copiedId === item.title;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => copyText(item.title, item.formula)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--color-line)] hover:bg-[var(--color-surface-muted)] whitespace-nowrap shrink-0"
                      >
                        {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {isCopied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <pre className="font-mono text-xs p-3 rounded-lg bg-[var(--color-surface-muted)] text-[var(--color-ink)] overflow-x-auto">
                      {item.formula}
                    </pre>
                    <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                      {item.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {subTab === 'pitch' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PITCH_TEMPLATES.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <article
                key={tpl.id}
                className="p-6 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[var(--color-ink-muted)]">{tpl.audience}</p>
                      <h2 className="font-display text-lg font-bold text-[var(--color-ink)] mt-0.5">
                        {tpl.channel}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(tpl.id, tpl.body)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-[var(--color-ink)] text-white hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {isCopied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="font-sans text-sm leading-relaxed whitespace-pre-wrap p-4 rounded-lg bg-[var(--color-surface-muted)] text-[var(--color-ink)]">
                    {tpl.body}
                  </pre>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
