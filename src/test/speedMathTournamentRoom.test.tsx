import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { RoundSummary, SpeedMathPlayer, SpeedMathSession } from '@/services/speedMathService';

vi.mock('canvas-confetti', () => ({ default: () => undefined }));
vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { uid: 'anna' }, profile: { full_name: 'Kiss Anna', role: 'student' }, isAdmin: false }),
}));
vi.mock('@/services/friendsService', () => ({ useFriends: () => ({ friends: [], loading: false }) }));

let pushSession: (s: SpeedMathSession) => void = () => undefined;
let pushPlayers: (p: SpeedMathPlayer[]) => void = () => undefined;
const calls = {
  startRound: vi.fn(() => Promise.resolve()),
  startNext: vi.fn(() => Promise.resolve()),
  ceremony: vi.fn(() => Promise.resolve()),
  saveEntry: vi.fn(() => Promise.resolve()),
  startKnockout: vi.fn(() => Promise.resolve()),
  nextKnockout: vi.fn(() => Promise.resolve()),
};

vi.mock('@/services/speedMathService', async (orig) => ({
  ...(await orig<typeof import('@/services/speedMathService')>()),
  subscribeSession: (_id: string, cb: (s: SpeedMathSession) => void) => {
    pushSession = cb;
    return () => undefined;
  },
  subscribePlayers: (_id: string, cb: (p: SpeedMathPlayer[]) => void) => {
    pushPlayers = cb;
    return () => undefined;
  },
  startRound: (...a: unknown[]) => calls.startRound(...(a as [])),
  startNextTournamentRound: (...a: unknown[]) => calls.startNext(...(a as [])),
  startCeremony: (...a: unknown[]) => calls.ceremony(...(a as [])),
  saveTournamentEntry: (...a: unknown[]) => calls.saveEntry(...(a as [])),
  startKnockout: (...a: unknown[]) => calls.startKnockout(...(a as [])),
  startNextKnockoutRound: (...a: unknown[]) => calls.nextKnockout(...(a as [])),
  fetchMyTournamentEntries: () => Promise.resolve([]),
  fetchResultsForUsers: () => Promise.resolve([]),
  setTeams: () => Promise.resolve(),
}));

const { TournamentRoom } = await import('@/components/math/games/villamszamolas/tournament/TournamentRoom');

const base: SpeedMathSession = {
  id: 't1',
  kind: 'tournament',
  hostId: 'anna',
  hostName: 'Kiss Anna',
  classId: null,
  className: null,
  code: '123456',
  typeIds: ['g3-mult'],
  durationSec: 60,
  seed: 1,
  round: 1,
  status: 'lobby',
  startedAtMs: null,
  createdAtMs: Date.now(),
  rounds: [],
  teams: 0,
  title: 'Tavaszi kupa',
  totalRounds: 2,
  hostPlays: true,
};

const player = (id: string, name: string, round = 1): SpeedMathPlayer => ({
  id,
  name,
  uid: id,
  guest: false,
  score: 0,
  answered: 0,
  correct: 0,
  avgMs: 0,
  finished: false,
  round,
  joinedAtMs: 0,
  updatedAtMs: 0,
});

const summary = (round: number, a: number, b: number): RoundSummary => ({
  round,
  endedAtMs: round,
  typeIds: ['g3-mult'],
  durationSec: 60,
  standings: [
    { name: 'Kiss Anna', uid: 'anna', score: a, answered: a, correct: a, avgMs: 900, team: null },
    { name: 'Nagy Bence', uid: 'bence', score: b, answered: b, correct: b, avgMs: 900, team: null },
  ].sort((x, y) => y.score - x.score),
});

function setup(session: SpeedMathSession = base) {
  render(
    <MemoryRouter>
      <TournamentRoom session={session} playerId="anna" isHost onExit={() => undefined} />
    </MemoryRouter>,
  );
}

describe('bajnokság – vezető nézet', () => {
  beforeEach(() => Object.values(calls).forEach((c) => c.mockClear()));

  it('váróterem: kód, létszám; 2 versenyző kell az induláshoz', () => {
    setup();
    act(() => pushSession(base));
    act(() => pushPlayers([player('anna', 'Kiss Anna')]));
    expect(screen.getByText('Tavaszi kupa', { exact: false })).toBeTruthy();
    expect(screen.getByText('123 456')).toBeTruthy();
    const btn = screen.getByText('Legalább 2 versenyző kell').closest('button')!;
    expect(btn.disabled).toBe(true);

    act(() => pushPlayers([player('anna', 'Kiss Anna'), player('bence', 'Nagy Bence')]));
    fireEvent.click(screen.getByText('1. forduló indítása'));
    expect(calls.startRound).toHaveBeenCalledWith('t1');
  });

  it('forduló vége: tabella + következő forduló', () => {
    setup();
    const s = { ...base, status: 'finished' as const, rounds: [summary(1, 12, 20)] };
    act(() => pushSession(s));
    act(() => pushPlayers([player('anna', 'Kiss Anna'), player('bence', 'Nagy Bence')]));
    expect(screen.getByText('🏆 Bajnoki tabella')).toBeTruthy();
    fireEvent.click(screen.getByText('2. forduló indítása'));
    expect(calls.startNext).toHaveBeenCalled();
  });

  it('utolsó forduló után eredményhirdetés, majd a dobogó és a saját eredmény mentése', () => {
    vi.useFakeTimers();
    try {
      setup();
      const done = { ...base, status: 'finished' as const, round: 2, rounds: [summary(1, 12, 20), summary(2, 30, 10)] };
      act(() => pushSession(done));
      act(() => pushPlayers([player('anna', 'Kiss Anna', 2), player('bence', 'Nagy Bence', 2)]));
      fireEvent.click(screen.getByText('Eredményhirdetés'));
      expect(calls.ceremony).toHaveBeenCalledWith('t1');

      act(() => pushSession({ ...done, ceremony: true }));
      expect(screen.getByText(/dobogósai/)).toBeTruthy();
      for (let i = 0; i < 5; i++) {
        act(() => {
          vi.advanceTimersByTime(2_500);
        });
      }
      // Anna: 8 + 10 = 18 pont, Bence: 10 + 8 = 18 → holtverseny, az összpontszám dönt (42 vs 30)
      expect(screen.getByText('A te eredményed')).toBeTruthy();
      expect(screen.getByText(/18 bajnoki pont · 42 pont/)).toBeTruthy();
      expect(calls.saveEntry).toHaveBeenCalledWith(expect.objectContaining({ userId: 'anna', place: 1, of: 2, points: 18 }));
      expect(screen.getByText('Bajnok')).toBeTruthy();
      expect(screen.getByText('Bajnokság lezárása')).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('bajnokság – ágrajz', () => {
  beforeEach(() => Object.values(calls).forEach((c) => c.mockClear()));
  const ko = { ...base, format: 'knockout' as const, totalRounds: undefined };
  const four = [player('anna', 'Kiss Anna'), player('bence', 'Nagy Bence'), player('cili', 'Tóth Cili'), player('dani', 'Szabó Dani')];
  const seeds = four.map((p) => ({ uid: p.id, name: p.name }));
  const st = (round: number, list: [string, number][]): RoundSummary => ({
    round,
    endedAtMs: round,
    typeIds: ['g3-mult'],
    durationSec: 60,
    standings: list.map(([uid, score]) => ({ name: seeds.find((x) => x.uid === uid)!.name, uid, score, answered: score, correct: score, avgMs: 900, team: null })),
  });

  it('sorsolás: mindenki bekerül az ágrajzba, 4 főnél 2 forduló', () => {
    setup(ko);
    act(() => pushSession(ko));
    act(() => pushPlayers(four));
    expect(screen.queryByText('Csapatverseny')).toBeNull();
    fireEvent.click(screen.getByText('Sorsolás és indulás'));
    const [, sentSeeds, rounds] = calls.startKnockout.mock.calls[0] as unknown as [unknown, { uid: string }[], number];
    expect(sentSeeds.map((x) => x.uid).sort()).toEqual(['anna', 'bence', 'cili', 'dani']);
    expect(rounds).toBe(2);
  });

  it('elődöntő után csak a továbbjutók kapnak új kört', () => {
    setup(ko);
    const s = { ...ko, bracket: seeds, totalRounds: 2, status: 'finished' as const, rounds: [st(1, [['anna', 20], ['dani', 15], ['cili', 9], ['bence', 5]])] };
    act(() => pushSession(s));
    act(() => pushPlayers(four));
    expect(screen.getByText('🏆 Ágrajz')).toBeTruthy();
    fireEvent.click(screen.getByText('Döntő indítása'));
    const [, , active] = calls.nextKnockout.mock.calls[0] as unknown as [unknown, unknown, string[]];
    expect(active).toEqual(['anna', 'dani']);
  });

  it('döntő után eredményhirdetés: bajnok és döntős a dobogón', () => {
    vi.useFakeTimers();
    try {
      setup(ko);
      const s = {
        ...ko,
        bracket: seeds,
        totalRounds: 2,
        round: 2,
        status: 'finished' as const,
        ceremony: true,
        rounds: [st(1, [['anna', 20], ['dani', 15], ['cili', 9], ['bence', 5]]), st(2, [['dani', 30], ['anna', 22]])],
      };
      act(() => pushSession(s));
      act(() => pushPlayers(four));
      for (let i = 0; i < 5; i++) act(() => { vi.advanceTimersByTime(2_500); });
      expect(screen.getAllByText('Bajnok').length).toBeGreaterThan(0);
      expect(calls.saveEntry).toHaveBeenCalledWith(expect.objectContaining({ userId: 'anna', place: 2, points: 1 }));
      expect(screen.getByText(/Döntős · 1 megnyert párosítás/)).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});
