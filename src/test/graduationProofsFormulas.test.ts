import { describe, expect, it } from 'vitest';
import { PROOFS } from '@/components/math/graduation/oral/ProofPuzzle';
import { FORMULAS, searchFormulas } from '@/components/math/graduation/tools/FormulaFinder';
import { normalizeSearch } from '@/components/math/shared/prep/normalizeSearch';
import { findSubtopic } from '@/components/math/graduation/registry';

const dollarsBalanced = (s: string) => (s.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2 === 0;

describe('Bizonyítás-kirakó adatai', () => {
  it('van elég tétel, egyedi id-vel, létező altémával', () => {
    expect(PROOFS.length).toBeGreaterThanOrEqual(25);
    expect(new Set(PROOFS.map((p) => p.id)).size).toBe(PROOFS.length);
    for (const p of PROOFS) expect(findSubtopic(p.subtopic), p.id).toBeTruthy();
  });
  it('5–9 lépés, 1–2 csali, nincs ismétlődő kártya, KaTeX-dollárok párosak', () => {
    for (const p of PROOFS) {
      expect(p.steps.length, p.id).toBeGreaterThanOrEqual(5);
      expect(p.steps.length, p.id).toBeLessThanOrEqual(9);
      expect(p.decoys.length, p.id).toBeGreaterThanOrEqual(1);
      expect(p.decoys.length, p.id).toBeLessThanOrEqual(2);
      const cards = [...p.steps, ...p.decoys];
      expect(new Set(cards).size, p.id).toBe(cards.length);
      for (const s of [p.statement, ...cards, p.note ?? '']) expect(dollarsBalanced(s), `${p.id}: ${s}`).toBe(true);
    }
  });
});

describe('Függvénytáblázat-kereső', () => {
  it('az elemek érvényesek', () => {
    expect(FORMULAS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(FORMULAS.map((f) => f.id)).size).toBe(FORMULAS.length);
    for (const f of FORMULAS) {
      expect(findSubtopic(f.subtopic), f.id).toBeTruthy();
      expect(['yes', 'no', 'partly']).toContain(f.inTable);
      expect(f.levels.length, f.id).toBeGreaterThan(0);
      for (const s of [f.formula ?? '', f.where ?? '', f.tip]) expect(dollarsBalanced(s), `${f.id}: ${s}`).toBe(true);
    }
  });
  it('ékezet- és kisbetű-független, szavanként keres', () => {
    expect(normalizeSearch('Koszinusztétel')).toBe('koszinusztetel');
    const hits = searchFormulas(FORMULAS, 'KOSZINUSZTETEL');
    expect(hits.length).toBeGreaterThan(0);
    expect(searchFormulas(FORMULAS, '')).toHaveLength(FORMULAS.length);
    expect(searchFormulas(FORMULAS, 'zzzqqq')).toHaveLength(0);
  });
});
