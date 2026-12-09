import { useContext, useState, type ReactNode } from 'react';
import {
  Target,
  BookMarked,
  Sigma,
  PenLine,
  Trophy,
  XCircle,
  CheckCircle2,
  Lightbulb,
  ListChecks,
  ClipboardList,
  ChevronDown,
  Eye,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ExamType, LessonBlock, SolutionStep, isForLevel } from '../types';
import { LessonMarkdown as Md } from './LessonMarkdown';
import { ExamWordingContext } from './examWording';

interface Props<L extends string> {
  blocks: LessonBlock<L>[];
  examType: L;
  /** A „link → examples” blokk ezzel vált fület. */
  onOpenExamples?: () => void;
  /** A „link → theory” blokk ezzel vált fület. */
  onOpenTheory?: () => void;
}

/** A blokkos Tananyag / Kidolgozott feladatok megjelenítője. */
export function AdmissionLessonRenderer<L extends string = ExamType>({ blocks, examType, onOpenExamples, onOpenTheory }: Props<L>) {
  // A megjelenítés nem függ a szint típusától, ezért belül az alap (ExamType) alakkal dolgozunk.
  const visible = blocks.filter((b) => isForLevel(b.levels, examType)) as unknown as LessonBlock[];
  const sections = visible.filter((b): b is Extract<LessonBlock, { type: 'section' }> => b.type === 'section');

  let sectionNo = 0;
  let exampleNo = 0;
  let checkNo = 0;

  return (
    <div className="not-prose space-y-5">
      {sections.length > 2 && (
        <nav className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 no-pdf">
          <div className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-2">Ebben a leckében</div>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1">
            {sections.map((s, i) => (
              <li key={i}>
                <a
                  href={`#lecke-szakasz-${i + 1}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`lecke-szakasz-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-sm text-purple-800 hover:text-purple-600 hover:underline font-semibold"
                >
                  <span className="tabular-nums text-purple-400 mr-1.5">{i + 1}.</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {visible.map((block, i) => {
        switch (block.type) {
          case 'section':
            sectionNo += 1;
            return <SectionHeading key={i} no={sectionNo} title={block.title} />;
          case 'exam-focus':
            return <ExamFocus key={i} body={block.body} typicalTasks={block.typicalTasks} />;
          case 'text':
            return <Md key={i}>{block.body}</Md>;
          case 'definition':
            return (
              <Callout key={i} tone="indigo" icon={<BookMarked className="w-4 h-4" />} label="Fogalom" title={block.term}>
                <Md>{block.body}</Md>
              </Callout>
            );
          case 'rule':
            return (
              <Callout key={i} tone="purple" icon={<Sigma className="w-4 h-4" />} label="Szabály" title={block.title}>
                <Md>{block.body}</Md>
              </Callout>
            );
          case 'figure':
            return <Figure key={i} figure={block.figure} caption={block.caption} />;
          case 'example':
            exampleNo += 1;
            return <ExampleCard key={i} no={exampleNo} block={block} />;
          case 'exam-task':
            return <ExamTaskCard key={i} block={block} />;
          case 'mistake':
            return <MistakeCard key={i} block={block} />;
          case 'tip':
            return (
              <Callout key={i} tone="amber" icon={<Lightbulb className="w-4 h-4" />} label="Trükk" title={block.title}>
                <Md>{block.body}</Md>
              </Callout>
            );
          case 'check': {
            const qs = block.questions.filter((q) => isForLevel(q.levels as unknown as L[] | undefined, examType));
            if (qs.length === 0) return null;
            checkNo += 1;
            return <CheckCard key={`${i}-${examType}`} no={checkNo} questions={qs} />;
          }
          case 'summary':
            return <SummaryCard key={i} items={block.items} />;
          case 'link': {
            const go = block.target === 'examples' ? onOpenExamples : onOpenTheory;
            if (!go) return null;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  go();
                  window.scrollTo({ top: 0 });
                  document.querySelector('main')?.scrollTo({ top: 0 });
                }}
                className="no-pdf w-full text-left rounded-2xl border-2 border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/70 hover:border-indigo-300 transition p-4 flex items-center gap-3 group"
              >
                {block.target === 'examples' ? (
                  <PenLine className="w-6 h-6 text-indigo-600 shrink-0" />
                ) : (
                  <BookMarked className="w-6 h-6 text-indigo-600 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-black text-indigo-900">
                    {block.target === 'examples' ? 'Tovább a kidolgozott feladatokhoz' : 'Vissza a tananyaghoz'}
                  </div>
                  <Md className="text-sm text-indigo-900/80">{block.body}</Md>
                </div>
                <ArrowRight className="w-5 h-5 text-indigo-500 group-hover:translate-x-1 transition-transform" />
              </button>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────

function SectionHeading({ no, title }: { no: number; title: string }) {
  return (
    <h3
      id={`lecke-szakasz-${no}`}
      className="scroll-mt-24 flex items-center gap-3 pt-4 text-lg md:text-xl font-black text-slate-900"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white text-sm tabular-nums">
        {no}
      </span>
      {title}
    </h3>
  );
}

function ExamFocus({ body, typicalTasks }: { body: string; typicalTasks?: string[] }) {
  return (
    <section className="rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white p-5 shadow-md">
      <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-purple-200 mb-2">
        <Target className="w-4 h-4" /> {useContext(ExamWordingContext).focus}
      </div>
      <Md className="text-white/95 [&_strong]:text-white">{body}</Md>
      {typicalTasks && typicalTasks.length > 0 && (
        <div className="mt-3 pt-3 border-t border-white/20">
          <div className="text-xs font-bold text-purple-100 mb-1.5">Tipikus kérdések:</div>
          <ul className="space-y-1">
            {typicalTasks.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm text-white/90">
                <span className="text-purple-300">›</span>
                <Md className="text-white/90 text-sm [&_strong]:text-white">{t}</Md>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

const TONES = {
  indigo: 'border-indigo-200 bg-indigo-50/60 [--accent:theme(colors.indigo.700)]',
  purple: 'border-purple-200 bg-purple-50/60 [--accent:theme(colors.purple.700)]',
  amber: 'border-amber-200 bg-amber-50/70 [--accent:theme(colors.amber.700)]',
} as const;

function Callout({
  tone,
  icon,
  label,
  title,
  children,
}: {
  tone: keyof typeof TONES;
  icon: ReactNode;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={cn('rounded-2xl border-l-4 border p-4 md:p-5', TONES[tone])}>
      <div className="flex items-center gap-2 mb-2 text-[color:var(--accent)]">
        {icon}
        <span className="text-[10px] font-black uppercase tracking-widest opacity-80">{label}</span>
        <span className="font-bold text-sm text-slate-900">{title}</span>
      </div>
      {children}
    </section>
  );
}

function Figure({ figure, caption }: { figure: ReactNode; caption?: string }) {
  return (
    <figure className="my-2 flex flex-col items-center">
      <div className="w-full max-w-[480px] [&_svg]:w-full [&_svg]:h-auto">{figure}</div>
      {caption && (
        <figcaption className="mt-2 text-center">
          <Md className="text-xs text-slate-500 italic">{caption}</Md>
        </figcaption>
      )}
    </figure>
  );
}

const DIFF_LABEL = { 1: 'Alap', 2: 'Közepes' } as const; // a 3. szint neve a vizsgától függ (ExamWordingContext)
const DIFF_STYLE = {
  1: 'bg-emerald-100 text-emerald-800',
  2: 'bg-amber-100 text-amber-800',
  3: 'bg-rose-100 text-rose-800',
} as const;

/** Lépésenként felfedhető megoldás. */
function StepReveal({ steps, answer }: { steps: SolutionStep[]; answer: string }) {
  const [shown, setShown] = useState(0);
  const total = steps.length;
  const done = shown >= total;

  return (
    <div className="mt-4">
      {shown > 0 && (
        <ol className="space-y-2.5 mb-3">
          {steps.slice(0, shown).map((s, i) => (
            <li key={i} className="flex gap-3 animate-slide-up">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-800 text-xs font-black tabular-nums">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0 pt-0.5">
                <Md>{s.text}</Md>
                {s.figure && (
                  <div className="mt-2 max-w-[420px] [&_svg]:w-full [&_svg]:h-auto">{s.figure}</div>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {done ? (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex gap-2 items-start">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <Md className="text-emerald-950">{`**Válasz:** ${answer}`}</Md>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 no-pdf">
          <button
            type="button"
            onClick={() => setShown((n) => n + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold px-3.5 py-2 transition"
          >
            <ChevronDown className="w-4 h-4" />
            {shown === 0 ? 'Megoldás lépésenként' : `Következő lépés (${shown + 1}/${total})`}
          </button>
          <button
            type="button"
            onClick={() => setShown(total)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold px-3.5 py-2 transition"
          >
            <Eye className="w-4 h-4" /> Teljes megoldás
          </button>
        </div>
      )}
    </div>
  );
}

function ExampleCard({ no, block }: { no: number; block: Extract<LessonBlock, { type: 'example' }> }) {
  const wording = useContext(ExamWordingContext);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <PenLine className="w-4 h-4 text-purple-600" />
        <span className="text-xs font-black uppercase tracking-widest text-purple-700">{no}. kidolgozott példa</span>
        <span className="font-bold text-sm text-slate-900">· {block.title}</span>
        <span className={cn('ml-auto text-[10px] font-black px-2 py-0.5 rounded-full', DIFF_STYLE[block.difficulty])}>
          {block.difficulty === 3 ? wording.top : DIFF_LABEL[block.difficulty]}
        </span>
      </div>
      {block.basedOn && (
        <div className="-mt-1 mb-2 text-[11px] font-semibold text-slate-500">
          Elmélet: <span className="text-purple-700">{block.basedOn}</span>
        </div>
      )}
      <Md>{block.problem}</Md>
      {block.figure && (
        <div className="mt-3 mx-auto max-w-[420px] [&_svg]:w-full [&_svg]:h-auto">{block.figure}</div>
      )}
      <StepReveal steps={block.steps} answer={block.answer} />
    </section>
  );
}

function ExamTaskCard({ block }: { block: Extract<LessonBlock, { type: 'exam-task' }> }) {
  const [showScoring, setShowScoring] = useState(false);
  return (
    <section className="rounded-2xl border-2 border-indigo-300 bg-gradient-to-br from-indigo-50/70 to-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <Trophy className="w-4 h-4 text-indigo-600" />
        <span className="text-xs font-black uppercase tracking-widest text-indigo-700">{useContext(ExamWordingContext).task}</span>
        <span className="font-bold text-sm text-slate-900">· {block.title}</span>
        <span className="ml-auto text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-600 text-white">
          {block.points} pont
        </span>
      </div>
      <Md>{block.problem}</Md>
      {block.figure && (
        <div className="mt-3 mx-auto max-w-[420px] [&_svg]:w-full [&_svg]:h-auto">{block.figure}</div>
      )}
      <StepReveal steps={block.steps} answer={block.answer} />
      {block.scoring && block.scoring.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setShowScoring((v) => !v)}
            className="text-xs font-bold text-indigo-700 hover:underline inline-flex items-center gap-1"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            {showScoring ? 'Pontozás elrejtése' : 'Hogyan pontoznák a javítók?'}
          </button>
          {showScoring && (
            <ul className="mt-2 space-y-1 rounded-xl bg-white border border-indigo-100 p-3">
              {block.scoring.map((s, i) => (
                <li key={i}>
                  <Md className="text-sm">{s}</Md>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

function MistakeCard({ block }: { block: Extract<LessonBlock, { type: 'mistake' }> }) {
  return (
    <section className="rounded-2xl border border-rose-200 overflow-hidden">
      <div className="bg-rose-50 px-4 py-2.5 flex items-center gap-2">
        <XCircle className="w-4 h-4 text-rose-600" />
        <span className="text-[10px] font-black uppercase tracking-widest text-rose-700">Tipikus hiba</span>
        <span className="font-bold text-sm text-slate-900">{block.title}</span>
      </div>
      <div className="grid md:grid-cols-2">
        <div className="p-4 border-b md:border-b-0 md:border-r border-rose-100 bg-white">
          <div className="text-xs font-black text-rose-600 mb-1.5">✗ Így ne!</div>
          <Md>{block.wrong}</Md>
          <div className="mt-2 text-xs text-slate-500">
            <Md className="text-xs text-slate-600">{`**Miért rossz?** ${block.why}`}</Md>
          </div>
          {block.figure && (
            <div className="mt-3 mx-auto max-w-[320px] [&_svg]:w-full [&_svg]:h-auto">{block.figure}</div>
          )}
        </div>
        <div className="p-4 bg-emerald-50/40">
          <div className="text-xs font-black text-emerald-700 mb-1.5">✓ Helyesen</div>
          <Md>{block.right}</Md>
        </div>
      </div>
    </section>
  );
}

function CheckCard({
  no,
  questions,
}: {
  no: number;
  questions: Extract<LessonBlock, { type: 'check' }>['questions'];
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const correctCount = answers.filter((a, i) => a !== null && a === questions[i]?.correct).length;
  const answered = answers.filter((a) => a !== null).length;

  return (
    <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 no-pdf">
      <div className="flex items-center gap-2 mb-4">
        <ListChecks className="w-4 h-4 text-emerald-700" />
        <span className="text-xs font-black uppercase tracking-widest text-emerald-800">Gyors önellenőrzés {no > 1 ? no : ''}</span>
        {answered === questions.length && (
          <span className="ml-auto text-xs font-bold text-emerald-800">
            {correctCount}/{questions.length} helyes
          </span>
        )}
      </div>
      <div className="space-y-5">
        {questions.map((q, qi) => {
          const picked = answers[qi];
          return (
            <div key={qi}>
              <div className="flex gap-2">
                <span className="font-black text-emerald-700 tabular-nums">{qi + 1}.</span>
                <Md className="font-semibold text-slate-800 flex-1">{q.question}</Md>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {q.options.map((opt, oi) => {
                  const isPicked = picked === oi;
                  const isRight = oi === q.correct;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={picked !== null}
                      onClick={() => setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))}
                      className={cn(
                        'min-w-[3rem] rounded-xl border-2 px-3 py-1.5 text-sm font-semibold transition',
                        picked === null && 'border-slate-200 bg-white hover:border-emerald-400',
                        picked !== null && isRight && 'border-emerald-500 bg-emerald-100 text-emerald-900',
                        picked !== null && isPicked && !isRight && 'border-rose-400 bg-rose-50 text-rose-800',
                        picked !== null && !isPicked && !isRight && 'border-slate-100 bg-white opacity-50',
                      )}
                    >
                      <Md className="text-inherit text-sm">{opt}</Md>
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <div
                  className={cn(
                    'mt-2 rounded-xl px-3 py-2 text-sm',
                    picked === q.correct ? 'bg-emerald-100/70' : 'bg-rose-50',
                  )}
                >
                  <Md className="text-sm">{`${picked === q.correct ? '**Helyes!** ' : '**Nem egészen.** '}${q.feedback}`}</Md>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function SummaryCard({ items }: { items: string[] }) {
  return (
    <section className="rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50/40 p-5">
      <div className="flex items-center gap-2 mb-3">
        <ClipboardList className="w-4 h-4 text-purple-700" />
        <span className="text-xs font-black uppercase tracking-widest text-purple-800">Összefoglaló – ezt vidd magaddal!</span>
      </div>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0 mt-1" />
            <Md>{it}</Md>
          </li>
        ))}
      </ul>
    </section>
  );
}
