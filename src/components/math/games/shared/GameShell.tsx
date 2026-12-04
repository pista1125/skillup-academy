import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarDays, ChevronRight, KeyRound, Play, Presentation, Swords, User, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { saveResult } from '@/services/speedMathService';
import { ResultView } from '../villamszamolas/ResultView';
import { JoinView } from '../villamszamolas/JoinView';
import { durationLabel } from '../villamszamolas/SetupPanel';
import { randomSeed } from '../villamszamolas/engine/rng';
import type { Badge } from '../villamszamolas/engine/badges';
import type { RoundResult } from '../villamszamolas/engine/types';
import { LevelSetup, type LevelValue } from './LevelSetup';
import { activeTopics } from './gameMeta';
import { GameHostView } from './GameHostView';
import { GameDuelView } from './GameDuelView';
import { GameDailyView } from './GameDailyView';
import { GameBadgeStrip, useGameBadges } from './gameBadges';
import type { GameDef } from './types';

type Mode = 'menu' | 'solo-setup' | 'solo-play' | 'solo-result' | 'daily' | 'duel' | 'host' | 'join' | 'projector';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* nincs tárhely */
  }
}

/** A Számkirakó, a Számegyenes-futam és a Kincsvadászat közös kerete: menü és játékmódok. */
export function GameShell({ def, onBack }: { def: GameDef; onBack?: () => void }) {
  const { user, profile, isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const codeParam = params.get('kod');
  const sessionParam = params.get('session');
  const inviteParam = params.get('meghivo');
  const hostParam = params.get('indit');
  const classParam = params.get('osztaly');
  const isTeacher = profile?.role === 'teacher' || isAdmin;

  const setupKey = `${def.id}_setup`;
  const [mode, setMode] = useState<Mode>(() => (codeParam || sessionParam ? 'join' : 'menu'));
  const [setup, setSetupState] = useState<LevelValue>(() => {
    const v = readJson<LevelValue | null>(setupKey, null);
    return v && def.levels.includes(v.level) && def.durations.includes(v.durationSec) ? v : { level: def.defaultLevel, durationSec: def.defaultDuration };
  });
  const [seed, setSeed] = useState(randomSeed);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [prevBest, setPrevBest] = useState<number | null>(null);
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const maxLevel = def.levels[def.levels.length - 1];
  const badges = useGameBadges(def.id, def.emoji, def.scoreBadges, maxLevel);

  useEffect(() => {
    if (codeParam || sessionParam) setMode('join');
  }, [codeParam, sessionParam]);
  useEffect(() => {
    if (hostParam && isTeacher) setMode('host');
  }, [hostParam, isTeacher]);

  const setSetup = (v: LevelValue) => {
    setSetupState(v);
    writeJson(setupKey, v);
  };
  const bestKey = (v: LevelValue) => `${def.id}_best_${v.level}_${v.durationSec}`;

  const backToMenu = useCallback(() => {
    setMode('menu');
    setResult(null);
    if (location.search) navigate(location.pathname, { replace: true });
  }, [location.pathname, location.search, navigate]);

  const startSolo = () => {
    setSeed(randomSeed());
    setPrevBest(readJson<number | null>(bestKey(setup), null));
    setResult(null);
    setMode('solo-play');
  };

  const handleSoloFinish = (r: RoundResult) => {
    setResult(r);
    setMode('solo-result');
    setNewBadges(badges.record(r, 'solo'));
    const best = readJson<number | null>(bestKey(setup), null);
    if (best === null || r.score > best) writeJson(bestKey(setup), r.score);
    if (user && r.answered > 0) {
      const name = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';
      saveResult({ userId: user.uid, userName: name, mode: 'solo', sessionId: null, classId: null, result: r, game: def.id }).catch(() => undefined);
    }
  };

  const subtitle: Partial<Record<Mode, string>> = {
    menu: def.tagline,
    'solo-setup': 'Válaszd ki a szintet és az időt',
    duel: 'Párbaj: hívd ki egy barátodat!',
    daily: 'Napi kihívás: mindenkinek ugyanazok a feladatok',
    host: 'Osztályjáték',
    projector: 'Kivetítő mód: közös feladatmegoldás a táblán',
    join: 'Csatlakozás kóddal',
  };
  const menuBest = mode === 'menu' ? readJson<number | null>(bestKey(setup), null) : null;
  const Round = def.Round;
  const Projector = def.Projector;

  return (
    <div className="w-full max-w-5xl mx-auto">
      {subtitle[mode] && (
        <div className={cn('relative overflow-hidden rounded-2xl bg-gradient-to-br text-white shadow-md px-3 py-2 sm:px-4 sm:py-2.5 mb-4', def.tone)}>
          <span aria-hidden className="absolute -right-2 -bottom-5 text-[4.5rem] leading-none opacity-15 rotate-12 pointer-events-none select-none">
            {def.emoji}
          </span>
          <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2">
            <button
              type="button"
              onClick={mode === 'menu' ? onBack : backToMenu}
              className="h-8 w-8 shrink-0 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur flex items-center justify-center"
              aria-label="Vissza"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="font-black tracking-tight drop-shadow-sm text-base sm:text-lg leading-tight">
                {def.emoji} {def.title}
              </h1>
              <p className="text-xs font-semibold text-white/90 leading-tight">{subtitle[mode]}</p>
            </div>
            {mode === 'menu' && (
              <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                <span className="rounded-full bg-white/20 backdrop-blur px-2.5 py-1">
                  🏅 {badges.loaded ? `${badges.earned.size} / ${badges.badges.length}` : '…'} kitűző
                </span>
                {menuBest !== null && <span className="rounded-full bg-white/20 backdrop-blur px-2.5 py-1">🏆 rekord: {menuBest}</span>}
              </div>
            )}
          </div>
        </div>
      )}

      {mode === 'menu' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <HeroCard
              icon={<User className="w-6 h-6" />}
              tone={def.tone}
              title="Gyakorlás"
              desc={menuBest !== null ? `Döntsd meg a rekordodat: ${menuBest} pont!` : 'Válassz szintet és időt – hajrá!'}
              onClick={() => setMode('solo-setup')}
            />
            <HeroCard icon={<CalendarDays className="w-6 h-6" />} tone="from-indigo-500 to-blue-600" title="Napi kihívás" desc="Ma mindenki ugyanazokat a feladatokat kapja – kerülj fel a ranglistára!" onClick={() => setMode('daily')} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <MenuCard icon={<Swords className="w-5 h-5" />} tone="from-rose-500 to-orange-500" title="Párbaj" desc="Hívd ki egy barátodat ugyanazokkal a feladatokkal." onClick={() => setMode('duel')} />
            <MenuCard icon={<KeyRound className="w-5 h-5" />} tone="from-violet-500 to-purple-600" title="Csatlakozás kóddal" desc="6 jegyű kóddal – bejelentkezés nélkül is." onClick={() => setMode('join')} />
          </div>
          {isTeacher && (
            <div className="rounded-3xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/15 p-3">
              <h2 className="px-1 mb-2 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Tanári eszközök</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <MenuCard
                  icon={<Users className="w-5 h-5" />}
                  tone="from-emerald-500 to-teal-600"
                  title="Játék indítása az osztálynak"
                  desc={def.paced ? `Verseny időre vagy ${def.paced.title.toLowerCase()}.` : 'Óra eleji verseny, akár csapatokban, dobogóval.'}
                  onClick={() => setMode('host')}
                />
                {Projector && (
                  <MenuCard icon={<Presentation className="w-5 h-5" />} tone="from-slate-600 to-slate-800" title="Kivetítő mód" desc="Feladat a táblán, közös megoldás, te léptetsz." onClick={() => setMode('projector')} />
                )}
              </div>
            </div>
          )}
          <GameBadgeStrip badges={badges.badges} earned={badges.earned} loading={!badges.loaded} />
          <details className="group rounded-2xl px-1 text-sm text-slate-500 dark:text-slate-400" open>
            <summary className="cursor-pointer select-none font-bold hover:text-slate-700 dark:hover:text-slate-200 list-none flex items-center gap-1">
              <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" /> Hogyan működik?
            </summary>
            <ul className="mt-2 ml-5 space-y-1">
              {def.howTo.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </details>
        </div>
      )}

      {mode === 'solo-setup' && (
        <LevelSetup
          def={def}
          value={setup}
          onChange={setSetup}
          actions={
            <Button onClick={startSolo} className={cn('h-14 rounded-2xl bg-gradient-to-r text-white text-lg font-black shadow-lg', def.tone)}>
              <Play className="w-5 h-5 mr-2" /> Indulás ({durationLabel(setup.durationSec)})
            </Button>
          }
        />
      )}

      {mode === 'solo-play' && (
        <Round key={seed} seed={seed} level={setup.level} topics={activeTopics(def, setup)} durationSec={setup.durationSec} onFinish={handleSoloFinish} onQuit={() => setMode('solo-setup')} badge={def.levelLabel(setup.level)} />
      )}

      {mode === 'solo-result' && result && (
        <ResultView result={result} previousBest={prevBest} newBadges={newBadges} title="Vége a körnek!" onRestart={startSolo} onBack={() => setMode('solo-setup')} />
      )}

      {mode === 'daily' && <GameDailyView def={def} onExit={backToMenu} record={badges.record} />}
      {mode === 'duel' && <GameDuelView def={def} initial={setup} onExit={backToMenu} recordBadges={badges.record} />}
      {mode === 'projector' && Projector && <Projector level={setup.level} onExit={backToMenu} />}
      {mode === 'host' &&
        (!user || !isTeacher ? (
          <p className="text-center text-slate-500">Osztályjátékot csak jóváhagyott tanári fiókkal lehet indítani.</p>
        ) : (
          <GameHostView def={def} initial={setup} initialClassId={classParam} onExit={backToMenu} />
        ))}
      {mode === 'join' && <JoinView initialCode={codeParam} initialSessionId={sessionParam} inviteId={inviteParam} onExit={backToMenu} game={def} recordBadges={badges.record} />}
    </div>
  );
}

function MenuCard({ icon, tone, title, desc, onClick }: { icon: ReactNode; tone: string; title: string; desc: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full text-left flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 hover:shadow-lg hover:-translate-y-0.5 transition-all"
    >
      <div className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br ${tone} text-white flex items-center justify-center shadow-md`}>{icon}</div>
      <div className="min-w-0">
        <h3 className="font-black leading-tight text-slate-900 dark:text-white">{title}</h3>
        <p className="text-xs sm:text-sm leading-snug text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
    </button>
  );
}

function HeroCard({ icon, tone, title, desc, onClick }: { icon: ReactNode; tone: string; title: string; desc: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden w-full text-left flex items-center gap-4 rounded-3xl bg-gradient-to-br ${tone} text-white px-5 py-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all`}
    >
      <div className="h-12 w-12 shrink-0 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">{icon}</div>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg sm:text-xl font-black leading-tight">{title}</h3>
        <p className="text-sm text-white/90 leading-snug">{desc}</p>
      </div>
      <ChevronRight className="w-6 h-6 shrink-0 opacity-80 group-hover:translate-x-1 transition-transform" />
    </button>
  );
}
