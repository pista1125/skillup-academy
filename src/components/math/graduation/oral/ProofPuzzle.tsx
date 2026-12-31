import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, Lock, Puzzle, RotateCcw, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GraduationGate } from '@/components/paywall/GraduationPaywall';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import { FREE_PROOF_COUNT, graduationUnlocked } from '@/lib/graduationPaywall';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import { findSubtopic, graduationBlocks, subtopicNumber } from '../registry';
// Generálja: scratch/erettsegi/proofs/build-proofs.mjs (ágensek + check.mjs + lektor).
import PROOFS_JSON from './proofs.json';

/** Bizonyítás-kirakó: egy tétel bizonyításának lépései összekeverve, 1–2 csali lépéssel. */
export interface ProofItem {
  id: string;
  subtopic: string;
  title: string;
  statement: string;
  method: string;
  steps: string[];
  decoys: string[];
  note?: string;
}

export const PROOFS = PROOFS_JSON as ProofItem[];

const SOLVED_KEY = 'diakzona_grad_proofs_solved';
const readSolved = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(SOLVED_KEY) ?? '[]');
  } catch {
    return [];
  }
};
const addSolved = (id: string) => {
  try {
    localStorage.setItem(SOLVED_KEY, JSON.stringify([...new Set([...readSolved(), id])]));
  } catch {
    /* privát mód */
  }
};

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/** Kártya: a lépés szövege és hogy csali-e (index ≥ steps.length). */
interface Card {
  key: number;
  text: string;
}

function ProofBoard({ proof, onSolved }: { proof: ProofItem; onSolved: () => void }) {
  const cards: Card[] = useMemo(() => [...proof.steps, ...proof.decoys].map((text, key) => ({ key, text })), [proof]);
  const [pool, setPool] = useState<number[]>(() => shuffle(cards.map((c) => c.key)));
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const n = proof.steps.length;
  const correct = placed.length === n && placed.every((k, i) => k === i);
  /** A hibátlan kezdőszakasz hossza: ennyi lépés biztosan jó, a következő az első hibás. */
  let prefix = 0;
  while (prefix < placed.length && placed[prefix] === prefix) prefix++;

  const place = (k: number) => {
    setChecked(false);
    setPool((p) => p.filter((x) => x !== k));
    setPlaced((p) => [...p, k]);
  };
  const unplace = (k: number) => {
    setChecked(false);
    setPlaced((p) => p.filter((x) => x !== k));
    setPool((p) => [...p, k]);
  };
  const reset = () => {
    setPool(shuffle(cards.map((c) => c.key)));
    setPlaced([]);
    setChecked(false);
    setRevealed(false);
  };
  const check = () => {
    setChecked(true);
    if (placed.length === n && placed.every((k, i) => k === i)) onSolved();
  };
  const reveal = () => {
    setRevealed(true);
    setPlaced(proof.steps.map((_, i) => i));
    setPool(proof.decoys.map((_, i) => n + i));
    setChecked(true);
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">
          A bizonyításod ({placed.length} lépés) – bökj egy lépésre, ha vissza akarod tenni
        </div>
        <ol className="space-y-2 min-h-[3rem] rounded-xl border-2 border-dashed border-slate-200 p-2">
          {placed.length === 0 && <li className="text-sm text-slate-400 p-2">Válaszd ki lent az első lépést!</li>}
          {placed.map((k, i) => {
            const state = !checked ? 'open' : i < prefix ? 'ok' : i === prefix || k >= n ? 'bad' : 'unknown';
            return (
              <li key={k}>
                <button
                  onClick={() => !revealed && unplace(k)}
                  className={cn(
                    'w-full flex gap-3 items-start rounded-xl border px-3 py-2 text-left text-sm transition-colors',
                    state === 'open' ? 'border-sky-200 bg-sky-50 hover:bg-sky-100' : state === 'ok' ? 'border-emerald-300 bg-emerald-50' : state === 'bad' ? 'border-rose-300 bg-rose-50' : 'border-slate-200 bg-slate-50',
                  )}
                >
                  <span
                    className={cn(
                      'w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 text-white',
                      state === 'open' ? 'bg-sky-500' : state === 'ok' ? 'bg-emerald-500' : state === 'bad' ? 'bg-rose-500' : 'bg-slate-400',
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1">
                    <InlineMarkdown>{cards[k].text}</InlineMarkdown>
                    {checked && k >= n && <span className="block text-xs text-rose-700 mt-0.5">Ez a lépés nem tartozik a bizonyításhoz.</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {pool.length > 0 && (
        <div>
          <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">
            {revealed ? 'Csali lépések (nem tartoznak a bizonyításhoz)' : 'Lépések – vigyázz, van köztük csali is!'}
          </div>
          <div className="grid gap-2">
            {pool.map((k) => (
              <button
                key={k}
                onClick={() => !revealed && place(k)}
                disabled={revealed}
                className={cn(
                  'rounded-xl border px-3 py-2 text-left text-sm transition-colors',
                  revealed ? 'border-slate-200 bg-slate-50 text-slate-500 line-through' : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50',
                )}
              >
                <InlineMarkdown>{cards[k].text}</InlineMarkdown>
              </button>
            ))}
          </div>
        </div>
      )}

      {checked && !revealed && (
        <div
          className={cn(
            'rounded-xl border p-3 text-sm flex items-center gap-2 font-bold',
            correct ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-800',
          )}
        >
          {correct ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
          {correct
            ? 'Hibátlan! Ezt a bizonyítást már össze tudod rakni – próbáld el szóban is!'
            : (prefix === 0 ? 'Már az első lépés sem stimmel.' : `Az első ${prefix} lépés jó.`) +
              (prefix < placed.length
                ? ' A piros lépés nem ide való – vedd ki (a mögötte lévőket is), és folytasd!'
                : ` Még ${n - placed.length} lépés hiányzik.`)}
        </div>
      )}

      <div className="flex flex-wrap gap-2 justify-end">
        <button onClick={reset} className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-600 flex items-center gap-1.5">
          <RotateCcw className="w-4 h-4" /> Újrakezdés
        </button>
        {!revealed && (
          <button onClick={reveal} className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-600 flex items-center gap-1.5">
            <Eye className="w-4 h-4" /> Megoldás
          </button>
        )}
        {!revealed && (
          <button
            onClick={check}
            disabled={placed.length === 0}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold disabled:opacity-40"
          >
            Ellenőrzés
          </button>
        )}
      </div>

      {(correct && checked) || revealed
        ? proof.note && (
            <div className="rounded-xl border border-purple-200 bg-purple-50 p-3 text-sm text-slate-700">
              <span className="font-black text-purple-700">Szóbelire: </span>
              <InlineMarkdown>{proof.note}</InlineMarkdown>
            </div>
          )
        : null}
    </div>
  );
}

/** A tételek a menü sorrendjében, nagy témakörönként. */
const PROOF_GROUPS = graduationBlocks
  .map((b) => ({ block: b, items: PROOFS.filter((p) => findSubtopic(p.subtopic)?.topic.block === b.id) }))
  .filter((g) => g.items.length > 0);
/** Vásárlás nélkül is kirakható: a menü első tételei. */
export const FREE_PROOF_IDS = PROOF_GROUPS.flatMap((g) => g.items.map((p) => p.id)).slice(0, FREE_PROOF_COUNT);

/** Szóbeli tételek menüpont: bizonyítás-kirakó tételválasztóval. */
export function ProofPuzzlePage({ onOpenSubtopic }: { onOpenSubtopic: (subtopicId: string) => void }) {
  const [solved, setSolved] = useState<string[]>(readSolved);
  const [activeId, setActiveId] = useState<string | undefined>(FREE_PROOF_IDS[0]);
  const ent = useEntitlements();
  const showLocks = !ent.graduation.loading && !graduationUnlocked(ent, 'emelt');
  const active = PROOFS.find((p) => p.id === activeId);

  const sub = active ? findSubtopic(active.subtopic) : undefined;
  const locked = Boolean(active) && !FREE_PROOF_IDS.includes(active.id) && (ent.graduation.loading || !graduationUnlocked(ent, 'emelt'));

  if (PROOFS.length === 0) return <div className="p-6 text-sm text-slate-600">A bizonyítás-kirakó hamarosan elkészül.</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto w-full text-left">
      <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-5 mb-5">
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
          <Puzzle className="w-5 h-5 text-sky-600" /> Bizonyítás-kirakó
        </h2>
        <p className="text-sm text-slate-600">
          Az emelt szintű szóbelin tételt kell kimondanod és bizonyítanod. Rakd sorba a bizonyítás lépéseit – vigyázz, minden
          tételnél van 1–2 csali lépés, ami nem tartozik a bizonyításhoz! Kirakva: <b>{solved.length}</b> / {PROOFS.length}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <nav className="space-y-3">
          {PROOF_GROUPS.map((g) => (
            <div key={g.block.id}>
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1 px-1">{g.block.title}</div>
              <div className="space-y-1">
                {g.items.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveId(p.id)}
                    className={cn(
                      'w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors',
                      p.id === activeId ? 'bg-sky-600 text-white' : 'text-slate-700 hover:bg-sky-50',
                    )}
                  >
                    <span className="flex-1">
                      <InlineMarkdown>{p.title}</InlineMarkdown>
                    </span>
                    {showLocks && !FREE_PROOF_IDS.includes(p.id) && <Lock className="w-3.5 h-3.5 shrink-0 opacity-60" aria-label="Fizetős tétel" />}
                    {solved.includes(p.id) && <CheckCircle2 className={cn('w-3.5 h-3.5 shrink-0', p.id === activeId ? 'text-white' : 'text-emerald-500')} />}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {active && !locked && (
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {sub && (
                <button onClick={() => onOpenSubtopic(active.subtopic)} className="text-xs font-bold text-purple-700 hover:underline">
                  {subtopicNumber(sub.topic, sub.subtopic)} {sub.subtopic.shortTitle ?? sub.subtopic.title}
                </button>
              )}
              <span className="text-[11px] font-black uppercase tracking-wide text-sky-700 bg-sky-100 rounded-full px-2 py-0.5">{active.method}</span>
            </div>
            <h3 className="text-lg font-black text-slate-800">
              <InlineMarkdown>{active.title}</InlineMarkdown>
            </h3>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-800">
              <span className="font-black">Tétel: </span>
              <InlineMarkdown>{active.statement}</InlineMarkdown>
            </div>
            <ProofBoard
              key={active.id}
              proof={active}
              onSolved={() => {
                addSolved(active.id);
                setSolved(readSolved());
              }}
            />
          </div>
        )}
        {active && locked && <GraduationGate level="emelt" free={false}>{null}</GraduationGate>}
      </div>
    </div>
  );
}
