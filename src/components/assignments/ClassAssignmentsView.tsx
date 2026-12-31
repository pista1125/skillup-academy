import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, CheckCircle2, ChevronDown, ChevronRight, CircleDashed, ClipboardList, Loader2, Plus, Save, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useEntitlements } from '@/contexts/EntitlementsContext';
import type { TeacherClass } from '@/services/teacherClassService';
import { subscribeClassProgress, type QuizProgressRecord } from '@/services/quizProgressService';
import { gradeFromClassName } from '@/components/paywall/TeacherLicense';
import { fetchAdmissionProgress, type QuizRecord } from '@/components/math/admission/progress/admissionProgress';
import { fetchExamAttemptsFor, type ExamAttempt } from '@/components/math/admission/archive/examResults';
import type { ExamType } from '@/components/math/admission/types';
import { fetchGraduationProgress } from '@/components/math/graduation/progress/graduationProgress';
import { ALL_GRAD_LEVELS, GRAD_LEVEL_LABEL, type GradLevel } from '@/components/math/graduation/types';
import { fetchResultsForUsers, gameOf, type SpeedMathResultDoc } from '@/services/speedMathService';
import { GAME_META } from '@/components/math/games/shared/gameMeta';
import {
  assignmentStatus,
  createAssignment,
  currentPeriod,
  deleteAssignment,
  deleteTemplate,
  effectiveDue,
  isOverdue,
  itemRequirement,
  itemStatus,
  periodAt,
  recurrenceLabel,
  saveTemplate,
  subscribeClassAssignments,
  subscribeTemplates,
  windowOf,
  type Assignment,
  type AssignmentDraft,
  type AssignmentItem,
  type AssignmentTemplate,
  type Recurrence,
  type StudentResults,
} from './assignmentService';
import { ALL_EXAM_TYPES, EXAM_TYPE_LABEL, admissionQuizOptions, gradDifficultyName, graduationQuizOptions, itemUnavailable, lessonOptions, levelName, mockOptions, ohOptions } from './catalog';

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });
const cell = (s: 'done' | 'below' | 'todo') =>
  s === 'done' ? 'bg-emerald-500 text-white' : s === 'below' ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800';

/** Tanári nézet: az osztálynak kiosztott feladatok, teljesítés diákonként, új feladat kiosztása. */
export default function ClassAssignmentsView({
  currentClass,
  initialDraft,
  onDraftConsumed,
}: {
  currentClass: TeacherClass;
  /** előre kitöltött új feladat (pl. a Felvételi nézet gyenge pontjaiból) */
  initialDraft?: AssignmentDraft | null;
  onDraftConsumed?: () => void;
}) {
  const { user, profile } = useAuth();
  const students = currentClass.students ?? [];
  const [list, setList] = useState<Assignment[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(!!initialDraft);
  const [draft, setDraft] = useState<AssignmentDraft | null>(initialDraft ?? null);
  useEffect(() => {
    if (initialDraft) {
      setDraft(initialDraft);
      setEditing(true);
      onDraftConsumed?.();
    }
  }, [initialDraft]); // eslint-disable-line react-hooks/exhaustive-deps
  const [open, setOpen] = useState<string | null>(null);

  // A diákok eredményei
  const [quizProgress, setQuizProgress] = useState<QuizProgressRecord[]>([]);
  const [admission, setAdmission] = useState<Record<string, Record<string, QuizRecord>>>({});
  const [graduation, setGraduation] = useState<Record<string, Record<string, QuizRecord>>>({});
  const [attempts, setAttempts] = useState<Record<string, ExamAttempt[]>>({});
  const [games, setGames] = useState<SpeedMathResultDoc[]>([]);

  useEffect(() => {
    if (!user) return;
    return subscribeClassAssignments(user.uid, currentClass.id, setList, (e) => {
      console.warn(e);
      setError('A feladatok betöltése nem sikerült.');
    });
  }, [user, currentClass.id]);

  const ids = useMemo(() => students.map((s) => s.userId), [students]);
  useEffect(() => {
    const unsub = subscribeClassProgress(ids, setQuizProgress, (e) => console.warn(e));
    let cancelled = false;
    (async () => {
      const [adm, grad, att, gm] = await Promise.all([
        Promise.all(ids.map((id) => fetchAdmissionProgress(id).catch(() => null))),
        Promise.all(ids.map((id) => fetchGraduationProgress(id).catch(() => null))),
        fetchExamAttemptsFor(ids).catch(() => ({})),
        fetchResultsForUsers(ids).catch(() => [] as SpeedMathResultDoc[]),
      ]);
      if (cancelled) return;
      setAdmission(Object.fromEntries(ids.map((id, i) => [id, adm[i]?.quizzes ?? {}])));
      setGraduation(Object.fromEntries(ids.map((id, i) => [id, grad[i]?.quizzes ?? {}])));
      setAttempts(att);
      setGames(gm.filter((g) => gameOf(g) !== 'villam'));
    })();
    return () => {
      cancelled = true;
      unsub();
    };
  }, [ids.join(',')]); // eslint-disable-line react-hooks/exhaustive-deps

  const resultsOf = (uid: string): StudentResults => ({
    quizProgress: quizProgress.filter((q) => q.userId === uid),
    admission: admission[uid] ?? {},
    graduation: graduation[uid] ?? {},
    attempts: attempts[uid] ?? [],
    games: games.filter((g) => g.userId === uid),
  });

  if (!user) return null;
  if (error) return <div className="p-6 text-sm text-rose-600">{error}</div>;

  return (
    <div className="space-y-4 text-left">
      <div className="flex flex-wrap items-center gap-2">
        <ClipboardList className="w-5 h-5 text-indigo-600" />
        <span className="text-sm font-black text-slate-800 dark:text-slate-100">Kiosztott feladatok</span>
        <button
          onClick={() => setEditing(true)}
          disabled={students.length === 0}
          className="ml-auto inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 px-3.5 py-2 text-xs font-black text-white"
        >
          <Plus className="w-4 h-4" /> Új feladat
        </button>
      </div>

      {editing && (
        <AssignmentEditor
          key={JSON.stringify(draft)}
          currentClass={currentClass}
          draft={draft}
          resultsOf={resultsOf}
          teacherId={user.uid}
          onCancel={() => {
            setEditing(false);
            setDraft(null);
          }}
          onSave={async (draft) => {
            await createAssignment({
              ...draft,
              teacherId: user.uid,
              teacherName: profile?.full_name || user.displayName || 'Tanár',
              classId: currentClass.id,
              className: currentClass.name,
            });
            toast.success('Feladat kiosztva');
            setEditing(false);
            setDraft(null);
          }}
        />
      )}

      {!list ? (
        <div className="p-6 flex items-center gap-2 text-sm text-slate-500">
          <Loader2 className="w-4 h-4 animate-spin" /> Betöltés…
        </div>
      ) : list.length === 0 && !editing ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-500">
          Még nem osztottál ki feladatot ennek az osztálynak. Az „Új feladat” gombbal választhatsz évfolyamos leckét, felvételi kvízt, próbafelvételit, OH-feladatsort,
          érettségi kvízt vagy játékot – a diákok a profiljukban („Feladataim”) látják, és egy kattintással odajutnak.
        </div>
      ) : (
        list.map((a) => {
          const recipients = students.filter((s) => a.studentIds.includes(s.userId));
          const doneCount = recipients.filter((s) => assignmentStatus(a, resultsOf(s.userId)).state === 'done').length;
          const isOpen = open === a.id;
          return (
            <section key={a.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 overflow-hidden">
              <button onClick={() => setOpen(isOpen ? null : a.id)} className="w-full text-left px-4 py-3 flex flex-wrap items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/40">
                {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                <span className="font-black text-slate-800 dark:text-slate-100">{a.items.map((i) => i.title).join(' + ')}</span>
                {recurrenceLabel(a) && <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">🔁 {recurrenceLabel(a)}</span>}
                {effectiveDue(a) && (
                  <span className={cn('text-xs flex items-center gap-1', isOverdue(a) ? 'text-rose-600 font-bold' : 'text-slate-500')}>
                    <CalendarClock className="w-3.5 h-3.5" /> {fmtDate(effectiveDue(a)!)}
                  </span>
                )}
                <span className="ml-auto text-xs font-black px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                  {doneCount}/{recipients.length} teljesítette
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 space-y-3">
                  {a.message && <div className="text-sm text-slate-600 dark:text-slate-300 italic">„{a.message}”</div>}
                  {a.recurrence && (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="font-black text-slate-500">Alkalmak:</span>
                      {Array.from({ length: (currentPeriod(a)?.index ?? 0) + 1 }, (_, i) => {
                        const w = periodAt(a, i);
                        const n = recipients.filter((s) => assignmentStatus(a, resultsOf(s.userId), w).state === 'done').length;
                        const isCur = i === currentPeriod(a)?.index && !currentPeriod(a)?.ended;
                        return (
                          <span key={i} className={cn('rounded-md px-2 py-0.5 font-bold', isCur ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300')}>
                            {i + 1}. {fmtDate(w!.from)}: {n}/{recipients.length}
                            {isCur && ' (most)'}
                          </span>
                        );
                      })}
                    </div>
                  )}
                  <div className="overflow-x-auto">
                    <table className="text-xs w-full">
                      <thead>
                        <tr className="text-slate-500">
                          <th className="text-left py-1 pr-3 font-black">Diák</th>
                          {a.items.map((it, i) => (
                            <th key={i} className="px-1 py-1 font-black text-left max-w-[180px]" title={`${it.title} – ${itemRequirement(it)}`}>
                              <span className="line-clamp-2">{it.title}</span>
                              {itemUnavailable(it) && (
                                <span
                                  className="block text-[10px] font-black text-amber-600"
                                  title="Ennek az altémának a tananyaga átdolgozás alatt áll, a kvíze most nem érhető el: a diákok ezt a feladatot jelenleg nem tudják teljesíteni."
                                >
                                  ⚠ átdolgozás alatt
                                </span>
                              )}
                              <span className="block font-medium text-slate-400">{itemRequirement(it)}</span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {recipients.map((s) => {
                          const r = resultsOf(s.userId);
                          return (
                            <tr key={s.userId} className="border-t border-slate-100 dark:border-slate-800">
                              <td className="py-1.5 pr-3 font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">{s.name}</td>
                              {a.items.map((it, i) => {
                                const st = itemStatus(it, r, windowOf(a));
                                return (
                                  <td key={i} className="px-1 py-1">
                                    <div className={cn('rounded-md px-2 py-1 font-bold text-center', cell(st.state))}>
                                      {st.state === 'todo' ? '–' : st.result}
                                      {st.state === 'done' && ' ✓'}
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> teljesítette
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CircleDashed className="w-3.5 h-3.5 text-amber-500" /> elkezdte, a cél alatt
                    </span>
                    <span>– még nem kezdte el</span>
                    <span className="ml-auto">Kiosztva: {fmtDate(a.createdAt)}</span>
                    <button
                      onClick={async () => {
                        if (!window.confirm('Biztosan törlöd ezt a kiosztást? A diákok listájából is eltűnik.')) return;
                        await deleteAssignment(a.id);
                        toast.success('Kiosztás törölve');
                      }}
                      className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Törlés
                    </button>
                  </div>
                </div>
              )}
            </section>
          );
        })
      )}
      <p className="text-[11px] text-slate-500">
        A teljesítést a diákok elmentett eredményeiből számoljuk (a kiosztás előtt elért eredmény is számít). Évfolyamos leckéknél azok az eredmények számítanak,
        amelyeket a diák bejelentkezve, a lecke megnyitása után ért el (ez a funkció bevezetésétől működik).
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Szerkesztő
// ─────────────────────────────────────────────────────────────

type Kind = 'lesson' | 'admission-quiz' | 'mock' | 'oh' | 'graduation-quiz' | 'game';
const KIND_LABEL: Record<Kind, string> = {
  lesson: 'Évfolyamos lecke',
  'admission-quiz': 'Felvételi kvíz',
  mock: 'Próbafelvételi',
  oh: 'OH-feladatsor',
  'graduation-quiz': 'Érettségi kvíz',
  game: 'Játék',
};
type GameKind = 'kirako' | 'szamegyenes' | 'kincs';
const GAME_LEVELS: Record<GameKind, number[]> = { kirako: [2, 3, 4, 5, 6, 7, 8], szamegyenes: [2, 3, 4, 5, 6, 7, 8], kincs: [5, 6, 7, 8, 9] };
const GAME_SCORES = [0, 20, 30, 50, 80, 120];
const PCTS = [0, 60, 70, 80, 90, 100];
const POINTS = [0, 20, 25, 30, 35, 40];

function AssignmentEditor({
  currentClass,
  draft,
  resultsOf,
  teacherId,
  onCancel,
  onSave,
}: {
  currentClass: TeacherClass;
  draft: AssignmentDraft | null;
  resultsOf: (uid: string) => StudentResults;
  teacherId: string;
  onCancel: () => void;
  onSave: (d: Pick<Assignment, 'studentIds' | 'items' | 'message' | 'dueAt' | 'recurrence'>) => Promise<void>;
}) {
  const students = currentClass.students ?? [];
  const lessons = useMemo(lessonOptions, []);
  const grades = useMemo(() => [...new Map(lessons.map((l) => [l.gradeNum, l.gradeLabel])).entries()].sort((a, b) => a[0] - b[0]), [lessons]);

  const [kind, setKind] = useState<Kind>('lesson');
  const [grade, setGrade] = useState<number>(() => gradeFromClassName(currentClass.name) ?? grades[0]?.[0] ?? 5);
  const [topic, setTopic] = useState('');
  const [lessonKey, setLessonKey] = useState('');
  const [examType, setExamType] = useState<ExamType>('9-osztaly');
  const [gradLevel, setGradLevel] = useState<GradLevel>('kozep');
  const [subtopic, setSubtopic] = useState('');
  const [level, setLevel] = useState<1 | 2 | 3>(2);
  const [examKey, setExamKey] = useState('');
  const [minPct, setMinPct] = useState(80);
  const [minPoints, setMinPoints] = useState(0);
  const [game, setGame] = useState<GameKind>('kirako');
  const [gameLevel, setGameLevel] = useState<number>(() => gradeFromClassName(currentClass.name) ?? 5);
  const [minScore, setMinScore] = useState(30);
  const [items, setItems] = useState<AssignmentItem[]>(draft?.items ?? []);
  /** címzettek: mindenki / akik még nem teljesítették a kiválasztott elemeket / kézi választás */
  const [who, setWho] = useState<'all' | 'notDone' | 'pick'>(draft?.studentIds ? 'pick' : 'all');
  const [picked, setPicked] = useState<Set<string>>(new Set(draft?.studentIds ?? []));
  const [due, setDue] = useState('');
  const [message, setMessage] = useState(draft?.message ?? '');
  const [repeat, setRepeat] = useState<0 | 7 | 14>(0);
  const [occurrences, setOccurrences] = useState(4);
  const [templates, setTemplates] = useState<AssignmentTemplate[]>([]);
  useEffect(() => subscribeTemplates(teacherId, setTemplates), [teacherId]);

  // Akik a most összeállított elemeket még nem teljesítették (a kiosztás előtti eredmény is számít).
  const notDone = useMemo(
    () => students.filter((s) => items.length > 0 && assignmentStatus({ items } as Assignment, resultsOf(s.userId), null).state !== 'done').map((s) => s.userId),
    [items, students, resultsOf],
  );
  const recipients = who === 'all' ? students.map((s) => s.userId) : who === 'notDone' ? notDone : [...picked];
  const recurrence: Recurrence | undefined = repeat ? { everyDays: repeat, occurrences } : undefined;
  const [saving, setSaving] = useState(false);

  const gradeLessons = lessons.filter((l) => l.gradeNum === grade);
  const topics = [...new Set(gradeLessons.map((l) => l.topicTitle))];
  const topicLessons = gradeLessons.filter((l) => l.topicTitle === (topic || topics[0]));
  const admOpts = useMemo(() => admissionQuizOptions(examType), [examType]);
  const gradLocks = useEntitlements().graduation.paywallEnabled;
  const gradOpts = useMemo(() => graduationQuizOptions(gradLevel), [gradLevel]);
  const examOpts = kind === 'mock' ? mockOptions(examType) : ohOptions(examType);

  const add = () => {
    let it: AssignmentItem | null = null;
    if (kind === 'lesson') {
      const l = topicLessons.find((x) => x.item.lessonKey === lessonKey) ?? topicLessons[0];
      if (l) it = { ...l.item, ...(minPct ? { minPct } : {}) };
    } else if (kind === 'game') {
      const lv = GAME_LEVELS[game].includes(gameLevel) ? gameLevel : GAME_LEVELS[game][0];
      it = { kind, game, level: lv, title: `${GAME_META[game].emoji} ${GAME_META[game].title} – ${lv}. osztályos szint`, ...(minScore ? { minScore } : {}) };
    } else if (kind === 'graduation-quiz') {
      const o = gradOpts.find((x) => x.subtopicId === subtopic) ?? gradOpts[0];
      if (o)
        it = {
          kind,
          gradLevel,
          subtopicId: o.subtopicId,
          level,
          title: `${o.number} ${o.title} – ${GRAD_LEVEL_LABEL[gradLevel].toLowerCase()}, ${gradDifficultyName(level)} szint`,
          ...(minPct ? { minPct } : {}),
        };
    } else if (kind === 'admission-quiz') {
      const o = admOpts.find((x) => x.subtopicId === subtopic) ?? admOpts[0];
      if (o) it = { kind, examType, subtopicId: o.subtopicId, level, title: `${o.title} – ${levelName(level)} szint`, ...(minPct ? { minPct } : {}) };
    } else {
      const o = examOpts.find((x) => x.examKey === examKey) ?? examOpts[0];
      if (o) it = { kind, examType, examKey: o.examKey, title: o.title, ...(minPoints ? { minPoints } : {}) };
    }
    if (it) setItems((xs) => [...xs, it!]);
  };

  const select = 'rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 max-w-full';

  return (
    <section className="rounded-2xl border-2 border-indigo-200 dark:border-indigo-900 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-4">
      <div className="flex items-center gap-2">
        <span className="font-black text-slate-800 dark:text-slate-100">Új feladat – {currentClass.name}</span>
        <button onClick={onCancel} className="ml-auto p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800" aria-label="Mégse">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Sablonok */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-black text-slate-500">Sablon:</span>
        {templates.length === 0 && <span className="text-slate-400">még nincs elmentett sablonod</span>}
        {templates.map((t) => (
          <span key={t.id} className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
            <button
              onClick={() => {
                setItems(t.items);
                if (t.recurrence) {
                  setRepeat(t.recurrence.everyDays);
                  setOccurrences(t.recurrence.occurrences);
                }
              }}
              className="px-2 py-1 font-bold text-slate-700 dark:text-slate-200 hover:bg-indigo-50"
              title={t.items.map((i) => i.title).join(' + ')}
            >
              {t.name}
            </button>
            <button
              onClick={async () => {
                if (window.confirm(`Törlöd ezt a sablont: ${t.name}?`)) await deleteTemplate(t.id);
              }}
              className="px-1.5 py-1 text-slate-400 hover:text-rose-600"
              aria-label="Sablon törlése"
            >
              <X className="w-3 h-3" />
            </button>
          </span>
        ))}
        {items.length > 0 && (
          <button
            onClick={async () => {
              const name = window.prompt('A sablon neve:', items.length === 1 ? items[0].title : `${items[0].title} + ${items.length - 1}`);
              if (!name?.trim()) return;
              try {
                await saveTemplate({ teacherId, name: name.trim(), items, ...(recurrence ? { recurrence } : {}) });
                toast.success('Sablon elmentve');
              } catch (e) {
                console.warn(e);
                toast.error('A sablon mentése nem sikerült.');
              }
            }}
            className="ml-auto inline-flex items-center gap-1 rounded-lg border border-indigo-200 px-2 py-1 font-bold text-indigo-700 hover:bg-indigo-50"
          >
            <Save className="w-3.5 h-3.5" /> Mentés sablonként
          </button>
        )}
      </div>

      {/* 1. Mit */}
      <div className="space-y-2">
        <div className="text-[11px] font-black uppercase tracking-widest text-slate-500">1. Mit oszt ki?</div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(KIND_LABEL) as Kind[]).map((k) => (
            <button
              key={k}
              onClick={() => { setKind(k); setSubtopic(''); }}
              className={cn('rounded-xl border px-3 py-1.5 text-xs font-bold', kind === k ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300')}
            >
              {KIND_LABEL[k]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {kind === 'game' ? (
            <>
              <select className={select} value={game} onChange={(e) => setGame(e.target.value as GameKind)}>
                {(Object.keys(GAME_LEVELS) as GameKind[]).map((g) => (
                  <option key={g} value={g}>{GAME_META[g].title}</option>
                ))}
              </select>
              <select className={select} value={GAME_LEVELS[game].includes(gameLevel) ? gameLevel : GAME_LEVELS[game][0]} onChange={(e) => setGameLevel(Number(e.target.value))}>
                {GAME_LEVELS[game].map((l) => (
                  <option key={l} value={l}>{l}. osztályos szint</option>
                ))}
              </select>
              <select className={select} value={minScore} onChange={(e) => setMinScore(Number(e.target.value))}>
                {GAME_SCORES.map((p) => (
                  <option key={p} value={p}>{p ? `cél: legalább ${p} pont egy körben` : 'cél: egy kört lejátszani'}</option>
                ))}
              </select>
            </>
          ) : kind === 'graduation-quiz' ? (
            <>
              <select className={select} value={gradLevel} onChange={(e) => { setGradLevel(e.target.value as GradLevel); setSubtopic(''); }}>
                {ALL_GRAD_LEVELS.map((l) => (
                  <option key={l} value={l}>{GRAD_LEVEL_LABEL[l]}</option>
                ))}
              </select>
              {gradOpts.length === 0 ? (
                <span className="text-xs text-slate-500">Ezen a szinten még nincs kész érettségi kvíz.</span>
              ) : (
                <select className={select} value={gradOpts.some((o) => o.subtopicId === subtopic) ? subtopic : gradOpts[0].subtopicId} onChange={(e) => setSubtopic(e.target.value)}>
                  {[...new Set(gradOpts.map((o) => o.topicTitle))].map((tt) => (
                    <optgroup key={tt} label={tt}>
                      {gradOpts
                        .filter((o) => o.topicTitle === tt)
                        .map((o) => (
                          <option key={o.subtopicId} value={o.subtopicId}>{o.number} {o.title}</option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              )}
              <select className={select} value={level} onChange={(e) => setLevel(Number(e.target.value) as 1 | 2 | 3)}>
                {([1, 2, 3] as const).map((l) => (
                  <option key={l} value={l}>{gradDifficultyName(l)} szint</option>
                ))}
              </select>
              {gradLocks && (
                <span className="basis-full text-xs text-amber-700 dark:text-amber-400">
                  A 3–16. témakör kvízeit csak azok a diákok tudják megoldani, akik megvásárolták az érettségi felkészítőt. Az 1–2. témakör mindenkinek ingyenes.
                </span>
              )}
            </>
          ) : kind === 'lesson' ? (
            <>
              <select className={select} value={grade} onChange={(e) => { setGrade(Number(e.target.value)); setTopic(''); setLessonKey(''); }}>
                {grades.map(([n, label]) => (
                  <option key={n} value={n}>{label}</option>
                ))}
              </select>
              <select className={select} value={topic || topics[0]} onChange={(e) => { setTopic(e.target.value); setLessonKey(''); }}>
                {topics.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <select className={select} value={lessonKey || topicLessons[0]?.item.lessonKey} onChange={(e) => setLessonKey(e.target.value)}>
                {topicLessons.map((l) => (
                  <option key={l.item.lessonKey} value={l.item.lessonKey}>{l.item.title}</option>
                ))}
              </select>
            </>
          ) : (
            <>
              <select className={select} value={examType} onChange={(e) => { setExamType(e.target.value as ExamType); setSubtopic(''); setExamKey(''); }}>
                {ALL_EXAM_TYPES.map((t) => (
                  <option key={t} value={t}>{EXAM_TYPE_LABEL[t]}</option>
                ))}
              </select>
              {kind === 'admission-quiz' ? (
                <>
                  <select className={select} value={subtopic || admOpts[0]?.subtopicId} onChange={(e) => setSubtopic(e.target.value)}>
                    {[...new Set(admOpts.map((o) => o.topicTitle))].map((tt) => (
                      <optgroup key={tt} label={tt}>
                        {admOpts
                          .filter((o) => o.topicTitle === tt)
                          .map((o) => (
                            <option key={o.subtopicId} value={o.subtopicId}>
                              {o.number} {o.title}
                              {o.hasQuiz ? '' : ' (régi kvíz)'}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                  <select className={select} value={level} onChange={(e) => setLevel(Number(e.target.value) as 1 | 2 | 3)}>
                    {([1, 2, 3] as const).map((l) => (
                      <option key={l} value={l}>{levelName(l)} szint</option>
                    ))}
                  </select>
                </>
              ) : (
                <select className={select} value={examKey || examOpts[0]?.examKey} onChange={(e) => setExamKey(e.target.value)}>
                  {examOpts.map((o) => (
                    <option key={o.examKey} value={o.examKey}>{o.title}</option>
                  ))}
                </select>
              )}
            </>
          )}
          {kind === 'game' ? null : kind === 'mock' || kind === 'oh' ? (
            <select className={select} value={minPoints} onChange={(e) => setMinPoints(Number(e.target.value))}>
              {POINTS.map((p) => (
                <option key={p} value={p}>{p ? `cél: legalább ${p} pont` : 'cél: megírni'}</option>
              ))}
            </select>
          ) : (
            <select className={select} value={minPct} onChange={(e) => setMinPct(Number(e.target.value))}>
              {PCTS.map((p) => (
                <option key={p} value={p}>{p ? `cél: legalább ${p}%` : 'cél: kitölteni'}</option>
              ))}
            </select>
          )}
          <button onClick={add} className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-900 border border-indigo-300 px-3 py-1.5 text-xs font-black text-indigo-700 hover:bg-indigo-50">
            <Plus className="w-3.5 h-3.5" /> Hozzáadás
          </button>
        </div>
        {items.length > 0 && (
          <ul className="space-y-1">
            {items.map((it, i) => (
              <li key={i} className="flex items-center gap-2 text-sm rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5">
                <span className="font-bold text-slate-800 dark:text-slate-100">{it.title}</span>
                {it.kind === 'lesson' && <span className="text-xs text-slate-400">{it.subtitle}</span>}
                <span className="text-xs text-slate-500">– {itemRequirement(it)}</span>
                <button onClick={() => setItems((xs) => xs.filter((_, j) => j !== i))} className="ml-auto text-slate-400 hover:text-rose-600" aria-label="Eltávolítás">
                  <X className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 2. Kinek */}
      <div className="space-y-2">
        <div className="text-[11px] font-black uppercase tracking-widest text-slate-500">2. Kinek?</div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <label className="flex items-center gap-1.5">
            <input type="radio" checked={who === 'all'} onChange={() => setWho('all')} /> Az egész osztálynak ({students.length} fő)
          </label>
          <label className="flex items-center gap-1.5" title="A kiválasztott elemeket (a kiosztás előtti eredményeik alapján) még nem teljesítették">
            <input type="radio" checked={who === 'notDone'} onChange={() => setWho('notDone')} /> Akik még nem érték el a célt ({items.length ? notDone.length : '–'} fő)
          </label>
          <label className="flex items-center gap-1.5">
            <input type="radio" checked={who === 'pick'} onChange={() => setWho('pick')} /> Kiválasztott diákoknak
          </label>
        </div>
        {who === 'notDone' && items.length > 0 && (
          <div className="text-xs text-slate-500">
            {notDone.length === 0 ? 'Mindenki teljesítette már ezeket, nincs kinek kiosztani.' : students.filter((s) => notDone.includes(s.userId)).map((s) => s.name).join(', ')}
          </div>
        )}
        {who === 'pick' && (
          <div className="flex flex-wrap gap-1.5">
            {students.map((s) => (
              <label
                key={s.userId}
                className={cn('rounded-lg border px-2 py-1 text-xs font-bold cursor-pointer', picked.has(s.userId) ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300')}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={picked.has(s.userId)}
                  onChange={() =>
                    setPicked((p) => {
                      const n = new Set(p);
                      if (n.has(s.userId)) n.delete(s.userId);
                      else n.add(s.userId);
                      return n;
                    })
                  }
                />
                {s.name}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 3. Határidő, üzenet */}
      <div className="flex flex-wrap items-start gap-3">
        <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
          <span className="block text-[11px] font-black uppercase tracking-widest text-slate-500">3. Határidő (nem kötelező)</span>
          {repeat ? (
            <span className="block text-[11px] text-slate-500 max-w-[180px]">Ismétlődő feladatnál a határidő mindig az adott hét (két hét) vége.</span>
          ) : (
            <input type="date" value={due} onChange={(e) => setDue(e.target.value)} className={select} />
          )}
        </label>
        <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
          <span className="block text-[11px] font-black uppercase tracking-widest text-slate-500">Ismétlődés</span>
          <span className="flex gap-1.5">
            <select className={select} value={repeat} onChange={(e) => setRepeat(Number(e.target.value) as 0 | 7 | 14)}>
              <option value={0}>egyszeri</option>
              <option value={7}>hetente</option>
              <option value={14}>kéthetente</option>
            </select>
            {repeat > 0 && (
              <select className={select} value={occurrences} onChange={(e) => setOccurrences(Number(e.target.value))}>
                {[2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>{n} alkalommal</option>
                ))}
              </select>
            )}
          </span>
        </label>
        <label className="flex-1 min-w-[220px] text-xs space-y-1">
          <span className="block text-[11px] font-black uppercase tracking-widest text-slate-500">Üzenet a diákoknak (nem kötelező)</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={2}
            maxLength={300}
            placeholder="pl. Pénteken átbeszéljük!"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5 text-sm"
          />
        </label>
      </div>

      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800">
          Mégse
        </button>
        <button
          disabled={saving || items.length === 0 || recipients.length === 0}
          onClick={async () => {
            setSaving(true);
            try {
              await onSave({
                items,
                studentIds: recipients,
                message: message.trim() || undefined,
                dueAt: !repeat && due ? new Date(`${due}T23:59:59`).toISOString() : undefined,
                recurrence,
              });
            } catch (e) {
              console.warn(e);
              const denied = (e as { code?: string })?.code === 'permission-denied';
              toast.error(denied ? 'A kiosztás nem sikerült: a fiókodhoz nincs jóváhagyott tanári jogosultság.' : 'A kiosztás nem sikerült. Próbáld újra!');
            } finally {
              setSaving(false);
            }
          }}
          className="rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 px-4 py-2 text-xs font-black text-white"
        >
          {saving ? 'Mentés…' : `Kiosztás (${items.length} elem, ${recipients.length} diák)`}
        </button>
      </div>
    </section>
  );
}

