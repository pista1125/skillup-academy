/**
 * Élő érettségi felkészítő órák – a Cloud Functions tiszta (Firebase nélküli) segédfüggvényei:
 * árszámítás, naptárfájl (.ics), visszaigazoló e-mail.
 * Tesztek: functions/test/liveClasses.test.mjs
 */

export interface LivePrices {
  priceSingle: number;
  priceWeek: number;
  priceFull: number;
}

export interface PricedSession {
  id: string;
  week: number;
}

export interface LivePrice {
  total: number;
  pairWeeks: number;
  singles: number;
  fullPackage: boolean;
  saving: number;
}

export const DEFAULT_LIVE_PRICES: LivePrices = { priceSingle: 3000, priceWeek: 5000, priceFull: 69000 };

/**
 * Ár a kiválasztott alkalmakra – PONTOSAN úgy, mint a kliens:
 * src/components/math/graduation/live/schedule.ts → priceSelection (a kettőt együtt kell módosítani).
 */
export function priceSelection(selected: PricedSession[], purchasable: PricedSession[], prices: LivePrices): LivePrice {
  const perWeek = new Map<number, number>();
  selected.forEach((s) => perWeek.set(s.week, (perWeek.get(s.week) || 0) + 1));
  let pairWeeks = 0;
  let singles = 0;
  perWeek.forEach((n) => {
    pairWeeks += Math.floor(n / 2);
    singles += n % 2;
  });
  const sum = pairWeeks * prices.priceWeek + singles * prices.priceSingle;
  const ids = new Set(selected.map((s) => s.id));
  const all = purchasable.length > 0 && purchasable.every((s) => ids.has(s.id));
  const fullPackage = all && prices.priceFull < sum;
  const total = fullPackage ? prices.priceFull : sum;
  return { total, pairWeeks, singles, fullPackage, saving: selected.length * prices.priceSingle - total };
}

/** Az árak beolvasása a config/live_classes dokumentumból, ésszerűségi ellenőrzéssel. */
export function readPrices(raw: Record<string, unknown> | undefined): LivePrices {
  const pick = (k: keyof LivePrices) => {
    const v = Number(raw?.[k]);
    return Number.isInteger(v) && v >= 100 && v <= 500_000 ? v : DEFAULT_LIVE_PRICES[k];
  };
  return { priceSingle: pick('priceSingle'), priceWeek: pick('priceWeek'), priceFull: pick('priceFull') };
}

/** A kliens által küldött alkalom-azonosítók: YYYY-MM-DD, egyediek, legfeljebb 40. */
export function parseSessionIds(raw: unknown): string[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 40) return null;
  const ids = raw.map((x) => (typeof x === 'string' ? x.trim() : ''));
  if (ids.some((id) => !/^\d{4}-\d{2}-\d{2}$/.test(id))) return null;
  return [...new Set(ids)].sort();
}

export const registrationId = (uid: string, sessionId: string) => `${uid}__${sessionId}`;

export interface MailSession {
  id: string;
  title: string;
  startsAtMs: number;
  durationMin: number;
}

const TZ = 'Europe/Budapest';

export const huDay = (ms: number) =>
  new Date(ms).toLocaleDateString('hu-HU', { timeZone: TZ, month: 'long', day: 'numeric', weekday: 'long' });
export const huTime = (ms: number) =>
  new Date(ms).toLocaleTimeString('hu-HU', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
export const formatFt = (n: number) => `${n.toLocaleString('hu-HU').replace(/\u00a0/g, ' ')} Ft`;

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Rövid tételnév a számlára. */
export function invoiceItemLabel(count: number, fullPackage: boolean): string {
  return fullPackage
    ? `Élő érettségi felkészítő – teljes csomag (${count} online óra)`
    : `Élő érettségi felkészítő – ${count} online óra`;
}

// ---------- Naptár (.ics) ----------

const icsDate = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** Sorhajtogatás 75 oktetnél (RFC 5545). */
function fold(line: string): string {
  const out: string[] = [];
  let cur = '';
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch, 'utf8') > 73) {
      out.push(cur);
      cur = ' ' + ch;
    } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n');
}

export function buildIcs(sessions: MailSession[], meetLink: string | null, nowMs = Date.now()): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DiakZona//Elo erettsegi orak//HU', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const s of sessions) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:live-${s.id}@diakzona.hu`,
      `DTSTAMP:${icsDate(nowMs)}`,
      `DTSTART:${icsDate(s.startsAtMs)}`,
      `DTEND:${icsDate(s.startsAtMs + s.durationMin * 60_000)}`,
      `SUMMARY:${icsText(`Érettségi felkészítő: ${s.title}`)}`,
      `DESCRIPTION:${icsText(`DiákZóna élő érettségi felkészítő óra.${meetLink ? `\nCsatlakozás: ${meetLink}` : ''}\nProfil: https://diakzona.hu/profil?tab=orak`)}`,
      ...(meetLink ? [`LOCATION:${icsText(meetLink)}`, `URL:${meetLink}`] : []),
      'BEGIN:VALARM',
      'TRIGGER:-PT30M',
      'ACTION:DISPLAY',
      'DESCRIPTION:Érettségi felkészítő óra 30 perc múlva',
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

// ---------- Visszaigazoló e-mail ----------

export function buildConfirmationHtml(p: {
  name: string;
  sessions: MailSession[];
  total: number;
  meetLink: string | null;
  attachedPdfIds: string[];
}): string {
  const rows = p.sessions
    .map(
      (s) => `
        <tr>
          <td style="padding: 8px 10px; border-bottom: 1px solid #e2e8f0; white-space: nowrap; color: #334155;">${escapeHtml(huDay(s.startsAtMs))}<br/><b>${huTime(s.startsAtMs)}</b></td>
          <td style="padding: 8px 10px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${escapeHtml(s.title)}${p.attachedPdfIds.includes(s.id) ? ' <span style="color:#059669;font-size:12px;">📎 PDF csatolva</span>' : ''}</td>
        </tr>`,
    )
    .join('');
  const meet = p.meetLink
    ? `<div style="text-align: center; margin: 24px 0;">
        <a href="${escapeHtml(p.meetLink)}" style="background-color: #00832d; color: #ffffff; padding: 14px 28px; font-weight: bold; text-decoration: none; border-radius: 10px; display: inline-block; font-size: 16px;">🎥 Csatlakozás a Google Meet órához</a>
        <p style="font-size: 12px; color: #64748b; margin-top: 8px;">Minden órára ugyanez a link. Kérlek, pár perccel a kezdés előtt csatlakozz, a teljes neveddel.</p>
      </div>`
    : `<p style="font-size: 14px; background: #fef9c3; padding: 12px; border-radius: 10px;">A Google Meet-linket az első órád előtt e-mailben is elküldöm, és a profilodban is megtalálod.</p>`;
  const pdfNote =
    p.attachedPdfIds.length === p.sessions.length
      ? ''
      : `<p style="font-size: 14px; line-height: 1.6;">Azokhoz az órákhoz, amelyeknek az anyaga még nem készült el, a PDF-et később, külön e-mailben küldöm, és a profilodban is letölthető lesz.</p>`;
  return `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #1e293b;">
    <div style="text-align: center; margin-bottom: 16px;">
      <span style="display: inline-block; background-color: #dcfce7; color: #15803d; font-size: 12px; font-weight: bold; padding: 4px 12px; border-radius: 9999px;">✓ SIKERES JELENTKEZÉS</span>
      <h2 style="color: #0f766e; margin: 10px 0 0 0; font-size: 22px;">Élő érettségi felkészítő</h2>
    </div>
    <p style="font-size: 15px;">Kedves ${escapeHtml(p.name || 'Diák')}!</p>
    <p style="font-size: 15px; line-height: 1.6;">Köszönöm a jelentkezésedet! A befizetésed (<b>${formatFt(p.total)}</b>) megérkezett, az alábbi ${p.sessions.length} órára vagy regisztrálva:</p>
    <table style="width: 100%; font-size: 14px; border-collapse: collapse; margin: 12px 0; background: #f8fafc; border-radius: 10px;">${rows}</table>
    ${meet}
    ${pdfNote}
    <p style="font-size: 14px; line-height: 1.6;">A csatolt <b>naptárfájlt (orak.ics)</b> megnyitva az órák bekerülnek a naptáradba. Az órák előtt emlékeztetőt is küldök.
    Mindent megtalálsz a <a href="https://diakzona.hu/profil?tab=orak" style="color: #4f46e5;">profilod „Élő órák” fülén</a> is.</p>
    <p style="font-size: 14px; line-height: 1.6;">Az elektronikus számlát külön e-mailben kapod.</p>
    <p style="font-size: 15px;">Jó felkészülést, találkozunk az órán!<br/><b>Orsós István</b></p>
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
    <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-bottom: 0;">DiákZóna © 2026 | kapcsolat@diakzona.hu<br/>Kérdés esetén válaszolj erre a levélre.</p>
  </div>`;
}
