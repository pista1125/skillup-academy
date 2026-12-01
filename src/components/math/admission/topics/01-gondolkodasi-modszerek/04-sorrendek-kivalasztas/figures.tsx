/** 1.4 Sorrendek és kiválasztások – altéma-specifikus ábrák. */

const PALETTE = ['#7c3aed', '#2563eb', '#db2777', '#0891b2', '#ea580c', '#16a34a', '#ca8a04', '#4f46e5', '#be123c'];

/** Egy szereplő színe a betűjele alapján (a betűk sorrendjében). */
function colorOf(letter: string, all: string[]) {
  const i = all.indexOf(letter);
  return PALETTE[(i < 0 ? 0 : i) % PALETTE.length];
}

function Person({ x, y, letter, color, r = 13, faded = false }: { x: number; y: number; letter: string; color: string; r?: number; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.35 : 1}>
      <circle cx={x} cy={y} r={r} fill={color} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={r > 11 ? 13 : 11} fontWeight={800} fill="#ffffff">
        {letter}
      </text>
    </g>
  );
}

/**
 * Sorrendek rácsban: minden sorrend egy sor színes korong (balra áll a sor eleje).
 * A `columns` szerint csoportosít (pl. az első helyen álló szerint).
 */
export function OrderingsGrid({
  orders,
  people,
  columns,
  columnTitles,
  highlight,
}: {
  orders: string[];
  people: string[];
  columns: number;
  columnTitles?: string[];
  /** Kiemelendő sorrendek (pl. „Ági középen”). */
  highlight?: string[];
}) {
  const len = orders[0]?.length ?? 3;
  const STEP = 30;
  const CW = len * STEP + 18;
  const RH = 36;
  const G = 14;
  const T = columnTitles ? 22 : 4;
  const perCol = Math.ceil(orders.length / columns);
  const width = columns * CW + (columns - 1) * G + 8;
  const height = T + perCol * RH + 6;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Sorrendek felsorolása" style={{ maxWidth: Math.min(width * 1.15, 480) }}>
      {columnTitles?.map((t, c) => (
        <text key={t} x={4 + c * (CW + G) + CW / 2} y={14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7c3aed">
          {t}
        </text>
      ))}
      {orders.map((o, i) => {
        const c = Math.floor(i / perCol);
        const r = i % perCol;
        const x0 = 4 + c * (CW + G);
        const y0 = T + r * RH;
        const hl = highlight?.includes(o);
        return (
          <g key={o + i}>
            <rect x={x0} y={y0} width={CW} height={RH - 6} rx={8} fill={hl ? '#ede9fe' : '#f8fafc'} stroke={hl ? '#7c3aed' : '#cbd5e1'} strokeWidth={hl ? 1.8 : 1} />
            {o.split('').map((ch, j) => (
              <Person key={j} x={x0 + 9 + STEP / 2 + j * STEP} y={y0 + (RH - 6) / 2} letter={ch} color={colorOf(ch, people)} r={12} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

/** Sorban állás (a sorrend számít) vs. kézfogás (a sorrend nem számít). */
export function QueueVsPair() {
  const people = ['A', 'B'];
  return (
    <svg viewBox="0 0 440 166" role="img" aria-label="Sorban állás és kézfogás összehasonlítása" style={{ maxWidth: 440 }}>
      <rect x={4} y={4} width={206} height={158} rx={12} fill="#faf5ff" stroke="#c4b5fd" />
      <text x={107} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill="#5b21b6">
        Sorban állás
      </text>
      {[
        ['A', 'B'],
        ['B', 'A'],
      ].map((pair, i) => {
        const y = 54 + i * 52;
        return (
          <g key={i}>
            <text x={22} y={y + 4} fontSize={10.5} fill="#64748b">
              pénztár ▸
            </text>
            {pair.map((p, j) => (
              <g key={p}>
                <Person x={98 + j * 40} y={y} letter={p} color={colorOf(p, people)} />
                <text x={98 + j * 40} y={y + 23} textAnchor="middle" fontSize={10} fill="#64748b">
                  {j + 1}.
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <text x={178} y={88} textAnchor="middle" fontSize={22} fontWeight={800} fill="#e11d48">
        ≠
      </text>
      <text x={107} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#5b21b6">
        2 különböző eset
      </text>

      <rect x={230} y={4} width={206} height={158} rx={12} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={333} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill="#334155">
        Kézfogás
      </text>
      {[
        ['A', 'B'],
        ['B', 'A'],
      ].map((pair, i) => {
        const y = 54 + i * 52;
        return (
          <g key={i}>
            <line x1={268} y1={y} x2={348} y2={y} stroke="#64748b" strokeWidth={3} />
            <Person x={268} y={y} letter={pair[0]} color={colorOf(pair[0], people)} />
            <Person x={348} y={y} letter={pair[1]} color={colorOf(pair[1], people)} />
          </g>
        );
      })}
      <text x={404} y={88} textAnchor="middle" fontSize={22} fontWeight={800} fill="#16a34a">
        =
      </text>
      <text x={333} y={154} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#334155">
        ugyanaz az 1 eset
      </text>
    </svg>
  );
}

/**
 * Kézfogás-gráf: a szereplők körben, minden vonal egy pár.
 * `edges`: 'all' = minden pár, 'none' = csak a pontok, vagy a kiemelt pont vonalai ('from').
 */
export function HandshakeGraph({
  labels,
  edges = 'all',
  from = 0,
}: {
  labels: string[];
  edges?: 'all' | 'none' | 'from';
  /** 'from' módban: melyik pont vonalait rajzoljuk. 'all' módban ezek kiemelve. */
  from?: number;
}) {
  const n = labels.length;
  const R = 74;
  const cx = 110;
  const cy = 100;
  const pos = labels.map((_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
  const lines: JSX.Element[] = [];
  if (edges !== 'none') {
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const touches = i === from || j === from;
        if (edges === 'from' && !touches) continue;
        lines.push(
          <line
            key={`${i}-${j}`}
            x1={pos[i].x}
            y1={pos[i].y}
            x2={pos[j].x}
            y2={pos[j].y}
            stroke={touches ? '#7c3aed' : '#94a3b8'}
            strokeWidth={touches ? 2.4 : 1.6}
          />,
        );
      }
  }
  return (
    <svg viewBox="0 0 220 200" role="img" aria-label="Kézfogások gráfként" style={{ maxWidth: 230 }}>
      {lines}
      {labels.map((l, i) => (
        <Person key={l} x={pos[i].x} y={pos[i].y} letter={l} color={colorOf(l, labels)} r={15} />
      ))}
    </svg>
  );
}

/**
 * Párok táblázata: a sor az egyik, az oszlop a másik szereplő.
 * Az átló üres (magával senki nem fog kezet), minden pár kétszer szerepel: az átló felett és alatt.
 */
export function PairTable({ labels }: { labels: string[] }) {
  const n = labels.length;
  const C = 48;
  const H = 30;
  const L = 30;
  const T = 26;
  const width = L + n * C + 8;
  const height = T + n * H + 34;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Párok táblázata" style={{ maxWidth: Math.min(width * 1.2, 360) }}>
      {labels.map((l, j) => (
        <text key={`c${l}`} x={L + j * C + C / 2} y={T - 9} textAnchor="middle" fontSize={12} fontWeight={800} fill={colorOf(l, labels)}>
          {l}
        </text>
      ))}
      {labels.map((r, i) => (
        <g key={`r${r}`}>
          <text x={L - 12} y={T + i * H + H / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill={colorOf(r, labels)}>
            {r}
          </text>
          {labels.map((c, j) => {
            const diag = i === j;
            const upper = j > i;
            return (
              <g key={c}>
                <rect
                  x={L + j * C}
                  y={T + i * H}
                  width={C}
                  height={H}
                  fill={diag ? '#e2e8f0' : upper ? '#ede9fe' : '#ffffff'}
                  stroke="#cbd5e1"
                />
                <text
                  x={L + j * C + C / 2}
                  y={T + i * H + H / 2 + 4}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={upper ? 700 : 500}
                  fill={diag ? '#94a3b8' : upper ? '#5b21b6' : '#94a3b8'}
                >
                  {diag ? '✕' : `${r}${c}`}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      <rect x={L} y={T + n * H + 12} width={12} height={12} rx={2} fill="#ede9fe" stroke="#c4b5fd" />
      <text x={L + 17} y={T + n * H + 22} fontSize={10.5} fill="#334155">
        egy pár
      </text>
      <rect x={L + 76} y={T + n * H + 12} width={12} height={12} rx={2} fill="#ffffff" stroke="#cbd5e1" />
      <text x={L + 93} y={T + n * H + 22} fontSize={10.5} fill="#334155">
        ugyanaz, fordítva
      </text>
    </svg>
  );
}

/**
 * Szabályos sokszög csúcsokkal. mode='from': egy csúcsból induló átlók (a szomszédok pirossal);
 * mode='all': az összes átló; mode='none': csak a sokszög.
 */
export function PolygonDiagonals({ n, mode = 'from' }: { n: number; mode?: 'from' | 'all' | 'none' }) {
  const R = 78;
  const cx = 110;
  const cy = 108;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
  });
  const letters = 'ABCDEFGHIJKL'.split('');
  const diags: JSX.Element[] = [];
  if (mode !== 'none') {
    for (let i = 0; i < n; i++)
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        if (mode === 'from' && i !== 0) continue;
        diags.push(
          <line key={`${i}-${j}`} x1={pts[i].x} y1={pts[i].y} x2={pts[j].x} y2={pts[j].y} stroke="#7c3aed" strokeWidth={mode === 'from' ? 2.2 : 1.4} strokeDasharray={mode === 'all' ? undefined : '6 3'} />,
        );
      }
  }
  return (
    <svg viewBox="0 0 220 216" role="img" aria-label="Sokszög átlói" style={{ maxWidth: 230 }}>
      <polygon points={pts.map((p) => `${p.x},${p.y}`).join(' ')} fill="#f8fafc" stroke="#334155" strokeWidth={2} />
      {diags}
      {pts.map((p, i) => {
        const neighbor = mode === 'from' && (i === 1 || i === n - 1);
        const start = mode === 'from' && i === 0;
        const lx = cx + (R + 14) * Math.cos(-Math.PI / 2 + (2 * Math.PI * i) / n);
        const ly = cy + (R + 14) * Math.sin(-Math.PI / 2 + (2 * Math.PI * i) / n);
        return (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={start ? 6 : 4.5} fill={start ? '#7c3aed' : neighbor ? '#e11d48' : '#334155'} />
            <text x={lx} y={ly + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={start ? '#7c3aed' : neighbor ? '#e11d48' : '#334155'}>
              {letters[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Dobogó: a három hely (középen az 1., balra a 2., jobbra a 3.). A `values` sorrendje: 1., 2., 3. hely. */
export function Podium({ values }: { values: [string, string, string] }) {
  const blocks = [
    { place: 2, h: 56, x: 20, v: values[1], fill: '#e2e8f0', stroke: '#64748b' },
    { place: 1, h: 80, x: 110, v: values[0], fill: '#fef3c7', stroke: '#d97706' },
    { place: 3, h: 40, x: 200, v: values[2], fill: '#ffedd5', stroke: '#c2410c' },
  ];
  const base = 112;
  return (
    <svg viewBox="0 0 302 134" role="img" aria-label="Dobogó" style={{ maxWidth: 300 }}>
      {blocks.map((b) => (
        <g key={b.place}>
          <rect x={b.x} y={base - b.h} width={86} height={b.h} rx={4} fill={b.fill} stroke={b.stroke} strokeWidth={2} />
          <text x={b.x + 43} y={base - b.h - 8} textAnchor="middle" fontSize={18} fontWeight={800} fill="#1e1b4b">
            {b.v}
          </text>
          <text x={b.x + 43} y={base - b.h / 2 + 6} textAnchor="middle" fontSize={16} fontWeight={800} fill={b.stroke}>
            {b.place}.
          </text>
        </g>
      ))}
      <line x1={8} y1={base} x2={294} y2={base} stroke="#334155" strokeWidth={2} />
      <text x={151} y={base + 17} textAnchor="middle" fontSize={10.5} fill="#64748b">
        a számok: hányan kerülhetnek az adott helyre
      </text>
    </svg>
  );
}

function Ball({ x, y, color, label }: { x: number; y: number; color: 'p' | 'k'; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill={color === 'p' ? '#ef4444' : '#3b82f6'} stroke={color === 'p' ? '#b91c1c' : '#1d4ed8'} strokeWidth={1.2} />
      {label && (
        <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={800} fill="#ffffff">
          {label}
        </text>
      )}
    </g>
  );
}

/**
 * Azonos golyók: 2 piros + 1 kék. Ha a pirosokat megszámozzuk, 6 sorrend van;
 * a számozás nélkül mindig kettő esik egybe, így 3 marad.
 */
export function IdenticalBalls() {
  const groups = [
    ['p1', 'p2', 'k'],
    ['p1', 'k', 'p2'],
    ['k', 'p1', 'p2'],
  ];
  const swap = (s: string) => (s === 'p1' ? 'p2' : s === 'p2' ? 'p1' : s);
  const BW = 120;
  const G = 18;
  return (
    <svg viewBox="0 0 410 196" role="img" aria-label="Azonos golyók sorrendjei" style={{ maxWidth: 440 }}>
      <text x={6} y={14} fontSize={10.5} fontWeight={700} fill="#64748b">
        számozott pirosokkal: 6 sorrend
      </text>
      {groups.map((g, gi) => {
        const x0 = 6 + gi * (BW + G);
        const rows = [g, g.map(swap)];
        return (
          <g key={gi}>
            <rect x={x0} y={22} width={BW} height={76} rx={10} fill="#f8fafc" stroke="#cbd5e1" />
            {rows.map((row, ri) =>
              row.map((b, bi) => (
                <Ball key={`${ri}${bi}`} x={x0 + 26 + bi * 34} y={42 + ri * 36} color={b === 'k' ? 'k' : 'p'} label={b === 'k' ? undefined : b.slice(1)} />
              )),
            )}
            <text x={x0 + BW / 2} y={120} textAnchor="middle" fontSize={18} fontWeight={800} fill="#7c3aed">
              ↓
            </text>
            <rect x={x0} y={130} width={BW} height={40} rx={10} fill="#ede9fe" stroke="#7c3aed" strokeWidth={1.6} />
            {g.map((b, bi) => (
              <Ball key={bi} x={x0 + 26 + bi * 34} y={150} color={b === 'k' ? 'k' : 'p'} />
            ))}
          </g>
        );
      })}
      <text x={6} y={189} fontSize={10.5} fontWeight={700} fill="#5b21b6">
        a pirosok valójában egyformák: 3 sorrend
      </text>
    </svg>
  );
}

/** Tisztségek vs. bizottság: ugyanaz a 3 ember 6-féleképpen osztozhat 3 tisztségen, de bizottságként csak 1 eset. */
export function CommitteeVsOffices({ people = ['A', 'B', 'C'] }: { people?: string[] }) {
  const [a, b, c] = people;
  const perms = [
    [a, b, c],
    [a, c, b],
    [b, a, c],
    [b, c, a],
    [c, a, b],
    [c, b, a],
  ];
  const heads = ['elnök', 'titkár', 'pénztáros'];
  const CW = 62;
  const L = 8;
  const T = 30;
  const RH = 24;
  return (
    <svg viewBox="0 0 440 194" role="img" aria-label="Tisztségek és bizottság összehasonlítása" style={{ maxWidth: 440 }}>
      <text x={L + (3 * CW) / 2} y={12} textAnchor="middle" fontSize={11} fontWeight={800} fill="#5b21b6">
        tisztségek: 6 eset
      </text>
      {heads.map((h, j) => (
        <text key={h} x={L + j * CW + CW / 2} y={T - 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#64748b">
          {h}
        </text>
      ))}
      {perms.map((p, i) => (
        <g key={i}>
          <rect x={L} y={T + i * RH} width={3 * CW} height={RH - 3} rx={6} fill="#faf5ff" stroke="#c4b5fd" />
          {p.map((x, j) => (
            <Person key={j} x={L + j * CW + CW / 2} y={T + i * RH + (RH - 3) / 2} letter={x} color={colorOf(x, people)} r={9} />
          ))}
        </g>
      ))}
      <path d={`M ${L + 3 * CW + 10} ${T} q 14 0 14 14 v ${3 * RH - 24} q 0 10 10 10 q -10 0 -10 10 v ${3 * RH - 24} q 0 14 -14 14`} fill="none" stroke="#7c3aed" strokeWidth={2} />
      <text x={L + 3 * CW + 92} y={T + 3 * RH - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7c3aed">
        mind ugyanaz a
      </text>
      <text x={L + 3 * CW + 92} y={T + 3 * RH + 1} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7c3aed">
        3 ember
      </text>
      <text x={L + 3 * CW + 92} y={T + 3 * RH + 22} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7c3aed">
        →
      </text>
      <text x={378} y={T + 3 * RH - 36} textAnchor="middle" fontSize={11} fontWeight={800} fill="#334155">
        bizottság: 1 eset
      </text>
      <rect x={330} y={T + 3 * RH - 22} width={96} height={44} rx={22} fill="#ede9fe" stroke="#7c3aed" strokeWidth={1.8} />
      {people.slice(0, 3).map((x, j) => (
        <Person key={x} x={352 + j * 26} y={T + 3 * RH} letter={x} color={colorOf(x, people)} r={10} />
      ))}
    </svg>
  );
}

/**
 * „Összeragasztás”: a két összeragasztott ember egyetlen egység, a többi külön.
 * A blokkon belüli két sorrendet alul mutatja.
 */
export function GluedBlock({ people, glued, showInside = true }: { people: string[]; glued: [string, string]; showInside?: boolean }) {
  const rest = people.filter((p) => !glued.includes(p));
  const UNIT = 40;
  const BLOCK = 74;
  const G = 14;
  const units = 1 + rest.length;
  const width = 10 + BLOCK + rest.length * (UNIT + G) + G + 10;
  const height = showInside ? 140 : 82;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Összeragasztott pár" style={{ maxWidth: Math.min(width * 1.2, 440) }}>
      <text x={10} y={14} fontSize={10.5} fontWeight={700} fill="#64748b">
        {units} egység
      </text>
      <rect x={10} y={24} width={BLOCK} height={44} rx={12} fill="#ede9fe" stroke="#7c3aed" strokeWidth={2} strokeDasharray="5 3" />
      <Person x={10 + 19} y={46} letter={glued[0]} color={colorOf(glued[0], people)} />
      <Person x={10 + 55} y={46} letter={glued[1]} color={colorOf(glued[1], people)} />
      {rest.map((p, i) => {
        const x = 10 + BLOCK + G + i * (UNIT + G);
        return (
          <g key={p}>
            <rect x={x} y={24} width={UNIT} height={44} rx={12} fill="#f8fafc" stroke="#cbd5e1" />
            <Person x={x + UNIT / 2} y={46} letter={p} color={colorOf(p, people)} />
          </g>
        );
      })}
      {showInside && (
        <g>
          <text x={10} y={92} fontSize={10.5} fontWeight={700} fill="#64748b">
            a blokkon belül:
          </text>
          {[glued, [glued[1], glued[0]]].map((pair, i) => (
            <g key={i}>
              <rect x={10 + i * 124} y={100} width={BLOCK} height={36} rx={10} fill="#faf5ff" stroke="#c4b5fd" />
              <Person x={10 + i * 124 + 19} y={118} letter={pair[0]} color={colorOf(pair[0], people)} r={11} />
              <Person x={10 + i * 124 + 55} y={118} letter={pair[1]} color={colorOf(pair[1], people)} r={11} />
            </g>
          ))}
          <text x={109} y={122} textAnchor="middle" fontSize={11} fontWeight={700} fill="#7c3aed">
            vagy
          </text>
        </g>
      )}
    </svg>
  );
}

/** Betűkártyák; az azonos betűk azonos színnel (pl. K-A-K-A-Ó). */
export function LetterTiles({ letters }: { letters: string[] }) {
  const distinct = Array.from(new Set(letters));
  const W = 38;
  const H = 46;
  const G = 10;
  const width = letters.length * W + (letters.length - 1) * G + 8;
  const fills = ['#ede9fe', '#dbeafe', '#fce7f3', '#dcfce7', '#ffedd5'];
  const strokes = ['#7c3aed', '#2563eb', '#db2777', '#16a34a', '#ea580c'];
  return (
    <svg viewBox={`0 0 ${width} ${H + 8}`} role="img" aria-label="Betűkártyák" style={{ maxWidth: Math.min(width * 1.2, 400) }}>
      {letters.map((l, i) => {
        const k = distinct.indexOf(l) % fills.length;
        return (
          <g key={i}>
            <rect x={4 + i * (W + G)} y={4} width={W} height={H} rx={7} fill={fills[k]} stroke={strokes[k]} strokeWidth={2} />
            <text x={4 + i * (W + G) + W / 2} y={4 + H / 2 + 8} textAnchor="middle" fontSize={22} fontWeight={800} fill="#1e1b4b">
              {l}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Szereplők sora (a feladat ábrájához, sorrend nélkül). */
export function PeopleRow({ people, names }: { people: string[]; names?: string[] }) {
  const STEP = 64;
  const width = people.length * STEP + 8;
  return (
    <svg viewBox={`0 0 ${width} ${names ? 62 : 40}`} role="img" aria-label="Szereplők" style={{ maxWidth: Math.min(width * 1.1, 440) }}>
      {people.map((p, i) => (
        <g key={p}>
          <Person x={4 + STEP / 2 + i * STEP} y={20} letter={p} color={colorOf(p, people)} r={15} />
          {names && (
            <text x={4 + STEP / 2 + i * STEP} y={54} textAnchor="middle" fontSize={11} fill="#334155">
              {names[i]}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
