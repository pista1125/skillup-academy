import { useMemo, useState } from 'react';
import { BookOpen, Brain, Calculator, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import { findSubtopic, graduationTopics, subtopicNumber } from '../registry';
import type { GradLevel } from '../types';
// Generálja: scratch/erettsegi/formulas (ágens + check.mjs), másolat ide.
import FORMULAS_JSON from './formulas.json';

/** Képletkereső-elem: benne van-e a négyjegyű függvénytáblázatokban, vagy fejben kell tudni. */
export interface FormulaItem {
  id: string;
  subtopic: string;
  name: string;
  formula?: string;
  where?: string;
  inTable: 'yes' | 'no' | 'partly';
  tip: string;
  keywords?: string;
  levels: GradLevel[];
}

export const FORMULAS = FORMULAS_JSON as FormulaItem[];

type TableFilter = 'all' | FormulaItem['inTable'];

const TABLE_INFO: Record<FormulaItem['inTable'], { label: string; cls: string }> = {
  yes: { label: 'Benne van a táblázatban', cls: 'bg-emerald-100 text-emerald-800' },
  partly: { label: 'Benne van, de…', cls: 'bg-amber-100 text-amber-800' },
  no: { label: 'Fejben kell tudni', cls: 'bg-rose-100 text-rose-800' },
};

/** Ékezet- és kisbetű-független keresőkulcs. */
export const normalizeSearch = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

/** Szavanként keres (minden szónak szerepelnie kell) a névben, kulcsszavakban, tippben és az altéma címében. */
export const searchFormulas = (items: FormulaItem[], query: string): FormulaItem[] => {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  return items.filter((it) => {
    const sub = findSubtopic(it.subtopic)?.subtopic;
    const hay = normalizeSearch([it.name, it.keywords ?? '', it.tip, it.where ?? '', sub?.title ?? ''].join(' '));
    return words.every((w) => hay.includes(w));
  });
};

const CALC_TIPS: { title: string; text: string }[] = [
  {
    title: 'Fok vagy radián?',
    text: 'Szögfüggvények előtt mindig nézd meg a kijelzőn a D/DEG (fok) vagy R/RAD (radián) jelzést. Ha a feladat fokban adja meg a szöget, fok mód kell; ha $\\pi$-vel vagy radiánban, akkor radián. Gyors próba: $\\sin 90$ fok módban $1$.',
  },
  {
    title: 'Inverz szögfüggvény: csak egy megoldás',
    text: 'A SHIFT + sin (cos, tan) gomb csak egyetlen szöget ad. Az egyenlet összes megoldását neked kell felírnod a periódussal ($+k \\cdot 360°$) és a második megoldással (pl. $180° - \\alpha$ a szinusznál).',
  },
  {
    title: 'Logaritmus tetszőleges alapon',
    text: 'Ha a gépen nincs $\\log_{\\square}$ gomb, használd az áttérést: $\\log_a b = \\dfrac{\\lg b}{\\lg a}$. A végeredményt kerekítés előtt tárold el (STO/Ans), ne a kerekített értékkel számolj tovább.',
  },
  {
    title: 'Statisztikai mód',
    text: 'STAT (SD) módban beviheted az adatokat (gyakorisággal is), és a gép kiírja az átlagot ($\\bar x$) és a szórást. Figyelj: az érettségin a $\\sigma_x$ (populációs, $n$-nel osztott) szórás kell, nem az $s_x$ ($n-1$-gyel osztott). A számolás menetét attól még le kell írnod!',
  },
  {
    title: 'Kombinatorika: nCr és nPr',
    text: 'Az $\\binom{n}{k}$ értéke az nCr gombbal számolható, a faktoriális az $x!$ gombbal. A dolgozatba a képletet is írd le (pl. $\\binom{10}{3}$), ne csak a gépből kapott számot.',
  },
  {
    title: 'Zárójelek és törtek',
    text: 'Törtvonal alatti összeget mindig zárójelezz: $\\dfrac{1}{2+3}$ helyett könnyű $1 \\div 2 + 3$-at beütni. Negatív szám hatványozásánál is: $(-2)^4 = 16$, de $-2^4 = -16$.',
  },
  {
    title: 'Kerekítés csak a végén',
    text: 'A részeredményeket a gép memóriájában tartsd, és csak a végeredményt kerekítsd a feladatban kért pontosságra. A korai kerekítés miatt eltérő végeredmény pontlevonást okozhat.',
  },
];

/** Eszköztár: függvénytáblázat-kereső + számológép-tippek. */
export function FormulaFinder({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic?: (subtopicId: string) => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<TableFilter>('all');
  const [topicId, setTopicId] = useState<string>('all');

  const levelItems = useMemo(() => FORMULAS.filter((f) => f.levels.includes(level)), [level]);
  const results = useMemo(() => {
    let r = searchFormulas(levelItems, query);
    if (filter !== 'all') r = r.filter((f) => f.inTable === filter);
    if (topicId !== 'all') r = r.filter((f) => findSubtopic(f.subtopic)?.topic.id === topicId);
    return r;
  }, [levelItems, query, filter, topicId]);

  const counts = useMemo(() => {
    const c = { yes: 0, partly: 0, no: 0 };
    for (const f of levelItems) c[f.inTable]++;
    return c;
  }, [levelItems]);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6">
        <h3 className="text-base font-black text-slate-800 flex items-center gap-2 mb-1">
          <BookOpen className="w-5 h-5 text-teal-600" /> Függvénytáblázat-kereső
        </h3>
        <p className="text-sm text-slate-600 mb-4">
          A vizsgán használhatod a négyjegyű függvénytáblázatot – de nem minden van benne. Keress rá egy képletre vagy fogalomra, és
          nézd meg, támaszkodhatsz-e a táblázatra, vagy fejben kell tudnod. A besorolás tájékoztató jellegű: a kiadások kicsit
          eltérhetnek, ezért a saját példányodat is lapozd át!
        </p>

        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <label className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="pl. koszinusztétel, szórás, kúp térfogata…"
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
            />
          </label>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
            aria-label="Témakör"
          >
            <option value="all">Minden témakör</option>
            {graduationTopics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {(['all', 'yes', 'partly', 'no'] as TableFilter[]).map((k) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-bold border transition-colors',
                filter === k ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50',
              )}
            >
              {k === 'all' ? `Mind (${levelItems.length})` : `${TABLE_INFO[k].label} (${counts[k]})`}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-500 mb-2">{results.length} találat</div>
        <div className="grid gap-2">
          {results.map((f) => {
            const sub = findSubtopic(f.subtopic);
            return (
              <div key={f.id} className="rounded-xl border border-slate-200 p-3 md:p-4">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-bold text-slate-800 text-sm flex-1 min-w-[12rem]">
                    <InlineMarkdown>{f.name}</InlineMarkdown>
                  </span>
                  <span className={cn('text-[11px] font-black rounded-full px-2 py-0.5', TABLE_INFO[f.inTable].cls)}>
                    {f.inTable === 'no' && <Brain className="w-3 h-3 inline mr-1 -mt-0.5" />}
                    {TABLE_INFO[f.inTable].label}
                  </span>
                </div>
                {f.formula && (
                  <div className="text-sm text-slate-800 my-2 overflow-x-auto">
                    <InlineMarkdown>{f.formula}</InlineMarkdown>
                  </div>
                )}
                {f.where && (
                  <div className="text-xs text-slate-500 mb-1">
                    <InlineMarkdown>{f.where}</InlineMarkdown>
                  </div>
                )}
                <div className="text-xs text-slate-700">
                  <InlineMarkdown>{f.tip}</InlineMarkdown>
                </div>
                {sub && onOpenSubtopic && (
                  <button onClick={() => onOpenSubtopic(f.subtopic)} className="mt-1.5 text-[11px] font-bold text-purple-700 hover:underline">
                    {subtopicNumber(sub.topic, sub.subtopic)} {sub.subtopic.shortTitle ?? sub.subtopic.title} →
                  </button>
                )}
              </div>
            );
          })}
          {results.length === 0 && <div className="text-sm text-slate-500 p-3">Nincs találat – próbálj rövidebb vagy más kifejezést.</div>}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6">
        <h3 className="text-base font-black text-slate-800 flex items-center gap-2 mb-3">
          <Calculator className="w-5 h-5 text-indigo-600" /> Számológép-tippek
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {CALC_TIPS.map((t) => (
            <div key={t.title} className="rounded-xl bg-indigo-50/60 border border-indigo-100 p-3">
              <div className="font-bold text-sm text-indigo-900 mb-1">{t.title}</div>
              <div className="text-xs text-slate-700">
                <InlineMarkdown>{t.text}</InlineMarkdown>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
