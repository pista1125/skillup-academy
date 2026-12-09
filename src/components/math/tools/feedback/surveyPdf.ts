/**
 * A matematikaórás visszajelző lap tanári összesítője vektorosan (álló A4).
 * Válaszarányok sávdiagramon, rangsorok, és az összes szöveges válasz;
 * ami nem fér el, a következő oldalra folytatódik.
 */
import { footerCmd, stackLines, textCmd } from '@/lib/vectorPdf/blocks';
import { wrapInline } from '@/lib/vectorPdf/inline';
import { shift, type Cmd, type Measure, type Page } from '@/lib/vectorPdf/types';
import { MATH_SURVEY_TEMPLATE } from '@/data/mathSurveyTemplate';
import type { SurveyResponse } from '@/types/surveyFeedback';

const W = 210;
const H = 297;
const M = 16;
const CW = W - 2 * M;
const BOTTOM = H - 16;
const INK = '#0f172a';
const SUB = '#475569';
const MUTED = '#94a3b8';
const LINE = '#e2e8f0';

interface Opt { value: string; label: string; score?: number }
export interface OptionStat { label: string; count: number; pct: number }

const questionById = (id: string) => {
  for (const s of MATH_SURVEY_TEMPLATE.sections) for (const q of s.questions) if (q.id === id) return q;
  return undefined;
};
const optionsOf = (id: string): Opt[] => (questionById(id)?.options ?? []) as Opt[];

/** Az emojikat és a betűkészletben nem szereplő jeleket kihagyja a diákok szövegeiből. */
export const cleanText = (s: string): string =>
  s.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{200D}\u{E000}-\u{F8FF}]/gu, '')
    .replace(/[ \t]+/g, ' ').trim();

/** Egyválasztós kérdés: arányok és a pontozott válaszok átlaga (0 pontos választ nem számol). */
export function singleStats(responses: SurveyResponse[], id: string): { rows: OptionStat[]; avg: number | null } {
  const opts = optionsOf(id);
  const n = responses.length;
  let sum = 0;
  let scored = 0;
  const rows = opts.map((o) => {
    const count = responses.filter((r) => r.answers?.[id] === o.value).length;
    if (typeof o.score === 'number' && o.score > 0) { sum += o.score * count; scored += count; }
    return { label: o.label, count, pct: n ? Math.round((count / n) * 100) : 0 };
  });
  return { rows, avg: scored ? sum / scored : null };
}

/** Többválasztós kérdés: szavazatok csökkenő sorrendben. */
export function multiStats(responses: SurveyResponse[], id: string): OptionStat[] {
  const n = responses.length;
  return optionsOf(id)
    .map((o) => {
      const count = responses.filter((r) => Array.isArray(r.answers?.[id]) && r.answers[id].includes(o.value)).length;
      return { label: o.label, count, pct: n ? Math.round((count / n) * 100) : 0 };
    })
    .sort((a, b) => b.count - a.count);
}

export function textAnswers(responses: SurveyResponse[], id: string, part?: 'first' | 'second'): string[] {
  return responses
    .map((r) => (part ? r.answers?.[id]?.[part] : r.answers?.[id]))
    .filter((t): t is string => typeof t === 'string')
    .map(cleanText)
    .filter((t) => t.length > 0);
}

const fmtAvg = (a: number | null) => (a === null ? '–' : a.toFixed(1).replace('.', ','));

export interface SurveyReportInput {
  className: string;
  dateLabel: string;
  responses: SurveyResponse[];
}

export function buildSurveyPages({ className, dateLabel, responses }: SurveyReportInput, measure: Measure): Page[] {
  const pages: Page[] = [];
  let cmds: Cmd[] = [];
  let y = 0;
  const n = responses.length;

  const newPage = (first: boolean) => {
    cmds = [];
    pages.push({ w: W, h: H, cmds });
    if (first) return;
    cmds.push(textCmd(M, M + 3, `Visszajelző lap összesítő – ${className}`, 9, { bold: true, color: SUB }));
    cmds.push(textCmd(W - M, M + 3, dateLabel, 9, { color: MUTED, align: 'right' }));
    cmds.push({ k: 'line', x1: M, y1: M + 5.5, x2: W - M, y2: M + 5.5, w: 0.3, color: LINE });
    y = M + 12;
  };
  const ensure = (h: number) => { if (y + h > BOTTOM) newPage(false); };

  const heading = (s: string, color = INK) => {
    y += 3;
    ensure(40); // a címsor ne maradjon egyedül a lap alján
    cmds.push(textCmd(M, y, s.toUpperCase(), 10, { bold: true, color }));
    cmds.push({ k: 'line', x1: M, y1: y + 2, x2: W - M, y2: y + 2, w: 0.3, color: LINE });
    y += 8;
  };

  /** Egy kérdés sávdiagramja a megadott oszlopban; visszaadja a magasságát. */
  const barCard = (x: number, top: number, w: number, title: string, rows: OptionStat[], color: string, avg?: string, draw = true): number => {
    const labelW = Math.min(w * 0.46, Math.max(...rows.map((r) => measure(r.label, 8))) + 2);
    const valW = measure('100% (99)', 8, true) + 1;
    let yy = top + 4;
    if (draw) {
      cmds.push(textCmd(x, yy, title, 9, { bold: true, color: INK }));
      if (avg) cmds.push(textCmd(x + w, yy, avg, 9, { bold: true, color, align: 'right' }));
    }
    yy += 3;
    for (const r of rows) {
      const barX = x + labelW;
      const barW = w - labelW - valW - 1;
      if (draw) {
        cmds.push(textCmd(x, yy + 3, r.label, 8, { color: SUB }));
        cmds.push({ k: 'rect', x: barX, y: yy + 0.6, w: barW, h: 3, lw: 0, fill: '#f1f5f9' });
        if (r.pct > 0) cmds.push({ k: 'rect', x: barX, y: yy + 0.6, w: (barW * r.pct) / 100, h: 3, lw: 0, fill: color });
        cmds.push(textCmd(x + w, yy + 3, `${r.pct}% (${r.count})`, 8, { bold: true, color: INK, align: 'right' }));
      }
      yy += 4.6;
    }
    return yy - top + 1;
  };

  /** Kérdéskártyák két oszlopban. */
  const cardGrid = (cards: { title: string; rows: OptionStat[]; color: string; avg?: string }[]) => {
    const gap = 8;
    const cw = (CW - gap) / 2;
    for (let i = 0; i < cards.length; i += 2) {
      const pair = cards.slice(i, i + 2);
      const h = Math.max(...pair.map((c) => barCard(0, 0, cw, c.title, c.rows, c.color, c.avg, false)));
      ensure(h + 2);
      pair.forEach((c, j) => barCard(M + j * (cw + gap), y, cw, c.title, c.rows, c.color, c.avg));
      y += h + 3;
    }
  };

  /** Rangsor (többválasztós kérdés) teljes szélességben. */
  const ranking = (rows: OptionStat[], color: string, unit: string) => {
    const labelW = Math.max(...rows.map((r) => measure(`${rows.length}. ${r.label}`, 8.5))) + 4;
    const valW = measure(`99 ${unit} (100%)`, 8.5, true) + 2;
    const barW = CW - labelW - valW;
    const max = Math.max(1, ...rows.map((r) => r.count));
    rows.forEach((r, i) => {
      ensure(5);
      cmds.push(textCmd(M, y + 3, `${i + 1}.`, 8.5, { bold: true, color }));
      cmds.push(textCmd(M + 5, y + 3, r.label, 8.5, { color: SUB }));
      cmds.push({ k: 'rect', x: M + labelW, y: y + 0.6, w: barW, h: 3.2, lw: 0, fill: '#f1f5f9' });
      if (r.count > 0) cmds.push({ k: 'rect', x: M + labelW, y: y + 0.6, w: (barW * r.count) / max, h: 3.2, lw: 0, fill: color });
      cmds.push(textCmd(W - M, y + 3, `${r.count} ${unit} (${r.pct}%)`, 8.5, { bold: true, color: INK, align: 'right' }));
      y += 5;
    });
    y += 4;
  };

  /** Szöveges válaszok listája; minden válasz külön, tördelve. */
  const quotes = (title: string, list: string[], color: string) => {
    ensure(14);
    cmds.push({ k: 'rect', x: M, y: y - 1, w: 1.2, h: 5.5, lw: 0, fill: color });
    cmds.push(textCmd(M + 3.5, y + 3, `${title} (${list.length})`, 9.5, { bold: true, color: INK }));
    y += 8;
    if (!list.length) {
      cmds.push(textCmd(M + 3.5, y + 2, 'Nem érkezett szöveges válasz.', 8.5, { color: MUTED }));
      y += 8;
      return;
    }
    for (const t of list) {
      const para = stackLines(wrapInline([`„${t}”`], 8.5, CW - 8, measure, { color: '#334155' }), 8.5, CW - 8, 'left', 0.2);
      ensure(para.h + 2);
      cmds.push({ k: 'circle', cx: M + 4.6, cy: y + para.firstBaseline - 1, r: 0.55, lw: 0, fill: color });
      cmds.push(...shift(para.cmds, M + 7, y));
      y += para.h + 2;
    }
    y += 4;
  };

  // ── 1. oldal fejléce ──
  newPage(true);
  y = M + 4;
  cmds.push(textCmd(M, y, 'DiákZóna', 13, { bold: true, color: '#4338ca' }));
  const tagX = M + measure('DiákZóna', 13, true) + 3;
  const tag = 'TANÁRI ELEMZŐ RIPORT';
  cmds.push({ k: 'rect', x: tagX, y: y - 3.3, w: measure(tag, 7, true) + 3, h: 4.4, lw: 0, fill: '#e0e7ff' });
  cmds.push(textCmd(tagX + 1.5, y - 0.2, tag, 7, { bold: true, color: '#3730a3' }));
  cmds.push(textCmd(M, y + 7, 'Visszajelző lap összesítő', 15, { bold: true, color: INK }));
  cmds.push(textCmd(M, y + 12, 'Gondolatok a matematikaórákról', 9.5, { color: SUB }));
  const meta: [string, string][] = [['Osztály:', className], ['Dátum:', dateLabel], ['Kitöltők száma:', `${n} diák`]];
  meta.forEach(([k, v], i) => {
    const vy = y + i * 5;
    cmds.push(textCmd(W - M, vy, v, 9, { bold: true, color: i === 2 ? '#4338ca' : INK, align: 'right' }));
    cmds.push(textCmd(W - M - measure(v, 9, true) - 1.5, vy, k, 9, { color: MUTED, align: 'right' }));
  });
  y += 16;
  cmds.push({ k: 'line', x1: M, y1: y, x2: W - M, y2: y, w: 0.8, color: '#4f46e5' });
  y += 5;

  // ── Mutatók ──
  const q1 = singleStats(responses, 'q1_love_math');
  const q2 = singleStats(responses, 'q2_comprehension');
  const q3 = singleStats(responses, 'q3_courage_ask');
  const q4 = singleStats(responses, 'q4_explanation');
  const q5 = singleStats(responses, 'q5_atmosphere');
  const kpis: [string, number | null, number, string, string, string][] = [
    ['Matek kedveltsége', q1.avg, 5, '#4f46e5', '#eef2ff', '#c7d2fe'],
    ['Anyag megértése', q2.avg, 4, '#059669', '#ecfdf5', '#a7f3d0'],
    ['Kérdezési bátorság', q3.avg, 5, '#d97706', '#fffbeb', '#fde68a'],
    ['Órai hangulat', q5.avg, 4, '#9333ea', '#faf5ff', '#e9d5ff'],
  ];
  const kw = (CW - 3 * 4) / 4;
  kpis.forEach(([label, avg, of, color, fill, stroke], i) => {
    const x = M + i * (kw + 4);
    cmds.push({ k: 'rect', x, y, w: kw, h: 19, lw: 0.3, stroke, fill });
    cmds.push(textCmd(x + kw / 2, y + 5, label.toUpperCase(), 7, { bold: true, color, align: 'center' }));
    const big = fmtAvg(avg);
    const tail = ` / ${of}`;
    const bw = measure(big, 17, true) + measure(tail, 9);
    cmds.push(textCmd(x + (kw - bw) / 2, y + 13, big, 17, { bold: true, color: INK }));
    cmds.push(textCmd(x + (kw - bw) / 2 + measure(big, 17, true), y + 13, tail, 9, { color: SUB }));
    cmds.push(textCmd(x + kw / 2, y + 17, 'átlag', 7, { color: SUB, align: 'center' }));
  });
  y += 27;

  heading('1. Hogyan érzik magukat a matematikaórákon?');
  cardGrid([
    { title: 'Mennyire szereted a matekórákat?', rows: q1.rows, color: '#6366f1', avg: `átlag ${fmtAvg(q1.avg)}/5` },
    { title: 'Tananyag megértése', rows: q2.rows, color: '#10b981', avg: `átlag ${fmtAvg(q2.avg)}/4` },
    { title: 'Kérdezési, hibázási bátorság', rows: q3.rows, color: '#f59e0b', avg: `átlag ${fmtAvg(q3.avg)}/5` },
    { title: 'A tanári magyarázat', rows: q4.rows, color: '#6366f1', avg: `átlag ${fmtAvg(q4.avg)}/4` },
    { title: 'Az órák hangulata', rows: q5.rows, color: '#a855f7', avg: `átlag ${fmtAvg(q5.avg)}/4` },
  ]);
  y += 3;

  heading('2. Mi segíti leginkább a tanulásukat?');
  ranking(multiStats(responses, 'q6_helps_most'), '#6366f1', 'szavazat');

  heading('3. A DiákZóna használata', '#6b21a8');
  const q8 = singleStats(responses, 'q8_diakzona_frequency');
  const q9 = singleStats(responses, 'q9_diakzona_helpfulness');
  const q10 = singleStats(responses, 'q10_diakzona_usability');
  cardGrid([
    { title: 'Használat gyakorisága', rows: q8.rows, color: '#a855f7' },
    { title: 'Segítség a tanulásban', rows: q9.rows, color: '#a855f7', avg: `átlag ${fmtAvg(q9.avg)}/4` },
    { title: 'Kezelhetőség, keresés', rows: q10.rows, color: '#a855f7', avg: `átlag ${fmtAvg(q10.avg)}/4` },
  ]);
  y += 3;

  heading('4. Mit szeretnének gyakrabban az órákon?');
  ranking(multiStats(responses, 'q14_wishes'), '#059669', 'db');

  heading('5. A diákok szöveges válaszai');
  quotes('Mi az, amit a tanár jól csinál?', textAnswers(responses, 'q12_teacher_strengths'), '#10b981');
  quotes('Min változtasson a tanár?', textAnswers(responses, 'q13_teacher_changes'), '#f59e0b');
  quotes('Mi nehezíti leginkább a tanulást?', textAnswers(responses, 'q7_hardest_thing'), '#64748b');
  quotes('Egyetlen dolog, amitől jobb lenne az óra', textAnswers(responses, 'q15_one_magic_thing'), '#6366f1');
  quotes('A DiákZónában tetszik', textAnswers(responses, 'q11_diakzona_feedback', 'first'), '#a855f7');
  quotes('A DiákZónán változtatnék', textAnswers(responses, 'q11_diakzona_feedback', 'second'), '#a855f7');
  quotes('Egyéb gondolatok', textAnswers(responses, 'q16_additional_thoughts'), '#94a3b8');

  pages.forEach((p, i) => {
    p.cmds.push(footerCmd(W, H, 'Készült a DiákZóna Visszajelző lapjával'));
    p.cmds.push(textCmd(W - M, H - 7, `${i + 1} / ${pages.length}. oldal`, 7, { color: MUTED, align: 'right' }));
  });
  return pages;
}

