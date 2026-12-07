import React from 'react';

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

/**
 * 1. Faktoriális / ismétlés nélküli permutáció rekesz-ábra.
 */
export const PermutationSlots: React.FC<{
  counts?: number[];
  placeLabels?: string[];
  resultLabel?: string;
}> = ({
  counts = [5, 4, 3, 2, 1],
  placeLabels = ['1. hely', '2. hely', '3. hely', '4. hely', '5. hely'],
  resultLabel = '5! = 120',
}) => {
  const n = counts.length;
  const boxW = 66;
  const gap = 26;
  const totalW = n * boxW + (n - 1) * gap;
  const startX = (520 - totalW) / 2;

  return (
    <svg
      viewBox="0 0 520 148"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Permutáció rekesz-ábra: ${counts.join(' · ')} = ${resultLabel}`}
    >
      <text x="260" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Minden helyre eggyel kevesebb választható elem marad
      </text>

      {counts.map((c, i) => {
        const x = startX + i * (boxW + gap);
        return (
          <g key={i}>
            <rect
              x={x}
              y={36}
              width={boxW}
              height={54}
              rx={10}
              fill={i === 0 ? LILAC : '#f8fafc'}
              stroke={i === 0 ? PURPLE : INDIGO}
              strokeWidth="2"
            />
            <text x={x + boxW / 2} y={55} textAnchor="middle" fontSize="10.5" fill={MUTED}>
              {placeLabels[i] ?? `${i + 1}. hely`}
            </text>
            <text x={x + boxW / 2} y={78} textAnchor="middle" fontSize="20" fontWeight="800" fill={DARK_INDIGO}>
              {c}
            </text>
            {i < n - 1 && (
              <text
                x={x + boxW + gap / 2}
                y={69}
                textAnchor="middle"
                fontSize="18"
                fontWeight="700"
                fill={PURPLE}
              >
                ·
              </text>
            )}
          </g>
        );
      })}

      {/* Összesítő sáv */}
      <rect x="135" y="106" width="250" height="30" rx="15" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
      <text x="260" y="125" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_INDIGO}>
        Összes sorrend: {counts.join(' · ')} = {resultLabel}
      </text>
    </svg>
  );
};

/**
 * 2. Ismétléses permutáció: azonos betűk cseréje ugyanazt a szót adja (MAMA példa).
 */
export const RepetitionAnagram: React.FC<{
  word?: string;
  formula?: string;
}> = ({ word = 'MAMA', formula = '4! / (2! · 2!) = 6' }) => {
  const letters = word.split('');
  return (
    <svg
      viewBox="0 0 520 190"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Ismétléses permutáció ábra a ${word} szóval: ${formula}`}
    >
      <text x="260" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Miért osztunk az ismétlődő elemek faktoriálisával? ({word})
      </text>

      {/* Felső sor: megkülönböztetett betűk */}
      <text x="22" y="54" fontSize="11" fontWeight="600" fill={SLATE}>
        Megkülönböztetve:
      </text>
      {[
        ['M₁', 'A₁', 'M₂', 'A₂'],
        ['M₂', 'A₁', 'M₁', 'A₂'],
        ['M₁', 'A₂', 'M₂', 'A₁'],
        ['M₂', 'A₂', 'M₁', 'A₁'],
      ].map((row, rIdx) => {
        const rx = 148 + (rIdx % 2) * 180;
        const ry = 36 + Math.floor(rIdx / 2) * 38;
        return (
          <g key={rIdx}>
            <rect x={rx} y={ry} width={162} height={30} rx={7} fill="#f8fafc" stroke={GRID} strokeWidth="1.5" />
            {row.map((ch, cIdx) => {
              const isM = ch.startsWith('M');
              return (
                <g key={cIdx}>
                  <rect
                    x={rx + 6 + cIdx * 38}
                    y={ry + 4}
                    width={34}
                    height={22}
                    rx={5}
                    fill={isM ? LILAC : INDIGO_BG}
                    stroke={isM ? PURPLE : INDIGO}
                    strokeWidth="1"
                  />
                  <text
                    x={rx + 23 + cIdx * 38}
                    y={ry + 19}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={isM ? DARK_PURPLE : DARK_INDIGO}
                  >
                    {ch}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Nyíl lefelé */}
      <line x1="319" y1="110" x2="319" y2="132" stroke={ROSE} strokeWidth="2" />
      <polygon points="319,138 313,128 325,128" fill={ROSE} />
      <text x="332" y="127" fontSize="11" fontWeight="700" fill={ROSE}>
        2! · 2! = 4 sorrend egybeesik!
      </text>

      {/* Alsó sor: azonos szó */}
      <rect x="65" y="144" width="390" height="36" rx="10" fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
      <text x="260" y="167" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        Egyetlen szó: {letters.join('')} → különböző anagrammák: {formula}
      </text>
    </svg>
  );
};

/**
 * 3. Ismétlés nélküli variáció: dobogó (1., 2., 3. hely).
 */
export const VariationPodium: React.FC<{
  n?: number;
  k?: number;
  title?: string;
}> = ({ n = 8, k = 3, title = '8 versenyzőből 3 dobogós hely (sorrend számít, ismétlés nincs)' }) => {
  const c1 = n;
  const c2 = n - 1;
  const c3 = n - 2;
  const prod = k === 3 ? c1 * c2 * c3 : k === 2 ? c1 * c2 : c1;

  return (
    <svg
      viewBox="0 0 520 190"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Ismétlés nélküli variáció dobogó: ${n} elemből ${k} kiválasztása sorrendben`}
    >
      <text x="260" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        {title}
      </text>

      {/* 2. hely */}
      <rect x="115" y="84" width="90" height="62" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
      <text x="160" y="106" textAnchor="middle" fontSize="13" fontWeight="800" fill={DARK_INDIGO}>
        2. hely
      </text>
      <text x="160" y="128" textAnchor="middle" fontSize="15" fontWeight="700" fill={INDIGO}>
        {c2} fő
      </text>
      <text x="160" y="75" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        maradt {c2}
      </text>

      {/* 1. hely */}
      <rect x="215" y="56" width="90" height="90" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="2.2" />
      <text x="260" y="84" textAnchor="middle" fontSize="14" fontWeight="800" fill={DARK_PURPLE}>
        1. hely
      </text>
      <text x="260" y="110" textAnchor="middle" fontSize="17" fontWeight="800" fill={PURPLE}>
        {c1} fő
      </text>
      <text x="260" y="47" textAnchor="middle" fontSize="10.5" fill={PURPLE} fontWeight="600">
        bárki a {c1}-ból
      </text>

      {/* 3. hely */}
      <rect x="315" y="102" width="90" height="44" rx="8" fill="#f8fafc" stroke={SLATE} strokeWidth="1.8" />
      <text x="360" y="121" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={SLATE}>
        3. hely
      </text>
      <text x="360" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill={SLATE}>
        {c3} fő
      </text>
      <text x="360" y="93" textAnchor="middle" fontSize="10.5" fill={MUTED}>
        maradt {c3}
      </text>

      {/* Összesítő sáv */}
      <rect x="90" y="156" width="340" height="26" rx="13" fill="#f8fafc" stroke={PURPLE} strokeWidth="1.4" />
      <text x="260" y="173" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        V({n}, {k}) = {c1} · {c2} · {c3} = {prod}
      </text>
    </svg>
  );
};

/**
 * 4. Ismétléses variáció: PIN-kód / jelszó rekeszei (minden helyre n választás).
 */
export const RepetitionVariationCode: React.FC<{
  slots?: number;
  choices?: number;
  label?: string;
  formula?: string;
}> = ({
  slots = 4,
  choices = 10,
  label = '4 számjegyű PIN-kód (0–9, ismétlés megengedett)',
  formula = '10⁴ = 10 000',
}) => {
  const boxW = 74;
  const gap = 24;
  const totalW = slots * boxW + (slots - 1) * gap;
  const startX = (520 - totalW) / 2;

  return (
    <svg
      viewBox="0 0 520 154"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Ismétléses variáció: ${label}, eredmény ${formula}`}
    >
      <text x="260" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        {label}
      </text>

      {Array.from({ length: slots }).map((_, i) => {
        const x = startX + i * (boxW + gap);
        return (
          <g key={i}>
            <rect x={x} y={36} width={boxW} height={58} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
            <text x={x + boxW / 2} y={55} textAnchor="middle" fontSize="10.5" fill={MUTED}>
              {i + 1}. jegy
            </text>
            <text x={x + boxW / 2} y={80} textAnchor="middle" fontSize="20" fontWeight="800" fill={DARK_INDIGO}>
              {choices}
            </text>
            {i < slots - 1 && (
              <text x={x + boxW + gap / 2} y={71} textAnchor="middle" fontSize="18" fontWeight="700" fill={INDIGO}>
                ·
              </text>
            )}
          </g>
        );
      })}

      <rect x="115" y="110" width="290" height="30" rx="15" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
      <text x="260" y="129" textAnchor="middle" fontSize="13" fontWeight="700" fill={DARK_PURPLE}>
        Minden helyre ugyanannyi: {formula}
      </text>
    </svg>
  );
};

/**
 * 5. Döntési mátrix: minden elem vs. k elem, ismétlés nélkül vs. ismétléssel.
 */
export const DecisionMatrix: React.FC = () => (
  <svg
    viewBox="0 0 520 214"
    className="w-full max-w-[520px] h-auto"
    role="img"
    aria-label="Döntési mátrix a permutáció és variáció 4 esetéhez"
  >
    {/* Fejlécek */}
    <rect x="140" y="10" width="180" height="32" rx="8" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
    <text x="230" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      Ismétlés NÉLKÜL
    </text>

    <rect x="330" y="10" width="180" height="32" rx="8" fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.5" />
    <text x="420" y="31" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
      Ismétléssel
    </text>

    {/* Sorfejlécek */}
    <rect x="10" y="52" width="120" height="72" rx="8" fill="#f8fafc" stroke={SLATE} strokeWidth="1.5" />
    <text x="70" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      MINDEN elem
    </text>
    <text x="70" y="100" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      sorba rendezése
    </text>

    <rect x="10" y="134" width="120" height="72" rx="8" fill="#f8fafc" stroke={SLATE} strokeWidth="1.5" />
    <text x="70" y="164" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={SLATE}>
      Csak k elem
    </text>
    <text x="70" y="182" textAnchor="middle" fontSize="10.5" fill={MUTED}>
      sorrendben (k ≤ n)
    </text>

    {/* 1. cella: Permutáció */}
    <rect x="140" y="52" width="180" height="72" rx="8" fill="#ffffff" stroke={PURPLE} strokeWidth="1.8" />
    <text x="230" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      Permutáció
    </text>
    <text x="230" y="96" textAnchor="middle" fontSize="14" fontWeight="800" fill={PURPLE}>
      Pₙ = n!
    </text>
    <text x="230" y="114" textAnchor="middle" fontSize="10" fill={MUTED}>
      pl. 5 könyv a polcon
    </text>

    {/* 2. cella: Ismétléses permutáció */}
    <rect x="330" y="52" width="180" height="72" rx="8" fill="#ffffff" stroke={INDIGO} strokeWidth="1.8" />
    <text x="420" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
      Ismétléses permutáció
    </text>
    <text x="420" y="96" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={INDIGO}>
      n! / (k₁! · k₂! · … · kₘ!)
    </text>
    <text x="420" y="114" textAnchor="middle" fontSize="10" fill={MUTED}>
      pl. ANANÁSZ anagrammái
    </text>

    {/* 3. cella: Variáció */}
    <rect x="140" y="134" width="180" height="72" rx="8" fill="#ffffff" stroke={PURPLE} strokeWidth="1.8" />
    <text x="230" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
      Variáció
    </text>
    <text x="230" y="178" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={PURPLE}>
      n! / (n − k)!
    </text>
    <text x="230" y="196" textAnchor="middle" fontSize="10" fill={MUTED}>
      pl. 1.–2.–3. helyezés
    </text>

    {/* 4. cella: Ismétléses variáció */}
    <rect x="330" y="134" width="180" height="72" rx="8" fill="#ffffff" stroke={INDIGO} strokeWidth="1.8" />
    <text x="420" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
      Ismétléses variáció
    </text>
    <text x="420" y="178" textAnchor="middle" fontSize="14.5" fontWeight="800" fill={INDIGO}>
      nᵏ
    </text>
    <text x="420" y="196" textAnchor="middle" fontSize="10" fill={MUTED}>
      pl. 4 jegyű PIN-kód
    </text>
  </svg>
);

/**
 * 6. Szomszédos elemek: az „összekötözés” (blokk) módszere.
 */
export const AdjacentBlock: React.FC<{
  blockItems?: string[];
  otherItems?: string[];
  summary?: string;
}> = ({
  blockItems = ['A', 'B', 'C'],
  otherItems = ['D', 'E', 'F'],
  summary = '4! · 3! = 24 · 6 = 144',
}) => {
  const blockW = blockItems.length * 42 + 16;
  const startX = 48;

  return (
    <svg
      viewBox="0 0 520 176"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Összekötözés módszere: ${blockItems.join(', ')} egy blokkban, eredmény ${summary}`}
    >
      <text x="260" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Összekötözés: a szomszédos elemek 1 „nagy elem” (blokk)
      </text>

      {/* Blokk */}
      <rect
        x={startX}
        y={40}
        width={blockW}
        height={60}
        rx={12}
        fill={LILAC}
        stroke={PURPLE}
        strokeWidth="2.2"
        strokeDasharray="6 3"
      />
      {blockItems.map((it, idx) => (
        <g key={idx}>
          <rect
            x={startX + 10 + idx * 42}
            y={52}
            width={36}
            height={36}
            rx={8}
            fill="#ffffff"
            stroke={PURPLE}
            strokeWidth="1.8"
          />
          <text
            x={startX + 28 + idx * 42}
            y={75}
            textAnchor="middle"
            fontSize="14"
            fontWeight="800"
            fill={DARK_PURPLE}
          >
            {it}
          </text>
        </g>
      ))}
      <text x={startX + blockW / 2} y={116} textAnchor="middle" fontSize="11" fontWeight="700" fill={PURPLE}>
        belső sorrend: {blockItems.length}!
      </text>

      {/* Többiek */}
      {otherItems.map((it, idx) => {
        const x = startX + blockW + 26 + idx * 72;
        return (
          <g key={idx}>
            <rect x={x} y={48} width={48} height={44} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="1.8" />
            <text x={x + 24} y={75} textAnchor="middle" fontSize="15" fontWeight="800" fill={DARK_INDIGO}>
              {it}
            </text>
          </g>
        );
      })}

      {/* Összesítő sáv */}
      <rect x="65" y="134" width="390" height="30" rx="15" fill="#f8fafc" stroke={INDIGO} strokeWidth="1.5" />
      <text x="260" y="153" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_INDIGO}>
        Külső sorrend ({otherItems.length + 1} egység) × belső sorrend: {summary}
      </text>
    </svg>
  );
};

/**
 * 7. Nem szomszédos elemek: „résekbe ültetés” módszere.
 */
export const GapPlacement: React.FC<{
  fixedItems?: string[];
  summary?: string;
}> = ({
  fixedItems = ['F₁', 'F₂', 'F₃', 'F₄'],
  summary = '4! · V(5, 3) = 24 · 60 = 1440',
}) => {
  const n = fixedItems.length;
  const gapCount = n + 1;
  const step = 88;
  const startX = 260 - ((n - 1) * step) / 2;

  return (
    <svg
      viewBox="0 0 520 176"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Résekbe ültetés: ${n} rögzített elem között ${gapCount} rés`}
    >
      <text x="260" y="20" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Résekbe ültetés: előbb a {n} többi elem ({n}!), majd a {gapCount} résbe a nem szomszédosak
      </text>

      {/* Rések (n+1 db) */}
      {Array.from({ length: gapCount }).map((_, i) => {
        const gx = startX - step / 2 + i * step;
        return (
          <g key={`g-${i}`}>
            <rect
              x={gx - 14}
              y={44}
              width={28}
              height={48}
              rx={7}
              fill="#fff1f2"
              stroke={ROSE}
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <text x={gx} y={73} textAnchor="middle" fontSize="12" fontWeight="800" fill={ROSE}>
              rés
            </text>
            <text x={gx} y={108} textAnchor="middle" fontSize="10" fill={ROSE} fontWeight="600">
              {i + 1}.
            </text>
          </g>
        );
      })}

      {/* Rögzített elemek */}
      {fixedItems.map((it, i) => {
        const x = startX + i * step;
        return (
          <g key={`f-${i}`}>
            <rect x={x - 22} y={48} width={44} height={40} rx={9} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
            <text x={x} y={73} textAnchor="middle" fontSize="14" fontWeight="800" fill={DARK_INDIGO}>
              {it}
            </text>
          </g>
        );
      })}

      <rect x="65" y="132" width="390" height="30" rx="15" fill={LILAC} stroke={PURPLE} strokeWidth="1.5" />
      <text x="260" y="151" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={DARK_PURPLE}>
        {summary}
      </text>
    </svg>
  );
};

/**
 * 8. Körasztal / körpermutáció: egy személy rögzítése, (n - 1)! sorrend.
 */
export const CircularTable: React.FC<{
  seats?: string[];
  captionText?: string;
}> = ({
  seats = ['A (fix)', 'B', 'C', 'D', 'E', 'F'],
  captionText = '6 fő körasztalnál: (6 − 1)! = 5! = 120',
}) => {
  const cx = 195;
  const cy = 104;
  const rTable = 44;
  const rSeat = 72;
  const n = seats.length;

  return (
    <svg
      viewBox="0 0 520 206"
      className="w-full max-w-[520px] h-auto"
      role="img"
      aria-label={`Körben ülés ábra: ${captionText}`}
    >
      {/* Asztal */}
      <circle cx={cx} cy={cy} r={rTable} fill={LILAC} stroke={PURPLE} strokeWidth="2" />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Körasztal
      </text>

      {/* Székek */}
      {seats.map((label, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const sx = cx + rSeat * Math.cos(angle);
        const sy = cy + rSeat * Math.sin(angle);
        const isFixed = i === 0;
        return (
          <g key={i}>
            <circle
              cx={sx}
              cy={sy}
              r={isFixed ? 20 : 16}
              fill={isFixed ? '#ffe4e6' : INDIGO_BG}
              stroke={isFixed ? ROSE : INDIGO}
              strokeWidth={isFixed ? 2.4 : 1.8}
            />
            <text
              x={sx}
              y={sy + 4}
              textAnchor="middle"
              fontSize={isFixed ? '10' : '12'}
              fontWeight="800"
              fill={isFixed ? ROSE : DARK_INDIGO}
            >
              {isFixed ? 'A fix' : label}
            </text>
          </g>
        );
      })}

      {/* Magyarázó doboz jobbra */}
      <rect x="305" y="34" width="200" height="138" rx="12" fill="#f8fafc" stroke={GRID} strokeWidth="1.6" />
      <text x="405" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_PURPLE}>
        Miért (n − 1)!?
      </text>
      <text x="320" y="82" fontSize="11" fill={SLATE}>
        • A kör elforgatásával n
      </text>
      <text x="328" y="97" fontSize="11" fill={SLATE}>
        lineáris sorrend egybeesik.
      </text>
      <text x="320" y="118" fontSize="11" fill={SLATE}>
        • Rögzítjük A helyét, a többi
      </text>
      <text x="328" y="133" fontSize="11" fill={SLATE}>
        n − 1 főt sorba rendezzük.
      </text>
      <text x="405" y="158" textAnchor="middle" fontSize="12" fontWeight="800" fill={PURPLE}>
        {captionText}
      </text>
    </svg>
  );
};
