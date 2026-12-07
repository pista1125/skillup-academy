import type { ReactElement } from 'react';

const C = {
  bg: '#f8fafc',
  card: '#ffffff',
  border: '#e2e8f0',
  ink: '#0f172a',
  muted: '#64748b',
  blue: '#2563eb',
  blueBg: '#eff6ff',
  blueBorder: '#93c5fd',
  green: '#059669',
  greenBg: '#ecfdf5',
  greenBorder: '#6ee7b7',
  amber: '#d97706',
  amberBg: '#fffbeb',
  amberBorder: '#fcd34d',
  red: '#dc2626',
  redBg: '#fef2f2',
  redBorder: '#fca5a5',
  violet: '#7c3aed',
  violetBg: '#f5f3ff',
  violetBorder: '#c4b5fd',
};

/** 1. Egytag és polinom felépítése: együttható, változó, kitevő, fokszám */
export function MonomialPolynomialFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Egytag és polinom felépítése: együttható, változók, kitevők és fokszám"
    >
      <rect x={4} y={4} width={552} height={212} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      {/* Felső sáv: Egytag elemzése */}
      <text x={24} y={28} fontSize={12} fontWeight={700} fill={C.muted}>
        EGYTAG FELÉPÍTÉSE
      </text>
      <rect x={20} y={38} width={520} height={74} rx={10} fill={C.card} stroke={C.border} />

      {/* −4 x³ y² */}
      <rect x={54} y={52} width={54} height={38} rx={7} fill={C.blueBg} stroke={C.blueBorder} strokeWidth={1.5} />
      <text x={81} y={78} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.blue}>
        −4
      </text>

      <rect x={118} y={52} width={44} height={38} rx={7} fill={C.greenBg} stroke={C.greenBorder} strokeWidth={1.5} />
      <text x={140} y={78} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.green}>
        x³
      </text>

      <rect x={170} y={52} width={44} height={38} rx={7} fill={C.amberBg} stroke={C.amberBorder} strokeWidth={1.5} />
      <text x={192} y={78} textAnchor="middle" fontSize={22} fontWeight={800} fill={C.amber}>
        y²
      </text>

      {/* Feliratok */}
      <text x={81} y={104} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.blue}>
        együttható
      </text>
      <text x={166} y={104} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.green}>
        változók és kitevők
      </text>

      {/* Fokszám doboz jobb oldalon */}
      <rect x={245} y={48} width={278} height={54} rx={8} fill={C.violetBg} stroke={C.violetBorder} />
      <text x={384} y={69} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.violet}>
        Az egytag fokszáma: 3 + 2 = 5
      </text>
      <text x={384} y={89} textAnchor="middle" fontSize={11.5} fill={C.ink}>
        (a változók kitevőinek összege; egy változónál maga a kitevő)
      </text>

      {/* Alsó sáv: Polinom (többtag) */}
      <text x={24} y={134} fontSize={12} fontWeight={700} fill={C.muted}>
        POLINOM (EGYVÁLTOZÓS, RENDEZETT ALAKBAN)
      </text>
      <rect x={20} y={144} width={520} height={60} rx={10} fill={C.card} stroke={C.border} />

      <text x={280} y={173} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.ink}>
        <tspan fill={C.blue}>3</tspan>
        <tspan fill={C.violet}>x⁴</tspan>
        <tspan fill={C.ink}> − 2x² + 5x </tspan>
        <tspan fill={C.amber}>− 7</tspan>
      </text>

      <text x={142} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.blue}>
        főegyüttható: 3
      </text>
      <text x={275} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.violet}>
        fokszám: 4 (legnagyobb kitevő)
      </text>
      <text x={428} y={194} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.amber}>
        konstans tag: −7
      </text>
    </svg>
  );
}

/** 2. Egynemű kifejezések csoportosítása színkóddal */
export function LikeTermsFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 210"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Egynemű kifejezések színkódolt csoportosítása és összevonása"
    >
      <rect x={4} y={4} width={552} height={202} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />
      <text x={280} y={28} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
        Egynemű tagok = azonos változó(k) azonos kitevővel
      </text>

      {/* Kiinduló kifejezés */}
      <rect x={32} y={40} width={72} height={34} rx={7} fill={C.blueBg} stroke={C.blueBorder} strokeWidth={1.5} />
      <text x={68} y={62} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.blue}>
        3x²
      </text>

      <rect x={114} y={40} width={72} height={34} rx={7} fill={C.greenBg} stroke={C.greenBorder} strokeWidth={1.5} />
      <text x={150} y={62} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.green}>
        − 5x
      </text>

      <rect x={196} y={40} width={64} height={34} rx={7} fill={C.amberBg} stroke={C.amberBorder} strokeWidth={1.5} />
      <text x={228} y={62} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.amber}>
        + 4
      </text>

      <rect x={270} y={40} width={72} height={34} rx={7} fill={C.blueBg} stroke={C.blueBorder} strokeWidth={1.5} />
      <text x={306} y={62} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.blue}>
        − x²
      </text>

      <rect x={352} y={40} width={72} height={34} rx={7} fill={C.greenBg} stroke={C.greenBorder} strokeWidth={1.5} />
      <text x={388} y={62} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.green}>
        + 7x
      </text>

      <rect x={434} y={40} width={64} height={34} rx={7} fill={C.amberBg} stroke={C.amberBorder} strokeWidth={1.5} />
      <text x={466} y={62} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.amber}>
        − 9
      </text>

      {/* Csoportosított dobozok */}
      <line x1={68} y1={74} x2={110} y2={98} stroke={C.blue} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={306} y1={74} x2={110} y2={98} stroke={C.blue} strokeWidth={1.5} strokeDasharray="4 3" />

      <line x1={150} y1={74} x2={280} y2={98} stroke={C.green} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={388} y1={74} x2={280} y2={98} stroke={C.green} strokeWidth={1.5} strokeDasharray="4 3" />

      <line x1={228} y1={74} x2={450} y2={98} stroke={C.amber} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={466} y1={74} x2={450} y2={98} stroke={C.amber} strokeWidth={1.5} strokeDasharray="4 3" />

      <rect x={28} y={98} width={164} height={46} rx={8} fill={C.blueBg} stroke={C.blueBorder} />
      <text x={110} y={117} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.blue}>
        x²-es tagok
      </text>
      <text x={110} y={135} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        (3 − 1)x² = 2x²
      </text>

      <rect x={204} y={98} width={152} height={46} rx={8} fill={C.greenBg} stroke={C.greenBorder} />
      <text x={280} y={117} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.green}>
        x-es tagok
      </text>
      <text x={280} y={135} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        (−5 + 7)x = +2x
      </text>

      <rect x={368} y={98} width={164} height={46} rx={8} fill={C.amberBg} stroke={C.amberBorder} />
      <text x={450} y={117} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.amber}>
        konstans tagok
      </text>
      <text x={450} y={135} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        4 − 9 = −5
      </text>

      {/* Végeredmény */}
      <rect x={145} y={158} width={270} height={36} rx={8} fill={C.card} stroke={C.ink} strokeWidth={1.5} />
      <text x={280} y={181} textAnchor="middle" fontSize={17} fontWeight={800} fill={C.ink}>
        <tspan fill={C.blue}>2x²</tspan>
        <tspan fill={C.green}> + 2x</tspan>
        <tspan fill={C.amber}> − 5</tspan>
      </text>
    </svg>
  );
}

/** 3. Zárójelfelbontás és előjel-fordítás: +(a − b) és −(a − b) */
export function BracketSignFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 190"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Zárójelfelbontás plusz és mínusz előjellel: a mínusz jel minden tag előjelét megfordítja"
    >
      <rect x={4} y={4} width={552} height={182} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      {/* Bal kártya: + előjel */}
      <rect x={20} y={20} width={250} height={150} rx={10} fill={C.card} stroke={C.greenBorder} strokeWidth={1.5} />
      <text x={145} y={44} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.green}>
        + előjel a zárójel előtt
      </text>
      <text x={145} y={76} textAnchor="middle" fontSize={20} fontWeight={800} fill={C.ink}>
        <tspan fill={C.green}>+</tspan>(a − b + c)
      </text>
      <text x={145} y={102} textAnchor="middle" fontSize={12} fill={C.muted}>
        minden előjel változatlan marad
      </text>
      <rect x={48} y={116} width={194} height={38} rx={7} fill={C.greenBg} stroke={C.greenBorder} />
      <text x={145} y={140} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.green}>
        = a − b + c
      </text>

      {/* Jobb kártya: − előjel */}
      <rect x={290} y={20} width={250} height={150} rx={10} fill={C.card} stroke={C.redBorder} strokeWidth={1.5} />
      <text x={415} y={44} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.red}>
        − előjel a zárójel előtt (= −1 · (...))
      </text>
      <text x={415} y={76} textAnchor="middle" fontSize={20} fontWeight={800} fill={C.ink}>
        <tspan fill={C.red}>−</tspan>(a − b + c)
      </text>

      {/* Ívek a mínusztól minden tagra */}
      <path d="M 358 58 Q 373 46 386 58" fill="none" stroke={C.red} strokeWidth={1.5} />
      <path d="M 358 58 Q 394 40 422 58" fill="none" stroke={C.red} strokeWidth={1.5} />
      <path d="M 358 58 Q 412 35 456 58" fill="none" stroke={C.red} strokeWidth={1.5} />

      <text x={415} y={102} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.red}>
        MINDEN tag előjele megfordul!
      </text>
      <rect x={318} y={116} width={194} height={38} rx={7} fill={C.redBg} stroke={C.redBorder} />
      <text x={415} y={140} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.red}>
        = −a + b − c
      </text>
    </svg>
  );
}

/** 4. Kéttag szorzása kéttaggal: területmodell / rács (a + b)(c + d) */
export function BinomialAreaFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Kéttag szorzása kéttaggal területmodellel: (a + b)(c + d) = ac + ad + bc + bd"
    >
      <rect x={4} y={4} width={552} height={212} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      {/* Felső méretek: c és d */}
      <text x={150} y={32} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.blue}>
        c
      </text>
      <text x={265} y={32} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.violet}>
        d
      </text>

      {/* Bal oldali méretek: a és b */}
      <text x={58} y={88} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.green}>
        a
      </text>
      <text x={58} y={158} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.amber}>
        b
      </text>

      {/* 4 rész-téglalap */}
      <rect x={76} y={42} width={148} height={82} fill={C.blueBg} stroke={C.blue} strokeWidth={1.8} />
      <text x={150} y={89} textAnchor="middle" fontSize={18} fontWeight={800} fill={C.blue}>
        ac
      </text>

      <rect x={224} y={42} width={82} height={82} fill={C.violetBg} stroke={C.violet} strokeWidth={1.8} />
      <text x={265} y={89} textAnchor="middle" fontSize={18} fontWeight={800} fill={C.violet}>
        ad
      </text>

      <rect x={76} y={124} width={148} height={60} fill={C.greenBg} stroke={C.green} strokeWidth={1.8} />
      <text x={150} y={160} textAnchor="middle" fontSize={18} fontWeight={800} fill={C.green}>
        bc
      </text>

      <rect x={224} y={124} width={82} height={60} fill={C.amberBg} stroke={C.amber} strokeWidth={1.8} />
      <text x={265} y={160} textAnchor="middle" fontSize={18} fontWeight={800} fill={C.amber}>
        bd
      </text>

      {/* Jobb oldali magyarázat */}
      <rect x={332} y={42} width={206} height={142} rx={10} fill={C.card} stroke={C.border} />
      <text x={435} y={68} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.muted}>
        MINDEN TAGOT MINDENNEL
      </text>
      <text x={435} y={96} textAnchor="middle" fontSize={16} fontWeight={800} fill={C.ink}>
        (a + b)(c + d) =
      </text>
      <text x={435} y={124} textAnchor="middle" fontSize={16} fontWeight={800}>
        <tspan fill={C.blue}>ac</tspan>
        <tspan fill={C.ink}> + </tspan>
        <tspan fill={C.violet}>ad</tspan>
        <tspan fill={C.ink}> + </tspan>
        <tspan fill={C.green}>bc</tspan>
        <tspan fill={C.ink}> + </tspan>
        <tspan fill={C.amber}>bd</tspan>
      </text>
      <text x={435} y={154} textAnchor="middle" fontSize={11.5} fill={C.muted}>
        2 tag × 2 tag = 4 szorzattag
      </text>
      <text x={435} y={172} textAnchor="middle" fontSize={11.5} fill={C.muted}>
        (azután összevonjuk az egyneműeket)
      </text>
    </svg>
  );
}

/** 5. Helyettesítési érték negatív számnál: zárójel védelme */
export function SubstitutionNegativeFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 205"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Helyettesítési érték negatív számnál: zárójel használata x = −3 behelyettesítésekor"
    >
      <rect x={4} y={4} width={552} height={197} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      <text x={280} y={28} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        Behelyettesítés negatív számnál: x = −3 mindig zárójelben!
      </text>

      {/* Bal: Hibás vs Helyes x² − 2x */}
      <rect x={20} y={42} width={252} height={144} rx={10} fill={C.card} stroke={C.greenBorder} strokeWidth={1.5} />
      <text x={146} y={64} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.green}>
        Kifejezés: x² − 2x   (x = −3)
      </text>
      <text x={146} y={92} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
        (<tspan fill={C.blue}>−3</tspan>)² − 2 · (<tspan fill={C.blue}>−3</tspan>)
      </text>
      <text x={146} y={118} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
        = 9 − (−6) = 9 + 6
      </text>
      <rect x={76} y={134} width={140} height={36} rx={7} fill={C.greenBg} stroke={C.greenBorder} />
      <text x={146} y={158} textAnchor="middle" fontSize={17} fontWeight={800} fill={C.green}>
        = 15
      </text>

      {/* Jobb: −x² vs (−x)² csapda */}
      <rect x={288} y={42} width={252} height={144} rx={10} fill={C.card} stroke={C.redBorder} strokeWidth={1.5} />
      <text x={414} y={64} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.red}>
        Klasszikus csapda: −x² ≠ (−x)²
      </text>

      <rect x={304} y={76} width={220} height={44} rx={7} fill={C.redBg} stroke={C.redBorder} />
      <text x={414} y={95} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        −x² = −(−3)² = −9
      </text>
      <text x={414} y={112} textAnchor="middle" fontSize={11} fill={C.red}>
        a mínusz a négyzetre emelés ELŐTT áll
      </text>

      <rect x={304} y={128} width={220} height={44} rx={7} fill={C.blueBg} stroke={C.blueBorder} />
      <text x={414} y={147} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        (−x)² = (−(−3))² = 3² = 9
      </text>
      <text x={414} y={164} textAnchor="middle" fontSize={11} fill={C.blue}>
        a mínusz a négyzetre emelésen BELÜL van
      </text>
    </svg>
  );
}

/** 6. Képletátrendezés lépés-folyamata: Trapéz területe T = (a + c)/2 · m átrendezése a-ra (magyar derékszöggel!) */
export function TrapezoidFormulaFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Trapéz területképletének átrendezése az a alapra, magyar derékszög-jelöléssel a magasságnál"
    >
      <rect x={4} y={4} width={552} height={212} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      {/* Bal oldal: Trapéz ábra */}
      <polygon
        points="42,164 214,164 182,58 84,58"
        fill={C.blueBg}
        stroke={C.blue}
        strokeWidth={2}
      />
      {/* Magasság m */}
      <line x1={84} y1={58} x2={84} y2={164} stroke={C.red} strokeWidth={1.8} strokeDasharray="5 3" />

      {/* Magyar derékszög-jelölés (negyedkörív + pont) a (84, 164) csúcsnál jobbra felfelé */}
      <path d="M 84 146 A 18 18 0 0 1 102 164" fill="none" stroke={C.red} strokeWidth={1.5} />
      <circle cx={91} cy={157} r={2.2} fill={C.red} />

      {/* Feliratok */}
      <text x={133} y={49} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.blue}>
        c
      </text>
      <text x={128} y={184} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.violet}>
        a = ?
      </text>
      <text x={71} y={116} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.red}>
        m
      </text>
      <text x={136} y={120} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.blue}>
        T
      </text>

      {/* Jobb oldal: 3 lépéses folyamatábra */}
      <text x={392} y={26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.muted}>
        INVERZ MŰVELETEK KÍVÜLRŐL BEFELÉ
      </text>

      <rect x={256} y={36} width={274} height={32} rx={7} fill={C.card} stroke={C.border} />
      <text x={393} y={57} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        T = (a + c) · m / 2
      </text>

      <text x={393} y={82} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.blue}>
        ↓  szorzás 2-vel (tört eltüntetése)
      </text>

      <rect x={256} y={88} width={274} height={30} rx={7} fill={C.card} stroke={C.border} />
      <text x={393} y={108} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        2T = (a + c) · m
      </text>

      <text x={393} y={132} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.green}>
        ↓  osztás m-mel (m ≠ 0)
      </text>

      <rect x={256} y={138} width={274} height={30} rx={7} fill={C.card} stroke={C.border} />
      <text x={393} y={158} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        2T / m = a + c
      </text>

      <text x={393} y={180} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.violet}>
        ↓  kivonás c-vel
      </text>

      <rect x={256} y={185} width={274} height={24} rx={7} fill={C.violetBg} stroke={C.violetBorder} />
      <text x={393} y={202} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.violet}>
        a = 2T / m − c
      </text>
    </svg>
  );
}

/** 7. Fizikai képletek átrendezése: s = v₀t + ½at² és 1/R = 1/R₁ + 1/R₂ */
export function PhysicsFormulasFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 215"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Két fizikai képlet átrendezése: egyenletesen gyorsuló mozgás útja és párhuzamos ellenállások"
    >
      <rect x={4} y={4} width={552} height={207} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      {/* Bal kártya: Mozgásegyenlet */}
      <rect x={18} y={18} width={254} height={178} rx={10} fill={C.card} stroke={C.blueBorder} strokeWidth={1.5} />
      <text x={145} y={40} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.blue}>
        Gyorsuló mozgás: fejezzük ki a-t!
      </text>
      <text x={145} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
        s = v₀t + ½at²
      </text>
      <text x={145} y={90} textAnchor="middle" fontSize={11.5} fill={C.muted}>
        1. Vonjuk ki v₀t-t:
      </text>
      <text x={145} y={108} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
        s − v₀t = ½at²
      </text>
      <text x={145} y={130} textAnchor="middle" fontSize={11.5} fill={C.muted}>
        2. Szorozzunk 2-vel, osszunk t²-tel:
      </text>
      <rect x={36} y={142} width={218} height={38} rx={7} fill={C.blueBg} stroke={C.blueBorder} />
      <text x={145} y={166} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.blue}>
        a = 2(s − v₀t) / t²
      </text>

      {/* Jobb kártya: Párhuzamos ellenállás */}
      <rect x={288} y={18} width={254} height={178} rx={10} fill={C.card} stroke={C.amberBorder} strokeWidth={1.5} />
      <text x={415} y={40} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.amber}>
        Párhuzamos ellenállás: fejezzük ki R-t!
      </text>
      <text x={415} y={66} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
        1/R = 1/R₁ + 1/R₂
      </text>
      <text x={415} y={90} textAnchor="middle" fontSize={11.5} fill={C.muted}>
        1. Közös nevező a jobb oldalon:
      </text>
      <text x={415} y={108} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
        1/R = (R₂ + R₁) / (R₁R₂)
      </text>
      <text x={415} y={130} textAnchor="middle" fontSize={11.5} fill={C.muted}>
        2. Mindkét oldal reciproka:
      </text>
      <rect x={306} y={142} width={218} height={38} rx={7} fill={C.amberBg} stroke={C.amberBorder} />
      <text x={415} y={166} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.amber}>
        R = R₁R₂ / (R₁ + R₂)
      </text>
    </svg>
  );
}

/** 8. Polinomok egyenlősége: együtthatók összehasonlítása (EMELT) */
export function PolynomialEqualityFigure(): ReactElement {
  return (
    <svg
      viewBox="0 0 560 205"
      className="w-full max-w-[560px] mx-auto block"
      role="img"
      aria-label="Két polinom azonossága: az azonos fokú tagok együtthatói megegyeznek"
    >
      <rect x={4} y={4} width={552} height={197} rx={12} fill={C.bg} stroke={C.border} strokeWidth={1.5} />

      <text x={280} y={26} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
        Két polinom akkor és csak akkor egyenlő minden x-re, ha azonos fokú együtthatóik egyenlők
      </text>

      {/* Egyenlet */}
      <rect x={22} y={40} width={516} height={42} rx={8} fill={C.card} stroke={C.border} />
      <text x={280} y={67} textAnchor="middle" fontSize={16.5} fontWeight={700}>
        <tspan fill={C.blue}>(a − 1)</tspan>
        <tspan fill={C.ink}>x² + </tspan>
        <tspan fill={C.green}>(2b + 3)</tspan>
        <tspan fill={C.ink}>x + </tspan>
        <tspan fill={C.amber}>c</tspan>
        <tspan fill={C.ink}>  =  </tspan>
        <tspan fill={C.blue}>4</tspan>
        <tspan fill={C.ink}>x² </tspan>
        <tspan fill={C.green}>− 5</tspan>
        <tspan fill={C.ink}>x + </tspan>
        <tspan fill={C.amber}>2</tspan>
      </text>

      {/* 3 egyenlet kártya */}
      <rect x={22} y={102} width={162} height={82} rx={8} fill={C.blueBg} stroke={C.blueBorder} />
      <text x={103} y={124} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.blue}>
        x² együtthatója
      </text>
      <text x={103} y={147} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        a − 1 = 4
      </text>
      <text x={103} y={171} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.blue}>
        a = 5
      </text>

      <rect x={199} y={102} width={162} height={82} rx={8} fill={C.greenBg} stroke={C.greenBorder} />
      <text x={280} y={124} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.green}>
        x együtthatója
      </text>
      <text x={280} y={147} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        2b + 3 = −5
      </text>
      <text x={280} y={171} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.green}>
        b = −4
      </text>

      <rect x={376} y={102} width={162} height={82} rx={8} fill={C.amberBg} stroke={C.amberBorder} />
      <text x={457} y={124} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.amber}>
        konstans tag
      </text>
      <text x={457} y={147} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        c = 2
      </text>
      <text x={457} y={171} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.amber}>
        c = 2
      </text>
    </svg>
  );
}
