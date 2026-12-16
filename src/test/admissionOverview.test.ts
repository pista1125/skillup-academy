import { describe, expect, it } from 'vitest';
import { topicPoints, topicsForLevel } from '@/components/math/admission/examFormat';
import { ADMISSION_EXAMS, nextAdmissionExam } from '@/components/math/admission/tools/examDates';
import { ALL_EXAM_TYPES } from '@/components/math/admission/types';

describe('felvételi áttekintés', () => {
  it.each(ALL_EXAM_TYPES)('%s: a témakörök pontjai kiadják az 50-et, és csak látható témakörre jut pont', (exam) => {
    const points = topicPoints(exam);
    expect([...points.values()].reduce((a, b) => a + b, 0)).toBeCloseTo(50);
    const visible = new Set(topicsForLevel(exam).map((t) => t.no));
    for (const no of points.keys()) expect(visible.has(no), `${no}. témakör`).toBe(true);
  });

  it('a január 23-i írásbeli után a pótlóra, azután semmire nem számol vissza', () => {
    expect(nextAdmissionExam(new Date('2027-01-23T09:59:00+01:00'))?.kind).toBe('fo');
    expect(nextAdmissionExam(new Date('2027-01-23T10:01:00+01:00'))?.kind).toBe('potlo');
    expect(nextAdmissionExam(new Date('2027-02-03T15:00:00+01:00'))).toBeNull();
    expect(ADMISSION_EXAMS.map((e) => new Date(e.iso).getDay())).toEqual([6, 3]);
  });
});
