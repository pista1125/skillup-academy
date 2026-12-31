import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const state = vi.hoisted(() => ({ ent: {} as Record<string, unknown>, sessions: [] as unknown[], priceFull: 69000 }));
vi.mock('@/contexts/EntitlementsContext', () => ({ useEntitlements: () => state.ent }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { uid: 'u' }, isAdmin: false }) }));
vi.mock('@/components/auth/AuthModal', () => ({ AuthModal: () => null }));
vi.mock('@/services/subscriptionService', () => ({ openSubscriptionPortal: vi.fn() }));
vi.mock('@/services/graduationPurchaseService', () => ({ requestGraduationRefund: vi.fn() }));
vi.mock('@/services/liveClassService', async () => {
  const { DEFAULT_LIVE_SETTINGS } = await import('@/components/math/graduation/live/schedule');
  return {
    subscribeLiveSettings: (cb: (s: unknown) => void) => (cb({ ...DEFAULT_LIVE_SETTINGS, priceSingle: 3000, priceWeek: 5000, priceFull: state.priceFull }), () => undefined),
    subscribeLiveSessions: (cb: (s: unknown) => void) => (cb(state.sessions), () => undefined),
    subscribeMyRegistrations: () => () => undefined,
    startLiveCheckout: vi.fn(),
  };
});

import { LiveClassesPage } from '@/components/math/graduation/live/LiveClassesPage';
import { MySubscriptions } from '@/components/paywall/MySubscriptions';

const until = Date.UTC(2100, 11, 31);
const lvl = (has: boolean, refund: unknown = null) => ({ hasAccess: has, validUntilMs: has ? until : null, refund });
const setEnt = (kozep: unknown, emelt: unknown) => {
  state.ent = {
    subscriptions: [], teacherGrant: null, fullAccess: false, loading: false,
    graduation: { loading: false, paywallEnabled: true, levels: { kozep, emelt }, pricing: { price: 11990, nextPrice: null, nextPriceFrom: null, bundleDiscount: 3990 } },
  };
};
const show = (ui: JSX.Element) => render(<MemoryRouter>{ui}</MemoryRouter>);
const page = () => show(<LiveClassesPage onOpenTopic={() => undefined} />);

beforeEach(() => {
  cleanup();
  state.priceFull = 69000;
  // 16 hét, heti két óra, a jövőben
  state.sessions = Array.from({ length: 32 }, (_, i) => ({
    id: `s${i}`, week: Math.floor(i / 2) + 1, day: i % 2 ? 'thu' : 'tue', kind: i % 2 ? 'practice' : 'theory', title: `Óra ${i}`,
    startsAt: new Date(Date.UTC(2099, 0, 1 + i)), durationMin: 60, status: 'scheduled',
  }));
});

describe('élő órák: ajándék a teljes csomaghoz', () => {
  it('egy óránál a feltételt, az összesnél az ajándékot mutatja a kosár', () => {
    setEnt(lvl(false), lvl(false));
    page();
    expect(screen.getByText('Ajándék a teljes csomaghoz')).toBeTruthy();
    fireEvent.click(screen.getAllByRole('checkbox')[0]);
    expect(screen.getByText(/ajándékba kapod a teljes középszintű/).parentElement!.textContent).toMatch(/mind a 32 órát \(még 66.000 Ft\)/);
    fireEvent.click(screen.getAllByRole('button', { name: 'Mindet kiválasztom' })[0]);
    expect(screen.getByText('Ajándékod:')).toBeTruthy();
  });

  it('nem ígér ajándékot, ha az összes óra nem ad csomagárat, vagy a középszint már megvan', () => {
    setEnt(lvl(false), lvl(false));
    state.sessions = state.sessions.slice(0, 4);
    page();
    expect(screen.queryByText('Ajándék a teljes csomaghoz')).toBeNull();
    cleanup();
    setEnt(lvl(true), lvl(false));
    page();
    expect(screen.queryByText('Ajándék a teljes csomaghoz')).toBeNull();
  });
});

describe('Profil: érettségi szintenként', () => {
  const refund = (key: string, bundle: boolean) => ({ key, state: 'open', deadlineMs: until, bundle });
  const buttons = () => screen.getAllByRole('button', { name: 'Visszakérem a pénzt' });

  it('külön vásárlásnál két visszakérés, együttesnél egy', () => {
    setEnt(lvl(true, refund('a', false)), lvl(true, refund('b', false)));
    show(<MySubscriptions />);
    expect(buttons()).toHaveLength(2);
    cleanup();
    setEnt(lvl(true, refund('a', true)), lvl(true, refund('a', true)));
    show(<MySubscriptions />);
    expect(buttons()).toHaveLength(1);
    fireEvent.click(buttons()[0]);
    expect(screen.getByText(/mindkettőhöz megszűnik/)).toBeTruthy();
  });

  it('csak a megvett szint látszik megnyitva', () => {
    setEnt(lvl(false), lvl(true));
    show(<MySubscriptions />);
    expect(screen.getAllByText('Megnyitva')).toHaveLength(1);
    expect(screen.getByText('Megnyitva').closest('li')!.textContent).toContain('Emelt szint');
  });
});
