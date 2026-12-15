import { describe, expect, it } from 'vitest';
import { budapestOffset, buildLiveSchedule, DEFAULT_LIVE_SETTINGS, LIVE_WEEKS, planReschedule, priceSelection, scheduleError } from '@/components/math/graduation/live/schedule';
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

describe('élő órarend átütemezése', () => {
  const base = DEFAULT_LIVE_SETTINGS;
  const now = new Date('2026-12-15T12:00:00Z').getTime();
  const rows = buildLiveSchedule(base).map((s) => ({ id: s.id, title: s.title, startsAt: new Date(s.startsAtIso), durationMin: s.durationMin }));

  it('változatlan beállításnál nincs teendő', () => {
    expect(planReschedule(base, base, rows, now)).toEqual([]);
  });

  it('a már elmentett, de az órákra nem érvényesített csütörtöki időt is észreveszi', () => {
    const s = { ...base, thuTime: '17:30' };
    const c = planReschedule(s, s, rows, now);
    expect(c).toHaveLength(16);
    expect(c[0]).toMatchObject({ id: '2027-01-14', to: new Date('2027-01-14T17:30:00+01:00'), individual: false });
  });

  it('az első kedd eltolása minden órát áttesz, az azonosító marad, a nyári idő helyes', () => {
    const c = planReschedule({ ...base, firstTuesday: '2027-01-19' }, base, rows, now);
    expect(c).toHaveLength(32);
    expect(c.map((x) => x.id)).toEqual(rows.map((r) => r.id));
    expect(c.find((x) => x.id === '2027-03-23')!.to).toEqual(new Date('2027-03-30T17:00:00+02:00'));
    expect(c.some((x) => x.individual)).toBe(false);
  });

  it('az egyenként áthelyezett órát megjelöli, a megkezdettet kihagyja', () => {
    const moved = rows.map((r) => (r.id === '2027-01-19' ? { ...r, startsAt: new Date('2027-01-20T17:00:00+01:00') } : r));
    const c = planReschedule({ ...base, tueTime: '18:00' }, base, moved, new Date('2027-01-13T12:00:00Z').getTime());
    expect(c).toHaveLength(15);
    expect(c.filter((x) => x.individual).map((x) => x.id)).toEqual(['2027-01-19']);
  });

  it('nem keddi vagy üres kezdőnapot nem fogad el', () => {
    expect(scheduleError(base)).toBeNull();
    expect(scheduleError({ ...base, firstTuesday: '2027-01-13' })).toContain('kedd');
    expect(planReschedule({ ...base, firstTuesday: '' }, base, rows, now)).toEqual([]);
  });
});

describe('élő órák árszámítása', () => {
  const p = { priceSingle: 3000, priceWeek: 5000, priceFull: 69000 };
  const all = buildLiveSchedule().map((s) => ({ id: s.id, week: s.week }));

  it('egy alkalom 3000, egy heti pár 5000', () => {
    expect(priceSelection([all[0]], all, p).total).toBe(3000);
    expect(priceSelection([all[0], all[1]], all, p)).toMatchObject({ total: 5000, pairWeeks: 1, singles: 0 });
  });

  it('két különböző hét egy-egy alkalma nem heti pár', () => {
    expect(priceSelection([all[0], all[2]], all, p)).toMatchObject({ total: 6000, pairWeeks: 0, singles: 2 });
  });

  it('az összes alkalom a teljes csomag ára', () => {
    expect(priceSelection(all, all, p)).toMatchObject({ total: 69000, fullPackage: true, saving: 96000 - 69000 });
  });

  it('félúton a maradék alkalmak heti áron, ha az olcsóbb a csomagnál', () => {
    const rest = all.slice(20); // 6 hét
    expect(priceSelection(rest, rest, p)).toMatchObject({ total: 30000, fullPackage: false });
  });
});

describe('élő órák: a kliens és a Cloud Function ugyanazt az árat számolja', () => {
  it('véletlen kiválasztásokon egyezik', async () => {
    const server = await import('../../functions/src/liveClasses');
    const all = buildLiveSchedule().map((s) => ({ id: s.id, week: s.week }));
    const prices = [
      { priceSingle: 3000, priceWeek: 5000, priceFull: 69000 },
      { priceSingle: 3000, priceWeek: 5000, priceFull: 99000 },
    ];
    let seed = 7;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    for (let i = 0; i < 300; i++) {
      const purchasable = all.filter(() => rnd() < 0.8);
      const selected = purchasable.filter(() => rnd() < (i % 3 === 0 ? 1 : 0.5));
      const p = prices[i % 2];
      expect(server.priceSelection(selected, purchasable, p)).toEqual(priceSelection(selected, purchasable, p));
    }
  });
});
