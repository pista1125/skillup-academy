import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PlayRound } from '@/components/math/games/villamszamolas/PlayRound';
import type { RoundStats } from '@/components/math/games/villamszamolas/engine/types';

afterEach(() => vi.useRealTimers());

function answer(value: string) {
  const input = screen.getByLabelText('Válasz');
  fireEvent.change(input, { target: { value } });
  fireEvent.submit(input.closest('form')!);
}

describe('PlayRound', () => {
  it('Esc csak 8 mp után ugrik, és a kihagyás 0 pont', async () => {
    vi.useFakeTimers();
    const progress: RoundStats[] = [];
    render(<PlayRound typeIds={['g3-mult']} seed={1} durationSec={60} countdownSec={0} allowSkip onProgress={(s) => progress.push(s)} onFinish={() => {}} />);
    await act(async () => { vi.advanceTimersByTime(3000); });
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(progress).toHaveLength(0);
    await act(async () => { vi.advanceTimersByTime(5500); });
    expect(screen.getByText(/Ugrás/)).toBeTruthy();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(progress).toHaveLength(1);
    expect(progress[0]).toMatchObject({ skipped: 1, score: 0, answered: 1 });
  });

  it('ugrás kikapcsolva: nincs gomb, az Esc nem csinál semmit', async () => {
    vi.useFakeTimers();
    const progress: RoundStats[] = [];
    render(<PlayRound typeIds={['g3-mult']} seed={1} durationSec={60} countdownSec={0} onProgress={(s) => progress.push(s)} onFinish={() => {}} />);
    await act(async () => { vi.advanceTimersByTime(9000); });
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(progress).toHaveLength(0);
    expect(screen.queryByText(/Ugrás/)).toBeNull();
  });

  it('Szintlépő: 2 rossz válasz után egy évfolyammal lejjebb lép', async () => {
    vi.useFakeTimers();
    render(<PlayRound typeIds={[]} seed={3} durationSec={60} countdownSec={0} adaptive={{ startGrade: 4 }} onFinish={() => {}} />);
    expect(screen.getByText('Szint: 4. osztály')).toBeTruthy();
    answer('zzz');
    answer('zzz');
    expect(screen.getByText('Szint: 3. osztály')).toBeTruthy();
  });

  it('a lejárt kör eredménye tartalmazza az elért szintet', async () => {
    vi.useFakeTimers();
    const onFinish = vi.fn();
    render(<PlayRound typeIds={[]} seed={3} durationSec={30} countdownSec={0} adaptive={{ startGrade: 6 }} onFinish={onFinish} />);
    answer('zzz');
    await act(async () => { vi.advanceTimersByTime(31000); });
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onFinish.mock.calls[0][0]).toMatchObject({ maxLevel: 6, answered: 1, score: 0 });
  });
});
