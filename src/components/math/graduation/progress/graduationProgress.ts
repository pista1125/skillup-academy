import { useCallback, useEffect, useState } from 'react';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { emitResultSaved, RESULT_SAVED_EVENT } from '@/lib/resultEvents';
import { mergeRecord, sameRecord, xpGain, type QuizRecord } from '../../admission/progress/admissionProgress';
import type { GradLevel } from '../types';
import type { GradExamAttempt } from '../archive/examResults';

/**
 * Az érettségi felkészítő gyakorló kvízeinek eredményei.
 * Helyben (localStorage) és belépett diáknál a Firestore-ban: `graduation_progress/{uid}`. Egy dokumentum tartozik
 * egy diákhoz, benne altéma × szint (közép/emelt) × nehézség szerinti rekordok. A profil „Érettségi” alfüle és a tanár
 * osztálynézete ebből olvas. A felvételi `admission_progress` mintáját követi, a rekordformátum is ugyanaz.
 */
export type { QuizRecord };
export type QuizDifficulty = 1 | 2 | 3;

export interface GraduationProgressDoc {
  userId: string;
  studentName?: string;
  updatedAt?: string;
  quizzes: Record<string, QuizRecord>;
}

export const GRAD_PROGRESS_COLLECTION = 'graduation_progress';
const LS_KEY = 'diakzona_graduation_progress';
/** az első, csak „legjobb %”-ot tároló helyi formátum (kulcs: „id|szint|nehézség”) */
const LEGACY_BEST_KEY = 'diakzona_graduation_quiz_best';

export const gradQuizKey = (subtopicId: string, level: GradLevel, diff: QuizDifficulty) => `${subtopicId}__${level}__L${diff}`;

export function parseGradQuizKey(k: string): { subtopicId: string; level: GradLevel; diff: QuizDifficulty } | null {
  const m = k.match(/^(.+)__(kozep|emelt)__L([123])$/);
  return m ? { subtopicId: m[1], level: m[2] as GradLevel, diff: Number(m[3]) as QuizDifficulty } : null;
}

function readLocal(): Record<string, QuizRecord> {
  let data: Record<string, QuizRecord> = {};
  try {
    data = JSON.parse(localStorage.getItem(LS_KEY) || '{}') ?? {};
  } catch {
    data = {};
  }
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_BEST_KEY) || 'null') as Record<string, number> | null;
    if (legacy) {
      const now = new Date().toISOString();
      for (const [k, pct] of Object.entries(legacy)) {
        const m = k.match(/^(.+)\|(kozep|emelt)\|([123])$/);
        if (!m) continue;
        const key = gradQuizKey(m[1], m[2] as GradLevel, Number(m[3]) as QuizDifficulty);
        if (data[key] && data[key].best >= pct) continue;
        data[key] = { best: pct, bestCorrect: Math.round(pct / 10), total: 10, last: pct, attempts: Math.max(1, data[key]?.attempts ?? 1), firstAt: now, lastAt: now, missed: [] };
      }
      localStorage.setItem(LS_KEY, JSON.stringify(data));
      localStorage.removeItem(LEGACY_BEST_KEY);
    }
  } catch {
    /* privát mód */
  }
  return data;
}

function writeLocal(data: Record<string, QuizRecord>) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  } catch {
    /* privát mód */
  }
}

// ─────────────────────────────────────────────────────────────
// XP és összesítők
// ─────────────────────────────────────────────────────────────

/**
 * Érettségi XP (csak javulásért jár, ismételgetéssel nem gyűjthető):
 *  - gyakorló kvíz: a legjobb próbálkozás minden helyes válasza 10 XP, és +20 XP, ha a nehézségi szint legalább 80%-os;
 *  - OH-próbaírás és próbaérettségi: feladatsoronként (és módonként) a legjobb pontszám × 1 XP.
 */
export function computeGraduationXp(quizzes: Record<string, QuizRecord>, attempts: GradExamAttempt[] = []): number {
  let xp = 0;
  for (const r of Object.values(quizzes)) xp += r.bestCorrect * 10 + (r.best >= 80 ? 20 : 0);
  const bestByExam = new Map<string, number>();
  for (const a of attempts) {
    const k = `${a.examKey}|${a.mode}`;
    bestByExam.set(k, Math.max(bestByExam.get(k) ?? 0, a.total));
  }
  for (const v of bestByExam.values()) xp += v;
  return xp;
}

/** Teljesített nehézségi szintek: legalább 80%. */
export const completedGradLevels = (quizzes: Record<string, QuizRecord>) => Object.values(quizzes).filter((r) => r.best >= 80).length;

// ─────────────────────────────────────────────────────────────
// Hook: a bejelentkezett (vagy vendég) diák saját eredményei
// ─────────────────────────────────────────────────────────────

export function useGraduationProgress() {
  const { user, profile } = useAuth();
  const [quizzes, setQuizzes] = useState<Record<string, QuizRecord>>(readLocal);
  const name = profile?.full_name ?? user?.displayName ?? '';

  // Máshol (pl. a kvízben vagy a próbaérettségin) mentett eredmény: a többi nézet is azonnal frissüljön.
  useEffect(() => {
    const refresh = () => setQuizzes(readLocal());
    window.addEventListener(RESULT_SAVED_EVENT, refresh);
    return () => window.removeEventListener(RESULT_SAVED_EVENT, refresh);
  }, []);

  // Belépéskor: a felhős és a helyi adatok egyesítése, a jobbak feltöltése; utána élő követés.
  useEffect(() => {
    if (!user) return;
    const ref = doc(db, GRAD_PROGRESS_COLLECTION, user.uid);
    let unsub: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      try {
        const snap = await getDoc(ref);
        const remote = (snap.exists() ? (snap.data() as GraduationProgressDoc).quizzes : {}) ?? {};
        const local = readLocal();
        const merged: Record<string, QuizRecord> = { ...remote };
        const upload: Record<string, QuizRecord> = {};
        for (const [k, r] of Object.entries(local)) {
          merged[k] = mergeRecord(remote[k], r);
          if (!sameRecord(merged[k], remote[k])) upload[k] = merged[k];
        }
        if (Object.keys(upload).length > 0 || !snap.exists())
          await setDoc(ref, { userId: user.uid, studentName: name, updatedAt: new Date().toISOString(), quizzes: upload }, { merge: true });
        writeLocal(merged);
        if (cancelled) return;
        setQuizzes(merged);
        unsub = onSnapshot(ref, (s) => {
          const q = (s.data() as GraduationProgressDoc | undefined)?.quizzes;
          if (q) {
            const next = { ...readLocal(), ...q };
            writeLocal(next);
            setQuizzes(next);
          }
        });
      } catch (err) {
        console.warn('Érettségi eredmények szinkronizálása sikertelen:', err);
      }
    })();
    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [user, name]);

  /** Egy kvízkitöltés rögzítése. Visszaadja a kapott XP-t és azt, hogy javult-e a legjobb eredmény. */
  const record = useCallback(
    (subtopicId: string, level: GradLevel, diff: QuizDifficulty, correct: number, total: number, missed: string[]): { gain: number; improved: boolean } => {
      const key = gradQuizKey(subtopicId, level, diff);
      const all = readLocal();
      const old = all[key];
      const pct = Math.round((correct / total) * 100);
      const now = new Date().toISOString();
      const better = !old || pct > old.best;
      const rec: QuizRecord = {
        best: better ? pct : old.best,
        bestCorrect: better ? correct : old.bestCorrect,
        total: better ? total : old.total,
        last: pct,
        attempts: (old?.attempts ?? 0) + 1,
        firstAt: old?.firstAt ?? now,
        lastAt: now,
        missed,
      };
      const gain = xpGain(old, correct, total);
      const next = { ...all, [key]: rec };
      writeLocal(next);
      setQuizzes(next);
      emitResultSaved({ kind: 'graduation-quiz', key, pct });
      if (user) {
        setDoc(doc(db, GRAD_PROGRESS_COLLECTION, user.uid), { userId: user.uid, studentName: name, updatedAt: now, quizzes: { [key]: rec } }, { merge: true }).catch((err) =>
          console.warn('Érettségi eredmény mentése a felhőbe sikertelen (helyben megvan):', err),
        );
      }
      return { gain, improved: better && !!old };
    },
    [user, name],
  );

  return { quizzes, record, signedIn: !!user };
}

/** Másik diák (tanári nézet) eredményei – egyszeri olvasás. */
export async function fetchGraduationProgress(uid: string): Promise<GraduationProgressDoc | null> {
  const snap = await getDoc(doc(db, GRAD_PROGRESS_COLLECTION, uid));
  return snap.exists() ? (snap.data() as GraduationProgressDoc) : null;
}
