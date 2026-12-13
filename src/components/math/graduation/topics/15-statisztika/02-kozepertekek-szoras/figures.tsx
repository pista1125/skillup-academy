/** 15.2 Középértékek és szóródás – egyedi SVG ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** 1. Számtani átlag mint egyensúlypont (súlypont) a számegyenesen. */
export function MeanBalanceFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Adatok: 2, 3, 5, 6, 9 -> átlag = 25/5 = 5
  const values = [2, 3, 5, 6, 9];
  const scaleX = (v: number) => 55 + (v - 1) * 48;
  const barY = 128;
  const meanX = scaleX(5);

  return (
    <svg
      viewBox="0 0 540 220"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A számtani átlag mint fizikai egyensúlypont: a 2, 3, 5, 6, 9 adatok átlaga 5, a bal és jobb oldali eltérések összege nulla"
    >
      {/* Háttér kártya a felső megjegyzéshez */}
      <rect x={24} y={12} width={492} height={36} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={270} y={35} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Bal oldali eltérések: (-3) + (-2) = -5   |   Jobb oldali eltérések: (+1) + (+4) = +5
      </text>

      {/* Mérleg rúdja */}
      <line x1={40} y1={barY} x2={500} y2={barY} stroke={SLATE} strokeWidth={3.5} strokeLinecap="round" />

      {/* Skálabeosztások 1..10 */}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((tick) => {
        const x = scaleX(tick);
        return (
          <g key={tick}>
            <line x1={x} y1={barY - 5} x2={x} y2={barY + 5} stroke={MUTED} strokeWidth={1.5} />
            <text x={x} y={barY + 21} textAnchor="middle" fontSize={11.5} fill={MUTED} fontWeight={600}>
              {tick}
            </text>
          </g>
        );
      })}

      {/* Eltérés nyilak az átlagtól */}
      {[
        { v: 2, label: '-3', y: 74, color: ROSE },
        { v: 3, label: '-2', y: 94, color: ROSE },
        { v: 6, label: '+1', y: 94, color: EMERALD },
        { v: 9, label: '+4', y: 74, color: EMERALD },
      ].map((d, idx) => {
        const x = scaleX(d.v);
        const midX = (x + meanX) / 2;
        return (
          <g key={idx}>
            <line x1={meanX} y1={d.y} x2={x} y2={d.y} stroke={d.color} strokeWidth={1.6} strokeDasharray="4 3" />
            <line x1={x} y1={d.y} x2={x} y2={barY - 12} stroke={d.color} strokeWidth={1.2} strokeDasharray="3 3" />
            <rect x={midX - 15} y={d.y - 11} width={30} height={16} rx={4} fill="#ffffff" stroke={d.color} strokeWidth={1} />
            <text x={midX} y={d.y + 1} textAnchor="middle" fontSize={11} fontWeight={700} fill={d.color}>
              {d.label}
            </text>
          </g>
        );
      })}

      {/* Adatpontok (egyenlő tömegű golyók) */}
      {values.map((v, i) => {
        const x = scaleX(v);
        return (
          <g key={i}>
            <circle cx={x} cy={barY - 11} r={10} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
            <text x={x} y={barY - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
              {v}
            </text>
          </g>
        );
      })}

      {/* Támaszpont (háromszög) az átlagnál */}
      <polygon
        points={`${meanX},${barY + 3} ${meanX - 18},${barY + 42} ${meanX + 18},${barY + 42}`}
        fill={AMBER_BG}
        stroke={AMBER}
        strokeWidth={2.2}
      />
      <line x1={meanX - 30} y1={barY + 42} x2={meanX + 30} y2={barY + 42} stroke={AMBER} strokeWidth={2.5} />

      {/* Átlag felirat */}
      <rect x={meanX - 66} y={barY + 50} width={132} height={28} rx={6} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={meanX} y={barY + 69} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_AMBER}>
        Átlag: x̄ = 5
      </text>
    </svg>
  );
}

/** 2. Medián meghatározása páratlan (n=7) és páros (n=6) elemszámnál. */
export function MedianOddEvenFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const oddData = [2, 4, 5, 7, 9, 11, 14];
  const evenData = [3, 5, 6, 10, 12, 15];

  return (
    <svg
      viewBox="0 0 540 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Medián meghatározása sorba rendezett adatsoron páratlan (n=7) és páros (n=6) elemszám esetén"
    >
      {/* Felső sáv: Páratlan elemszám */}
      <rect x={16} y={12} width={508} height={96} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={32} y={35} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Páratlan elemszám (n = 7): a középső, (7+1)/2 = 4. elem
      </text>

      {oddData.map((val, i) => {
        const x = 44 + i * 64;
        const isMed = i === 3;
        return (
          <g key={i}>
            <rect
              x={x}
              y={48}
              width={48}
              height={36}
              rx={7}
              fill={isMed ? EMERALD_BG : '#ffffff'}
              stroke={isMed ? EMERALD : '#94a3b8'}
              strokeWidth={isMed ? 2.4 : 1.3}
            />
            <text x={x + 24} y={71} textAnchor="middle" fontSize={15} fontWeight={700} fill={isMed ? DARK_EMERALD : SLATE}>
              {val}
            </text>
            <text x={x + 24} y={98} textAnchor="middle" fontSize={10.5} fill={isMed ? EMERALD : MUTED} fontWeight={isMed ? 700 : 500}>
              {isMed ? 'Medián = 7' : `${i + 1}.`}
            </text>
          </g>
        );
      })}

      {/* Alsó sáv: Páros elemszám */}
      <rect x={16} y={122} width={508} height={96} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={32} y={145} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Páros elemszám (n = 6): a két középső (3. és 4.) elem számtani átlaga
      </text>

      {evenData.map((val, i) => {
        const x = 44 + i * 64;
        const isMid = i === 2 || i === 3;
        return (
          <g key={i}>
            <rect
              x={x}
              y={158}
              width={48}
              height={36}
              rx={7}
              fill={isMid ? LILAC : '#ffffff'}
              stroke={isMid ? PURPLE : '#94a3b8'}
              strokeWidth={isMid ? 2.4 : 1.3}
            />
            <text x={x + 24} y={181} textAnchor="middle" fontSize={15} fontWeight={700} fill={isMid ? DARK_PURPLE : SLATE}>
              {val}
            </text>
            <text x={x + 24} y={208} textAnchor="middle" fontSize={10.5} fill={isMid ? PURPLE : MUTED} fontWeight={isMid ? 700 : 500}>
              {`${i + 1}.`}
            </text>
          </g>
        );
      })}

      {/* Összekötő eredmény buborék a páros esetnél */}
      <rect x={428} y={156} width={84} height={42} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={470} y={173} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        (6 + 10) / 2
      </text>
      <text x={470} y={190} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
        Me = 8
      </text>
    </svg>
  );
}

/** 3. Két azonos átlagú adatsor összehasonlítása: kis szórás vs nagy szórás. */
export function StdDevComparisonFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // A adatsor: 4, 5, 5, 5, 6 -> x̄ = 5, σ = sqrt(2/5) ≈ 0,63
  // B adatsor: 1, 2, 5, 8, 9 -> x̄ = 5, σ = sqrt(50/5) = sqrt(10) ≈ 3,16
  const scaleX = (v: number) => 55 + (v - 0) * 44;
  const meanX = scaleX(5);

  return (
    <svg
      viewBox="0 0 540 235"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két azonos átlagú (x̄ = 5) adatsor szórásának összehasonlítása: tömör adatsor kis szórással és szétszórt adatsor nagy szórással"
    >
      {/* Függőleges közös átlag vonal */}
      <line x1={meanX} y1={16} x2={meanX} y2={205} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" />
      <rect x={meanX - 38} y={6} width={76} height={22} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={meanX} y={21} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        x̄ = 5
      </text>

      {/* A adatsor (kis szórás) */}
      <text x={24} y={54} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        A adatsor (tömör): 4, 5, 5, 5, 6   →   σ ≈ 0,63
      </text>
      <line x1={40} y1={95} x2={505} y2={95} stroke="#94a3b8" strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
        <g key={`a-${t}`}>
          <line x1={scaleX(t)} y1={91} x2={scaleX(t)} y2={99} stroke={MUTED} strokeWidth={1.2} />
          <text x={scaleX(t)} y={113} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {t}
          </text>
        </g>
      ))}
      {/* Pontok A-nál (halmozott 5-ösök) */}
      <circle cx={scaleX(4)} cy={83} r={6.5} fill={EMERALD} />
      <circle cx={scaleX(5)} cy={83} r={6.5} fill={EMERALD} />
      <circle cx={scaleX(5)} cy={69} r={6.5} fill={EMERALD} />
      <circle cx={scaleX(5)} cy={55} r={6.5} fill={EMERALD} />
      <circle cx={scaleX(6)} cy={83} r={6.5} fill={EMERALD} />

      {/* B adatsor (nagy szórás) */}
      <text x={24} y={148} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        B adatsor (szétszórt): 1, 2, 5, 8, 9   →   σ ≈ 3,16
      </text>
      <line x1={40} y1={190} x2={505} y2={190} stroke="#94a3b8" strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
        <g key={`b-${t}`}>
          <line x1={scaleX(t)} y1={186} x2={scaleX(t)} y2={194} stroke={MUTED} strokeWidth={1.2} />
          <text x={scaleX(t)} y={208} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {t}
          </text>
        </g>
      ))}
      {/* Pontok B-nél */}
      {[1, 2, 5, 8, 9].map((v) => (
        <circle key={v} cx={scaleX(v)} cy={178} r={6.5} fill={ROSE} />
      ))}

      {/* Terjedelem / szóródás jelző nyíl B-nél */}
      <line x1={scaleX(1)} y1={164} x2={scaleX(9)} y2={164} stroke={ROSE} strokeWidth={1.5} strokeDasharray="3 3" />
      <text x={scaleX(7.2)} y={160} fontSize={11} fontWeight={600} fill={DARK_ROSE}>
        nagy eltérések az átlagtól
      </text>

      {/* Alsó összegző felirat */}
      <text x={270} y={228} textAnchor="middle" fontSize={11.5} fill={SLATE} fontWeight={600}>
        Azonos átlag mellett a nagyobb szórás azt jelzi, hogy az adatok messzebb helyezkednek el az átlagtól.
      </text>
    </svg>
  );
}

/** 4. Dobozdiagram (sodrófa-diagram) felépítése és a 25%-os negyedek. */
export function BoxplotStructureFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Skála: 0..100 -> x = 45..495 (4.5 px / egység)
  const sx = (v: number) => 45 + v * 4.5;
  const xMin = sx(10);
  const xQ1 = sx(32);
  const xQ2 = sx(52);
  const xQ3 = sx(74);
  const xMax = sx(94);
  const cy = 112;
  const boxH = 52;

  return (
    <svg
      viewBox="0 0 540 245"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A dobozdiagram felépítése: minimum, alsó kvartilis Q1, medián Q2, felső kvartilis Q3, maximum, 25%-os negyedek és interkvartilis terjedelem"
    >
      {/* 25%-os negyedek felső ívei / feliratai */}
      {[
        { a: xMin, b: xQ1, text: '25%' },
        { a: xQ1, b: xQ2, text: '25%' },
        { a: xQ2, b: xQ3, text: '25%' },
        { a: xQ3, b: xMax, text: '25%' },
      ].map((seg, idx) => (
        <g key={idx}>
          <path
            d={`M ${seg.a + 2} 66 Q ${(seg.a + seg.b) / 2} 50 ${seg.b - 2} 66`}
            fill="none"
            stroke={PURPLE}
            strokeWidth={1.6}
          />
          <text x={(seg.a + seg.b) / 2} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
            {seg.text}
          </text>
        </g>
      ))}

      {/* Bal bajusz */}
      <line x1={xMin} y1={cy} x2={xQ1} y2={cy} stroke={SLATE} strokeWidth={2.5} />
      <line x1={xMin} y1={cy - 18} x2={xMin} y2={cy + 18} stroke={SLATE} strokeWidth={2.8} />

      {/* Jobb bajusz */}
      <line x1={xQ3} y1={cy} x2={xMax} y2={cy} stroke={SLATE} strokeWidth={2.5} />
      <line x1={xMax} y1={cy - 18} x2={xMax} y2={cy + 18} stroke={SLATE} strokeWidth={2.8} />

      {/* Doboz (Q1 - Q3) */}
      <rect
        x={xQ1}
        y={cy - boxH / 2}
        width={xQ3 - xQ1}
        height={boxH}
        rx={4}
        fill={INDIGO_BG}
        stroke={INDIGO}
        strokeWidth={2.4}
      />

      {/* Medián vonal */}
      <line x1={xQ2} y1={cy - boxH / 2} x2={xQ2} y2={cy + boxH / 2} stroke={ROSE} strokeWidth={3.5} />

      {/* 5 nevezetes pont jelölése lent */}
      {[
        { x: xMin, title: 'min', sub: '10', color: SLATE },
        { x: xQ1, title: 'Q₁', sub: '32', color: DARK_INDIGO },
        { x: xQ2, title: 'Q₂ (Me)', sub: '52', color: DARK_ROSE },
        { x: xQ3, title: 'Q₃', sub: '74', color: DARK_INDIGO },
        { x: xMax, title: 'max', sub: '94', color: SLATE },
      ].map((p, idx) => (
        <g key={idx}>
          <line x1={p.x} y1={cy + boxH / 2 + 4} x2={p.x} y2={156} stroke={p.color} strokeWidth={1.2} strokeDasharray="3 3" />
          <text x={p.x} y={170} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={p.color}>
            {p.title}
          </text>
          <text x={p.x} y={185} textAnchor="middle" fontSize={11} fill={MUTED} fontWeight={600}>
            ({p.sub})
          </text>
        </g>
      ))}

      {/* IQR (középső 50%) sáv */}
      <line x1={xQ1} y1={202} x2={xQ3} y2={202} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={xQ1} y1={197} x2={xQ1} y2={207} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={xQ3} y1={197} x2={xQ3} y2={207} stroke={INDIGO} strokeWidth={2.2} />
      <rect x={(xQ1 + xQ3) / 2 - 78} y={192} width={156} height={20} rx={4} fill={INDIGO_BG} />
      <text x={(xQ1 + xQ3) / 2} y={206} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        IQR = Q₃ - Q₁ (középső 50%)
      </text>

      {/* Teljes terjedelem R sáv */}
      <line x1={xMin} y1={228} x2={xMax} y2={228} stroke={EMERALD} strokeWidth={2} />
      <line x1={xMin} y1={223} x2={xMin} y2={233} stroke={EMERALD} strokeWidth={2} />
      <line x1={xMax} y1={223} x2={xMax} y2={233} stroke={EMERALD} strokeWidth={2} />
      <rect x={(xMin + xMax) / 2 - 72} y={218} width={144} height={20} rx={4} fill={EMERALD_BG} />
      <text x={(xMin + xMax) / 2} y={232} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Terjedelem: R = max - min
      </text>
    </svg>
  );
}

/** 5. Kiugró érték (outlier) hatása az átlagra és a mediánra. */
export function OutlierEffectFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Alap adatok: 2, 3, 4, 5, 6 -> átlag = 4, medián = 4
  // Kiugróval:   2, 3, 4, 5, 26 -> átlag = 8, medián = 4
  const sx = (v: number) => 45 + v * 17;

  return (
    <svg
      viewBox="0 0 540 225"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Kiugró érték hatása az átlagra és a mediánra: a 6 helyére kerülő 26 az átlagot 4-ről 8-ra húzza el, míg a medián 4 marad"
    >
      {/* Felső eset: kiugró érték nélkül */}
      <text x={24} y={28} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        1. Kiugró érték nélkül: 2, 3, 4, 5, 6   →   x̄ = 4,   Me = 4
      </text>
      <line x1={38} y1={72} x2={510} y2={72} stroke="#94a3b8" strokeWidth={2} />
      {[0, 4, 8, 12, 16, 20, 24, 28].map((t) => (
        <g key={`o1-${t}`}>
          <line x1={sx(t)} y1={68} x2={sx(t)} y2={76} stroke={MUTED} strokeWidth={1.2} />
          <text x={sx(t)} y={90} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {t}
          </text>
        </g>
      ))}
      {[2, 3, 4, 5, 6].map((v) => (
        <circle key={`p1-${v}`} cx={sx(v)} cy={60} r={6} fill={INDIGO} />
      ))}
      <line x1={sx(4)} y1={42} x2={sx(4)} y2={76} stroke={EMERALD} strokeWidth={2.5} />
      <text x={sx(4) + 34} y={46} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        x̄ = Me = 4
      </text>

      {/* Alsó eset: kiugró értékkel */}
      <text x={24} y={128} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        2. Kiugró értékkel (6 → 26): 2, 3, 4, 5, 26   →   x̄ = 8,   Me = 4
      </text>
      <line x1={38} y1={174} x2={510} y2={174} stroke="#94a3b8" strokeWidth={2} />
      {[0, 4, 8, 12, 16, 20, 24, 28].map((t) => (
        <g key={`o2-${t}`}>
          <line x1={sx(t)} y1={170} x2={sx(t)} y2={178} stroke={MUTED} strokeWidth={1.2} />
          <text x={sx(t)} y={192} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {t}
          </text>
        </g>
      ))}
      {[2, 3, 4, 5].map((v) => (
        <circle key={`p2-${v}`} cx={sx(v)} cy={162} r={6} fill={INDIGO} />
      ))}
      {/* Kiugró érték */}
      <circle cx={sx(26)} cy={162} r={7.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.8} />
      <text x={sx(26)} y={148} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Kiugró (26)
      </text>

      {/* Medián változatlan */}
      <line x1={sx(4)} y1={144} x2={sx(4)} y2={178} stroke={EMERALD} strokeWidth={2.5} />
      <text x={sx(4) - 2} y={140} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Me = 4
      </text>

      {/* Átlag eltolódott */}
      <line x1={sx(8)} y1={144} x2={sx(8)} y2={178} stroke={AMBER} strokeWidth={2.5} />
      <text x={sx(8) + 28} y={142} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        x̄ = 8 (+4!)
      </text>

      {/* Összefoglaló mondat */}
      <text x={270} y={214} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        A medián ellenálló (robusztus) a kiugró értékekkel szemben, az átlag viszont érzékeny rájuk.
      </text>
    </svg>
  );
}

/** 6. Két csoport dobozdiagramjainak összehasonlítása közös skálán. */
export function BoxplotComparisonFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Skála: 0..100 pont -> x = 75..505 (4.3 px / pont)
  const sx = (v: number) => 75 + v * 4.3;

  // A csoport: min=30, Q1=52, Me=68, Q3=80, max=95
  // B csoport: min=20, Q1=40, Me=65, Q3=86, max=98
  return (
    <svg
      viewBox="0 0 540 215"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két osztály dolgozatpontszámainak összehasonlítása dobozdiagramon: A osztály kiegyensúlyozottabb, kisebb IQR-rel, mint B osztály"
    >
      {/* Függőleges rácsvonalak */}
      {[0, 20, 40, 60, 80, 100].map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={24} x2={sx(t)} y2={166} stroke="#e2e8f0" strokeWidth={1.2} />
          <text x={sx(t)} y={184} textAnchor="middle" fontSize={11.5} fill={MUTED} fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
      <line x1={70} y1={166} x2={512} y2={166} stroke={SLATE} strokeWidth={1.8} />
      <text x={290} y={204} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Dolgozat pontszám (pont)
      </text>

      {/* A osztály (felső dobozdiagram) */}
      <text x={18} y={64} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        12.A
      </text>
      <line x1={sx(30)} y1={60} x2={sx(52)} y2={60} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={sx(30)} y1={48} x2={sx(30)} y2={72} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={sx(80)} y1={60} x2={sx(95)} y2={60} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={sx(95)} y1={48} x2={sx(95)} y2={72} stroke={INDIGO} strokeWidth={2.4} />
      <rect x={sx(52)} y={40} width={sx(80) - sx(52)} height={40} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={sx(68)} y1={40} x2={sx(68)} y2={80} stroke={DARK_INDIGO} strokeWidth={3.2} />
      <text x={sx(66)} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        Me = 68, IQR = 28
      </text>

      {/* B osztály (alsó dobozdiagram) */}
      <text x={18} y={132} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        12.B
      </text>
      <line x1={sx(20)} y1={128} x2={sx(40)} y2={128} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={sx(20)} y1={116} x2={sx(20)} y2={140} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={sx(86)} y1={128} x2={sx(98)} y2={128} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={sx(98)} y1={116} x2={sx(98)} y2={140} stroke={EMERALD} strokeWidth={2.4} />
      <rect x={sx(40)} y={108} width={sx(86) - sx(40)} height={40} rx={4} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={sx(65)} y1={108} x2={sx(65)} y2={148} stroke={DARK_EMERALD} strokeWidth={3.2} />
      <text x={sx(63)} y={101} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Me = 65, IQR = 46 (nagyobb szóródás)
      </text>
    </svg>
  );
}

/** 7. Lineáris transzformáció hatása: eltolás (+b) és nyújtás (·a). */
export function LinearTransformFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Skála: 0..16 -> x = 45..505 (28.75 px / egység)
  const sx = (v: number) => 45 + v * 28.5;

  return (
    <svg
      viewBox="0 0 540 245"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Lineáris transzformáció hatása: eltolás (+4) csak a középértékeket tolja el, a szórást nem; szorzás (·2) mind a középértéket, mind a szórást megkétszerezi"
    >
      {/* 1. Eredeti adatok: 2, 4, 6 (x̄ = 4, R = 4) */}
      <text x={24} y={24} fontSize={12.5} fontWeight={700} fill={SLATE}>
        Eredeti (x): 2, 4, 6   →   x̄ = 4,   R = 4,   σ ≈ 1,63
      </text>
      <line x1={38} y1={52} x2={510} y2={52} stroke="#cbd5e1" strokeWidth={2} />
      <rect x={sx(2)} y={42} width={sx(6) - sx(2)} height={20} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      {[2, 4, 6].map((v) => (
        <circle key={`t1-${v}`} cx={sx(v)} cy={52} r={5.5} fill={INDIGO} />
      ))}

      {/* 2. Eltolás +4: 6, 8, 10 (x̄ = 8, R = 4) */}
      <text x={24} y={96} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Eltolás (x + 4): 6, 8, 10   →   x̄ = 8 (+4),   R = 4 (változatlan!),   σ ≈ 1,63
      </text>
      <line x1={38} y1={124} x2={510} y2={124} stroke="#cbd5e1" strokeWidth={2} />
      <rect x={sx(6)} y={114} width={sx(10) - sx(6)} height={20} rx={5} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      {[6, 8, 10].map((v) => (
        <circle key={`t2-${v}`} cx={sx(v)} cy={124} r={5.5} fill={EMERALD} />
      ))}

      {/* 3. Nyújtás ·2: 4, 8, 12 (x̄ = 8, R = 8) */}
      <text x={24} y={168} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Nyújtás (2 · x): 4, 8, 12   →   x̄ = 8 (·2),   R = 8 (·2),   σ ≈ 3,27 (·2)
      </text>
      <line x1={38} y1={196} x2={510} y2={196} stroke="#cbd5e1" strokeWidth={2} />
      <rect x={sx(4)} y={186} width={sx(12) - sx(4)} height={20} rx={5} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      {[4, 8, 12].map((v) => (
        <circle key={`t3-${v}`} cx={sx(v)} cy={196} r={5.5} fill={ROSE} />
      ))}

      {/* Közös tengelyfeliratok alul */}
      {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => (
        <g key={`tx-${t}`}>
          <line x1={sx(t)} y1={212} x2={sx(t)} y2={218} stroke={MUTED} strokeWidth={1.2} />
          <text x={sx(t)} y={232} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 8. Osztályba sorolt adatok hisztogramja osztályközepekkel és becsült átlaggal. */
export function GroupedDataMeanFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Osztályközök: [10;20), [20;30), [30;40), [40;50]
  // Gyakoriságok: 4, 8, 6, 2 (összesen 20)
  // Osztályközepek: 15, 25, 35, 45 -> becsült átlag = (60 + 200 + 210 + 90)/20 = 560/20 = 28
  const bars = [
    { label: '[10; 20)', mid: 15, freq: 4 },
    { label: '[20; 30)', mid: 25, freq: 8 },
    { label: '[30; 40)', mid: 35, freq: 6 },
    { label: '[40; 50]', mid: 45, freq: 2 },
  ];
  const baseX = 75;
  const barW = 96;
  const baseY = 180;
  const scaleY = 16; // 16 px / fő
  // 28 a [20;30) sávban: 20 -> baseX + barW, 30 -> baseX + 2*barW => 28 -> baseX + 1.8*barW
  const meanX = baseX + 1.8 * barW;

  return (
    <svg
      viewBox="0 0 540 230"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Osztályba sorolt adatok hisztogramja: a 4 osztályköz osztályközepei 15, 25, 35, 45, a becsült átlag 28"
    >
      {/* Tengelyek */}
      <line x1={baseX} y1={24} x2={baseX} y2={baseY} stroke={SLATE} strokeWidth={1.8} />
      <line x1={baseX} y1={baseY} x2={485} y2={baseY} stroke={SLATE} strokeWidth={1.8} />

      {/* Y skála */}
      {[0, 2, 4, 6, 8].map((f) => {
        const y = baseY - f * scaleY;
        return (
          <g key={f}>
            <line x1={baseX - 4} y1={y} x2={475} y2={y} stroke="#e2e8f0" strokeWidth={1} />
            <text x={baseX - 10} y={y + 4} textAnchor="end" fontSize={11} fill={MUTED} fontWeight={600}>
              {f}
            </text>
          </g>
        );
      })}
      <text x={24} y={108} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE} transform="rotate(-90 24 108)">
        Gyakoriság (fő)
      </text>

      {/* Oszlopok */}
      {bars.map((b, i) => {
        const x = baseX + i * barW;
        const h = b.freq * scaleY;
        const y = baseY - h;
        const midX = x + barW / 2;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barW}
              height={h}
              fill={i === 1 ? LILAC : INDIGO_BG}
              stroke={i === 1 ? PURPLE : INDIGO}
              strokeWidth={1.8}
            />
            {/* Osztályközép pontja és felirata */}
            <circle cx={midX} cy={baseY} r={4} fill={ROSE} />
            <text x={midX} y={y - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              f = {b.freq}
            </text>
            <text x={midX} y={baseY + 17} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
              c = {b.mid}
            </text>
            <text x={midX} y={baseY + 33} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Becsült átlag függőleges vonala */}
      <line x1={meanX} y1={28} x2={meanX} y2={baseY} stroke={AMBER} strokeWidth={2.5} strokeDasharray="6 4" />
      <rect x={meanX - 60} y={10} width={120} height={24} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={meanX} y={26} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        Becsült x̄ = 28
      </text>
    </svg>
  );
}
