import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/firebase', () => ({ db: {} }));

import { cleanSettings, deletePreset, savePreset, subscribePresets, type Preset, type PresetSettings } from '@/components/math/tools/idokitolto/presets';

const FALLBACK: PresetSettings = {
  title: 'Időkitöltő feladatlap', selected: [], mode: 'auto', counts: {}, density: 'normal', grouped: true, withKey: true, variants: false,
};

describe('időkitöltő – mentett összeállítások', () => {
  beforeEach(() => localStorage.clear());

  it('betöltéskor kiszűri az ismeretlen típusokat és a hibás értékeket', () => {
    const s = cleanSettings({
      title: 'Teszt', selected: ['w5-szorzas', 'nincs-ilyen', 'w5-szorzas', 42], mode: 'manual',
      counts: { 'w5-szorzas': 500, 'nincs-ilyen': 3, 'w5-sorrend': -2 }, density: 'fura', grouped: 'igen', withKey: false,
    }, FALLBACK);
    expect(s.selected).toEqual(['w5-szorzas']);
    expect(s.counts).toEqual({ 'w5-szorzas': 60, 'w5-sorrend': 1 });
    expect(s.mode).toBe('manual');
    expect(s.density).toBe('normal');
    expect(s.grouped).toBe(true);
    expect(s.withKey).toBe(false);
    expect(cleanSettings(null, FALLBACK)).toEqual(FALLBACK);
  });

  it('bejelentkezés nélkül a böngészőbe ment, azonos azonosítóval felülír, és törölhető', async () => {
    let list: Preset[] = [];
    const stop = subscribePresets(null, FALLBACK, (l) => { list = l; });
    const settings = { ...FALLBACK, selected: ['w5-szorzas', 'w5-sorrend'] };
    const id = await savePreset(null, { name: 'Bé osztály', settings, seed: 123 }, FALLBACK);
    await savePreset(null, { name: 'Alfa', settings, seed: 7 }, FALLBACK);
    expect(list.map((p) => p.name)).toEqual(['Alfa', 'Bé osztály']);
    await savePreset(null, { id, name: 'Bé osztály', settings: { ...settings, selected: ['w5-szorzas'] }, seed: 999 }, FALLBACK);
    expect(list).toHaveLength(2);
    const b = list.find((p) => p.id === id)!;
    expect(b.seed).toBe(999);
    expect(b.settings.selected).toEqual(['w5-szorzas']);
    await deletePreset(null, id);
    expect(list.map((p) => p.name)).toEqual(['Alfa']);
    stop();
  });
});
