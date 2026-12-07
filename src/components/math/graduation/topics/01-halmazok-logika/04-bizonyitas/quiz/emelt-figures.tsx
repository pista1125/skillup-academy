/** 1.4 Tételek és bizonyítási módszerek – emelt szintű kvíz ábrák (nem árulják el a választ). */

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

/** 1. 2 egység oldalú szabályos háromszög középvonalakkal 4 kis háromszögre osztva. */
export function TrianglePigeonholeFig({ maxWidth = 300 }: { maxWidth?: number }) {
  // Nagy csúcsok: A(40, 178), B(260, 178), C(150, 22) -> oldal ~ 220 (≈ 2 egység)
  // Felezőpontok: M_AB(150, 178), M_AC(95, 100), M_BC(205, 100)
  return (
    <svg
      viewBox="0 0 300 205"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="2 egység oldalú szabályos háromszög a középvonalaival 4 egybevágó, 1 egység oldalú kis szabályos háromszögre osztva"
    >
      <polygon points="40,178 260,178 150,22" fill={INDIGO_BG} fillOpacity={0.45} stroke={SLATE} strokeWidth={2.2} />
      {/* Középvonalak */}
      <line x1={95} y1={100} x2={205} y2={100} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 4" />
      <line x1={95} y1={100} x2={150} y2={178} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 4" />
      <line x1={205} y1={100} x2={150} y2={178} stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 4" />

      {/* Oldalhosszak */}
      <text x={95} y={194} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        1
      </text>
      <text x={205} y={194} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        1
      </text>
      <text x={58} y={142} fontSize={11.5} fontWeight={700} fill={SLATE}>
        1
      </text>
      <text x={112} y={62} fontSize={11.5} fontWeight={700} fill={SLATE}>
        1
      </text>
      <text x={150} y={15} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_PURPLE}>
        4 db 1 oldalú kis háromszög
      </text>
    </svg>
  );
}

/** 2. Maradékosztály-dobozok (mod d) skatulyaelvhez. */
export function RemaindersBoxesFig({
  modulus = 5,
  maxWidth = 380,
}: {
  modulus?: number;
  maxWidth?: number;
}) {
  const padX = 16;
  const gap = 10;
  const boxW = (380 - 2 * padX - (modulus - 1) * gap) / modulus;
  return (
    <svg
      viewBox="0 0 380 105"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`${modulus}-tel való osztás ${modulus} darab maradékosztálya`}
    >
      <text x={190} y={20} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        {modulus}-tel való osztás maradékai (skatulyák)
      </text>
      {Array.from({ length: modulus }).map((_, r) => {
        const x = padX + r * (boxW + gap);
        return (
          <g key={r}>
            <rect x={x} y={32} width={boxW} height={46} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
            <text x={x + boxW / 2} y={60} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
              {r}
            </text>
          </g>
        );
      })}
      <text x={190} y={96} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Minden egész szám pontosan egy skatulyába kerül
      </text>
    </svg>
  );
}

/** 3. Indirekt bizonyítás folyamatábrája hiányzó feltevéssel. */
export function IndirectFlowFig({
  statement = 'B: „√3 irracionális”',
  maxWidth = 420,
}: {
  statement?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 420 112"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`Indirekt bizonyítás sémája: ${statement}`}
    >
      <rect x={10} y={14} width={118} height={54} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={69} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        Bizonyítandó
      </text>
      <text x={69} y={54} textAnchor="middle" fontSize={10} fill={SLATE}>
        {statement}
      </text>

      <line x1={130} y1={41} x2={152} y2={41} stroke={ROSE} strokeWidth={2} />
      <polygon points="158,41 150,36 150,46" fill={ROSE} />

      <rect x={160} y={14} width={114} height={54} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <text x={217} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Indirekt feltevés
      </text>
      <text x={217} y={55} textAnchor="middle" fontSize={13} fontWeight={700} fill={ROSE}>
        ?
      </text>

      <line x1={276} y1={41} x2={298} y2={41} stroke={ROSE} strokeWidth={2} />
      <polygon points="304,41 296,36 296,46" fill={ROSE} />

      <rect x={306} y={14} width={104} height={54} rx={8} fill="#f8fafc" stroke={SLATE} strokeWidth={1.6} />
      <text x={358} y={37} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Ellentmondás ⚡
      </text>
      <text x={358} y={54} textAnchor="middle" fontSize={10} fill={SLATE}>
        ⇒ B igaz ✓
      </text>

      <text x={210} y={95} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Az indirekt feltevés pontos megfogalmazása kulcsfontosságú
      </text>
    </svg>
  );
}

/** 4. Teljes indukció értéktáblázata bázisérték-kereséshez. */
export function InductionTableFig({
  headers = ['n', '1', '2', '3', '4', '5'],
  row1 = ['2ⁿ', '2', '4', '8', '16', '32'],
  row2 = ['n² + 1', '2', '5', '10', '17', '26'],
  maxWidth = 380,
}: {
  headers?: string[];
  row1?: string[];
  row2?: string[];
  maxWidth?: number;
}) {
  const cols = headers.length;
  const colW = 360 / cols;
  const rows = [headers, row1, row2];

  return (
    <svg
      viewBox="0 0 380 112"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`Értéktáblázat: ${row1[0]} és ${row2[0]} összehasonlítása n = 1..5-re`}
    >
      <rect x={10} y={10} width={360} height={90} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.6} />
      {rows.map((row, rIdx) => (
        <g key={rIdx}>
          {rIdx === 0 && <rect x={10} y={10} width={360} height={30} rx={8} fill={INDIGO_BG} />}
          {rIdx > 0 && <line x1={10} y1={10 + rIdx * 30} x2={370} y2={10 + rIdx * 30} stroke={GRID} strokeWidth={1.2} />}
          {row.map((cell, cIdx) => (
            <g key={cIdx}>
              {cIdx > 0 && <line x1={10 + cIdx * colW} y1={10} x2={10 + cIdx * colW} y2={100} stroke={GRID} strokeWidth={1} />}
              <text
                x={10 + cIdx * colW + colW / 2}
                y={30 + rIdx * 30}
                textAnchor="middle"
                fontSize={12}
                fontWeight={rIdx === 0 || cIdx === 0 ? 700 : 500}
                fill={rIdx === 0 ? DARK_INDIGO : cIdx === 0 ? DARK_PURPLE : SLATE}
              >
                {cell}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** 5. 3×3-as négyzetháló (színezéses / mezőválasztásos skatulyaelvhez). */
export function GridColoringFig({ maxWidth = 220 }: { maxWidth?: number }) {
  const cell = 48;
  const x0 = 38;
  const y0 = 18;
  return (
    <svg
      viewBox="0 0 220 185"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="3x3-as táblázat 9 mezővel, 2 színnel való színezéshez"
    >
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={x0 + c * cell}
            y={y0 + r * cell}
            width={cell}
            height={cell}
            fill={(r + c) % 2 === 0 ? '#f8fafc' : '#f1f5f9'}
            stroke={INDIGO}
            strokeWidth={1.5}
          />
        )),
      )}
      <text x={110} y={176} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        3 × 3-as tábla (9 mező)
      </text>
    </svg>
  );
}
