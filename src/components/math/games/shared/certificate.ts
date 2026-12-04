/**
 * Nyomtatható oklevél(ek) bajnokságok helyezettjeinek – külön ablakban, A4 fekvő oldalanként egy.
 * Közös a villámszámolás- és a sakkbajnokságban.
 */

export interface CertificateData {
  name: string;
  place: number;
  /** A bajnokság neve. */
  title: string;
  /** Milyen versenyen, pl. „villámszámolás-bajnokságon”, „sakkbajnokságon”. */
  event: string;
  /** Kiegészítő sor, pl. „20 bajnoki pont” vagy „Döntős”. */
  detail?: string | null;
  /** Csapatbajnokságban a csapat neve. */
  teamName?: string | null;
  date: Date;
  /** Díszítő ikon a jobb felső sarokban. */
  theme?: 'villam' | 'chess';
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

const PLACE_TEXT: Record<number, { label: string; medal: string; color: string }> = {
  1: { label: 'I. helyezés', medal: '🥇', color: '#b45309' },
  2: { label: 'II. helyezés', medal: '🥈', color: '#475569' },
  3: { label: 'III. helyezés', medal: '🥉', color: '#c2410c' },
};

const THEME = {
  villam: { icon: '⚡', border: '#f59e0b', glow: '#fff7ed', kicker: '#ea580c', brand: 'Villámszámolás' },
  chess: { icon: '♞', border: '#6366f1', glow: '#eef2ff', kicker: '#4f46e5', brand: 'Sakkmester' },
};

export function certificateHtml(list: CertificateData[]): string {
  const pages = list
    .map((c) => {
      const p = PLACE_TEXT[c.place] ?? { label: `${c.place}. helyezés`, medal: '🏅', color: '#4338ca' };
      const t = THEME[c.theme ?? 'villam'];
      const date = c.date.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric' });
      return `
      <section class="page">
        <div class="frame" style="border-color:${t.border};background:radial-gradient(circle at 50% 0%, ${t.glow} 0%, #ffffff 60%)">
          <div class="deco">${t.icon}</div>
          <p class="kicker" style="color:${t.kicker}">Oklevél</p>
          <h1>${esc(c.name)}</h1>
          <p class="lead">a(z) <b>${esc(c.title)}</b> ${esc(c.event)}</p>
          <div class="place" style="color:${p.color}">${p.medal} ${p.label}</div>
          ${c.teamName ? `<p class="team">${esc(c.teamName)} csapat</p>` : ''}
          ${c.detail ? `<p class="detail">${esc(c.detail)}</p>` : ''}
          <div class="foot">
            <span>${esc(date)}</span>
            <span class="brand">DiákZóna · ${t.brand}</span>
          </div>
        </div>
      </section>`;
    })
    .join('');
  return `<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><title>Oklevél</title>
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'Segoe UI', system-ui, sans-serif; color: #0f172a; }
  .page { width: 297mm; height: 210mm; padding: 14mm; page-break-after: always; }
  .page:last-child { page-break-after: auto; }
  .frame { position: relative; height: 100%; border: 3mm double; border-radius: 8mm; text-align: center;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4mm; }
  .deco { position: absolute; right: 12mm; top: 8mm; font-size: 26mm; opacity: .12; }
  .kicker { margin: 0; letter-spacing: .4em; text-transform: uppercase; font-weight: 800; font-size: 7mm; }
  h1 { margin: 0; font-size: 18mm; font-weight: 900; }
  .lead { margin: 0; font-size: 6mm; color: #334155; }
  .place { font-size: 13mm; font-weight: 900; margin-top: 3mm; }
  .team { margin: 0; font-size: 6mm; font-weight: 700; color: #475569; }
  .detail { margin: 0; font-size: 5mm; color: #64748b; }
  .foot { position: absolute; left: 14mm; right: 14mm; bottom: 10mm; display: flex; justify-content: space-between;
    font-size: 4.5mm; color: #64748b; }
  .brand { font-weight: 800; color: #16a34a; }
  @media screen { body { background: #e2e8f0; } .page { margin: 10mm auto; background: #fff; box-shadow: 0 4px 24px rgba(0,0,0,.15); } }
</style></head><body>${pages}
<script>window.addEventListener('load', function () { setTimeout(function () { window.print(); }, 300); });</script>
</body></html>`;
}

/** Új ablakban megnyitja és nyomtatásra küldi az okleveleket. Visszaadja, sikerült-e megnyitni. */
export function printCertificates(list: CertificateData[]): boolean {
  if (list.length === 0) return false;
  const w = window.open('', '_blank');
  if (!w) return false;
  w.document.open();
  w.document.write(certificateHtml(list));
  w.document.close();
  return true;
}
