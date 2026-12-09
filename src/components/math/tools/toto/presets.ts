/**
 * A Totó-készítő elmentett totói (kérdések, válaszok, megfejtés, beállítások).
 * Bejelentkezve a Firestore `toto_presets` gyűjteményébe kerülnek (minden gépen elérhetők),
 * bejelentkezés nélkül a böngészőbe (localStorage).
 */
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where, type Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface TotoPresetQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  randomLetters: string[];
}

export interface TotoPresetData {
  title: string;
  questions: TotoPresetQuestion[];
  solutionWord: string;
  isTopToBottom: boolean;
  groupCount: number;
}

export interface TotoPreset extends TotoPresetData {
  id: string;
  name: string;
  updatedAt: string;
}

export const TOTO_PRESET_NAME_MAX = 60;
export const TOTO_PRESET_QUESTIONS_MAX = 40;
const COLLECTION = 'toto_presets';
const LOCAL_KEY = 'dz-toto-presets-v1';
const LOCAL_EVENT = 'dz-toto-presets';

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');

/** Betöltéskor és mentés előtt: érvényes szerkezet, észszerű hosszak. */
export function cleanTotoData(raw: unknown): TotoPresetData {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const questions = (Array.isArray(r.questions) ? r.questions : [])
    .slice(0, TOTO_PRESET_QUESTIONS_MAX)
    .map((q): TotoPresetQuestion => {
      const o = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>;
      const options = Array.from({ length: 3 }, (_, i) => str(Array.isArray(o.options) ? o.options[i] : '', 300));
      const letters = Array.from({ length: 3 }, (_, i) => str(Array.isArray(o.randomLetters) ? o.randomLetters[i] : '', 2) || 'A');
      const c = Number(o.correctAnswerIndex);
      return { question: str(o.question, 600), options, correctAnswerIndex: c === 1 || c === 2 ? c : 0, randomLetters: letters };
    });
  const g = Math.round(Number(r.groupCount));
  return {
    title: str(r.title, 120),
    questions,
    solutionWord: str(r.solutionWord, 60),
    isTopToBottom: typeof r.isTopToBottom === 'boolean' ? r.isTopToBottom : true,
    groupCount: g >= 1 && g <= 4 ? g : 2,
  };
}

const byName = (a: TotoPreset, b: TotoPreset) => a.name.localeCompare(b.name, 'hu');

function toPreset(id: string, d: Record<string, unknown>): TotoPreset {
  return {
    id,
    name: typeof d.name === 'string' ? d.name : 'Névtelen',
    updatedAt: typeof d.updatedAt === 'string' ? d.updatedAt : '',
    ...cleanTotoData(d),
  };
}

function readLocal(): Record<string, unknown>[] {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function writeLocal(list: Record<string, unknown>[]) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(LOCAL_EVENT));
}

/** A felhasználó mentett totói, név szerint rendezve; változáskor újra hívja `cb`-t. */
export function subscribeTotoPresets(uid: string | null, cb: (list: TotoPreset[]) => void): Unsubscribe {
  if (!uid) {
    const emit = () => cb(readLocal().map((d) => toPreset(String(d.id), d)).sort(byName));
    emit();
    window.addEventListener(LOCAL_EVENT, emit);
    window.addEventListener('storage', emit);
    return () => {
      window.removeEventListener(LOCAL_EVENT, emit);
      window.removeEventListener('storage', emit);
    };
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('ownerUid', '==', uid)),
    (snap) => cb(snap.docs.map((d) => toPreset(d.id, d.data())).sort(byName)),
    (err) => {
      console.error('Mentett totók betöltése:', err);
      cb([]);
    },
  );
}

/** Mentés: ha `id` adott, azt írja felül, különben újat hoz létre. Visszaadja az azonosítót. */
export async function saveTotoPreset(uid: string | null, p: { id?: string; name: string; data: TotoPresetData }): Promise<string> {
  const data = {
    name: p.name.trim().slice(0, TOTO_PRESET_NAME_MAX) || 'Névtelen',
    ...cleanTotoData(p.data),
    updatedAt: new Date().toISOString(),
  };
  if (!uid) {
    const list = readLocal();
    const id = p.id ?? `local-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    const i = list.findIndex((d) => d.id === id);
    if (i >= 0) list[i] = { id, ...data };
    else list.push({ id, ...data });
    writeLocal(list);
    return id;
  }
  if (p.id) {
    await updateDoc(doc(db, COLLECTION, p.id), data);
    return p.id;
  }
  const ref = await addDoc(collection(db, COLLECTION), { ...data, ownerUid: uid });
  return ref.id;
}

export async function deleteTotoPreset(uid: string | null, id: string): Promise<void> {
  if (!uid) {
    writeLocal(readLocal().filter((d) => d.id !== id));
    return;
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
