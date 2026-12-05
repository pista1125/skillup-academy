import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarClock, CheckCircle2, CircleDashed, ClipboardList, ExternalLink, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { subscribeUserProgress, type QuizProgressRecord } from '@/services/quizProgressService';
import { useAdmissionProgress } from '@/components/math/admission/progress/admissionProgress';
import { useExamAttempts } from '@/components/math/admission/archive/examResults';
import { useGraduationProgress } from '@/components/math/graduation/progress/graduationProgress';
import { fetchResultsForUsers, gameOf, type SpeedMathResultDoc } from '@/services/speedMathService';
import { RESULT_SAVED_EVENT } from '@/lib/resultEvents';
import { markDone, markSeen } from './assignmentAlerts';
import { assignmentStatus, effectiveDue, isOverdue, itemLink, itemRequirement, itemStatus, periodKey, recurrenceLabel, subscribeStudentAssignments, windowOf, type Assignment, type StudentResults } from './assignmentService';
import { itemUnavailable } from './catalog';

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'short' });

/** A diák kiosztott feladatai (profil → Aktivitásaim → Feladataim). */
export default function StudentAssignments() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [list, setList] = useState<Assignment[] | null>(null);
  const [error, setError] = useState(false);
  const [progress, setProgress] = useState<QuizProgressRecord[]>([]);
  const { quizzes } = useAdmissionProgress();
  const { attempts } = useExamAttempts();
  const { quizzes: graduation } = useGraduationProgress();
  const [showDone, setShowDone] = useState(false);
  const [games, setGames] = useState<SpeedMathResultDoc[]>([]);

  // játék-eredmények (kiosztott Számkirakó / Számegyenes-futam / Kincsvadászat); új mentéskor frissül
  useEffect(() => {
    if (!user) return;
    let alive = true;
    const load = () =>
      fetchResultsForUsers([user.uid])
        .then((r) => alive && setGames(r.filter((g) => gameOf(g) !== 'villam')))
        .catch(() => undefined);
    load();
    window.addEventListener(RESULT_SAVED_EVENT, load);
    return () => {
      alive = false;
      window.removeEventListener(RESULT_SAVED_EVENT, load);
    };
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const u1 = subscribeStudentAssignments(user.uid, setList, () => setError(true));
    const u2 = subscribeUserProgress(user.uid, (m) => setProgress(Object.values(m)));
    return () => {
      u1();
      u2();
    };
  }, [user]);

  const results: StudentResults = useMemo(() => ({ quizProgress: progress, admission: quizzes, graduation, attempts, games }), [progress, quizzes, graduation, attempts, games]);
  const withStatus = (list ?? []).map((a) => ({ a, st: assignmentStatus(a, results) }));

  // A menü jelvényéhez: amit itt látott, az már nem „új”, és feljegyezzük, mi teljesült.
  useEffect(() => {
    if (!list) return;
    markSeen(list.map(periodKey));
    markDone(Object.fromEntries(list.map((a) => [periodKey(a), a.items.flatMap((it, i) => (itemStatus(it, results, windowOf(a)).state === 'done' ? [i] : []))])));
  }, [list, results]);
  const open = withStatus.filter((x) => x.st.state !== 'done');
  const done = withStatus.filter((x) => x.st.state === 'done');

  if (!user) return <div className="p-6 text-sm text-slate-500">A feladataid megtekintéséhez jelentkezz be.</div>;
  if (error) return <div className="p-6 text-sm text-rose-600">A feladatok betöltése nem sikerült.</div>;
  if (!list) return <div className="p-6 text-sm text-slate-500">Betöltés…</div>;

  const card = ({ a, st }: (typeof withStatus)[number]) => (
    <section
      key={a.id}
      className={cn(
        'rounded-2xl border bg-white dark:bg-slate-900/50 p-4 space-y-3',
        st.state === 'done' ? 'border-emerald-200 dark:border-emerald-900' : isOverdue(a) ? 'border-rose-300 dark:border-rose-900' : 'border-slate-200 dark:border-slate-800',
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <ClipboardList className="w-4 h-4 text-indigo-600" />
        <span className="font-black text-slate-800 dark:text-slate-100">{a.items.length === 1 ? a.items[0].title : `${a.items.length} feladat`}</span>
        <span className="text-xs text-slate-500">
          • {a.teacherName} • {a.className}
        </span>
        <span
          className={cn(
            'ml-auto text-[11px] font-black px-2 py-0.5 rounded-full',
            st.state === 'done' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800',
          )}
        >
          {st.done}/{st.total} kész
        </span>
      </div>
      {recurrenceLabel(a) && <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">🔁 {recurrenceLabel(a)}</div>}
      {effectiveDue(a) && (
        <div className={cn('text-xs flex items-center gap-1.5', isOverdue(a) && st.state !== 'done' ? 'text-rose-600 font-bold' : 'text-slate-500')}>
          <CalendarClock className="w-3.5 h-3.5" /> Határidő: {fmtDate(effectiveDue(a)!)}
          {isOverdue(a) && st.state !== 'done' && ' – lejárt'}
        </div>
      )}
      {a.message && (
        <div className="text-sm text-slate-700 dark:text-slate-300 flex gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 p-2.5">
          <MessageSquare className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" /> {a.message}
        </div>
      )}
      <div className="space-y-2">
        {a.items.map((it, i) => {
          const s = itemStatus(it, results, windowOf(a));
          return (
            <div key={i} className="flex flex-wrap items-center gap-2 text-sm">
              {s.state === 'done' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <CircleDashed className={cn('w-4 h-4', s.state === 'below' ? 'text-amber-500' : 'text-slate-400')} />
              )}
              <span className="font-bold text-slate-800 dark:text-slate-100">{it.title}</span>
              {it.kind === 'lesson' && it.subtitle && <span className="text-xs text-slate-400">{it.subtitle}</span>}
              <span className="text-xs text-slate-500">– cél: {itemRequirement(it)}</span>
              {s.result && <span className={cn('text-xs font-black', s.state === 'done' ? 'text-emerald-700' : 'text-amber-600')}>(eddig: {s.result})</span>}
              {itemUnavailable(it) && s.state !== 'done' ? (
                <span
                  className="ml-auto rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-700"
                  title="Ennek az altémának a tananyaga átdolgozás alatt áll, a kvíze most nem érhető el. Szólj a tanárodnak!"
                >
                  Átdolgozás alatt
                </span>
              ) : (
                <button
                  onClick={() => navigate(itemLink(it))}
                  className="ml-auto inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-xs font-black text-white"
                >
                  Megnyitás <ExternalLink className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="space-y-4">
      {open.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-500">
          Nincs teljesítésre váró feladatod. 🎉 Ha a tanárod kioszt valamit, itt jelenik meg, és egy kattintással odajutsz.
        </div>
      ) : (
        open.map(card)
      )}
      {done.length > 0 && (
        <div>
          <button onClick={() => setShowDone((v) => !v)} className="text-xs font-bold text-slate-500 hover:text-indigo-600">
            {showDone ? '▾' : '▸'} Teljesített feladatok ({done.length})
          </button>
          {showDone && <div className="mt-3 space-y-3">{done.map(card)}</div>}
        </div>
      )}
      <p className="text-[11px] text-slate-400">
        A teljesítést a rendszer az elmentett eredményeidből számolja – nem kell beküldened semmit. Az évfolyamos leckéknél azok az eredmények számítanak,
        amelyeket a lecke megnyitása után, bejelentkezve értél el.
      </p>
    </div>
  );
}
