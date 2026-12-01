import type { Question } from './types';

/** Ékezet, kis-nagybetű, szóköz, kötőjel és pont nélküli alak (szavak összevetéséhez). */
export function normalizeWord(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[\s\-–.°]/g, '');
}

/** Mínuszjel-változatok, ezres tagolás és felesleges szóközök eltávolítása. */
function cleanNumber(s: string): string {
  return s
    .trim()
    .replace(/[−–—]/g, '-')
    .replace(/(\d)[\s  ]+(?=\d)/g, '$1')
    .replace(/\s+/g, '');
}

/** Szám értelmezése (egész vagy tizedes, vesszővel vagy ponttal). Hibás alakra null. */
export function parseNumber(raw: string): number | null {
  const s = cleanNumber(raw).replace(',', '.');
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

interface Frac {
  n: number;
  d: number;
}

/** „a/b”, „-a/b”, egész vagy tizedes szám törtként. Hibás alakra null. */
export function parseFraction(raw: string): Frac | null {
  const s = cleanNumber(raw).replace(':', '/');
  const m = s.match(/^([+-]?\d+)\/([+-]?\d+)$/);
  if (m) {
    const n = Number(m[1]);
    const d = Number(m[2]);
    if (d === 0) return null;
    return d < 0 ? { n: -n, d: -d } : { n, d };
  }
  const num = parseNumber(s);
  if (num === null) return null;
  // tizedes → tört (legfeljebb 6 tizedesjegy)
  const scale = 1e6;
  const n = Math.round(num * scale);
  const g = gcd(n, scale);
  return { n: n / g, d: scale / g };
}

const close = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

const YES = ['igen', 'i', 'yes', 'y'];
const NO = ['nem', 'n', 'no'];

/** Igaz, ha a beírt válasz elfogadható az adott kérdésre. */
export function checkAnswer(q: Question, raw: string): boolean {
  const given = raw.trim();
  if (!given) return false;

  switch (q.kind) {
    case 'int':
    case 'decimal': {
      const g = parseNumber(given);
      const a = parseNumber(q.answer);
      return g !== null && a !== null && close(g, a);
    }
    case 'fraction': {
      const g = parseFraction(given);
      const a = parseFraction(q.answer);
      return !!g && !!a && g.n * a.d === a.n * g.d;
    }
    case 'fraction-reduced': {
      const g = parseFraction(given);
      const a = parseFraction(q.answer);
      if (!g || !a) return false;
      if (g.n * a.d !== a.n * g.d) return false;
      // a beírt alaknak tovább nem egyszerűsíthetőnek kell lennie
      const m = cleanNumber(given).match(/^([+-]?\d+)\/([+-]?\d+)$/);
      if (!m) return a.d === 1; // egész szám csak akkor jó, ha az eredmény is egész
      return gcd(Number(m[1]), Number(m[2])) === 1;
    }
    case 'yesno': {
      const g = normalizeWord(given);
      const want = normalizeWord(q.answer) === 'igen' ? YES : NO;
      return want.includes(g);
    }
    case 'relation':
      return given.replace(/\s+/g, '') === q.answer;
    case 'roman':
      return given.replace(/\s+/g, '').toUpperCase() === q.answer.toUpperCase();
    case 'word': {
      const g = normalizeWord(given);
      const list = [q.answer, ...(q.accepted ?? [])].map(normalizeWord);
      return list.includes(g);
    }
    default:
      return false;
  }
}
