import type { MockExam } from '../types';
import { BarChart, CuboidSolid } from '../figures';

/** 4. osztályosok (8 évfolyamos gimnázium) – 1. próbafelvételi. Szerkezet: BLUEPRINT.md, M4 (1–10). */

const INK = '#334155';
const GRID = '#e2e8f0';
const ACCENT = '#7c3aed';

/** Számkártyák egy sorban. */
function NumberCards({ nums }: { nums: number[] }) {
  const w = 58;
  const gap = 6;
  const W = nums.length * (w + gap) + 4;
  return (
    <svg viewBox={`0 0 ${W} 48`} className="w-full h-auto" role="img" aria-label="számkártyák">
      {nums.map((n, i) => (
        <g key={n}>
          <rect x={2 + i * (w + gap)} y={4} width={w} height={38} rx={6} fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <text x={2 + i * (w + gap) + w / 2} y={29} fontSize="16" fontWeight="bold" textAnchor="middle" fill={INK}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Számpiramis: minden tégla a két alatta lévő összege. Az üres téglákban betű. */
function Pyramid() {
  const bw = 90;
  const bh = 40;
  const rows: string[][] = [['E'], ['D', '736'], ['B', '410', 'C'], ['125', 'A', '230', '96']];
  const W = 4 * bw + 20;
  return (
    <svg viewBox={`0 0 ${W} ${4 * bh + 20}`} className="w-full h-auto max-w-[400px] mx-auto" role="img" aria-label="számpiramis">
      {rows.map((row, r) =>
        row.map((t, i) => {
          const x = 10 + ((4 - row.length) * bw) / 2 + i * bw;
          const y = 10 + r * bh;
          const empty = /^[A-Z]$/.test(t);
          return (
            <g key={`${r}-${i}`}>
              <rect x={x} y={y} width={bw} height={bh} fill={empty ? '#ffffff' : '#ede9fe'} stroke={INK} strokeWidth="1.6" />
              <text x={x + bw / 2} y={y + bh / 2 + 6} fontSize="17" fontWeight="bold" textAnchor="middle" fill={empty ? ACCENT : INK}>
                {t}
              </text>
            </g>
          );
        }),
      )}
    </svg>
  );
}

const COLORS: Record<string, { fill: string; stroke: string; name: string }> = {
  P: { fill: '#fca5a5', stroke: '#dc2626', name: 'piros' },
  K: { fill: '#93c5fd', stroke: '#2563eb', name: 'kék' },
  S: { fill: '#fde68a', stroke: '#ca8a04', name: 'sárga' },
};

/** Példatorony: alulról felfelé K, P, K → „KPK”. */
function TowerExample() {
  const s = 44;
  const tower = ['K', 'P', 'K'];
  return (
    <svg viewBox="0 0 260 160" className="w-full h-auto max-w-[260px] mx-auto" role="img" aria-label="példa torony: alulról kék, piros, kék">
      {tower.map((c, i) => (
        <g key={i}>
          <rect x={30} y={150 - (i + 1) * s} width={s} height={s} rx={4} fill={COLORS[c].fill} stroke={COLORS[c].stroke} strokeWidth="2" />
          <text x={30 + s / 2} y={150 - i * s - s / 2 + 6} fontSize="16" fontWeight="bold" textAnchor="middle" fill={INK}>
            {c}
          </text>
        </g>
      ))}
      <line x1={10} x2={100} y1={150} y2={150} stroke={INK} strokeWidth="2" />
      <text x={115} y={70} fontSize="14" fill={INK}>
        Ennek a jele:
      </text>
      <text x={115} y={95} fontSize="20" fontWeight="bold" fill={ACCENT}>
        KPK
      </text>
      <text x={115} y={118} fontSize="12" fill={INK}>
        (alulról felfelé)
      </text>
    </svg>
  );
}

/** Gyöngysor első 12 gyöngye: 1 piros, 1 kék, 2 piros, 2 kék, 3 piros, 3 kék. */
function Beads() {
  const seq = 'PKPPKKPPPKKK'.split('');
  const dx = 34;
  const W = seq.length * dx + 60;
  return (
    <svg viewBox={`0 0 ${W} 74`} className="w-full h-auto" role="img" aria-label="gyöngysor első 12 gyöngye">
      <line x1={8} x2={W - 8} y1={30} y2={30} stroke="#94a3b8" strokeWidth="2" />
      {seq.map((c, i) => (
        <g key={i}>
          <circle cx={24 + i * dx} cy={30} r={13} fill={COLORS[c].fill} stroke={COLORS[c].stroke} strokeWidth="2" />
          <text x={24 + i * dx} y={35} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INK}>
            {c}
          </text>
          <text x={24 + i * dx} y={64} fontSize="10" textAnchor="middle" fill="#64748b">
            {i + 1}.
          </text>
        </g>
      ))}
      <text x={24 + seq.length * dx + 4} y={36} fontSize="18" fill={INK}>
        …
      </text>
    </svg>
  );
}

/** Kiskocka-építmény alaprajza (sorok hátulról előre) – a számok a torony magasságát adják. */
const PLAN = [
  [1, 3, 2],
  [1, 2, 0],
  [2, 1, 0],
];

function CubeBuilding() {
  const boxes = PLAN.flatMap((row, r) =>
    row.flatMap((h, c) => Array.from({ length: h }, (_, z) => ({ x: c, y: 2 - r, z, dx: 1, dy: 1, dz: 1 }))),
  );
  const s = 40;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
      <CuboidSolid boxes={boxes} unit={38} width={260} />
      <svg viewBox={`0 0 ${3 * s + 40} ${3 * s + 50}`} className="w-full h-auto max-w-[200px] mx-auto" role="img" aria-label="az építmény alaprajza számokkal">
        <text x={20 + 1.5 * s} y={14} fontSize="12" textAnchor="middle" fill={INK}>
          hátul
        </text>
        {PLAN.map((row, r) =>
          row.map((h, c) => (
            <g key={`${r}-${c}`}>
              <rect x={20 + c * s} y={22 + r * s} width={s} height={s} fill={h ? '#ede9fe' : '#ffffff'} stroke={INK} strokeWidth="1.5" />
              <text x={20 + c * s + s / 2} y={22 + r * s + s / 2 + 6} fontSize="17" fontWeight="bold" textAnchor="middle" fill={h ? ACCENT : '#94a3b8'}>
                {h}
              </text>
            </g>
          )),
        )}
        <text x={20 + 1.5 * s} y={3 * s + 42} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INK}>
          elöl
        </text>
      </svg>
    </div>
  );
}

/** Lépcsők négyzetrácson: az n. ábra n oszlopból áll, magasságuk 1, 2, …, n. */
function Stairs() {
  const u = 20;
  const cols = 15;
  const rows = 6;
  const starts = [1, 3, 6, 10];
  const base = 5;
  return (
    <svg viewBox={`0 0 ${cols * u} ${rows * u + 24}`} className="w-full h-auto" role="img" aria-label="lépcsők négyzetrácson: 1., 2., 3. és 4. ábra">
      {Array.from({ length: cols + 1 }, (_, i) => (
        <line key={`v${i}`} x1={i * u} x2={i * u} y1={0} y2={rows * u} stroke={GRID} />
      ))}
      {Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h${i}`} x1={0} x2={cols * u} y1={i * u} y2={i * u} stroke={GRID} />
      ))}
      {starts.map((x0, k) => {
        const n = k + 1;
        return (
          <g key={n}>
            {Array.from({ length: n }, (_, i) =>
              Array.from({ length: i + 1 }, (_, j) => (
                <rect key={`${i}-${j}`} x={(x0 + i) * u} y={(base - j) * u} width={u} height={u} fill="#a78bfa" stroke={ACCENT} strokeWidth="1.2" />
              )),
            )}
            <text x={(x0 + n / 2) * u} y={rows * u + 17} fontSize="12" fontWeight="bold" textAnchor="middle" fill={INK}>
              {n}. ábra
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export const m4_01: MockExam = {
  id: 'm4-01',
  examType: '8-osztaly',
  index: 1,
  tasks: [
    {
      badge: 'Kerekítés',
      topic: 3,
      intro: 'Mazsola, a kismalac kártyákra írta ezeket a számokat:',
      figure: <NumberCards nums={[3608, 3590, 3655, 3549, 3701, 3650, 3596]} />,
      items: [
        { id: 'a', prompt: 'Melyik a **legnagyobb** szám a kártyákon?', points: 1, answer: { kind: 'number', value: 3701 }, explain: 'Egyedül a 3701 kezdődik 37-tel, a többi 35-tel vagy 36-tal.' },
        {
          id: 'b',
          prompt: 'Sorold fel az összes olyan kártyán lévő számot, amelynek **százasokra kerekített** értéke **3600**! (Vigyázz, hibás számért pontlevonás jár!)',
          points: 3,
          answer: { kind: 'set', values: [3608, 3590, 3596] },
          explain: '3550-től 3649-ig kerekítünk 3600-ra: 3590, 3596, 3608. (A 3650 és a 3655 már 3700-ra kerekedik, a 3549 3500-ra.)',
        },
        {
          id: 'c',
          prompt: 'Melyik kártyán lévő szám van a **legközelebb** a 3600-hoz?',
          points: 1,
          answer: { kind: 'number', value: 3596 },
          explain: '3596 csak 4-gyel kisebb, 3608 viszont 8-cal nagyobb, a 3590 10-zel kisebb.',
        },
      ],
    },
    {
      badge: 'Számpiramis',
      topic: 3,
      intro: 'A számpiramisban minden téglába a közvetlenül alatta lévő két tégla számának **összege** kerül. Add meg a betűvel jelölt téglák számát!',
      figure: <Pyramid />,
      items: [
        { id: 'a', prompt: 'Mennyi az $A$?', prefix: 'A =', points: 1, answer: { kind: 'number', value: 180 }, explain: '$A+230=410$, így $A=410-230=180$.' },
        { id: 'b', prompt: 'Mennyi a $B$?', prefix: 'B =', points: 1, answer: { kind: 'number', value: 305 }, explain: '$125+180=305$' },
        { id: 'c', prompt: 'Mennyi a $C$?', prefix: 'C =', points: 1, answer: { kind: 'number', value: 326 }, explain: '$230+96=326$ (ellenőrzés: $410+326=736$ ✓)' },
        { id: 'd', prompt: 'Mennyi a $D$?', prefix: 'D =', points: 1, answer: { kind: 'number', value: 715 }, explain: '$305+410=715$' },
        { id: 'e', prompt: 'Mennyi az $E$ (a csúcs)?', prefix: 'E =', points: 1, answer: { kind: 'number', value: 1451 }, explain: '$715+736=1451$' },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Írd be a hiányzó mérőszámokat, illetve válaszd ki a megfelelő mértékegységet!',
      items: [
        { id: 'a', prompt: '4 m 8 cm = … cm', points: 1, suffix: 'cm', answer: { kind: 'number', value: 408 }, explain: '$400+8=408$ (vigyázz: 8 cm, nem 80 cm!)' },
        { id: 'b', prompt: '3 kg − 75 dkg = … dkg', points: 1, suffix: 'dkg', answer: { kind: 'number', value: 225 }, explain: '$3\\ \\text{kg}=300\\ \\text{dkg}$, $300-75=225$.' },
        { id: 'c', prompt: '2 óra 10 perc − 45 perc = … perc', points: 1, suffix: 'perc', answer: { kind: 'number', value: 85 }, explain: '2 óra 10 perc $=130$ perc, $130-45=85$.' },
        { id: 'd', prompt: '1 liter − 3 dl = … dl', points: 1, suffix: 'dl', answer: { kind: 'number', value: 7 }, explain: '$1\\ \\text{l}=10\\ \\text{dl}$, $10-3=7$.' },
        {
          id: 'e',
          prompt: 'Melyik mértékegység illik a mondatba? „Egy teli fürdőkádban körülbelül 150 … víz fér el.”',
          points: 1,
          answer: { kind: 'choice', options: ['(A) cl', '(B) dl', '(C) liter', '(D) hl'], correct: 2 },
          explain: '150 liter – egy vödörbe kb. 10 liter fér, a kádba kb. 15 vödörnyi.',
        },
      ],
    },
    {
      badge: 'Tornyok színezése',
      topic: 1,
      intro:
        'Pötyi három kockából tornyot épít: a kockákat egymás tetejére rakja. Piros (P), kék (K) és sárga (S) kockái vannak, mindegyik színből bőven. **Két egyforma színű kocka nem kerülhet közvetlenül egymásra.** A tornyot alulról felfelé olvasva betűkkel jelöljük, például így:',
      figure: <TowerExample />,
      items: [
        {
          id: 'a',
          prompt: 'Hány olyan torony van, amelyben **mindhárom szín** előfordul?',
          points: 1,
          suffix: 'torony',
          answer: { kind: 'number', value: 6 },
          explain: 'A három szín sorrendje: PKS, PSK, KPS, KSP, SPK, SKP – 6 torony.',
        },
        {
          id: 'b',
          prompt: 'Hány különböző tornyot építhet Pötyi összesen?',
          points: 1,
          suffix: 'tornyot',
          answer: { kind: 'number', value: 12 },
          explain: 'Alulra 3-féle szín kerülhet, a középsőre 2 (nem lehet ugyanaz), a felsőre is 2: $3\\cdot2\\cdot2=12$.',
        },
        {
          id: 'c',
          prompt:
            'Sorold fel betűkkel az összes olyan tornyot, amelynek a **legalsó kockája piros**, és van benne **sárga** kocka! A tornyokat vesszővel válaszd el. (Hibás toronyért pontlevonás jár.)',
          points: 3,
          answer: { kind: 'set', values: ['PKS', 'PSK', 'PSP'] },
          explain: 'Alul P, középen K vagy S. Ha középen K: csak PKS-ben van sárga. Ha középen S: PSK és PSP.',
        },
      ],
    },
    {
      badge: 'Oszlopdiagram',
      topic: 11,
      intro: 'A Mesevár könyvtárában feljegyezték, hogy a hét egyes napjain hány könyvet kölcsönöztek ki. Az adatokat az oszlopdiagram mutatja.',
      figure: (
        <BarChart
          yMax={50}
          yStep={5}
          yTitle="Könyvek"
          xTitle="A hét napjai"
          bars={[
            { label: 'hétfő', value: 25 },
            { label: 'kedd', value: 40 },
            { label: 'szerda', value: 35 },
            { label: 'csütörtök', value: 15 },
            { label: 'péntek', value: 45 },
          ]}
        />
      ),
      items: [
        {
          id: 'a',
          prompt: 'Melyik napon kölcsönözték ki a **legkevesebb** könyvet?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) hétfőn', '(B) kedden', '(C) csütörtökön', '(D) pénteken'], correct: 2 },
          explain: 'Csütörtökön csak 15 könyvet.',
        },
        { id: 'b', prompt: 'Hány könyvet kölcsönöztek ki szerdán?', points: 1, suffix: 'könyvet', answer: { kind: 'number', value: 35 } },
        { id: 'c', prompt: 'Hány könyvet kölcsönöztek ki összesen az öt nap alatt?', points: 1, suffix: 'könyvet', answer: { kind: 'number', value: 160 }, explain: '$25+40+35+15+45=160$' },
        { id: 'd', prompt: 'Hány könyvvel kölcsönöztek ki többet pénteken, mint hétfőn?', points: 1, suffix: 'könyvvel', answer: { kind: 'number', value: 20 }, explain: '$45-25=20$' },
        {
          id: 'e',
          prompt: 'Szombaton is nyitva volt a könyvtár. A hat nap alatt összesen **200** könyvet kölcsönöztek ki. Hány könyvet kölcsönöztek ki szombaton?',
          points: 1,
          suffix: 'könyvet',
          answer: { kind: 'number', value: 40 },
          explain: '$200-160=40$',
        },
      ],
    },
    {
      badge: 'Ki ért célba előbb?',
      topic: 1,
      intro:
        'Négy csiga – Bodza, Csipke, Lili és Málna – csigaversenyen vett részt. A célba érésről ezt tudjuk:\n\n- Bodza **6 perccel később** ért célba, mint Málna.\n- Csipke **2 perccel előbb** ért célba, mint Bodza.\n- Lili és Málna célba érése között **3 perc** telt el, és Lili **nem** lett első.\n\nAz egyszerre célba érés nem fordult elő.',
      items: [
        { id: 'a', prompt: 'Ki lett az első?', points: 1, answer: { kind: 'text', accept: ['Málna', 'Malna'] } },
        { id: 'b', prompt: 'Ki lett a második?', points: 1, answer: { kind: 'text', accept: ['Lili'] } },
        { id: 'c', prompt: 'Ki lett a harmadik?', points: 1, answer: { kind: 'text', accept: ['Csipke'] } },
        {
          id: 'd',
          prompt: 'Ki lett az utolsó?',
          points: 1,
          answer: { kind: 'text', accept: ['Bodza'] },
          explain: 'Ha Málna a 0. percben ér célba: Bodza 6., Csipke 4., Lili 3. percben (nem lehet 3 perccel Málna előtt, mert akkor ő lenne az első). Sorrend: Málna, Lili, Csipke, Bodza.',
        },
        {
          id: 'e',
          prompt: 'A győztes 12 perc alatt tette meg a távot. Hány perc alatt tette meg Csipke?',
          points: 1,
          suffix: 'perc alatt',
          answer: { kind: 'number', value: 16 },
          explain: 'Csipke 4 perccel később ért célba, mint Málna: $12+4=16$.',
        },
      ],
    },
    {
      badge: 'Gyöngysor',
      topic: 1,
      intro:
        'Pötyi gyöngysort fűz ezzel a szabállyal: **1 piros, 1 kék, 2 piros, 2 kék, 3 piros, 3 kék, 4 piros, 4 kék** … – minden csoport eggyel hosszabb, mint az előző azonos színű. Az ábrán az első 12 gyöngyöt látod.',
      figure: <Beads />,
      items: [
        {
          id: 'a',
          prompt: 'Milyen színű a **14.** gyöngy?',
          points: 1,
          answer: { kind: 'choice', options: ['piros', 'kék'], correct: 0 },
          explain: 'A 13–16. gyöngy a 4 pirosból álló csoport.',
        },
        {
          id: 'b',
          prompt: 'Hány gyöngy van a soron abban a pillanatban, amikor Pötyi befejezi a **4 kékből** álló csoportot?',
          points: 1,
          suffix: 'gyöngy',
          answer: { kind: 'number', value: 20 },
          explain: '$1+1+2+2+3+3+4+4=20$',
        },
        {
          id: 'c',
          prompt: 'Hány **kék** gyöngy van az első **30** gyöngy között?',
          points: 1,
          suffix: 'kék',
          answer: { kind: 'number', value: 15 },
          explain: 'Az 5 kékből álló csoport épp a 30. gyönggyel ér véget; kék: $1+2+3+4+5=15$.',
        },
        {
          id: 'd',
          prompt: 'Milyen színű a **40.** gyöngy?',
          points: 1,
          answer: { kind: 'choice', options: ['piros', 'kék'], correct: 1 },
          explain: 'A 31–36. gyöngy 6 piros, a 37–42. gyöngy 6 kék.',
        },
        {
          id: 'e',
          prompt: 'Pötyinek **30 piros** gyöngye van (kékből akármennyi). Hány **teljes piros csoportot** tud kirakni a szabály szerint?',
          points: 1,
          suffix: 'csoportot',
          answer: { kind: 'number', value: 7 },
          explain: '$1+2+3+4+5+6+7=28$ piros elég, de a 8 pirosból álló csoporthoz már $28+8=36$ kellene.',
        },
      ],
    },
    {
      badge: 'Kiskocka-építmény',
      topic: 10,
      intro:
        'Bogi egyforma kiskockákból építményt rakott az asztalra. Balra az építményt látod, jobbra az alaprajzát: minden mezőbe beírtuk, **hány kiskocka van ott egymás tetején**. (Az építményben nincs lyuk, minden kocka alatt kocka vagy az asztal van.)',
      figure: <CubeBuilding />,
      items: [
        { id: 'a', prompt: 'Hány kiskockából áll az építmény?', points: 1, suffix: 'kiskockából', answer: { kind: 'number', value: 12 }, explain: '$1+3+2+1+2+0+2+1+0=12$' },
        { id: 'b', prompt: 'Hány olyan mező van, ahol **legalább 2** kiskocka áll egymáson?', points: 1, suffix: 'mező', answer: { kind: 'number', value: 4 }, explain: 'A 3-as és a három 2-es mező: 4.' },
        {
          id: 'c',
          prompt: 'Hány kiskocka **nem érinti** az asztalt?',
          points: 1,
          suffix: 'kiskocka',
          answer: { kind: 'number', value: 5 },
          explain: '7 mezőn áll kocka, mindegyiken a legalsó érinti az asztalt: $12-7=5$.',
        },
        {
          id: 'd',
          prompt: 'Ha az építményt **elölről** nézzük, hány kis négyzetet látunk?',
          points: 1,
          suffix: 'négyzetet',
          answer: { kind: 'number', value: 7 },
          explain: 'Minden oszlopban a legmagasabb tornyot látjuk: bal oszlop 2, középső 3, jobb 2 – összesen 7.',
        },
        {
          id: 'e',
          prompt: 'Legalább hány kiskockát kell még hozzátenni, hogy egy $3\\times3\\times3$-as tömör kockát kapjunk?',
          points: 1,
          suffix: 'kiskockát',
          answer: { kind: 'number', value: 15 },
          explain: 'A nagy kockában $3\\cdot3\\cdot3=27$ kiskocka van: $27-12=15$.',
        },
      ],
    },
    {
      badge: 'Vásárlás',
      topic: 4,
      intro:
        'Apa a két gyerekével, Bencével és Zsófival elmegy a vidámparkba. A belépőjegy **600 Ft** fejenként, egy körhintázás **250 Ft**, egy vattacukor **350 Ft**.',
      items: [
        { id: 'a', prompt: 'Mennyit fizetnek összesen a belépőjegyekért?', points: 1, suffix: 'Ft', answer: { kind: 'number', value: 1800 }, explain: 'Hárman vannak: $3\\cdot600=1800$.' },
        { id: 'b', prompt: 'Bence is, Zsófi is **3-szor** ül körhintára. Mennyibe kerül ez összesen?', points: 1, suffix: 'Ft', answer: { kind: 'number', value: 1500 }, explain: '6 körhintázás: $6\\cdot250=1500$.' },
        {
          id: 'c',
          prompt:
            'Apának **5000 Ft**-ja volt. Kifizette a belépőket és a 6 körhintázást, a maradék pénzéből pedig a lehető legtöbb vattacukrot vette. Hány vattacukrot vett, és hány forintja maradt? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'A belépők és a körhinta: $1800+1500=3300$ Ft.\n\nMaradt: $5000-3300=1700$ Ft.\n\n4 vattacukor $4\\cdot350=1400$ Ft, 5 vattacukor már $1750$ Ft lenne – az túl sok.\n\nApa **4 vattacukrot** vett, és $1700-1400=$ **300 Ft**-ja maradt.',
            rubric: [
              { text: 'A vattacukorra maradt pénz kiszámítása: 1700 Ft', points: 1 },
              { text: 'Indoklás, hogy 4 vattacukor (1400 Ft) még belefér, 5 (1750 Ft) már nem', points: 1 },
              { text: 'Helyes válasz: 4 vattacukor és 300 Ft maradt', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Szabálykeresés',
      topic: 1,
      intro:
        'Bogi négyzetrácsra lépcsőket rajzol. Egy rácsnégyzet oldala **1 cm**. Az ábrákon az első négy lépcső látható, a táblázatban pedig az adataik.\n\n| Ábra | 1. | 2. | 3. | 4. |\n|---|---|---|---|---|\n| Négyzetek száma | 1 | 3 | 6 | 10 |\n| Kerület (cm) | 4 | 8 | 12 | 16 |\n\nA lépcsők ugyanígy folytatódnak: minden ábrán eggyel több oszlop van, és az új oszlop eggyel magasabb az előzőnél.',
      figure: <Stairs />,
      items: [
        { id: 'a', prompt: 'Hány négyzetből áll az **5.** ábra?', points: 1, suffix: 'négyzetből', answer: { kind: 'number', value: 15 }, explain: '$10+5=15$ (minden ábrán annyi négyzettel több van, ahányadik ábra).' },
        { id: 'b', prompt: 'Hány cm a **6.** ábra kerülete?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 24 }, explain: 'A kerület mindig 4-szerese az ábra sorszámának: $4\\cdot6=24$.' },
        { id: 'c', prompt: 'Hányadik ábra kerülete **48 cm**?', points: 1, suffix: '. ábra', answer: { kind: 'number', value: 12 }, explain: '$48:4=12$' },
        { id: 'd', prompt: 'Hány négyzetből áll a **10.** ábra?', points: 1, suffix: 'négyzetből', answer: { kind: 'number', value: 55 }, explain: '$1+2+3+\\ldots+10=55$' },
        {
          id: 'e',
          prompt: 'Hányadik az **első** olyan ábra, amelyhez **100-nál több** négyzet kell?',
          points: 1,
          suffix: '. ábra',
          answer: { kind: 'number', value: 14 },
          explain: 'A 13. ábra $1+2+\\ldots+13=91$ négyzetből áll, a 14. ábra $91+14=105$ négyzetből.',
        },
      ],
    },
  ],
};
