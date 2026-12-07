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

/** 6 személyes körasztal (számozatlan székek, megoldás elárulása nélkül). */
export const RoundTableSeatsDiagram: React.FC<{ seatCount?: number }> = ({ seatCount = 6 }) => {
  const cx = 210;
  const cy = 92;
  const rSeat = 62;
  return (
    <svg
      viewBox="0 0 420 184"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label={`${seatCount} székű körasztal, csak a relatív elhelyezkedés számít`}
    >
      <circle cx={cx} cy={cy} r={36} fill={LILAC} stroke={PURPLE} strokeWidth="2" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        Körasztal
      </text>
      {Array.from({ length: seatCount }).map((_, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / seatCount;
        const sx = cx + rSeat * Math.cos(angle);
        const sy = cy + rSeat * Math.sin(angle);
        return (
          <g key={i}>
            <circle cx={sx} cy={sy} r={14} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
            <text x={sx} y={sy + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={DARK_INDIGO}>
              ?
            </text>
          </g>
        );
      })}
      <text x="210" y="176" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        A székek nincsenek megszámozva (forgatások azonosak)
      </text>
    </svg>
  );
};

/** 5 könyv a polcon, 2 szomszédos fizikakönyv (megoldás elárulása nélkül). */
export const AdjacentBooksDiagram: React.FC = () => (
  <svg
    viewBox="0 0 420 124"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label="5 különböző könyv a polcon, 2 fizikakönyv szomszédosan"
  >
    <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
      5 különböző könyv – a 2 fizikakönyv egymás mellett áll
    </text>
    <rect
      x="56"
      y="32"
      width="112"
      height="66"
      rx="10"
      fill={LILAC}
      stroke={PURPLE}
      strokeWidth="2"
      strokeDasharray="5 3"
    />
    {['Fiz₁', 'Fiz₂'].map((lbl, i) => (
      <g key={i}>
        <rect x={66 + i * 50} y={42} width={42} height={46} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth="1.6" />
        <text x={87 + i * 50} y={70} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={DARK_PURPLE}>
          {lbl}
        </text>
      </g>
    ))}
    {['K₁', 'K₂', 'K₃'].map((lbl, i) => (
      <g key={i}>
        <rect x={194 + i * 60} y={42} width={46} height={46} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
        <text x={217 + i * 60} y={70} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={DARK_INDIGO}>
          {lbl}
        </text>
      </g>
    ))}
    <text x="210" y="114" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      A blokk helye és belső sorrendje is változhat
    </text>
  </svg>
);

/** 5 különböző színű gyöngyből fűzött karkötő (megoldás elárulása nélkül). */
export const BraceletBeadsDiagram: React.FC = () => {
  const colors = [PURPLE, INDIGO, ROSE, '#0ea5e9', '#10b981'];
  const cx = 210;
  const cy = 84;
  const r = 48;
  return (
    <svg
      viewBox="0 0 420 166"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label="5 különböző színű gyöngyből fűzött karkötő"
    >
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={SLATE} strokeWidth="2" strokeDasharray="4 3" />
      {colors.map((c, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / colors.length;
        const bx = cx + r * Math.cos(angle);
        const by = cy + r * Math.sin(angle);
        return <circle key={i} cx={bx} cy={by} r={13} fill={c} stroke="#ffffff" strokeWidth="2.2" />;
      })}
      <text x="210" y="154" textAnchor="middle" fontSize="11" fill={MUTED}>
        Karkötő: forgatás ÉS megfordítás (tükrözés) is azonosnak számít
      </text>
    </svg>
  );
};

/** 4 fiú és rések a 3 nem szomszédos lány számára (megoldás elárulása nélkül). */
export const NonAdjacentRowDiagram: React.FC = () => {
  const boys = ['F₁', 'F₂', 'F₃', 'F₄'];
  return (
    <svg
      viewBox="0 0 420 124"
      className="w-full max-w-[420px] h-auto"
      role="img"
      aria-label="4 fiú egy sorban, köztük és a széleken lehetséges rések a 3 lány számára"
    >
      <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
        4 fiú és 3 lány – semelyik két lány nem ülhet egymás mellett
      </text>
      {[0, 1, 2, 3, 4].map((i) => {
        const gx = 38 + i * 86;
        return (
          <rect
            key={`g-${i}`}
            x={gx - 12}
            y={38}
            width={24}
            height={44}
            rx={6}
            fill="#fff1f2"
            stroke={ROSE}
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
        );
      })}
      {boys.map((b, i) => {
        const bx = 81 + i * 86;
        return (
          <g key={`b-${i}`}>
            <rect x={bx - 20} y={40} width={40} height={40} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
            <text x={bx} y={65} textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_INDIGO}>
              {b}
            </text>
          </g>
        );
      })}
      <text x="210" y="106" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Minden piros résbe legfeljebb egy lány kerülhet
      </text>
    </svg>
  );
};

/** Két személy között pontosan 2 másik áll egy 7 fős sorban (megoldás elárulása nélkül). */
export const BetweenTwoPeopleDiagram: React.FC = () => (
  <svg
    viewBox="0 0 420 120"
    className="w-full max-w-[420px] h-auto"
    role="img"
    aria-label="7 fős sor, Anna és Béla között pontosan 2 ember áll"
  >
    <text x="210" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={DARK_PURPLE}>
      7 fő egy sorban – Anna és Béla között pontosan 2 fő áll
    </text>
    <rect
      x="34"
      y="32"
      width="204"
      height="56"
      rx="10"
      fill={LILAC}
      stroke={PURPLE}
      strokeWidth="2"
      strokeDasharray="5 3"
    />
    {['A', '?', '?', 'B'].map((lbl, i) => {
      const isAB = lbl === 'A' || lbl === 'B';
      return (
        <g key={i}>
          <rect
            x={44 + i * 48}
            y={42}
            width={38}
            height={36}
            rx={7}
            fill={isAB ? '#ffe4e6' : '#ffffff'}
            stroke={isAB ? ROSE : PURPLE}
            strokeWidth="1.8"
          />
          <text
            x={63 + i * 48}
            y={65}
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill={isAB ? ROSE : DARK_PURPLE}
          >
            {lbl}
          </text>
        </g>
      );
    })}
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={256 + i * 46} y={42} width={38} height={36} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.6" />
        <text x={275 + i * 46} y={65} textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_INDIGO}>
          ?
        </text>
      </g>
    ))}
    <text x="210" y="108" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      Anna és Béla sorrendje felcserélhető, a blokk bárhol állhat a sorban
    </text>
  </svg>
);
