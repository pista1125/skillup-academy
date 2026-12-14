import { describe, expect, it } from 'vitest';
import { budapestOffset, buildLiveSchedule, LIVE_WEEKS } from '@/components/math/graduation/live/schedule';
import { graduationTopics } from '@/components/math/graduation/registry';
import { MATH_WRITTEN_EXAMS } from '@/components/math/graduation/tools/examDates';

describe('élő érettségi órarend', () => {
  const s = buildLiveSchedule();

  it('16 hét × 2 alkalom, egyedi azonosítókkal', () => {
    expect(s).toHaveLength(32);
    expect(new Set(s.map((x) => x.id)).size).toBe(32);
  });

  it('kedd és csütörtök, a helyes napokon', () => {
    for (const x of s) {
      const day = new Date(`${x.id}T12:00:00Z`).getUTCDay();
      expect(day).toBe(x.day === 'tue' ? 2 : 4);
    }
    expect(s[0].id).toBe('2027-01-12');
    expect(s[31].id).toBe('2027-04-29');
  });

  it('a nyári időszámítás március 28-án kezdődik', () => {
    expect(budapestOffset(2027, 3, 25)).toBe('+01:00');
    expect(budapestOffset(2027, 3, 30)).toBe('+02:00');
    expect(s.find((x) => x.id === '2027-03-30')?.startsAtIso).toBe('2027-03-30T17:00:00+02:00');
  });

  it('minden óra az írásbeli előtt van', () => {
    const exam = new Date(MATH_WRITTEN_EXAMS.find((e) => e.iso.startsWith('2027'))!.iso).getTime();
    for (const x of s) expect(new Date(x.startsAtIso).getTime()).toBeLessThan(exam);
  });

  it('a 15 témakör létező, egyszer szerepel, az analízis nincs benne (középszint)', () => {
    const ids = LIVE_WEEKS.map((w) => w.topicId).filter(Boolean);
    expect(new Set(ids).size).toBe(15);
    const known = new Set(graduationTopics.map((t) => t.id));
    ids.forEach((id) => expect(known.has(id!)).toBe(true));
    expect(ids).not.toContain('e-t10-analizis');
  });
});
