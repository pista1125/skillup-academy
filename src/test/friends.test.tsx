import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { decideRequest, summarizeLinks, sendResultMessage, type FriendLinkDoc, type FriendsState } from '@/services/friendsService';

const link = (id: string, user_id: string, friend_id: string, status = 'pending'): FriendLinkDoc => ({ id, user_id, friend_id, status });

describe('barátok – kapcsolatok összesítése', () => {
  it('barát, beérkező és elküldött kérés szétválogatása', () => {
    const s = summarizeLinks(
      [link('a', 'me', 'anna', 'accepted'), link('b', 'bela', 'me'), link('c', 'me', 'cili'), link('d', 'dani', 'me', 'accepted')],
      ['me'],
    );
    expect(s.friendIds.sort()).toEqual(['anna', 'dani']);
    expect(s.incoming).toEqual([{ otherId: 'bela', requestId: 'b' }]);
    expect(s.outgoing).toEqual([{ otherId: 'cili', requestId: 'c' }]);
  });

  it('duplikált (mindkét irányú) elfogadott kapcsolat egy barátnak számít, a függő kérés eltűnik mellőle', () => {
    const s = summarizeLinks([link('a', 'me', 'anna', 'accepted'), link('b', 'anna', 'me', 'accepted'), link('c', 'anna', 'me')], ['me']);
    expect(s.friendIds).toEqual(['anna']);
    expect(s.incoming).toEqual([]);
  });

  it('régi alias-azonosító a sajátnak számít, önmagával nem lehet barát', () => {
    const s = summarizeLinks([link('a', 'old', 'anna', 'accepted'), link('b', 'me', 'old', 'accepted')], ['me', 'old']);
    expect(s.friendIds).toEqual(['anna']);
  });

  it('kölcsönösen függő kérésnél a beérkező (elfogadható) jelenik meg', () => {
    const s = summarizeLinks([link('a', 'me', 'bela'), link('b', 'bela', 'me')], ['me']);
    expect(s.incoming).toEqual([{ otherId: 'bela', requestId: 'b' }]);
    expect(s.outgoing).toEqual([]);
  });
});

describe('barátok – kérés küldése', () => {
  it('új kérés, ha nincs kapcsolat', () => {
    expect(decideRequest([], ['me'], 'anna')).toEqual({ kind: 'create' });
  });
  it('ha ő már jelölt engem, a küldés elfogadást jelent (kölcsönös elfogadás)', () => {
    expect(decideRequest([link('x', 'anna', 'me')], ['me'], 'anna')).toEqual({ kind: 'accept', requestId: 'x' });
  });
  it('nincs duplikált kérés és nincs önjelölés', () => {
    expect(decideRequest([link('x', 'me', 'anna')], ['me'], 'anna')).toEqual({ kind: 'already-sent' });
    expect(decideRequest([link('x', 'me', 'anna', 'accepted')], ['me'], 'anna')).toEqual({ kind: 'already-friends' });
    expect(decideRequest([], ['me'], 'me')).toEqual({ kind: 'self' });
  });
  it('magyar visszajelzés minden esetre', () => {
    expect(sendResultMessage('sent', 'Anna').text).toContain('elküldve');
    expect(sendResultMessage('accepted', 'Anna').text).toContain('barátok vagytok');
    expect(sendResultMessage('self', 'Anna').ok).toBe(false);
  });
});

// ---------- Villámszámolás párbaj: saját kód + barátlista + kódos jelölés ----------

const friendsMock: FriendsState = {
  loading: false,
  friends: [{ id: 'anna', full_name: 'Kiss Anna', user_code: '123456' }],
  incoming: [{ id: 'bela', full_name: 'Nagy Béla', requestId: 'r1' }],
  outgoing: [],
  relationOf: () => 'none',
};

vi.mock('@/services/friendsService', async (orig) => ({
  ...(await orig<typeof import('@/services/friendsService')>()),
  useFriends: () => friendsMock,
}));
vi.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({ user: { uid: 'me' }, profile: { full_name: 'Én', user_code: '654321' } }),
}));

it('párbaj: látszik a saját kód, a barát és a beérkező kérés jelzése', async () => {
  const { DuelView } = await import('@/components/math/games/villamszamolas/DuelView');
  render(
    <MemoryRouter>
      <DuelView initialSetup={{ typeIds: ['g3-mult'], durationSec: 60 }} onSetupChange={() => {}} onExit={() => {}} />
    </MemoryRouter>,
  );
  expect(screen.getByText('654 321')).toBeTruthy();
  expect(screen.getByText('Kiss Anna')).toBeTruthy();
  expect(screen.getByText(/1 barátkérés vár rád/)).toBeTruthy();
  expect(screen.getByLabelText('Kód alapján keresés')).toBeTruthy();
});
