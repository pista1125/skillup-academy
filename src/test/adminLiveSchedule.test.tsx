import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AdminLiveClassesPanel } from '@/components/admin/AdminLiveClassesPanel';
import { buildLiveSchedule, DEFAULT_LIVE_SETTINGS } from '@/components/math/graduation/live/schedule';
import * as service from '@/services/liveClassService';

// Az éles állapot: csütörtökre már 17:30 van mentve, de az órák 17:00-n maradtak.
const saved = { ...DEFAULT_LIVE_SETTINGS, thuTime: '17:30' };
const makeSessions = () =>
  buildLiveSchedule().map((s) => ({ ...s, startsAt: new Date(s.startsAtIso), status: 'scheduled' as const, materialPath: null }));
const push = vi.hoisted(() => ({ sessions: (_: unknown) => {} }));

vi.mock('@/lib/firebase', () => ({ db: {}, default: {} }));
vi.mock('@/services/liveClassService', async () => {
  const off = () => () => {};
  return {
    subscribeLiveSettings: vi.fn(off),
    subscribeLiveSessions: vi.fn(off),
    subscribeMeetLink: vi.fn(off),
    subscribeAllRegistrations: vi.fn(off),
    subscribeLiveOrders: vi.fn(off),
    subscribeTeacherMaterials: vi.fn(off),
    applyLiveSchedule: vi.fn(async () => {}),
    updateLiveSession: vi.fn(async () => {}),
    seedMissingSessions: vi.fn(async () => 0),
    sendLiveNotice: vi.fn(async () => 0),
    formatSessionDate: (d: Date) => d.toISOString(),
    toLocalInputValue: (d: Date) => {
      const p = (n: number) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
    },
  };
});

describe('admin: élő órák időpontjai', { timeout: 20_000 }, () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-15T12:00:00Z') });
    vi.mocked(service.subscribeLiveSettings).mockImplementation((cb) => (cb(saved), () => {}));
    vi.mocked(service.subscribeLiveSessions).mockImplementation((cb) => {
      push.sessions = cb as (x: unknown) => void;
      cb(makeSessions());
      return () => {};
    });
    vi.mocked(service.applyLiveSchedule).mockClear();
    vi.mocked(service.updateLiveSession).mockClear();
    return () => vi.useRealTimers();
  });

  it('az elmentett, de nem érvényesített időt felajánlja, és az új kezdődátum minden órát áthelyez', async () => {
    render(<AdminLiveClassesPanel />);
    expect(screen.getByRole('button', { name: /Időpontok mentése \(16 óra\)/ })).toHaveProperty('disabled', false);
    fireEvent.change(screen.getByLabelText('Első óra (kedd)'), { target: { value: '2027-01-19' } });
    fireEvent.click(screen.getByRole('button', { name: /Időpontok mentése \(32 óra\)/ }));
    await waitFor(() => expect(service.applyLiveSchedule).toHaveBeenCalledTimes(1));
    const [settings, changes] = vi.mocked(service.applyLiveSchedule).mock.calls[0];
    expect(settings).toMatchObject({ firstTuesday: '2027-01-19', thuTime: '17:30' });
    expect(changes).toHaveLength(32);
    expect(screen.queryByText(/2 óra az írásbeli érettségi/)).not.toBeNull();
  });

  it('egy óra nem mentett új dátumát egy közbeni adatfrissítés nem dobja el, és a mentés elküldi', async () => {
    render(<AdminLiveClassesPanel />);
    fireEvent.click(screen.getAllByTitle('Időpont módosítása')[0]);
    fireEvent.change(screen.getByLabelText('Dátum és kezdés'), { target: { value: '2027-01-13T18:00' } });
    const { act } = await import('react');
    act(() => push.sessions(makeSessions()));
    expect((screen.getByLabelText('Dátum és kezdés') as HTMLInputElement).value).toBe('2027-01-13T18:00');
    fireEvent.click(screen.getAllByRole('button', { name: 'Mentés' }).at(-1)!);
    await waitFor(() => expect(service.updateLiveSession).toHaveBeenCalledTimes(1));
    const [id, patch] = vi.mocked(service.updateLiveSession).mock.calls[0];
    expect(id).toBe('2027-01-12');
    expect(patch.startsAt).toEqual(new Date('2027-01-13T18:00'));
  });
});
