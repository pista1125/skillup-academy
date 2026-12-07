/** 1.4 Tételek és bizonyítási módszerek – altéma-specifikus ábrák (közös színpalettával). */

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

// ─────────────────────────────────────────────────────────────
// 1. A matematika építménye (axióma → definíció → tétel)
// ─────────────────────────────────────────────────────────────

export function MathPyramid({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 460 220"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="A matematika építménye: alul az alapfogalmak és axiómák, felettük a definíciók, majd a bizonyított tételek és az azokra épülő újabb tételek"
    >
      {/* 4. szint (tetején): Újabb tételek */}
      <rect x={145} y={14} width={170} height={36} rx={8} fill={PURPLE} />
      <text x={230} y={37} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#ffffff">
        Újabb tételek + bizonyítások
      </text>

      {/* Nyíl felfelé */}
      <path d="M 230 64 L 230 52" stroke={PURPLE} strokeWidth={2} />
      <path d="M 225 56 L 230 50 L 235 56" fill="none" stroke={PURPLE} strokeWidth={2} />

      {/* 3. szint: Tételek + bizonyítás */}
      <rect x={105} y={66} width={250} height={38} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={230} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Tételek (bizonyítással igazolt állítások)
      </text>
      <text x={230} y={98} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        logikai következtetéssel levezetve
      </text>

      {/* Nyíl felfelé */}
      <path d="M 230 118 L 230 106" stroke={INDIGO} strokeWidth={2} />
      <path d="M 225 110 L 230 104 L 235 110" fill="none" stroke={INDIGO} strokeWidth={2} />

      {/* 2. szint: Definíciók */}
      <rect x={65} y={120} width={330} height={38} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={230} y={138} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Definíciók (meghatározások)
      </text>
      <text x={230} y={152} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        új fogalmak pontos leírása korábbiak segítségével
      </text>

      {/* Nyíl felfelé */}
      <path d="M 230 172 L 230 160" stroke={SLATE} strokeWidth={2} />
      <path d="M 225 164 L 230 158 L 235 164" fill="none" stroke={SLATE} strokeWidth={2} />

      {/* 1. szint (alap): Alapfogalmak és axiómák */}
      <rect x={25} y={174} width={410} height={38} rx={8} fill="#f8fafc" stroke={SLATE} strokeWidth={2} />
      <text x={230} y={192} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Alapfogalmak és axiómák (alapigazságok)
      </text>
      <text x={230} y={206} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        bizonyítás nélkül elfogadott kiindulópontok (pl. pont, egyenes, halmaz)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Tétel szerkezete: Feltétel ⇒ Állítás és megfordítás
// ─────────────────────────────────────────────────────────────

export function TheoremStructure({
  condition = 'Feltétel (A)',
  conditionSub = 'pl. n osztható 6-tal',
  conclusion = 'Állítás (B)',
  conclusionSub = 'pl. n osztható 3-mal',
  converseNote = 'A megfordítás (B ⇒ A) nem biztos, hogy igaz! (pl. n = 9)',
  maxWidth = 460,
}: {
  condition?: string;
  conditionSub?: string;
  conclusion?: string;
  conclusionSub?: string;
  converseNote?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 460 150"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`Tétel szerkezete: ${condition} implikálja ${conclusion}`}
    >
      {/* Feltétel doboz */}
      <rect x={16} y={24} width={166} height={62} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={99} y={48} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        {condition}
      </text>
      <text x={99} y={68} textAnchor="middle" fontSize={11} fill={SLATE}>
        {conditionSub}
      </text>

      {/* Felső nyíl: A ⇒ B (Tétel) */}
      <line x1={186} y1={46} x2={266} y2={46} stroke={PURPLE} strokeWidth={2.4} />
      <polygon points="274,46 263,40 263,52" fill={PURPLE} />
      <text x={230} y={36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        Tétel (A ⇒ B)
      </text>

      {/* Alsó szaggatott nyíl: B ⇒ A (Megfordítás) */}
      <line x1={274} y1={68} x2={194} y2={68} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5 4" />
      <polygon points="186,68 197,62 197,74" fill={ROSE} />
      <text x={230} y={84} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={ROSE}>
        Megfordítás (?)
      </text>

      {/* Állítás doboz */}
      <rect x={278} y={24} width={166} height={62} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={361} y={48} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        {conclusion}
      </text>
      <text x={361} y={68} textAnchor="middle" fontSize={11} fill={SLATE}>
        {conclusionSub}
      </text>

      {/* Alsó megjegyzés sáv */}
      <rect x={24} y={106} width={412} height={30} rx={6} fill="#fff1f2" stroke={ROSE} strokeWidth={1.2} />
      <text x={230} y={125} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ROSE}>
        {converseNote}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Példa vs. ellenpélda diagram
// ─────────────────────────────────────────────────────────────

export function ExampleVsCounterexample({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 460 175"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Általános és egzisztenciális állítások igazolása és cáfolata példa és ellenpélda segítségével"
    >
      {/* Bal panel: Minden elemre igaz */}
      <rect x={12} y={12} width={212} height={152} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      <rect x={12} y={12} width={212} height={32} rx={10} fill={INDIGO_BG} />
      <text x={118} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        „Minden elemre igaz” (∀)
      </text>

      {/* 5 pötty: 4 pipa, 1 X */}
      {[36, 76, 116, 156, 196].map((cx, i) => {
        const bad = i === 3;
        return (
          <g key={cx}>
            <circle cx={cx} cy={72} r={13} fill={bad ? '#ffe4e6' : LILAC} stroke={bad ? ROSE : PURPLE} strokeWidth={1.6} />
            <text x={cx} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={bad ? ROSE : DARK_PURPLE}>
              {bad ? '✗' : '✓'}
            </text>
          </g>
        );
      })}
      <text x={118} y={108} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        1 ellenpélda → CÁFOLJA!
      </text>
      <text x={118} y={126} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Véges sok példa önmagában
      </text>
      <text x={118} y={142} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        NEM bizonyítja (általános érvelés kell).
      </text>

      {/* Jobb panel: Létezik elem */}
      <rect x={236} y={12} width={212} height={152} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.6} />
      <rect x={236} y={12} width={212} height={32} rx={10} fill={LILAC} />
      <text x={342} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        „Létezik olyan elem” (∃)
      </text>

      {[260, 300, 340, 380, 420].map((cx, i) => {
        const good = i === 2;
        return (
          <g key={cx}>
            <circle cx={cx} cy={72} r={13} fill={good ? LILAC : '#f1f5f9'} stroke={good ? PURPLE : MUTED} strokeWidth={1.6} />
            <text x={cx} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={good ? DARK_PURPLE : MUTED}>
              {good ? '✓' : '·'}
            </text>
          </g>
        );
      })}
      <text x={342} y={108} textAnchor="middle" fontSize={11} fontWeight={700} fill={PURPLE}>
        1 jó példa → BIZONYÍTJA!
      </text>
      <text x={342} y={126} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        Cáfolatához azt kell belátni, hogy
      </text>
      <text x={342} y={142} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        egyetlen elemre sem igaz.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Direkt vs. indirekt bizonyítás útvonal-séma
// ─────────────────────────────────────────────────────────────

export function DirectVsIndirect({ maxWidth = 460 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 460 190"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Direkt bizonyítás és indirekt bizonyítás összehasonlító folyamatábrája"
    >
      {/* Felső sáv: Direkt bizonyítás */}
      <text x={14} y={20} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Direkt bizonyítás
      </text>
      <rect x={14} y={28} width={104} height={42} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={66} y={47} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Feltétel (A)
      </text>
      <text x={66} y={62} textAnchor="middle" fontSize={10} fill={SLATE}>
        kiindulás
      </text>

      <line x1={120} y1={49} x2={154} y2={49} stroke={INDIGO} strokeWidth={2} />
      <polygon points="160,49 151,44 151,54" fill={INDIGO} />

      <rect x={162} y={28} width={136} height={42} rx={8} fill="#f8fafc" stroke={SLATE} strokeWidth={1.4} />
      <text x={230} y={47} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Logikai lépések
      </text>
      <text x={230} y={62} textAnchor="middle" fontSize={10} fill={MUTED}>
        definíciók, tételek
      </text>

      <line x1={300} y1={49} x2={334} y2={49} stroke={PURPLE} strokeWidth={2} />
      <polygon points="340,49 331,44 331,54" fill={PURPLE} />

      <rect x={342} y={28} width={104} height={42} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={394} y={47} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Állítás (B) ✓
      </text>
      <text x={394} y={62} textAnchor="middle" fontSize={10} fill={SLATE}>
        igazolva
      </text>

      {/* Elválasztó vonal */}
      <line x1={14} y1={90} x2={446} y2={90} stroke={GRID} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Alsó sáv: Indirekt bizonyítás */}
      <text x={14} y={110} fontSize={12} fontWeight={700} fill={ROSE}>
        Indirekt bizonyítás (ellentmondásra vezetés)
      </text>
      <rect x={14} y={120} width={118} height={54} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.8} />
      <text x={73} y={140} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        Indirekt feltevés
      </text>
      <text x={73} y={156} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        A igaz, de B hamis (¬B)
      </text>

      <line x1={134} y1={147} x2={164} y2={147} stroke={ROSE} strokeWidth={2} />
      <polygon points="170,147 161,142 161,152" fill={ROSE} />

      <rect x={172} y={120} width={132} height={54} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} />
      <text x={238} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        Ellentmondás! ⚡
      </text>
      <text x={238} y={156} textAnchor="middle" fontSize={10} fill={SLATE}>
        ütközik A-val vagy tétellel
      </text>

      <line x1={306} y1={147} x2={336} y2={147} stroke={PURPLE} strokeWidth={2} />
      <polygon points="342,147 333,142 333,152" fill={PURPLE} />

      <rect x={344} y={120} width={102} height={54} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={395} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Tehát B igaz ✓
      </text>
      <text x={395} y={156} textAnchor="middle" fontSize={10} fill={SLATE}>
        ¬B nem lehet igaz
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Skatulyaelv: golyók skatulyákban
// ─────────────────────────────────────────────────────────────

export function PigeonholeBoxes({
  boxes = [1, 2, 1, 1],
  boxLabels = ['1. skatulya', '2. skatulya', '3. skatulya', '4. skatulya'],
  captionText = '5 golyó, 4 skatulya → legalább 1 skatulyában legalább 2 golyó van',
  maxWidth = 460,
}: {
  boxes?: number[];
  boxLabels?: string[];
  captionText?: string;
  maxWidth?: number;
}) {
  const n = boxes.length;
  const padX = 20;
  const gap = 14;
  const boxW = (460 - 2 * padX - (n - 1) * gap) / n;
  const maxCount = Math.max(...boxes);

  return (
    <svg
      viewBox="0 0 460 148"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label={`Skatulyaelv szemléltetése: ${captionText}`}
    >
      {boxes.map((count, i) => {
        const x = padX + i * (boxW + gap);
        const isHit = count === maxCount && count >= 2;
        return (
          <g key={i}>
            <rect
              x={x}
              y={18}
              width={boxW}
              height={76}
              rx={10}
              fill={isHit ? LILAC : '#f8fafc'}
              stroke={isHit ? PURPLE : INDIGO}
              strokeWidth={isHit ? 2.4 : 1.5}
            />
            {/* Golyók */}
            {Array.from({ length: count }).map((_, j) => {
              const cols = count <= 2 ? count : 2;
              const row = Math.floor(j / cols);
              const col = j % cols;
              const itemsInRow = row === Math.floor((count - 1) / cols) ? count - row * cols : cols;
              const spacingX = Math.min(26, (boxW - 18) / Math.max(itemsInRow, 1));
              const cx = x + boxW / 2 + (col - (itemsInRow - 1) / 2) * spacingX;
              const rowsTotal = Math.ceil(count / cols);
              const cy = 56 + (row - (rowsTotal - 1) / 2) * 24;
              return (
                <circle
                  key={j}
                  cx={cx}
                  cy={cy}
                  r={9.5}
                  fill={isHit ? PURPLE : INDIGO}
                />
              );
            })}
            <text
              x={x + boxW / 2}
              y={112}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={isHit ? 700 : 500}
              fill={isHit ? DARK_PURPLE : SLATE}
            >
              {boxLabels[i] ?? `${i + 1}. skatulya`}
            </text>
          </g>
        );
      })}
      <text x={230} y={136} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        {captionText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Geometriai skatulyaelv: 2×2 négyzet 4 negyedre osztva, 5 pont
// ─────────────────────────────────────────────────────────────

export function PigeonholeSquare({ maxWidth = 340 }: { maxWidth?: number }) {
  const size = 160;
  const x0 = 90;
  const y0 = 22;
  const half = size / 2;

  // 5 pont: a bal felső negyedben 2 pont van (P1, P2)
  const pts = [
    { x: x0 + 22, y: y0 + 26, hit: true },
    { x: x0 + 62, y: y0 + 58, hit: true },
    { x: x0 + 124, y: y0 + 34, hit: false },
    { x: x0 + 36, y: y0 + 126, hit: false },
    { x: x0 + 132, y: y0 + 118, hit: false },
  ];

  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="2 egység oldalú négyzet 4 darab 1x1-es kis négyzetre osztva, 5 ponttal: kettő ugyanabba a kis négyzetbe esik, távolságuk legfeljebb gyök 2"
    >
      {/* Kiemelt bal felső negyed */}
      <rect x={x0} y={y0} width={half} height={half} fill={LILAC} />
      {/* Teljes négyzet */}
      <rect x={x0} y={y0} width={size} height={size} fill="none" stroke={SLATE} strokeWidth={2.2} />
      {/* Felezővonalak */}
      <line x1={x0 + half} y1={y0} x2={x0 + half} y2={y0 + size} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />
      <line x1={x0} y1={y0 + half} x2={x0 + size} y2={y0 + half} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />

      {/* Kis négyzet átlója (√2) */}
      <line x1={x0} y1={y0 + half} x2={x0 + half} y2={y0} stroke={PURPLE} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.65} />

      {/* A két közeli pont összekötése */}
      <line x1={pts[0].x} y1={pts[0].y} x2={pts[1].x} y2={pts[1].y} stroke={ROSE} strokeWidth={2.2} />
      <text x={pts[0].x + 30} y={pts[0].y + 12} fontSize={11} fontWeight={700} fill={ROSE}>
        d ≤ √2
      </text>

      {/* Pontok */}
      {pts.map((p, idx) => (
        <circle
          key={idx}
          cx={p.x}
          cy={p.y}
          r={5.5}
          fill={p.hit ? ROSE : INDIGO}
          stroke="#ffffff"
          strokeWidth={1.5}
        />
      ))}

      {/* Oldalhosszak jelölése */}
      <text x={x0 + half / 2} y={y0 - 7} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        1
      </text>
      <text x={x0 + half + half / 2} y={y0 - 7} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        1
      </text>
      <text x={x0 - 12} y={y0 + half / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        1
      </text>
      <text x={x0 - 12} y={y0 + half + half / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        1
      </text>

      <text x={170} y={202} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        5 pont, 4 kis négyzet →
      </text>
      <text x={170} y={218} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        2 pont egy 1×1-es negyedben (d ≤ √2)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Teljes indukció: dominó-lánc (bázis + indukciós lépés)
// ─────────────────────────────────────────────────────────────

export function DominoChain({ maxWidth = 460 }: { maxWidth?: number }) {
  const dominos = [
    { x: 58, angle: 28, label: 'n = 1', active: true },
    { x: 112, angle: 22, label: 'n = 2', active: true },
    { x: 166, angle: 16, label: 'n = 3', active: true },
    { x: 248, angle: 10, label: 'n = k', active: false },
    { x: 304, angle: 4, label: 'n = k+1', active: false },
    { x: 360, angle: 0, label: 'n = k+2', active: false },
  ];

  return (
    <svg
      viewBox="0 0 460 165"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Teljes indukció dominó-analógiája: az első dominó ledöntése (bázislépés) és az öröklődés (k-adik ledönti a k+1-ediket)"
    >
      {/* Talaj */}
      <line x1={20} y1={124} x2={440} y2={124} stroke={SLATE} strokeWidth={2} />

      {/* Bázislépés nyíl az első dominóra */}
      <path d="M 18 56 Q 36 52 50 64" fill="none" stroke={ROSE} strokeWidth={2.2} />
      <polygon points="55,68 45,66 51,58" fill={ROSE} />
      <text x={44} y={26} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        1. Bázislépés
      </text>
      <text x={44} y={40} textAnchor="middle" fontSize={10} fill={SLATE}>
        n = 1 igaz
      </text>

      {/* Pontok (...) */}
      <text x={208} y={96} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
        …
      </text>
      <text x={406} y={96} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
        …
      </text>

      {/* Dominók */}
      {dominos.map((d) => (
        <g key={d.label}>
          <g transform={`rotate(${d.angle} ${d.x} 124)`}>
            <rect
              x={d.x - 10}
              y={58}
              width={20}
              height={66}
              rx={4}
              fill={d.active ? LILAC : INDIGO_BG}
              stroke={d.active ? PURPLE : INDIGO}
              strokeWidth={2}
            />
            <line x1={d.x - 8} y1={91} x2={d.x + 8} y2={91} stroke={d.active ? PURPLE : INDIGO} strokeWidth={1.2} />
          </g>
          <text x={d.x} y={145} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
            {d.label}
          </text>
        </g>
      ))}

      {/* Indukciós lépés ív: k -> k+1 */}
      <path d="M 252 50 Q 278 24 302 50" fill="none" stroke={INDIGO} strokeWidth={2} />
      <polygon points="306,54 297,50 304,44" fill={INDIGO} />
      <text x={280} y={22} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        2. Indukciós lépés (k ⇒ k+1)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Hibás „álbizonyítás”: hiányzó bázislépés (álló dominók)
// ─────────────────────────────────────────────────────────────

export function BrokenDomino({ maxWidth = 460 }: { maxWidth?: number }) {
  const xs = [84, 134, 184, 234, 284, 334];
  return (
    <svg
      viewBox="0 0 460 155"
      className="w-full h-auto block mx-auto"
      style={{ maxWidth }}
      role="img"
      aria-label="Hiányzó bázislépés: hiába igaz az öröklődés (k-ból k+1), ha az első dominót senki sem lökte meg, egyetlen dominó sem dől el"
    >
      {/* Talaj */}
      <line x1={24} y1={116} x2={436} y2={116} stroke={SLATE} strokeWidth={2} />

      {/* Áthúzott bázis */}
      <circle cx={46} cy={78} r={16} fill="#ffe4e6" stroke={ROSE} strokeWidth={2} />
      <text x={46} y={83} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        ✗
      </text>
      <text x={46} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Nincs bázis!
      </text>
      <text x={46} y={55} textAnchor="middle" fontSize={9.5} fill={MUTED}>
        n = 1 hamis
      </text>

      {/* Egyenesen álló dominók */}
      {xs.map((x, i) => (
        <g key={x}>
          <rect x={x - 10} y={52} width={20} height={64} rx={4} fill="#f1f5f9" stroke={MUTED} strokeWidth={1.8} />
          <line x1={x - 8} y1={84} x2={x + 8} y2={84} stroke={MUTED} strokeWidth={1.2} />
          <text x={x} y={136} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            n = {i + 1}
          </text>
        </g>
      ))}
      <text x={386} y={90} textAnchor="middle" fontSize={18} fontWeight={700} fill={MUTED}>
        …
      </text>

      {/* Megjegyzés felül */}
      <path d="M 186 44 Q 210 22 232 44" fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={250} y={24} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Az öröklődés (k ⇒ k+1) önmagában nem dönt le semmit!
      </text>
    </svg>
  );
}
