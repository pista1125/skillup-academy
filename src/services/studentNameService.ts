import { useCallback, useEffect, useState } from 'react';
import { deleteField, doc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

/**
 * A tanár saját diáknevei: teacher_student_names/{teacherId} → { teacherId, names: { [diák uid]: név } }.
 * Csak az adott tanár olvashatja. SOHA ne írd be ezeket a neveket olyan dokumentumba, amelyet
 * a diákok is olvasnak (teacher_classes, feedback_sessions, feedback_notifications…): oda a
 * publicStudentName() való.
 */
export type StudentNames = Record<string, string>;

const COLLECTION = 'teacher_student_names';
export const STUDENT_NAME_MAX = 60;

export function cleanStudentName(name: string): string {
  return name.replace(/\s+/g, ' ').trim().slice(0, STUDENT_NAME_MAX).trim();
}

/** A tanár saját neve a diákra, ennek hiányában a tartalék (profil- vagy beküldéskori) név. */
export function resolveStudentName(names: StudentNames, uid: string | null | undefined, fallback: string): string {
  return (uid && Object.prototype.hasOwnProperty.call(names, uid) && names[uid]) || fallback;
}

/** A diákok által is olvasható adatokba írható név (a diák profilneve). */
export function publicStudentName(student: { name: string; profileName?: string }): string {
  return student.profileName ?? student.name;
}

export function subscribeStudentNames(teacherId: string, cb: (names: StudentNames) => void): Unsubscribe {
  return onSnapshot(
    doc(db, COLLECTION, teacherId),
    (snap) => cb((snap.data()?.names as StudentNames | undefined) ?? {}),
    (err) => {
      console.warn('A saját diáknevek nem tölthetők be:', err);
      cb({});
    },
  );
}

/** Név mentése; üres név = a saját név törlése (újra a profilnév látszik). */
export async function saveStudentName(teacherId: string, studentUid: string, name: string): Promise<void> {
  const clean = cleanStudentName(name);
  await setDoc(
    doc(db, COLLECTION, teacherId),
    { teacherId, names: { [studentUid]: clean || deleteField() }, updatedAt: new Date().toISOString() },
    { merge: true },
  );
}

/** A bejelentkezett tanár saját nevei: (uid, tartalék név) → megjelenítendő név. */
export function useStudentNames(): (uid: string | null | undefined, fallback: string) => string {
  const { user } = useAuth();
  const uid = user?.uid;
  const [names, setNames] = useState<StudentNames>({});
  useEffect(() => {
    setNames({});
    if (!uid) return;
    return subscribeStudentNames(uid, setNames);
  }, [uid]);
  return useCallback((id, fallback) => resolveStudentName(names, id, fallback), [names]);
}
