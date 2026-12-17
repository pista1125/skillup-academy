import { useCallback, useEffect, useState } from 'react';
import { collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { emitResultSaved, RESULT_SAVED_EVENT } from '@/lib/resultEvents';

/**
 * A felvételi feladatsorok próbaírásainak eredményei.
 * Mindig a böngészőben is tároljuk (localStorage); belépett diáknál a Firestore-ba is
 * (`admission_exam_attempts/{uid}__{id}`), így eszközök között megmarad, és a tanár is látja.
 */
export interface ExamAttempt {
  id: string;
  /** pl. „M8_2025_1” */
  examKey: string;
  /** Feladatonként elért pont (null, ha csak összpontszámot adott meg). */
  taskPoints: number[] | null;
  taskMax: number[] | null;
  total: number;
  /** ISO időpontok */
  startedAt: string | null;
  finishedAt: string;
  /** A megírás ideje másodpercben (null, ha nem időre írta). */
  durationSec: number | null;
  /** A 45 percen túl is dolgozott. */
  overtime: boolean;
}

const LS_KEY = 'diakzona_admission_exam_attempts';
const LEGACY_KEY = 'diakzona_admission_oh_scores';
const COLLECTION = 'admission_exam_attempts';
const CODE_BY_LEGACY: Record<string, string> = { M4: 'M4', M6: 'M6', M8: 'M8' };

function readLocal(): ExamAttempt[] {
  let list: ExamAttempt[] = [];
  try {
    list = JSON.parse(localStorage.getItem(LS_KEY) || '[]');
  } catch {
    list = [];
  }
  // A korábbi, csak összpontszámos önértékelés átvétele (egyszer).
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null') as Record<string, { points: number; at: string }> | null;
    if (legacy) {
      for (const [k, v] of Object.entries(legacy)) {
        const code = CODE_BY_LEGACY[k.split('_')[0]];
        if (!code || list.some((a) => a.id === `legacy_${k}`)) continue;
        list.push({ id: `legacy_${k}`, examKey: k, taskPoints: null, taskMax: null, total: v.points, startedAt: null, finishedAt: v.at, durationSec: null, overtime: false });
      }
      localStorage.setItem(LS_KEY, JSON.stringify(list));
      localStorage.removeItem(LEGACY_KEY);
    }
  } catch {
    /* privát mód */
  }
  return list;
}

function writeLocal(list: ExamAttempt[]) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
  } catch {
    /* privát mód */
  }
}

const byTime = (a: ExamAttempt, b: ExamAttempt) => a.finishedAt.localeCompare(b.finishedAt);

export function useExamAttempts() {
  const { user, profile } = useAuth();
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => readLocal().sort(byTime));
  const [synced, setSynced] = useState(false);

  // Máshol (pl. a próbafelvételin vagy a kvízben) mentett eredmény: a többi nézet, így a menü XP-je is azonnal frissüljön.
  useEffect(() => {
    const refresh = () => setAttempts(readLocal().sort(byTime));
    window.addEventListener(RESULT_SAVED_EVENT, refresh);
    return () => window.removeEventListener(RESULT_SAVED_EVENT, refresh);
  }, []);

  // Belépéskor: a felhőben lévők és a helyiek egyesítése; ami csak helyben van, feltöltjük.
  useEffect(() => {
    if (!user) {
      setSynced(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, COLLECTION), where('userId', '==', user.uid)));
        const remote = snap.docs.map((d) => {
          const { userId: _u, studentName: _n, ...rest } = d.data() as ExamAttempt & { userId: string; studentName?: string };
          return rest as ExamAttempt;
        });
        const local = readLocal();
        const ids = new Set(remote.map((a) => a.id));
        const onlyLocal = local.filter((a) => !ids.has(a.id));
        await Promise.all(onlyLocal.map((a) => pushRemote(user.uid, profile?.full_name ?? user.displayName ?? '', a)));
        const merged = [...remote, ...onlyLocal].sort(byTime);
        writeLocal(merged);
        if (!cancelled) {
          setAttempts(merged);
          setSynced(true);
        }
      } catch (err) {
        console.warn('Felvételi eredmények szinkronizálása sikertelen:', err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, profile?.full_name]);

  const addAttempt = useCallback(
    async (a: ExamAttempt) => {
      const next = [...readLocal().filter((x) => x.id !== a.id), a].sort(byTime);
      writeLocal(next);
      setAttempts(next);
      emitResultSaved({ kind: 'exam', examKey: a.examKey, total: a.total });
      if (user) {
        try {
          await pushRemote(user.uid, profile?.full_name ?? user.displayName ?? '', a);
        } catch (err) {
          console.warn('Felvételi eredmény mentése a felhőbe sikertelen (helyben megvan):', err);
        }
      }
    },
    [user, profile?.full_name],
  );

  return { attempts, addAttempt, signedIn: !!user, synced };
}

function pushRemote(uid: string, studentName: string, a: ExamAttempt) {
  return setDoc(doc(db, COLLECTION, `${uid}__${a.id}`), { ...a, userId: uid, studentName });
}

export const newAttemptId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// ─────────────────────────────────────────────────────────────
// Folyamatban lévő próbaírás (újratöltés után is folytatható)
// ─────────────────────────────────────────────────────────────

export interface ActiveSession {
  examKey: string;
  phase: 'writing' | 'grading';
  startedAt: string;
  submittedAt?: string;
  overtime?: boolean;
  draft?: (number | null)[];
  draftTotal?: number | null;
}

const SESSION_KEY = 'diakzona_admission_exam_session';

export function readSession(): ActiveSession | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

export function writeSession(s: ActiveSession | null) {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    /* privát mód */
  }
}

/** Más diákok (tanári nézet) próbaírásai: userId szerint, 30-as csomagokban (Firestore „in” korlát). */
export async function fetchExamAttemptsFor(uids: string[]): Promise<Record<string, ExamAttempt[]>> {
  const out: Record<string, ExamAttempt[]> = {};
  for (let i = 0; i < uids.length; i += 30) {
    const chunk = uids.slice(i, i + 30);
    if (chunk.length === 0) continue;
    const snap = await getDocs(query(collection(db, COLLECTION), where('userId', 'in', chunk)));
    snap.docs.forEach((d) => {
      const { userId, studentName: _n, ...rest } = d.data() as ExamAttempt & { userId: string; studentName?: string };
      (out[userId] ??= []).push(rest as ExamAttempt);
    });
  }
  for (const k of Object.keys(out)) out[k].sort(byTime);
  return out;
}
