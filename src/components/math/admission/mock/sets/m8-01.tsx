import type { MockExam } from '../types';
import { BarChart, CoordPlane, CuboidSolid, SKETCH_NOTE } from '../figures';

/** 8. osztályosok – 1. próbafelvételi. Szerkezet: BLUEPRINT.md, M8 (1–10). */

function AngleFigure() {
  // AB = AC, BAC∠ = 40°; D az AC oldalon, BD = BC. (Arányos vázlat.)
  const A = [200, 40];
  const B = [110, 300];
  const C = [290, 300];
  const D = [251, 189];
  const p = (q: number[]) => q.join(',');
  return (
    <svg viewBox="0 0 400 330" className="w-full h-auto" role="img" aria-label="ABC háromszög a D ponttal">
      <polygon points={`${p(A)} ${p(B)} ${p(C)}`} fill="rgba(167,139,250,0.15)" stroke="#334155" strokeWidth="2" />
      <line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke="#7c3aed" strokeWidth="2" />
      {/* egyenlő szakaszok jelölése: AB = AC (két vonás), BD = BC (egy vonás) */}
      <g stroke="#334155" strokeWidth="1.6">
        <line x1="150" y1="167" x2="160" y2="171" />
        <line x1="147" y1="174" x2="157" y2="178" />
        <line x1="250" y1="167" x2="240" y2="171" />
        <line x1="253" y1="174" x2="243" y2="178" />
        <line x1="200" y1="294" x2="200" y2="306" />
        <line x1="174" y1="236" x2="184" y2="248" />
      </g>
      <path d="M 186 72 A 34 34 0 0 0 214 72" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
      <text x="200" y="98" fontSize="13" textAnchor="middle" fill="#7c3aed" fontWeight="bold">
        40°
      </text>
      <text x="200" y="30" fontSize="15" textAnchor="middle" fontWeight="bold" fill="#334155">A</text>
      <text x="96" y="316" fontSize="15" fontWeight="bold" fill="#334155">B</text>
      <text x="294" y="316" fontSize="15" fontWeight="bold" fill="#334155">C</text>
      <text x="259" y="186" fontSize="15" fontWeight="bold" fill="#334155">D</text>
    </svg>
  );
}

export const m8_01: MockExam = {
  id: 'm8-01',
  examType: '9-osztaly',
  index: 1,
  tasks: [
    {
      badge: 'Számolás',
      topic: 3,
      intro: 'Határozd meg az $A$, $B$, $C$, $D$ és $E$ értékét! Közönséges törtet és tizedestörtet is használhatsz.',
      items: [
        { id: 'a', prompt: '$A = \\dfrac{3}{4} + \\dfrac{5}{6}$', prefix: 'A =', points: 1, answer: { kind: 'number', value: 19 / 12 }, explain: '$\\frac{9}{12}+\\frac{10}{12}=\\frac{19}{12}=1\\frac{7}{12}$' },
        { id: 'b', prompt: '$B$ = a 18 és a 24 legkisebb közös többszöröse', prefix: 'B =', points: 1, answer: { kind: 'number', value: 72 }, explain: '$18=2\\cdot3^2$, $24=2^3\\cdot3$, így $B=2^3\\cdot3^2=72$.' },
        { id: 'c', prompt: '$C$ = a 7; 3; 9; 3; 8 számok mediánja', prefix: 'C =', points: 1, answer: { kind: 'number', value: 7 }, explain: 'Sorba rendezve: 3; 3; **7**; 8; 9 – a középső a 7.' },
        { id: 'd', prompt: '$D = (-2)^3 + 3^2$', prefix: 'D =', points: 1, answer: { kind: 'number', value: 1 }, explain: '$-8+9=1$' },
        { id: 'e', prompt: '$E = 2{,}4 : 0{,}6$', prefix: 'E =', points: 1, answer: { kind: 'number', value: 4 }, explain: '$24:6=4$' },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Tedd igazzá az alábbi egyenlőségeket a hiányzó mérőszámok beírásával!',
      items: [
        { id: 'a', prompt: '$4\\ \\text{m}^3 - 1300\\ \\text{dm}^3 = \\ldots\\ \\text{dm}^3$', points: 1, suffix: 'dm³', answer: { kind: 'number', value: 2700 }, explain: '$4000-1300=2700$' },
        { id: 'b', prompt: '$2{,}5$ óra $+ \\ldots$ perc $=$ 3 óra 10 perc', points: 1, suffix: 'perc', answer: { kind: 'number', value: 40 }, explain: '$150+40=190$ perc $=3$ óra 10 perc.' },
        { id: 'c', prompt: '$3{,}2\\ \\text{km} - 850\\ \\text{m} = \\ldots\\ \\text{m}$', points: 1, suffix: 'm', answer: { kind: 'number', value: 2350 }, explain: '$3200-850=2350$' },
        { id: 'd', prompt: '… és ez ugyanannyi, mint $\\ldots\\ \\text{cm}$', points: 1, suffix: 'cm', answer: { kind: 'number', value: 235000 }, explain: '$2350\\ \\text{m} = 235\\,000\\ \\text{cm}$' },
      ],
    },
    {
      badge: 'Kombinatorika',
      topic: 1,
      intro: 'Az **1, 2, 4, 5** számjegyekből háromjegyű számokat készítünk úgy, hogy egy számban minden számjegy legfeljebb egyszer szerepel.',
      items: [
        {
          id: 'a',
          prompt: 'Hány olyan szám készíthető, amely **páros** és **400-nál nagyobb**?',
          points: 1,
          suffix: 'darab',
          answer: { kind: 'number', value: 6 },
          explain: '4-gyel kezdődő: 412, 452; 5-tel kezdődő: 512, 542, 514, 524 – összesen 6.',
        },
        {
          id: 'b',
          prompt: 'Sorold fel az összes olyan számot, amely **páratlan**, és **számjegyeinek összege 10**! (Hibás számért pontlevonás jár.)',
          points: 4,
          answer: { kind: 'set', values: [145, 415, 451, 541] },
          explain: 'Összeg 10 csak az 1, 4, 5 számjegyekkel lehet; páratlan, ha 1-re vagy 5-re végződik: 145, 415, 451, 541.',
        },
      ],
    },
    {
      badge: 'Diagram',
      topic: 11,
      intro: 'Egy iskola 8. évfolyamának tanulóit megkérdezték, hány könyvet olvastak el a nyári szünetben. A válaszokat az oszlopdiagram mutatja.',
      figure: (
        <BarChart
          yMax={12}
          yStep={2}
          yTitle="Tanulók (fő)"
          xTitle="Elolvasott könyvek száma"
          bars={[
            { label: '0', value: 6 },
            { label: '1', value: 9 },
            { label: '2', value: 12 },
            { label: '3', value: 7 },
            { label: '4', value: 4 },
            { label: '5', value: 2 },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány tanulót kérdeztek meg?', points: 1, suffix: 'tanulót', answer: { kind: 'number', value: 40 }, explain: '$6+9+12+7+4+2=40$' },
        { id: 'b', prompt: 'Hány tanuló olvasott el legalább 3 könyvet?', points: 1, suffix: 'tanuló', answer: { kind: 'number', value: 13 }, explain: '$7+4+2=13$' },
        { id: 'c', prompt: 'A megkérdezettek hány százaléka olvasott el legalább 3 könyvet?', points: 1, suffix: '%', answer: { kind: 'number', value: 32.5 }, explain: '$\\frac{13}{40}=0{,}325=32{,}5\\%$' },
        { id: 'd', prompt: 'Átlagosan hány könyvet olvastak el a tanulók?', points: 1, suffix: 'könyvet', answer: { kind: 'number', value: 2 }, explain: '$\\frac{0\\cdot6+1\\cdot9+2\\cdot12+3\\cdot7+4\\cdot4+5\\cdot2}{40}=\\frac{80}{40}=2$' },
        {
          id: 'e',
          prompt: 'Hány tanulónak kellett volna **pontosan eggyel több** könyvet elolvasnia ahhoz, hogy az átlag 2,1 legyen?',
          points: 1,
          suffix: 'tanulónak',
          answer: { kind: 'number', value: 4 },
          explain: '2,1-es átlaghoz $40\\cdot2{,}1=84$ könyv kell, ez 4-gyel több a 80-nál.',
        },
      ],
    },
    {
      badge: 'Koordináta-rendszer',
      topic: 6,
      intro: 'Az ábrán látható koordináta-rendszerben megadtuk az $A(-3;\\ 1)$, a $B(3;\\ -2)$ és a $C(1;\\ 4)$ pontot. A pontokat a válaszokban így add meg: (x; y).',
      figure: (
        <CoordPlane
          xMin={-5}
          xMax={5}
          yMin={-4}
          yMax={5}
          polygon={['A', 'B', 'C']}
          points={[
            { name: 'A', x: -3, y: 1, dx: -16, dy: -6 },
            { name: 'B', x: 3, y: -2, dx: 6, dy: 14 },
            { name: 'C', x: 1, y: 4, dx: 6, dy: -6 },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Add meg az $A$ pont $x$ tengelyre vonatkozó tükörképének koordinátáit!', points: 1, answer: { kind: 'point', x: -3, y: -1 }, explain: 'Az $x$ tengelyre tükrözve a második koordináta előjelet vált: $(-3;\\ -1)$.' },
        { id: 'b', prompt: 'Add meg a $C$ pont origóra vonatkozó tükörképének koordinátáit!', points: 1, answer: { kind: 'point', x: -1, y: -4 }, explain: 'Az origóra tükrözve mindkét koordináta előjelet vált: $(-1;\\ -4)$.' },
        { id: 'c', prompt: 'Hány területegység az $ABC$ háromszög területe? (Egy rácsnégyzet területe 1 területegység.)', points: 2, suffix: 'területegység', answer: { kind: 'number', value: 15 }, explain: 'A köré írt $6\\times6$-os téglalap területe 36; ebből le kell vonni a három derékszögű háromszöget: $9+6+6=21$. $36-21=15$.' },
        { id: 'd', prompt: 'Add meg az $AB$ szakasz felezőpontjának koordinátáit!', points: 1, answer: { kind: 'point', x: 0, y: -0.5 }, explain: '$\\left(\\frac{-3+3}{2};\\ \\frac{1+(-2)}{2}\\right)=(0;\\ -0{,}5)$' },
      ],
    },
    {
      badge: 'Százalékszámítás',
      topic: 5,
      intro: 'Egy futócipő ára **24 000 Ft** volt. Januárban az árát **15%-kal csökkentették**, februárban a januári árat **10%-kal megemelték**.',
      items: [
        { id: 'a', prompt: 'Mennyibe került a cipő januárban?', points: 1, suffix: 'Ft', answer: { kind: 'number', value: 20400 }, explain: '$24\\,000\\cdot0{,}85=20\\,400$' },
        { id: 'b', prompt: 'Mennyibe került a cipő februárban?', points: 1, suffix: 'Ft', answer: { kind: 'number', value: 22440 }, explain: '$20\\,400\\cdot1{,}1=22\\,440$' },
        {
          id: 'c',
          prompt: 'Hány százalékkal alacsonyabb a februári ár az eredeti árnál? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'Az árcsökkenés összesen $24\\,000-22\\,440=1560$ Ft.\n\nEz az eredeti ár $\\frac{1560}{24\\,000}=0{,}065$ része, vagyis **6,5%-kal** alacsonyabb.\n\n(Másképp: $0{,}85\\cdot1{,}1=0{,}935$, azaz a februári ár az eredeti 93,5%-a.)',
            rubric: [
              { text: 'Az eltérés kiszámítása: 1560 Ft (vagy a $0{,}85\\cdot1{,}1=0{,}935$ szorzó)', points: 1 },
              { text: 'Az eltérést az **eredeti** árhoz viszonyítja ($1560:24\\,000$, vagy $1-0{,}935$)', points: 1 },
              { text: 'Helyes válasz: 6,5%', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Szögszámítás',
      topic: 7,
      intro: `Az ábrán vázolt $ABC$ háromszögben $AB = AC$, és a $BAC$ szög $40°$-os. A $D$ pont az $AC$ oldalon úgy helyezkedik el, hogy $BD = BC$. ${SKETCH_NOTE}`,
      figure: <AngleFigure />,
      items: [
        { id: 'a', prompt: 'Hány fokos az $ABC$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 70 }, explain: 'Egyenlő szárú háromszög: $(180°-40°):2=70°$.' },
        { id: 'b', prompt: 'Hány fokos a $DBC$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 40 }, explain: 'A $BCD$ háromszögben $BD=BC$, így $BDC\\angle = BCD\\angle = 70°$, tehát $DBC\\angle = 180°-140°=40°$.' },
        { id: 'c', prompt: 'Hány fokos az $ABD$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 30 }, explain: '$70°-40°=30°$' },
        { id: 'd', prompt: 'Hány fokos az $ADB$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 110 }, explain: 'A $BDC$ szög mellékszöge: $180°-70°=110°$.' },
      ],
    },
    {
      badge: 'Feleletválasztás',
      topic: 3,
      intro: 'Minden kérdésnél válaszd ki az egyetlen helyes választ!',
      items: [
        { id: 'a', prompt: 'Mennyi $2^5 - 5^2$ értéke?', points: 1, answer: { kind: 'choice', options: ['(A) 0', '(B) 7', '(C) 9', '(D) 17'], correct: 1 }, explain: '$32-25=7$' },
        { id: 'b', prompt: 'Egy kocka felszíne $54\\ \\text{cm}^2$. Hány $\\text{cm}^3$ a térfogata?', points: 1, answer: { kind: 'choice', options: ['(A) 9', '(B) 18', '(C) 27', '(D) 36'], correct: 2 }, explain: 'Egy lap $54:6=9\\ \\text{cm}^2$, az él 3 cm, a térfogat $27\\ \\text{cm}^3$.' },
        { id: 'c', prompt: 'Melyik szám osztható 6-tal és 9-cel is?', points: 1, answer: { kind: 'choice', options: ['(A) 1236', '(B) 2349', '(C) 4572', '(D) 5410'], correct: 2 }, explain: 'Páros kell (2-vel osztható) és a számjegyösszeg osztható legyen 9-cel: $4+5+7+2=18$.' },
        { id: 'd', prompt: 'Egy derékszögű háromszög befogói 6 cm és 8 cm hosszúak. Hány $\\text{cm}^2$ a területe?', points: 1, answer: { kind: 'choice', options: ['(A) 14', '(B) 24', '(C) 48', '(D) 10'], correct: 1 }, explain: '$\\frac{6\\cdot8}{2}=24$' },
      ],
    },
    {
      badge: 'Térgeometria',
      topic: 10,
      intro: `Három egybevágó négyzetes oszlopból ragasztottuk össze az ábrán látható testet. Egy oszlop alapéle **2 cm**, magassága **6 cm**. Két oszlopot egymás mellé fektettünk, a hátsó tetejére pedig ráragasztottuk a harmadikat. (A ragasztási felületek teljes téglalapok.) ${SKETCH_NOTE}`,
      figure: (
        <CuboidSolid
          unit={26}
          boxes={[
            { x: 0, y: 2, z: 0, dx: 6, dy: 2, dz: 2 },
            { x: 0, y: 2, z: 2, dx: 6, dy: 2, dz: 2 },
            { x: 0, y: 0, z: 0, dx: 6, dy: 2, dz: 2 },
          ]}
          labels={[
            { from: [0, 0, 0], to: [6, 0, 0], text: '6 cm', off: [0, 16] },
            { from: [6, 0, 0], to: [6, 2, 0], text: '2 cm', off: [22, 8] },
            { from: [0, 0, 0], to: [0, 0, 2], text: '2 cm', off: [-22, 4] },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány $\\text{cm}^3$ egy oszlop térfogata?', points: 1, suffix: 'cm³', answer: { kind: 'number', value: 24 }, explain: '$2\\cdot2\\cdot6=24$' },
        { id: 'b', prompt: 'Hány $\\text{cm}^3$ a test térfogata?', points: 1, suffix: 'cm³', answer: { kind: 'number', value: 72 }, explain: '$3\\cdot24=72$' },
        { id: 'c', prompt: 'Hány $\\text{cm}^2$ egy oszlop felszíne?', points: 1, suffix: 'cm²', answer: { kind: 'number', value: 56 }, explain: '$2\\cdot(2\\cdot2)+4\\cdot(2\\cdot6)=8+48=56$' },
        {
          id: 'd',
          prompt: 'Hány $\\text{cm}^2$ a test felszíne?',
          points: 2,
          suffix: 'cm²',
          answer: { kind: 'number', value: 120 },
          explain: 'Két ragasztás van, mindegyiknél két $2\\times6$-os lap tűnik el: $3\\cdot56-4\\cdot12=168-48=120$.',
        },
        { id: 'e', prompt: 'Legalább hány ugyanilyen oszlopot kell még a testhez ragasztani, hogy téglatestet kapjunk?', points: 1, suffix: 'darabot', answer: { kind: 'number', value: 1 }, explain: 'Az elülső oszlop tetejére kell egy, így $6\\times4\\times4$-es téglatest lesz.' },
      ],
    },
    {
      badge: 'Szöveges feladat egyenlettel',
      topic: 4,
      intro:
        'Anna, Bence és Csilla testvérek. Életkoruk összege ma **34 év**. Bence **4 évvel idősebb** Annánál. Csilla most **kétszer annyi idős**, mint amennyi Anna volt **3 évvel ezelőtt**.',
      items: [
        {
          id: 'a',
          prompt: 'Hány éves most Anna? **Írd le a számolás menetét!**',
          points: 4,
          answer: {
            kind: 'self',
            solution:
              'Legyen Anna most $x$ éves. Ekkor Bence $x+4$, Csilla $2(x-3)$ éves.\n\n$x + (x+4) + 2(x-3) = 34$\n\n$4x - 2 = 34 \\Rightarrow 4x = 36 \\Rightarrow x = 9$\n\nAnna **9 éves**. Ellenőrzés: Bence 13, Csilla $2\\cdot6=12$ éves, $9+13+12=34$. ✓',
            rubric: [
              { text: 'Az ismeretlen jelölése és a három életkor felírása ($x$; $x+4$; $2(x-3)$)', points: 1 },
              { text: 'Az egyenlet felírása: $x+(x+4)+2(x-3)=34$', points: 1 },
              { text: 'Az egyenlet helyes megoldása: $x=9$', points: 1 },
              { text: 'Ellenőrzés a szöveg alapján és válasz', points: 1 },
            ],
          },
        },
        { id: 'b', prompt: 'Hány éves most Bence?', points: 1, suffix: 'éves', answer: { kind: 'number', value: 13 } },
        { id: 'c', prompt: 'Hány éves most Csilla?', points: 1, suffix: 'éves', answer: { kind: 'number', value: 12 } },
        { id: 'd', prompt: 'Hány év múlva lesz a három testvér életkorának összege 70 év?', points: 1, suffix: 'év múlva', answer: { kind: 'number', value: 12 }, explain: 'Évente 3-mal nő az összeg: $(70-34):3=12$.' },
      ],
    },
  ],
};
