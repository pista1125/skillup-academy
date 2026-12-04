import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarDays, ChevronRight, KeyRound, Presentation, Swords, TrendingUp, Trophy, User, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { saveResult } from '@/services/speedMathService';
import { PlayRound } from './PlayRound';
import { ResultView } from './ResultView';
import { DURATIONS, SetupPanel, durationLabel, withRuleDefaults, type SetupValue } from './SetupPanel';
import { HostView, gradeHint } from './HostView';
import { JoinView } from './JoinView';
import { DuelView } from './DuelView';
import { DailyView } from './DailyView';
import { ProjectorView } from './ProjectorView';
import { TournamentView } from './tournament/TournamentView';
import { BadgeStrip } from './Badges';
import { BADGES, earnedBadges } from './engine/badges';
import { useBadgeTracker } from './useBadgeTracker';
import { randomSeed } from './engine/rng';
import { GRADES, defaultTypesForGrade } from './engine/generators';
import type { Badge } from './engine/badges';
import type { RoundResult } from './engine/types';

type Mode =
  | 'menu'
  | 'solo-setup'
  | 'adaptive-setup'
  | 'solo-play'
  | 'solo-result'
  | 'daily'
  | 'duel'
  | 'tournament'
  | 'host'
  | 'join'
  | 'projector';

const SETUP_KEY = 'villamszamolas_setup';
const bestKey = (s: SetupValue) => `villamszamolas_best_${s.durationSec}_${[...s.typeIds].sort().join(',')}`;

function loadSetup(): SetupValue {
  try {
    const raw = localStorage.getItem(SETUP_KEY);
    if (raw) {
      const v = JSON.parse(raw) as SetupValue;
      if (Array.isArray(v.typeIds) && typeof v.durationSec === 'number') return v;
    }
  } catch {
    /* nincs tárhely */
  }
  return { typeIds: defaultTypesForGrade(3).filter((id) => id === 'g3-mult' || id === 'g3-div'), durationSec: 60 };
}

function storeSetup(v: SetupValue) {
  try {
    localStorage.setItem(SETUP_KEY, JSON.stringify(v));
  } catch {
    /* nincs tárhely */
  }
}

function readBest(s: SetupValue): number | null {
  try {
    const v = localStorage.getItem(bestKey(s));
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

function writeBest(s: SetupValue, score: number) {
  try {
    localStorage.setItem(bestKey(s), String(score));
  } catch {
    /* nincs tárhely */
  }
}

interface VillamszamolasGameProps {
  onBack?: () => void;
}

export default function VillamszamolasGame({ onBack }: VillamszamolasGameProps) {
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
  const [mode, setMode] = useState<Mode>(() => (codeParam || sessionParam ? 'join' : 'menu'));
  const [setup, setSetup] = useState<SetupValue>(loadSetup);
  const [playSetup, setPlaySetup] = useState<SetupValue>(setup);
  const [seed, setSeed] = useState(randomSeed);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [prevBest, setPrevBest] = useState<number | null>(null);
  /** Szintlépő mód kezdő évfolyama (null = sima egyéni kör). */
  const [adaptiveStart, setAdaptiveStart] = useState<number | null>(null);
  const [adaptiveGrade, setAdaptiveGrade] = useState(() => gradeHint(setup.typeIds));
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const { summaries, trophies, loaded, record } = useBadgeTracker();

  // meghívóból / tanári profilból érkezve
  useEffect(() => {
    if (codeParam || sessionParam) setMode('join');
  }, [codeParam, sessionParam]);
  useEffect(() => {
    if (hostParam && isTeacher) setMode('host');
  }, [hostParam, isTeacher]);

  const updateSetup = (v: SetupValue) => {
    setSetup(v);
    storeSetup(v);
  };

  const backToMenu = useCallback(() => {
    setMode('menu');
    setResult(null);
    if (location.search) navigate(location.pathname, { replace: true });
  }, [location.pathname, location.search, navigate]);

  /** A „hibás típusok gyakorlása” kör nem írja felül a mentett beállítást. */
  const startSolo = (v: SetupValue = setup, persist = true) => {
    if (persist) updateSetup(v);
    setPlaySetup(v);
    setAdaptiveStart(null);
    setSeed(randomSeed());
    setPrevBest(readBest(v));
    setResult(null);
    setMode('solo-play');
  };

  const startAdaptive = (grade: number) => {
    setPlaySetup({ ...setup, typeIds: defaultTypesForGrade(grade) });
    setAdaptiveStart(grade);
    setSeed(randomSeed());
    setPrevBest(null);
    setResult(null);
    setMode('solo-play');
  };

  const handleSoloFinish = useCallback(
    (r: RoundResult) => {
      const mode = adaptiveStart !== null ? 'adaptive' : 'solo';
      setResult(r);
      setMode('solo-result');
      setNewBadges(record(r, mode));
      if (mode === 'solo') {
        const s = { typeIds: r.typeIds, durationSec: r.durationSec };
        const best = readBest(s);
        if (best === null || r.score > best) writeBest(s, r.score);
      }
      if (user && r.answered > 0) {
        const name = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';
        saveResult({ userId: user.uid, userName: name, mode, sessionId: null, classId: null, result: r }).catch(() => undefined);
      }
    },
    [user, profile, adaptiveStart, record],
  );

  const earnedCount = earnedBadges(summaries, trophies).size;
  const menuBest = mode === 'menu' ? readBest(setup) : null;

  const headerSubtitle: Partial<Record<Mode, string>> = {
    menu: 'Pörgős fejszámolás az óra elejére – 1–8. osztály',
    'solo-setup': 'Válaszd ki a feladatokat és az időt',
    'adaptive-setup': 'Szintlépő: a feladatok nehézsége hozzád igazodik',
    duel: 'Párbaj: hívd ki egy barátodat!',
    tournament: 'Bajnokság: több forduló, helyezési pontok, eredményhirdetés',
    daily: 'Napi kihívás: mindenkinek ugyanaz a feladatsor',
    projector: 'Kivetítő mód: szóbeli villámszámolás az egész osztállyal',
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {headerSubtitle[mode] && (
        <div
          className={cn(
            'relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/20 px-3 py-2 sm:px-4 sm:py-2.5 mb-4',
          )}
        >
          <Zap aria-hidden className="absolute -right-3 -bottom-6 w-24 h-24 text-white/15 rotate-12 pointer-events-none" />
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
              <h1 className="font-black tracking-tight drop-shadow-sm text-base sm:text-lg leading-tight">⚡ Villámszámolás</h1>
              <p className="text-xs font-semibold text-white/90 leading-tight">{headerSubtitle[mode]}</p>
            </div>
            {mode === 'menu' && (
              <div className="flex flex-wrap gap-1.5 text-xs font-bold">
                <span className="rounded-full bg-white/20 backdrop-blur px-2.5 py-1">
                  🏅 {loaded ? `${earnedCount} / ${BADGES.length}` : '…'} kitűző
                </span>
                {menuBest !== null && (
                  <span className="rounded-full bg-white/20 backdrop-blur px-2.5 py-1" title="Rekord a legutóbbi egyéni beállításodon">
                    🏆 rekord: {menuBest}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {mode === 'menu' && (
        <div className="space-y-4">
          {/* fő játékmódok */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <HeroCard
              icon={<User className="w-6 h-6" />}
              tone="from-amber-400 to-orange-500"
              title="Egyéni gyakorlás"
              desc={menuBest !== null ? `Döntsd meg a rekordodat: ${menuBest} pont!` : 'Válaszd ki a feladatokat és az időt – hajrá!'}
              onClick={() => setMode('solo-setup')}
            />
            <HeroCard
              icon={<CalendarDays className="w-6 h-6" />}
              tone="from-indigo-500 to-blue-600"
              title="Napi kihívás"
              desc="Ma mindenkinek ugyanaz a feladatsor – kerülj fel a ranglistára!"
              onClick={() => setMode('daily')}
            />
          </div>

          {/* további módok */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <MenuCard
              icon={<TrendingUp className="w-5 h-5" />}
              tone="from-sky-400 to-cyan-600"
              title="Szintlépő"
              desc="5 jó egymás után: nehezebb. 2 rossz: könnyebb."
              onClick={() => setMode('adaptive-setup')}
            />
            <MenuCard
              icon={<Swords className="w-5 h-5" />}
              tone="from-rose-500 to-orange-500"
              title="Párbaj"
              desc="Hívd ki egy barátodat ugyanazokkal a feladatokkal."
              onClick={() => setMode('duel')}
            />
            <MenuCard
              icon={<Trophy className="w-5 h-5" />}
              tone="from-violet-600 to-fuchsia-600"
              title="Bajnokság"
              desc="Indíts bajnokságot – kóddal bárki beszállhat."
              onClick={() => setMode('tournament')}
            />
            <MenuCard
              icon={<KeyRound className="w-5 h-5" />}
              tone="from-violet-500 to-purple-600"
              title="Csatlakozás kóddal"
              desc="6 jegyű kóddal – bejelentkezés nélkül is."
              onClick={() => setMode('join')}
            />
          </div>

          {/* tanári eszközök */}
          {isTeacher && (
            <div className="rounded-3xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/15 p-3">
              <h2 className="px-1 mb-2 text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Tanári eszközök</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <MenuCard
                  icon={<Users className="w-5 h-5" />}
                  tone="from-emerald-500 to-teal-600"
                  title="Játék indítása az osztálynak"
                  desc="Óra eleji verseny, akár csapatokban, dobogóval."
                  onClick={() => setMode('host')}
                />
                <MenuCard
                  icon={<Presentation className="w-5 h-5" />}
                  tone="from-slate-600 to-slate-800"
                  title="Kivetítő mód"
                  desc="Feladat a táblán, szóbeli válasz, te léptetsz."
                  onClick={() => setMode('projector')}
                />
              </div>
            </div>
          )}

          <BadgeStrip summaries={summaries} trophies={trophies} loading={!loaded} />

          <details className="group rounded-2xl px-1 text-sm text-slate-500 dark:text-slate-400">
            <summary className="cursor-pointer select-none font-bold hover:text-slate-700 dark:hover:text-slate-200 list-none flex items-center gap-1">
              <ChevronRight className="w-4 h-4 transition-transform group-open:rotate-90" /> Hogyan működik?
            </summary>
            <ul className="mt-2 ml-5 space-y-1">
              <li>✍️ <b>Írd be és Enter</b> – megjelenik a feladat, beírod a választ, és már jön is a következő.</li>
              <li>⭐ <b>1 jó válasz = 1 pont</b> – a rossz válasz nem ér pontot, de le sem von.</li>
              <li>🏆 <b>Legtöbb pont nyer</b> – holtversenynél a pontosabb, majd a gyorsabb áll előrébb.</li>
            </ul>
          </details>
        </div>
      )}

      {mode === 'solo-setup' && (
        <SetupPanel
          value={setup}
          onChange={updateSetup}
          initialGrade={gradeHint(setup.typeIds)}
          actions={
            <Button
              onClick={() => startSolo()}
              disabled={setup.typeIds.length === 0}
              className="h-14 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg font-black shadow-lg shadow-amber-500/30"
            >
              <Zap className="w-5 h-5 mr-2" /> Indulás ({durationLabel(setup.durationSec)})
            </Button>
          }
        />
      )}

      {mode === 'adaptive-setup' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              A kiválasztott évfolyam feladataival indulsz. <b>5 jó válasz egymás után</b> → egy évfolyammal nehezebb feladatok,
              <b> 2 rossz egymás után</b> → egy évfolyammal könnyebbek. A végén látod, meddig jutottál.
            </p>
            <section>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Kezdő szint</h3>
              <div className="flex flex-wrap gap-2">
                {GRADES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setAdaptiveGrade(g)}
                    className={cn(
                      'h-11 min-w-[64px] px-3 rounded-xl border-2 text-sm font-black',
                      adaptiveGrade === g ? 'border-sky-500 bg-sky-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-sky-300',
                    )}
                  >
                    {g}. oszt.
                  </button>
                ))}
              </div>
            </section>
            <section>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Időtartam</h3>
              <div className="flex flex-wrap gap-2">
                {DURATIONS.filter((d) => d.sec >= 60).map((d) => (
                  <button
                    key={d.sec}
                    type="button"
                    onClick={() => updateSetup({ ...setup, durationSec: d.sec })}
                    className={cn(
                      'h-11 px-4 rounded-xl border-2 text-sm font-black',
                      setup.durationSec === d.sec ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300',
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </section>
          </div>
          <div className="flex justify-center">
            <Button
              onClick={() => startAdaptive(adaptiveGrade)}
              className="h-14 px-10 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-600 text-white text-lg font-black shadow-lg shadow-sky-500/30"
            >
              <TrendingUp className="w-5 h-5 mr-2" /> Indulás ({durationLabel(setup.durationSec)})
            </Button>
          </div>
        </div>
      )}

      {mode === 'solo-play' && (
        <PlayRound
          key={seed}
          typeIds={playSetup.typeIds}
          seed={seed}
          durationSec={playSetup.durationSec}
          streakBonus={withRuleDefaults(playSetup).streakBonus}
          allowSkip={withRuleDefaults(playSetup).allowSkip}
          adaptive={adaptiveStart !== null ? { startGrade: adaptiveStart } : undefined}
          onFinish={handleSoloFinish}
          onQuit={() => setMode(adaptiveStart !== null ? 'adaptive-setup' : 'solo-setup')}
        />
      )}

      {mode === 'solo-result' && result && (
        <ResultView
          result={result}
          previousBest={prevBest}
          newBadges={newBadges}
          onRestart={() => (adaptiveStart !== null ? startAdaptive(adaptiveStart) : startSolo(playSetup, false))}
          onRetryMistakes={
            adaptiveStart !== null ? undefined : (ids) => startSolo({ ...playSetup, typeIds: ids }, false)
          }
          onBack={() => setMode(adaptiveStart !== null ? 'adaptive-setup' : 'solo-setup')}
        />
      )}

      {mode === 'daily' && <DailyView onExit={backToMenu} record={record} />}

      {mode === 'duel' && <DuelView initialSetup={setup} onSetupChange={updateSetup} onExit={backToMenu} />}

      {mode === 'projector' && <ProjectorView initialSetup={setup} onExit={backToMenu} />}

      {mode === 'tournament' && <TournamentView initialSetup={setup} onSetupChange={updateSetup} onExit={backToMenu} />}

      {mode === 'host' && (
        <>
          {!user || !isTeacher ? (
            <p className="text-center text-slate-500">Tanári játékot csak jóváhagyott tanári fiókkal lehet indítani.</p>
          ) : (
            <HostView initialClassId={classParam} initialSetup={setup} onSetupChange={updateSetup} onExit={backToMenu} />
          )}
        </>
      )}

      {mode === 'join' && (
        <JoinView initialCode={codeParam} initialSessionId={sessionParam} inviteId={inviteParam} onExit={backToMenu} />
      )}
    </div>
  );
}

function MenuCard({ icon, tone, title, desc, onClick }: { icon: React.ReactNode; tone: string; title: string; desc: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full text-left flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 hover:shadow-lg hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
    >
      <div className={`h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br ${tone} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="font-black leading-tight text-slate-900 dark:text-white">{title}</h3>
        <p className="text-xs sm:text-sm leading-snug text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
    </button>
  );
}

/** A két fő játékmód: színes, kiemelt kártya. */
function HeroCard({ icon, tone, title, desc, onClick }: { icon: React.ReactNode; tone: string; title: string; desc: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative overflow-hidden w-full text-left flex items-center gap-4 rounded-3xl bg-gradient-to-br ${tone} text-white px-5 py-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all`}
    >
      <Zap aria-hidden className="absolute -right-4 -bottom-6 w-24 h-24 text-white/10 rotate-12 pointer-events-none" />
      <div className="h-12 w-12 shrink-0 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">{icon}</div>
      <div className="min-w-0 flex-1">
        <h3 className="text-lg sm:text-xl font-black leading-tight">{title}</h3>
        <p className="text-sm text-white/90 leading-snug">{desc}</p>
      </div>
      <ChevronRight className="w-6 h-6 shrink-0 opacity-80 group-hover:translate-x-1 transition-transform" />
    </button>
  );
}
