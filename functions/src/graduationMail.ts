import { GRADUATION_LEVEL_ADJ, GRADUATION_LEVEL_NAME, levelWithArticle, LevelWithArticle, type GraduationProduct } from './graduationAccess';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const day = (ms: number) =>
  new Intl.DateTimeFormat('hu-HU', { timeZone: 'Europe/Budapest', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(ms));

/** A visszatérítés utáni levél. */
export function buildGraduationRefundMail(d: { name: string; product: GraduationProduct; amount: number; stornoId?: string; stornoUrl?: string }): string {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;color:#1e293b;">
    <h2 style="color:#7e22ce;margin:0 0 16px;font-size:22px;">Visszautaltuk a vételárat</h2>
    <p style="font-size:15px;">Kedves ${esc(d.name) || 'Vásárlónk'}!</p>
    <p style="font-size:15px;line-height:1.6;">${LevelWithArticle(d.product)} érettségi felkészítő teljes árát, <b>${d.amount.toLocaleString('hu-HU')} Ft-ot</b> visszatérítettük arra a kártyára, amellyel fizettél. Az összeg általában 5–10 munkanapon belül jelenik meg a számládon.</p>
    <p style="font-size:14px;line-height:1.6;">A megvásárolt ${GRADUATION_LEVEL_ADJ[d.product]} hozzáférés megszűnt. Az 1–2. témakör és szintenként az első próbaérettségi továbbra is ingyenes.</p>
    ${d.stornoId ? `<p style="font-size:14px;">Sztornó számla: <b>${esc(d.stornoId)}</b>${d.stornoUrl ? ` – <a href="${esc(d.stornoUrl)}">megnyitás</a>` : ''}</p>` : ''}
    <p style="font-size:12px;color:#94a3b8;text-align:center;">DiákZóna | kapcsolat@diakzona.hu<br/>Kérdés esetén válaszolj erre a levélre.</p>
  </div>`;
}

/** A vásárlás utáni visszaigazoló levél. */
export function buildGraduationMail(d: { name: string; product: GraduationProduct; amount: number; validUntilMs: number; refundUntilMs: number }): string {
  const until = day(d.validUntilMs);
  const row = (k: string, v: string) =>
    `<tr><td style="padding:8px 12px;color:#64748b;">${k}</td><td style="padding:8px 12px;font-weight:bold;">${v}</td></tr>`;
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;color:#1e293b;">
    <div style="text-align:center;margin-bottom:20px;">
      <span style="display:inline-block;background:#dcfce7;color:#15803d;font-size:12px;font-weight:bold;padding:4px 12px;border-radius:9999px;">✓ SIKERES VÁSÁRLÁS</span>
      <h2 style="color:#7e22ce;margin:10px 0 0;font-size:22px;">DiákZóna – matematika érettségi felkészítő, ${GRADUATION_LEVEL_NAME[d.product]}</h2>
    </div>
    <p style="font-size:15px;">Kedves ${esc(d.name) || 'Vásárlónk'}!</p>
    <p style="font-size:15px;line-height:1.6;">Köszönjük a vásárlást! Mostantól a teljes <b>${GRADUATION_LEVEL_ADJ[d.product]}</b> érettségi felkészítő nyitva áll a fiókodban: minden témakör, a gyakorló kvízek, a próbaérettségik${d.product !== 'kozep' ? ', a bizonyítások' : ''} és a videók, ahogy elkészülnek.</p>
    ${d.product === 'both' ? '' : `<p style="font-size:14px;line-height:1.6;">A vásárlás ${levelWithArticle(d.product)} anyagra szól; ${levelWithArticle(d.product === 'kozep' ? 'emelt' : 'kozep')} felkészítő külön vásárolható meg.</p>`}
    <table style="width:100%;font-size:14px;border-collapse:collapse;margin:16px 0;background:#f8fafc;">
      ${row('Szint', GRADUATION_LEVEL_NAME[d.product])}
      ${row('Fizetett összeg', `${d.amount.toLocaleString('hu-HU')} Ft (egyszeri díj, alanyi adómentes)`)}
      ${row('Hozzáférés vége', until)}
    </table>
    <p style="font-size:14px;line-height:1.6;">Ez nem előfizetés: több terhelés nem lesz. A számlát külön e-mailben küldjük.</p>
    <p style="font-size:14px;line-height:1.6;"><b>14 napos pénz-visszafizetés:</b> ha meggondolod magad, ${day(d.refundUntilMs)} végéig indoklás nélkül visszakérheted a teljes árat a <a href="https://diakzona.hu/profil?tab=subscriptions">Profil → Előfizetéseim</a> fülön, vagy erre a levélre válaszolva.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://diakzona.hu/erettsegi?szint=${d.product === 'emelt' ? 'emelt' : 'kozep'}" style="background:#7e22ce;color:#fff;padding:14px 28px;font-weight:bold;text-decoration:none;border-radius:10px;display:inline-block;">Irány a felkészítő!</a>
    </div>
    <p style="font-size:12px;color:#94a3b8;text-align:center;">DiákZóna | kapcsolat@diakzona.hu<br/>Kérdés esetén válaszolj erre a levélre.</p>
  </div>`;
}
