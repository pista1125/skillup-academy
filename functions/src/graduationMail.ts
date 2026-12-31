const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A vásárlás utáni visszaigazoló levél. */
export function buildGraduationMail(d: { name: string; amount: number; validUntilMs: number }): string {
  const until = new Intl.DateTimeFormat('hu-HU', { timeZone: 'Europe/Budapest', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(d.validUntilMs));
  const row = (k: string, v: string) =>
    `<tr><td style="padding:8px 12px;color:#64748b;">${k}</td><td style="padding:8px 12px;font-weight:bold;">${v}</td></tr>`;
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;background:#fff;color:#1e293b;">
    <div style="text-align:center;margin-bottom:20px;">
      <span style="display:inline-block;background:#dcfce7;color:#15803d;font-size:12px;font-weight:bold;padding:4px 12px;border-radius:9999px;">✓ SIKERES VÁSÁRLÁS</span>
      <h2 style="color:#7e22ce;margin:10px 0 0;font-size:22px;">DiákZóna – matematika érettségi felkészítő</h2>
    </div>
    <p style="font-size:15px;">Kedves ${esc(d.name) || 'Vásárlónk'}!</p>
    <p style="font-size:15px;line-height:1.6;">Köszönjük a vásárlást! Mostantól a teljes érettségi felkészítő nyitva áll a fiókodban, <b>közép- és emelt szinten</b> is: minden témakör, a gyakorló kvízek, a próbaérettségik, a bizonyítások és a videók, ahogy elkészülnek.</p>
    <table style="width:100%;font-size:14px;border-collapse:collapse;margin:16px 0;background:#f8fafc;">
      ${row('Fizetett összeg', `${d.amount.toLocaleString('hu-HU')} Ft (egyszeri díj, alanyi adómentes)`)}
      ${row('Hozzáférés vége', until)}
    </table>
    <p style="font-size:14px;line-height:1.6;">Ez nem előfizetés: több terhelés nem lesz. A számlát külön e-mailben küldjük.</p>
    <p style="font-size:14px;line-height:1.6;">A vásárláskor kérted, hogy a hozzáférés azonnal megnyíljon, és tudomásul vetted, hogy ezzel a 14 napos elállási jogodat elveszíted.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://diakzona.hu/erettsegi" style="background:#7e22ce;color:#fff;padding:14px 28px;font-weight:bold;text-decoration:none;border-radius:10px;display:inline-block;">Irány a felkészítő!</a>
    </div>
    <p style="font-size:12px;color:#94a3b8;text-align:center;">DiákZóna | kapcsolat@diakzona.hu<br/>Kérdés esetén válaszolj erre a levélre.</p>
  </div>`;
}
