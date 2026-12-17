import { useCallback, useEffect, useState } from 'react';
import { collection, doc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { emitResultSaved, RESULT_SAVED_EVENT } from '@/lib/resultEvents';

/**
 * Az érettségi feladatsorok próbaírásainak eredményei.
 * Mindig a böngészőben is tároljuk (localStorage), belépett diáknál a Firestore-ba is
 * (`graduation_exam_attempts/{uid}__{id}`), így eszközök között megmarad, és a tanár is látja.
 */
export type AttemptMode = 'full' | 'part1';

export interface GradExamAttempt {
  id: string;
  /** pl. „2024_maj_kozep”; saját próbaérettséginél „proba_1_kozep” */
  examKey: string;
  /** teljes feladatsor vagy csak a középszintű I. rész */
  mode: AttemptMode;
  /** Feladatonként elért pont; null: nem választott / nem írt feladat. */
  taskPoints: (number | null)[];
  taskMax: number[];
  total: number;
  max: number;
  startedAt: string | null;
  finishedAt: string;
  durationSec: number | null;
  overtime: boolean;
  /** Próbaérettséginél tételenként is (pl. „13.a”: 5), a témakörönkénti elemzéshez. */
  itemPoints?: Record<string, number>;
}

/** A folyamatban lévő próbaírás (újratöltés után folytatható). */
export interface ActiveGradSession {
  examKey: string;
  mode: AttemptMode;
  phase: 'writing' | 'grading';
  startedAt: string;
  submittedAt?: string;
  overtime?: boolean;
  draft?: (number | null)[];
  excluded?: number[];
}

const LS_KEY = 'diakzona_graduation_exam_attempts';
const SESSION_KEY = 'diakzona_graduation_exam_session';
export const GRAD_ATTEMPTS_COLLECTION = 'graduation_exam_attempts';

const read = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, v: unknown) => {
  try {
    if (v === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* privát mód */
  }
};

export const readGradSession = () => read<ActiveGradSession | null>(SESSION_KEY, null);
export const writeGradSession = (s: ActiveGradSession | null) => write(SESSION_KEY, s);
export const newAttemptId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

const byTime = (a: GradExamAttempt, b: GradExamAttempt) => a.finishedAt.localeCompare(b.finishedAt);
const readLocal = () => read<GradExamAttempt[]>(LS_KEY, []).sort(byTime);

function pushRemote(uid: string, studentName: string, a: GradExamAttempt) {
  return setDoc(doc(db, GRAD_ATTEMPTS_COLLECTION, `${uid}__${a.id}`), { ...a, userId: uid, studentName });
}

function stripOwner(d: Record<string, unknown>): GradExamAttempt {
  const { userId: _u, studentName: _n, ...rest } = d;
  return rest as unknown as GradExamAttempt;
}

export function useGradExamAttempts() {
  const { user, profile } = useAuth();
  const [attempts, setAttempts] = useState<GradExamAttempt[]>(readLocal);
  const name = profile?.full_name ?? user?.displayName ?? '';

  // Máshol (pl. a kvízben vagy a próbaérettségin) mentett eredmény: a többi nézet is azonnal frissüljön.
  useEffect(() => {
    const refresh = () => setAttempts(readLocal());
    window.addEventListener(RESULT_SAVED_EVENT, refresh);
    return () => window.removeEventListener(RESULT_SAVED_EVENT, refresh);
  }, []);

  // Belépéskor: a felhőben lévők és a helyiek egyesítése; ami csak helyben van, feltöltjük.
  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    (async () => {
      try {
        const snap = await getDocs(query(collection(db, GRAD_ATTEMPTS_COLLECTION), where('userId', '==', user.uid)));
        const remote = snap.docs.map((d) => stripOwner(d.data()));
        const ids = new Set(remote.map((a) => a.id));
        const onlyLocal = readLocal().filter((a) => !ids.has(a.id));
        await Promise.all(onlyLocal.map((a) => pushRemote(user.uid, name, a)));
        const merged = [...remote, ...onlyLocal].sort(byTime);
        write(LS_KEY, merged);
        if (!cancelled) setAttempts(merged);
      } catch (err) {
        console.warn('Érettségi próbaírások szinkronizálása sikertelen:', err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, name]);

  const save = useCallback(
    async (a: GradExamAttempt) => {
      const list = [...readLocal().filter((x) => x.id !== a.id), a].sort(byTime);
      write(LS_KEY, list);
      setAttempts(list);
      emitResultSaved({ kind: 'exam', examKey: a.examKey, total: a.total });
      if (user) {
        try {
          await pushRemote(user.uid, name, a);
        } catch (err) {
          console.warn('Érettségi próbaírás mentése a felhőbe sikertelen (helyben megvan):', err);
        }
      }
    },
    [user, name],
  );
  return { attempts, save, signedIn: !!user };
}

/** Más diákok (tanári nézet) próbaírásai: userId szerint, 30-as csomagokban (Firestore „in” korlát). */
export async function fetchGradExamAttemptsFor(uids: string[]): Promise<Record<string, GradExamAttempt[]>> {
  const out: Record<string, GradExamAttempt[]> = {};
  for (let i = 0; i < uids.length; i += 30) {
    const chunk = uids.slice(i, i + 30);
    if (chunk.length === 0) continue;
    const snap = await getDocs(query(collection(db, GRAD_ATTEMPTS_COLLECTION), where('userId', 'in', chunk)));
    snap.docs.forEach((d) => {
      const data = d.data() as { userId: string };
      (out[data.userId] ??= []).push(stripOwner(d.data()));
    });
  }
  for (const k of Object.keys(out)) out[k].sort(byTime);
  return out;
}
