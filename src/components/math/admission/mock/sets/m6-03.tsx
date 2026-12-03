import type { MockExam } from '../types';
import { SKETCH_NOTE } from '../figures';

/** 6. osztályosok – 3. próbafelvételi. Szerkezet: BLUEPRINT.md, M6 (1–10). */

const INK = '#334155';
const GRID = '#cbd5e1';
const ACCENT = '#7c3aed';

/** Reggeli hőmérséklet oszlopdiagramja (negatív értékekkel is). */
function TempChart() {
  const data = [
    { label: 'H', value: -4 },
    { label: 'K', value: 2 },
    { label: 'Sze', value: -5 },
    { label: 'Cs', value: -1 },
    { label: 'P', value: 3 },
    { label: 'Szo', value: 5 },
    { label: 'V', value: 7 },
  ];
  const W = 440;
  const L = 46;
  const T = 24;
  const yMin = -6;
  const yMax = 8;
  const plotH = 252;
  const plotW = W - L - 12;
  const u = plotH / (yMax - yMin);
  const y = (v: number) => T + (yMax - v) * u;
  const bw = plotW / data.length;
  const ticks = Array.from({ length: yMax - yMin + 1 }, (_, i) => yMin + i);
  return (
    <svg viewBox={`0 0 ${W} ${T + plotH + 30}`} className="w-full h-auto" role="img" aria-label="reggeli hőmérséklet oszlopdiagramja">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={L + plotW} y1={y(t)} y2={y(t)} stroke={t === 0 ? INK : GRID} strokeWidth={t === 0 ? 1.6 : 1} />
          <text x={L - 6} y={y(t) + 4.5} fontSize="13" textAnchor="end" fill={INK}>
            {String(t).replace("-", "−")}
          </text>
        </g>
      ))}
      {data.map((d, i) => (
        <g key={d.label}>
          <rect
            x={L + i * bw + bw * 0.2}
            y={Math.min(y(d.value), y(0))}
            width={bw * 0.6}
            height={Math.abs(y(d.value) - y(0))}
            fill={d.value < 0 ? '#93c5fd' : '#fca5a5'}
            stroke={d.value < 0 ? '#2563eb' : '#dc2626'}
          />
          <text x={L + i * bw + bw / 2} y={y(yMin) + 20} fontSize="14" textAnchor="middle" fill={INK} fontWeight="bold">
            {d.label}
          </text>
        </g>
      ))}
      <line x1={L} x2={L} y1={T - 8} y2={y(yMin)} stroke={INK} />
      <text x={L - 34} y={T - 10} fontSize="13" fill={INK} fontWeight="bold">
        °C
      </text>
    </svg>
  );
}

/** Négyzetrács két sokszöggel (A: csak rácsvonalak mentén, B: ferde oldalú háromszög). */
function GridShapes() {
  const u = 26;
  const xMin = -1;
  const xMax = 15;
  const yMin = -1;
  const yMax = 6;
  const X = (x: number) => (x - xMin) * u;
  const Y = (y: number) => (yMax - y) * u;
  const A = [[0, 0], [5, 0], [5, 3], [3, 3], [3, 5], [1, 5], [1, 3], [0, 3]];
  const B = [[8, 0], [14, 2], [10, 5]];
  const pts = (p: number[][]) => p.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${(xMax - xMin) * u} ${(yMax - yMin) * u}`} className="w-full h-auto" role="img" aria-label="két sokszög négyzetrácson">
      {Array.from({ length: xMax - xMin + 1 }, (_, i) => (
        <line key={`v${i}`} x1={X(xMin + i)} x2={X(xMin + i)} y1={Y(yMax)} y2={Y(yMin)} stroke={GRID} />
      ))}
      {Array.from({ length: yMax - yMin + 1 }, (_, i) => (
        <line key={`h${i}`} x1={X(xMin)} x2={X(xMax)} y1={Y(yMin + i)} y2={Y(yMin + i)} stroke={GRID} />
      ))}
      <polygon points={pts(A)} fill="rgba(167,139,250,0.3)" stroke={ACCENT} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points={pts(B)} fill="rgba(251,191,36,0.3)" stroke="#d97706" strokeWidth="2.2" strokeLinejoin="round" />
      <text x={X(2.5)} y={Y(1.5) + 6} fontSize="18" fontWeight="bold" textAnchor="middle" fill={INK}>
        A
      </text>
      <text x={X(10.7)} y={Y(2.3) + 6} fontSize="18" fontWeight="bold" textAnchor="middle" fill={INK}>
        B
      </text>
    </svg>
  );
}

/** Kockaháló (dobókocka) + négy kis hálózat a feleletválasztáshoz. */
function CubeNets() {
  const s = 48;
  const main: { c: number; r: number; t: string; known: boolean }[] = [
    { c: 1, r: 0, t: '2', known: true },
    { c: 0, r: 1, t: '4', known: true },
    { c: 1, r: 1, t: '6', known: true },
    { c: 2, r: 1, t: 'D', known: false },
    { c: 3, r: 1, t: 'E', known: false },
    { c: 2, r: 2, t: 'F', known: false },
  ];
  const small: { label: string; cells: [number, number][] }[] = [
    { label: '(A)', cells: [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]] },
    { label: '(B)', cells: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]] },
    { label: '(C)', cells: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]] },
    { label: '(D)', cells: [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]] },
  ];
  const q = 22;
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${4 * s + 20} ${3 * s + 20}`} className="w-full h-auto max-w-[260px] mx-auto" role="img" aria-label="dobókocka hálója">
        {main.map((m) => (
          <g key={m.t}>
            <rect x={10 + m.c * s} y={10 + m.r * s} width={s} height={s} fill={m.known ? '#ede9fe' : '#ffffff'} stroke={INK} strokeWidth="1.8" />
            <text x={10 + m.c * s + s / 2} y={10 + m.r * s + s / 2 + 7} fontSize="20" fontWeight="bold" textAnchor="middle" fill={m.known ? ACCENT : INK}>
              {m.t}
            </text>
          </g>
        ))}
      </svg>
      <svg viewBox="0 0 470 100" className="w-full h-auto" role="img" aria-label="négy hálózat: A, B, C, D">
        {small.map((n, i) => (
          <g key={n.label} transform={`translate(${10 + i * 118}, 6)`}>
            {n.cells.map(([c, r]) => (
              <rect key={`${c}-${r}`} x={c * q} y={r * q} width={q} height={q} fill="#f1f5f9" stroke={INK} strokeWidth="1.4" />
            ))}
            <text x={0} y={3 * q + 20} fontSize="14" fontWeight="bold" fill={INK}>
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export const m6_03: MockExam = {
  id: 'm6-03',
  examType: '6-osztaly',
  index: 3,
  tasks: [
    {
      badge: 'Műveletek',
      topic: 2,
      intro: 'Végezd el a műveleteket! Az eredményt egész számként, közönséges törtként vagy tizedestörtként is megadhatod.',
      items: [
        { id: 'a', prompt: '$-7 + 12 - (-3) =$', points: 1, answer: { kind: 'number', value: 8 }, explain: '$-7+12+3=8$' },
        { id: 'b', prompt: '$36 : (2 + 7) \\cdot 5 - 4 =$', points: 1, answer: { kind: 'number', value: 16 }, explain: 'Először a zárójel: $36:9=4$, majd $4\\cdot5=20$, végül $20-4=16$.' },
        { id: 'c', prompt: '$\\dfrac{2}{3} + \\dfrac{3}{4} =$', points: 1, answer: { kind: 'number', value: 17 / 12 }, explain: '$\\frac{8}{12}+\\frac{9}{12}=\\frac{17}{12}=1\\frac{5}{12}$' },
        { id: 'd', prompt: '$1{,}25 + 3{,}8 : 4 =$', points: 1, answer: { kind: 'number', value: 2.2 }, explain: 'Az osztás az első: $3{,}8:4=0{,}95$, és $1{,}25+0{,}95=2{,}2$.' },
        { id: 'e', prompt: '$\\dfrac{5}{6} \\cdot \\dfrac{9}{10} : 3 =$', points: 1, answer: { kind: 'number', value: 0.25 }, explain: '$\\frac{5\\cdot9}{6\\cdot10}=\\frac{45}{60}=\\frac{3}{4}$, és $\\frac{3}{4}:3=\\frac{1}{4}$.' },
      ],
    },
    {
      badge: 'Diagram',
      topic: 11,
      intro: 'Egy hegyi turistaházban egy héten át minden reggel 7 órakor leolvasták a hőmérőt. A mért értékeket (°C-ban) az oszlopdiagram mutatja.',
      figure: <TempChart />,
      items: [
        {
          id: 'a',
          prompt: 'Melyik napon volt a leghidegebb reggel?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) hétfőn', '(B) szerdán', '(C) csütörtökön', '(D) vasárnap'], correct: 1 },
          explain: 'A legkisebb érték a szerdai $-5\\ °\\text{C}$.',
        },
        { id: 'b', prompt: 'Hány fokkal volt melegebb vasárnap reggel, mint szerda reggel?', points: 1, suffix: '°C-kal', answer: { kind: 'number', value: 12 }, explain: '$7-(-5)=12$' },
        { id: 'c', prompt: 'Hány reggelen volt fagypont alatt a hőmérséklet?', points: 1, suffix: 'reggelen', answer: { kind: 'number', value: 3 }, explain: 'Hétfőn, szerdán és csütörtökön (negatív értékek).' },
        { id: 'd', prompt: 'Mennyi volt a hét reggeli hőmérsékleteinek átlaga?', points: 1, suffix: '°C', answer: { kind: 'number', value: 1 }, explain: '$\\frac{-4+2-5-1+3+5+7}{7}=\\frac{7}{7}=1$' },
        {
          id: 'e',
          prompt: 'Két egymást követő nap reggele között legfeljebb hány fokot változott a hőmérséklet?',
          points: 1,
          suffix: '°C-ot',
          answer: { kind: 'number', value: 7 },
          explain: 'A változások: 6, 7, 4, 4, 2, 2 fok – a legnagyobb a keddről szerdára bekövetkezett 7 fokos lehűlés.',
        },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Pótold a hiányzó mérőszámokat!',
      items: [
        { id: 'a', prompt: '$2\\ \\text{kg}\\ 35\\ \\text{dkg} = \\ldots\\ \\text{dkg}$', points: 1, suffix: 'dkg', answer: { kind: 'number', value: 235 }, explain: '$200+35=235$' },
        { id: 'b', prompt: '$\\dfrac{2}{3}$ óra $+\\ 35$ perc $= \\ldots$ perc', points: 1, suffix: 'perc', answer: { kind: 'number', value: 75 }, explain: '$\\frac{2}{3}$ óra $=40$ perc, $40+35=75$.' },
        { id: 'c', prompt: '$4\\ \\text{m}\\ 6\\ \\text{dm} - 85\\ \\text{cm} = \\ldots\\ \\text{cm}$', points: 1, suffix: 'cm', answer: { kind: 'number', value: 375 }, explain: '$460-85=375$' },
        { id: 'd', prompt: '$2{,}5\\ \\text{l} + 3\\ \\text{dl} = \\ldots\\ \\text{dl}$', points: 1, suffix: 'dl', answer: { kind: 'number', value: 28 }, explain: '$25+3=28$' },
        { id: 'e', prompt: '$6\\ \\text{m}^2 - 250\\ \\text{dm}^2 = \\ldots\\ \\text{dm}^2$', points: 1, suffix: 'dm²', answer: { kind: 'number', value: 350 }, explain: '$1\\ \\text{m}^2=100\\ \\text{dm}^2$, így $600-250=350$.' },
      ],
    },
    {
      badge: 'Biztos – lehetséges – lehetetlen',
      topic: 1,
      intro:
        'Egy dobozban 10 kártya van, rajtuk az **1, 2, 3, …, 10** számok, mindegyik egyszer. Bekötött szemmel, egyszerre kihúzunk közülük **3 kártyát**. Döntsd el az állításokról, hogy **biztos**, **lehetséges, de nem biztos**, vagy **lehetetlen**!',
      items: [
        {
          id: 'a',
          prompt: 'A kihúzott három szám összege 30.',
          points: 1,
          answer: { kind: 'choice', options: ['Biztos', 'Lehetséges, de nem biztos', 'Lehetetlen'], correct: 2 },
          explain: 'A legnagyobb összeg $10+9+8=27$, ez kevesebb 30-nál: lehetetlen.',
        },
        {
          id: 'b',
          prompt: 'A kihúzott három szám összege legalább 6.',
          points: 1,
          answer: { kind: 'choice', options: ['Biztos', 'Lehetséges, de nem biztos', 'Lehetetlen'], correct: 0 },
          explain: 'A legkisebb összeg $1+2+3=6$, ezért biztos.',
        },
        {
          id: 'c',
          prompt: 'A kihúzott számok között van páratlan.',
          points: 1,
          answer: { kind: 'choice', options: ['Biztos', 'Lehetséges, de nem biztos', 'Lehetetlen'], correct: 1 },
          explain: 'Lehet páratlan köztük, de az is lehet, hogy például a 2-t, 4-et és 6-ot húzzuk: lehetséges, de nem biztos.',
        },
        {
          id: 'd',
          prompt: 'A kihúzott három szám összege 12.',
          points: 1,
          answer: { kind: 'choice', options: ['Biztos', 'Lehetséges, de nem biztos', 'Lehetetlen'], correct: 1 },
          explain: 'Például $1+2+9=12$, de $1+2+3=6$ is kijöhet: lehetséges, de nem biztos.',
        },
        {
          id: 'e',
          prompt: 'A kihúzott számok közül kiválasztható kettő, amelyek különbsége páros.',
          points: 1,
          answer: { kind: 'choice', options: ['Biztos', 'Lehetséges, de nem biztos', 'Lehetetlen'], correct: 0 },
          explain: 'Három szám közül kettő biztosan azonos paritású (mindkettő páros vagy mindkettő páratlan), és két ilyen szám különbsége páros: biztos.',
        },
      ],
    },
    {
      badge: 'Számjegyes feltételek',
      topic: 3,
      intro:
        'A **2370** olyan négyjegyű szám, amelyre igaz, hogy\n\n- minden számjegye különböző,\n- számjegyeinek összege 12,\n- osztható 5-tel.\n\nA következő kérdések is ilyen tulajdonságú négyjegyű számokra vonatkoznak.',
      items: [
        { id: 'a', prompt: 'Melyik a **legnagyobb** ilyen szám?', points: 1, answer: { kind: 'number', value: 9210 }, explain: 'Az ezresek helyére 9 kerül, a maradék 3-at 2 + 1 + 0 adja, és a 0 a végére: 9210.' },
        { id: 'b', prompt: 'Melyik a **legkisebb** ilyen szám?', points: 1, answer: { kind: 'number', value: 1065 }, explain: 'Az 1-es kezdés után 0 jön, a maradék 11-et két különböző számjegy adja, az utolsó 0 vagy 5 lehet: 1065.' },
        {
          id: 'c',
          prompt:
            'Sorold fel az összes ilyen számot, amelynek számjegyei **balról jobbra csökkennek**, és az ezresek helyén **páros** számjegy áll! (Hibás számért pontlevonás jár.)',
          points: 3,
          answer: { kind: 'set', values: [6420, 6510, 8310] },
          explain:
            'Csökkenő számjegyeknél az utolsó a legkisebb, ezért 0 (ha 5 lenne, a többi három számjegy 5-nél nagyobb volna, és az összeg jóval több lenne 12-nél). Az első három jegy összege 12: 6+4+2, 6+5+1, 8+3+1 (a 4-gyel és 2-vel kezdődők nem adnak 12-t).',
        },
      ],
    },
    {
      badge: 'Rácssokszög',
      topic: 10,
      intro: 'A négyzetrácson két sokszöget rajzoltunk. Egy rácsnégyzet oldala **1 cm** hosszú.',
      figure: <GridShapes />,
      items: [
        { id: 'a', prompt: 'Hány centiméter az $A$ sokszög kerülete?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 20 }, explain: 'Az oldalak hossza körbe: $5+3+2+2+2+2+1+3=20$.' },
        { id: 'b', prompt: 'Hány $\\text{cm}^2$ az $A$ sokszög területe?', points: 1, suffix: 'cm²', answer: { kind: 'number', value: 19 }, explain: 'Alsó rész $5\\cdot3=15$, felső rész $2\\cdot2=4$, összesen 19.' },
        {
          id: 'c',
          prompt: 'Hány $\\text{cm}^2$ a $B$ háromszög területe?',
          points: 2,
          suffix: 'cm²',
          answer: { kind: 'number', value: 13 },
          explain: 'A köré rajzolt $6\\times5$-ös téglalap területe 30; ebből levonjuk a három derékszögű háromszöget: $6+6+5=17$. $30-17=13$.',
        },
        {
          id: 'd',
          prompt: 'Legalább hány rácsnégyzetet kell még az $A$ sokszöghöz hozzávenni, hogy téglalapot kapjunk?',
          points: 1,
          suffix: 'rácsnégyzetet',
          answer: { kind: 'number', value: 6 },
          explain: 'A legkisebb, $A$-t tartalmazó téglalap $5\\times5$-ös: $25-19=6$.',
        },
      ],
    },
    {
      badge: 'Pénzváltás',
      topic: 4,
      intro: 'Meseországban háromféle pénz van forgalomban: **tallér**, **garas** és **peták**. Az árfolyam:\n\n- 1 tallér = 4 garas,\n- 3 garas = 10 peták.',
      items: [
        { id: 'a', prompt: 'Hány petákot ér 6 garas?', points: 1, suffix: 'peták', answer: { kind: 'number', value: 20 }, explain: '6 garas kétszer 3 garas, tehát $2\\cdot10=20$ peták.' },
        { id: 'b', prompt: 'Hány petákot ér 3 tallér?', points: 1, suffix: 'peták', answer: { kind: 'number', value: 40 }, explain: '3 tallér $=12$ garas $=4\\cdot3$ garas, ez $4\\cdot10=40$ peták.' },
        {
          id: 'c',
          prompt:
            'Borinak **5 tallérja** és **7 garasa** van. Vesz egy mesekönyvet, amely **80 petákba** kerül. Hány garasa marad, ha a maradék pénzét garasra váltja? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'Bori pénze garasban: $5\\cdot4+7=27$ garas.\n\nEz petákban: 27 garas $=9\\cdot3$ garas $=9\\cdot10=90$ peták.\n\nA könyv után marad $90-80=10$ peták, ami **3 garas**.',
            rubric: [
              { text: 'Bori pénzét egy pénznembe váltja: 27 garas (vagy 90 peták)', points: 1 },
              { text: 'A könyv árát levonja: $90-80=10$ peták (vagy a könyv ára 24 garas, $27-24$)', points: 1 },
              { text: 'Helyes válasz: 3 garas marad', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Kockaháló',
      topic: 10,
      intro:
        'Egy dobókocka hálóját látod. A dobókockán bármely két szemközti lap pontjainak összege **7**. A hálón három lapra már ráírtuk a pontok számát, a többit betűvel jelöltük.',
      figure: <CubeNets />,
      items: [
        { id: 'a', prompt: 'Hány pont van az $F$ lapon?', points: 1, prefix: 'F =', answer: { kind: 'number', value: 5 }, explain: 'Összehajtás után $F$ a 2-es lappal szemben van: $7-2=5$.' },
        { id: 'b', prompt: 'Hány pont van az $E$ lapon?', points: 1, prefix: 'E =', answer: { kind: 'number', value: 1 }, explain: 'A négy egymás melletti lapból (4, 6, D, E) minden második kerül szembe: $E$ a 6-ossal szemben van, $7-6=1$.' },
        { id: 'c', prompt: 'Hány pont van a $D$ lapon?', points: 1, prefix: 'D =', answer: { kind: 'number', value: 3 }, explain: '$D$ a 4-essel szemben van: $7-4=3$.' },
        {
          id: 'd',
          prompt: 'Az összehajtott kockát úgy tesszük az asztalra, hogy a 6-os lapja legyen alul. Mennyi a négy oldalsó (nem alsó és nem felső) lapon lévő pontok összege?',
          points: 1,
          answer: { kind: 'number', value: 14 },
          explain: 'Az összes pont $1+2+\\ldots+6=21$; alul 6, felül 1 van, így $21-6-1=14$.',
        },
        {
          id: 'e',
          prompt: 'A kép alján látható négy hálózat közül melyikből **nem** hajtogatható kocka?',
          points: 1,
          answer: { kind: 'choice', options: ['(A)', '(B)', '(C)', '(D)'], correct: 2 },
          explain: 'A (C) hálóban négy négyzet egy $2\\times2$-es négyzetet alkot; ezek közül kettő összehajtáskor egymásra kerülne.',
        },
      ],
    },
    {
      badge: 'Helyezések tippekből',
      topic: 1,
      intro:
        'Öt barát – Ádám, Bence, Csongor, Dani és Ernő – futóversenyen indult, holtverseny nem volt. A rajt előtt három szurkoló megtippelte a teljes sorrendet:\n\n| | 1. | 2. | 3. | 4. | 5. |\n|---|---|---|---|---|---|\n| Juli tippje | Bence | Ádám | Dani | Ernő | Csongor |\n| Misi tippje | Ádám | Bence | Ernő | Csongor | Dani |\n| Panni tippje | Csongor | Ádám | Dani | Bence | Ernő |\n\nA verseny után kiderült, hogy **mindhárom szurkoló pontosan egy helyezést talált el**. Ki hányadik lett?',
      items: [
        { id: 'a', prompt: 'Ki lett az első?', points: 1, answer: { kind: 'text', accept: ['Bence'] }, explain: 'A teljes gondolatmenet az e) résznél olvasható. Sorrend: Bence, Dani, Ádám, Csongor, Ernő.' },
        { id: 'b', prompt: 'Ki lett a második?', points: 1, answer: { kind: 'text', accept: ['Dani'] }, explain: 'Lásd az e) rész magyarázatát: Dani lett a 2.' },
        { id: 'c', prompt: 'Ki lett a harmadik?', points: 1, answer: { kind: 'text', accept: ['Ádám', 'Adam'] }, explain: 'Lásd az e) rész magyarázatát: Ádám lett a 3.' },
        { id: 'd', prompt: 'Ki lett a negyedik?', points: 1, answer: { kind: 'text', accept: ['Csongor'] }, explain: 'Lásd az e) rész magyarázatát: Csongor lett a 4.' },
        {
          id: 'e',
          prompt: 'Ki lett az ötödik?',
          points: 1,
          answer: { kind: 'text', accept: ['Ernő', 'Erno', 'Ernö', 'Ernõ'] },
          explain:
            '**1. lépés.** Juli és Panni is Ádámot tippelte 2.-nak és Danit 3.-nak. Mindkettő nem lehet igaz (akkor nekik két találatuk lenne).\n\n**2. lépés: Ádám nem lett 2.** Ha az lett volna, Julinak és Panninak ez lenne az egyetlen találata, a többi tippjük mind rossz. Ekkor csak három sorrend marad: Ernő, Ádám, Bence, Csongor, Dani – vagy Ernő, Ádám, Csongor, Dani, Bence – vagy Dani, Ádám, Ernő, Csongor, Bence. Misinek ezekben 2, 0, illetve 2 találata lenne, nem 1.\n\n**3. lépés: Dani sem lett 3.** Ugyanígy végigpróbálva csak ezek maradnak: Ernő, Bence, Dani, Csongor, Ádám – vagy Ernő, Csongor, Dani, Ádám, Bence – vagy Ádám, Ernő, Dani, Csongor, Bence. Misinek ezekben 2, 0, illetve 2 találata lenne.\n\n**4. lépés.** Juli találata tehát Bence 1., Ernő 4. vagy Csongor 5.; Panni találata Csongor 1., Bence 4. vagy Ernő 5. Ugyanaz a fiú nem lehet két helyen, így három párosítás jöhet szóba: Bence 1. és Ernő 5.; Ernő 4. és Csongor 1.; Csongor 5. és Bence 4. Az utóbbi kettőben Misinek ismét 0 vagy 2 találata lesz.\n\n**5. lépés.** Marad: Bence 1., Ernő 5. Misi egyetlen találata csak Csongor 4. lehet. Ádám nem 2., ezért Ádám a 3., Dani a 2.\n\nSorrend: **Bence, Dani, Ádám, Csongor, Ernő**. (Ellenőrzés: Juli – Bence 1.; Misi – Csongor 4.; Panni – Ernő 5.)',
        },
      ],
    },
    {
      badge: 'Számsorozat',
      topic: 1,
      intro:
        'Egy számsorozat első tagját szabadon választjuk, minden további tagot pedig ezzel a szabállyal kapunk: **az előző tagot megszorozzuk 2-vel, majd az eredményből kivonunk 3-at.** Például ha az első tag 4, a sorozat: 4; 5; 7; 11; …',
      items: [
        { id: 'a', prompt: 'Az első tag 5. Mennyi a sorozat **5. tagja**?', points: 1, answer: { kind: 'number', value: 35 }, explain: '5; 7; 11; 19; **35**' },
        { id: 'b', prompt: 'Az első tag 2. Mennyi a sorozat **6. tagja**?', points: 1, answer: { kind: 'number', value: -29 }, explain: '2; 1; −1; −5; −13; **−29**' },
        { id: 'c', prompt: 'Egy ilyen sorozat **4. tagja −21**. Mennyi az első tagja?', points: 1, answer: { kind: 'number', value: 0 }, explain: 'Visszafelé: hozzáadunk 3-at, majd felezünk: $-21 \\to -9 \\to -3 \\to 0$.' },
        {
          id: 'd',
          prompt: 'Az első tag 5. Hányadik tag az első olyan, amely **1000-nél nagyobb**?',
          points: 1,
          suffix: '. tag',
          answer: { kind: 'number', value: 10 },
          explain: '5; 7; 11; 19; 35; 67; 131; 259; 515; **1027** – a 10. tag.',
        },
        {
          id: 'e',
          prompt: 'Mi legyen az első tag, hogy a sorozat **minden tagja ugyanaz** a szám legyen?',
          points: 1,
          answer: { kind: 'number', value: 3 },
          explain: 'Olyan szám kell, amelynek kétszeresénél 3-mal kisebb szám önmaga: $2\\cdot3-3=3$.',
        },
      ],
    },
  ],
};
