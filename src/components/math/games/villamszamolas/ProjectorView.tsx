import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Eye, Maximize2, Minimize2, Pause, Play, Presentation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SetupPanel, type SetupValue } from './SetupPanel';
import { gradeHint } from './HostView';
import { createQuestionStream } from './engine/stream';
import { randomSeed } from './engine/rng';
import type { Question } from './engine/types';
import { MathText } from './MathText';

/** Automatikus léptetés: ennyi mp a gondolkodásra (a válasz utána 2 mp-ig látszik). */
const AUTO_OPTIONS: { sec: number; label: string }[] = [
  { sec: 0, label: 'Kézi léptetés' },
  { sec: 3, label: '3 mp' },
  { sec: 5, label: '5 mp' },
  { sec: 8, label: '8 mp' },
  { sec: 12, label: '12 mp' },
];
const ANSWER_SHOW_MS = 2000;

interface ProjectorViewProps {
  initialSetup: SetupValue;
  onExit: () => void;
}

/**
 * Kivetítő mód (szóbeli villámszámolás): nincs diákgép, a feladat nagyban látszik a táblán,
 * az osztály fejben számol / bekiabál, a tanár lépteti. Billentyűk: Szóköz = válasz, → / Enter = következő, ← = előző.
 */
export function ProjectorView({ initialSetup, onExit }: ProjectorViewProps) {
  const [setup, setSetup] = useState<SetupValue>(initialSetup);
  const [autoSec, setAutoSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [progress, setProgress] = useState(0);
  const streamRef = useRef<(() => Question) | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const start = () => {
    if (setup.typeIds.length === 0) return;
    streamRef.current = createQuestionStream(setup.typeIds, randomSeed());
    setHistory([streamRef.current()]);
    setIndex(0);
    setRevealed(false);
    setPaused(false);
    setRunning(true);
  };

  const next = useCallback(() => {
    setRevealed(false);
    if (index + 1 >= history.length) {
      if (!streamRef.current) return;
      const q = streamRef.current();
      setHistory((h) => [...h, q]);
    }
    setIndex(index + 1);
  }, [index, history.length]);

  const prev = useCallback(() => {
    setRevealed(false);
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  // billentyűzet
  useEffect(() => {
    if (!running) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault();
        setRevealed((r) => !r);
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key.toLowerCase() === 'p') {
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running, next, prev]);

  // automatikus léptetés: gondolkodási idő → válasz 2 mp-ig → következő
  useEffect(() => {
    if (!running || !autoSec || paused) {
      setProgress(0);
      return;
    }
    const phaseMs = revealed ? ANSWER_SHOW_MS : autoSec * 1000;
    const startedAt = performance.now();
    const id = window.setInterval(() => {
      const p = (performance.now() - startedAt) / phaseMs;
      if (p >= 1) {
        window.clearInterval(id);
        if (revealed) next();
        else setRevealed(true);
      } else setProgress(p);
    }, 50);
    return () => window.clearInterval(id);
  }, [running, autoSec, paused, revealed, index, next]);

  useEffect(() => {
    const fn = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', fn);
    return () => document.removeEventListener('fullscreenchange', fn);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await rootRef.current?.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      toast.error('A teljes képernyő nem támogatott ebben a böngészőben.');
    }
  };

  if (!running) {
    return (
      <SetupPanel
        value={setup}
        onChange={setSetup}
        initialGrade={gradeHint(setup.typeIds)}
        hideRules
        hideDuration
        extra={
          <>
            <div className="flex items-start gap-3">
              <Presentation className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <b>Kivetítő mód:</b> diákgépek nélkül. A feladat nagyban látszik a táblán, az osztály fejben számol és szóban válaszol.
                Billentyűk: <kbd>Szóköz</kbd> = válasz mutatása, <kbd>→</kbd> / <kbd>Enter</kbd> = következő, <kbd>←</kbd> = előző, <kbd>P</kbd> = szünet.
              </p>
            </div>
            <section>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Léptetés</h3>
              <div className="flex flex-wrap gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 p-1 w-fit max-w-full">
                {AUTO_OPTIONS.map((o) => (
                  <button
                    key={o.sec}
                    type="button"
                    onClick={() => setAutoSec(o.sec)}
                    aria-pressed={autoSec === o.sec}
                    className={cn(
                      'h-9 px-3.5 rounded-xl text-sm font-black transition-all',
                      autoSec === o.sec ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700',
                    )}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              {autoSec > 0 && <p className="mt-2 text-xs text-slate-500">{autoSec} mp gondolkodási idő, utána 2 mp-ig látszik a válasz, majd jön a következő.</p>}
            </section>
          </>
        }
        actions={
          <>
            <Button variant="ghost" onClick={onExit} className="h-11 rounded-xl font-bold">Vissza</Button>
            <Button onClick={start} disabled={setup.typeIds.length === 0} className="h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black">
              <Play className="w-4 h-4 mr-2" /> Kivetítés indítása
            </Button>
          </>
        }
      />
    );
  }

  const q = history[index];
  return (
    <div
      ref={rootRef}
      className={cn(
        'relative w-full flex flex-col rounded-[2rem] bg-slate-950 text-white select-none overflow-hidden',
        fullscreen ? 'min-h-screen rounded-none' : 'min-h-[75vh]',
      )}
    >
      {/* felső sáv */}
      <div className="flex items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-slate-400">
        <span>{index + 1}. feladat</span>
        <div className="flex items-center gap-2">
          {autoSec > 0 && (
            <button type="button" onClick={() => setPaused((p) => !p)} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 inline-flex items-center gap-1.5">
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />} {paused ? 'Folytatás' : 'Szünet'}
            </button>
          )}
          <button type="button" onClick={toggleFullscreen} className="h-9 w-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center" aria-label="Teljes képernyő">
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button type="button" onClick={() => setRunning(false)} className="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20">
            Kilépés
          </button>
        </div>
      </div>
      {autoSec > 0 && (
        <div className="h-1.5 bg-white/10">
          <div className={cn('h-full', revealed ? 'bg-emerald-400' : 'bg-amber-400')} style={{ width: `${progress * 100}%` }} />
        </div>
      )}

      {/* feladat */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6 py-10 text-center">
        <div className={cn('font-black tracking-tight tabular-nums leading-tight', q.prompt.length <= 12 ? 'text-7xl sm:text-[9rem]' : q.prompt.length <= 24 ? 'text-5xl sm:text-8xl' : 'text-4xl sm:text-6xl')}>
          <MathText text={q.prompt} />
        </div>
        {q.hint && <div className="text-xl sm:text-2xl font-semibold text-slate-400 -mt-4">{q.hint}</div>}
        <div className={cn('min-h-[6rem] flex items-center justify-center rounded-3xl px-10 transition-colors duration-300', revealed ? 'bg-emerald-500/15' : 'bg-transparent')}>
          {revealed ? (
            <span className="text-6xl sm:text-8xl font-black text-emerald-400 tabular-nums">
              {q.prefix ? `${q.prefix} ` : ''}
              <MathText text={q.answer} />
              {q.suffix ? ` ${q.suffix}` : ''}
            </span>
          ) : (
            <span className="text-3xl font-black text-slate-600">?</span>
          )}
        </div>
      </div>

      {/* vezérlők */}
      <div className="flex justify-center gap-3 pb-6">
        <button type="button" onClick={prev} disabled={index === 0} className="h-14 w-14 rounded-2xl bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center" aria-label="Előző">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button type="button" onClick={() => setRevealed((r) => !r)} className="h-14 px-6 rounded-2xl bg-white/10 hover:bg-white/20 inline-flex items-center gap-2 font-black">
          <Eye className="w-5 h-5" /> {revealed ? 'Elrejtés' : 'Válasz'}
        </button>
        <button type="button" onClick={next} className="h-14 px-8 rounded-2xl bg-amber-500 hover:bg-amber-600 inline-flex items-center gap-2 font-black text-white">
          Következő <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
