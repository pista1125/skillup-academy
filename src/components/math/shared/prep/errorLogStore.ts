import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Hibanapló-tár a felkészítőkhöz (érettségi, felvételi): az elrontott kvíz- és villámteszt-kérdések, valamint
 * a próbaírások pontvesztéses feladatai. Egy kérdés akkor kerül a „kijavítva” közé, ha egymás után kétszer jól oldották meg.
 * Helyben (localStorage) és belépett diáknál a Firestore-ban is: `{collection}/{uid}` (entries térkép).
 * Összefésüléskor bejegyzésenként a későbbi `updatedAt` nyer (useErrorLogSync).
 *
 * Azonosítók:
 *   quiz:{altéma}:{kérdés-id}  – gyakorló kvíz kérdése
 *   oh:{vizsga}#{feladat}       – OH-feladatsor rövid kérdése (villámteszt)
 *   task:{vizsga}#{n}           – próbaírás feladata, ahol pontot vesztett
 */
export interface ErrorEntry<L extends string = string> {
  id: string;
  level: L;
  subtopic: string;
  addedAt: string;
  lastWrongAt: string;
  wrongCount: number;
  /** egymás utáni helyes megoldások száma a legutóbbi hiba óta */
  streak: number;
  resolvedAt?: string;
  /** a diák törölte: rejtve marad (hogy a felhős kvízadatokból ne kerüljön vissza), amíg újra el nem rontja */
  dismissed?: boolean;
  /** utolsó módosítás (a felhős összefésüléshez) */
  updatedAt?: string;
}

export interface AnswerOutcome {
  id: string;
  subtopic: string;
  correct: boolean;
}

export const RESOLVE_STREAK = 2;

const stamp = (e: ErrorEntry) => e.updatedAt ?? e.resolvedAt ?? e.lastWrongAt;

/** Két napló összefésülése: bejegyzésenként a később módosított marad. */
export function mergeErrorLogs<L extends string>(a: Record<string, ErrorEntry<L>>, b: Record<string, ErrorEntry<L>>): Record<string, ErrorEntry<L>> {
  const out = { ...a };
  for (const [k, e] of Object.entries(b)) if (!out[k] || stamp(e) > stamp(out[k])) out[k] = e;
  return out;
}

export function createErrorLog<L extends string>({ storageKey, event, collection }: { storageKey: string; event: string; collection: string }) {
  function readErrorLog(): Record<string, ErrorEntry<L>> {
    try {
      return JSON.parse(localStorage.getItem(storageKey) ?? '{}');
    } catch {
      return {};
    }
  }

  function writeErrorLog(log: Record<string, ErrorEntry<L>>) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(log));
    } catch {
      /* privát mód */
    }
    window.dispatchEvent(new Event(event));
  }

  const entryKey = (level: L, id: string) => `${level}|${id}`;

  /** Megoldások rögzítése: a hibás bekerül (vagy újra nyitott lesz), a helyes a meglévő bejegyzés sorozatát növeli. */
  function logAnswers(level: L, outcomes: AnswerOutcome[]) {
    const log = readErrorLog();
    const now = new Date().toISOString();
    let changed = false;
    for (const o of outcomes) {
      const k = entryKey(level, o.id);
      const e = log[k];
      if (!o.correct) {
        log[k] = {
          id: o.id,
          level,
          subtopic: o.subtopic,
          addedAt: e?.addedAt ?? now,
          lastWrongAt: now,
          wrongCount: (e?.wrongCount ?? 0) + 1,
          streak: 0,
          updatedAt: now,
        };
        changed = true;
      } else if (e && !e.resolvedAt) {
        const streak = e.streak + 1;
        log[k] = { ...e, streak, updatedAt: now, ...(streak >= RESOLVE_STREAK ? { resolvedAt: now } : {}) };
        changed = true;
      }
    }
    if (changed) writeErrorLog(log);
  }

  /** Kézi lezárás (pl. „Megoldottam újra” egy vizsgafeladatnál) vagy törlés. */
  function resolveEntry(level: L, id: string) {
    const log = readErrorLog();
    const k = entryKey(level, id);
    if (!log[k]) return;
    const now = new Date().toISOString();
    log[k] = { ...log[k], resolvedAt: now, updatedAt: now };
    writeErrorLog(log);
  }
  function removeEntry(level: L, id: string) {
    const log = readErrorLog();
    const k = entryKey(level, id);
    if (!log[k]) return;
    const now = new Date().toISOString();
    log[k] = { ...log[k], dismissed: true, resolvedAt: log[k].resolvedAt ?? now, updatedAt: now };
    writeErrorLog(log);
  }

  /** Hiányzó bejegyzések pótlása (pl. a felhőből érkező kvízhibák, próbaírások): a már meglévőket nem bántja. */
  function seedEntries(level: L, items: { id: string; subtopic: string; at: string }[]) {
    const log = readErrorLog();
    let changed = false;
    for (const it of items) {
      const k = entryKey(level, it.id);
      if (log[k]) continue;
      log[k] = { id: it.id, level, subtopic: it.subtopic, addedAt: it.at, lastWrongAt: it.at, wrongCount: 1, streak: 0, updatedAt: it.at };
      changed = true;
    }
    if (changed) writeErrorLog(log);
  }

  /** Az adott szint bejegyzései, élő frissítéssel. */
  function useErrorLog(level: L): ErrorEntry<L>[] {
    const pick = () => Object.values(readErrorLog()).filter((e) => e.level === level && !e.dismissed);
    const [entries, setEntries] = useState<ErrorEntry<L>[]>(pick);
    useEffect(() => {
      setEntries(pick());
      const on = () => setEntries(pick());
      window.addEventListener(event, on);
      window.addEventListener('storage', on);
      return () => {
        window.removeEventListener(event, on);
        window.removeEventListener('storage', on);
      };
    }, [level]); // eslint-disable-line react-hooks/exhaustive-deps
    return entries;
  }

  /**
   * Belépett diáknál: belépéskor összefésüli a helyi és a felhős naplót, utána minden helyi változást
   * (kis késleltetéssel) feltölt. Az érettségi felkészítő gyökerében kell használni.
   */
  function useErrorLogSync() {
    const { user } = useAuth();
    useEffect(() => {
      if (!user) return;
      const ref = doc(db, collection, user.uid);
      let timer: number | undefined;
      let ready = false;
      const push = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          setDoc(ref, { userId: user.uid, updatedAt: new Date().toISOString(), entries: readErrorLog() }, { merge: true }).catch((err) =>
            console.warn('A hibanapló mentése a felhőbe sikertelen (helyben megvan):', err),
          );
        }, 1500);
      };
      const onChange = () => ready && push();
      window.addEventListener(event, onChange);
      (async () => {
        try {
          const snap = await getDoc(ref);
          const remote = (snap.data()?.entries ?? {}) as Record<string, ErrorEntry<L>>;
          const local = readErrorLog();
          const merged = mergeErrorLogs(remote, local);
          ready = true;
          if (JSON.stringify(merged) !== JSON.stringify(local)) writeErrorLog(merged);
          if (JSON.stringify(merged) !== JSON.stringify(remote)) push();
        } catch (err) {
          console.warn('A hibanapló szinkronizálása sikertelen:', err);
        }
      })();
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener(event, onChange);
      };
    }, [user]);
  }

  return { readErrorLog, logAnswers, resolveEntry, removeEntry, seedEntries, useErrorLog, useErrorLogSync };
}

export type ErrorLogStore<L extends string> = ReturnType<typeof createErrorLog<L>>;
