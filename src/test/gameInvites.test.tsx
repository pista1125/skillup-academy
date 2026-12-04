import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SpeedMathInvite } from '@/services/speedMathService';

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
