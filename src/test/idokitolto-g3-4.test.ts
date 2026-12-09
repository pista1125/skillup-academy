import { describe, expect, it } from 'vitest';
import { inlineToText } from '@/lib/vectorPdf/inline';
import type { Task, TaskType } from '@/components/math/tools/idokitolto/engine/types';
import { GRADE3 } from '@/components/math/tools/idokitolto/engine/grade3';
import { GRADE4 } from '@/components/math/tools/idokitolto/engine/grade4';
import { makeRng, num } from '@/components/math/tools/idokitolto/engine/util';

const ALL = [...GRADE3, ...GRADE4];
const type = (id: string): TaskType => {
  const t = ALL.find((x) => x.id === id);
  if (!t) throw new Error(`nincs ilyen típus: ${id}`);
  return t;
};
const tasks = (id: string, n = 300, seed = 7): Task[] => {
  const rng = makeRng(seed);
  return Array.from({ length: n }, () => type(id).gen(rng));
};
const text = (x: Task['body']) => inlineToText(x);

/** Magyar alakú szám beolvasása (szóköz-tagolás, valódi mínusz, tizedesvessző). */
const parseNum = (s: string) => Number(s.trim().replace(/\s/g, '').replace(/−/g, '-').replace(',', '.'));

/** Egyszerű, zárójeles alapműveleti kifejezés kiértékelése a lapon látható alakból. */
function evaluate(expr: string): number {
  const js = expr.replace(/\s(?=\d{3}\b)/g, '').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/,/g, '.');
  if (!/^[\d\s+\-*/().]+$/.test(js)) throw new Error(`nem értékelhető: ${expr}`);
  return Function(`"use strict"; return (${js});`)() as number;
}

const fromRoman = (s: string) => {
  const v: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  let total = 0;
  for (let i = 0; i < s.length; i++) total += v[s[i]] < (v[s[i + 1]] ?? 0) ? -v[s[i]] : v[s[i]];
  return total;
};

const signOf = (a: number, b: number) => (Math.abs(a - b) < 1e-9 ? '=' : a < b ? '<' : '>');

describe('időkitöltő 3–4. osztály – általános', () => {
  it('a típusok száma, azonosítói és témakörei rendben vannak', () => {
    for (const [list, grade] of [[GRADE3, 3], [GRADE4, 4]] as const) {
      expect(list.length).toBeGreaterThanOrEqual(24);
      expect(list.length).toBeLessThanOrEqual(34);
      const groups = new Set(list.map((t) => t.group));
      expect(groups.size).toBeGreaterThanOrEqual(5);
      expect(groups.size).toBeLessThanOrEqual(9);
      for (const t of list) {
        expect(t.grade).toBe(grade);
        expect(t.id).toMatch(new RegExp(`^w${grade}-[a-z0-9-]+$`));
        expect(t.title.length).toBeLessThanOrEqual(40);
        expect((t.instruction ?? '').length).toBeLessThanOrEqual(40);
      }
    }
    expect(new Set(ALL.map((t) => t.id)).size).toBe(ALL.length);
  });

  it.each(ALL.map((t) => [t.id] as const))('%s: rövid, tiszta sorok, elég változatosság', (id) => {
    const list = tasks(id, 400, 3);
    for (const t of list) {
      const body = text(t.body);
      const answer = text(t.answer);
      expect(body.length, body).toBeLessThanOrEqual(60);
      for (const s of [body, answer]) {
        expect(s).not.toMatch(/NaN|undefined|Infinity|null/);
        expect(s).not.toMatch(/-\d/);
        expect(s).not.toMatch(/\d\.\d/);
        expect(s).not.toMatch(/\n/);
        // 5 jegytől tagolva, 4 jegyig nem
        expect(s).not.toMatch(/\d{5}/);
      }
    }
    expect(new Set(list.map((t) => t.key)).size).toBeGreaterThanOrEqual(20);
  });
});

describe('időkitöltő 3–4. osztály – a megoldások helyesek', () => {
  const arithmetic = [
    'w3-kerek-osszeadas', 'w3-fejben', 'w3-szorzotabla', 'w3-osztas', 'w3-kerek-szorzas', 'w3-szorzas-egyjegyu', 'w3-sorrend',
    'w4-kerek-osszeadas', 'w4-kerek-szorzas', 'w4-ketjegyu', 'w4-ketjegyu-szorzo', 'w4-sorrend',
  ];
  it.each(arithmetic)('%s: kiszámolva egyezik', (id) => {
    const limit = id.startsWith('w3') ? 1000 : 10000;
    for (const t of tasks(id)) {
      const expr = text(t.body).replace(/ = ___$/, '');
      const v = evaluate(expr);
      expect(Number.isInteger(v) && v >= 0 && v <= limit, expr).toBe(true);
      expect(num(v), expr).toBe(text(t.answer));
    }
  });

  it.each(['w3-hianyzo', 'w4-potlas', 'w3-helyiertek', 'w4-helyiertek'])('%s: behelyettesítve igaz', (id) => {
    for (const t of tasks(id)) {
      const filled = text(t.body).replace('___', text(t.answer))
        .replace(/(\d+) ezres/g, '$1*1000').replace(/(\d+) százas/g, '$1*100').replace(/(\d+) tízes/g, '$1*10').replace(/(\d+) egyes/g, '$1')
        .replace(/\*(1000|100|10) (?=\d)/g, '*$1+');
      const [left, right] = filled.split(' = ');
      expect(evaluate(left), filled).toBe(evaluate(right));
    }
  });

  it.each(['w3-relacio', 'w3-neg-relacio', 'w4-relacio', 'w4-neg-relacio'])('%s: a reláció helyes', (id) => {
    for (const t of tasks(id)) {
      const [left, right] = text(t.body).split(' ▢ ');
      const sign = signOf(evaluate(left), evaluate(right));
      expect(text(t.answer)).toBe(`${left} ${sign} ${right}`);
    }
  });

  it.each(['w4-tort-relacio'])('%s: törtek relációja helyes', (id) => {
    for (const t of tasks(id)) {
      const [left, right] = text(t.body).split(' ▢ ');
      const sign = signOf(evaluate(left), evaluate(right));
      expect(text(t.answer)).toBe(`${left} ${sign} ${right}`);
    }
  });

  it('w3-tort-relacio: a szóval írt törtek relációja helyes', () => {
    const den: Record<string, number> = { fél: 2, harmad: 3, negyed: 4, ötöd: 5, hatod: 6, nyolcad: 8, tized: 10 };
    const value = (s: string) => (s === 'fél' ? 0.5 : Number(s.split(' ')[0]) / den[s.split(' ')[1]]);
    for (const t of tasks('w3-tort-relacio')) {
      const [left, right] = text(t.body).split(' ▢ ');
      expect(text(t.answer)).toBe(`${left} ${signOf(value(left), value(right))} ${right}`);
    }
  });

  it.each(['w3-maradekos', 'w4-maradekos'])('%s: hányados és maradék', (id) => {
    for (const t of tasks(id)) {
      const [, n, d] = text(t.body).match(/^(\d+) : (\d+)/)!.map(Number);
      const [, q, r] = text(t.answer).match(/^(\d+), maradék: (\d+)$/)!.map(Number);
      expect(d * q + r).toBe(n);
      expect(r).toBeGreaterThan(0);
      expect(r).toBeLessThan(d);
    }
  });

  it.each(['w3-kerekites', 'w4-kerekites'])('%s: kerekítés', (id) => {
    const units: Record<string, number> = { tízesre: 10, százasra: 100, ezresre: 1000 };
    for (const t of tasks(id)) {
      const [, n, place] = text(t.body).match(/^([\d ]+) ≈ ___ \((\S+)\)$/)!;
      const u = units[place];
      expect(parseNum(text(t.answer))).toBe(Math.round(parseNum(n) / u) * u);
    }
  });

  it.each(['w3-szomszed', 'w4-szomszed'])('%s: szomszédok', (id) => {
    const units: Record<string, number> = { Egyes: 1, Tízes: 10, Százas: 100, Ezres: 1000 };
    for (const t of tasks(id)) {
      const u = units[text(t.body).split(' ')[0]];
      const [lo, n, hi] = text(t.answer).split(' < ').map(parseNum);
      expect(hi - lo).toBe(u === 1 ? 2 : u);
      expect(lo < n && n < hi).toBe(true);
      if (u > 1) expect(lo % u).toBe(0);
    }
  });

  it.each(['w3-becsles', 'w4-becsles'])('%s: becslés', (id) => {
    const u = id.startsWith('w3') ? 100 : 1000;
    for (const t of tasks(id)) {
      const m = text(t.body).match(/^([\d ]+) ([+−]) ([\d ]+) ≈ ___$/)!;
      const a = Math.round(parseNum(m[1]) / u) * u;
      const b = Math.round(parseNum(m[3]) / u) * u;
      const exp = m[2] === '+' ? a + b : a - b;
      expect(text(t.answer)).toBe(`${num(a)} ${m[2]} ${num(b)} = ${num(exp)}`);
      expect(exp).toBeGreaterThanOrEqual(0);
    }
  });

  it('w3-sorozat: számtani sorozat a számkörben', () => {
    for (const t of tasks('w3-sorozat')) {
      const terms = text(t.answer).split(', ').map(Number);
      const d = terms[1] - terms[0];
      terms.forEach((x, i) => {
        expect(x).toBe(terms[0] + i * d);
        expect(x >= 0 && x <= 1000).toBe(true);
      });
    }
  });

  it.each(['w3-romai-olvas', 'w3-romai-iras'])('%s: római számok', (id) => {
    for (const t of tasks(id)) {
      const left = text(t.body).replace(/ = ___$/, '');
      const answer = text(t.answer);
      const [roman, arab] = id === 'w3-romai-olvas' ? [left, answer] : [answer, left];
      expect(fromRoman(roman)).toBe(Number(arab));
      expect(roman).toMatch(/^C?(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/);
    }
  });

  it.each(['w3-homerseklet', 'w4-homerseklet'])('%s: hőmérséklet', (id) => {
    for (const t of tasks(id)) {
      const body = text(t.body);
      const m = body.match(/^(\S+) °C volt, (\d+) fokot (melegedett|hűlt)/);
      if (m) {
        const v = parseNum(m[1]) + (m[3] === 'hűlt' ? -1 : 1) * Number(m[2]);
        expect(text(t.answer)).toBe(`${num(v)} °C`);
      } else {
        const [, a, b] = body.match(/^(\S+) °C → (\S+) °C/)!;
        const d = parseNum(b) - parseNum(a);
        expect(text(t.answer)).toBe(`${Math.abs(d)} fokot ${d > 0 ? 'melegedett' : 'hűlt'}`);
      }
    }
  });

  it.each(['w3-szamegyenes', 'w4-szamegyenes', 'w3-neg-szamegyenes', 'w4-neg-szamegyenes'])('%s: a számegyenesről leolvasott érték', (id) => {
    for (const t of tasks(id)) {
      const f = t.figure!;
      if (f.kind !== 'numberline') throw new Error('számegyenes kell');
      const [l0, l1] = f.labels;
      const v0 = parseNum(text(l0.text));
      const step = (parseNum(text(l1.text)) - v0) / (l1.i - l0.i);
      const value = (i: number) => v0 + (i - l0.i) * step;
      const [a, b] = f.points;
      expect(new Set(f.points.map((p) => p.i)).size).toBe(2);
      expect(f.points.every((p) => p.i >= 0 && p.i <= f.n && !f.labels.some((l) => l.i === p.i))).toBe(true);
      expect(text(t.answer)).toBe(`A = ${num(value(a.i))},   B = ${num(value(b.i))}`);
    }
  });

  it('w3-neg-jeloles: a megoldásábra a kért pontokat jelöli', () => {
    for (const t of tasks('w3-neg-jeloles')) {
      const f = t.answerFigure!;
      if (f.kind !== 'numberline') throw new Error('számegyenes kell');
      const zero = f.labels.find((l) => text(l.text) === '0')!.i;
      const [, a, b] = text(t.body).match(/A = (\S+),\s+B = (\S+)$/)!;
      expect(f.points.map((p) => p.i - zero)).toEqual([parseNum(a), parseNum(b)]);
    }
  });

  it.each(['w3-tortresz', 'w4-tort-resz'])('%s: törtrész', (id) => {
    const den: Record<string, number> = { fele: 2, harmada: 3, negyede: 4, ötöde: 5, hatoda: 6, nyolcada: 8, tizede: 10 };
    for (const t of tasks(id)) {
      const body = text(t.body);
      const n = Number(body.match(/^(\d+)-(nak|nek) az? /)![1]);
      let p = 1;
      let q = 1;
      const m4 = body.match(/ az? (\d+)\/(\d+) része/);
      if (m4) [p, q] = [Number(m4[1]), Number(m4[2])];
      else {
        const m3 = body.match(/ az? (?:(\d+) )?(\S+): ___$/)!;
        // névelő: „az” magánhangzóval kezdődő szó (egy, öt, ötöde) előtt
        expect(body.includes(' az ')).toBe(/^[15ö]/.test(m3[1] ?? m3[2]));
        p = m3[1] ? Number(m3[1]) : 1;
        q = den[m3[2]];
      }
      expect(n % q).toBe(0);
      expect(Number(text(t.answer))).toBe((n / q) * p);
    }
  });

  it('w3-tortresz-mertek és w4-tort-mertek: mértékegység-törtrész', () => {
    const base: Record<string, number> = {
      óra: 3600, perc: 60, másodperc: 1, nap: 86400, kg: 1000, dkg: 10, g: 1, t: 1e6,
      km: 1e6, m: 1000, dm: 100, cm: 10, mm: 1, hl: 1e5, l: 1000, dl: 100, cl: 10, ml: 1,
    };
    const den: Record<string, number> = { fél: 2, harmad: 3, negyed: 4, háromnegyed: 4 / 3, ötöd: 5, tized: 10 };
    for (const t of tasks('w3-tortresz-mertek')) {
      const [, expr, unit] = text(t.body).match(/^(.+) = ___ (\S+)$/)!;
      const words = expr.split(' ');
      const big = words.pop()!;
      const k = words.length === 2 ? Number(words[0]) : 1;
      const value = (k * base[big]) / den[words[words.length - 1]];
      expect(text(t.answer)).toBe(`${num(value / base[unit])} ${unit}`);
    }
    for (const t of tasks('w4-tort-mertek')) {
      const [, p, q, big, unit] = text(t.body).match(/^(\d+)\/(\d+) (\S+) = ___ (\S+)$/)!;
      const value = (Number(p) * base[big]) / Number(q) / base[unit];
      expect(Number.isInteger(value)).toBe(true);
      expect(text(t.answer)).toBe(`${num(value)} ${unit}`);
    }
  });

  it('w4-tort-egesz: egészek és törtek', () => {
    for (const t of tasks('w4-tort-egesz')) {
      const body = text(t.body);
      const answer = text(t.answer);
      let m = body.match(/^(\d+) = ▢\/(\d+)$/);
      if (m) {
        expect(Number(answer)).toBe(Number(m[1]) * Number(m[2]));
        continue;
      }
      m = body.match(/^(\d+)\/(\d+) = ___$/);
      if (m) {
        expect(Number(answer)).toBe(Number(m[1]) / Number(m[2]));
        continue;
      }
      m = body.match(/^(\d+)\/(\d+) ▢ 1$/)!;
      expect(answer).toBe(`${m[1]}/${m[2]} ${signOf(Number(m[1]) / Number(m[2]), 1)} 1`);
    }
  });

  it.each(['w3-hossz', 'w3-tomeg-urtartalom', 'w3-ido', 'w4-hossz', 'w4-tomeg-urtartalom', 'w4-ido'])('%s: átváltás', (id) => {
    const base: Record<string, number> = {
      év: 12, hónap: 1, hét: 7 * 1440, nap: 1440, óra: 60, perc: 1, másodperc: 1 / 60,
      t: 1e6, kg: 1000, dkg: 10, g: 1, km: 1e6, m: 1000, dm: 100, cm: 10, mm: 1, hl: 1e5, l: 1000, dl: 100, cl: 10, ml: 1,
    };
    // az év–hónap pár külön skálán van, a többi közös skálán: csak az egy feladaton belüli arány számít
    const amount = (s: string) => {
      const parts = s.trim().split(' ');
      let total = 0;
      for (let i = 0; i < parts.length; i += 2) total += parseNum(parts[i]) * base[parts[i + 1]];
      return total;
    };
    const limit = id.startsWith('w3') ? 1000 : 10000;
    for (const t of tasks(id)) {
      const body = text(t.body);
      const [left] = body.split(' = ');
      const answer = text(t.answer);
      expect(amount(answer), `${body} → ${answer}`).toBeCloseTo(amount(left), 6);
      for (const n of `${left} ${answer}`.match(/[\d ]*\d/g)!.map(parseNum)) expect(n).toBeLessThanOrEqual(limit);
      expect(answer).not.toMatch(/,/);
    }
  });

  it.each(['w3-ora', 'w4-ora'])('%s: az óra leolvasása', (id) => {
    for (const t of tasks(id)) {
      const f = t.figure!;
      if (f.kind !== 'clock') throw new Error('óra kell');
      expect(text(t.answer)).toBe(f.m ? `${f.h} óra ${f.m} perc` : `${f.h} óra`);
      expect(f.h >= 1 && f.h <= 12 && f.m >= 0 && f.m < 60).toBe(true);
    }
  });

  it('w4-ora-mulva: eltolt időpont', () => {
    for (const t of tasks('w4-ora-mulva')) {
      const f = t.figure!;
      if (f.kind !== 'clock') throw new Error('óra kell');
      const m = text(t.body).match(/^(?:(\d+) óra )?(\d+) perc (múlva|ezelőtt)/)!;
      const d = (Number(m[1] ?? 0) * 60 + Number(m[2])) * (m[3] === 'múlva' ? 1 : -1);
      const a = text(t.answer).match(/^(\d+) óra(?: (\d+) perc)?$/)!;
      const got = (Number(a[1]) % 12) * 60 + Number(a[2] ?? 0);
      const exp = ((((f.h % 12) * 60 + f.m + d) % 720) + 720) % 720;
      expect(got).toBe(exp);
    }
  });

  it.each(['w3-kerulet', 'w4-kerulet'])('%s: téglalap kerülete az ábra szerint', (id) => {
    for (const t of tasks(id)) {
      const f = t.figure!;
      if (f.kind !== 'rect') throw new Error('téglalap kell');
      expect(text(f.la)).toMatch(new RegExp(`^${f.a} `));
      if (f.a !== f.b) expect(text(f.lb)).toMatch(new RegExp(`^${f.b} `));
      expect(Number(text(t.answer).match(/K = (\d+)/)![1])).toBe(2 * (f.a + f.b));
    }
  });

  it('w3-terulet: kis négyzetek száma', () => {
    for (const t of tasks('w3-terulet')) {
      const f = t.figure!;
      if (f.kind !== 'rect') throw new Error('téglalap kell');
      expect(text(t.answer)).toBe(`${f.b} · ${f.a} = ${f.a * f.b} kis négyzet`);
    }
  });

  it('w3-sokszog: az oldalszám és a név egyezik, a sokszög konvex', () => {
    const names = ['', '', '', 'háromszög', 'négyszög', 'ötszög', 'hatszög', 'hétszög', 'nyolcszög'];
    for (const t of tasks('w3-sokszog')) {
      const f = t.figure!;
      if (f.kind !== 'polygon') throw new Error('sokszög kell');
      const n = f.pts.length;
      expect(text(t.answer)).toBe(`${n} oldal, ${names[n]}`);
      const cross = f.pts.map((p, i) => {
        const q = f.pts[(i + 1) % n];
        const r = f.pts[(i + 2) % n];
        return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]);
      });
      expect(cross.every((c) => c > 0) || cross.every((c) => c < 0)).toBe(true);
    }
  });

  it('w4-kerulet-haromszog: az oldalhosszak hűek, a kerület helyes', () => {
    for (const t of tasks('w4-kerulet-haromszog')) {
      const f = t.figure!;
      if (f.kind !== 'polygon') throw new Error('sokszög kell');
      let sum = 0;
      for (const s of f.sides!) {
        const p = f.pts[s.i];
        const q = f.pts[(s.i + 1) % 3];
        const label = Number(text(s.text).split(' ')[0]);
        expect(Math.hypot(q[0] - p[0], q[1] - p[1])).toBeCloseTo(label, 6);
        sum += label;
      }
      expect(Number(text(t.answer).match(/K = (\d+)/)![1])).toBe(sum);
    }
  });

  it('w4-terulet-racs: a terület a rajzolt alakzaté, a rácson belül', () => {
    for (const t of tasks('w4-terulet-racs')) {
      const f = t.figure!;
      if (f.kind !== 'grid') throw new Error('négyzetrács kell');
      const pts = f.shapes[0];
      let area = 0;
      pts.forEach((p, i) => {
        const q = pts[(i + 1) % pts.length];
        area += p[0] * q[1] - q[0] * p[1];
      });
      for (const [x, y] of pts) expect(x >= 0 && x <= f.cols && y >= 0 && y <= f.rows).toBe(true);
      expect(text(t.answer)).toBe(`${Math.abs(area) / 2} kis négyzet`);
    }
  });

  it('w4-hianyzo-oldal: a kerületből', () => {
    for (const t of tasks('w4-hianyzo-oldal')) {
      const body = text(t.body);
      const x = Number(text(t.answer).split(' ')[0]);
      const sq = body.match(/^Négyzet: K = (\d+)/);
      if (sq) expect(4 * x).toBe(Number(sq[1]));
      else {
        const [, k, a] = body.match(/K = (\d+) \S+, egyik oldala (\d+)/)!.map(Number);
        expect(2 * (a + x)).toBe(k);
      }
    }
  });

  it('w4-oszthatosag: a kiválasztott számok', () => {
    for (const t of tasks('w4-oszthatosag')) {
      const [, d, list] = text(t.body).match(/osztható (\d+)-\S+\? (.+)$/)!;
      const good = list.split(', ').filter((n) => parseNum(n) % Number(d) === 0);
      expect(good.length).toBeGreaterThan(0);
      expect(text(t.answer)).toBe(good.join(', '));
    }
  });

  it('w4-kovetkeztetes: egységár', () => {
    for (const t of tasks('w4-kovetkeztetes')) {
      const [, a, total, b] = text(t.body).match(/^(\d+) \S+ ára ([\d ]+) Ft\. (\d+) \S+ ára/)!;
      expect(parseNum(text(t.answer).replace(" Ft", ""))).toBe((parseNum(total) / Number(a)) * Number(b));
    }
  });

  it('w4-ellentett: ellentett és szomszédok', () => {
    for (const t of tasks('w4-ellentett')) {
      const body = text(t.body);
      const m = body.match(/^(\S+) ellentettje/);
      if (m) expect(parseNum(text(t.answer))).toBe(-parseNum(m[1]));
      else {
        const [lo, n, hi] = text(t.answer).split(' < ').map(parseNum);
        expect([n - lo, hi - n]).toEqual([1, 1]);
      }
    }
  });

  it('w3-kartyak: a felsorolt számok helyesek', () => {
    for (const t of tasks('w3-kartyak')) {
      const cards = text(t.body).match(/Kártyák: ([\d, ]+)\./)![1].split(', ').map(Number);
      const [, count, list] = text(t.answer).match(/^(\d+) db: (.+)$/)!;
      const numbers = list.split(', ').map(Number);
      expect(numbers.length).toBe(Number(count));
      expect(numbers.length).toBe(cards.includes(0) ? 4 : 6);
      for (const n of numbers) {
        const [x, y] = [Math.floor(n / 10), n % 10];
        expect(x !== y && cards.includes(x) && cards.includes(y) && x > 0).toBe(true);
      }
    }
  });
});
