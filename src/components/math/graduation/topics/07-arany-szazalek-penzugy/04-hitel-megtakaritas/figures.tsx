/** 7.4 Megtakarítás, hitel, törlesztés – altéma-specifikus SVG ábrák. */

const PURPLE = '#7c3aed';
const DARK_PURPLE = '#4c1d95';
const LILAC = '#ede9fe';
const INDIGO = '#4f46e5';
const DARK_INDIGO = '#312e81';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const BG_LIGHT = '#f8fafc';

/** 1. Rendszeres megtakarítás idővonala: év eleji vs. év végi befizetés (4 év). */
export function SavingsTimeline({ maxWidth = 520 }: { maxWidth?: number }) {
  const width = 520;
  const height = 270;
  const xStart = 58;
  const xEnd = 458;
  const step = (xEnd - xStart) / 4;
  const yTop = 86;
  const yBot = 204;

  const years = ['0. (1. év eleje)', '1. év vége', '2. év vége', '3. év vége', '4. év vége'];
  const begTerms = ['x·q⁴', 'x·q³', 'x·q²', 'x·q¹'];
  const endTerms = ['x·q³', 'x·q²', 'x·q¹', 'x'];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Rendszeres megtakarítás idővonala: év eleji és év végi befizetések kamatozása 4 éven át"
      style={{ maxWidth }}
    >
      <defs>
        <marker id="hm-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={TEAL} />
        </marker>
        <marker id="hm-arr-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={INDIGO} />
        </marker>
      </defs>

      {/* Felső blokk: Év eleji befizetés */}
      <rect x={10} y={8} width={500} height={114} rx={10} fill={TEAL_BG} fillOpacity={0.35} stroke={TEAL} strokeOpacity={0.3} />
      <text x={22} y={28} fontSize={12.5} fontWeight={700} fill={TEAL}>
        Év eleji befizetés (4 befizetés → az utolsó is 1 évig kamatozik)
      </text>
      <line x1={xStart} y1={yTop} x2={xEnd} y2={yTop} stroke={SLATE} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = xStart + i * step;
        return (
          <g key={`t-${i}`}>
            <line x1={x} y1={yTop - 6} x2={x} y2={yTop + 6} stroke={SLATE} strokeWidth={1.8} />
            <text x={x} y={yTop + 20} textAnchor="middle" fontSize={9.5} fill={MUTED}>
              {years[i]}
            </text>
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => {
        const x = xStart + i * step;
        const arcH = 42 - i * 8;
        const midX = (x + xEnd) / 2;
        return (
          <g key={`ba-${i}`}>
            <circle cx={x} cy={yTop} r={5} fill={TEAL} />
            <text x={x} y={yTop - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
              x
            </text>
            <path
              d={`M ${x + 4} ${yTop - 6} Q ${midX} ${yTop - arcH - 12} ${xEnd - 4} ${yTop - 6}`}
              fill="none"
              stroke={TEAL}
              strokeWidth={1.4}
              strokeDasharray={i % 2 === 1 ? '4,2' : undefined}
              markerEnd="url(#hm-arr-teal)"
            />
            <text x={midX} y={yTop - arcH * 0.65 - 8} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
              {begTerms[i]}
            </text>
          </g>
        );
      })}
      <rect x={464} y={yTop - 16} width={42} height={28} rx={6} fill={TEAL} />
      <text x={485} y={yTop + 2} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        S<tspan dy="3" fontSize="8">eleje</tspan>
      </text>

      {/* Alsó blokk: Év végi befizetés */}
      <rect x={10} y={134} width={500} height={126} rx={10} fill={INDIGO_BG} fillOpacity={0.38} stroke={INDIGO} strokeOpacity={0.3} />
      <text x={22} y={154} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        Év végi befizetés (4 befizetés → az utolsó 0 évig kamatozik)
      </text>
      <line x1={xStart} y1={yBot} x2={xEnd} y2={yBot} stroke={SLATE} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = xStart + i * step;
        return (
          <g key={`b-${i}`}>
            <line x1={x} y1={yBot - 6} x2={x} y2={yBot + 6} stroke={SLATE} strokeWidth={1.8} />
            <text x={x} y={yBot + 20} textAnchor="middle" fontSize={9.5} fill={MUTED}>
              {years[i]}
            </text>
          </g>
        );
      })}
      {[1, 2, 3, 4].map((i, idx) => {
        const x = xStart + i * step;
        const arcH = 38 - idx * 10;
        const midX = (x + xEnd) / 2;
        return (
          <g key={`ea-${i}`}>
            <circle cx={x} cy={yBot} r={5} fill={INDIGO} />
            <text x={x} y={yBot - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
              x
            </text>
            {i < 4 ? (
              <>
                <path
                  d={`M ${x + 4} ${yBot - 6} Q ${midX} ${yBot - arcH - 10} ${xEnd - 4} ${yBot - 6}`}
                  fill="none"
                  stroke={INDIGO}
                  strokeWidth={1.4}
                  strokeDasharray={idx % 2 === 1 ? '4,2' : undefined}
                  markerEnd="url(#hm-arr-indigo)"
                />
                <text x={midX} y={yBot - arcH * 0.65 - 6} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_INDIGO}>
                  {endTerms[idx]}
                </text>
              </>
            ) : (
              <text x={x - 2} y={yBot - 24} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
                0 év kamat
              </text>
            )}
          </g>
        );
      })}
      <rect x={464} y={yBot - 16} width={42} height={28} rx={6} fill={INDIGO} />
      <text x={485} y={yBot + 2} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#ffffff">
        S<tspan dy="3" fontSize="8">vége</tspan>
      </text>

      <text x={260} y={248} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Év eleji összeg = Év végi összeg · q  (minden befizetés 1 évvel többet kamatozik)
      </text>
    </svg>
  );
}

/** 2. Mértani sorozat összegképlete mint befizetések kamatozása (4 × 100 000 Ft, évi 5%, év eleji). */
export function GeoSumDeposits({ maxWidth = 490 }: { maxWidth?: number }) {
  const width = 490;
  const height = 240;
  const data = [
    { label: '1. befizetés', years: '4 évig', total: 121551, formula: '100e · 1,05⁴' },
    { label: '2. befizetés', years: '3 évig', total: 115763, formula: '100e · 1,05³' },
    { label: '3. befizetés', years: '2 évig', total: 110250, formula: '100e · 1,05²' },
    { label: '4. befizetés', years: '1 évig', total: 105000, formula: '100e · 1,05¹' },
  ];
  const baseY = 178;
  const maxVal = 135000;
  const maxH = 122;
  const barW = 72;
  const gap = 30;
  const x0 = 56;
  const principalH = (100000 / maxVal) * maxH;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Négy 100 000 Ft-os év eleji befizetés felkamatozott értéke 5 százalékos kamattal"
      style={{ maxWidth }}
    >
      <text x={width / 2} y={20} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Befizetések értéke a 4. év végén (évi 100 000 Ft, 5% kamat)
      </text>

      {/* Tengely */}
      <line x1={38} y1={baseY} x2={466} y2={baseY} stroke={SLATE} strokeWidth={1.6} />

      {data.map((d, i) => {
        const x = x0 + i * (barW + gap);
        const totalH = (d.total / maxVal) * maxH;
        const intH = totalH - principalH;
        const yTop = baseY - totalH;
        const yPrinc = baseY - principalH;
        return (
          <g key={d.label}>
            {/* Tőke rész */}
            <rect x={x} y={yPrinc} width={barW} height={principalH} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
            {/* Kamat rész */}
            <rect x={x} y={yTop} width={barW} height={intH} rx={3} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
            <text x={x + barW / 2} y={yTop - 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
              {d.total.toLocaleString('hu-HU')} Ft
            </text>
            <text x={x + barW / 2} y={yTop - 4} textAnchor="middle" fontSize={9.5} fill={TEAL} fontWeight={600}>
              {d.formula}
            </text>
            <text x={x + barW / 2} y={yPrinc + principalH / 2 + 4} textAnchor="middle" fontSize={10} fill={DARK_PURPLE}>
              100 000 Ft
            </text>
            <text x={x + barW / 2} y={baseY + 16} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
              {d.label}
            </text>
            <text x={x + barW / 2} y={baseY + 30} textAnchor="middle" fontSize={9.5} fill={MUTED}>
              ({d.years})
            </text>
          </g>
        );
      })}

      {/* Jelmagyarázat + Összesen */}
      <rect x={44} y={216} width={12} height={12} rx={2} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={62} y={226} fontSize={10.5} fill={SLATE}>
        Befizetett tőke (400 000 Ft)
      </text>
      <rect x={208} y={216} width={12} height={12} rx={2} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={226} y={226} fontSize={10.5} fill={SLATE}>
        Kamat (+52 563 Ft) → Összesen: 452 563 Ft
      </text>
    </svg>
  );
}

/** 3. Annuitásos hitel egyensúlya: H · qⁿ = T · (qⁿ − 1)/(q − 1). */
export function AnnuityBalance({ maxWidth = 520 }: { maxWidth?: number }) {
  const width = 520;
  const height = 228;
  const x0 = 52;
  const xEnd = 356;
  const yMid = 116;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Annuitásos hitel egyensúlya: a felkamatozott hitelösszeg megegyezik a felkamatozott törlesztőrészletek összegével"
      style={{ maxWidth }}
    >
      <defs>
        <marker id="hm-arr-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={ROSE} />
        </marker>
        <marker id="hm-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={PURPLE} />
        </marker>
      </defs>

      <text x={width / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Az annuitásos hitel egyensúlya a futamidő végén (n. időszak)
      </text>

      {/* Idővonal */}
      <line x1={x0} y1={yMid} x2={xEnd} y2={yMid} stroke={SLATE} strokeWidth={2.2} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = x0 + i * ((xEnd - x0) / 4);
        const labels = ['0', '1', '2', '…', 'n'];
        return (
          <g key={i}>
            <line x1={x} y1={yMid - 6} x2={x} y2={yMid + 6} stroke={SLATE} strokeWidth={1.8} />
            <text x={x} y={yMid + 20} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
              {labels[i]}
            </text>
          </g>
        );
      })}

      {/* Felső ív: Bank követelése (H felkamatozva) */}
      <rect x={x0 - 20} y={yMid - 36} width={40} height={24} rx={5} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.5} />
      <text x={x0} y={yMid - 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        H
      </text>
      <path
        d={`M ${x0 + 20} ${yMid - 28} Q ${(x0 + xEnd) / 2} 28 ${xEnd - 4} ${yMid - 14}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={2.2}
        markerEnd="url(#hm-arr-rose)"
      />
      <text x={(x0 + xEnd) / 2} y={54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Felvett hitel kamatozva: H · qⁿ
      </text>

      {/* Alsó ívek: Adós törlesztőrészletei */}
      {[1, 2, 4].map((i, idx) => {
        const x = x0 + i * ((xEnd - x0) / 4);
        return (
          <g key={`tr-${i}`}>
            <rect x={x - 14} y={yMid + 26} width={28} height={22} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
            <text x={x} y={yMid + 41} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
              T
            </text>
            {i < 4 && (
              <path
                d={`M ${x + 14} ${yMid + 46} Q ${(x + xEnd) / 2} ${yMid + 84 - idx * 14} ${xEnd - 4} ${yMid + 14}`}
                fill="none"
                stroke={PURPLE}
                strokeWidth={1.6}
                markerEnd="url(#hm-arr-purple)"
              />
            )}
          </g>
        );
      })}
      <text x={(x0 + xEnd) / 2} y={208} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Törlesztések értéke a végén: T · (qⁿ − 1) / (q − 1)
      </text>

      {/* Jobb oldali egyensúly-doboz */}
      <rect x={372} y={62} width={136} height={108} rx={10} fill={BG_LIGHT} stroke={INDIGO} strokeWidth={1.8} />
      <text x={440} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        EGYENSÚLYI KÉPLET
      </text>
      <text x={440} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        H · qⁿ
      </text>
      <text x={440} y={126} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
        =
      </text>
      <text x={440} y={148} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        T · (qⁿ − 1) / (q − 1)
      </text>
    </svg>
  );
}

/** 4. Tőke- és kamatrész aránya a futamidő során (10M Ft, 8%, 10 év, állandó T ≈ 1 490 295 Ft). */
export function PrincipalInterestSplit({ maxWidth = 500 }: { maxWidth?: number }) {
  const width = 500;
  const height = 248;
  // Kamat% értékek az 1..10. évben (Node-dal ellenőrizve: 53.7, 50.0, 46.0, 41.7, 37.0, 31.9, 26.5, 20.6, 14.3, 7.4)
  const intPct = [53.7, 50.0, 46.0, 41.7, 37.0, 31.9, 26.5, 20.6, 14.3, 7.4];
  const baseY = 186;
  const barH = 128;
  const barW = 28;
  const gap = 14;
  const x0 = 58;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Állandó törlesztőrészlet bontása kamatra és tőkére 10 éves futamidő alatt"
      style={{ maxWidth }}
    >
      <text x={width / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Állandó törlesztőrészlet bontása (10M Ft, évi 8%, 10 év)
      </text>

      {/* Y tengely jelölések */}
      <line x1={44} y1={baseY} x2={478} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={44} y1={baseY - barH} x2={478} y2={baseY - barH} stroke={GRID} strokeDasharray="4,3" />
      <text x={40} y={baseY - barH + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
        100%
      </text>
      <text x={40} y={baseY - barH / 2 + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
        50%
      </text>
      <text x={40} y={baseY + 4} textAnchor="end" fontSize={9.5} fill={MUTED}>
        0%
      </text>

      {intPct.map((ip, i) => {
        const x = x0 + i * (barW + gap);
        const pH = ((100 - ip) / 100) * barH;
        const iH = (ip / 100) * barH;
        return (
          <g key={i}>
            {/* Tőke (alul) */}
            <rect x={x} y={baseY - pH} width={barW} height={pH} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.3} />
            {/* Kamat (felül) */}
            <rect x={x} y={baseY - barH} width={barW} height={iH} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
            <text x={x + barW / 2} y={baseY + 15} textAnchor="middle" fontSize={10} fill={SLATE}>
              {i + 1}.
            </text>
            {(i === 0 || i === 9) && (
              <>
                <text x={x + barW / 2} y={baseY - barH - 6} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
                  {Math.round(ip)}%
                </text>
                <text x={x + barW / 2} y={baseY - pH / 2 + 3} textAnchor="middle" fontSize={9} fontWeight={700} fill={DARK_INDIGO}>
                  {Math.round(100 - ip)}%
                </text>
              </>
            )}
          </g>
        );
      })}

      <text x={260} y={214} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Futamidő (év) — az elején a kamat nagy, a végén szinte csak tőkét törlesztünk
      </text>

      {/* Jelmagyarázat */}
      <rect x={122} y={226} width={12} height={12} rx={2} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={140} y={236} fontSize={10.5} fill={SLATE}>
        Kamatrész (csökken)
      </text>
      <rect x={274} y={226} width={12} height={12} rx={2} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={292} y={236} fontSize={10.5} fill={SLATE}>
        Tőketörlesztés (nő)
      </text>
    </svg>
  );
}

/** 5. Futamidő hatása a havi törlesztőre vs. összes visszafizetésre (10M Ft, évi 6%). */
export function TermImpactChart({ maxWidth = 520 }: { maxWidth?: number }) {
  const width = 520;
  const height = 240;
  const rows = [
    { yrs: '5 év', monthly: 193328, totalM: 11.6, intM: 1.6 },
    { yrs: '10 év', monthly: 111021, totalM: 13.3, intM: 3.3 },
    { yrs: '15 év', monthly: 84386, totalM: 15.2, intM: 5.2 },
    { yrs: '20 év', monthly: 71643, totalM: 17.2, intM: 7.2 },
  ];
  const baseY = 186;
  const maxH = 112;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Futamidő hatása a havi törlesztőrészletre és az összes visszafizetésre 10 millió forintos hitelnél"
      style={{ maxWidth }}
    >
      <text x={width / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        10 millió Ft hitel (évi 6%): hosszabb futamidő = kisebb havi teher, nagyobb végösszeg
      </text>

      {/* Bal panel: Havi törlesztő */}
      <rect x={12} y={34} width={240} height={192} rx={8} fill={BG_LIGHT} stroke={GRID} />
      <text x={132} y={54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        Havi törlesztőrészlet (csökken)
      </text>
      <line x1={28} y1={baseY} x2={236} y2={baseY} stroke={SLATE} strokeWidth={1.4} />
      {rows.map((r, i) => {
        const x = 40 + i * 48;
        const h = (r.monthly / 210000) * maxH;
        return (
          <g key={`m-${r.yrs}`}>
            <rect x={x} y={baseY - h} width={32} height={h} rx={3} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.4} />
            <text x={x + 16} y={baseY - h - 5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TEAL}>
              {Math.round(r.monthly / 1000)}e
            </text>
            <text x={x + 16} y={baseY + 15} textAnchor="middle" fontSize={10} fill={SLATE}>
              {r.yrs}
            </text>
          </g>
        );
      })}
      <text x={132} y={216} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        Ft / hó (kerekítve)
      </text>

      {/* Jobb panel: Összes visszafizetés */}
      <rect x={268} y={34} width={240} height={192} rx={8} fill={BG_LIGHT} stroke={GRID} />
      <text x={388} y={54} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Összes visszafizetés (nő)
      </text>
      <line x1={284} y1={baseY} x2={492} y2={baseY} stroke={SLATE} strokeWidth={1.4} />
      {rows.map((r, i) => {
        const x = 296 + i * 48;
        const pH = (10 / 19) * maxH;
        const iH = (r.intM / 19) * maxH;
        return (
          <g key={`t-${r.yrs}`}>
            <rect x={x} y={baseY - pH} width={32} height={pH} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
            <rect x={x} y={baseY - pH - iH} width={32} height={iH} rx={2} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.3} />
            <text x={x + 16} y={baseY - pH - iH - 5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
              {r.totalM.toFixed(1).replace('.', ',')}M
            </text>
            <text x={x + 16} y={baseY + 15} textAnchor="middle" fontSize={10} fill={SLATE}>
              {r.yrs}
            </text>
          </g>
        );
      })}
      <text x={388} y={216} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        Lila: 10M tőke · Piros: összes kamat (M Ft)
      </text>
    </svg>
  );
}

/** 6. Kockázat–hozam spektrum + devizahitel árfolyamkockázata. */
export function RiskReturnSpectrum({ maxWidth = 510 }: { maxWidth?: number }) {
  const width = 510;
  const height = 248;
  const pts = [
    { x: 105, y: 158, name: 'Lekötött betét', sub: 'alacsony, OBA-védett', color: TEAL, bg: TEAL_BG },
    { x: 185, y: 132, name: 'Állampapír', sub: 'állami garancia', color: INDIGO, bg: INDIGO_BG },
    { x: 300, y: 98, name: 'Befektetési alap', sub: 'megosztott kockázat', color: PURPLE, bg: LILAC },
    { x: 425, y: 58, name: 'Részvény', sub: 'nagy ingadozás', color: AMBER, bg: AMBER_BG },
  ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Kockázat és várható hozam kapcsolata különböző befektetéseknél, valamint a devizahitel árfolyamkockázata"
      style={{ maxWidth }}
    >
      <defs>
        <marker id="hm-arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={SLATE} />
        </marker>
      </defs>

      <text x={width / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Kockázat–hozam spektrum befektetéseknél
      </text>

      {/* Tengelyek */}
      <line x1={52} y1={184} x2={486} y2={184} stroke={SLATE} strokeWidth={1.8} markerEnd="url(#hm-arr-slate)" />
      <line x1={52} y1={184} x2={52} y2={30} stroke={SLATE} strokeWidth={1.8} markerEnd="url(#hm-arr-slate)" />
      <text x={484} y={199} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Kockázat →
      </text>
      <text x={44} y={38} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        Hozam
      </text>

      {/* Trendvonal */}
      <line x1={82} y1={168} x2={450} y2={48} stroke={GRID} strokeWidth={2} strokeDasharray="5,4" />

      {/* Pontok és címkék */}
      {pts.map((p) => (
        <g key={p.name}>
          <circle cx={p.x} cy={p.y} r={8} fill={p.bg} stroke={p.color} strokeWidth={2.2} />
          <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={p.color}>
            {p.name}
          </text>
          <text x={p.x} y={p.y + 20} textAnchor="middle" fontSize={9.5} fill={MUTED}>
            {p.sub}
          </text>
        </g>
      ))}

      {/* Devizahitel figyelmeztető sáv */}
      <rect x={24} y={208} width={462} height={32} rx={7} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} />
      <text x={255} y={228} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Devizahitel: alacsonyabb kamat mellett árfolyamkockázat (gyengülő forint → megugró törlesztő!)
      </text>
    </svg>
  );
}

/** 7. THM összetevői: két 5M Ft-os hitelajánlat összehasonlítása. */
export function ThmBreakdown({ maxWidth = 510 }: { maxWidth?: number }) {
  const width = 510;
  const height = 216;
  const x0 = 108;
  const scale = 34; // 1% = 34px

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="THM összetevői: névleges kamat, folyósítási díj és kezelési költség két hitelajánlat összehasonlításában"
      style={{ maxWidth }}
    >
      <text x={width / 2} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Miért nem elég csak a névleges kamatot nézni? (THM összetevői)
      </text>

      {/* A ajánlat: 6,5% kamat + 1,1% folyósítási + 0,8% kezelési = 8,4% THM */}
      <text x={20} y={76} fontSize={11.5} fontWeight={700} fill={SLATE}>
        „A” ajánlat
      </text>
      <text x={20} y={91} fontSize={9.5} fill={MUTED}>
        kamat: 6,5%
      </text>
      <rect x={x0} y={56} width={6.5 * scale} height={36} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={x0 + (6.5 * scale) / 2} y={78} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Névleges kamat (6,5%)
      </text>
      <rect x={x0 + 6.5 * scale} y={56} width={1.1 * scale} height={36} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.4} />
      <text x={x0 + 7.05 * scale} y={78} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={AMBER}>
        +1,1
      </text>
      <rect x={x0 + 7.6 * scale} y={56} width={0.8 * scale} height={36} rx={3} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} />
      <text x={x0 + 8.0 * scale} y={78} textAnchor="middle" fontSize={9} fontWeight={700} fill={ROSE}>
        +0,8
      </text>
      <text x={x0 + 8.4 * scale + 10} y={78} fontSize={11.5} fontWeight={700} fill={ROSE}>
        THM: 8,4%
      </text>

      {/* B ajánlat: 7,2% kamat + 0,2% számlavezetés = 7,4% THM */}
      <text x={20} y={136} fontSize={11.5} fontWeight={700} fill={SLATE}>
        „B” ajánlat
      </text>
      <text x={20} y={151} fontSize={9.5} fill={MUTED}>
        kamat: 7,2%
      </text>
      <rect x={x0} y={116} width={7.2 * scale} height={36} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={x0 + (7.2 * scale) / 2} y={138} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        Névleges kamat (7,2%)
      </text>
      <rect x={x0 + 7.2 * scale} y={116} width={0.2 * scale} height={36} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.4} />
      <text x={x0 + 7.4 * scale + 10} y={138} fontSize={11.5} fontWeight={700} fill={TEAL}>
        THM: 7,4% ✓
      </text>

      {/* Jelmagyarázat */}
      <rect x={36} y={178} width={12} height={12} rx={2} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={54} y={188} fontSize={10} fill={SLATE}>
        Névleges kamat
      </text>
      <rect x={162} y={178} width={12} height={12} rx={2} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={180} y={188} fontSize={10} fill={SLATE}>
        Folyósítási / bírálati díj
      </text>
      <rect x={326} y={178} width={12} height={12} rx={2} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={344} y={188} fontSize={10} fill={SLATE}>
        Kezelési / számladíj
      </text>
    </svg>
  );
}

/** 8. Törlesztési terv táblázat-vizualizációja (1 000 000 Ft, évi 10%, 4 év, T ≈ 315 471 Ft). */
export function AmortizationTableViz({ maxWidth = 520 }: { maxWidth?: number }) {
  const width = 520;
  const height = 220;
  const rows = [
    { yr: '1. év', open: '1 000 000 Ft', interest: '100 000 Ft', princ: '215 471 Ft', close: '784 529 Ft' },
    { yr: '2. év', open: '784 529 Ft', interest: '78 453 Ft', princ: '237 018 Ft', close: '547 511 Ft' },
    { yr: '3. év', open: '547 511 Ft', interest: '54 751 Ft', princ: '260 720 Ft', close: '286 792 Ft' },
    { yr: '4. év', open: '286 792 Ft', interest: '28 679 Ft', princ: '286 792 Ft', close: '0 Ft' },
  ];
  const cols = [12, 68, 182, 290, 404, 508];
  const headers = ['Év', 'Nyitó tartozás', 'Kamat (10%)', 'Tőketörlesztés', 'Záró tartozás'];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Négyéves törlesztési terv táblázata 1 millió forintos, 10 százalékos annuitásos hitelre"
      style={{ maxWidth }}
    >
      <text x={width / 2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Törlesztési terv (1 000 000 Ft, évi 10%, 4 év, állandó T ≈ 315 471 Ft)
      </text>

      {/* Fejléc */}
      <rect x={12} y={32} width={496} height={30} rx={6} fill={INDIGO} />
      {headers.map((h, i) => (
        <text
          key={h}
          x={(cols[i] + cols[i + 1]) / 2}
          y={51}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={700}
          fill="#ffffff"
        >
          {h}
        </text>
      ))}

      {/* Sorok */}
      {rows.map((r, idx) => {
        const y = 66 + idx * 30;
        const vals = [r.yr, r.open, r.interest, r.princ, r.close];
        const bg = idx % 2 === 0 ? BG_LIGHT : '#ffffff';
        return (
          <g key={r.yr}>
            <rect x={12} y={y} width={496} height={28} fill={bg} stroke={GRID} strokeWidth={0.8} />
            {vals.map((v, c) => (
              <text
                key={c}
                x={(cols[c] + cols[c + 1]) / 2}
                y={y + 18}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={c === 0 || (idx === 3 && c === 4) ? 700 : 500}
                fill={c === 2 ? ROSE : c === 3 ? TEAL : idx === 3 && c === 4 ? TEAL : SLATE}
              >
                {v}
              </text>
            ))}
          </g>
        );
      })}

      {/* Összesítő sor */}
      <rect x={12} y={188} width={496} height={26} rx={5} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={125} y={205} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Összesen (4 év):
      </text>
      <text x={236} y={205} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        261 883 Ft kamat
      </text>
      <text x={347} y={205} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        1 000 000 Ft tőke
      </text>
      <text x={456} y={205} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        1 261 883 Ft
      </text>
    </svg>
  );
}
