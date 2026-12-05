import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { quizKey } from '@/components/math/admission/progress/admissionProgress';
import { gradQuizKey } from '@/components/math/graduation/progress/graduationProgress';
import { currentPeriod, effectiveDue, periodKey, subscribeStudentAssignments, type Assignment, type AssignmentItem } from './assignmentService';
import { RESULT_SAVED_EVENT, type ResultSaved } from '@/lib/resultEvents';

/**
 * Feladat-értesítések (2. fázis):
 *  - jelvény a felhasználói menüben: új (még nem látott) vagy 2 napon belül lejáró, nem teljesített feladatok;
 *  - naponta egyszer emlékeztető a hamarosan lejáró feladatokról;
 *  - „✓ Teljesítetted” abban a pillanatban, amikor egy eredménymentés teljesít egy kiosztott elemet.
 *
 * A menü nem tölti be a diák összes eredményét (az drága lenne minden oldalon): a teljesítettséget a „Feladataim” lista
 * jegyzi fel helyben (markDone), az új eredményekről pedig a mentések küldenek eseményt (emitResultSaved).
 */

export { emitResultSaved } from '@/lib/resultEvents';
const EVENT = RESULT_SAVED_EVENT;

// ─── helyi feljegyzések ───
const SEEN = 'diakzona_assignments_seen';
const DONE = 'diakzona_assignments_done'; // { [assignmentId]: number[] } – teljesített elemek indexei
const REMINDED = 'diakzona_assignments_reminded'; // { [assignmentId]: 'YYYY-MM-DD' }
const read = <T,>(k: string, d: T): T => {
  try {
    return JSON.parse(localStorage.getItem(k) || 'null') ?? d;
  } catch {
    return d;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* privát mód */
  }
};
const CHANGED = 'diakzona:assignments-local';
const notify = () => window.dispatchEvent(new Event(CHANGED));

export const markSeen = (ids: string[]) => {
  const s = new Set(read<string[]>(SEEN, []));
  const before = s.size;
  ids.forEach((i) => s.add(i));
  if (s.size !== before) {
    write(SEEN, [...s]);
    notify();
  }
};

/** A „Feladataim” lista hívja: az aktuálisan teljesített elemek indexei feladatonként. */
export const markDone = (byAssignment: Record<string, number[]>) => {
  const cur = read<Record<string, number[]>>(DONE, {});
  const next = { ...cur, ...byAssignment };
  if (JSON.stringify(next) !== JSON.stringify(cur)) {
    write(DONE, next);
    notify();
  }
};

const isAllDone = (a: Assignment, done: Record<string, number[]>) => (done[periodKey(a)]?.length ?? 0) >= a.items.length;

function satisfies(item: AssignmentItem, r: ResultSaved): boolean {
  switch (item.kind) {
    case 'lesson':
      return r.kind === 'lesson' && r.lessonKey === item.lessonKey && r.pct >= (item.minPct ?? 0);
    case 'admission-quiz':
      return r.kind === 'admission-quiz' && r.key === quizKey(item.subtopicId, item.examType, item.level) && r.pct >= (item.minPct ?? 0);
    case 'graduation-quiz':
      return r.kind === 'graduation-quiz' && r.key === gradQuizKey(item.subtopicId, item.gradLevel, item.level) && r.pct >= (item.minPct ?? 0);
    case 'mock':
    case 'oh':
      return r.kind === 'exam' && r.examKey === item.examKey && r.total >= (item.minPoints ?? 0);
    case 'game':
      return r.kind === 'game' && r.game === item.game && r.level === item.level && r.score >= (item.minScore ?? 0);
  }
}

const today = () => new Date().toISOString().slice(0, 10);
const soon = (a: Assignment) => {
  const d = effectiveDue(a);
  return !!d && new Date(d).getTime() - Date.now() < 2 * 24 * 3600 * 1000;
};

/** A felhasználói menü használja: jelvényszám + emlékeztetők + teljesítés-üzenetek. */
export function useAssignmentAlerts() {
  const { user } = useAuth();
  const [list, setList] = useState<Assignment[]>([]);
  const [tick, setTick] = useState(0);

  const uid = user?.uid;
  useEffect(() => {
    if (!uid) {
      setList([]);
      return;
    }
    // A lezárult ismétlődő feladatok már nem kérnek figyelmet.
    return subscribeStudentAssignments(uid, (l) => setList(l.filter((a) => !currentPeriod(a)?.ended)), () => setList([]));
  }, [uid]);

  useEffect(() => {
    const on = () => setTick((t) => t + 1);
    window.addEventListener(CHANGED, on);
    return () => window.removeEventListener(CHANGED, on);
  }, []);

  // Teljesítés-üzenet egy új eredmény mentésekor.
  useEffect(() => {
    const on = (e: Event) => {
      const r = (e as CustomEvent<ResultSaved>).detail;
      const done = read<Record<string, number[]>>(DONE, {});
      let changed = false;
      for (const a of list) {
        if (isAllDone(a, done)) continue;
        const had = new Set(done[periodKey(a)] ?? []);
        a.items.forEach((it, i) => {
          if (had.has(i) || !satisfies(it, r)) return;
          had.add(i);
          changed = true;
          const all = had.size >= a.items.length;
          toast.success(all ? `🎉 Teljesítetted ${a.teacherName} feladatát!` : `✓ Teljesítetted: ${it.title}`, {
            description: all ? (a.items.length > 1 ? `Mind a ${a.items.length} elem kész.` : it.title) : `${a.teacherName} feladata – még ${a.items.length - had.size} elem van hátra.`,
          });
        });
        done[periodKey(a)] = [...had];
      }
      if (changed) {
        write(DONE, done);
        notify();
      }
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [list]);

  // Naponta egyszer emlékeztető a 2 napon belül lejáró, nem teljesített feladatokról.
  useEffect(() => {
    if (list.length === 0) return;
    const done = read<Record<string, number[]>>(DONE, {});
    const reminded = read<Record<string, string>>(REMINDED, {});
    const due = list.filter((a) => soon(a) && !isAllDone(a, done) && reminded[periodKey(a)] !== today() && new Date(effectiveDue(a)!).getTime() > Date.now());
    if (due.length === 0) return;
    due.forEach((a) => (reminded[periodKey(a)] = today()));
    write(REMINDED, reminded);
    const first = due[0];
    toast.warning(due.length === 1 ? `Hamarosan lejár egy feladatod: ${first.items.map((i) => i.title).join(' + ')}` : `${due.length} feladatod határideje hamarosan lejár`, {
      description: `Határidő: ${new Date(effectiveDue(first)!).toLocaleDateString('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' })}`,
      action: { label: 'Feladataim', onClick: () => (window.location.href = '/profil?tab=feladatok') },
      duration: 10000,
    });
  }, [list]);

  const count = useMemo(() => {
    const seen = new Set(read<string[]>(SEEN, []));
    const done = read<Record<string, number[]>>(DONE, {});
    return list.filter((a) => !isAllDone(a, done) && (!seen.has(periodKey(a)) || soon(a))).length;
  }, [list, tick]); // eslint-disable-line react-hooks/exhaustive-deps

  const openCount = useMemo(() => {
    const done = read<Record<string, number[]>>(DONE, {});
    return list.filter((a) => !isAllDone(a, done)).length;
  }, [list, tick]); // eslint-disable-line react-hooks/exhaustive-deps

  return { count, openCount };
}
