import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, Delete, FastForward, TrendingDown, TrendingUp, X, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createQuestionStream } from './engine/stream';
import { checkAnswer } from './engine/answerCheck';
import { computeStats, currentStreak, STREAK_STEP } from './engine/stats';
import { initAdaptive, stepAdaptive, type AdaptiveState } from './engine/adaptive';
import { defaultTypesForGrade } from './engine/generators';
import type { AnsweredItem, AnswerKind, Question, RoundResult, RoundStats } from './engine/types';
import { MathText } from './MathText';

export { computeStats } from './engine/stats';

/** Ennyi mp után jelenik meg az „Ugrás” gomb (ha engedélyezett). */
export const SKIP_AFTER_MS = 8000;

interface PlayRoundProps {
  typeIds: string[];
  seed: number;
  durationSec: number;
  /** Visszaszámlálás a kezdés előtt (mp). */
  countdownSec?: number;
  /** Minden 5. egymást követő jó válasz után +1 bónuszpont. */
  streakBonus?: boolean;
  /** 8 mp után „Ugrás” gomb (Esc) – a kihagyott feladat 0 pont. */
  allowSkip?: boolean;
  /** Szintlépő mód: a feladatok évfolyama a teljesítményhez igazodik (a typeIds ilyenkor csak kezdőérték). */
  adaptive?: { startGrade: number };
  onProgress?: (stats: RoundStats) => void;
  onFinish: (result: RoundResult) => void;
  onQuit?: () => void;
  /** Kiírás a fejlécben (pl. játékos neve, csapat). */
  badge?: ReactNode;
}

type Phase = 'countdown' | 'playing' | 'done';

/** Ezeknél a válaszfajtáknál elég a saját számbillentyűzet (érintőképernyőn). */
const KEYPAD_KINDS: AnswerKind[] = ['int', 'decimal', 'fraction', 'fraction-reduced', 'relation', 'yesno'];

function useCoarsePointer(): boolean {
  const [coarse, setCoarse] = useState(false);
  useEffect(() => {
    try {
      const mq = window.matchMedia('(pointer: coarse)');
      setCoarse(mq.matches);
      const fn = (e: MediaQueryListEvent) => setCoarse(e.matches);
      mq.addEventListener?.('change', fn);
      return () => mq.removeEventListener?.('change', fn);
    } catch {
      return undefined;
    }
  }, []);
  return coarse;
}

function promptSize(prompt: string): string {
  if (prompt.length <= 10) return 'text-6xl sm:text-8xl';
  if (prompt.length <= 18) return 'text-5xl sm:text-7xl';
  if (prompt.length <= 30) return 'text-3xl sm:text-5xl';
  return 'text-2xl sm:text-4xl';
}

export function PlayRound({
  typeIds,
  seed,
  durationSec,
  countdownSec = 3,
  streakBonus = false,
  allowSkip = false,
  adaptive,
  onProgress,
  onFinish,
  onQuit,
  badge,
}: PlayRoundProps) {
  // A kérdéssor és a beállítások a kör teljes idejére rögzülnek (új körhöz a szülő új `key`-t ad).
  const [config] = useState(() => ({ streakBonus, allowSkip, adaptive, durationSec, typeIds }));
  const adaptiveRef = useRef<AdaptiveState | null>(config.adaptive ? initAdaptive(config.adaptive.startGrade) : null);
  const streamRef = useRef<() => Question>(
    createQuestionStream(adaptiveRef.current ? defaultTypesForGrade(adaptiveRef.current.level) : typeIds, seed),
  );
  const usedTypesRef = useRef<Set<string>>(new Set());
  const callbacksRef = useRef({ onFinish, onProgress });
  callbacksRef.current = { onFinish, onProgress };

  const [phase, setPhase] = useState<Phase>(countdownSec > 0 ? 'countdown' : 'playing');
  const [countdown, setCountdown] = useState(countdownSec);
  const [remainingMs, setRemainingMs] = useState(durationSec * 1000);
  const [question, setQuestion] = useState<Question>(() => {
    const q = streamRef.current();
    usedTypesRef.current.add(q.typeId);
    return q;
  });
  const [input, setInput] = useState('');
  const [items, setItems] = useState<AnsweredItem[]>([]);
  const [flash, setFlash] = useState<{ ok: boolean; item: AnsweredItem } | null>(null);
  const [tone, setTone] = useState<'ok' | 'bad' | null>(null);
  const [level, setLevel] = useState<number | null>(adaptiveRef.current?.level ?? null);
  const [levelMsg, setLevelMsg] = useState<'up' | 'down' | null>(null);
  const [canSkip, setCanSkip] = useState(false);
  const toneTimer = useRef<number | null>(null);
  const levelTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (toneTimer.current !== null) window.clearTimeout(toneTimer.current);
      if (levelTimer.current !== null) window.clearTimeout(levelTimer.current);
    },
    [],
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const shownAtRef = useRef(0);
  const endAtRef = useRef(0);
  const itemsRef = useRef<AnsweredItem[]>([]);
  const finishedRef = useRef(false);
  const coarse = useCoarsePointer();
  const useKeypad = coarse && KEYPAD_KINDS.includes(question.kind);

  // visszaszámlálás
  useEffect(() => {
    if (phase !== 'countdown') return;
    const startAt = performance.now();
    const id = window.setInterval(() => {
      const left = countdownSec - Math.floor((performance.now() - startAt) / 1000);
      if (left <= 0) {
        window.clearInterval(id);
        setPhase('playing');
      } else setCountdown(left);
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, countdownSec]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase('done');
    const list = itemsRef.current;
    const result: RoundResult = {
      ...computeStats(list, config.streakBonus),
      items: list,
      durationSec: config.durationSec,
      typeIds: config.adaptive ? [...usedTypesRef.current] : config.typeIds,
    };
    if (adaptiveRef.current) result.maxLevel = adaptiveRef.current.maxLevel;
    callbacksRef.current.onFinish(result);
  }, [config]);

  // játékidő + az „Ugrás” gomb megjelenése
  useEffect(() => {
    if (phase !== 'playing') return;
    // A lejárat csak egyszer, a játék indulásakor rögzül – egy újrafutó effekt
    // (pl. a szülő újrarajzolása miatt) nem tolhatja ki az időt.
    if (endAtRef.current === 0) {
      endAtRef.current = performance.now() + config.durationSec * 1000;
      shownAtRef.current = performance.now();
    }
    inputRef.current?.focus();
    const id = window.setInterval(() => {
      const now = performance.now();
      const left = endAtRef.current - now;
      if (left <= 0) {
        window.clearInterval(id);
        setRemainingMs(0);
        finish();
        return;
      }
      setRemainingMs(left);
      if (config.allowSkip) setCanSkip(now - shownAtRef.current >= SKIP_AFTER_MS);
    }, 100);
    return () => window.clearInterval(id);
  }, [phase, finish, config]);

  const record = useCallback(
    (given: string, ok: boolean, skipped: boolean) => {
      const item: AnsweredItem = {
        typeId: question.typeId,
        key: question.key,
        prompt: question.prompt,
        given,
        correct: question.answer,
        ok,
        ms: performance.now() - shownAtRef.current,
      };
      if (skipped) item.skipped = true;
      const list = [...itemsRef.current, item];
      itemsRef.current = list;
      setItems(list);
      setFlash({ ok, item });
      setTone(ok ? 'ok' : 'bad');
      if (toneTimer.current !== null) window.clearTimeout(toneTimer.current);
      toneTimer.current = window.setTimeout(() => setTone(null), 450);
      callbacksRef.current.onProgress?.(computeStats(list, config.streakBonus));

      // Szintlépő: szint igazítása, szükség esetén új kérdéssor az új évfolyamból
      if (adaptiveRef.current) {
        const before = adaptiveRef.current.level;
        const next = stepAdaptive(adaptiveRef.current, ok);
        adaptiveRef.current = next;
        if (next.level !== before) {
          streamRef.current = createQuestionStream(defaultTypesForGrade(next.level), seed + list.length * 7919);
          setLevel(next.level);
          setLevelMsg(next.level > before ? 'up' : 'down');
          if (levelTimer.current !== null) window.clearTimeout(levelTimer.current);
          levelTimer.current = window.setTimeout(() => setLevelMsg(null), 1800);
        }
      }

      const q = streamRef.current();
      usedTypesRef.current.add(q.typeId);
      setInput('');
      setQuestion(q);
      setCanSkip(false);
      shownAtRef.current = performance.now();
      inputRef.current?.focus();
    },
    [question, config, seed],
  );

  const submit = useCallback(
    (raw: string) => {
      if (phase !== 'playing' || finishedRef.current) return;
      const given = raw.trim();
      if (!given) return;
      record(given, checkAnswer(question, given), false);
    },
    [phase, question, record],
  );

  const skip = useCallback(() => {
    if (phase !== 'playing' || finishedRef.current || !config.allowSkip) return;
    if (performance.now() - shownAtRef.current < SKIP_AFTER_MS) return;
    record('–', false, true);
  }, [phase, config, record]);

  // Esc = ugrás
  useEffect(() => {
    if (!config.allowSkip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        skip();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [config, skip]);

  const stats = computeStats(items, config.streakBonus);
  const secLeft = Math.ceil(remainingMs / 1000);
  const pct = Math.max(0, Math.min(100, (remainingMs / (config.durationSec * 1000)) * 100));
  const lastTen = phase === 'playing' && secLeft <= 10;
  const streak = currentStreak(items);
  const toBonus = STREAK_STEP - (streak % STREAK_STEP);

  if (phase === 'countdown') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 select-none">
        {badge && <div className="text-sm font-black text-slate-500 dark:text-slate-400">{badge}</div>}
        <p className="text-xl font-black uppercase tracking-[0.2em] text-slate-400">Készülj!</p>
        <div className="relative h-56 w-56 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 opacity-20 animate-ping" />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-2xl shadow-orange-500/40" />
          <span key={countdown} className="relative text-[7rem] leading-none font-black text-white animate-in zoom-in-50 fade-in duration-300">
            {countdown}
          </span>
        </div>
        <div className="text-sm font-semibold text-slate-500 text-center space-y-1">
          <p>Írd be a választ, majd Enter – minden jó válasz 1 pont.</p>
          {config.streakBonus && <p>🔥 Sorozat-bónusz: minden {STREAK_STEP}. jó válasz egymás után +1 pont.</p>}
          {config.allowSkip && <p>⏭️ Ha elakadsz, 8 mp után átugorhatod a feladatot (Esc).</p>}
          {config.adaptive && <p>🧗 Szintlépő: 5 jó egymás után → nehezebb, 2 rossz → könnyebb feladatok.</p>}
        </div>
      </div>
    );
  }

  const keypadPress = (k: string) => {
    if (k === 'del') setInput((s) => s.slice(0, -1));
    else if (k === 'ok') submit(input);
    else setInput((s) => (s.length < 14 ? s + k : s));
  };

  return (
    <div
      className="max-w-3xl mx-auto w-full flex flex-col gap-4 py-2"
      onClick={() => !useKeypad && inputRef.current?.focus()}
    >
      {/* Fejléc: kilépés · idő · pont */}
      <div className="flex items-stretch gap-3">
        {onQuit && (
          <button
            type="button"
            onClick={onQuit}
            className="w-12 shrink-0 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-400 hover:text-rose-600 hover:border-rose-300 flex items-center justify-center"
            title="Kilépés"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <div className="flex-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 flex flex-col justify-center gap-1.5">
          <div className="flex items-center justify-between gap-3">
            <span className={cn('text-2xl font-black tabular-nums leading-none', lastTen ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white')}>
              {Math.floor(secLeft / 60)}:{String(secLeft % 60).padStart(2, '0')}
            </span>
            <span className="text-xs font-black text-slate-400 truncate">
              {level !== null ? `Szint: ${level}. osztály` : badge ?? `${items.length + 1}. feladat`}
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-[width] duration-100 ease-linear', lastTen ? 'bg-rose-500' : 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500')}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <div className="shrink-0 min-w-[88px] rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white px-4 py-2 flex flex-col items-center justify-center shadow-lg shadow-orange-500/25">
          <div className="text-[10px] font-black uppercase tracking-wider opacity-90">Pont</div>
          <div className="text-3xl font-black leading-none tabular-nums">{stats.score}</div>
          {stats.bonus > 0 && <div className="text-[10px] font-black opacity-90">ebből +{stats.bonus} bónusz</div>}
        </div>
      </div>

      {/* Kérdés – visszajelzés: a keret színe rövid ideig, finom átmenettel vált */}
      <div
        className={cn(
          'relative overflow-hidden rounded-[2rem] border-2 bg-gradient-to-b from-amber-50/80 via-white to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 px-4 py-10 sm:py-14 flex flex-col items-center gap-7 shadow-xl shadow-amber-500/5 transition-colors duration-300',
          tone === 'ok' ? 'border-emerald-300 dark:border-emerald-700' : tone === 'bad' ? 'border-rose-300 dark:border-rose-700' : 'border-amber-100 dark:border-slate-800',
        )}
      >
        <Zap aria-hidden className="absolute -right-6 -top-6 w-40 h-40 text-amber-200/40 dark:text-amber-500/5 rotate-12 pointer-events-none" />
        <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 pointer-events-none">
          {streak >= 3 && (
            <span className="rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 px-3 py-1 text-xs font-black">
              🔥 {streak} jó egymás után
              {config.streakBonus && <span className="font-semibold"> · még {toBonus} a bónuszig</span>}
            </span>
          )}
          {levelMsg && (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black',
                levelMsg === 'up' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-sky-100 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
              )}
            >
              {levelMsg === 'up' ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              {levelMsg === 'up' ? `Szintlépés! ${level}. osztály` : `Könnyebb feladatok: ${level}. osztály`}
            </span>
          )}
        </div>
        <div className={cn('relative font-black tracking-tight text-slate-900 dark:text-white text-center tabular-nums', promptSize(question.prompt))}>
          <MathText text={question.prompt} />
        </div>
        {question.hint && <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 -mt-3">{question.hint}</div>}

        <form
          className="relative flex items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          {question.prefix && <span className="text-2xl sm:text-3xl font-black text-slate-500">{question.prefix}</span>}
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            inputMode={useKeypad ? 'none' : question.kind === 'word' || question.kind === 'roman' ? 'text' : 'decimal'}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize={question.kind === 'roman' ? 'characters' : 'off'}
            spellCheck={false}
            enterKeyHint="go"
            aria-label="Válasz"
            readOnly={useKeypad}
            className="w-44 sm:w-56 h-16 sm:h-20 rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-950 shadow-inner text-center text-3xl sm:text-4xl font-black text-slate-900 dark:text-white outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 tabular-nums"
          />
          {question.suffix && <span className="text-2xl sm:text-3xl font-black text-slate-500">{question.suffix}</span>}
        </form>

        {!useKeypad && (question.kind === 'relation' || question.kind === 'yesno') && (
          <QuickButtons kind={question.kind} onPick={submit} />
        )}
        <div className="relative flex items-center gap-3 min-h-[32px]">
          {!coarse && (
            <p className="text-xs font-semibold text-slate-400">
              Válasz után <kbd className="rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-black">Enter</kbd>
            </p>
          )}
          {config.allowSkip && canSkip && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                skip();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-black text-slate-600 dark:text-slate-300 hover:border-amber-400"
            >
              <FastForward className="w-3.5 h-3.5" /> Ugrás {!coarse && <span className="font-semibold text-slate-400">(Esc)</span>}
            </button>
          )}
        </div>
      </div>

      {/* Előző válasz visszajelzése */}
      <div className="min-h-[44px]">
        {flash && (
          <div
            className={cn(
              'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold',
              flash.ok
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
            )}
          >
            {flash.ok ? <Check className="w-4 h-4 shrink-0" /> : <X className="w-4 h-4 shrink-0" />}
            <span className="truncate">
              <MathText text={flash.item.prompt} /> → {flash.ok ? flash.item.given : (
                <>
                  {flash.item.skipped ? <span className="opacity-70">kihagyva</span> : <s className="opacity-70">{flash.item.given}</s>} helyesen: <MathText text={flash.item.correct} />
                </>
              )}
            </span>
          </div>
        )}
      </div>

      {useKeypad && <Keypad kind={question.kind} onPress={keypadPress} onPick={submit} />}
    </div>
  );
}

function QuickButtons({ kind, onPick }: { kind: AnswerKind; onPick: (v: string) => void }) {
  const opts = kind === 'relation' ? ['<', '=', '>'] : ['igen', 'nem'];
  return (
    <div className="flex gap-3">
      {opts.map((o) => (
        <button
          key={o}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPick(o);
          }}
          className="min-w-[72px] h-14 px-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-2xl font-black text-slate-800 dark:text-slate-100 hover:border-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30"
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Keypad({ kind, onPress, onPick }: { kind: AnswerKind; onPress: (k: string) => void; onPick: (v: string) => void }) {
  if (kind === 'relation' || kind === 'yesno') {
    const opts = kind === 'relation' ? ['<', '=', '>'] : ['igen', 'nem'];
    return (
      <div className={cn('grid gap-3', opts.length === 3 ? 'grid-cols-3' : 'grid-cols-2')}>
        {opts.map((o) => (
          <button key={o} type="button" onClick={() => onPick(o)} className="h-20 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-3xl font-black active:bg-amber-100">
            {o}
          </button>
        ))}
      </div>
    );
  }
  const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', ','];
  return (
    <div className="grid grid-cols-4 gap-2 select-none">
      <div className="col-span-3 grid grid-cols-3 gap-2">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => onPress(k === '−' ? '-' : k)}
            className="h-14 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-2xl font-black text-slate-800 dark:text-slate-100 active:bg-amber-100 dark:active:bg-amber-900/40"
          >
            {k}
          </button>
        ))}
      </div>
      <div className="grid grid-rows-4 gap-2">
        <button type="button" onClick={() => onPress('/')} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-2xl font-black active:bg-amber-100">
          /
        </button>
        <button type="button" onClick={() => onPress('del')} className="rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center active:bg-slate-200" aria-label="Törlés">
          <Delete className="w-6 h-6" />
        </button>
        <button type="button" onClick={() => onPress('ok')} className="row-span-2 rounded-xl bg-amber-500 text-white flex flex-col items-center justify-center font-black active:bg-amber-600">
          <Zap className="w-6 h-6" />
          OK
        </button>
      </div>
    </div>
  );
}
