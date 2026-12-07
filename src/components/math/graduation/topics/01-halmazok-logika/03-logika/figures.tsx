/** 1.3 Matematikai logika – altéma-specifikus ábrák (közös színpalettával és stílussal). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';

/** Színezett igazságérték-cella (I = lila/indigó, H = rose). */
function TruthBadge({ x, y, val, highlight = false }: { x: number; y: number; val: 'I' | 'H'; highlight?: boolean }) {
  const isTrue = val === 'I';
  const fill = isTrue ? (highlight ? INDIGO : LILAC) : highlight ? ROSE : ROSE_BG;
  const text = isTrue ? (highlight ? '#ffffff' : DARK_PURPLE) : highlight ? '#ffffff' : DARK_ROSE;
  const stroke = isTrue ? PURPLE : ROSE;
  return (
    <g>
      <rect
        x={x - 16}
        y={y - 11}
        width={32}
        height={22}
        rx={6}
        fill={fill}
        stroke={stroke}
        strokeWidth={highlight ? 1.8 : 1}
      />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={text}>
        {val}
      </text>
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Alapműveletek igazságtáblázata: ¬A, A ∧ B, A ∨ B
// ─────────────────────────────────────────────────────────────

export function BasicConnectivesTable() {
  const rows: Array<['I' | 'H', 'I' | 'H', 'I' | 'H', 'I' | 'H', 'I' | 'H']> = [
    ['I', 'I', 'H', 'I', 'I'],
    ['I', 'H', 'H', 'H', 'I'],
    ['H', 'I', 'I', 'H', 'I'],
    ['H', 'H', 'I', 'H', 'H'],
  ];
  const cols = [52, 114, 198, 294, 390];
  const headers = ['A', 'B', '¬A', 'A ∧ B (és)', 'A ∨ B (vagy)'];

  return (
    <svg
      viewBox="0 0 460 198"
      className="w-full max-w-[460px] mx-auto block"
      role="img"
      aria-label="A tagadás, a konjunkció (és) és a diszjunkció (vagy) igazságtáblázata"
    >
      <rect x={8} y={8} width={444} height={182} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      {/* Fejléc */}
      <rect x={8} y={8} width={444} height={36} rx={12} fill={LILAC} />
      <rect x={8} y={32} width={444} height={12} fill={LILAC} />
      <line x1={8} y1={44} x2={452} y2={44} stroke={PURPLE} strokeWidth={1.4} />
      {/* Függőleges elválasztó az inputok és műveletek között */}
      <line x1={148} y1={8} x2={148} y2={190} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />

      {headers.map((h, i) => (
        <text
          key={h}
          x={cols[i]}
          y={31}
          textAnchor="middle"
          fontSize={12.5}
          fontWeight={700}
          fill={i < 2 ? DARK_INDIGO : DARK_PURPLE}
        >
          {h}
        </text>
      ))}

      {rows.map((r, ri) => {
        const y = 66 + ri * 34;
        return (
          <g key={ri}>
            {ri > 0 && <line x1={18} y1={y - 17} x2={442} y2={y - 17} stroke={GRID} strokeWidth={1} />}
            <text x={cols[0]} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r[0]}
            </text>
            <text x={cols[1]} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r[1]}
            </text>
            <TruthBadge x={cols[2]} y={y} val={r[2]} />
            <TruthBadge x={cols[3]} y={y} val={r[3]} highlight={ri === 0} />
            <TruthBadge x={cols[4]} y={y} val={r[4]} highlight={ri === 3} />
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Implikáció és ekvivalencia igazságtáblázata
// ─────────────────────────────────────────────────────────────

export function ImplicationEquivalenceTable() {
  const rows: Array<['I' | 'H', 'I' | 'H', 'I' | 'H', 'I' | 'H']> = [
    ['I', 'I', 'I', 'I'],
    ['I', 'H', 'H', 'H'],
    ['H', 'I', 'I', 'H'],
    ['H', 'H', 'I', 'I'],
  ];
  const cols = [54, 118, 224, 358];
  const headers = ['A', 'B', 'A ⇒ B (ha…, akkor)', 'A ⇔ B (akkor és csak akkor)'];

  return (
    <svg
      viewBox="0 0 460 218"
      className="w-full max-w-[460px] mx-auto block"
      role="img"
      aria-label="Az implikáció és az ekvivalencia igazságtáblázata, az I következik H sor kiemelésével"
    >
      <rect x={8} y={8} width={444} height={182} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <rect x={8} y={8} width={444} height={36} rx={12} fill={INDIGO_BG} />
      <rect x={8} y={32} width={444} height={12} fill={INDIGO_BG} />
      <line x1={8} y1={44} x2={452} y2={44} stroke={INDIGO} strokeWidth={1.4} />
      <line x1={150} y1={8} x2={150} y2={190} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Kiemelt háttér az I -> H sornak */}
      <rect x={152} y={83} width={144} height={34} fill={ROSE_BG} opacity={0.55} />

      {headers.map((h, i) => (
        <text
          key={h}
          x={cols[i]}
          y={31}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={i < 2 ? DARK_INDIGO : DARK_PURPLE}
        >
          {h}
        </text>
      ))}

      {rows.map((r, ri) => {
        const y = 66 + ri * 34;
        return (
          <g key={ri}>
            {ri > 0 && <line x1={18} y1={y - 17} x2={442} y2={y - 17} stroke={GRID} strokeWidth={1} />}
            <text x={cols[0]} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r[0]}
            </text>
            <text x={cols[1]} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r[1]}
            </text>
            <TruthBadge x={cols[2]} y={y} val={r[2]} highlight={ri === 1} />
            <TruthBadge x={cols[3]} y={y} val={r[3]} highlight={ri === 0 || ri === 3} />
          </g>
        );
      })}

      <text x={230} y={208} textAnchor="middle" fontSize={10} fill={MUTED}>
        Az implikáció csak az I ⇒ H esetben hamis; az ekvivalencia azonos értékeknél igaz.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Az implikáció mint ígéret (4 eset vizuálisan)
// ─────────────────────────────────────────────────────────────

export function ImplicationPromiseCard() {
  const cases = [
    { a: 'Esik (I)', b: 'Viszek esernyőt (I)', res: 'Ígéret betartva → I', ok: true },
    { a: 'Esik (I)', b: 'Nem viszek (H)', res: 'Ígéret megszegve → H', ok: false },
    { a: 'Nem esik (H)', b: 'Viszek esernyőt (I)', res: 'Nem szegtem meg → I', ok: true },
    { a: 'Nem esik (H)', b: 'Nem viszek (H)', res: 'Nem szegtem meg → I', ok: true },
  ];

  return (
    <svg
      viewBox="0 0 480 210"
      className="w-full max-w-[480px] mx-auto block"
      role="img"
      aria-label="Az implikáció ígéret-modellje: ha esik az eső, viszek esernyőt"
    >
      <rect x={8} y={6} width={464} height={32} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={240} y={26.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Ígéret: „Ha esik az eső (A), akkor viszek esernyőt (B).”
      </text>

      {cases.map((c, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 8 + col * 238;
        const y = 48 + row * 78;
        const fill = c.ok ? '#f8fafc' : ROSE_BG;
        const stroke = c.ok ? INDIGO : ROSE;
        const badgeFill = c.ok ? INDIGO_BG : ROSE;
        const badgeText = c.ok ? DARK_INDIGO : '#ffffff';
        return (
          <g key={i}>
            <rect x={x} y={y} width={226} height={68} rx={10} fill={fill} stroke={stroke} strokeWidth={1.4} />
            <text x={x + 12} y={y + 20} fontSize={11.5} fontWeight={600} fill={SLATE}>
              {c.a} · {c.b}
            </text>
            <rect x={x + 12} y={y + 32} width={202} height={24} rx={6} fill={badgeFill} />
            <text x={x + 113} y={y + 48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={badgeText}>
              {c.res}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Kvantor-tagadás átfordító séma
// ─────────────────────────────────────────────────────────────

export function QuantifierFlipDiagram() {
  return (
    <svg
      viewBox="0 0 490 212"
      className="w-full max-w-[490px] mx-auto block"
      role="img"
      aria-label="Kvantoros állítások tagadásának átfordító sémája: minden x-re P(x) tagadása van olyan x, amelyre nem P(x)"
    >
      {/* Felső sor: ∀ ↔ ∃¬ */}
      <rect x={10} y={14} width={186} height={74} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={103} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Minden x-re igaz P(x)
      </text>
      <text x={103} y={55} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        (∀x : P(x))
      </text>
      <text x={103} y={74} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        pl. „Minden prím páratlan.”
      </text>

      {/* Kétirányú nyíl */}
      <line x1={202} y1={51} x2={288} y2={51} stroke={ROSE} strokeWidth={2.2} />
      <polygon points="202,51 212,45 212,57" fill={ROSE} />
      <polygon points="288,51 278,45 278,57" fill={ROSE} />
      <rect x={216} y={32} width={58} height={18} rx={5} fill={ROSE_BG} />
      <text x={245} y={44.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        tagadás
      </text>

      <rect x={294} y={14} width={186} height={74} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={387} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Van olyan x, amelyre ¬P(x)
      </text>
      <text x={387} y={55} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        (∃x : ¬P(x))
      </text>
      <text x={387} y={74} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        pl. „Van nem páratlan prím.”
      </text>

      {/* Alsó sor: ∃ ↔ ∀¬ */}
      <rect x={10} y={114} width={186} height={74} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={103} y={136} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Van olyan x, amelyre P(x)
      </text>
      <text x={103} y={155} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        (∃x : P(x))
      </text>
      <text x={103} y={174} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        pl. „Van páros prím.”
      </text>

      <line x1={202} y1={151} x2={288} y2={151} stroke={ROSE} strokeWidth={2.2} />
      <polygon points="202,151 212,145 212,157" fill={ROSE} />
      <polygon points="288,151 278,145 278,157" fill={ROSE} />
      <rect x={216} y={132} width={58} height={18} rx={5} fill={ROSE_BG} />
      <text x={245} y={144.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        tagadás
      </text>

      <rect x={294} y={114} width={186} height={74} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={387} y={136} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Minden x-re ¬P(x)
      </text>
      <text x={387} y={155} textAnchor="middle" fontSize={11.5} fill={SLATE}>
        (∀x : ¬P(x) — „egyik sem”)
      </text>
      <text x={387} y={174} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        pl. „Egyik prím sem páros.”
      </text>

      <text x={245} y={205} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Szabály: a kvantor átfordul (minden ↔ van olyan), és a tulajdonságot is tagadjuk!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Az implikáció 4-es négyzete (EMELT)
// ─────────────────────────────────────────────────────────────

export function ImplicationSquare({
  origLabel = 'A ⇒ B',
  convLabel = 'B ⇒ A',
  invLabel = '¬A ⇒ ¬B',
  contraLabel = '¬B ⇒ ¬A',
}: {
  origLabel?: string;
  convLabel?: string;
  invLabel?: string;
  contraLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 470 236"
      className="w-full max-w-[470px] mx-auto block"
      role="img"
      aria-label="Az implikáció, megfordítása, ellentettje és kontrapozíciója közötti ekvivalencia-kapcsolatok"
    >
      {/* Átlós ekvivalencia-vonalak */}
      <line x1={164} y1={72} x2={306} y2={156} stroke={PURPLE} strokeWidth={2.4} />
      <line x1={306} y1={72} x2={164} y2={156} stroke={INDIGO} strokeWidth={2.4} strokeDasharray="6 4" />

      {/* Középső jelölés */}
      <rect x={198} y={100} width={74} height={28} rx={14} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={235} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        átlók: ≡
      </text>

      {/* Bal felső: Eredeti */}
      <rect x={16} y={16} width={166} height={68} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={99} y={38} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Eredeti állítás
      </text>
      <text x={99} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {origLabel}
      </text>

      {/* Jobb felső: Megfordítás */}
      <rect x={288} y={16} width={166} height={68} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={371} y={38} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Megfordítás
      </text>
      <text x={371} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {convLabel}
      </text>

      {/* Bal alsó: Ellentett */}
      <rect x={16} y={146} width={166} height={68} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={99} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Ellentett (inverz)
      </text>
      <text x={99} y={192} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {invLabel}
      </text>

      {/* Jobb alsó: Kontrapozíció */}
      <rect x={288} y={146} width={166} height={68} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={371} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Kontrapozíció
      </text>
      <text x={371} y={192} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {contraLabel}
      </text>

      {/* Vízszintes felirat: nem ekvivalens */}
      <text x={235} y={48} textAnchor="middle" fontSize={11} fontWeight={600} fill={ROSE}>
        általában ≠
      </text>
      <text x={235} y={185} textAnchor="middle" fontSize={11} fontWeight={600} fill={ROSE}>
        általában ≠
      </text>

      <text x={235} y={230} textAnchor="middle" fontSize={11} fill={MUTED}>
        Eredeti ≡ Kontrapozíció (lila pár) · Megfordítás ≡ Ellentett (indigó pár)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Szükséges és elégséges feltétel Venn-diagrammal (EMELT)
// ─────────────────────────────────────────────────────────────

export function NecessarySufficientVenn({
  innerLabel = 'A: négyzet',
  outerLabel = 'B: téglalap',
}: {
  innerLabel?: string;
  outerLabel?: string;
}) {
  return (
    <svg
      viewBox="0 0 480 198"
      className="w-full max-w-[480px] mx-auto block"
      role="img"
      aria-label="Szükséges és elégséges feltétel szemléltetése Venn-diagrammal: A részhalmaza B-nek"
    >
      {/* Bal panel: A ⊆ B */}
      <rect x={8} y={8} width={296} height={182} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <ellipse cx={156} cy={104} rx={128} ry={66} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={156} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        {outerLabel} (szükséges)
      </text>

      <ellipse cx={156} cy={118} rx={72} ry={38} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={156} y={115} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        {innerLabel}
      </text>
      <text x={156} y={132} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        (elégséges)
      </text>

      <text x={156} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A ⇒ B igaz (A ⊆ B)
      </text>

      {/* Jobb panel: olvasási kulcs */}
      <rect x={316} y={8} width={156} height={182} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={394} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        A ⇒ B jelentése
      </text>
      <line x1={330} y1={42} x2={458} y2={42} stroke={GRID} strokeWidth={1} />

      <rect x={328} y={54} width={132} height={54} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={394} y={74} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        A (előtag)
      </text>
      <text x={394} y={92} textAnchor="middle" fontSize={11} fill={SLATE}>
        Elégséges B-hez
      </text>

      <rect x={328} y={120} width={132} height={54} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={394} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        B (utótag)
      </text>
      <text x={394} y={158} textAnchor="middle" fontSize={11} fill={SLATE}>
        Szükséges A-hoz
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Megengedő „vagy”, kizáró „vagy” (XOR) és ekvivalencia (EMELT)
// ─────────────────────────────────────────────────────────────

export function XorCompareTable() {
  const rows: Array<['I' | 'H', 'I' | 'H', 'I' | 'H', 'I' | 'H', 'I' | 'H']> = [
    ['I', 'I', 'I', 'H', 'I'],
    ['I', 'H', 'I', 'I', 'H'],
    ['H', 'I', 'I', 'I', 'H'],
    ['H', 'H', 'H', 'H', 'I'],
  ];
  const cols = [46, 102, 186, 286, 390];
  const headers = ['A', 'B', 'A ∨ B', 'A ⊕ B (XOR)', 'A ⇔ B'];

  return (
    <svg
      viewBox="0 0 460 214"
      className="w-full max-w-[460px] mx-auto block"
      role="img"
      aria-label="A megengedő vagy, a kizáró vagy (XOR) és az ekvivalencia összehasonlító igazságtáblázata"
    >
      <rect x={8} y={8} width={444} height={180} rx={12} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <rect x={8} y={8} width={444} height={36} rx={12} fill={LILAC} />
      <rect x={8} y={32} width={444} height={12} fill={LILAC} />
      <line x1={8} y1={44} x2={452} y2={44} stroke={PURPLE} strokeWidth={1.4} />
      <line x1={134} y1={8} x2={134} y2={188} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Kiemelt első sor (I, I), ahol ∨ és ⊕ eltér */}
      <rect x={136} y={47} width={206} height={33} fill={ROSE_BG} opacity={0.45} />

      {headers.map((h, i) => (
        <text
          key={h}
          x={cols[i]}
          y={31}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={i < 2 ? DARK_INDIGO : DARK_PURPLE}
        >
          {h}
        </text>
      ))}

      {rows.map((r, ri) => {
        const y = 64 + ri * 34;
        return (
          <g key={ri}>
            {ri > 0 && <line x1={18} y1={y - 17} x2={442} y2={y - 17} stroke={GRID} strokeWidth={1} />}
            <text x={cols[0]} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r[0]}
            </text>
            <text x={cols[1]} y={y + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {r[1]}
            </text>
            <TruthBadge x={cols[2]} y={y} val={r[2]} highlight={ri === 0} />
            <TruthBadge x={cols[3]} y={y} val={r[3]} highlight={ri === 0 || ri === 1 || ri === 2} />
            <TruthBadge x={cols[4]} y={y} val={r[4]} />
          </g>
        );
      })}

      <text x={230} y={205} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A ⊕ B pontosan akkor igaz, ha A és B különböző (vagyis A ⊕ B ≡ ¬(A ⇔ B)).
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. De Morgan-törvények: halmaz- és logikai párhuzam (EMELT)
// ─────────────────────────────────────────────────────────────

export function DeMorganParallelDiagram() {
  return (
    <svg
      viewBox="0 0 480 186"
      className="w-full max-w-[480px] mx-auto block"
      role="img"
      aria-label="De Morgan-törvények szemléltetése logikai és halmazműveleti párhuzammal"
    >
      {/* Bal kártya: ¬(A ∧ B) ≡ ¬A ∨ ¬B */}
      <rect x={8} y={10} width={226} height={166} rx={12} fill="#ffffff" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={8} y={10} width={226} height={30} rx={12} fill={LILAC} />
      <rect x={8} y={28} width={226} height={12} fill={LILAC} />
      <text x={121} y={29.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        ¬(A ∧ B) ≡ ¬A ∨ ¬B
      </text>

      {/* Venn: (A ∩ B)' */}
      <rect x={36} y={50} width={170} height={82} rx={8} fill={LILAC} stroke={GRID} strokeWidth={1.2} />
      <clipPath id="dm-left-clip">
        <circle cx={100} cy={91} r={30} />
      </clipPath>
      <circle cx={100} cy={91} r={30} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <circle cx={142} cy={91} r={30} fill="none" stroke={INDIGO} strokeWidth={1.6} />
      <circle cx={142} cy={91} r={30} fill="#ffffff" clipPath="url(#dm-left-clip)" />
      <circle cx={100} cy={91} r={30} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <circle cx={142} cy={91} r={30} fill="none" stroke={INDIGO} strokeWidth={1.6} />
      <text x={85} y={95} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={157} y={95} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>

      <text x={121} y={150} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Nem teljesül mindkettő
      </text>
      <text x={121} y={165} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        ⇔ legalább az egyik hamis
      </text>

      {/* Jobb kártya: ¬(A ∨ B) ≡ ¬A ∧ ¬B */}
      <rect x={246} y={10} width={226} height={166} rx={12} fill="#ffffff" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={246} y={10} width={226} height={30} rx={12} fill={INDIGO_BG} />
      <rect x={246} y={28} width={226} height={12} fill={INDIGO_BG} />
      <text x={359} y={29.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        ¬(A ∨ B) ≡ ¬A ∧ ¬B
      </text>

      {/* Venn: (A ∪ B)' */}
      <rect x={274} y={50} width={170} height={82} rx={8} fill={INDIGO_BG} stroke={GRID} strokeWidth={1.2} />
      <circle cx={338} cy={91} r={30} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} />
      <circle cx={380} cy={91} r={30} fill="#ffffff" stroke={INDIGO} strokeWidth={1.6} />
      <circle cx={338} cy={91} r={30} fill="none" stroke={PURPLE} strokeWidth={1.6} />
      <text x={323} y={95} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={395} y={95} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>

      <text x={359} y={150} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Egyik sem teljesül
      </text>
      <text x={359} y={165} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        ⇔ sem A, sem B nem igaz
      </text>
    </svg>
  );
}
