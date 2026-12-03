/**
 * Számkirakó – megoldó: végigpróbálja a kártyákból képezhető összes kifejezést (két részkifejezés
 * összekapcsolása, amíg egy marad), az ismétlődő állapotokat kihagyva.
 */
import { combine, fracKey, isInt, leaf, type Frac, type Node, type Op } from './expr';

export interface SolveRules {
  ops: Op[];
  /** Minden kártyát fel kell használni. */
  mustUseAll: boolean;
  /** Lehet-e negatív részeredmény. */
  allowNegative: boolean;
  /** Csak egész részeredmény (maradék nélküli osztás). */
  integerOnly: boolean;
}

/** Elérhető értékek → (kanonikus alak → megjelenítés). Értékenként legfeljebb `cap` megoldás. */
export type Reach = Map<string, { value: Frac; solutions: Map<string, string> }>;

export function solveAll(cards: Frac[], rules: SolveRules, cap = 60): Reach {
  const reach: Reach = new Map();
  const full = (1 << cards.length) - 1;
  const seen = new Set<string>();

  const record = (n: Node) => {
    if (rules.mustUseAll && n.mask !== full) return;
    const k = fracKey(n.value);
    let e = reach.get(k);
    if (!e) {
      e = { value: n.value, solutions: new Map() };
      reach.set(k, e);
    }
    if (e.solutions.size < cap && !e.solutions.has(n.canon)) e.solutions.set(n.canon, n.text);
  };

  const ok = (n: Node) => (rules.allowNegative || n.value.n >= 0) && (!rules.integerOnly || isInt(n.value));

  const rec = (items: Node[]) => {
    const key = items
      .map((n) => n.canon)
      .sort()
      .join('|');
    if (seen.has(key)) return;
    seen.add(key);
    if (items.length === 1) return;
    for (let i = 0; i < items.length; i++) {
      for (let j = 0; j < items.length; j++) {
        if (i === j) continue;
        const a = items[i];
        const b = items[j];
        const rest = items.filter((_, k) => k !== i && k !== j);
        for (const op of rules.ops) {
          // a kommutatív műveleteket csak egyszer próbáljuk
          if ((op === '+' || op === '*') && j < i) continue;
          const c = combine(op, a, b);
          if (!c || !ok(c)) continue;
          record(c);
          rec([...rest, c]);
        }
      }
    }
  };

  const leaves = cards.map((c, i) => leaf(c, i));
  rec(leaves);
  return reach;
}

/** Egy adott célérték megoldásai (megjelenítési alakban), rövidebbek elöl. */
export function solutionsFor(reach: Reach, target: Frac): string[] {
  const e = reach.get(fracKey(target));
  return e ? [...e.solutions.values()].sort((a, b) => a.length - b.length || a.localeCompare(b)) : [];
}
