import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SpeedMathInvite } from '@/services/speedMathService';
import type { ChessChallenge } from '@/lib/chess/chessInvites';
import { useLocation } from 'react-router-dom';

let emit: (invites: SpeedMathInvite[]) => void = () => undefined;
const setInviteStatus = vi.fn(() => Promise.resolve());

vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'diak1' } }) }));
vi.mock('@/services/speedMathService', async (orig) => {
  const real = await orig<typeof import('@/services/speedMathService')>();
  return {
    ...real,
    subscribeMyInvites: (_uid: string, cb: (i: SpeedMathInvite[]) => void) => {
      emit = cb;
      return () => undefined;
    },
    getSession: () => Promise.resolve({ id: 's1', status: 'lobby' }),
    setInviteStatus: (...a: unknown[]) => setInviteStatus(...(a as [])),
  };
});


let emitChess: (list: ChessChallenge[]) => void = () => undefined;
const declineChessChallenge = vi.fn(() => Promise.resolve());
vi.mock('@/lib/chess/chessInvites', async (orig) => {
  const real = await orig<typeof import('@/lib/chess/chessInvites')>();
  return {
    ...real,
    subscribeChessChallenges: (_uid: string, cb: (l: ChessChallenge[]) => void) => {
      emitChess = cb;
      return () => undefined;
    },
    declineChessChallenge: (...a: unknown[]) => declineChessChallenge(...(a as [])),
  };
});
const { GameInvitesProvider } = await import('@/components/math/games/shared/GameInvitesContext');
const { GameInvitesBanner } = await import('@/components/math/games/shared/GameInvitesBanner');
const { InviteWatcher } = await import('@/components/math/games/villamszamolas/InviteWatcher');

const invite: SpeedMathInvite = {
  id: 'inv1',
  sessionId: 's1',
  kind: 'class',
  profile_id: 'diak1',
  hostId: 'tanar',
  hostName: 'Kovács tanárnő',
  className: '5.b',
  code: '123456',
  status: 'pending',
  createdAtMs: Date.now(),
};

function setup() {
  render(
    <MemoryRouter>
      <GameInvitesProvider>
        <InviteWatcher />
        <GameInvitesBanner />
      </GameInvitesProvider>
    </MemoryRouter>,
  );
  act(() => emit([invite]));
}

describe('játékmeghívó – bezárás után is elérhető', () => {
  beforeEach(() => {
    localStorage.clear();
    setInviteStatus.mockClear();
  });

  it('az X összecsukja: lebegő jelvény lesz belőle, a Profil-sávban megmarad, nem utasítja el', () => {
    setup();
    expect(screen.getByRole('alert')).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/Bezárás/));
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByLabelText('1 játékmeghívó vár rád')).toBeTruthy();
    expect(screen.getByText('Élő játék vár rád')).toBeTruthy();
    expect(setInviteStatus).not.toHaveBeenCalled();
    expect(JSON.parse(localStorage.getItem('gameInvites.minimized')!)).toEqual(['inv1']);
  });

  it('a lebegő jelvény visszahozza a kártyát', () => {
    setup();
    fireEvent.click(screen.getByText('Később'));
    fireEvent.click(screen.getByLabelText('1 játékmeghívó vár rád'));
    expect(screen.getByRole('alert')).toBeTruthy();
  });

  it('a Profil-sáv „Elutasítom” gombja véglegesen elutasítja', () => {
    setup();
    fireEvent.click(screen.getByText('Elutasítom'));
    expect(setInviteStatus).toHaveBeenCalledWith('inv1', 'dismissed');
    expect(screen.queryByText('Élő játék vár rád')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

const challenge: ChessChallenge = {
  id: 'm1',
  challengerId: 'barat',
  challengerName: 'Kiss Bence',
  iAmWhite: false,
  timeLimit: 600,
  createdAt: Date.now(),
};

function PathProbe() {
  const loc = useLocation();
  return <span data-testid="path">{loc.pathname + loc.search}</span>;
}

function setupChess() {
  render(
    <MemoryRouter>
      <GameInvitesProvider>
        <InviteWatcher />
        <GameInvitesBanner />
        <PathProbe />
      </GameInvitesProvider>
    </MemoryRouter>,
  );
  act(() => emitChess([challenge]));
}

describe('sakk-kihívás értesítő', () => {
  beforeEach(() => {
    localStorage.clear();
    declineChessChallenge.mockClear();
  });

  it('felugrik a kihívó nevével, színnel és időkorláttal', () => {
    setupChess();
    const card = screen.getByRole('alert');
    expect(card.textContent).toContain('Sakkpartira hívtak!');
    expect(card.textContent).toContain('Kiss Bence kihívott');
    expect(card.textContent).toContain('Sötéttel · 10 perc');
  });

  it('„Később” után lebegő jelvény marad, ami visszahozza a kártyát', () => {
    setupChess();
    fireEvent.click(screen.getByText('Később'));
    expect(screen.queryByRole('alert')).toBeNull();
    fireEvent.click(screen.getByLabelText('1 sakk-kihívás vár rád'));
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(declineChessChallenge).not.toHaveBeenCalled();
  });

  it('az „Elfogadom” a sakk oldalra visz a játszma azonosítójával', () => {
    setupChess();
    fireEvent.click(screen.getAllByText('Elfogadom')[0]);
    expect(screen.getByTestId('path').textContent).toBe('/jatekok/chess-game?sakk=m1');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('az elutasítás lezárja a kihívást', () => {
    setupChess();
    fireEvent.click(screen.getByText(/elutasítom/));
    expect(declineChessChallenge).toHaveBeenCalledWith('m1');
    expect(screen.queryByRole('alert')).toBeNull();
  });
});
