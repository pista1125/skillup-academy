/** 3.10 Számrendszerek – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const EMERALD = '#059669';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// 1. Helyiérték-táblázat adott b alapú számrendszerhez
// ─────────────────────────────────────────────────────────────

/**
 * Helyiérték-táblázat adott alapú számrendszerhez (pl. 16, 8, 4, 2, 1 vagy 125, 25, 5, 1).
 * `powers`: opcionális felső sor hatványalakkal (pl. ['2⁴', '2³', '2²', '2¹', '2⁰']).
 * `values`: opcionális alsó sor (pl. valódi értékek: ['16', '0', '4', '2', '0']).
 * `footer`: opcionális összegző sor; kvízben használj '?' értéket vagy hagyd el!
 */
export function BasePlaceTable({
  baseLabel,
  powers,
  headers,
  digits,
  values,
  highlight,
  footer,
  maxWidth = 430,
}: {
  baseLabel?: string;
  powers?: string[];
  headers: string[];
  digits: string[];
  values?: string[];
  highlight?: number;
  footer?: string;
  maxWidth?: number;
}) {
  const pad = 16;
  const cw = digits.length >= 6 ? 52 : 60;
  const gap = 6;
  const innerW = digits.length * cw + (digits.length - 1) * gap;
  const colsW = pad * 2 + innerW;
  const totalW = Math.max(
    colsW,
    baseLabel ? Math.ceil(baseLabel.length * 7.2 + 28) : 0,
    footer ? Math.ceil(footer.length * 7.0 + 28) : 0,
  );
  const startX = (totalW - innerW) / 2;

  const hasBase = Boolean(baseLabel);
  const hasPowers = Boolean(powers && powers.length > 0);
  const hasValues = Boolean(values && values.length > 0);

  let curY = 12;
  const baseH = hasBase ? 22 : 0;
  const baseY = curY;
  if (hasBase) curY += baseH;

  const powH = hasPowers ? 20 : 0;
  const powY = curY;
  if (hasPowers) curY += powH + 4;

  const headH = 26;
  const headY = curY;
  curY += headH + 5;

  const digitH = 40;
  const digitY = curY;
  curY += digitH;

  const valH = hasValues ? 24 : 0;
  const valY = curY + 16;
  if (hasValues) curY += valH;

  const footH = footer ? 26 : 0;
  const footY = curY + 18;
  if (footer) curY += footH;

  const totalH = curY + 10;

  return (
    <svg viewBox={`0 0 ${totalW} ${totalH}`} role="img" aria-label="Helyiérték-táblázat adott számrendszerben" style={{ maxWidth }}>
      {baseLabel && (
        <text x={totalW / 2} y={baseY + 13} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
          {baseLabel}
        </text>
      )}

      {digits.map((d, i) => {
        const x = startX + i * (cw + gap);
        const isHi = highlight === i;
        const isUnknown = d === '?';

        return (
          <g key={`${headers[i] ?? i}-${i}`}>
            {hasPowers && powers?.[i] && (
              <text x={x + cw / 2} y={powY + 14} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={MUTED}>
                {powers[i]}
              </text>
            )}

            <rect
              x={x}
              y={headY}
              width={cw}
              height={headH}
              rx={6}
              fill={isHi ? LILAC : SOFT_INDIGO}
              stroke={isHi ? PURPLE : '#c7d2fe'}
              strokeWidth={1.3}
            />
            <text x={x + cw / 2} y={headY + 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={isHi ? '#4c1d95' : '#312e81'}>
              {headers[i] ?? ''}
            </text>

            <rect
              x={x}
              y={digitY}
              width={cw}
              height={digitH}
              rx={7}
              fill={isUnknown ? SOFT_ROSE : isHi ? SOFT_ROSE : '#ffffff'}
              stroke={isUnknown || isHi ? ROSE : '#cbd5e1'}
              strokeWidth={isUnknown || isHi ? 2 : 1.4}
            />
            <text
              x={x + cw / 2}
              y={digitY + 27}
              textAnchor="middle"
              fontSize={20}
              fontWeight={800}
              fill={isUnknown || isHi ? '#9f1239' : SLATE}
            >
              {d}
            </text>

            {hasValues && values?.[i] !== undefined && (
              <text
                x={x + cw / 2}
                y={valY}
                textAnchor="middle"
                fontSize={11.5}
                fontWeight={isHi || values[i] === '?' ? 700 : 600}
                fill={values[i] === '?' ? ROSE : isHi ? PURPLE : MUTED}
              >
                {values[i]}
              </text>
            )}
          </g>
        );
      })}

      {footer && (
        <text x={totalW / 2} y={footY} textAnchor="middle" fontSize={13} fontWeight={700} fill={footer.includes('?') ? ROSE : PURPLE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Bináris pöttyös / kapcsolós kártyák
// ─────────────────────────────────────────────────────────────

/**
 * Bináris helyiérték-kártyák (pl. 16 | 8 | 4 | 2 | 1) be/ki állapotokkal.
 * `bits`: 1 (aktív/bekapcsolt) vagy 0 (kikapcsolt), esetleg '?' (ismeretlen bit).
 * `hideResult`: kvízben elrejti a tízes számrendszerbeli összeget (helyette '?' jelenik meg).
 */
export function BinaryDotCards({
  values,
  bits,
  hideResult = false,
  footer,
  maxWidth = 430,
}: {
  values: number[];
  bits: (0 | 1 | '?')[];
  hideResult?: boolean;
  footer?: string;
  maxWidth?: number;
}) {
  const cw = 64;
  const gap = 10;
  const pad = 16;
  const W = pad * 2 + values.length * cw + (values.length - 1) * gap;
  const H = 148;

  const hasUnknown = bits.some((b) => b === '?');
  const sum = values.reduce((acc, v, i) => acc + (bits[i] === 1 ? v : 0), 0);
  const resultText = footer ?? (hideResult || hasUnknown ? 'Érték a tízes számrendszerben: ?' : `Összeg = ${sum}`);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kettes számrendszer kapcsolós kártyák" style={{ maxWidth }}>
      {values.map((val, i) => {
        const x = pad + i * (cw + gap);
        const bit = bits[i];
        const isOn = bit === 1;
        const isQ = bit === '?';

        const cardBg = isQ ? SOFT_ROSE : isOn ? LILAC : '#f8fafc';
        const cardStroke = isQ ? ROSE : isOn ? PURPLE : '#cbd5e1';
        const titleColor = isQ ? '#9f1239' : isOn ? '#4c1d95' : MUTED;

        return (
          <g key={`${val}-${i}`}>
            <rect x={x} y={12} width={cw} height={88} rx={9} fill={cardBg} stroke={cardStroke} strokeWidth={isOn || isQ ? 2 : 1.4} />

            {/* Helyiérték felül */}
            <text x={x + cw / 2} y={32} textAnchor="middle" fontSize={14} fontWeight={800} fill={titleColor}>
              {val}
            </text>
            <line x1={x + 10} x2={x + cw - 10} y1={40} y2={40} stroke={isQ ? '#fda4af' : isOn ? '#c4b5fd' : '#e2e8f0'} strokeWidth={1.2} />

            {/* Állapotjelző pötty / kapcsoló középen */}
            {isQ ? (
              <circle cx={x + cw / 2} cy={61} r={11} fill={ROSE} opacity={0.18} stroke={ROSE} strokeWidth={1.8} strokeDasharray="3 2" />
            ) : isOn ? (
              <circle cx={x + cw / 2} cy={61} r={11} fill={PURPLE} />
            ) : (
              <g>
                <circle cx={x + cw / 2} cy={61} r={11} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1.6} />
                <line x1={x + cw / 2 - 6} x2={x + cw / 2 + 6} y1={67} y2={55} stroke="#94a3b8" strokeWidth={1.6} />
              </g>
            )}

            {/* Bináris számjegy alul */}
            <text x={x + cw / 2} y={91} textAnchor="middle" fontSize={15} fontWeight={800} fill={isQ ? ROSE : isOn ? INDIGO : MUTED}>
              {isQ ? '?' : bit}
            </text>
          </g>
        );
      })}

      {/* Eredménysáv */}
      <rect
        x={pad}
        y={110}
        width={W - pad * 2}
        height={28}
        rx={7}
        fill={hideResult || hasUnknown ? SOFT_ROSE : SOFT_EMERALD}
        stroke={hideResult || hasUnknown ? ROSE : EMERALD}
        strokeWidth={1.3}
      />
      <text
        x={W / 2}
        y={129}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={hideResult || hasUnknown ? '#9f1239' : '#065f46'}
      >
        {resultText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Maradékos osztás létrája (10-esből b-es számrendszerbe)
// ─────────────────────────────────────────────────────────────

export interface ConversionLadderRow {
  dividend: string;
  remainder: string;
}

/**
 * Maradékos osztás létrája $b$-vel való osztásokhoz.
 * Bal oldalon az osztandó (hányados), középen a függőleges vonal és az osztó ($: b$),
 * jobb oldalon a maradékok. A nyíl lentről felfelé mutatja a leolvasás irányát.
 * `hideResult`: kvízben a leolvasott végeredmény helyett '?' szerepel, és az utolsó maradékok is elrejthetők a bemenetben.
 */
export function BaseConversionLadder({
  base,
  rows,
  resultLabel,
  hideResult = false,
  maxWidth = 370,
}: {
  base: number | string;
  rows: ConversionLadderRow[];
  resultLabel?: string;
  hideResult?: boolean;
  maxWidth?: number;
}) {
  const rowH = 28;
  const topY = 26;
  const baseW = 360;
  const lastY = topY + (rows.length - 1) * rowH;
  const listH = rows.length * rowH;
  const H = topY + listH + 46;
  const bottomBoxText = hideResult ? `Eredmény (${base}-as/es): ?` : resultLabel ?? '';
  const W = Math.max(baseW, bottomBoxText ? Math.ceil(bottomBoxText.length * 7.2 + 64) : 0);
  const offX = (W - baseW) / 2;
  const divX = offX + 136;
  const remX = offX + 216;
  const arrowX = offX + 294;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Átváltási osztólétra maradékokkal" style={{ maxWidth }}>
      {/* Fejléc */}
      <text x={divX - 18} y={16} textAnchor="end" fontSize={11.5} fontWeight={700} fill={MUTED}>
        Hányados
      </text>
      <text x={divX + 18} y={16} textAnchor="start" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        : {base}
      </text>
      <text x={remX} y={16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        Maradék
      </text>

      {/* Függőleges osztóvonal */}
      <line x1={divX} x2={divX} y1={topY} y2={lastY + rowH - 2} stroke={SLATE} strokeWidth={2} />

      {rows.map((r, i) => {
        const y = topY + i * rowH;
        const isZero = r.dividend === '0';
        const isQ = r.remainder === '?';

        return (
          <g key={`${r.dividend}-${i}`}>
            <text
              x={divX - 16}
              y={y + 20}
              textAnchor="end"
              fontSize={15}
              fontWeight={700}
              fill={isZero ? MUTED : SLATE}
            >
              {r.dividend}
            </text>

            {!isZero && (
              <>
                <line x1={offX + 62} x2={divX + 42} y1={y + rowH - 1} y2={y + rowH - 1} stroke="#cbd5e1" strokeWidth={1.1} />
                <text x={divX + 14} y={y + 20} textAnchor="start" fontSize={12.5} fontWeight={700} fill={INDIGO}>
                  : {base}
                </text>
                <rect
                  x={remX - 17}
                  y={y + 3}
                  width={34}
                  height={22}
                  rx={6}
                  fill={isQ ? SOFT_ROSE : LILAC}
                  stroke={isQ ? ROSE : PURPLE}
                  strokeWidth={1.3}
                />
                <text
                  x={remX}
                  y={y + 19}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={800}
                  fill={isQ ? '#9f1239' : '#4c1d95'}
                >
                  {r.remainder}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Felfelé mutató leolvasó nyíl a maradékok mellett */}
      {rows.length > 1 && (
        <g>
          <line x1={arrowX} x2={arrowX} y1={lastY - 4} y2={topY + 12} stroke={ROSE} strokeWidth={2.2} />
          <path d={`M ${arrowX} ${topY + 4} l -5 10 l 10 0 z`} fill={ROSE} />
          <text x={arrowX + 12} y={(topY + lastY) / 2 + 2} textAnchor="start" fontSize={11} fontWeight={700} fill={ROSE}>
            lentről
          </text>
          <text x={arrowX + 12} y={(topY + lastY) / 2 + 15} textAnchor="start" fontSize={11} fontWeight={700} fill={ROSE}>
            felfelé!
          </text>
        </g>
      )}

      {/* Alsó összegző doboz */}
      {bottomBoxText && (
        <g>
          <rect
            x={34}
            y={topY + listH + 8}
            width={W - 68}
            height={28}
            rx={7}
            fill={hideResult ? SOFT_ROSE : SOFT_INDIGO}
            stroke={hideResult ? ROSE : INDIGO}
            strokeWidth={1.3}
          />
          <text
            x={W / 2}
            y={topY + listH + 26}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={hideResult ? '#9f1239' : '#312e81'}
          >
            {bottomBoxText}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Bináris–oktális (3 bit) és bináris–hexadecimális (4 bit) csoportosítás
// ─────────────────────────────────────────────────────────────

export interface BinaryChunkItem {
  bits: string;
  valueLabel: string;
  digit: string;
  padded?: boolean;
}

/**
 * Kettes számrendszerbeli bitek gyors csoportosítása:
 * - 4-esével jobbról balra a tizenhatos (16 = 2⁴) számrendszerhez,
 * - 3-asával jobbról balra a nyolcas (8 = 2³) számrendszerhez (bal oldali 0-kiegészítéssel).
 */
export function BinaryGroupingCard({
  binaryLabel = '11011010₂',
  hexChunks = [
    { bits: '1101', valueLabel: '8+4+1 = 13', digit: 'D' },
    { bits: '1010', valueLabel: '8+2 = 10', digit: 'A' },
  ],
  octalChunks = [
    { bits: '011', valueLabel: '2+1 = 3', digit: '3', padded: true },
    { bits: '011', valueLabel: '2+1 = 3', digit: '3' },
    { bits: '010', valueLabel: '2 = 2', digit: '2' },
  ],
  hexResult = 'DA₁₆',
  octalResult = '332₈',
  maxWidth = 440,
}: {
  binaryLabel?: string;
  hexChunks?: BinaryChunkItem[];
  octalChunks?: BinaryChunkItem[];
  hexResult?: string;
  octalResult?: string;
  maxWidth?: number;
}) {
  const W = 440;
  const H = 268;
  const padX = 20;
  const innerW = W - padX * 2;

  const hexGap = 12;
  const hexBoxW = (innerW - (hexChunks.length - 1) * hexGap) / hexChunks.length;

  const octGap = 10;
  const octBoxW = (innerW - (octalChunks.length - 1) * octGap) / octalChunks.length;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Kettes számrendszer gyors csoportosítása 4-esével tizenhatosba és 3-asával nyolcasba"
      style={{ maxWidth }}
    >
      {/* Fejléc */}
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Gyors csoportosítás jobbról balra: {binaryLabel}
      </text>

      {/* 1. sor: Tizenhatos (4 bit) */}
      <text x={padX} y={40} textAnchor="start" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Tizenhatos (16 = 2⁴) → 4 bites blokkok:
      </text>
      <text x={W - padX} y={40} textAnchor="end" fontSize={12} fontWeight={800} fill={PURPLE}>
        = {hexResult}
      </text>

      {hexChunks.map((c, i) => {
        const x = padX + i * (hexBoxW + hexGap);
        const y = 48;
        return (
          <g key={`hex-${i}`}>
            <rect x={x} y={y} width={hexBoxW} height={74} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.5} />
            <text x={x + hexBoxW / 2} y={y + 24} textAnchor="middle" fontSize={18} fontWeight={800} fill="#312e81" letterSpacing={2}>
              {c.bits}
            </text>
            <text x={x + hexBoxW / 2} y={y + 42} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {c.valueLabel}
            </text>
            <rect x={x + hexBoxW / 2 - 22} y={y + 48} width={44} height={21} rx={5} fill="#ffffff" stroke={PURPLE} strokeWidth={1.4} />
            <text x={x + hexBoxW / 2} y={y + 63} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={PURPLE}>
              {c.digit}
            </text>
          </g>
        );
      })}

      {/* Elválasztó vonal */}
      <line x1={padX} x2={W - padX} y1={136} y2={136} stroke="#e2e8f0" strokeWidth={1.4} />

      {/* 2. sor: Nyolcas (3 bit) */}
      <text x={padX} y={156} textAnchor="start" fontSize={11.5} fontWeight={700} fill={EMERALD}>
        Nyolcas (8 = 2³) → 3 bites blokkok:
      </text>
      <text x={W - padX} y={156} textAnchor="end" fontSize={12} fontWeight={800} fill={EMERALD}>
        = {octalResult}
      </text>

      {octalChunks.map((c, i) => {
        const x = padX + i * (octBoxW + octGap);
        const y = 164;
        return (
          <g key={`oct-${i}`}>
            <rect
              x={x}
              y={y}
              width={octBoxW}
              height={74}
              rx={8}
              fill={c.padded ? LILAC : SOFT_EMERALD}
              stroke={c.padded ? PURPLE : EMERALD}
              strokeWidth={1.5}
              strokeDasharray={c.padded ? '4 2' : undefined}
            />
            <text x={x + octBoxW / 2} y={y + 24} textAnchor="middle" fontSize={17} fontWeight={800} fill={c.padded ? '#4c1d95' : '#065f46'} letterSpacing={1.5}>
              {c.bits}
            </text>
            <text x={x + octBoxW / 2} y={y + 42} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
              {c.valueLabel}
            </text>
            <rect
              x={x + octBoxW / 2 - 18}
              y={y + 48}
              width={36}
              height={21}
              rx={5}
              fill="#ffffff"
              stroke={c.padded ? PURPLE : EMERALD}
              strokeWidth={1.4}
            />
            <text x={x + octBoxW / 2} y={y + 63} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={c.padded ? PURPLE : '#065f46'}>
              {c.digit}
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={256} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        Ha a legelső blokk rövidebb, balról 0-kkal egészítjük ki (szaggatott keret).
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Párosság és oszthatóság páros vs. páratlan alapú számrendszerben
// ─────────────────────────────────────────────────────────────

/**
 * Kétoszlopos összehasonlító ábra:
 * - Páros alap (2, 8, 10, 16): az utolsó számjegy dönti el a párosságot.
 * - Páratlan alap (3, 5, 7, 9): a számjegyek összege dönti el a párosságot.
 * Alul: oszthatósági szabályok b-vel, b²-tel és (b − 1)-gyel.
 */
export function BaseParityRuleCard({ maxWidth = 440 }: { maxWidth?: number }) {
  const W = 440;
  const H = 252;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Paritási és oszthatósági szabályok páros és páratlan alapú számrendszerekben"
      style={{ maxWidth }}
    >
      <text x={W / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Mikor páros egy szám a b alapú számrendszerben?
      </text>

      {/* Bal kártya: Páros alap */}
      <rect x={16} y={28} width={198} height={134} rx={9} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={115} y={48} textAnchor="middle" fontSize={13} fontWeight={800} fill="#312e81">
        Páros alap (2, 8, 10, 16)
      </text>
      <text x={115} y={65} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        b, b², b³, … mind párosak
      </text>
      <rect x={28} y={74} width={174} height={24} rx={6} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <text x={115} y={90} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
        Az UTOLSÓ JEGY dönt!
      </text>
      <text x={115} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        104₈ → vége 4 (páros) → PÁROS
      </text>
      <text x={115} y={137} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        2A3₁₆ → vége 3 → PÁRATLAN
      </text>
      <text x={115} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        (68₁₀ és 675₁₀)
      </text>

      {/* Jobb kártya: Páratlan alap */}
      <rect x={226} y={28} width={198} height={134} rx={9} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.6} />
      <text x={325} y={48} textAnchor="middle" fontSize={13} fontWeight={800} fill="#9f1239">
        Páratlan alap (3, 5, 7, 9)
      </text>
      <text x={325} y={65} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
        b, b², b³, … mind páratlanok!
      </text>
      <rect x={238} y={74} width={174} height={24} rx={6} fill="#ffffff" stroke={ROSE} strokeWidth={1.2} />
      <text x={325} y={90} textAnchor="middle" fontSize={12} fontWeight={800} fill={ROSE}>
        A JEGYEK ÖSSZEGE dönt!
      </text>
      <text x={325} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        104₅ → 1+0+4 = 5 → PÁRATLAN!
      </text>
      <text x={325} y={137} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        213₅ → 2+1+3 = 6 → PÁROS!
      </text>
      <text x={325} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        (29₁₀ és 58₁₀)
      </text>

      {/* Alsó oszthatósági összefoglaló sáv */}
      <rect x={16} y={172} width={408} height={70} rx={9} fill={SOFT_EMERALD} stroke={EMERALD} strokeWidth={1.5} />
      <text x={220} y={191} textAnchor="middle" fontSize={12} fontWeight={800} fill="#065f46">
        Oszthatósági szabályok minden b alapú számrendszerben:
      </text>
      <text x={220} y={210} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        • b-vel osztható ↔ utolsó jegy = 0    • b²-tel osztható ↔ utolsó 2 jegy = 00
      </text>
      <text x={220} y={229} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        • (b − 1)-gyel osztható ↔ a számjegyek összege osztható (b − 1)-gyel!
      </text>
    </svg>
  );
}
