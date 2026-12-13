/** 15.3 Statisztikai elemzés és manipuláció – emelt szintű kvíz ábrák (nem spoileres). */

const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const AMBER_BG = '#fef3c7';
const ROSE_BG = '#ffe4e6';

/** 1. Rétegzett populáció összetétele (N = 1000 fő: 400, 350, 250). */
export function QuizEmeltStratifiedFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 165"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="1000 fős sokaság rétegei: A réteg 400 fő, B réteg 350 fő, C réteg 250 fő"
    >
      <rect x={8} y={8} width={324} height={149} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <text x={170} y={28} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Sokaság rétegei (összesen N = 1000 fő)
      </text>

      {/* 100%-os halmozott sáv: x=30..310 (szélesség 280px) */}
      <rect x={30} y={54} width={112} height={42} rx={3} fill={INDIGO} />
      <text x={86} y={79} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        A: 400 fő
      </text>

      <rect x={142} y={54} width={98} height={42} fill={EMERALD} />
      <text x={191} y={79} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        B: 350 fő
      </text>

      <rect x={240} y={54} width={70} height={42} rx={3} fill={AMBER} />
      <text x={275} y={79} textAnchor="middle" fontSize={11} fontWeight={700} fill="#ffffff">
        C: 250 fő
      </text>

      <text x={86} y={116} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={INDIGO}>
        40%
      </text>
      <text x={191} y={116} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={EMERALD}>
        35%
      </text>
      <text x={275} y={116} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={AMBER}>
        25%
      </text>

      <text x={170} y={142} textAnchor="middle" fontSize={10} fill={MUTED}>
        Cél: n = 200 fős rétegzett minta
      </text>
    </svg>
  );
}

/** 2. Normális eloszlás haranggörbe satírozott [480; 540] sávval (μ = 500, σ = 20). */
export function QuizEmeltNormalBandFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const mu = 170;
  const sigma = 42;
  const baseY = 138;
  const peakH = 92;
  const yAt = (z: number) => baseY - peakH * Math.exp(-0.5 * z * z);

  const buildBand = (zStart: number, zEnd: number) => {
    const pts: string[] = [`M ${(mu + zStart * sigma).toFixed(1)} ${baseY}`];
    for (let i = 0; i <= 40; i++) {
      const z = zStart + ((zEnd - zStart) * i) / 40;
      pts.push(`L ${(mu + z * sigma).toFixed(1)} ${yAt(z).toFixed(1)}`);
    }
    pts.push(`L ${(mu + zEnd * sigma).toFixed(1)} ${baseY} Z`);
    return pts.join(' ');
  };

  const curve = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const z = -3.2 + (6.4 * i) / 100;
      pts.push(`${i === 0 ? 'M' : 'L'} ${(mu + z * sigma).toFixed(1)} ${yAt(z).toFixed(1)}`);
    }
    return pts.join(' ');
  })();

  const ticks = [
    { z: -2, label: '460' },
    { z: -1, label: '480' },
    { z: 0, label: '500' },
    { z: 1, label: '520' },
    { z: 2, label: '540' },
  ];

  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Normális eloszlás 500-as átlaggal és 20-as szórással, a 480 és 540 közötti tartomány kiemelve"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <text x={170} y={26} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Normális eloszlás (μ = 500, σ = 20)
      </text>

      <path d={buildBand(-1, 2)} fill={LILAC} />
      <path d={curve} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <line x1={26} y1={baseY} x2={314} y2={baseY} stroke={SLATE} strokeWidth={1.4} />
      <line x1={mu} y1={yAt(0)} x2={mu} y2={baseY} stroke={MUTED} strokeDasharray="3 3" strokeWidth={1.2} />

      {ticks.map((t) => {
        const x = mu + t.z * sigma;
        return (
          <g key={t.label}>
            <line x1={x} y1={baseY} x2={x} y2={baseY + 4} stroke={SLATE} strokeWidth={1.2} />
            <text x={x} y={baseY + 17} textAnchor="middle" fontSize={10} fontWeight={600} fill={SLATE}>
              {t.label}
            </text>
          </g>
        );
      })}
      <text x={mu + 0.45 * sigma} y={114} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        ? %
      </text>
    </svg>
  );
}

/** 3. Két alcsoport adatai Simpson-paradoxon feladathoz (összesítés nélkül). */
export function QuizEmeltSimpsonBarsFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Két alcsoport sikerességi adatai: I. alcsoportban A 16/20 és B 56/80; II. alcsoportban A 24/80 és B 4/20"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />

      {/* I. alcsoport */}
      <text x={92} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        I. alcsoport (könnyű)
      </text>
      <line x1={28} y1={134} x2={156} y2={134} stroke={SLATE} strokeWidth={1.2} />
      <rect x={44} y={54} width={38} height={80} rx={3} fill={INDIGO} />
      <text x={63} y={48} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        80%
      </text>
      <text x={63} y={149} textAnchor="middle" fontSize={9.5} fill={SLATE}>
        A (16/20)
      </text>
      <rect x={102} y={64} width={38} height={70} rx={3} fill={AMBER} />
      <text x={121} y={58} textAnchor="middle" fontSize={10} fontWeight={700} fill={AMBER}>
        70%
      </text>
      <text x={121} y={149} textAnchor="middle" fontSize={9.5} fill={SLATE}>
        B (56/80)
      </text>

      {/* Elválasztó */}
      <line x1={170} y1={22} x2={170} y2={155} stroke="#cbd5e1" strokeDasharray="4 3" strokeWidth={1.2} />

      {/* II. alcsoport */}
      <text x={248} y={28} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        II. alcsoport (nehéz)
      </text>
      <line x1={184} y1={134} x2={312} y2={134} stroke={SLATE} strokeWidth={1.2} />
      <rect x={200} y={104} width={38} height={30} rx={3} fill={INDIGO} />
      <text x={219} y={98} textAnchor="middle" fontSize={10} fontWeight={700} fill={INDIGO}>
        30%
      </text>
      <text x={219} y={149} textAnchor="middle" fontSize={9.5} fill={SLATE}>
        A (24/80)
      </text>
      <rect x={258} y={114} width={38} height={20} rx={3} fill={AMBER} />
      <text x={277} y={108} textAnchor="middle" fontSize={10} fontWeight={700} fill={AMBER}>
        20%
      </text>
      <text x={277} y={149} textAnchor="middle" fontSize={9.5} fill={SLATE}>
        B (4/20)
      </text>
    </svg>
  );
}

/** 4. Csonkított tengelyű diagram (y_0 = 60, X = 70, Y = 90). */
export function QuizEmeltTruncatedFactorFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Csonkított oszlopdiagram 60-tól induló függőleges tengellyel: X értéke 70, Y értéke 90"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <line x1={56} y1={28} x2={56} y2={138} stroke={SLATE} strokeWidth={1.4} />
      <line x1={56} y1={138} x2={302} y2={138} stroke={SLATE} strokeWidth={1.4} />

      {[
        { label: '90', y: 42 },
        { label: '80', y: 74 },
        { label: '70', y: 106 },
        { label: '60', y: 138 },
      ].map((t) => (
        <g key={t.label}>
          <line x1={52} y1={t.y} x2={296} y2={t.y} stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth={1} />
          <text x={46} y={t.y + 4} textAnchor="end" fontSize={10} fill={SLATE}>
            {t.label}
          </text>
        </g>
      ))}

      <rect x={106} y={106} width={50} height={32} rx={3} fill={INDIGO} />
      <text x={131} y={100} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        70
      </text>
      <text x={131} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        X
      </text>

      <rect x={204} y={42} width={50} height={96} rx={3} fill={ROSE} />
      <text x={229} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        90
      </text>
      <text x={229} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        Y
      </text>
    </svg>
  );
}

/** 5. Két hasonló 3D kocka piktogram (a és 2a élhossz). */
export function QuizEmeltVolumeIconFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      style={{ maxWidth, width: '100%', height: 'auto' }}
      role="img"
      aria-label="Két hasonló kocka alakú 3D piktogram: a kisebb kocka éle a, a nagyobb kocka éle 2a"
    >
      <rect x={8} y={8} width={324} height={159} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.1} />
      <text x={170} y={26} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        3D piktogram: az új érték 2-szerese a réginek
      </text>

      {/* Kis kocka (32px) */}
      <g transform="translate(64, 96)">
        <rect x={0} y={12} width={32} height={32} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
        <polygon points="0,12 12,0 44,0 32,12" fill="#a7f3d0" stroke={EMERALD} strokeWidth={1.6} />
        <polygon points="32,12 44,0 44,32 32,44" fill="#6ee7b7" stroke={EMERALD} strokeWidth={1.6} />
      </g>
      <text x={84} y={157} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        él = a (100 t)
      </text>

      {/* Nagy kocka (64px) */}
      <g transform="translate(182, 52)">
        <rect x={0} y={24} width={64} height={64} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
        <polygon points="0,24 24,0 88,0 64,24" fill="#fecdd3" stroke={ROSE} strokeWidth={1.8} />
        <polygon points="64,24 88,0 88,64 64,88" fill="#fda4af" stroke={ROSE} strokeWidth={1.8} />
      </g>
      <text x={222} y={157} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        él = 2a (200 t)
      </text>
    </svg>
  );
}
