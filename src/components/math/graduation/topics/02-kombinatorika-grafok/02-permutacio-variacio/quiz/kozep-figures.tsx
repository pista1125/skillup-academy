import React from 'react';

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** Dobogó 1–2–3. hely (megoldás elárulása nélkül). */
export const PodiumDiagram: React.FC<{ totalRunners?: number }> = ({ totalRunners = 7 }) => (
  <svg
    viewBox="0 0 420 150"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label={`Dobogó ábra ${totalRunners} versenyzővel, 1., 2. és 3. hely`}
  >
    <text x="210" y="18" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      {totalRunners} versenyző → 1., 2. és 3. hely
    </text>
    <rect x="75" y="72" width="80" height="58" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
    <text x="115" y="96" textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_INDIGO}>
      2. hely
    </text>
    <text x="115" y="116" textAnchor="middle" fontSize="14" fontWeight="700" fill={INDIGO}>
      ?
    </text>

    <rect x="170" y="44" width="80" height="86" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
    <text x="210" y="74" textAnchor="middle" fontSize="14" fontWeight="800" fill={DARK_PURPLE}>
      1. hely
    </text>
    <text x="210" y="102" textAnchor="middle" fontSize="16" fontWeight="800" fill={PURPLE}>
      ?
    </text>

    <rect x="265" y="90" width="80" height="40" rx="8" fill="#f8fafc" stroke={SLATE} strokeWidth="1.8" />
    <text x="305" y="108" textAnchor="middle" fontSize="12" fontWeight="800" fill={SLATE}>
      3. hely
    </text>
    <text x="305" y="123" textAnchor="middle" fontSize="13" fontWeight="700" fill={SLATE}>
      ?
    </text>
  </svg>
);

/** Számzáras lakat tárcsái (megoldás elárulása nélkül). */
export const CodeLockDiagram: React.FC<{ dials?: number; rangeLabel?: string }> = ({
  dials = 3,
  rangeLabel = '0–9 (ismétlés megengedett)',
}) => {
  const boxW = 64;
  const gap = 20;
  const totalW = dials * boxW + (dials - 1) * gap;
  const startX = (420 - totalW) / 2;

  return (
    <svg
      viewBox="0 0 420 124"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label={`${dials} tárcsás számzár: ${rangeLabel}`}
    >
      <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        {dials} tárcsás kód – {rangeLabel}
      </text>
      {Array.from({ length: dials }).map((_, i) => {
        const x = startX + i * (boxW + gap);
        return (
          <g key={i}>
            <rect x={x} y={34} width={boxW} height={68} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
            <text x={x + boxW / 2} y={54} textAnchor="middle" fontSize="10" fill={MUTED}>
              {i + 1}. jegy
            </text>
            <text x={x + boxW / 2} y={82} textAnchor="middle" fontSize="22" fontWeight="800" fill={DARK_INDIGO}>
              ?
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Zászlókészlet egy rúdra való kitűzéshez (megoldás elárulása nélkül). */
export const FlagPoleDiagram: React.FC = () => {
  const flags = [
    { color: ROSE, label: 'P' },
    { color: ROSE, label: 'P' },
    { color: ROSE, label: 'P' },
    { color: INDIGO, label: 'K' },
    { color: INDIGO, label: 'K' },
    { color: '#eab308', label: 'S' },
  ];
  return (
    <svg
      viewBox="0 0 420 118"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label="6 zászló készlete: 3 piros, 2 kék, 1 sárga"
    >
      <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        Készlet: 3 egyforma piros, 2 egyforma kék, 1 sárga zászló
      </text>
      {flags.map((f, i) => {
        const x = 44 + i * 58;
        return (
          <g key={i}>
            <line x1={x} y1={34} x2={x} y2={98} stroke={SLATE} strokeWidth="2.5" />
            <polygon points={`${x + 1},36 ${x + 42},46 ${x + 1},62`} fill={f.color} opacity="0.9" />
            <text x={x + 14} y={53} fontSize="11" fontWeight="800" fill="#ffffff">
              {f.label}
            </text>
          </g>
        );
      })}
      <text x="210" y="112" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Mind a 6 zászlót egy rúdra tűzik ki egymás alá
      </text>
    </svg>
  );
};

/** Könyvespolc bal szélen rögzített könyvvel (megoldás elárulása nélkül). */
export const ShelfBooksDiagram: React.FC = () => (
  <svg
    viewBox="0 0 420 124"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label="6 különböző könyv egy polcon, a bal szélső hely rögzített"
  >
    <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
      6 különböző könyv – a piros könyv bal szélre kerül
    </text>
    <line x1="36" y1="98" x2="384" y2="98" stroke={SLATE} strokeWidth="3" />
    {/* Rögzített bal szélső könyv */}
    <rect x="52" y="34" width="46" height="62" rx="6" fill="#ffe4e6" stroke={ROSE} strokeWidth="2.2" />
    <text x="75" y="62" textAnchor="middle" fontSize="11" fontWeight="800" fill={ROSE}>
      FIX
    </text>
    <text x="75" y="78" textAnchor="middle" fontSize="10" fill={ROSE}>
      piros
    </text>

    {/* 5 szabad hely */}
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 112 + i * 54;
      return (
        <g key={i}>
          <rect
            x={x}
            y={40}
            width={44}
            height={56}
            rx={6}
            fill={LILAC}
            stroke={PURPLE}
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
          <text x={x + 22} y={73} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_PURPLE}>
            ?
          </text>
        </g>
      );
    })}
  </svg>
);

/** 4-jegyű páros szám rekeszei feltételekkel (megoldás elárulása nélkül). */
export const NumberSlotsDiagram: React.FC<{ digitsLabel?: string }> = ({
  digitsLabel = 'Számjegyek: {0, 1, 2, 3, 4}, ismétlés nélkül',
}) => {
  const labels = ['≠ 0', 'bármi', 'bármi', 'páros'];
  return (
    <svg
      viewBox="0 0 420 130"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label={`4-jegyű páros szám rekeszei: ${digitsLabel}`}
    >
      <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_INDIGO}>
        {digitsLabel}
      </text>
      {labels.map((lbl, i) => {
        const x = 44 + i * 88;
        const isConstrained = i === 0 || i === 3;
        return (
          <g key={i}>
            <rect
              x={x}
              y={34}
              width={68}
              height={58}
              rx={10}
              fill={isConstrained ? '#fff1f2' : INDIGO_BG}
              stroke={isConstrained ? ROSE : INDIGO}
              strokeWidth="2"
            />
            <text
              x={x + 34}
              y={58}
              textAnchor="middle"
              fontSize="16"
              fontWeight="800"
              fill={isConstrained ? ROSE : DARK_INDIGO}
            >
              ?
            </text>
            <text
              x={x + 34}
              y={80}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill={isConstrained ? ROSE : MUTED}
            >
              {lbl}
            </text>
          </g>
        );
      })}
      <text x="210" y="116" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Tipp: a 0 mindkét szélső feltételt érinti!
      </text>
    </svg>
  );
};
