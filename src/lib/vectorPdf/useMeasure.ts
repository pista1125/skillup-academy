import { useEffect, useState } from 'react';
import { createMeasure, ensureScreenFonts } from './fonts';
import type { Measure } from './types';

/**
 * A beágyazott betűkészlet betöltése: a szövegmérő (PDF-hez) és a képernyős betű
 * (SVG-előnézethez). Amíg tölt, `measure` null; hiba esetén `fontError` igaz.
 */
export function useVectorMeasure(): { measure: Measure | null; fontError: boolean } {
  const [measure, setMeasure] = useState<Measure | null>(null);
  const [fontError, setFontError] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all([createMeasure(), ensureScreenFonts()])
      .then(([m]) => { if (alive) setMeasure(() => m); })
      .catch(() => { if (alive) setFontError(true); });
    return () => { alive = false; };
  }, []);
  return { measure, fontError };
}
