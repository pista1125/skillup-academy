import type { MockAnswer } from './types';

/**
 * Válaszok gépi ellenőrzése. Elfogadott alakok:
 *  - egész és tizedestört: „1200”, „1 200”, „12,5”, „12.5”, „−3”, „-3”
 *  - közönséges tört: „3/4”, „-3/4”; vegyes tört: „2 1/2”
 *  - mértékegység vagy szöveg a szám után: „12 cm” → 12 (csak ha a szám egyértelmű)
 */
export function parseNumber(raw: string): number | null {
  let s = raw
    .trim()
    .replace(/[−–—]/g, '-') // mínusz, nagykötőjel
    .replace(/ /g, ' ')
    .replace(/(\d)\s+(?=\d{3}(\D|$))/g, '$1') // ezres tagolás: 1 200 → 1200
    .replace(/,/g, '.');
  s = s.replace(/\s*[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ°%³²]+\.?$/u, '').trim(); // mértékegység a végén
  if (s === '') return null;
  const mixed = s.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) {
    const v = +mixed[2] + +mixed[3] / +mixed[4];
    return +mixed[4] === 0 ? null : mixed[1] ? -v : v;
  }
  const frac = s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (frac) return +frac[2] === 0 ? null : +frac[1] / +frac[2];
  if (/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(s)) return Number(s);
  return null;
}

/** „(3; −1)”, „3;-1”, „(0; -0,5)”; vessző csak egész koordinátáknál választhat el („3, -1”). */
export function parsePoint(raw: string): [number, number] | null {
  const s = raw.trim().replace(/^\(|\)$/g, '').trim();
  let parts = s.split(';');
  if (parts.length !== 2) parts = s.split(/\s*,\s*(?=[-−–]?\d)/);
  if (parts.length !== 2) parts = s.split(/\s+/);
  if (parts.length !== 2) return null;
  const x = parseNumber(parts[0]);
  const y = parseNumber(parts[1]);
  return x === null || y === null ? null : [x, y];
}

const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.!]$/, '');

const eq = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

/**
 * A beírt felsorolás elemei. Szöveges elemeknél vessző / pontosvessző / új sor választ el (a szóköz nem,
 * mert az elem több szóból állhat). Számoknál a szóköz is elválaszt; a vessző csak akkor, ha minden várt
 * elem egész (különben tizedesvessző lehet – ilyenkor „;” kell).
 */
export const splitList = (raw: string, numeric = false, integersOnly = true) =>
  raw
    .split(numeric ? (integersOnly ? /[;,\s]+/ : /[;\s]+/) : /[;,\n]+/)
    .map((x) => x.trim())
    .filter(Boolean);

/** Ellenőrzés: elért pont (0 … max) + helyes-e teljesen. */
export function scoreAnswer(answer: MockAnswer, raw: string | undefined, max: number): { points: number; correct: boolean } {
  const v = (raw ?? '').trim();
  if (v === '') return { points: 0, correct: false };
  switch (answer.kind) {
    case 'number': {
      const n = parseNumber(v);
      const ok = n !== null && (Array.isArray(answer.value) ? answer.value : [answer.value]).some((x) => eq(n, x));
      return { points: ok ? max : 0, correct: ok };
    }
    case 'text': {
      const ok = answer.accept.some((a) => norm(a) === norm(v));
      return { points: ok ? max : 0, correct: ok };
    }
    case 'point': {
      const p = parsePoint(v);
      const ok = !!p && eq(p[0], answer.x) && eq(p[1], answer.y);
      return { points: ok ? max : 0, correct: ok };
    }
    case 'choice': {
      const ok = Number(v) === answer.correct;
      return { points: ok ? max : 0, correct: ok };
    }
    case 'set': {
      // Számos halmaznál a „3/4” típusú elemeket is felismerjük; szöveges elemeknél normalizált egyezés.
      const numeric = answer.values.every((x) => typeof x === 'number');
      const ints = numeric && answer.values.every((x) => Number.isInteger(x));
      const parts = splitList(v, numeric, ints);
      const same = (p: string, w: string | number) => {
        if (typeof w === 'number') {
          const n = parseNumber(p);
          return n !== null && eq(n, w);
        }
        return loose(p) === w;
      };
      // Szöveges elemeknél a kötőjel és a szóköz nem számít („A-B-C-D” = „ABCD”, „Szeleburdi család”).
      const loose = (x: string) => norm(x).replace(/[\s\-–—>→]+/g, '');
      const want = answer.values.map((x) => (typeof x === 'number' ? x : loose(x)));
      const found = new Set<number>();
      let wrong = 0;
      for (const p of parts) {
        const idx = want.findIndex((w, i) => !found.has(i) && same(p, w));
        if (idx >= 0) found.add(idx);
        else if (!want.some((w) => same(p, w))) wrong++; // egy helyes elem ismétlése nem hiba
      }
      const per = answer.perCorrect ?? 1;
      const gross = Math.min(max, found.size * per);
      const pts = Math.max(0, gross - (wrong > 0 ? (answer.penalty ?? 1) : 0));
      return { points: pts, correct: found.size === want.length && wrong === 0 };
    }
  }
}

/** A helyes válasz kiírása a javításnál. */
export function answerText(answer: MockAnswer): string {
  switch (answer.kind) {
    case 'number': {
      const vs = Array.isArray(answer.value) ? answer.value : [answer.value];
      return vs.map((x) => String(Math.round(x * 1e6) / 1e6).replace('.', ',')).join(' vagy ');
    }
    case 'text':
      return answer.accept[0];
    case 'choice':
      return answer.options[answer.correct];
    case 'point':
      return `(${String(answer.x).replace('.', ',')}; ${String(answer.y).replace('.', ',')})`;
    case 'set':
      return answer.values.map((x) => String(x).replace('.', ',')).join('; ');
  }
}
