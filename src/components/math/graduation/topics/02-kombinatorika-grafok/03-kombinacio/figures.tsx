/**
 * 2.3 Kombináció, binomiális együtthatók – egyedi SVG-ábrák (Tananyag + Kidolgozott feladatok).
 * Színpaletta: a közös érettségi paletta (lila, indigó, palaszürke, rózsaszín kiemelés).
 */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Variáció vs. kombináció: 3 elemből 2 kiválasztása – osztás 2!-sal. */
export function VariationVsCombination() {
  const groups = [
    { pairs: ['(A, B)', '(B, A)'], set: '{A, B}', y: 58 },
    { pairs: ['(A, C)', '(C, A)'], set: '{A, C}', y: 118 },
    { pairs: ['(B, C)', '(C, B)'], set: '{B, C}', y: 178 },
  ];

  return (
    <svg
      viewBox="0 0 540 232"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Variáció és kombináció összehasonlítása: 6 rendezett pár 3 rendezetlen részhalmazt ad, mert minden pár 2!-szor szerepel"
    >
      {/* Fejlécek */}
      <text x="122" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        Variáció (sorrend számít)
      </text>
      <text x="122" y="40" textAnchor="middle" fontSize="11" fill={MUTED}>
        3 · 2 = 6 rendezett pár
      </text>

      <text x="415" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        Kombináció (sorrend nem számít)
      </text>
      <text x="415" y="40" textAnchor="middle" fontSize="11" fill={MUTED}>
        6 / 2! = 3 részhalmaz
      </text>

      {/* Középső osztás jelzés */}
      <rect x="242" y="102" width="76" height="36" rx="18" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
      <text x="280" y="125" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        ÷ 2! = 2
      </text>

      {groups.map((g, idx) => (
        <g key={idx}>
          {/* Csoport keret bal oldalon */}
          <rect
            x="24"
            y={g.y - 12}
            width="196"
            height="46"
            rx="10"
            fill={INDIGO_BG}
            stroke={INDIGO}
            strokeWidth="1.2"
          />
          {/* Két rendezett pár */}
          <rect x="36" y={g.y - 3} width="76" height="28" rx="6" fill="#ffffff" stroke={INDIGO} strokeWidth="1.2" />
          <text x="74" y={g.y + 15} textAnchor="middle" fontSize="13" fontWeight="600" fill={DARK_INDIGO}>
            {g.pairs[0]}
          </text>
          <rect x="132" y={g.y - 3} width="76" height="28" rx="6" fill="#ffffff" stroke={INDIGO} strokeWidth="1.2" />
          <text x="170" y={g.y + 15} textAnchor="middle" fontSize="13" fontWeight="600" fill={DARK_INDIGO}>
            {g.pairs[1]}
          </text>

          {/* Nyíl balról jobbra */}
          <line x1="224" y1={g.y + 11} x2="342" y2={g.y + 11} stroke={GRID} strokeWidth="2" />
          <polygon points={`344,${g.y + 11} 336,${g.y + 6} 336,${g.y + 16}`} fill={PURPLE} />

          {/* Részhalmaz jobb oldalon */}
          <rect
            x="352"
            y={g.y - 7}
            width="126"
            height="36"
            rx="10"
            fill={LILAC}
            stroke={PURPLE}
            strokeWidth="1.8"
          />
          <text x="415" y={g.y + 16} textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_PURPLE}>
            {g.set}
          </text>
        </g>
      ))}

      {/* Alsó összefoglaló */}
      <text x="270" y="224" textAnchor="middle" fontSize="11.5" fill={SLATE}>
        Általánosan: minden k-elemű részhalmaz k!-féle sorrendben jelenik meg a variációk között.
      </text>
    </svg>
  );
}

/** 2. Kézfogások és átlók szabályos hatszögben (vagy n-szögben). */
export function PolygonDiagonals({ n = 6 }: { n?: number }) {
  const cx = 145;
  const cy = 115;
  const r = 82;
  const vertices = Array.from({ length: n }, (_, i) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      label: String.fromCharCode(65 + i),
      lx: cx + (r + 18) * Math.cos(angle),
      ly: cy + (r + 18) * Math.sin(angle) + 4,
    };
  });

  const totalPairs = (n * (n - 1)) / 2;
  const diagCount = totalPairs - n;

  const diagonals: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const isEdge = j === i + 1 || (i === 0 && j === n - 1);
      const seg = { x1: vertices[i].x, y1: vertices[i].y, x2: vertices[j].x, y2: vertices[j].y };
      if (isEdge) edges.push(seg);
      else diagonals.push(seg);
    }
  }

  return (
    <svg
      viewBox="0 0 520 230"
      className="w-full max-w-[520px] mx-auto block"
      role="img"
      aria-label={`Szabályos ${n}-szög összes csúcspárja: ${n} oldal és ${diagCount} átló, összesen ${totalPairs} szakasz`}
    >
      {/* Átlók */}
      {diagonals.map((d, i) => (
        <line
          key={`d-${i}`}
          x1={d.x1}
          y1={d.y1}
          x2={d.x2}
          y2={d.y2}
          stroke={PURPLE}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.8"
        />
      ))}

      {/* Oldalak */}
      {edges.map((e, i) => (
        <line key={`e-${i}`} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={INDIGO} strokeWidth="2.6" />
      ))}

      {/* Csúcsok */}
      {vertices.map((v, i) => (
        <g key={i}>
          <circle cx={v.x} cy={v.y} r="5.5" fill="#ffffff" stroke={DARK_INDIGO} strokeWidth="2.2" />
          <text x={v.lx} y={v.ly} textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
            {v.label}
          </text>
        </g>
      ))}

      {/* Jobb oldali magyarázó kártya */}
      <rect x="275" y="28" width="225" height="174" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="293" y="54" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        {n} csúcsból 2 kiválasztása
      </text>

      <line x1="293" y1="78" x2="323" y2="78" stroke={INDIGO} strokeWidth="2.8" />
      <text x="333" y="82" fontSize="12" fill={SLATE}>
        Oldalak száma: <tspan fontWeight="700">{n}</tspan>
      </text>

      <line x1="293" y1="106" x2="323" y2="106" stroke={PURPLE} strokeWidth="2" strokeDasharray="4 3" />
      <text x="333" y="110" fontSize="12" fill={SLATE}>
        Átlók száma: <tspan fontWeight="700" fill={DARK_PURPLE}>{diagCount}</tspan>
      </text>

      <line x1="293" y1="128" x2="482" y2="128" stroke={GRID} strokeWidth="1.2" />

      <text x="293" y="152" fontSize="12" fill={SLATE}>
        Összes szakasz (kézfogás):
      </text>
      <text x="293" y="172" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        ({n} alatt a 2) = {n}·{n - 1} / 2 = {totalPairs}
      </text>
      <text x="293" y="191" fontSize="11.5" fill={MUTED}>
        Átlók = {totalPairs} − {n} = {diagCount}
      </text>
    </svg>
  );
}

/** 3. Pascal-háromszög 0–6. sora az összeadási szabály kiemelésével. */
export function PascalTriangle() {
  const rows = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1],
    [1, 5, 10, 10, 5, 1],
    [1, 6, 15, 20, 15, 6, 1],
  ];

  const cx = 295;
  const dx = 54;
  const dy = 34;
  const topY = 28;

  const pos = (r: number, k: number) => ({
    x: cx + (k - r / 2) * dx,
    y: topY + r * dy,
  });

  // Kiemelt összeadás: (4,1)=4 + (4,2)=6 -> (5,2)=10
  const pA = pos(4, 1);
  const pB = pos(4, 2);
  const pC = pos(5, 2);

  return (
    <svg
      viewBox="0 0 540 278"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Pascal-háromszög 0-tól 6-ig, kiemelve a 4 + 6 = 10 összeadási szabályt"
    >
      {/* Sorszámok bal oldalon */}
      {rows.map((_, r) => (
        <text key={`n-${r}`} x="24" y={topY + r * dy + 4} fontSize="11.5" fontWeight="600" fill={MUTED}>
          n = {r}
        </text>
      ))}

      {/* Összeadás nyilai */}
      <line x1={pA.x + 6} y1={pA.y + 12} x2={pC.x - 6} y2={pC.y - 12} stroke={ROSE} strokeWidth="2.2" />
      <line x1={pB.x - 6} y1={pB.y + 12} x2={pC.x + 6} y2={pC.y - 12} stroke={ROSE} strokeWidth="2.2" />

      {/* Cella körök és számok */}
      {rows.map((row, r) =>
        row.map((val, k) => {
          const { x, y } = pos(r, k);
          const isParent = r === 4 && (k === 1 || k === 2);
          const isChild = r === 5 && k === 2;
          const fill = isChild ? ROSE : isParent ? LILAC : '#f8fafc';
          const stroke = isChild ? ROSE : isParent ? PURPLE : GRID;
          const textFill = isChild ? '#ffffff' : isParent ? DARK_PURPLE : SLATE;

          return (
            <g key={`${r}-${k}`}>
              <rect
                x={x - 18}
                y={y - 13}
                width="36"
                height="26"
                rx="8"
                fill={fill}
                stroke={stroke}
                strokeWidth={isParent || isChild ? 1.8 : 1.2}
              />
              <text x={x} y={y + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="700" fill={textFill}>
                {val}
              </text>
            </g>
          );
        }),
      )}

      {/* Magyarázat alul */}
      <rect x="82" y="246" width="410" height="24" rx="8" fill="#fff1f2" stroke="#fecdd3" strokeWidth="1.2" />
      <text x="287" y="262" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={ROSE}>
        Pascal-szabály: C(4,1) + C(4,2) = 4 + 6 = 10 = C(5,2)
      </text>
    </svg>
  );
}

/** 4. Szimmetria és sorösszeg (2^n) a Pascal-háromszögben. */
export function PascalSymmetryAndRowSums() {
  const rows = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1],
    [1, 5, 10, 10, 5, 1],
  ];

  const cx = 210;
  const dx = 48;
  const dy = 34;
  const topY = 30;

  const pos = (r: number, k: number) => ({
    x: cx + (k - r / 2) * dx,
    y: topY + r * dy,
  });

  return (
    <svg
      viewBox="0 0 540 245"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Szimmetria és 2 az n-ediken sorösszegek a Pascal-háromszög 0-5. soraiban"
    >
      {/* Szimmetriatengely */}
      <line x1={cx} y1="12" x2={cx} y2="218" stroke={PURPLE} strokeWidth="1.5" strokeDasharray="5 4" opacity="0.65" />
      <text x={cx} y="234" textAnchor="middle" fontSize="11" fontWeight="600" fill={PURPLE}>
        szimmetriatengely: C(n, k) = C(n, n − k)
      </text>

      {/* Sorösszeg fejléc */}
      <text x="445" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        Sorösszeg = 2ⁿ
      </text>

      {rows.map((row, r) => {
        const y = topY + r * dy;
        const sum = 1 << r;
        return (
          <g key={r}>
            <text x="20" y={y + 4} fontSize="11" fontWeight="600" fill={MUTED}>
              n={r}
            </text>

            {row.map((val, k) => {
              const { x } = pos(r, k);
              const symPair1 = r === 5 && (k === 1 || k === 4);
              const symPair2 = r === 5 && (k === 2 || k === 3);
              const fill = symPair1 ? INDIGO_BG : symPair2 ? LILAC : '#f8fafc';
              const stroke = symPair1 ? INDIGO : symPair2 ? PURPLE : GRID;
              const textFill = symPair1 ? DARK_INDIGO : symPair2 ? DARK_PURPLE : SLATE;

              return (
                <g key={k}>
                  <rect
                    x={x - 16}
                    y={y - 12}
                    width="32"
                    height="24"
                    rx="7"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={symPair1 || symPair2 ? 1.8 : 1.1}
                  />
                  <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={textFill}>
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Összeg nyíl és doboz */}
            <line x1="358" y1={y} x2="386" y2={y} stroke={GRID} strokeWidth="1.6" />
            <rect x="392" y={y - 12} width="106" height="24" rx="7" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.2" />
            <text x="445" y={y + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
              2<tspan dy="-4" fontSize="8.5">{r}</tspan><tspan dy="4"> = {sum}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 5. Rácsutak: A-ból B-be jobbra (J) és fel (F) lépésekkel. */
export function GridPaths({ cols = 4, rows = 3 }: { cols?: number; rows?: number }) {
  const cell = 42;
  const x0 = 52;
  const y0 = 26;
  const width = cols * cell;
  const height = rows * cell;

  // Egy kiemelt út (J, F, J, J, F, J, F – az alapértelmezett 4x3 rácsra)
  const defaultPath: ('J' | 'F')[] =
    cols === 4 && rows === 3
      ? ['J', 'F', 'J', 'J', 'F', 'J', 'F']
      : [...Array(Math.min(1, cols)).fill('J'), ...Array(rows).fill('F'), ...Array(Math.max(0, cols - 1)).fill('J')];

  const pts: { x: number; y: number }[] = [{ x: x0, y: y0 + height }];
  let cx = 0;
  let cy = 0;
  for (const step of defaultPath) {
    if (step === 'J' && cx < cols) cx++;
    else if (step === 'F' && cy < rows) cy++;
    pts.push({ x: x0 + cx * cell, y: y0 + (rows - cy) * cell });
  }
  const polyPoints = pts.map((p) => `${p.x},${p.y}`).join(' ');
  const totalSteps = cols + rows;

  return (
    <svg
      viewBox="0 0 520 205"
      className="w-full max-w-[520px] mx-auto block"
      role="img"
      aria-label={`${cols}×${rows}-as rács A-ból B-be vezető legrövidebb útjai: ${cols} jobbra és ${rows} fel lépés`}
    >
      {/* Rácsvonalak */}
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line
          key={`v-${i}`}
          x1={x0 + i * cell}
          y1={y0}
          x2={x0 + i * cell}
          y2={y0 + height}
          stroke={GRID}
          strokeWidth="1.6"
        />
      ))}
      {Array.from({ length: rows + 1 }, (_, j) => (
        <line
          key={`h-${j}`}
          x1={x0}
          y1={y0 + j * cell}
          x2={x0 + width}
          y2={y0 + j * cell}
          stroke={GRID}
          strokeWidth="1.6"
        />
      ))}

      {/* Kiemelt út */}
      <polyline
        points={polyPoints}
        fill="none"
        stroke={PURPLE}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* A és B pont */}
      <circle cx={x0} cy={y0 + height} r="6.5" fill={INDIGO} />
      <text x={x0 - 16} y={y0 + height + 5} fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={x0 + width} cy={y0} r="6.5" fill={ROSE} />
      <text x={x0 + width + 14} y={y0 + 5} fontSize="13" fontWeight="700" fill={ROSE}>
        B
      </text>

      {/* Tengelyfeliratok */}
      <text x={x0 + width / 2} y={y0 + height + 24} textAnchor="middle" fontSize="12" fontWeight="600" fill={SLATE}>
        {cols} lépés jobbra (J) →
      </text>
      <text
        x={x0 - 28}
        y={y0 + height / 2}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill={SLATE}
        transform={`rotate(-90 ${x0 - 28} ${y0 + height / 2})`}
      >
        {rows} lépés fel (F) →
      </text>

      {/* Jobb oldali magyarázat */}
      <rect x="268" y="24" width="234" height="142" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
      <text x="284" y="48" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        Egy út = egy {totalSteps}-betűs kód
      </text>
      <text x="284" y="72" fontSize="12" fill={SLATE}>
        Kiemelt út: <tspan fontWeight="700" fill={PURPLE}>{defaultPath.join(' – ')}</tspan>
      </text>
      <text x="284" y="98" fontSize="11.5" fill={MUTED}>
        Minden legrövidebb út {totalSteps} lépésből áll:
      </text>
      <text x="284" y="116" fontSize="11.5" fill={MUTED}>
        ebből {cols} db J és {rows} db F.
      </text>
      <text x="284" y="146" fontSize="12.5" fontWeight="700" fill={DARK_INDIGO}>
        Válaszd ki a {cols} db J helyét a {totalSteps}-ből!
      </text>
    </svg>
  );
}

/** 6. Golyók és elválasztó pálcikák (stars and bars) az ismétléses kombinációhoz. */
export function StarsAndBars() {
  // 5 golyó, 3 fajta (2 elválasztó pálcika): ● ● | ● | ● ●  -> 2 eper, 1 csoki, 2 vanília
  const slots: ('star' | 'bar')[] = ['star', 'star', 'bar', 'star', 'bar', 'star', 'star'];
  const startX = 76;
  const stepX = 62;
  const y = 92;

  return (
    <svg
      viewBox="0 0 540 218"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Golyók és pálcikák modell: 5 gombóc 3 ízből, 5 kör és 2 elválasztó pálcika 7 helyen"
    >
      {/* Fenti cím */}
      <text x="270" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        k = 5 gombóc választása n = 3 ízből (ismétléssel)
      </text>
      <text x="270" y="42" textAnchor="middle" fontSize="11.5" fill={MUTED}>
        k = 5 golyó + (n − 1) = 2 elválasztó pálcika → összesen 5 + 3 − 1 = 7 hely
      </text>

      {/* Rekesz háttér sávok */}
      <rect x="44" y="64" width="126" height="58" rx="10" fill={LILAC} />
      <rect x="228" y="64" width="64" height="58" rx="10" fill={INDIGO_BG} />
      <rect x="352" y="64" width="126" height="58" rx="10" fill="#fef3c7" />

      {/* 7 pozíció */}
      {slots.map((item, i) => {
        const x = startX + i * stepX;
        return (
          <g key={i}>
            {item === 'star' ? (
              <circle cx={x} cy={y} r="16" fill={PURPLE} stroke={DARK_PURPLE} strokeWidth="1.8" />
            ) : (
              <rect x={x - 4} y={y - 26} width="8" height="52" rx="4" fill={ROSE} />
            )}
            <text x={x} y={y + 44} textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>
              {i + 1}. hely
            </text>
          </g>
        );
      })}

      {/* Íz feliratok */}
      <text x="107" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Eper: 2
      </text>
      <text x="260" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        Csoki: 1
      </text>
      <text x="415" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">
        Vanília: 2
      </text>

      {/* Alsó képlet doboz */}
      <rect x="64" y="176" width="412" height="32" rx="9" fill="#f8fafc" stroke={GRID} strokeWidth="1.4" />
      <text x="270" y="196" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={SLATE}>
        A 7 helyből a 2 pálcika (vagy az 5 golyó) helye: C(7, 2) = C(7, 5) = 21
      </text>
    </svg>
  );
}

/** 7. A binomiális tétel szerkezete: (a + b)^4 kifejtése. */
export function BinomialExpansionStructure() {
  const terms = [
    { coeff: '1', binom: 'C(4,0)', pow: 'a⁴', k: 0 },
    { coeff: '4', binom: 'C(4,1)', pow: 'a³b', k: 1 },
    { coeff: '6', binom: 'C(4,2)', pow: 'a²b²', k: 2 },
    { coeff: '4', binom: 'C(4,3)', pow: 'ab³', k: 3 },
    { coeff: '1', binom: 'C(4,4)', pow: 'b⁴', k: 4 },
  ];

  return (
    <svg
      viewBox="0 0 540 210"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Az (a + b) negyedik hatványának kifejtése a 4. Pascal-sorral és a kitevők összegével"
    >
      <text x="270" y="24" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_INDIGO}>
        (a + b)⁴ kifejtésének szerkezete
      </text>

      {terms.map((t, i) => {
        const x = 18 + i * 104;
        const isHighlight = i === 2;
        return (
          <g key={i}>
            {/* Tag doboza */}
            <rect
              x={x}
              y="44"
              width="88"
              height="94"
              rx="10"
              fill={isHighlight ? LILAC : '#f8fafc'}
              stroke={isHighlight ? PURPLE : GRID}
              strokeWidth={isHighlight ? 2 : 1.3}
            />
            <text x={x + 44} y="66" textAnchor="middle" fontSize="11" fontWeight="600" fill={MUTED}>
              {t.binom}
            </text>
            <text
              x={x + 44}
              y="92"
              textAnchor="middle"
              fontSize="18"
              fontWeight="700"
              fill={isHighlight ? ROSE : DARK_PURPLE}
            >
              {t.coeff}
            </text>
            <text x={x + 44} y="116" textAnchor="middle" fontSize="14" fontWeight="700" fill={DARK_INDIGO}>
              {t.pow}
            </text>
            <text x={x + 44} y="132" textAnchor="middle" fontSize="10" fill={MUTED}>
              k = {t.k}
            </text>

            {/* Plusz jel */}
            {i < terms.length - 1 && (
              <text x={x + 96} y="96" textAnchor="middle" fontSize="16" fontWeight="700" fill={SLATE}>
                +
              </text>
            )}
          </g>
        );
      })}

      {/* Alsó magyarázó sávok */}
      <rect x="26" y="156" width="236" height="40" rx="9" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.2" />
      <text x="144" y="173" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        Kitevők összege mindig n = 4
      </text>
      <text x="144" y="189" textAnchor="middle" fontSize="11" fill={SLATE}>
        a kitevője csökken (4→0), b-é nő (0→4)
      </text>

      <rect x="278" y="156" width="236" height="40" rx="9" fill="#fff1f2" stroke="#fecdd3" strokeWidth="1.2" />
      <text x="396" y="173" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>
        (k + 1)-edik tag: C(n, k) · aⁿ⁻ᵏ · bᵏ
      </text>
      <text x="396" y="189" textAnchor="middle" fontSize="11" fill={SLATE}>
        Összesen n + 1 = 5 tag van a kifejtésben
      </text>
    </svg>
  );
}

/** 8. Döntési fa: variáció vs. kombináció, ismétléssel vagy anélkül. */
export function CombinatoricsDecisionTree() {
  return (
    <svg
      viewBox="0 0 540 250"
      className="w-full max-w-[540px] mx-auto block"
      role="img"
      aria-label="Kombinatorikai döntési fa: sorrend számít-e és lehet-e ismétlés"
    >
      {/* Gyökér */}
      <rect x="175" y="12" width="190" height="36" rx="10" fill={DARK_INDIGO} />
      <text x="270" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
        1. Számít a sorrend?
      </text>

      {/* Fő ágak */}
      <line x1="220" y1="48" x2="135" y2="88" stroke={INDIGO} strokeWidth="2" />
      <line x1="320" y1="48" x2="405" y2="88" stroke={PURPLE} strokeWidth="2" />
      <text x="160" y="72" fontSize="11.5" fontWeight="700" fill={INDIGO}>
        IGEN
      </text>
      <text x="378" y="72" fontSize="11.5" fontWeight="700" fill={PURPLE}>
        NEM
      </text>

      {/* 2. szint: Ismétlődhet? */}
      <rect x="52" y="88" width="166" height="34" rx="9" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
      <text x="135" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        2. Ismétlődhet elem?
      </text>

      <rect x="322" y="88" width="166" height="34" rx="9" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
      <text x="405" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        2. Ismétlődhet elem?
      </text>

      {/* Alsó ágak */}
      <line x1="100" y1="122" x2="72" y2="162" stroke={INDIGO} strokeWidth="1.8" />
      <line x1="170" y1="122" x2="198" y2="162" stroke={INDIGO} strokeWidth="1.8" />
      <line x1="370" y1="122" x2="342" y2="162" stroke={PURPLE} strokeWidth="1.8" />
      <line x1="440" y1="122" x2="468" y2="162" stroke={PURPLE} strokeWidth="1.8" />

      <text x="72" y="146" fontSize="10.5" fontWeight="700" fill={MUTED}>
        NEM
      </text>
      <text x="190" y="146" fontSize="10.5" fontWeight="700" fill={MUTED}>
        IGEN
      </text>
      <text x="336" y="146" fontSize="10.5" fontWeight="700" fill={MUTED}>
        NEM
      </text>
      <text x="462" y="146" fontSize="10.5" fontWeight="700" fill={MUTED}>
        IGEN
      </text>

      {/* 4 levél */}
      <rect x="14" y="164" width="116" height="72" rx="10" fill="#f8fafc" stroke={INDIGO} strokeWidth="1.4" />
      <text x="72" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        Variáció
      </text>
      <text x="72" y="204" textAnchor="middle" fontSize="12" fontWeight="700" fill={SLATE}>
        n! / (n − k)!
      </text>
      <text x="72" y="224" textAnchor="middle" fontSize="10" fill={MUTED}>
        ha k = n: perm. n!
      </text>

      <rect x="140" y="164" width="116" height="72" rx="10" fill="#f8fafc" stroke={INDIGO} strokeWidth="1.4" />
      <text x="198" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        Ism. variáció
      </text>
      <text x="198" y="206" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={SLATE}>
        nᵏ
      </text>
      <text x="198" y="224" textAnchor="middle" fontSize="10" fill={MUTED}>
        pl. PIN-kód, dobás
      </text>

      <rect x="284" y="164" width="116" height="72" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="2" />
      <text x="342" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        Kombináció
      </text>
      <text x="342" y="206" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        C(n, k)
      </text>
      <text x="342" y="224" textAnchor="middle" fontSize="10" fill={SLATE}>
        pl. csapat, lottó
      </text>

      <rect x="410" y="164" width="116" height="72" rx="10" fill="#fff1f2" stroke={ROSE} strokeWidth="1.8" />
      <text x="468" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={ROSE}>
        Ism. kombináció
      </text>
      <text x="468" y="206" textAnchor="middle" fontSize="12" fontWeight="700" fill={ROSE}>
        C(n + k − 1, k)
      </text>
      <text x="468" y="224" textAnchor="middle" fontSize="10" fill={MUTED}>
        emelt (fagylalt)
      </text>
    </svg>
  );
}
