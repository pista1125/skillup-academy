/** 1.3 Összeszámolás – altéma-specifikus ábrák. */

/** Két dobókocka összegtáblázata; a `target` összegű mezők kiemelve. */
export function DiceSumGrid({ target, showSums = true }: { target?: number; showSums?: boolean }) {
  const C = 30;
  const O = 36;
  const size = O + 6 * C + 6;
  return (
    <svg viewBox={`0 0 ${size} ${size + 4}`} role="img" aria-label="Két dobókocka összegtáblázata" style={{ maxWidth: 300 }}>
      <text x={O + 3 * C} y={11} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#2563eb">
        kék kocka
      </text>
      <text x={9} y={O + 3 * C} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#dc2626" transform={`rotate(-90 9 ${O + 3 * C})`}>
        piros kocka
      </text>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <g key={`h${n}`}>
          <text x={O + (n - 0.5) * C} y={O - 8} textAnchor="middle" fontSize={12} fontWeight={800} fill="#2563eb">
            {n}
          </text>
          <text x={O - 9} y={O + (n - 0.5) * C + 4} textAnchor="middle" fontSize={12} fontWeight={800} fill="#dc2626">
            {n}
          </text>
        </g>
      ))}
      {[1, 2, 3, 4, 5, 6].map((r) =>
        [1, 2, 3, 4, 5, 6].map((c) => {
          const sum = r + c;
          const hl = target !== undefined && sum === target;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={O + (c - 1) * C}
                y={O + (r - 1) * C}
                width={C}
                height={C}
                fill={hl ? '#ddd6fe' : '#ffffff'}
                stroke="#cbd5e1"
                strokeWidth={1}
              />
              {showSums && (
                <text
                  x={O + (c - 0.5) * C}
                  y={O + (r - 0.5) * C + 4}
                  textAnchor="middle"
                  fontSize={11.5}
                  fontWeight={hl ? 800 : 500}
                  fill={hl ? '#5b21b6' : '#475569'}
                >
                  {sum}
                </text>
              )}
            </g>
          );
        }),
      )}
    </svg>
  );
}

/** 2×2-es táblázat kérdőjeles mezőkkel (színezési feladathoz). */
export function ColorGrid2x2() {
  const S = 44;
  return (
    <svg viewBox={`0 0 ${2 * S + 110} ${2 * S + 8}`} role="img" aria-label="2×2-es táblázat" style={{ maxWidth: 240 }}>
      {[0, 1].map((r) =>
        [0, 1].map((c) => (
          <g key={`${r}${c}`}>
            <rect x={4 + c * S} y={4 + r * S} width={S} height={S} fill="#f8fafc" stroke="#475569" strokeWidth={2} />
            <text x={4 + c * S + S / 2} y={4 + r * S + S / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill="#94a3b8">
              ?
            </text>
          </g>
        )),
      )}
      <rect x={2 * S + 22} y={14} width={18} height={18} rx={3} fill="#ef4444" />
      <text x={2 * S + 46} y={28} fontSize={12} fill="#334155">piros</text>
      <rect x={2 * S + 22} y={50} width={18} height={18} rx={3} fill="#3b82f6" />
      <text x={2 * S + 46} y={64} fontSize={12} fill="#334155">kék</text>
    </svg>
  );
}

/** Számkártyák sora (pl. 2, 5, 7). */
export function NumberCards({ digits }: { digits: (number | string)[] }) {
  const W = 38;
  const H = 50;
  const G = 12;
  const width = digits.length * W + (digits.length - 1) * G + 8;
  return (
    <svg viewBox={`0 0 ${width} ${H + 8}`} role="img" aria-label="Számkártyák" style={{ maxWidth: width * 1.2 }}>
      {digits.map((d, i) => (
        <g key={i}>
          <rect x={4 + i * (W + G)} y={4} width={W} height={H} rx={7} fill="#fffbeb" stroke="#d97706" strokeWidth={2} />
          <text x={4 + i * (W + G) + W / 2} y={4 + H / 2 + 9} textAnchor="middle" fontSize={26} fontWeight={800} fill="#78350f">
            {d}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Szorzási szabály rácsként: sorok = első döntés, oszlopok = második döntés,
 * minden mező egy eset (pötty + rövid felirat).
 */
export function ProductGrid({ rows, cols, rowTitle, colTitle }: { rows: string[]; cols: string[]; rowTitle: string; colTitle: string }) {
  const CW = 92;
  const RH = 40;
  const L = 96;
  const T = 44;
  const width = L + cols.length * CW + 8;
  const height = T + rows.length * RH + 8;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Szorzási szabály rácsként" style={{ maxWidth: width * 1.1 }}>
      <text x={L + (cols.length * CW) / 2} y={13} textAnchor="middle" fontSize={11} fontWeight={700} fill="#2563eb">
        {colTitle}
      </text>
      <text x={6} y={T - 8} fontSize={11} fontWeight={700} fill="#dc2626">
        {rowTitle}
      </text>
      {cols.map((c, j) => (
        <text key={c} x={L + j * CW + CW / 2} y={T - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#1d4ed8">
          {c}
        </text>
      ))}
      {rows.map((r, i) => (
        <g key={r}>
          <text x={L - 8} y={T + i * RH + RH / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#b91c1c">
            {r}
          </text>
          {cols.map((c, j) => (
            <g key={c}>
              <rect x={L + j * CW} y={T + i * RH} width={CW} height={RH} fill="#faf5ff" stroke="#c4b5fd" />
              <circle cx={L + j * CW + 12} cy={T + i * RH + RH / 2} r={4} fill="#7c3aed" />
              <text x={L + j * CW + 21} y={T + i * RH + RH / 2 + 4} fontSize={10} fill="#4c1d95">
                {`${r[0].toUpperCase()}+${c}`}
              </text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Három pénzfeldobás mind a 8 sorozata; a „rossz” (fej nélküli) sorozat kiemelve. */
export function CoinFlipCases() {
  const seqs = ['FFF', 'FFI', 'FIF', 'FII', 'IFF', 'IFI', 'IIF', 'III'];
  const W = 74;
  const H = 34;
  const G = 10;
  const width = 4 * W + 3 * G + 8;
  return (
    <svg viewBox={`0 0 ${width} ${2 * H + G + 30}`} role="img" aria-label="Három pénzfeldobás sorozatai" style={{ maxWidth: width * 1.15 }}>
      {seqs.map((s, i) => {
        const x = 4 + (i % 4) * (W + G);
        const y = 4 + Math.floor(i / 4) * (H + G);
        const bad = s === 'III';
        return (
          <g key={s}>
            <rect x={x} y={y} width={W} height={H} rx={8} fill={bad ? '#fff1f2' : '#ecfdf5'} stroke={bad ? '#e11d48' : '#10b981'} strokeWidth={1.8} />
            <text x={x + W / 2} y={y + H / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={800} letterSpacing={2} fill={bad ? '#be123c' : '#065f46'}>
              {s}
            </text>
          </g>
        );
      })}
      <rect x={4} y={2 * H + G + 14} width={12} height={12} rx={2} fill="#ecfdf5" stroke="#10b981" />
      <text x={22} y={2 * H + G + 24} fontSize={11} fill="#334155">van benne fej (jó)</text>
      <rect x={150} y={2 * H + G + 14} width={12} height={12} rx={2} fill="#fff1f2" stroke="#e11d48" />
      <text x={168} y={2 * H + G + 24} fontSize={11} fill="#334155">egy fej sincs (rossz)</text>
    </svg>
  );
}
