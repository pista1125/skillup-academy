import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { SpeedMathPlayer, SpeedMathSession } from '@/services/speedMathService';

const assignTeam = vi.fn(() => Promise.resolve());
vi.mock('@/services/speedMathService', async (orig) => ({
  ...(await orig<typeof import('@/services/speedMathService')>()),
  assignTeam: (...a: unknown[]) => assignTeam(...(a as [])),
  setTeams: () => Promise.resolve(),
}));

const { TeamPanel } = await import('@/components/math/games/villamszamolas/TeamPanel');

const session = { id: 's1', teams: 2 } as SpeedMathSession;
const p = (id: string, name: string, team: number) => ({ id, name, team, joinedAtMs: 0 }) as SpeedMathPlayer;
const players = [p('a', 'Anna', 0), p('b', 'Bence', 0), p('c', 'Csilla', 1)];

describe('kézi csapatbeosztás', () => {
  beforeEach(() => assignTeam.mockClear());

  it('kattintás a névre, majd a célcsapatra áthelyezi', () => {
    render(<TeamPanel session={session} players={players} />);
    fireEvent.click(screen.getByText('Bence'));
    expect(screen.getByText(/Bence kiválasztva/)).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Áthelyezés ide: Kék'));
    expect(assignTeam).toHaveBeenCalledWith('s1', 'b', 1);
  });

  it('a saját csapatára kattintva nem ír semmit', () => {
    render(<TeamPanel session={session} players={players} />);
    fireEvent.click(screen.getByText('Anna'));
    fireEvent.click(screen.getByTestId('team-0'));
    expect(assignTeam).not.toHaveBeenCalled();
  });

  it('áthúzással is áthelyez', () => {
    render(<TeamPanel session={session} players={players} />);
    const data = new Map<string, string>();
    const dataTransfer = { setData: (k: string, v: string) => data.set(k, v), getData: (k: string) => data.get(k) ?? '' };
    fireEvent.dragStart(screen.getByText('Csilla'), { dataTransfer });
    fireEvent.drop(screen.getByTestId('team-0'), { dataTransfer });
    expect(assignTeam).toHaveBeenCalledWith('s1', 'c', 0);
  });
});
