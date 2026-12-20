import { useEffect, useState } from 'react';
import { DayPacks } from './components/DayPacks';
import { HostStudio } from './components/HostStudio';
import { LeaderboardWall } from './components/LeaderboardWall';
import { PlayArena } from './components/PlayArena';
import { TopBar } from './components/TopBar';
import { WeeklyFinales } from './components/WeeklyFinales';
import { INITIAL_ROASTS, INITIAL_TEAMS } from './data/leagueDefaults';
import {
  ActiveTab,
  CompletedDayResult,
  Persona,
  RoastEntry,
  TeamRecord,
} from './types';

const STORAGE_KEYS = {
  persona: 'finleague30_persona',
  teams: 'finleague30_teams',
  roasts: 'finleague30_roasts',
  results: 'finleague30_results',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('arena');
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);
  const [selectedPersonaId, setSelectedPersonaId] = useState<Persona['id']>(() =>
    readStorage<Persona['id']>(STORAGE_KEYS.persona, 'chai')
  );
  const [teams, setTeams] = useState<TeamRecord[]>(() =>
    readStorage<TeamRecord[]>(STORAGE_KEYS.teams, INITIAL_TEAMS)
  );
  const [roasts, setRoasts] = useState<RoastEntry[]>(() =>
    readStorage<RoastEntry[]>(STORAGE_KEYS.roasts, INITIAL_ROASTS)
  );
  const [completedResults, setCompletedResults] = useState<
    Record<number, CompletedDayResult>
  >(() => readStorage<Record<number, CompletedDayResult>>(STORAGE_KEYS.results, {}));
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.persona, JSON.stringify(selectedPersonaId));
    } catch {
      // ignore storage quota errors
    }
  }, [selectedPersonaId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.teams, JSON.stringify(teams));
    } catch {
      // ignore storage quota errors
    }
  }, [teams]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.roasts, JSON.stringify(roasts));
    } catch {
      // ignore storage quota errors
    }
  }, [roasts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(completedResults));
    } catch {
      // ignore storage quota errors
    }
  }, [completedResults]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToDayPacks = (day: number) => {
    setSelectedDayNumber(day);
    handleSelectTab('days');
  };

  const handlePlayDayFromPacks = (day: number) => {
    setSelectedDayNumber(day);
    handleSelectTab('arena');
  };

  const handleCompleteDay = (result: CompletedDayResult, targetTeamId?: string) => {
    setCompletedResults((prev) => ({
      ...prev,
      [result.day]: result,
    }));

    if (targetTeamId) {
      setTeams((prev) =>
        prev.map((team) => {
          if (team.id !== targetTeamId) return team;
          const alreadyLogged = team.completedDays.includes(result.day);
          return {
            ...team,
            netWorth: team.netWorth + result.pointsEarned,
            streak: alreadyLogged ? team.streak : team.streak + 1,
            completedDays: alreadyLogged
              ? team.completedDays
              : [...team.completedDays, result.day].sort((a, b) => a - b),
          };
        })
      );
      showToast(`Day ${result.day} score posted to the leaderboard.`);
    }
  };

  const handleAddTeam = (team: Omit<TeamRecord, 'id'>) => {
    const id = `team-${Date.now()}`;
    setTeams((prev) => [...prev, { ...team, id }]);
    showToast(`${team.name} added to the league.`);
  };

  const handleUpdateTeam = (teamId: string, updater: (t: TeamRecord) => TeamRecord) => {
    setTeams((prev) => prev.map((team) => (team.id === teamId ? updater(team) : team)));
  };

  const handleDeleteTeam = (teamId: string) => {
    setTeams((prev) => prev.filter((team) => team.id !== teamId));
  };

  const handleAddRoast = (entry: Omit<RoastEntry, 'id'>) => {
    const id = `roast-${Date.now()}`;
    setRoasts((prev) => [{ ...entry, id }, ...prev]);
    showToast('Moment pinned to the Roast Wall.');
  };

  const handleDeleteRoast = (id: string) => {
    setRoasts((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleDownloadZip = async () => {
    if (downloadingZip) return;
    setDownloadingZip(true);
    try {
      const response = await fetch('/api/download-zip');
      if (!response.ok) {
        throw new Error('Archive request failed');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'finleague-30-day-marathon.zip';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      showToast('Project ZIP download started.');
    } catch {
      showToast('Unable to download ZIP right now. Please try again.');
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <TopBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onDownloadZip={handleDownloadZip}
        downloadingZip={downloadingZip}
      />

      <main className="flex-1">
        {activeTab === 'arena' && (
          <PlayArena
            selectedPersonaId={selectedPersonaId}
            onSelectPersona={setSelectedPersonaId}
            selectedDayNumber={selectedDayNumber}
            onSelectDay={setSelectedDayNumber}
            completedResults={completedResults}
            onCompleteDay={handleCompleteDay}
            teams={teams}
            onJumpToDayPacks={handleJumpToDayPacks}
          />
        )}

        {activeTab === 'days' && (
          <DayPacks
            selectedDayNumber={selectedDayNumber}
            onSelectDay={setSelectedDayNumber}
            onPlayDay={handlePlayDayFromPacks}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardWall
            teams={teams}
            onAddTeam={handleAddTeam}
            onUpdateTeam={handleUpdateTeam}
            onDeleteTeam={handleDeleteTeam}
            roasts={roasts}
            onAddRoast={handleAddRoast}
            onDeleteRoast={handleDeleteRoast}
          />
        )}

        {activeTab === 'studio' && <HostStudio teams={teams} />}

        {activeTab === 'finales' && <WeeklyFinales />}
      </main>

      <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-ink-muted)]">
          <p>FinLeague 30 · 30-Day Campus Finance Quiz League (English Edition)</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleSelectTab('days')}
              className="hover:text-[var(--color-ink)] transition-colors"
            >
              Day Packs
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('studio')}
              className="hover:text-[var(--color-ink)] transition-colors"
            >
              Sheet Tracker
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('finales')}
              className="hover:text-[var(--color-ink)] transition-colors"
            >
              Weekly Finales
            </button>
          </div>
        </div>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-lg bg-[var(--color-ink)] text-white text-xs font-medium shadow-md"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
