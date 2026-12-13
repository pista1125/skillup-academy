/** 16.4 Várható érték, geometriai valószínűség (emelt szint) – egyedi SVG ábrák. */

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
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz. */
function arrowLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 1.6,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 3.6;
  const py = ux * 3.6;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={hx}
        y2={hy}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5,4' : undefined}
      />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/**
 * Magyar derékszög-jelölés (negyedkörív + benne középponti pont).
 * (vx, vy): csúcs; (ux1, uy1) és (ux2, uy2): a két merőleges szár egységvektora a csúcstól kifelé.
 */
function hungarianRightAngle(
  vx: number,
  vy: number,
  ux1: number,
  uy1: number,
  ux2: number,
  uy2: number,
  r = 13,
  color = SLATE,
) {
  const ax = vx + ux1 * r;
  const ay = vy + uy1 * r;
  const bx = vx + ux2 * r;
  const by = vy + uy2 * r;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross > 0 ? 1 : 0;
  const mx = ux1 + ux2;
  const my = uy1 + uy2;
  const mlen = Math.hypot(mx, my) || 1;
  const dotX = vx + (mx / mlen) * (r * 0.56);
  const dotY = vy + (my / mlen) * (r * 0.56);

  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.35}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Diszkrét eloszlás oszlopdiagramja és a várható érték mint egyensúlypont. */
export function DistributionBalanceFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const bars = [
    { x: 1, p: 0.1, label: '0,1' },
    { x: 2, p: 0.2, label: '0,2' },
    { x: 3, p: 0.3, label: '0,3' },
    { x: 4, p: 0.25, label: '0,25' },
    { x: 5, p: 0.15, label: '0,15' },
  ];
  // E(X) = 1*0.1 + 2*0.2 + 3*0.3 + 4*0.25 + 5*0.15 = 0.1 + 0.4 + 0.9 + 1.0 + 0.75 = 3.15
  const baseY = 175;
  const toX = (val: number) => 75 + (val - 1) * 86;
  const scaleH = 320;
  const ex = 3.15;
  const exPx = toX(ex);

  return (
    <svg
      viewBox="0 0 520 255"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Diszkrét valószínűségi változó eloszlásának oszlopdiagramja és a várható érték mint tömegközéppont"
    >
      <rect x={0} y={0} width={520} height={255} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={260} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Eloszlás és a várható érték mint egyensúlypont (tömegközéppont)
      </text>

      {/* Vízszintes rácsvonalak */}
      {[0.1, 0.2, 0.3].map((p) => {
        const y = baseY - p * scaleH;
        return (
          <g key={p}>
            <line x1={48} y1={y} x2={472} y2={y} stroke={GRID} strokeDasharray="4,3" />
            <text x={42} y={y + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
              {p.toFixed(1).replace('.', ',')}
            </text>
          </g>
        );
      })}

      {/* Tengelyek */}
      {arrowLine(48, baseY, 488, baseY, SLATE, 1.8)}
      {arrowLine(48, baseY, 48, 42, SLATE, 1.5)}
      <text x={492} y={baseY + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={32} y={46} fontSize={11.5} fontWeight={700} fill={SLATE}>
        p
      </text>

      {/* Oszlopok */}
      {bars.map((b) => {
        const cx = toX(b.x);
        const h = b.p * scaleH;
        return (
          <g key={b.x}>
            <rect
              x={cx - 22}
              y={baseY - h}
              width={44}
              height={h}
              rx={4}
              fill={INDIGO_BG}
              stroke={INDIGO}
              strokeWidth={1.8}
            />
            <text x={cx} y={baseY - h - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
              {b.label}
            </text>
            <text x={cx} y={baseY + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {b.x}
            </text>
          </g>
        );
      })}

      {/* Egyensúlypont (alátámasztó ék) */}
      <line x1={exPx} y1={52} x2={exPx} y2={baseY} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5,4" />
      <polygon points={`${exPx},${baseY + 2} ${exPx - 13},${baseY + 26} ${exPx + 13},${baseY + 26}`} fill={ROSE} />
      <rect x={exPx - 68} y={baseY + 31} width={136} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} />
      <text x={exPx} y={baseY + 47} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        E(X) = 3,15 (egyensúly)
      </text>

      {/* Összeg jelvény */}
      <rect x={358} y={42} width={144} height={24} rx={6} fill={EMERALD_BG} stroke={EMERALD} />
      <text x={430} y={58} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        ∑ pᵢ = 1,00 (100%)
      </text>
    </svg>
  );
}

/** 2. Bruttó és nettó nyeremény fa-diagram egy egyszerű szerencsejátékra. */
export function GamePayoffTreeFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 245"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szerencsejáték fa-diagramja a bruttó kifizetés és a tét levonása utáni nettó nyeremény összehasonlításával"
    >
      <rect x={0} y={0} width={540} height={245} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={270} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Játék tétje: 1000 Ft — Bruttó kifizetés vs. Nettó nyeremény
      </text>

      {/* Kezdő csomópont */}
      <rect x={20} y={102} width={104} height={44} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={72} y={120} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Belépés
      </text>
      <text x={72} y={136} textAnchor="middle" fontSize={10.5} fill={DARK_PURPLE}>
        Tét: −1000 Ft
      </text>

      {/* Felső ág: nyer */}
      <line x1={124} y1={116} x2={236} y2={76} stroke={EMERALD} strokeWidth={2.2} />
      <rect x={148} y={66} width={54} height={20} rx={5} fill={EMERALD_BG} />
      <text x={175} y={80} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        p = 1/4
      </text>
      <rect x={236} y={48} width={282} height={54} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      <text x={248} y={68} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Nyerő ág (pl. 1 találat 4-ből)
      </text>
      <text x={248} y={88} fontSize={11} fill={SLATE}>
        Bruttó: 3000 Ft   →   Nettó: 3000 − 1000 = +2000 Ft
      </text>

      {/* Alsó ág: veszít */}
      <line x1={124} y1={132} x2={236} y2={166} stroke={ROSE} strokeWidth={2.2} />
      <rect x={148} y={154} width={54} height={20} rx={5} fill={ROSE_BG} />
      <text x={175} y={168} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        p = 3/4
      </text>
      <rect x={236} y={136} width={282} height={54} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={248} y={156} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Veszítő ág (nincs nyeremény)
      </text>
      <text x={248} y={176} fontSize={11} fill={SLATE}>
        Bruttó: 0 Ft   →   Nettó: 0 − 1000 = −1000 Ft
      </text>

      {/* Alsó összefoglaló sáv */}
      <rect x={20} y={204} width={498} height={28} rx={6} fill={AMBER_BG} stroke={AMBER} />
      <text x={269} y={222} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        E(bruttó) = 750 Ft  |  E(nettó) = 750 − 1000 = −250 Ft  (nem éri meg, a bank nyer!)
      </text>
    </svg>
  );
}

/** 3. A várható érték linearitása: eltolás és nyújtás. */
export function LinearityShiftScaleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const baseTop = 104;
  const baseBot = 208;
  const toX = (v: number) => 56 + v * 46;

  // X értékek: 1, 2, 3 (p = 0.25, 0.5, 0.25) -> E(X) = 2
  // Y = 2X + 1 értékek: 3, 5, 7 -> E(Y) = 2*2 + 1 = 5
  const xBars = [
    { v: 1, p: 0.25 },
    { v: 2, p: 0.5 },
    { v: 3, p: 0.25 },
  ];
  const yBars = [
    { v: 3, p: 0.25 },
    { v: 5, p: 0.5 },
    { v: 7, p: 0.25 },
  ];

  return (
    <svg
      viewBox="0 0 520 250"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A várható érték linearitása: Y = 2X + 1 transzformáció hatása az eloszlásra és a várható értékre"
    >
      <rect x={0} y={0} width={520} height={250} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={260} y={23} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Linearitás: ha Y = 2X + 1, akkor E(Y) = 2 · E(X) + 1
      </text>

      {/* Felső tengely: X */}
      {arrowLine(40, baseTop, 488, baseTop, SLATE, 1.5)}
      <text x={494} y={baseTop + 4} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        X
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <g key={`t-${n}`}>
          <line x1={toX(n)} y1={baseTop - 3} x2={toX(n)} y2={baseTop + 3} stroke={MUTED} />
          <text x={toX(n)} y={baseTop + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}
      {xBars.map((b) => (
        <rect
          key={`xb-${b.v}`}
          x={toX(b.v) - 12}
          y={baseTop - b.p * 110}
          width={24}
          height={b.p * 110}
          rx={3}
          fill={INDIGO_BG}
          stroke={INDIGO}
          strokeWidth={1.6}
        />
      ))}
      <circle cx={toX(2)} cy={baseTop} r={5} fill={ROSE} />
      <text x={toX(2) + 84} y={60} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        E(X) = 2
      </text>

      {/* Transzformációs nyíl */}
      {arrowLine(toX(2), baseTop + 20, toX(5), baseBot - 68, PURPLE, 2, true)}
      <rect x={208} y={128} width={118} height={22} rx={5} fill={LILAC} stroke={PURPLE} />
      <text x={267} y={143} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        ×2, majd +1 eltolás
      </text>

      {/* Alsó tengely: Y = 2X + 1 */}
      {arrowLine(40, baseBot, 488, baseBot, SLATE, 1.5)}
      <text x={494} y={baseBot + 4} fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Y
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
        <g key={`b-${n}`}>
          <line x1={toX(n)} y1={baseBot - 3} x2={toX(n)} y2={baseBot + 3} stroke={MUTED} />
          <text x={toX(n)} y={baseBot + 15} textAnchor="middle" fontSize={10} fill={MUTED}>
            {n}
          </text>
        </g>
      ))}
      {yBars.map((b) => (
        <rect
          key={`yb-${b.v}`}
          x={toX(b.v) - 12}
          y={baseBot - b.p * 110}
          width={24}
          height={b.p * 110}
          rx={3}
          fill={EMERALD_BG}
          stroke={EMERALD}
          strokeWidth={1.6}
        />
      ))}
      <circle cx={toX(5)} cy={baseBot} r={5} fill={ROSE} />
      <text x={toX(5)} y={baseBot + 34} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        E(Y) = 2 · 2 + 1 = 5
      </text>
    </svg>
  );
}

/** 4. 1D geometriai valószínűség: hosszarány a számegyenesen. */
export function Geometric1DIntervalFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const yLine = 112;
  const x0 = 54;
  const x12 = 466;
  const toX = (t: number) => x0 + (t / 12) * (x12 - x0);

  return (
    <svg
      viewBox="0 0 520 200"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Egydimenziós geometriai valószínűség: a 12 perces várakozási intervallumon belül a legfeljebb 3 perces kedvező szakasz aránya"
    >
      <rect x={0} y={0} width={520} height={200} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={260} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        1D geometriai valószínűség: hosszarány a [0; 12] intervallumon
      </text>

      {/* Teljes szakasz kiemelése */}
      <rect x={x0} y={yLine - 9} width={x12 - x0} height={18} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      {/* Kedvező szakasz [0; 3] */}
      <rect
        x={toX(0)}
        y={yLine - 9}
        width={toX(3) - toX(0)}
        height={18}
        rx={4}
        fill={EMERALD_BG}
        stroke={EMERALD}
        strokeWidth={2.2}
      />

      {/* Osztáspontok */}
      {[0, 3, 6, 9, 12].map((t) => (
        <g key={t}>
          <line x1={toX(t)} y1={yLine - 14} x2={toX(t)} y2={yLine + 14} stroke={SLATE} strokeWidth={1.6} />
          <text x={toX(t)} y={yLine + 30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            {t} perc
          </text>
        </g>
      ))}

      {/* Felső méretvonal: kedvező */}
      <line x1={toX(0)} y1={66} x2={toX(3)} y2={66} stroke={EMERALD} strokeWidth={2} />
      <line x1={toX(0)} y1={60} x2={toX(0)} y2={72} stroke={EMERALD} strokeWidth={2} />
      <line x1={toX(3)} y1={60} x2={toX(3)} y2={72} stroke={EMERALD} strokeWidth={2} />
      <text x={(toX(0) + toX(3)) / 2} y={56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Kedvező: 3 perc
      </text>

      {/* Alsó méretvonal: teljes */}
      <line x1={x0} y1={164} x2={x12} y2={164} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={x0} y1={158} x2={x0} y2={170} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={x12} y1={158} x2={x12} y2={170} stroke={INDIGO} strokeWidth={1.8} />
      <rect x={162} y={152} width={196} height={24} rx={5} fill={LILAC} stroke={PURPLE} />
      <text x={260} y={168} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P = 3 / 12 = 1 / 4 = 0,25
      </text>
    </svg>
  );
}

/** 5. 2D koncentrikus céltábla területarányokkal (r, 2r, 3r). */
export function ConcentricTargetFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 128;
  const r1 = 30;
  const r2 = 60;
  const r3 = 90;

  return (
    <svg
      viewBox="0 0 520 245"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Koncentrikus céltábla r, 2r és 3r sugarú körökkel és az 1 : 3 : 5 területarányokkal"
    >
      <rect x={0} y={0} width={520} height={245} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={260} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        2D céltábla: a valószínűség a területtel (r²-tel) arányos!
      </text>

      {/* Koncentrikus körök */}
      <circle cx={cx} cy={cy} r={r3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r2} fill={AMBER_BG} stroke={AMBER} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r1} fill={ROSE_BG} stroke={ROSE} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={3} fill={DARK_ROSE} />

      {/* Sugarak jelölése */}
      <line x1={cx} y1={cy} x2={cx + r1} y2={cy} stroke={DARK_ROSE} strokeWidth={1.6} />
      <text x={cx + 15} y={cy - 5} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        r
      </text>
      <line x1={cx} y1={cy} x2={cx + r2 * 0.707} y2={cy - r2 * 0.707} stroke={DARK_AMBER} strokeWidth={1.5} strokeDasharray="4,3" />
      <text x={cx + 35} y={cy - 34} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        2r
      </text>
      <line x1={cx} y1={cy} x2={cx} y2={cy + r3} stroke={DARK_INDIGO} strokeWidth={1.5} strokeDasharray="4,3" />
      <text x={cx + 8} y={cy + 75} fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        3r
      </text>

      {/* Jobb oldali magyarázó kártyák */}
      <rect x={274} y={48} width={224} height={46} rx={7} fill={ROSE_BG} stroke={ROSE} />
      <text x={286} y={67} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Belső kör (sugár r):
      </text>
      <text x={286} y={84} fontSize={11} fill={SLATE}>
        T₁ = r²π   →   P₁ = 1 / 9
      </text>

      <rect x={274} y={104} width={224} height={46} rx={7} fill={AMBER_BG} stroke={AMBER} />
      <text x={286} y={123} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        Középső gyűrű (r és 2r között):
      </text>
      <text x={286} y={140} fontSize={11} fill={SLATE}>
        T₂ = (4 − 1)r²π = 3r²π   →   P₂ = 3 / 9 = 1 / 3
      </text>

      <rect x={274} y={160} width={224} height={46} rx={7} fill={INDIGO_BG} stroke={INDIGO} />
      <text x={286} y={179} fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Külső gyűrű (2r és 3r között):
      </text>
      <text x={286} y={196} fontSize={11} fill={SLATE}>
        T₃ = (9 − 4)r²π = 5r²π   →   P₃ = 5 / 9
      </text>
    </svg>
  );
}

/** 6. Négyzetbe írt kör 2D geometriai valószínűség. */
export function SquareInscribedCircleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const sx = 68;
  const sy = 48;
  const side = 156;
  const cx = sx + side / 2;
  const cy = sy + side / 2;
  const r = side / 2;

  return (
    <svg
      viewBox="0 0 500 235"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="2r oldalú négyzetbe írt r sugarú kör: a körbe esés geometriai valószínűsége π/4"
    >
      <rect x={0} y={0} width={500} height={235} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={250} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Négyzetbe írt kör — Területarány 2D-ben
      </text>

      {/* Négyzet */}
      <rect x={sx} y={sy} width={side} height={side} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      {/* Magyar derékszög-jelölés a négyzet bal felső csúcsán */}
      {hungarianRightAngle(sx, sy, 1, 0, 0, 1, 14, DARK_INDIGO)}

      {/* Beírt kör */}
      <circle cx={cx} cy={cy} r={r} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={3} fill={DARK_EMERALD} />

      {/* Sugár az érintési pontig + derékszög */}
      <line x1={cx} y1={cy} x2={sx + side} y2={cy} stroke={DARK_EMERALD} strokeWidth={1.8} />
      {hungarianRightAngle(sx + side, cy, -1, 0, 0, -1, 12, DARK_EMERALD)}
      <text x={cx + r / 2} y={cy - 7} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        r
      </text>

      {/* Oldalhossz felirat */}
      <text x={cx} y={sy + side + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        a = 2r
      </text>

      {/* Képletkártya jobbra */}
      <rect x={262} y={58} width={214} height={134} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={276} y={82} fontSize={12} fontWeight={700} fill={SLATE}>
        Teljes terület (négyzet):
      </text>
      <text x={276} y={100} fontSize={11.5} fill={DARK_INDIGO}>
        T(Ω) = (2r)² = 4r²
      </text>
      <text x={276} y={124} fontSize={12} fontWeight={700} fill={SLATE}>
        Kedvező terület (kör):
      </text>
      <text x={276} y={142} fontSize={11.5} fill={DARK_EMERALD}>
        T(A) = r² · π
      </text>
      <rect x={274} y={154} width={190} height={26} rx={5} fill={LILAC} stroke={PURPLE} />
      <text x={369} y={171} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P(A) = π / 4 ≈ 0,7854
      </text>
    </svg>
  );
}

/** 7. A klasszikus találkozási feladat az [0; T] × [0; T] négyzetben. */
export function MeetingProblemSquareFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 72;
  const oy = 212;
  const size = 156;
  // T = 60, d = 15 -> d/T = 1/4
  const dPx = size * 0.25;
  const toX = (frac: number) => ox + frac * size;
  const toY = (frac: number) => oy - frac * size;

  // Kedvező sáv poligon: (0,0)-(d,0)-(T,T-d)-(T,T)-(T-d,T)-(0,d)
  const bandPoints = [
    `${toX(0)},${toY(0)}`,
    `${toX(0.25)},${toY(0)}`,
    `${toX(1)},${toY(0.75)}`,
    `${toX(1)},${toY(1)}`,
    `${toX(0.75)},${toY(1)}`,
    `${toX(0)},${toY(0.25)}`,
  ].join(' ');

  return (
    <svg
      viewBox="0 0 530 250"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Klasszikus találkozási feladat a [0; T] szorzatnégyzetben: a |x − y| ≤ d kedvező sáv és a két kieső derékszögű háromszög"
    >
      <rect x={0} y={0} width={530} height={250} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={265} y={23} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Klasszikus találkozási feladat: |x − y| ≤ d az [0; T] × [0; T] négyzetben
      </text>

      {/* Teljes négyzet (kieső két háromszög rózsaszín alap) */}
      <rect x={ox} y={oy - size} width={size} height={size} fill={ROSE_BG} stroke={SLATE} strokeWidth={1.6} />

      {/* Kedvező sáv */}
      <polygon points={bandPoints} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />

      {/* Magyar derékszög-jelölések a két kieső háromszög derékszögű csúcsain */}
      {hungarianRightAngle(ox, oy - size, 1, 0, 0, 1, 13, DARK_ROSE)}
      {hungarianRightAngle(ox + size, oy, -1, 0, 0, -1, 13, DARK_ROSE)}

      {/* y = x átló */}
      <line x1={ox} y1={oy} x2={ox + size} y2={oy - size} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4,3" />

      {/* Tengelyek */}
      {arrowLine(ox - 10, oy, ox + size + 24, oy, SLATE, 1.6)}
      {arrowLine(ox, oy + 10, ox, oy - size - 22, SLATE, 1.6)}
      <text x={ox + size + 28} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox - 4} y={oy - size - 26} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Feliratok a tengelyeken */}
      <text x={ox - 10} y={oy + 14} fontSize={10.5} fill={SLATE}>
        0
      </text>
      <text x={ox + dPx} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        d
      </text>
      <text x={ox + size} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        T
      </text>
      <text x={ox - 14} y={oy - dPx + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        d
      </text>
      <text x={ox - 14} y={oy - size + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={SLATE}>
        T
      </text>

      {/* Sáv határvonalak neve */}
      <text x={ox + 44} y={oy - 92} fontSize={10} fontWeight={700} fill={DARK_EMERALD} transform={`rotate(-45 ${ox + 44} ${oy - 92})`}>
        y = x + d
      </text>
      <text x={ox + 96} y={oy - 44} fontSize={10} fontWeight={700} fill={DARK_EMERALD} transform={`rotate(-45 ${ox + 96} ${oy - 44})`}>
        y = x − d
      </text>

      {/* Magyarázó kártya jobbra */}
      <rect x={274} y={48} width={236} height={172} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={288} y={71} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Találkoznak: |x − y| ≤ d
      </text>
      <text x={288} y={90} fontSize={11} fill={SLATE}>
        Két feltétel egyszerre:
      </text>
      <text x={288} y={107} fontSize={11} fill={SLATE}>
        x − d ≤ y ≤ x + d
      </text>
      <text x={288} y={132} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Kieső rész (2 egybevágó △):
      </text>
      <text x={288} y={150} fontSize={11} fill={SLATE}>
        Befogók: T − d, így T(kieső) = (T − d)²
      </text>
      <rect x={286} y={166} width={212} height={40} rx={6} fill={LILAC} stroke={PURPLE} />
      <text x={392} y={183} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        P = 1 − ((T − d) / T)²
      </text>
      <text x={392} y={199} textAnchor="middle" fontSize={10.5} fill={DARK_PURPLE}>
        Pl. T = 60, d = 15 → P = 1 − 9/16 = 7/16
      </text>
    </svg>
  );
}

/** 8. Pálcatörés / háromszög-egyenlőtlenség 2D régió az egységnégyzetben. */
export function BrokenStickTriangleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const ox = 72;
  const oy = 212;
  const size = 156;
  const half = size / 2;

  // Két kedvező háromszög:
  // 1) x < 0.5, y > 0.5, y - x < 0.5 -> csúcsok: (0, 0.5), (0.5, 0.5), (0.5, 1)
  const tri1 = `${ox},${oy - half} ${ox + half},${oy - half} ${ox + half},${oy - size}`;
  // 2) y < 0.5, x > 0.5, x - y < 0.5 -> csúcsok: (0.5, 0), (0.5, 0.5), (1, 0.5)
  const tri2 = `${ox + half},${oy} ${ox + half},${oy - half} ${ox + size},${oy - half}`;

  return (
    <svg
      viewBox="0 0 530 250"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Pálcatörési feladat az egységnégyzetben: a háromszög-egyenlőtlenséget kielégítő két derékszögű háromszög területe összesen 1/4"
    >
      <rect x={0} y={0} width={530} height={250} rx={10} fill="#f8fafc" stroke={GRID} />
      <text x={265} y={23} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Pálcatörés: mikor alkothat háromszöget a három darab?
      </text>

      {/* Egységnégyzet */}
      <rect x={ox} y={oy - size} width={size} height={size} fill={INDIGO_BG} stroke={SLATE} strokeWidth={1.6} />

      {/* Felezővonalak x = 1/2 és y = 1/2 */}
      <line x1={ox + half} y1={oy} x2={ox + half} y2={oy - size} stroke={MUTED} strokeDasharray="4,3" />
      <line x1={ox} y1={oy - half} x2={ox + size} y2={oy - half} stroke={MUTED} strokeDasharray="4,3" />

      {/* Két kedvező derékszögű háromszög */}
      <polygon points={tri1} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <polygon points={tri2} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />

      {/* Magyar derékszög-jelölések a (0.5; 0.5) csúcsnál mindkét háromszögben */}
      {hungarianRightAngle(ox + half, oy - half, -1, 0, 0, -1, 12, DARK_EMERALD)}
      {hungarianRightAngle(ox + half, oy - half, 1, 0, 0, 1, 12, DARK_EMERALD)}

      {/* Tengelyek */}
      {arrowLine(ox - 10, oy, ox + size + 24, oy, SLATE, 1.6)}
      {arrowLine(ox, oy + 10, ox, oy - size - 22, SLATE, 1.6)}
      <text x={ox + size + 28} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox - 4} y={oy - size - 26} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengelyfeliratok */}
      <text x={ox - 10} y={oy + 14} fontSize={10.5} fill={SLATE}>
        0
      </text>
      <text x={ox + half} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        0,5
      </text>
      <text x={ox + size} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        1
      </text>
      <text x={ox - 10} y={oy - half + 4} textAnchor="end" fontSize={10.5} fill={SLATE}>
        0,5
      </text>
      <text x={ox - 10} y={oy - size + 4} textAnchor="end" fontSize={10.5} fill={SLATE}>
        1
      </text>

      {/* Területfeliratok */}
      <text x={ox + half - 22} y={oy - half - 20} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        1/8
      </text>
      <text x={ox + half + 22} y={oy - half + 26} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        1/8
      </text>

      {/* Jobb oldali magyarázat */}
      <rect x={274} y={48} width={236} height={172} rx={8} fill="#ffffff" stroke={GRID} strokeWidth={1.5} />
      <text x={288} y={71} fontSize={12} fontWeight={700} fill={SLATE}>
        Töréspontok: x, y ∈ [0; 1]
      </text>
      <text x={288} y={92} fontSize={11} fill={SLATE}>
        Minden darab &lt; 1/2 kell legyen!
      </text>
      <text x={288} y={114} fontSize={11} fill={DARK_EMERALD}>
        Ha x &lt; y:  x &lt; 0,5,  y &gt; 0,5,  y − x &lt; 0,5
      </text>
      <text x={288} y={134} fontSize={11} fill={DARK_EMERALD}>
        Ha y &lt; x:  y &lt; 0,5,  x &gt; 0,5,  x − y &lt; 0,5
      </text>
      <rect x={286} y={154} width={212} height={48} rx={6} fill={LILAC} stroke={PURPLE} />
      <text x={392} y={173} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        T(kedvező) = 1/8 + 1/8 = 1/4
      </text>
      <text x={392} y={191} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        P(háromszög) = 1 / 4 = 0,25
      </text>
    </svg>
  );
}
