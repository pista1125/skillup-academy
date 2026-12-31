import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const state = vi.hoisted(() => ({ ent: {} as Record<string, unknown>, buy: vi.fn(), refund: vi.fn() }));
vi.mock('@/contexts/EntitlementsContext', () => ({ useEntitlements: () => state.ent }));
vi.mock('@/components/auth/AuthModal', () => ({ AuthModal: () => null }));
vi.mock('@/services/graduationPurchaseService', () => ({ startGraduationPurchase: state.buy, requestGraduationRefund: state.refund }));
vi.mock('@/components/math/graduation/archive/examResults', () => ({ useGradExamAttempts: () => ({ attempts: [], save: vi.fn(), signedIn: true }) }));
vi.mock('@/components/math/graduation/mock/GradMockRunner', () => ({ GradMockRunner: () => <div>FELADATLAP</div> }));

import { GraduationGate, GraduationOffer, GraduationReturnNotice } from '@/components/paywall/GraduationPaywall';
import { GraduationRefund } from '@/components/paywall/GraduationRefund';
import { GradMocks } from '@/components/math/graduation/mock/GradMocks';

const lvl = (has = false) => ({ hasAccess: has, validUntilMs: has ? Date.UTC(2028, 11, 31, 22, 59, 59) : null, refund: null as unknown });
const set = (o: { on?: boolean; signedIn?: boolean; has?: boolean; hasEmelt?: boolean; loading?: boolean }) => {
  state.ent = {
    signedIn: o.signedIn ?? true,
    fullAccess: false,
    graduation: {
      loading: o.loading ?? false, paywallEnabled: o.on ?? true, levels: { kozep: lvl(o.has), emelt: lvl(o.hasEmelt) },
      pricing: { price: 11990, nextPrice: 14990, nextPriceFrom: '2027-03-01', bundleDiscount: 3990 },
    },
  };
};
const show = (ui: JSX.Element, url = '/erettsegi') => render(<MemoryRouter initialEntries={[url]}>{ui}</MemoryRouter>);
const gate = (free: boolean) => show(<GraduationGate level="kozep" free={free}>TARTALOM</GraduationGate>);

beforeEach(() => {
  cleanup();
  state.buy.mockReset().mockResolvedValue(undefined);
});

describe('érettségi fizetőfal – felület', () => {
  it('a tartalom csak hozzáféréssel látszik, töltés közben sem villan fel', () => {
    for (const [o, free, visible] of [
      [{ on: false, signedIn: false }, false, true],
      [{ loading: true }, false, false],
      [{ signedIn: false }, true, false],
      [{}, true, true],
      [{}, false, false],
      [{ has: true }, false, true],
      [{ hasEmelt: true }, false, false],
    ] as const) {
      set(o);
      gate(free);
      expect(Boolean(screen.queryByText('TARTALOM')), JSON.stringify([o, free])).toBe(visible);
      cleanup();
    }
  });

  it('vásárolni csak a feltételek elfogadása után lehet, a látott áron', () => {
    set({});
    gate(false);
    expect(screen.getByText(/Bevezető ár 2027\. 02\. 28-ig, utána szintenként/)).toBeTruthy();
    const button = screen.getByRole('button', { name: /Megvásárolom/ }) as HTMLButtonElement;
    expect(screen.getByText(/napos pénz-visszafizetés/)).toBeTruthy();
    expect(screen.queryByText(/elveszítem/)).toBeNull();
    expect(button.disabled).toBe(true);
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(button);
    expect(state.buy).toHaveBeenCalledWith('kozep', 11990);
  });

  it('a két szint együtt kedvezményes; ha az egyik már megvan, csak a másik vehető meg', () => {
    set({});
    gate(false);
    fireEvent.click(screen.getByRole('radio', { name: /együtt/ }));
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /Megvásárolom: közép- és emelt szint/ }));
    expect(state.buy).toHaveBeenCalledWith('both', 19990);
    cleanup();
    set({ hasEmelt: true });
    gate(false);
    expect(screen.queryByRole('radio')).toBeNull();
    expect(screen.getByRole('button', { name: /Megvásárolom: középszint/ })).toBeTruthy();
  });

  it('próbaérettségi: az 1. megírható, a 2. a vásárlási kártyát nyitja', () => {
    set({});
    show(<GradMocks level="kozep" onOpenSubtopic={() => undefined} />);
    const locked = screen.getAllByRole('button', { name: /Megnyitom a teljes középszintű felkészítővel/ });
    expect(locked).toHaveLength(4);
    fireEvent.click(locked[0]);
    expect(screen.getByText(/Nyisd meg a teljes/)).toBeTruthy();
    expect(screen.queryByText('FELADATLAP')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Vissza/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Megírom' }));
    expect(screen.getByText('FELADATLAP')).toBeTruthy();
  });

  it('visszakérés: megerősítés után indul, kérés után nincs gomb', async () => {
    const deadlineMs = Date.UTC(2027, 0, 26, 22, 59, 59);
    const withRefund = (refund: unknown) => {
      set({ has: true });
      (state.ent.graduation as { levels: { kozep: { refund: unknown } } }).levels.kozep.refund = refund;
    };
    withRefund({ key: 'a', state: 'open', deadlineMs, bundle: false });
    state.refund.mockReset().mockResolvedValue({ auto: true });
    show(<GraduationRefund level="kozep" />);
    expect(screen.getByText(/2027\. 01\. 26-ig/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Visszakérem a pénzt' }));
    expect(state.refund).not.toHaveBeenCalled();
    fireEvent.click(await screen.findByRole('button', { name: /Igen, visszakérem/ }));
    expect(state.refund).toHaveBeenCalledWith('kozep');
    cleanup();
    withRefund({ key: 'a', state: 'requested', deadlineMs });
    show(<GraduationRefund level="kozep" />);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByText(/feldolgozás alatt/)).toBeTruthy();
    cleanup();
    withRefund(null);
    expect(show(<GraduationRefund level="kozep" />).container.textContent).toBe('');
  });

  it('visszatérés a fizetésből, és vásárlás után nincs ajánlat', () => {
    set({ has: true });
    show(<><GraduationReturnNotice /><GraduationOffer level="kozep" /></>, '/erettsegi?szint=kozep&vasarlas=success');
    expect(screen.getByRole('status').textContent).toContain('2028. 12. 31-ig');
    expect(screen.queryByText(/egyszeri díj/)).toBeNull();
    cleanup();
    show(<GraduationOffer level="emelt" />);
    expect(screen.getByText(/Teljes emelt szintű felkészítő/)).toBeTruthy();
  });
});
