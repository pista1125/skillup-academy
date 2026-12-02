import { describe, expect, it, vi, beforeEach } from 'vitest';
import { act, renderHook } from '@testing-library/react';

const success = vi.fn();
const warning = vi.fn();
vi.mock('sonner', () => ({ toast: { success: (...a: unknown[]) => success(...a), warning: (...a: unknown[]) => warning(...a) } }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'diak1' } }) }));

const inTwoHours = new Date(Date.now() + 2 * 3600 * 1000).toISOString();
const assignments = [
  {
    id: 'a1',
    teacherId: 't',
    teacherName: 'Kiss tanárnő',
    classId: 'c',
    className: '8.a',
    studentIds: ['diak1'],
    createdAt: '2026-12-01',
    items: [
      { kind: 'admission-quiz', examType: '9-osztaly', subtopicId: 'a-comb-elemi', level: 2, title: 'Összeszámolás – közepes', minPct: 80 },
      { kind: 'mock', examType: '9-osztaly', examKey: 'PF_m8-01', title: '1. próbafelvételi', minPoints: 30 },
    ],
  },
  { id: 'a2', teacherId: 't', teacherName: 'Kiss tanárnő', classId: 'c', className: '8.a', studentIds: ['diak1'], createdAt: '2026-12-01', dueAt: inTwoHours, items: [{ kind: 'oh', examType: '9-osztaly', examKey: 'M8_2025_1', title: 'OH 2025' }] },
];
vi.mock('@/components/assignments/assignmentService', async (orig) => ({
  ...(await orig<object>()),
  subscribeStudentAssignments: (_uid: string, cb: (l: unknown[]) => void) => {
    cb(assignments);
    return () => {};
  },
}));

import { useAssignmentAlerts, markSeen } from '@/components/assignments/assignmentAlerts';
import { emitResultSaved } from '@/lib/resultEvents';

describe('feladat-értesítések', () => {
  beforeEach(() => {
    localStorage.clear();
    success.mockClear();
    warning.mockClear();
  });

  it('jelvény: új és hamarosan lejáró; emlékeztető naponta egyszer', () => {
    const { result } = renderHook(() => useAssignmentAlerts());
    expect(result.current.count).toBe(2);
    expect(warning).toHaveBeenCalledTimes(1);
    act(() => markSeen(['a1', 'a2']));
    expect(result.current.count).toBe(1); // a2 még lejár hamarosan
    renderHook(() => useAssignmentAlerts());
    expect(warning).toHaveBeenCalledTimes(1); // ma már szólt
  });

  it('„Teljesítetted” csak az elvárt eredménynél, a végén összesítő', () => {
    const { result } = renderHook(() => useAssignmentAlerts());
    act(() => emitResultSaved({ kind: 'admission-quiz', key: 'a-comb-elemi__9-osztaly__L2', pct: 70 }));
    expect(success).not.toHaveBeenCalled();
    act(() => emitResultSaved({ kind: 'admission-quiz', key: 'a-comb-elemi__9-osztaly__L2', pct: 90 }));
    expect(success).toHaveBeenCalledWith('✓ Teljesítetted: Összeszámolás – közepes', expect.anything());
    act(() => emitResultSaved({ kind: 'exam', examKey: 'PF_m8-01', total: 34 }));
    expect(success).toHaveBeenLastCalledWith('🎉 Teljesítetted Kiss tanárnő feladatát!', expect.anything());
    expect(result.current.openCount).toBe(1);
  });
});
