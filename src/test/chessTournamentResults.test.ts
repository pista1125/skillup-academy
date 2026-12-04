import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/firebase', () => ({ db: {} }));
const { chessTournamentRanking } = await import('@/lib/chess/chessTournamentResults');

const p = (id: string, extra: Record<string, unknown> = {}) => ({ id, name: id.toUpperCase(), ...extra });
const m = (a: string, b: string, winner: string) => ({ player1: p(a), player2: p(b), winner_id: winner, status: 'finished' });

describe('sakkbajnokság helyezései', () => {
  it('8 fős ágrajz: 1–2–3–4, a negyeddöntő vesztesei holtversenyben 5.', () => {
    const t = {
      total_rounds: 3,
      participants: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => p(id, id === 'h' ? { is_bot: true } : {})),
      rounds: [
        { round_number: 1, matches: [m('a', 'b', 'a'), m('c', 'd', 'c'), m('e', 'f', 'e'), m('g', 'h', 'g')] },
        { round_number: 2, matches: [m('a', 'c', 'a'), m('e', 'g', 'g')] },
        { round_number: 3, matches: [m('a', 'g', 'g')] },
      ],
      winner: p('g'),
      runner_up: p('a'),
      third_place: p('e'), // a bajnoktól kikapó elődöntős
    };
    const r = chessTournamentRanking(t as never);
    expect(r.map((x) => [x.participant.id, x.place, x.label])).toEqual([
      ['g', 1, 'Bajnok'],
      ['a', 2, 'Döntős'],
      ['e', 3, 'Elődöntős'],
      ['c', 4, 'Elődöntős'],
      ['b', 5, 'Negyeddöntős'],
      ['d', 5, 'Negyeddöntős'],
      ['f', 5, 'Negyeddöntős'],
      ['h', 5, 'Negyeddöntős'],
    ]);
    expect(r.find((x) => x.participant.id === 'h')?.participant.is_bot).toBe(true);
  });
});
