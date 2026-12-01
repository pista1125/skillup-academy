import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Presentation, User, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { saveResult } from '@/services/speedMathService';
import { PlayRound } from './PlayRound';
import { ResultView } from './ResultView';
import { SetupPanel, durationLabel, type SetupValue } from './SetupPanel';
import { HostView, gradeHint } from './HostView';
import { JoinView } from './JoinView';
import { randomSeed } from './engine/rng';
import { defaultTypesForGrade } from './engine/generators';
import type { RoundResult } from './engine/types';

type Mode = 'menu' | 'solo-setup' | 'solo-play' | 'solo-result' | 'host' | 'join';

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
    setSeed(randomSeed());
    setPrevBest(readBest(v));
    setResult(null);
    setMode('solo-play');
  };

  const handleSoloFinish = useCallback(
    (r: RoundResult) => {
      setResult(r);
      setMode('solo-result');
      const s = { typeIds: r.typeIds, durationSec: r.durationSec };
      const best = readBest(s);
      if (best === null || r.score > best) writeBest(s, r.score);
      if (user && r.answered > 0) {
        const name = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';
        saveResult({ userId: user.uid, userName: name, mode: 'solo', sessionId: null, classId: null, result: r }).catch(() => undefined);
      }
    },
    [user, profile],
  );

  return (
    <div className="w-full max-w-5xl mx-auto">
      {(mode === 'menu' || mode === 'solo-setup') && (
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
              <p className="text-sm sm:text-base font-semibold text-white/90">
                {mode === 'menu' ? 'Pörgős fejszámolás az óra elejére – 1–8. osztály' : 'Válaszd ki a feladatokat és az időt'}
              </p>
            </div>
          </div>
        </div>
      )}

      {mode === 'menu' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MenuCard
            icon={<User className="w-7 h-7" />}
            tone="from-amber-400 to-orange-500"
            title="Egyéni gyakorlás"
            desc="Válaszd ki a feladatokat és az időt, majd döntsd meg a saját rekordodat!"
            onClick={() => setMode('solo-setup')}
          />
          <MenuCard
            icon={<KeyRound className="w-7 h-7" />}
            tone="from-indigo-500 to-violet-600"
            title="Csatlakozás kóddal"
            desc="A tanárod kivetítette a 6 jegyű kódot? Lépj be vele – bejelentkezés nélkül is."
            onClick={() => setMode('join')}
          />
          {isTeacher && (
            <MenuCard
              icon={<Presentation className="w-7 h-7" />}
              tone="from-emerald-500 to-teal-600"
              title="Játék indítása az osztálynak"
              desc="Óra eleji verseny: a diákok értesítést kapnak, a végén dobogó és rangsor."
              onClick={() => setMode('host')}
            />
          )}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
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

      {mode === 'solo-play' && (
        <PlayRound
          key={seed}
          typeIds={playSetup.typeIds}
          seed={seed}
          durationSec={playSetup.durationSec}
          onFinish={handleSoloFinish}
          onQuit={() => setMode('solo-setup')}
        />
      )}

      {mode === 'solo-result' && result && (
        <ResultView
          result={result}
          previousBest={prevBest}
          onRestart={() => startSolo(playSetup, false)}
          onRetryMistakes={(ids) => startSolo({ typeIds: ids, durationSec: playSetup.durationSec }, false)}
          onBack={() => setMode('solo-setup')}
        />
      )}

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
