/**
 * „Helyek” diagram a szorzási szabályhoz:
 *  [ 4 ] · [ 5 ] · [ 5 ]  = 100
 *  1. jegy  2. jegy  3. jegy
 */

export interface Slot {
  /** A helyre kerülhető lehetőségek száma (vagy „?”). */
  value: string;
  /** Felirat a doboz alatt. */
  label?: string;
  /** Megkötött hely (pl. „nem lehet 0”) – kiemelve. */
  restricted?: boolean;
  /** Apró megjegyzés a doboz felett (pl. „0 nem”). */
  note?: string;
}

interface Props {
  slots: Slot[];
  /** Eredmény a végén (pl. „100” vagy „?”). Ha hiányzik, nincs „=”. */
  result?: string;
}

const BOX = 50;
const GAP = 26;

export function SlotDiagram({ slots, result }: Props) {
  const resultW = result !== undefined ? 30 + Math.max(36, result.length * 13) : 0;
  const width = 10 + slots.length * BOX + (slots.length - 1) * GAP + resultW + 10;
  const hasNotes = slots.some((s) => s.note);
  const top = hasNotes ? 22 : 8;
  const height = top + BOX + 26;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Helyek a szorzási szabályhoz" style={{ maxWidth: Math.min(width * 1.15, 480) }}>
      {slots.map((s, i) => {
        const x = 10 + i * (BOX + GAP);
        return (
          <g key={i}>
            {s.note && (
              <text x={x + BOX / 2} y={14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#e11d48">
                {s.note}
              </text>
            )}
            <rect
              x={x}
              y={top}
              width={BOX}
              height={BOX}
              rx={10}
              fill={s.restricted ? '#fff1f2' : '#f5f3ff'}
              stroke={s.restricted ? '#e11d48' : '#7c3aed'}
              strokeWidth={2}
            />
            <text
              x={x + BOX / 2}
              y={top + BOX / 2 + (s.value.length > 2 ? 5 : 8)}
              textAnchor="middle"
              fontSize={s.value.length > 2 ? 15 : 22}
              fontWeight={800}
              fill="#1e1b4b"
            >
              {s.value}
            </text>
            {s.label && (
              <text x={x + BOX / 2} y={top + BOX + 17} textAnchor="middle" fontSize={10.5} fill="#64748b">
                {s.label}
              </text>
            )}
            {i < slots.length - 1 && (
              <text x={x + BOX + GAP / 2} y={top + BOX / 2 + 7} textAnchor="middle" fontSize={20} fontWeight={800} fill="#7c3aed">
                ·
              </text>
            )}
          </g>
        );
      })}
      {result !== undefined && (
        <text
          x={10 + slots.length * BOX + (slots.length - 1) * GAP + 14}
          y={top + BOX / 2 + 8}
          fontSize={22}
          fontWeight={800}
          fill="#1e1b4b"
        >
          = {result}
        </text>
      )}
    </svg>
  );
}
