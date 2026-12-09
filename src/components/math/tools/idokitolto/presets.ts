/**
 * Az Időkitöltő elmentett összeállításai (kijelölt típusok + beállítások + seed).
 * Bejelentkezve a Firestore `worksheet_presets` gyűjteményébe kerülnek (minden gépen elérhetők),
 * bejelentkezés nélkül a böngészőbe (localStorage).
 */
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where, type Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { TYPE_BY_ID } from './engine/catalog';
import type { Density } from './render/layout';

export interface PresetSettings {
  title: string;
  selected: string[];
  mode: 'auto' | 'manual';
  counts: Record<string, number>;
  density: Density;
  grouped: boolean;
  withKey: boolean;
  variants: boolean;
}

export interface Preset {
  id: string;
  name: string;
  settings: PresetSettings;
  /** A feladatok számait meghatározó seed: betöltve ugyanaz a lap jön elő. */
  seed: number;
  updatedAt: string;
}

export const PRESET_NAME_MAX = 60;
export const PRESET_TYPES_MAX = 400;
const COLLECTION = 'worksheet_presets';
const TOOL = 'idokitolto';
const LOCAL_KEY = 'dz-idokitolto-presets-v1';
const LOCAL_EVENT = 'dz-idokitolto-presets';

const DENSITY: Density[] = ['laza', 'normal', 'suru'];

/** Betöltéskor és mentés előtt: csak ismert típusok, érvényes értékek. */
export function cleanSettings(raw: unknown, fallback: PresetSettings): PresetSettings {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<PresetSettings>;
  const selected = (Array.isArray(r.selected) ? r.selected : []).filter((id): id is string => typeof id === 'string' && !!TYPE_BY_ID[id]);
  const counts: Record<string, number> = {};
  if (r.counts && typeof r.counts === 'object') {
    for (const [id, n] of Object.entries(r.counts)) {
      if (TYPE_BY_ID[id] && Number.isFinite(n)) counts[id] = Math.min(60, Math.max(1, Math.round(n)));
    }
  }
  return {
    title: typeof r.title === 'string' ? r.title.slice(0, 48) : fallback.title,
    selected: [...new Set(selected)].slice(0, PRESET_TYPES_MAX),
    mode: r.mode === 'manual' ? 'manual' : 'auto',
    counts,
    density: DENSITY.includes(r.density as Density) ? (r.density as Density) : fallback.density,
    grouped: typeof r.grouped === 'boolean' ? r.grouped : fallback.grouped,
    withKey: typeof r.withKey === 'boolean' ? r.withKey : fallback.withKey,
    variants: typeof r.variants === 'boolean' ? r.variants : fallback.variants,
  };
}

const byName = (a: Preset, b: Preset) => a.name.localeCompare(b.name, 'hu');

function toPreset(id: string, data: Record<string, unknown>, fallback: PresetSettings): Preset {
  return {
    id,
    name: typeof data.name === 'string' ? data.name : 'Névtelen',
    settings: cleanSettings(data.settings, fallback),
    seed: typeof data.seed === 'number' ? data.seed : 1,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : '',
  };
}

// ── Böngésző (bejelentkezés nélkül) ──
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

/** A felhasználó mentett összeállításai, név szerint rendezve; változáskor újra hívja `cb`-t. */
export function subscribePresets(uid: string | null, fallback: PresetSettings, cb: (list: Preset[]) => void): Unsubscribe {
  if (!uid) {
    const emit = () => cb(readLocal().map((d) => toPreset(String(d.id), d, fallback)).sort(byName));
    emit();
    window.addEventListener(LOCAL_EVENT, emit);
    window.addEventListener('storage', emit);
    return () => {
      window.removeEventListener(LOCAL_EVENT, emit);
      window.removeEventListener('storage', emit);
    };
  }
  return onSnapshot(
    query(collection(db, COLLECTION), where('ownerUid', '==', uid), where('tool', '==', TOOL)),
    (snap) => cb(snap.docs.map((d) => toPreset(d.id, d.data(), fallback)).sort(byName)),
    (err) => {
      console.error('Mentett összeállítások betöltése:', err);
      cb([]);
    },
  );
}

/** Mentés: ha `id` adott, azt írja felül, különben újat hoz létre. Visszaadja az azonosítót. */
export async function savePreset(
  uid: string | null,
  p: { id?: string; name: string; settings: PresetSettings; seed: number },
  fallback: PresetSettings,
): Promise<string> {
  const data = {
    name: p.name.trim().slice(0, PRESET_NAME_MAX) || 'Névtelen',
    settings: cleanSettings(p.settings, fallback),
    seed: Math.floor(p.seed),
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
  const ref = await addDoc(collection(db, COLLECTION), { ...data, ownerUid: uid, tool: TOOL });
  return ref.id;
}

export async function deletePreset(uid: string | null, id: string): Promise<void> {
  if (!uid) {
    writeLocal(readLocal().filter((d) => d.id !== id));
    return;
  }
  await deleteDoc(doc(db, COLLECTION, id));
}
