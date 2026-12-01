import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CalendarDays, KeyRound, Presentation, Swords, TrendingUp, User, Users, Zap } from 'lucide-react';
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
import { BadgeGrid } from './Badges';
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
  const { summaries, loaded, record } = useBadgeTracker();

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

  const headerSubtitle: Partial<Record<Mode, string>> = {
    menu: 'Pörgős fejszámolás az óra elejére – 1–8. osztály',
    'solo-setup': 'Válaszd ki a feladatokat és az időt',
    'adaptive-setup': 'Szintlépő: a feladatok nehézsége hozzád igazodik',
    duel: 'Párbaj: hívd ki egy barátodat!',
    daily: 'Napi kihívás: mindenkinek ugyanaz a feladatsor',
    projector: 'Kivetítő mód: szóbeli villámszámolás az egész osztállyal',
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {headerSubtitle[mode] && (
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white px-5 py-6 sm:px-8 sm:py-8 mb-6 shadow-xl shadow-orange-500/20">
          <Zap aria-hidden className="absolute -right-8 -bottom-10 w-56 h-56 text-white/15 rotate-12 pointer-events-none" />
          <Zap aria-hidden className="absolute right-40 -top-6 w-20 h-20 text-white/10 -rotate-12 pointer-events-none hidden sm:block" />
          <div className="relative flex items-center gap-4">
            <button
              type="button"
              onClick={mode === 'menu' ? onBack : backToMenu}
              className="h-11 w-11 shrink-0 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur flex items-center justify-center"
              aria-label="Vissza"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-sm">⚡ Villámszámolás</h1>
              <p className="text-sm sm:text-base font-semibold text-white/90">{headerSubtitle[mode]}</p>
            </div>
          </div>
        </div>
      )}

      {mode === 'menu' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MenuCard
            icon={<User className="w-7 h-7" />}
            tone="from-amber-400 to-orange-500"
            title="Egyéni gyakorlás"
            desc="Válaszd ki a feladatokat és az időt, majd döntsd meg a saját rekordodat!"
            onClick={() => setMode('solo-setup')}
          />
          <MenuCard
            icon={<TrendingUp className="w-7 h-7" />}
            tone="from-sky-400 to-cyan-600"
            title="Szintlépő"
            desc="5 jó válasz egymás után: nehezebb feladatok. 2 rossz: könnyebbek. Meddig jutsz?"
            onClick={() => setMode('adaptive-setup')}
          />
          <MenuCard
            icon={<CalendarDays className="w-7 h-7" />}
            tone="from-indigo-500 to-blue-600"
            title="Napi kihívás"
            desc="Ma mindenkinek ugyanaz a feladatsor – kerülj fel a napi ranglistára!"
            onClick={() => setMode('daily')}
          />
          <MenuCard
            icon={<Swords className="w-7 h-7" />}
            tone="from-rose-500 to-orange-500"
            title="Párbaj"
            desc="Hívd ki egy barátodat: ugyanazok a feladatok, ki szerez több pontot?"
            onClick={() => setMode('duel')}
          />
          <MenuCard
            icon={<KeyRound className="w-7 h-7" />}
            tone="from-violet-500 to-purple-600"
            title="Csatlakozás kóddal"
            desc="A tanárod vagy a kihívód 6 jegyű kódjával – bejelentkezés nélkül is."
            onClick={() => setMode('join')}
          />
          {isTeacher && (
            <MenuCard
              icon={<Users className="w-7 h-7" />}
              tone="from-emerald-500 to-teal-600"
              title="Játék indítása az osztálynak"
              desc="Óra eleji verseny, akár csapatokban: értesítés a diákoknak, a végén dobogó."
              onClick={() => setMode('host')}
            />
          )}
          {isTeacher && (
            <MenuCard
              icon={<Presentation className="w-7 h-7" />}
              tone="from-slate-600 to-slate-800"
              title="Kivetítő mód"
              desc="Diákgépek nélkül: a feladat a táblán, az osztály szóban válaszol, te léptetsz."
              onClick={() => setMode('projector')}
            />
          )}
          <div className="sm:col-span-2 lg:col-span-3 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
            <BadgeGrid summaries={summaries} loading={!loaded} />
          </div>
          <div className="sm:col-span-2 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              ['✍️', 'Írd be és Enter', 'Megjelenik a feladat, beírod a választ – és már jön is a következő.'],
              ['⭐', '1 jó válasz = 1 pont', 'A rossz válasz nem ér pontot, de le sem von. Pörögj!'],
              ['🏆', 'Legtöbb pont nyer', 'Holtversenynél a pontosabb, majd a gyorsabb játékos áll előrébb.'],
            ].map(([icon, t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/50 p-4">
                <div className="text-2xl">{icon}</div>
                <div className="font-black text-slate-800 dark:text-slate-100 mt-1">{t}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{d}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === 'solo-setup' && (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <SetupPanel value={setup} onChange={updateSetup} initialGrade={gradeHint(setup.typeIds)} />
          </div>
          <div className="flex justify-center">
            <Button
              onClick={() => startSolo()}
              disabled={setup.typeIds.length === 0}
              className="h-14 px-10 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg font-black shadow-lg shadow-amber-500/30"
            >
              <Zap className="w-5 h-5 mr-2" /> Indulás ({durationLabel(setup.durationSec)})
            </Button>
          </div>
        </div>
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
      className="group text-left rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:shadow-xl hover:-translate-y-0.5 transition-all"
    >
      <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${tone} text-white flex items-center justify-center shadow-lg mb-4 group-hover:scale-105 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-lg font-black text-slate-900 dark:text-white">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{desc}</p>
    </button>
  );
}
