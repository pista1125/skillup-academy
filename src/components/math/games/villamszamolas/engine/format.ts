/** Számok magyar írásmódja: tizedesvessző, valódi mínuszjel, 10 000-től ezres tagolás. */
export function fmt(n: number): string {
  const rounded = Math.round(n * 1e6) / 1e6;
  const neg = rounded < 0;
  const abs = Math.abs(rounded);
  let [intPart, decPart] = abs.toString().split('.');
  if (abs >= 10000) intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + intPart + (decPart ? ',' + decPart : '');
}

/** Negatív számot zárójelbe tesz (műveletek második tagjához). */
export function fmtP(n: number): string {
  return n < 0 ? `(${fmt(n)})` : fmt(n);
}

/** A helyes válasz gépi alakja (vessző nélkül, ezres tagolás nélkül), az ellenőrzőnek. */
export function ans(n: number): string {
  const rounded = Math.round(n * 1e6) / 1e6;
  return rounded.toString().replace('.', ',');
}

const SUP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻',
};

/** Felső index (hatványkitevő). */
export function sup(n: number | string): string {
  return String(n).split('').map((c) => SUP[c] ?? c).join('');
}

export function frac(n: number, d: number): string {
  return `${n}/${d}`;
}

export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

export function lcm(a: number, b: number): number {
  return (a / gcd(a, b)) * b;
}

/** Tört legegyszerűbb alakja szövegként (egész eredménynél csak az egész). */
export function reduced(n: number, d: number): string {
  const g = gcd(n, d);
  const rn = n / g;
  const rd = d / g;
  return rd === 1 ? String(rn) : `${rn}/${rd}`;
}

const ROMAN: [number, string][] = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

export function toRoman(n: number): string {
  let out = '';
  for (const [v, s] of ROMAN) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
}
