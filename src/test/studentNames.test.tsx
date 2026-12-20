import { readFileSync } from 'node:fs';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const fs = vi.hoisted(() => ({
  setDoc: vi.fn(async (..._args: unknown[]) => undefined),
  listeners: [] as { path: string; next: (snap: unknown) => void; error?: (e: Error) => void }[],
}));
vi.mock('@/lib/firebase', () => ({ db: {} }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'tanar' } }) }));
vi.mock('firebase/firestore', async (orig) => ({
  ...(await orig<typeof import('firebase/firestore')>()),
  doc: (_db: unknown, ...p: string[]) => p.join('/'),
  collection: (_db: unknown, p: string) => p,
  query: (c: string) => c,
  where: () => null,
  deleteField: () => 'TÖRLÉS',
  setDoc: fs.setDoc,
  onSnapshot: (path: string, next: (s: unknown) => void, error?: (e: Error) => void) => {
    fs.listeners.push({ path, next, error });
    return () => undefined;
  },
}));

import { cleanStudentName, publicStudentName, resolveStudentName, saveStudentName } from '@/services/studentNameService';
import { mergeClassStudents, subscribeTeacherClasses, type ClassStudent, type TeacherClass } from '@/services/teacherClassService';
import { StudentNameEditor } from '@/components/teacher/StudentNameEditor';

const st = (userId: string, name: string): ClassStudent => ({ userId, userCode: '123456', name, email: '', addedAt: '' });

beforeEach(() => {
  fs.setDoc.mockClear();
  fs.listeners.length = 0;
});

describe('saját diáknevek', () => {
  it('a saját név elsőbbséget élvez, a publikus név a profilnév marad, a névsor a saját név szerinti', () => {
    const merged = mergeClassStudents(
      [st('a', 'régi'), st('b', 'Béla'), st('c', 'Cili')],
      new Map([['a', { full_name: 'cicuka12' }]]),
      { a: 'Zsiga Anna', c: 'Ábel Cili' },
    );
    expect(merged.map((s) => s.name)).toEqual(['Ábel Cili', 'Béla', 'Zsiga Anna']);
    expect(merged.map(publicStudentName)).toEqual(['Cili', 'Béla', 'cicuka12']);
    expect(merged.map((s) => s.customName)).toEqual(['Ábel Cili', undefined, 'Zsiga Anna']);
  });

  it('tartalék név ismeretlen vagy hiányzó azonosítónál', () => {
    expect(resolveStudentName({ a: 'Anna' }, 'b', 'x')).toBe('x');
    expect(resolveStudentName({ a: 'Anna' }, null, 'x')).toBe('x');
    expect(resolveStudentName({}, 'constructor', 'x')).toBe('x');
    expect(cleanStudentName('  Kovács   Anna ')).toBe('Kovács Anna');
  });

  it('az osztálylista megvárja a neveket, és elutasított olvasásnál is megjelenik', () => {
    const got: TeacherClass[][] = [];
    subscribeTeacherClasses('tanar', (c) => got.push(c));
    const at = (p: string) => fs.listeners.find((l) => l.path === p)!;
    at('teacher_classes').next([{ id: 'o', data: () => ({ teacherId: 'tanar', name: '6.a', students: [st('a', 'cicuka12')] }) }]);
    expect(got).toHaveLength(0);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    at('teacher_student_names/tanar').error!(new Error('permission-denied'));
    expect(got.at(-1)![0].students[0].name).toBe('cicuka12');
    at('teacher_student_names/tanar').next({ data: () => ({ names: { a: 'Kovács Anna' } }) });
    expect(got.at(-1)![0].students[0].name).toBe('Kovács Anna');
  });

  it('mentés csak a tanár saját dokumentumába megy; az üres név töröl', async () => {
    await saveStudentName('tanar', 'a', ' Kovács  Anna ');
    expect(fs.setDoc).toHaveBeenLastCalledWith('teacher_student_names/tanar', expect.objectContaining({ names: { a: 'Kovács Anna' } }), { merge: true });
    await saveStudentName('tanar', 'a', '  ');
    expect(fs.setDoc).toHaveBeenLastCalledWith('teacher_student_names/tanar', expect.objectContaining({ names: { a: 'TÖRLÉS' } }), { merge: true });
  });

  it('a visszajelzések indítása a profilnevet írja a diákok által olvasható adatokba', () => {
    for (const f of ['SurveySetup', 'TargetBoardSetup', 'WordCloudSetup']) {
      const src = readFileSync(`src/components/math/tools/feedback/${f}.tsx`, 'utf8');
      expect(src).not.toMatch(/name: s\.name/);
      expect(src.match(/name: publicStudentName\(s\)/g)).toHaveLength(2);
    }
  });

  it('szerkesztő: ceruza, mentés Enterrel, a profilnév látszik', async () => {
    render(<StudentNameEditor student={{ ...st('a', 'Anna'), profileName: 'cicuka12', customName: 'Anna' }} />);
    expect(screen.queryByText('profilnév: cicuka12')).not.toBeNull();
    fireEvent.click(screen.getByRole('button'));
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Kovács Anna' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    await waitFor(() => expect(screen.queryByRole('textbox')).toBeNull());
    expect(fs.setDoc).toHaveBeenCalledTimes(1);
  });
});
