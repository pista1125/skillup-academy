import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SzamkirakoGame from '@/components/math/games/szamkirako/SzamkirakoGame';
import SzamegyenesGame from '@/components/math/games/szamegyenes/SzamegyenesGame';
import KincsvadaszatGame from '@/components/math/games/kincsvadaszat/KincsvadaszatGame';

const wrap = (ui: React.ReactNode) => render(<MemoryRouter>{ui}</MemoryRouter>);

/** Menü → Gyakorlás → Indulás → visszaszámlálás után a játék képernyője. */
async function startPractice() {
  fireEvent.click(screen.getByText('Gyakorlás'));
  fireEvent.click(screen.getByText(/Indulás/));
  await act(async () => {
    vi.advanceTimersByTime(3500);
  });
}

describe('új játékok – füstteszt', () => {
  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  it('Számkirakó: menü, kör indítása, kártyák és célszám, kirakás és ellenőrzés', async () => {
    vi.useFakeTimers();
    wrap(<SzamkirakoGame />);
    expect(screen.getByText(/Számkirakó/)).toBeTruthy();
    expect(screen.getByText('Napi kihívás')).toBeTruthy();
    expect(screen.getByText('Párbaj')).toBeTruthy();
    await startPractice();
    expect(screen.getByText('Rakd ki ezt a számot')).toBeTruthy();
    // az első kártya, egy művelet, a második kártya – az érték élőben megjelenik
    fireEvent.click(screen.getByLabelText(/^1\. kártya/));
    fireEvent.click(screen.getByLabelText('összeadás'));
    fireEvent.click(screen.getByLabelText(/^2\. kártya/));
    expect(document.body.textContent).toMatch(/=\s*−?\d/);
    fireEvent.click(screen.getByText('Ellenőrzés'));
    expect(screen.getAllByText(/több|kevesebb|Pontos|minden kártyát/).length).toBeGreaterThan(0);
  });

  it('Számegyenes-futam: kör indítása, számegyenes megjelenik', async () => {
    vi.useFakeTimers();
    wrap(<SzamegyenesGame />);
    await startPractice();
    expect(screen.getByLabelText(/^Számegyenes/)).toBeTruthy();
    expect(screen.getAllByText(/Hol van|Mennyi a zölddel jelölt szám/).length).toBeGreaterThan(0);
  });

  it('Kincsvadászat: kör indítása, koordináta-rendszer és az első nyom', async () => {
    vi.useFakeTimers();
    wrap(<KincsvadaszatGame />);
    await startPractice();
    expect(screen.getByRole('img', { name: /Koordináta-rendszer/ })).toBeTruthy();
    expect(screen.getByText(/Nyomok \(1 \//)).toBeTruthy();
    fireEvent.click(screen.getByText(/Következő nyom/));
    expect(screen.getByText(/Nyomok \(2 \//)).toBeTruthy();
  });
});
