/**
 * A PDF-be ágyazott NotoSans betűkészlet betöltése (lustán, mert nagy),
 * szövegmérő készítése, és ugyanennek a betűkészletnek a regisztrálása a
 * képernyős előnézethez.
 */
import { jsPDF } from 'jspdf';
import type { Measure } from './types';

export const PDF_FONT = 'NotoSans';
/** Az előnézet ugyanazt a betűkészletet használja ezen a néven. */
export const SCREEN_FONT = 'DzPdfNotoSans';

interface FontData { regular: string; bold: string }

let fontData: Promise<FontData> | null = null;

export function loadFontData(): Promise<FontData> {
  fontData ??= Promise.all([
    import('@/assets/fonts/NotoSans-Regular-base64'),
    import('@/assets/fonts/NotoSans-Bold-base64'),
  ]).then(([r, b]) => ({ regular: r.notoSansRegularBase64, bold: b.notoSansBoldBase64 }));
  return fontData;
}

export function registerPdfFonts(doc: jsPDF, data: FontData): void {
  doc.addFileToVFS('NotoSans-Regular.ttf', data.regular);
  doc.addFont('NotoSans-Regular.ttf', PDF_FONT, 'normal');
  doc.addFileToVFS('NotoSans-Bold.ttf', data.bold);
  doc.addFont('NotoSans-Bold.ttf', PDF_FONT, 'bold');
}

/** Szövegmérő a beágyazott betűkészlet tényleges betűszélességeivel. */
export async function createMeasure(): Promise<Measure> {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  registerPdfFonts(doc, await loadFontData());
  const cache = new Map<string, number>();
  return (text, sizePt, bold) => {
    const key = `${bold ? 'b' : 'r'}|${text}`;
    let unit = cache.get(key);
    if (unit === undefined) {
      doc.setFont(PDF_FONT, bold ? 'bold' : 'normal');
      doc.setFontSize(100);
      unit = doc.getTextWidth(text) / 100;
      cache.set(key, unit);
    }
    return unit * sizePt;
  };
}

let screenFonts: Promise<void> | null = null;

/** A betűkészlet regisztrálása a böngészőben, hogy az SVG-előnézet egyezzen a PDF-fel. */
export function ensureScreenFonts(): Promise<void> {
  if (typeof document === 'undefined' || typeof FontFace === 'undefined') return Promise.resolve();
  screenFonts ??= loadFontData().then(async (data) => {
    const faces = [
      new FontFace(SCREEN_FONT, `url(data:font/ttf;base64,${data.regular})`, { weight: '400' }),
      new FontFace(SCREEN_FONT, `url(data:font/ttf;base64,${data.bold})`, { weight: '700' }),
    ];
    await Promise.all(faces.map((f) => f.load()));
    faces.forEach((f) => document.fonts.add(f));
  });
  return screenFonts;
}
