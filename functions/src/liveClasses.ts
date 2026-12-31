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
  /** Teljes csomag: ajándékba jár a középszintű felkészítő. */
  fullPackage?: boolean;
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
    ${p.fullPackage ? `<p style="font-size: 14px; line-height: 1.6; background: #fef3c7; padding: 12px; border-radius: 10px;">🎁 <b>Ajándékod a teljes csomaghoz:</b> megnyitottuk a fiókodban a teljes középszintű online érettségi felkészítőt. <a href="https://diakzona.hu/erettsegi?szint=kozep" style="color: #4f46e5;">Megnézem</a></p>` : ''}
    <p style="font-size: 14px; line-height: 1.6;">A csatolt <b>naptárfájlt (orak.ics)</b> megnyitva az órák bekerülnek a naptáradba. Az órák előtt emlékeztetőt is küldök.
    Mindent megtalálsz a <a href="https://diakzona.hu/profil?tab=orak" style="color: #4f46e5;">profilod „Élő órák” fülén</a> is.</p>
    <p style="font-size: 14px; line-height: 1.6;">Az elektronikus számlát külön e-mailben kapod.</p>
    <p style="font-size: 13px; line-height: 1.6; color: #475569;">Ha nem tudsz részt venni egy órán, legalább 24 órával előtte írj a kapcsolat@diakzona.hu címre: visszakapod az óra díját, vagy átteheted egy másik órára. Az órákról nem készül felvétel. Részletek: <a href="https://diakzona.hu/felhasznalasi-feltetelek" style="color: #4f46e5;">Felhasználási feltételek, 10. pont</a>.</p>
    <p style="font-size: 15px;">Jó felkészülést, találkozunk az órán!<br/><b>Orsós István</b></p>
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
    <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-bottom: 0;">DiákZóna © 2026 | kapcsolat@diakzona.hu<br/>Kérdés esetén válaszolj erre a levélre.</p>
  </div>`;
}

// ---------- Emlékeztetők és admin-levelek ----------

export type ReminderKind = '24h' | '1h';

/**
 * Melyik emlékeztető esedékes (a 15 percenként futó ütemező hívja).
 * 1 órás: a kezdés előtt legfeljebb 75 perccel (és legfeljebb 5 perccel utána) – ilyenkor a 24 órást már nem küldjük.
 * 24 órás: a kezdés előtt legfeljebb 24 órával, de még 75 percnél korábban.
 */
export function reminderDue(startsAtMs: number, nowMs: number, sent: { r24: boolean; r1: boolean }): ReminderKind | null {
  const left = startsAtMs - nowMs;
  if (left < -5 * 60_000) return null;
  if (left <= 75 * 60_000) return sent.r1 ? null : '1h';
  if (left <= 24 * 3600_000) return sent.r24 ? null : '24h';
  return null;
}

const frame = (inner: string) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #1e293b;">
    ${inner}
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
    <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-bottom: 0;">DiákZóna © 2026 | kapcsolat@diakzona.hu<br/>
    Ezt a levelet azért kaptad, mert jelentkeztél az élő érettségi felkészítő órára. Mindent megtalálsz a
    <a href="https://diakzona.hu/profil?tab=orak" style="color: #4f46e5;">profilod „Élő órák” fülén</a>.</p>
  </div>`;

const meetButton = (meetLink: string | null) =>
  meetLink
    ? `<div style="text-align: center; margin: 22px 0;">
        <a href="${escapeHtml(meetLink)}" style="background-color: #00832d; color: #ffffff; padding: 14px 28px; font-weight: bold; text-decoration: none; border-radius: 10px; display: inline-block; font-size: 16px;">🎥 Csatlakozás a Google Meet órához</a>
      </div>`
    : '';

const sessionBox = (s: MailSession) => `
  <div style="background-color: #f0fdfa; border-left: 4px solid #0d9488; padding: 14px 16px; margin: 16px 0; border-radius: 6px;">
    <p style="margin: 0; font-size: 16px; font-weight: bold; color: #0f172a;">${escapeHtml(s.title)}</p>
    <p style="margin: 6px 0 0 0; font-size: 14px; color: #334155;">${escapeHtml(huDay(s.startsAtMs))}, <b>${huTime(s.startsAtMs)}</b> · ${s.durationMin} perc</p>
  </div>`;

export function reminderSubject(kind: ReminderKind, s: MailSession): string {
  return kind === '1h'
    ? `⏰ 1 óra múlva kezdünk: ${s.title} (${huTime(s.startsAtMs)})`
    : `📅 Holnap ${huTime(s.startsAtMs)}-kor: ${s.title}`;
}

export function buildReminderHtml(p: { kind: ReminderKind; session: MailSession; meetLink: string | null; pdfAttached: boolean }): string {
  const intro =
    p.kind === '1h'
      ? 'Egy óra múlva kezdődik az élő érettségi felkészítő óra. Kérlek, pár perccel előtte csatlakozz, a teljes neveddel!'
      : 'Emlékeztetőül: holnap élő érettségi felkészítő óra lesz.';
  const pdf = p.pdfAttached
    ? '<p style="font-size: 14px; line-height: 1.6;">📎 Csatoltam az óra anyagát (PDF). Érdemes előre átnézni, és ha tudod, kinyomtatni.</p>'
    : '';
  return frame(`
    <h2 style="color: #0f766e; margin-top: 0; font-size: 20px;">${p.kind === '1h' ? '⏰ Hamarosan kezdünk!' : '📅 Holnapi óra'}</h2>
    <p style="font-size: 15px; line-height: 1.6;">${intro}</p>
    ${sessionBox(p.session)}
    ${meetButton(p.meetLink)}
    ${pdf}
    <p style="font-size: 14px;">Készíts elő füzetet, tollat, számológépet és függvénytáblát.</p>`);
}

export type NoticeKind = 'material' | 'cancelled' | 'custom';

export function buildNoticeHtml(p: { kind: NoticeKind; session: MailSession | null; message: string; meetLink: string | null }): string {
  const msg = escapeHtml(p.message).replace(/\r?\n/g, '<br/>');
  const heading = p.kind === 'material' ? '📎 Megérkezett az óra anyaga' : p.kind === 'cancelled' ? '⚠️ Az óra elmarad' : '📣 Üzenet az élő órákról';
  const fallback =
    p.kind === 'material'
      ? 'Csatoltam a következő órád anyagát (PDF). Érdemes előre átnézni.'
      : p.kind === 'cancelled'
        ? 'Sajnos az alábbi óra elmarad. A pótlásról hamarosan külön levélben írok.'
        : '';
  return frame(`
    <h2 style="color: ${p.kind === 'cancelled' ? '#b91c1c' : '#0f766e'}; margin-top: 0; font-size: 20px;">${heading}</h2>
    ${p.session ? sessionBox(p.session) : ''}
    <p style="font-size: 15px; line-height: 1.6;">${msg || fallback}</p>
    ${p.kind === 'material' ? meetButton(p.meetLink) : ''}
    <p style="font-size: 15px;">Üdvözlettel:<br/><b>Orsós István</b></p>`);
}

export function noticeSubject(kind: NoticeKind, s: MailSession | null, custom: string): string {
  if (custom.trim()) return custom.trim().slice(0, 150);
  if (kind === 'material' && s) return `📎 Az óra anyaga: ${s.title}`;
  if (kind === 'cancelled' && s) return `⚠️ Elmarad: ${s.title} (${huDay(s.startsAtMs)})`;
  return '📣 Élő érettségi felkészítő – üzenet';
}

/** Címzettlista darabolása (BCC-ben küldjük, hogy a diákok ne lássák egymás címét). */
export function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
