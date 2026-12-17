import { useCallback, useEffect, useState } from 'react';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import type { ExamType } from '../types';
import type { ExamAttempt } from '../archive/examResults';
import { emitResultSaved, RESULT_SAVED_EVENT } from '@/lib/resultEvents';

/**
 * A felvételi felkészítő gyakorló kvízeinek eredményei.
 * Helyben (localStorage) és belépett diáknál a Firestore-ban: `admission_progress/{uid}` – egy dokumentum diákonként,
 * benne altéma × vizsgatípus × szint szerinti rekordok. A diák profiljának „Felvételi” füle és a tanár osztálynézete
 * ebből olvas. Az XP-t nem tároljuk: az eredményekből számoljuk (computeAdmissionXp), így minden eszközön ugyanannyi.
 */
export type QuizLevel = 1 | 2 | 3;

export interface QuizRecord {
  /** legjobb eredmény %-ban */
  best: number;
  /** a legjobb próbálkozás helyes válaszainak száma */
  bestCorrect: number;
  total: number;
  /** utolsó eredmény %-ban */
  last: number;
  attempts: number;
  firstAt: string;
  lastAt: string;
  /** az utolsó próbálkozásban elrontott kérdések azonosítói („Hibáim” gyakorláshoz) */
  missed: string[];
}

export interface AdmissionProgressDoc {
  userId: string;
  studentName?: string;
  updatedAt?: string;
  quizzes: Record<string, QuizRecord>;
}

export const COLLECTION = 'admission_progress';
const LS_KEY = 'diakzona_admission_progress';
const LEGACY_BEST_KEY = 'diakzona_admission_quiz_best';

export const quizKey = (subtopicId: string, examType: ExamType, level: QuizLevel) => `${subtopicId}__${examType}__L${level}`;

export function parseQuizKey(k: string): { subtopicId: string; examType: ExamType; level: QuizLevel } | null {
  const m = k.match(/^(.+)__(9-osztaly|6-osztaly|8-osztaly)__L([123])$/);
  return m ? { subtopicId: m[1], examType: m[2] as ExamType, level: Number(m[3]) as QuizLevel } : null;
}

function readLocal(): Record<string, QuizRecord> {
  let data: Record<string, QuizRecord> = {};
  try {
    data = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
  } catch {
    data = {};
  }
  // A régi, csak „legjobb %”-ot tároló formátum átvétele (egyszer).
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_BEST_KEY) || 'null') as Record<string, number> | null;
    if (legacy) {
      const now = new Date().toISOString();
      for (const [k, pct] of Object.entries(legacy)) {
        const m = k.match(/^(.+)_(9-osztaly|6-osztaly|8-osztaly)_([123])$/);
        if (!m) continue;
        const key = quizKey(m[1], m[2] as ExamType, Number(m[3]) as QuizLevel);
        if (data[key] && data[key].best >= pct) continue;
        data[key] = { best: pct, bestCorrect: Math.round(pct / 10), total: 10, last: pct, attempts: Math.max(1, data[key]?.attempts ?? 1), firstAt: now, lastAt: now, missed: [] };
      }
      localStorage.setItem(LS_KEY, JSON.stringify(data));
      localStorage.removeItem(LEGACY_BEST_KEY);
      localStorage.removeItem('diakzona_admission_xp');
      localStorage.removeItem('diakzona_admission_completed_quizzes');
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

/** Két rekord egyesítése (különböző eszközökről): a jobb eredmény és a több próbálkozás marad. */
export function mergeRecord(a: QuizRecord | undefined, b: QuizRecord | undefined): QuizRecord {
  if (!a) return b!;
  if (!b) return a;
  const better = b.best > a.best ? b : a;
  const later = b.lastAt > a.lastAt ? b : a;
  return {
    best: better.best,
    bestCorrect: better.bestCorrect,
    total: better.total,
    last: later.last,
    attempts: Math.max(a.attempts, b.attempts),
    firstAt: a.firstAt < b.firstAt ? a.firstAt : b.firstAt,
    lastAt: later.lastAt,
    missed: later.missed ?? [],
  };
}

export const sameRecord = (a?: QuizRecord, b?: QuizRecord) => !!a && !!b && a.best === b.best && a.attempts === b.attempts && a.lastAt === b.lastAt;

// ─────────────────────────────────────────────────────────────
// XP és összesítők
// ─────────────────────────────────────────────────────────────

/**
 * Felvételi XP (csak javulásért jár, ismételgetéssel nem gyűjthető):
 *  - gyakorló kvíz: a legjobb próbálkozás minden helyes válasza 10 XP, és +20 XP, ha a szint legalább 80%-os;
 *  - próbaírás (OH) és próbafelvételi: feladatsoronként a legjobb pontszám × 2 XP.
 */
export function computeAdmissionXp(quizzes: Record<string, QuizRecord>, attempts: ExamAttempt[] = []): number {
  let xp = 0;
  for (const r of Object.values(quizzes)) xp += r.bestCorrect * 10 + (r.best >= 80 ? 20 : 0);
  const bestByExam = new Map<string, number>();
  for (const a of attempts) bestByExam.set(a.examKey, Math.max(bestByExam.get(a.examKey) ?? 0, a.total));
  for (const v of bestByExam.values()) xp += v * 2;
  return xp;
}

/** Teljesített szintek: legalább 80%. */
export const completedLevels = (quizzes: Record<string, QuizRecord>) => Object.values(quizzes).filter((r) => r.best >= 80).length;

/** Egy új próbálkozás XP-nyeresége a régi legjobbhoz képest (a kvíz végén kiírjuk). */
export function xpGain(old: QuizRecord | undefined, correct: number, total: number): number {
  const pct = Math.round((correct / total) * 100);
  const gain = Math.max(0, correct - (old?.bestCorrect ?? 0)) * 10;
  const bonus = pct >= 80 && (old?.best ?? 0) < 80 ? 20 : 0;
  return gain + bonus;
}

// ─────────────────────────────────────────────────────────────
// Hook: a bejelentkezett (vagy vendég) diák saját eredményei
// ─────────────────────────────────────────────────────────────

export function useAdmissionProgress() {
  const { user, profile } = useAuth();
  const [quizzes, setQuizzes] = useState<Record<string, QuizRecord>>(readLocal);
  const name = profile?.full_name ?? user?.displayName ?? '';

  // Máshol (pl. a próbafelvételin vagy a kvízben) mentett eredmény: a többi nézet, így a menü XP-je is azonnal frissüljön.
  useEffect(() => {
    const refresh = () => setQuizzes(readLocal());
    window.addEventListener(RESULT_SAVED_EVENT, refresh);
    return () => window.removeEventListener(RESULT_SAVED_EVENT, refresh);
  }, []);

  // Belépéskor: a felhős és a helyi adatok egyesítése, a jobbak feltöltése; utána élő követés.
  useEffect(() => {
    if (!user) return;
    const ref = doc(db, COLLECTION, user.uid);
    let unsub: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      try {
        const snap = await getDoc(ref);
        const remote = (snap.exists() ? (snap.data() as AdmissionProgressDoc).quizzes : {}) ?? {};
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
          const q = (s.data() as AdmissionProgressDoc | undefined)?.quizzes;
          if (q) {
            const next = { ...readLocal(), ...q };
            writeLocal(next);
            setQuizzes(next);
          }
        });
      } catch (err) {
        console.warn('Felvételi eredmények szinkronizálása sikertelen:', err);
      }
    })();
    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [user, name]);

  /** Egy kvízkitöltés rögzítése. Visszaadja a kapott XP-t. */
  const record = useCallback(
    (subtopicId: string, examType: ExamType, level: QuizLevel, correct: number, total: number, missed: string[]): number => {
      const key = quizKey(subtopicId, examType, level);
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
      emitResultSaved({ kind: 'admission-quiz', key, pct });
      if (user) {
        setDoc(doc(db, COLLECTION, user.uid), { userId: user.uid, studentName: name, updatedAt: now, quizzes: { [key]: rec } }, { merge: true }).catch((err) =>
          console.warn('Felvételi eredmény mentése a felhőbe sikertelen (helyben megvan):', err),
        );
      }
      return gain;
    },
    [user, name],
  );

  return { quizzes, record, signedIn: !!user };
}

/** Másik diák (tanári nézet) eredményei – egyszeri olvasás. */
export async function fetchAdmissionProgress(uid: string): Promise<AdmissionProgressDoc | null> {
  const snap = await getDoc(doc(db, COLLECTION, uid));
  return snap.exists() ? (snap.data() as AdmissionProgressDoc) : null;
}
