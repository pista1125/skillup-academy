/** 14.2 Hasáb és henger – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const SKY_BG = '#e0f2fe';
const SKY = '#0284c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne középponti pont.
 * (vx, vy): a derékszög csúcsa; (ax, ay) és (bx, by): a két merőleges szár egy-egy pontja.
 */
function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 13,
  color = SLATE,
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;

  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;

  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);

  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** 1. Téglatest (élek, lapátló, testátló) és kiterített testhálója. */
export function CuboidAndNetFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 235"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Téglatest élei, lapátlója, testátlója és kiterített testhálója"
    >
      {/* Bal panel: Téglatest */}
      <text x={115} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Téglatest (a, b, c)
      </text>

      {/* Hátsó élek (szaggatott) */}
      <line x1={76} y1={144} x2={76} y2={62} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={76} y1={144} x2={206} y2={144} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={38} y1={182} x2={76} y2={144} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />

      {/* Elülső és oldalsó lapok */}
      <polygon points="38,100 168,100 168,182 38,182" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={2} />
      <polygon points="168,100 206,62 206,144 168,182" fill={LILAC} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      <polygon points="38,100 76,62 206,62 168,100" fill={SKY_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />

      {/* Lapátló d (alaplap: (38,182) -> (206,144)) */}
      <line x1={38} y1={182} x2={206} y2={144} stroke={EMERALD} strokeWidth={2} strokeDasharray="5,3" />
      {/* Testátló D ((38,182) -> (206,62)) */}
      <line x1={38} y1={182} x2={206} y2={62} stroke={ROSE} strokeWidth={2.4} />

      {/* Magyar derékszög-jelölés a (206,144) csúcsnál a c él és d lapátló között */}
      {rightAngleMark(206, 144, 206, 62, 38, 182, 13, EMERALD)}

      {/* Feliratok */}
      <text x={103} y={199} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={196} y={172} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>b</text>
      <text x={218} y={107} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>c</text>
      <text x={135} y={168} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>d</text>
      <text x={112} y={118} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>D</text>

      <text x={115} y={220} textAnchor="middle" fontSize={11} fill={SLATE}>
        d² = a² + b²,  D² = a² + b² + c²
      </text>

      {/* Elválasztó vonal */}
      <line x1={250} y1={20} x2={250} y2={220} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4,4" />

      {/* Jobb panel: Testháló */}
      <text x={408} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Kiterített testháló (6 téglalap)
      </text>

      {/* Felső alap (ab): x=330..410, y=38..80 */}
      <rect x={330} y={38} width={80} height={42} fill={SKY_BG} stroke={INDIGO} strokeWidth={1.7} />
      <text x={370} y={63} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>a · b</text>

      {/* Középső sor (palást): b×c, a×c, b×c, a×c */}
      <rect x={282} y={80} width={48} height={64} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={306} y={116} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_PURPLE}>b · c</text>

      <rect x={330} y={80} width={80} height={64} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
      <text x={370} y={116} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>a · c</text>

      <rect x={410} y={80} width={48} height={64} fill={LILAC} stroke={PURPLE} strokeWidth={1.7} />
      <text x={434} y={116} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_PURPLE}>b · c</text>

      <rect x={458} y={80} width={80} height={64} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.7} />
      <text x={498} y={116} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>a · c</text>

      {/* Alsó alap (ab): x=330..410, y=144..186 */}
      <rect x={330} y={144} width={80} height={42} fill={SKY_BG} stroke={INDIGO} strokeWidth={1.7} />
      <text x={370} y={169} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_INDIGO}>a · b</text>

      {/* Magyar derékszög-jelölés a háló sarkán */}
      {rightAngleMark(330, 144, 410, 144, 330, 80, 10, INDIGO)}

      {/* Méretjelölések */}
      <text x={271} y={116} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>c</text>
      <text x={370} y={202} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={434} y={158} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>b</text>
      <text x={408} y={220} textAnchor="middle" fontSize={11} fill={SLATE}>
        A = 2(ab + bc + ac),   V = a · b · c
      </text>
    </svg>
  );
}

/** 2. Szabályos háromszög és szabályos hatszög alapú egyenes hasáb. */
export function RegularPrismsFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 230"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Szabályos háromszög alapú és szabályos hatszög alapú egyenes hasáb"
    >
      {/* Bal oldal: Szabályos háromszög alapú egyenes hasáb */}
      <text x={125} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Szabályos háromszög alapú hasáb
      </text>

      {/* Alaplap: (55,168), (195,168), (138,136) */}
      {/* Fedőlap: (55,68), (195,68), (138,36) */}
      <polygon points="55,168 195,168 138,136" fill={EMERALD_BG} fillOpacity={0.6} stroke={EMERALD} strokeWidth={1.6} strokeDasharray="4,3" />
      <line x1={138} y1={136} x2={138} y2={36} stroke={MUTED} strokeWidth={1.5} strokeDasharray="4,3" />

      {/* Palást előlap */}
      <polygon points="55,68 195,68 195,168 55,168" fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2} />
      {/* Fedőlap */}
      <polygon points="55,68 195,68 138,36" fill={EMERALD_BG} fillOpacity={0.85} stroke={EMERALD} strokeWidth={2} />

      {/* Magyar derékszög-jelölés az oldallap alján */}
      {rightAngleMark(195, 168, 55, 168, 195, 68, 12, INDIGO)}

      <text x={125} y={186} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>a</text>
      <text x={209} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>m</text>
      <text x={125} y={210} textAnchor="middle" fontSize={11} fill={SLATE}>
        T<tspan dy={3} fontSize={8.5}>a</tspan><tspan dy={-3}> = a²√3 / 4,   T</tspan><tspan dy={3} fontSize={8.5}>p</tspan><tspan dy={-3}> = 3am</tspan>
      </text>

      {/* Elválasztó */}
      <line x1={265} y1={20} x2={265} y2={215} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4,4" />

      {/* Jobb oldal: Szabályos hatszög alapú egyenes hasáb */}
      <text x={402} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Szabályos hatszög alapú hasáb
      </text>

      {/* Alap hatszög csúcsai (perspektívában):
          L(318,154), FL(358,176), FR(438,176), R(478,154), BR(438,132), BL(358,132) */}
      {/* Fedőlap: y - 92 ->
          L(318,62), FL(358,84), FR(438,84), R(478,62), BR(438,40), BL(358,40) */}

      {/* Hátsó függőleges élek és alap hátsó élei */}
      <polyline points="318,154 358,132 438,132 478,154" fill="none" stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={358} y1={132} x2={358} y2={40} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={438} y1={132} x2={438} y2={40} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4,3" />

      {/* Elülső 3 palástlap */}
      <polygon points="318,62 358,84 358,176 318,154" fill={LILAC} fillOpacity={0.75} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="358,84 438,84 438,176 358,176" fill={INDIGO_BG} fillOpacity={0.6} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="438,84 478,62 478,154 438,176" fill={LILAC} fillOpacity={0.75} stroke={PURPLE} strokeWidth={1.8} />

      {/* Fedőlap hatszög + 6 egyenlő oldalú háromszög jelölése */}
      <polygon points="318,62 358,84 438,84 478,62 438,40 358,40" fill={AMBER_BG} fillOpacity={0.85} stroke={AMBER} strokeWidth={2} />
      <line x1={318} y1={62} x2={478} y2={62} stroke={AMBER} strokeWidth={1} strokeDasharray="3,2" />
      <line x1={358} y1={40} x2={438} y2={84} stroke={AMBER} strokeWidth={1} strokeDasharray="3,2" />
      <line x1={438} y1={40} x2={358} y2={84} stroke={AMBER} strokeWidth={1} strokeDasharray="3,2" />

      {/* Magyar derékszög-jelölés */}
      {rightAngleMark(438, 176, 358, 176, 438, 84, 11, PURPLE)}

      <text x={398} y={191} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_AMBER}>a</text>
      <text x={492} y={115} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>m</text>
      <text x={402} y={210} textAnchor="middle" fontSize={11} fill={SLATE}>
        T<tspan dy={3} fontSize={8.5}>a</tspan><tspan dy={-3}> = 6 · a²√3 / 4,   T</tspan><tspan dy={3} fontSize={8.5}>p</tspan><tspan dy={-3}> = 6am</tspan>
      </text>
    </svg>
  );
}

/** 3. Forgáshenger és kiterített testhálója (2 kör + palásttéglalap). */
export function CylinderAndNetFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 235"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Forgáshenger tengellyel, sugárral, magassággal és kiterített testhálójával"
    >
      {/* Bal panel: Forgáshenger */}
      <text x={110} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Egyenes körhenger
      </text>

      {/* Palást kitöltés */}
      <path d="M 55 62 L 55 168 A 55 16 0 0 0 165 168 L 165 62 Z" fill={INDIGO_BG} fillOpacity={0.55} />
      {/* Alapkör hátsó ív (szaggatott) */}
      <path d="M 55 168 A 55 16 0 0 1 165 168" fill="none" stroke={MUTED} strokeWidth={1.5} strokeDasharray="4,3" />
      {/* Alapkör elülső ív */}
      <path d="M 55 168 A 55 16 0 0 0 165 168" fill="none" stroke={INDIGO} strokeWidth={2} />
      {/* Alkotók */}
      <line x1={55} y1={62} x2={55} y2={168} stroke={INDIGO} strokeWidth={2} />
      <line x1={165} y1={62} x2={165} y2={168} stroke={INDIGO} strokeWidth={2} />
      {/* Fedőkör */}
      <ellipse cx={110} cy={62} rx={55} ry={16} fill={SKY_BG} stroke={INDIGO} strokeWidth={2} />

      {/* Tengely + sugár */}
      <line x1={110} y1={62} x2={110} y2={168} stroke={ROSE} strokeWidth={1.6} strokeDasharray="5,3" />
      <line x1={110} y1={168} x2={165} y2={168} stroke={EMERALD} strokeWidth={2.2} />
      <circle cx={110} cy={168} r={2.8} fill={ROSE} />
      <circle cx={110} cy={62} r={2.5} fill={INDIGO} />

      {/* Magyar derékszög-jelölés a tengely és sugár között */}
      {rightAngleMark(110, 168, 110, 62, 165, 168, 13, ROSE)}

      <text x={138} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>r</text>
      <text x={98} y={120} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>m</text>
      <text x={178} y={120} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>m</text>
      <text x={110} y={214} textAnchor="middle" fontSize={11} fill={SLATE}>
        V = r²πm
      </text>

      {/* Elválasztó */}
      <line x1={222} y1={20} x2={222} y2={220} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4,4" />

      {/* Jobb panel: Kiterített testháló */}
      <text x={392} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Kiterített hengerháló
      </text>

      {/* Felső alapkör */}
      <circle cx={392} cy={54} r={22} fill={SKY_BG} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={392} y1={54} x2={414} y2={54} stroke={EMERALD} strokeWidth={1.6} />
      <text x={403} y={50} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>r</text>

      {/* Palást téglalap: szélesség 2rπ (264..520), magasság m (76..158) */}
      <rect x={264} y={76} width={256} height={82} fill={LILAC} fillOpacity={0.75} stroke={PURPLE} strokeWidth={2} />
      {rightAngleMark(264, 158, 520, 158, 264, 76, 12, PURPLE)}

      <text x={392} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Palást: T<tspan dy={3} fontSize={9}>p</tspan><tspan dy={-3}> = 2rπ · m</tspan>
      </text>
      <text x={392} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2rπ (alapkör kerülete)
      </text>
      <text x={533} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>m</text>

      {/* Alsó alapkör */}
      <circle cx={392} cy={180} r={22} fill={SKY_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={392} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>r²π</text>

      <text x={392} y={220} textAnchor="middle" fontSize={11} fill={SLATE}>
        A = 2r²π + 2rπm = 2rπ(r + m)
      </text>
    </svg>
  );
}

/** 4. Üreges henger (cső) és folyadékszint-emelkedés bemerített testnél. */
export function HollowPipeAndWaterFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 230"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Üreges henger keresztmetszete és folyadékszint-emelkedés bemerített test hatására"
    >
      {/* Bal oldal: Üreges henger (cső) felülnézete és hossza */}
      <text x={130} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Üreges henger (cső) keresztmetszete
      </text>

      {/* Külső kör R=66, belső kör r=40 */}
      <circle cx={130} cy={114} r={66} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <circle cx={130} cy={114} r={40} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
      <circle cx={130} cy={114} r={2.6} fill={SLATE} />

      {/* R sugár jobbra */}
      <line x1={130} y1={114} x2={196} y2={114} stroke={INDIGO} strokeWidth={2} />
      <text x={176} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>R</text>

      {/* r sugár felfelé-balra */}
      <line x1={130} y1={114} x2={102} y2={86} stroke={ROSE} strokeWidth={2} />
      <text x={108} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>r</text>

      {/* Falvastagság jelölése alul */}
      <line x1={130} y1={154} x2={130} y2={180} stroke={EMERALD} strokeWidth={2.4} />
      <text x={148} y={171} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>d = R − r</text>

      <text x={130} y={205} textAnchor="middle" fontSize={11} fill={SLATE}>
        T<tspan dy={3} fontSize={8.5}>gyűrű</tspan><tspan dy={-3}> = (R² − r²)π</tspan>
      </text>
      <text x={130} y={222} textAnchor="middle" fontSize={11} fontWeight={600} fill={DARK_INDIGO}>
        V = (R² − r²)π · m
      </text>

      {/* Elválasztó */}
      <line x1={260} y1={20} x2={260} y2={220} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4,4" />

      {/* Jobb oldal: Folyadékszint-emelkedés */}
      <text x={412} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Folyadékszint-emelkedés (Arkhimédész)
      </text>

      {/* Edény falai */}
      <rect x={324} y={48} width={150} height={140} fill="none" stroke={SLATE} strokeWidth={2} />
      {/* Eredeti vízszint h0 */}
      <rect x={325} y={120} width={148} height={67} fill={SKY_BG} fillOpacity={0.85} />
      {/* Emelkedés Δh sáv */}
      <rect x={325} y={84} width={148} height={36} fill={EMERALD_BG} fillOpacity={0.75} />
      <line x1={325} y1={120} x2={473} y2={120} stroke={SKY} strokeWidth={1.5} strokeDasharray="5,3" />
      <line x1={325} y1={84} x2={473} y2={84} stroke={EMERALD} strokeWidth={2} />

      {/* Bemerített test (kocka) az alján */}
      <rect x={374} y={142} width={44} height={44} fill={AMBER_BG} stroke={AMBER} strokeWidth={2} />
      <text x={396} y={168} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        V<tspan dy={3} fontSize={8.5}>test</tspan>
      </text>

      {/* Jobb oldali magasságjelölések */}
      <line x1={486} y1={84} x2={486} y2={120} stroke={EMERALD} strokeWidth={2} />
      <line x1={481} y1={84} x2={491} y2={84} stroke={EMERALD} strokeWidth={1.6} />
      <line x1={481} y1={120} x2={491} y2={120} stroke={EMERALD} strokeWidth={1.6} />
      <text x={508} y={106} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>Δh</text>

      <line x1={486} y1={120} x2={486} y2={188} stroke={SKY} strokeWidth={1.6} />
      <line x1={481} y1={188} x2={491} y2={188} stroke={SKY} strokeWidth={1.6} />
      <text x={506} y={158} textAnchor="middle" fontSize={12} fontWeight={600} fill={SKY}>
        h<tspan dy={3} fontSize={8.5}>0</tspan>
      </text>

      {/* Magyar derékszög-jelölés az edény alján */}
      {rightAngleMark(324, 188, 474, 188, 324, 48, 11, SLATE)}

      <text x={412} y={214} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DARK_EMERALD}>
        T<tspan dy={3} fontSize={8.5}>edény</tspan><tspan dy={-3}> · Δh = V</tspan><tspan dy={3} fontSize={8.5}>test</tspan><tspan dy={-3}>   ⇒   Δh = V</tspan><tspan dy={3} fontSize={8.5}>test</tspan><tspan dy={-3}> / T</tspan><tspan dy={3} fontSize={8.5}>edény</tspan>
      </text>
    </svg>
  );
}

/** 5. Legrövidebb út a henger palástján (kiterítés a síkba). */
export function ShortestPathNetFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 220"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Legrövidebb út a henger palástján: a kiterített palásttéglalap átlója"
    >
      {/* Bal oldal: Henger spirális úttal */}
      <text x={98} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Út a henger palástján
      </text>
      <path d="M 52 56 L 52 164 A 46 13 0 0 0 144 164 L 144 56 Z" fill={INDIGO_BG} fillOpacity={0.5} />
      <ellipse cx={98} cy={56} rx={46} ry={13} fill={SKY_BG} stroke={INDIGO} strokeWidth={1.8} />
      <path d="M 52 164 A 46 13 0 0 1 144 164" fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      <path d="M 52 164 A 46 13 0 0 0 144 164" fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <line x1={52} y1={56} x2={52} y2={164} stroke={INDIGO} strokeWidth={1.8} />
      <line x1={144} y1={56} x2={144} y2={164} stroke={INDIGO} strokeWidth={1.8} />

      {/* Csavarvonal: elöl A(52,164) -> jobbra (144,110), hátul szaggatottan -> B(52,56) */}
      <path d="M 52 164 Q 106 146 144 110" fill="none" stroke={ROSE} strokeWidth={2.5} />
      <path d="M 144 110 Q 100 76 52 56" fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5,3" />
      <circle cx={52} cy={164} r={3.5} fill={ROSE} />
      <circle cx={52} cy={56} r={3.5} fill={ROSE} />
      <text x={40} y={168} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>A</text>
      <text x={40} y={60} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>B</text>
      <text x={156} y={114} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>m</text>

      {/* Nyíl jobbra: Kiterítés */}
      <line x1={182} y1={110} x2={228} y2={110} stroke={PURPLE} strokeWidth={2.2} />
      <polygon points="228,105 238,110 228,115" fill={PURPLE} />
      <text x={206} y={100} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>kiterítés</text>

      {/* Jobb oldal: Kiterített palásttéglalap */}
      <text x={392} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Kiterített palást: Pitagorasz-tétel
      </text>

      <rect x={256} y={56} width={268} height={108} fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
      {/* Átló A -> B' */}
      <line x1={256} y1={164} x2={524} y2={56} stroke={ROSE} strokeWidth={2.6} />
      <circle cx={256} cy={164} r={3.5} fill={ROSE} />
      <circle cx={524} cy={56} r={3.5} fill={ROSE} />

      {/* Magyar derékszög-jelölés a jobb alsó sarokban */}
      {rightAngleMark(524, 164, 256, 164, 524, 56, 14, PURPLE)}

      <text x={246} y={170} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>A</text>
      <text x={534} y={58} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>B</text>
      <text x={390} y={182} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        2rπ (1 körülfordulás)
      </text>
      <text x={538} y={114} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>m</text>
      <text x={378} y={102} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE} transform="rotate(-21.5 378 102)">
        s = √((2rπ)² + m²)
      </text>

      <text x={390} y={206} textAnchor="middle" fontSize={11} fill={SLATE}>
        n teljes körülfordulás esetén az alap: n · 2rπ
      </text>
    </svg>
  );
}

/** 6. Ferde hasáb (merőleges magasság m = b·sin α) és Cavalieri-elv. */
export function ObliquePrismCavalieriFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 225"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Ferde hasáb merőleges magassága és a Cavalieri-elv szemléltetése egyenes hasábbal"
    >
      {/* Bal oldal: Ferde hasáb */}
      <text x={145} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Ferde hasáb (m = b · sin α)
      </text>

      {/* Alapsík meghosszabbítása */}
      <line x1={38} y1={174} x2={266} y2={174} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4,3" />

      {/* Ferde hasáb előlap: (58,174), (178,174), (228,64), (108,64) */}
      <polygon points="58,174 178,174 228,64 108,64" fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      {/* Felső lap (paralelogramma) */}
      <polygon points="108,64 228,64 252,44 132,44" fill={SKY_BG} fillOpacity={0.8} stroke={INDIGO} strokeWidth={1.8} />
      {/* Jobb oldallap */}
      <polygon points="178,174 202,154 252,44 228,64" fill={LILAC} fillOpacity={0.7} stroke={INDIGO} strokeWidth={1.8} />

      {/* Merőleges magasság m: (228,64) -> (228,174) */}
      <line x1={228} y1={64} x2={228} y2={174} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5,3" />
      {rightAngleMark(228, 174, 178, 174, 228, 64, 13, ROSE)}

      {/* α hajlásszög íve a (178,174) csúcsnál */}
      <path d="M 198 174 A 20 20 0 0 0 186 156" fill="none" stroke={EMERALD} strokeWidth={2} />
      <text x={202} y={165} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>α</text>

      <text x={240} y={124} fontSize={13} fontWeight={700} fill={DARK_ROSE}>m</text>
      <text x={191} y={112} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={118} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        T<tspan dy={3} fontSize={8.5}>a</tspan>
      </text>

      {/* Középen egyenlőség */}
      <text x={294} y={122} textAnchor="middle" fontSize={20} fontWeight={700} fill={PURPLE}>=</text>
      <text x={294} y={140} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_PURPLE}>V egyenlő</text>

      {/* Jobb oldal: Azonos T_a és m egyenes hasáb + közös síkmetszet */}
      <text x={432} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Cavalieri-elv (azonos T<tspan dy={3} fontSize={9}>a</tspan><tspan dy={-3}> és m)</tspan>
      </text>

      <polygon points="348,64 468,64 468,174 348,174" fill={LILAC} fillOpacity={0.65} stroke={PURPLE} strokeWidth={2} />
      <polygon points="348,64 468,64 492,44 372,44" fill={SKY_BG} fillOpacity={0.8} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="468,64 492,44 492,154 468,174" fill={INDIGO_BG} fillOpacity={0.6} stroke={PURPLE} strokeWidth={1.8} />

      {/* Közös magasságú vízszintes metszetsáv mindkét testen */}
      <polygon points="83,119 203,119 227,99 107,99" fill={AMBER_BG} fillOpacity={0.75} stroke={AMBER} strokeWidth={1.5} />
      <polygon points="348,119 468,119 492,99 372,99" fill={AMBER_BG} fillOpacity={0.75} stroke={AMBER} strokeWidth={1.5} />

      {rightAngleMark(468, 174, 348, 174, 468, 64, 12, PURPLE)}
      <text x={505} y={114} fontSize={13} fontWeight={700} fill={DARK_ROSE}>m</text>
      <text x={408} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        T<tspan dy={3} fontSize={8.5}>a</tspan>
      </text>

      <text x={280} y={214} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        V = T<tspan dy={3} fontSize={8.5}>a</tspan><tspan dy={-3}> · m = T</tspan><tspan dy={3} fontSize={8.5}>a</tspan><tspan dy={-3}> · b · sin α   (soha nem T</tspan><tspan dy={3} fontSize={8.5}>a</tspan><tspan dy={-3}> · b!)</tspan>
      </text>
    </svg>
  );
}

/** 7. Hengerbe írt négyzet és szabályos hatszög alapú hasáb felülnézete. */
export function InscribedPrismTopViewFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Szabályos hatszög csúcsai (cx=398, cy=114, r=68)
  const hexPts = Array.from({ length: 6 }, (_, i) => {
    const ang = (i * Math.PI) / 3;
    return `${(398 + 68 * Math.cos(ang)).toFixed(1)},${(114 + 68 * Math.sin(ang)).toFixed(1)}`;
  }).join(' ');

  return (
    <svg
      viewBox="0 0 540 225"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Hengerbe írt négyzet és szabályos hatszög alapú hasáb felülnézete"
    >
      {/* Bal oldal: Hengerbe írt négyzet alapú hasáb */}
      <text x={135} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Hengerbe írt négyzet (felülnézet)
      </text>

      <circle cx={135} cy={114} r={68} fill={SKY_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      {/* Négyzet: félátló 68 -> oldal 68*sqrt(2) ≈ 96.17 -> féloldal 48.08 */}
      <rect x={87} y={66} width={96} height={96} fill={INDIGO_BG} fillOpacity={0.75} stroke={PURPLE} strokeWidth={2.2} />
      {/* Átló = 2r */}
      <line x1={87} y1={162} x2={183} y2={66} stroke={ROSE} strokeWidth={2} />
      <circle cx={135} cy={114} r={2.8} fill={ROSE} />

      {/* Magyar derékszög-jelölés a négyzet jobb alsó sarkában */}
      {rightAngleMark(183, 162, 87, 162, 183, 66, 12, PURPLE)}

      <text x={135} y={177} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>a</text>
      <text x={194} y={118} fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>a</text>
      <text x={125} y={106} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE} transform="rotate(-45 125 106)">
        d = 2r
      </text>

      <text x={135} y={208} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        a√2 = 2r  ⇒  a = r√2,   T<tspan dy={3} fontSize={8.5}>négyzet</tspan><tspan dy={-3}> = 2r²</tspan>
      </text>

      {/* Elválasztó */}
      <line x1={266} y1={20} x2={266} y2={215} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4,4" />

      {/* Jobb oldal: Hengerbe írt szabályos hatszög alapú hasáb */}
      <text x={398} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Hengerbe írt szabályos hatszög
      </text>

      <circle cx={398} cy={114} r={68} fill={SKY_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={2} />
      <polygon points={hexPts} fill={EMERALD_BG} fillOpacity={0.75} stroke={EMERALD} strokeWidth={2.2} />

      {/* Egy szabályos háromszög kiemelése */}
      <line x1={398} y1={114} x2={466} y2={114} stroke={ROSE} strokeWidth={2} />
      <line x1={398} y1={114} x2={432} y2={55} stroke={ROSE} strokeWidth={2} />
      <circle cx={398} cy={114} r={2.8} fill={ROSE} />

      <text x={432} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>r</text>
      <text x={407} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>r</text>
      <text x={459} y={82} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>a = r</text>
      <text x={425} y={102} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>60°</text>

      <text x={398} y={208} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
        a = r,   T<tspan dy={3} fontSize={8.5}>hatszög</tspan><tspan dy={-3}> = 3r²√3 / 2</tspan>
      </text>
    </svg>
  );
}

/** 8. Optimális konzervdoboz (m = 2r) és az A(r) felszínfüggvény minimuma. */
export function OptimalCanFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 560 225"
      className="w-full h-auto mx-auto block"
      style={{ maxWidth }}
      role="img"
      aria-label="Optimális konzervdoboz négyzetes tengelymetszettel (m = 2r) és a felszínfüggvény minimuma"
    >
      {/* Bal oldal: Optimális henger (m = 2r) */}
      <text x={115} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Optimális konzervdoboz (m = 2r)
      </text>

      {/* Palást és négyzetes tengelymetszet: szélesség 110 (60..170), magasság 110 (56..166) */}
      <path d="M 60 56 L 60 166 A 55 15 0 0 0 170 166 L 170 56 Z" fill={INDIGO_BG} fillOpacity={0.5} />
      <rect x={60} y={56} width={110} height={110} fill={AMBER_BG} fillOpacity={0.45} stroke={AMBER} strokeWidth={1.8} strokeDasharray="5,3" />
      <ellipse cx={115} cy={56} rx={55} ry={15} fill={SKY_BG} stroke={INDIGO} strokeWidth={2} />
      <path d="M 60 166 A 55 15 0 0 1 170 166" fill="none" stroke={MUTED} strokeWidth={1.3} strokeDasharray="4,3" />
      <path d="M 60 166 A 55 15 0 0 0 170 166" fill="none" stroke={INDIGO} strokeWidth={2} />
      <line x1={60} y1={56} x2={60} y2={166} stroke={INDIGO} strokeWidth={2} />
      <line x1={170} y1={56} x2={170} y2={166} stroke={INDIGO} strokeWidth={2} />

      {/* Magyar derékszög-jelölés a négyzetes tengelymetszet sarkában */}
      {rightAngleMark(170, 166, 60, 166, 170, 56, 12, AMBER)}

      <text x={115} y={115} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        Négyzetes
      </text>
      <text x={115} y={130} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        tengelymetszet
      </text>
      <text x={115} y={196} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>d = 2r</text>
      <text x={188} y={116} fontSize={12} fontWeight={700} fill={DARK_ROSE}>m = 2r</text>

      {/* Elválasztó */}
      <line x1={236} y1={20} x2={236} y2={215} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4,4" />

      {/* Jobb oldal: A(r) = 2πr² + 2V/r görbe */}
      <text x={398} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Felszín a sugár függvényében: A(r)
      </text>

      {/* Tengelyek */}
      <line x1={276} y1={182} x2={528} y2={182} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="528,178 536,182 528,186" fill={SLATE} />
      <line x1={276} y1={182} x2={276} y2={42} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="272,42 276,34 280,42" fill={SLATE} />
      <text x={534} y={196} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>r</text>
      <text x={264} y={44} textAnchor="end" fontSize={12} fontWeight={700} fill={SLATE}>A(r)</text>

      {/* A(r) görbe: meredeken esik r->0+, minimum (376,128), majd parabolikusan nő */}
      <path
        d="M 294 52 C 304 96, 334 128, 376 128 C 424 128, 468 96, 514 48"
        fill="none"
        stroke={PURPLE}
        strokeWidth={2.5}
      />

      {/* Minimumpont (376, 128) */}
      <line x1={376} y1={128} x2={376} y2={182} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4,3" />
      <line x1={334} y1={128} x2={418} y2={128} stroke={EMERALD} strokeWidth={1.8} />
      <circle cx={376} cy={128} r={4.5} fill={ROSE} />

      <text x={376} y={197} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        r<tspan dy={3} fontSize={8.5}>opt</tspan><tspan dy={-3}> = ∛(V / 2π)</tspan>
      </text>
      <text x={376} y={114} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        A&apos;(r) = 0  (minimum)
      </text>
      <text x={402} y={216} textAnchor="middle" fontSize={11} fill={SLATE}>
        A(r) = 2πr² + 2V/r   ⇒   m = 2r
      </text>
    </svg>
  );
}
