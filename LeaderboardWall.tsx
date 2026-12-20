import React, { useMemo, useState } from 'react';
import { Award, Plus, Shield, Trash2 } from 'lucide-react';
import { PERSONAS, getPersonaById } from '../data/personas';
import { Persona, RoastEntry, TeamRecord } from '../types';

interface LeaderboardWallProps {
  teams: TeamRecord[];
  onAddTeam: (team: Omit<TeamRecord, 'id'>) => void;
  onUpdateTeam: (teamId: string, updater: (t: TeamRecord) => TeamRecord) => void;
  onDeleteTeam: (teamId: string) => void;
  roasts: RoastEntry[];
  onAddRoast: (entry: Omit<RoastEntry, 'id'>) => void;
  onDeleteRoast: (id: string) => void;
}

export function LeaderboardWall({
  teams,
  onAddTeam,
  onUpdateTeam,
  onDeleteTeam,
  roasts,
  onAddRoast,
  onDeleteRoast,
}: LeaderboardWallProps) {
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState('');
  const [teamPersona, setTeamPersona] = useState<Persona['id']>('chai');

  const [roastFilter, setRoastFilter] = useState<'all' | 'Roast' | 'Hall of Fame'>('all');
  const [roastTeam, setRoastTeam] = useState(teams[0]?.name ?? '');
  const [roastDay, setRoastDay] = useState(1);
  const [roastKind, setRoastKind] = useState<'Roast' | 'Hall of Fame'>('Roast');
  const [roastQuote, setRoastQuote] = useState('');
  const [roastNote, setRoastNote] = useState('');

  const sortedTeams = useMemo(
    () => [...teams].sort((a, b) => b.netWorth - a.netWorth),
    [teams]
  );

  const filteredRoasts = useMemo(
    () =>
      roasts.filter((entry) =>
        roastFilter === 'all' ? true : entry.kind === roastFilter
      ),
    [roasts, roastFilter]
  );

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = teamName.trim();
    if (!cleaned) return;
    onAddTeam({
      name: cleaned,
      members: teamMembers.trim() || 'Squad members',
      personaId: teamPersona,
      netWorth: 1000,
      streak: 0,
      shields: 1,
      bountyWins: 0,
      completedDays: [],
      bestCatch: 'Joined FinLeague 30 ready for Day 1.',
    });
    setTeamName('');
    setTeamMembers('');
  };

  const handleCreateRoast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roastQuote.trim()) return;
    onAddRoast({
      day: roastDay,
      teamName: roastTeam.trim() || teams[0]?.name || 'Anonymous Squad',
      kind: roastKind,
      quote: roastQuote.trim(),
      note: roastNote.trim() || 'Pinned during league debrief.',
    });
    setRoastQuote('');
    setRoastNote('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 md:py-12 space-y-12">
      <div className="border-b border-[var(--color-line)] pb-6">
        <p className="text-xs text-[var(--color-ink-muted)]">
          Local Storage Ledger · Auto-Saved
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[var(--color-ink)] mt-1">
          Leaderboard & Roast Wall
        </h1>
        <p className="text-sm text-[var(--color-ink-muted)] mt-2 max-w-[60ch]">
          Track squad Net Worth, daily streaks, Streak Shield freezes, and Bounty wins.
          Pin the funniest wrong guesses or smartest trap catches below.
        </p>
      </div>

      {/* Standings Table */}
      <section className="space-y-5">
        <div className="overflow-x-auto border border-[var(--color-line)] rounded-xl bg-[var(--color-surface)]">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-[var(--color-line)] bg-[var(--color-surface-muted)]/60 text-xs font-semibold text-[var(--color-ink-muted)]">
                <th className="py-3.5 px-4">Rank</th>
                <th className="py-3.5 px-4">Team & Persona</th>
                <th className="py-3.5 px-4 text-right">Net Worth</th>
                <th className="py-3.5 px-4 text-right">Streak</th>
                <th className="py-3.5 px-4 text-right">Shields</th>
                <th className="py-3.5 px-4 text-right">Bounties</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-line)] text-sm">
              {sortedTeams.map((team, index) => {
                const persona = getPersonaById(team.personaId);
                return (
                  <tr key={team.id} className="hover:bg-[var(--color-canvas)]/70">
                    <td className="py-4 px-4 font-mono font-semibold text-[var(--color-ink)] tabular-nums">
                      #{index + 1}
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-semibold text-[var(--color-ink)]">{team.name}</p>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                        {persona.name} · {team.members}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-right font-mono font-semibold text-[var(--color-ink)] tabular-nums">
                      ₹{team.netWorth.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-[var(--color-ink)] tabular-nums">
                      {team.streak}d
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-[var(--color-ink)] tabular-nums">
                      {team.shields}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-[var(--color-ink)] tabular-nums">
                      {team.bountyWins}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTeam(team.id, (t) => ({
                              ...t,
                              netWorth: t.netWorth + 30,
                              bountyWins: t.bountyWins + 1,
                            }))
                          }
                          title="Award +30 pt bounty win"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--color-accent)] whitespace-nowrap shrink-0"
                        >
                          <Award className="w-3.5 h-3.5" />
                          +Bounty
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTeam(team.id, (t) => ({
                              ...t,
                              shields: t.shields + 1,
                            }))
                          }
                          title="Add 1 Streak Shield"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] whitespace-nowrap shrink-0"
                        >
                          <Shield className="w-3.5 h-3.5" />
                          +Shield
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateTeam(team.id, (t) => ({
                              ...t,
                              shields: Math.max(0, t.shields - 1),
                              netWorth: t.shields > 0 ? t.netWorth : t.netWorth - 25,
                            }))
                          }
                          title="Use shield freeze (or -25 unshielded penalty)"
                          className="px-2.5 py-1.5 text-xs font-medium rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] hover:bg-[var(--color-wager-soft)] text-[var(--color-ink-muted)] hover:text-amber-900 whitespace-nowrap shrink-0"
                        >
                          Freeze
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${team.name}`}
                          onClick={() => onDeleteTeam(team.id)}
                          className="p-1.5 rounded-md text-[var(--color-ink-muted)] hover:text-[var(--color-loss)] hover:bg-[var(--color-loss-soft)]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Add New Team Form */}
        <form
          onSubmit={handleCreateTeam}
          className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
        >
          <div className="md:col-span-3 space-y-1">
            <label htmlFor="new-team-name" className="text-xs font-medium text-[var(--color-ink-muted)]">
              Team Name
            </label>
            <input
              id="new-team-name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. Capital Cruisers"
              className="w-full h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            />
          </div>
          <div className="md:col-span-4 space-y-1">
            <label htmlFor="new-team-members" className="text-xs font-medium text-[var(--color-ink-muted)]">
              Members
            </label>
            <input
              id="new-team-members"
              value={teamMembers}
              onChange={(e) => setTeamMembers(e.target.value)}
              placeholder="e.g. Alex, Priya, Jordan"
              className="w-full h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            />
          </div>
          <div className="md:col-span-3 space-y-1">
            <label htmlFor="new-team-persona" className="text-xs font-medium text-[var(--color-ink-muted)]">
              Persona
            </label>
            <select
              id="new-team-persona"
              value={teamPersona}
              onChange={(e) => setTeamPersona(e.target.value as Persona['id'])}
              className="w-full h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            >
              {PERSONAS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full h-10 inline-flex items-center justify-center gap-1.5 px-4 rounded-lg text-sm font-semibold text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add Team
            </button>
          </div>
        </form>
      </section>

      {/* Roast Wall & Hall of Fame */}
      <section className="space-y-6 pt-4 border-t border-[var(--color-line)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--color-ink)]">
              Roast Wall & Hall of Fame
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1">
              Archive iconic blunders alongside the sharpest pre-option wagers of the season.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[var(--color-surface-muted)] rounded-lg self-start sm:self-auto">
            {(['all', 'Roast', 'Hall of Fame'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setRoastFilter(filter)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  roastFilter === filter
                    ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {filter === 'all' ? 'All Moments' : filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredRoasts.map((entry) => (
            <article
              key={entry.id}
              className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-ink-muted)]">
                  <span>
                    {entry.kind} · Day {entry.day} · {entry.teamName}
                  </span>
                  <button
                    type="button"
                    aria-label="Delete entry"
                    onClick={() => onDeleteRoast(entry.id)}
                    className="text-[var(--color-ink-muted)] hover:text-[var(--color-loss)]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[15px] font-medium text-[var(--color-ink)] leading-snug">
                  {entry.quote}
                </p>
              </div>
              <p className="text-xs text-[var(--color-ink-muted)] pt-3 border-t border-[var(--color-line)]">
                {entry.note}
              </p>
            </article>
          ))}
        </div>

        <form
          onSubmit={handleCreateRoast}
          className="p-5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] space-y-4"
        >
          <p className="text-sm font-semibold text-[var(--color-ink)]">Pin a New Moment</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={roastTeam}
              onChange={(e) => setRoastTeam(e.target.value)}
              placeholder="Team name"
              className="h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            />
            <select
              aria-label="Moment type"
              value={roastKind}
              onChange={(e) => setRoastKind(e.target.value as 'Roast' | 'Hall of Fame')}
              className="h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            >
              <option value="Roast">Roast</option>
              <option value="Hall of Fame">Hall of Fame</option>
            </select>
            <input
              type="number"
              min={1}
              max={30}
              value={roastDay}
              onChange={(e) => setRoastDay(Number(e.target.value))}
              aria-label="Day number"
              className="h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm font-mono tabular-nums text-[var(--color-ink)]"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input
              value={roastQuote}
              onChange={(e) => setRoastQuote(e.target.value)}
              placeholder="Quote or highlight..."
              className="sm:col-span-6 h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            />
            <input
              value={roastNote}
              onChange={(e) => setRoastNote(e.target.value)}
              placeholder="Short host note..."
              className="sm:col-span-4 h-10 px-3 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] text-sm text-[var(--color-ink)]"
            />
            <button
              type="submit"
              className="sm:col-span-2 h-10 px-4 rounded-lg text-sm font-semibold text-white bg-[var(--color-ink)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
            >
              Pin Moment
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
