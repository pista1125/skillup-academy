/**
 * Rajzutasítás-oldalak kirajzolása jsPDF-be – valódi szöveggel és vonalakkal;
 * raszterkép csak a felhasználó saját (feltöltött) képeinél kerül bele.
 */
import { jsPDF } from 'jspdf';
import { PDF_FONT, loadFontData, registerPdfFonts } from './fonts';
import type { Cmd, Page } from './types';

function rgb(hex: string | undefined): [number, number, number] {
  const h = (hex ?? '#000000').replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function shapeStyle(doc: jsPDF, c: { lw: number; stroke?: string; fill?: string }): string | null {
  const stroke = c.stroke ?? (c.fill ? undefined : '#000000');
  if (c.fill) doc.setFillColor(...rgb(c.fill));
  if (stroke) {
    doc.setDrawColor(...rgb(stroke));
    doc.setLineWidth(c.lw);
  }
  if (c.fill && stroke) return 'FD';
  if (c.fill) return 'F';
  return stroke ? 'S' : null;
}

function draw(doc: jsPDF, c: Cmd): void {
  switch (c.k) {
    case 'text':
      doc.setFont(PDF_FONT, c.bold ? 'bold' : 'normal');
      doc.setFontSize(c.size);
      doc.setTextColor(...rgb(c.color));
      doc.text(c.s, c.x, c.y, { align: c.align ?? 'left' });
      break;
    case 'line':
      doc.setDrawColor(...rgb(c.color));
      doc.setLineWidth(c.w);
      doc.setLineDashPattern(c.dash ?? [], 0);
      doc.line(c.x1, c.y1, c.x2, c.y2);
      if (c.dash) doc.setLineDashPattern([], 0);
      break;
    case 'rect': {
      const style = shapeStyle(doc, c);
      if (!style) break;
      if (c.dash) doc.setLineDashPattern(c.dash, 0);
      if (c.r) doc.roundedRect(c.x, c.y, c.w, c.h, c.r, c.r, style);
      else doc.rect(c.x, c.y, c.w, c.h, style);
      if (c.dash) doc.setLineDashPattern([], 0);
      break;
    }
    case 'circle': {
      const style = shapeStyle(doc, c);
      if (style) doc.circle(c.cx, c.cy, c.r, style);
      break;
    }
    case 'image': {
      const m = /^data:image\/(png|jpe?g|webp|gif)/i.exec(c.src);
      if (!m) break;
      try {
        doc.addImage(c.src, m[1].toUpperCase().replace('JPG', 'JPEG'), c.x, c.y, c.w, c.h);
      } catch (e) {
        console.warn('Kép kihagyva a PDF-ből:', e);
      }
      break;
    }
    case 'poly': {
      if (c.pts.length < 2) break;
      const style = shapeStyle(doc, c);
      if (!style) break;
      const [x0, y0] = c.pts[0];
      const deltas = c.pts.slice(1).map(([x, y], i) => [x - c.pts[i][0], y - c.pts[i][1]]);
      doc.lines(deltas, x0, y0, [1, 1], style, !!c.closed);
      break;
    }
  }
}

/** PDF-dokumentum készítése az oldalakból. */
export async function buildPdf(pages: Page[], title: string): Promise<jsPDF> {
  const first = pages[0] ?? { w: 297, h: 210 };
  const orient = (p: { w: number; h: number }) => (p.w > p.h ? 'landscape' : 'portrait');
  const doc = new jsPDF({ unit: 'mm', format: [first.w, first.h], orientation: orient(first) });
  registerPdfFonts(doc, await loadFontData());
  doc.setProperties({ title, creator: 'DiákZóna' });
  doc.setLineCap('round');
  doc.setLineJoin('round');
  pages.forEach((page, i) => {
    if (i > 0) doc.addPage([page.w, page.h], orient(page));
    page.cmds.forEach((c) => draw(doc, c));
  });
  return doc;
}

/** Fájlnévnek alkalmas alak: ékezetek nélkül, kötőjelekkel. */
export function safeFileName(title: string): string {
  const s = title.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return s || 'feladatlap';
}
