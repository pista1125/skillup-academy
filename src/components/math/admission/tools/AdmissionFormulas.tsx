import { useMemo, useState } from 'react';
import { BookOpen, Eye, EyeOff, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../lesson/LessonMarkdown';
import { normalizeSearch } from '../../shared/prep/normalizeSearch';
import { topicsForLevel } from '../examFormat';
import { subtopicInfo, subtopicLabel } from '../subtopicIndex';
import type { ExamType } from '../types';
import { ADMISSION_FORMULAS, type AdmissionFormula } from './formulas';

/** Szavanként keres: minden szónak szerepelnie kell a névben, a szabályban, a kulcsszavakban vagy az altéma címében. */
export const searchAdmissionFormulas = (items: AdmissionFormula[], query: string): AdmissionFormula[] => {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return items;
  return items.filter((it) => {
    const hay = normalizeSearch([it.name, it.rule, it.keywords, subtopicInfo(it.subtopic)?.sub.title ?? ''].join(' '));
    return words.every((w) => hay.includes(w));
  });
};

/** Képlettár: a szint képletei és szabályai témakörönként, kereséssel és letakarós önellenőrzéssel. */
export function AdmissionFormulas({ level, onOpenSubtopic }: { level: ExamType; onOpenSubtopic: (subtopicId: string) => void }) {
  const [query, setQuery] = useState('');
  const [topicId, setTopicId] = useState('all');
  const [covered, setCovered] = useState(false);
  const [open, setOpen] = useState<string[]>([]);
  const large = level === '8-osztaly';

  const items = useMemo(() => ADMISSION_FORMULAS.filter((f) => f.levels.includes(level)), [level]);
  const topics = useMemo(() => topicsForLevel(level), [level]);
  const results = useMemo(() => searchAdmissionFormulas(items, query), [items, query]);
  const groups = topics
    .filter(({ topic }) => topicId === 'all' || topic.id === topicId)
    .map(({ topic }) => ({ topic, list: results.filter((f) => subtopicInfo(f.subtopic)?.topic.id === topic.id) }))
    .filter((g) => g.list.length > 0);
  const count = groups.reduce((n, g) => n + g.list.length, 0);

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-5 text-left">
      <section className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-white p-5 md:p-6">
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
          <BookOpen className="w-5 h-5 text-teal-600" /> Képlettár
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Az írásbelin nem használhatsz képletgyűjteményt, ezeket fejben kell tudnod. Kapcsold be a letakarást, mondd ki magadban a szabályt,
          aztán bökj a kártyára, és ellenőrizd!
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Keresés a képlettárban"
              placeholder={large ? 'pl. kerület, kerekítés, törtrész…' : 'pl. kerület, százalék, oszthatóság…'}
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-300"
            />
          </label>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="max-w-full sm:max-w-[16rem] rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white"
            aria-label="Témakör"
          >
            <option value="all">Minden témakör</option>
            {topics.map(({ topic }) => (
              <option key={topic.id} value={topic.id}>
                {topic.title}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setCovered((c) => !c);
              setOpen([]);
            }}
            aria-pressed={covered}
            className={cn(
              'shrink-0 inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition-colors',
              covered ? 'bg-teal-600 border-teal-600 text-white hover:bg-teal-700' : 'bg-white border-teal-300 text-teal-800 hover:bg-teal-50',
            )}
          >
            {covered ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {covered ? 'Mutasd mind' : 'Takard le'}
          </button>
        </div>
        <div className="text-xs font-bold text-slate-500 mt-3">{count} képlet és szabály</div>
      </section>

      {groups.map(({ topic, list }) => (
        <section key={topic.id}>
          <h3 className="font-black text-slate-800 mb-2 flex items-center gap-2">
            <span>{topic.icon}</span> {topic.title}
          </h3>
          <div className="grid gap-2.5 md:grid-cols-2">
            {list.map((f) => {
              const hidden = covered && !open.includes(f.id);
              return (
                <div key={f.id} className="rounded-xl border border-slate-200 bg-white shadow-sm p-4 flex flex-col">
                  <div className="font-bold text-slate-800 text-sm mb-2">
                    <InlineMarkdown>{f.name}</InlineMarkdown>
                  </div>
                  {hidden ? (
                    <button
                      onClick={() => setOpen((o) => [...o, f.id])}
                      className="flex-1 min-h-[4rem] rounded-lg border-2 border-dashed border-teal-300 bg-teal-50/60 text-teal-800 text-sm font-bold hover:bg-teal-100"
                    >
                      Mutasd!
                    </button>
                  ) : (
                    <>
                      <div className={cn('rounded-lg bg-teal-50/70 border border-teal-100 px-3 py-2 text-slate-800 overflow-x-auto', large ? 'text-base' : 'text-sm')}>
                        <InlineMarkdown>{f.rule}</InlineMarkdown>
                      </div>
                      <div className={cn('text-slate-600 mt-2 overflow-x-auto [&>span]:inline', large ? 'text-sm' : 'text-[13px]')}>
                        <b className="text-slate-700">Példa:</b> <InlineMarkdown>{f.example}</InlineMarkdown>
                      </div>
                    </>
                  )}
                  <button
                    onClick={() => onOpenSubtopic(f.subtopic)}
                    className="mt-auto pt-2 self-start text-left text-[11px] font-bold text-purple-700 hover:underline"
                  >
                    {subtopicLabel(f.subtopic)} →
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
      {count === 0 && <div className="text-sm text-slate-500 p-3">Nincs találat. Próbálj rövidebb vagy más kifejezést!</div>}
    </div>
  );
}
