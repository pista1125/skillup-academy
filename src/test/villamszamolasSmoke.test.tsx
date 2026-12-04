import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { it, expect } from 'vitest';
import VillamszamolasGame from '@/components/math/games/villamszamolas/VillamszamolasGame';
import { ProjectorView } from '@/components/math/games/villamszamolas/ProjectorView';

const wrap = (ui: React.ReactNode) => render(<MemoryRouter>{ui}</MemoryRouter>);

it('menu + modes render', () => {
  wrap(<VillamszamolasGame />);
  expect(screen.getByText('Kitűzőim')).toBeTruthy();
  for (const [card, expectText] of [['Szintlépő', 'Kezdő szint'], ['Napi kihívás', 'Mai ranglista'], ['Párbaj', 'Párbajt bejelentkezve'], ['Bajnokság', 'Bajnokságot bejelentkezve'], ['Egyéni gyakorlás', 'Szabályok']] as const) {
    fireEvent.click(screen.getAllByText(card)[0]);
    expect(screen.getAllByText(new RegExp(expectText)).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByLabelText('Vissza'));
  }
});

it('projector steps', () => {
  wrap(<ProjectorView initialSetup={{ typeIds: ['g3-mult'], durationSec: 60 }} onExit={() => {}} />);
  fireEvent.click(screen.getByText('Kivetítés indítása'));
  expect(screen.getByText('1. feladat')).toBeTruthy();
  fireEvent.keyDown(window, { key: ' ' });
  expect(screen.getByText('Elrejtés')).toBeTruthy();
  fireEvent.keyDown(window, { key: 'ArrowRight' });
  expect(screen.getByText('2. feladat')).toBeTruthy();
  fireEvent.keyDown(window, { key: 'ArrowLeft' });
  expect(screen.getByText('1. feladat')).toBeTruthy();
});
