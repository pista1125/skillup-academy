import type { AdmissionFixItItem } from '../types';
import { VennDiagram } from '../../topics/01-gondolkodasi-modszerek/01-halmazok/figures';
import { NumberCards } from '../../topics/01-gondolkodasi-modszerek/03-osszeszamolas/figures';
import { HandshakeGraph } from '../../topics/01-gondolkodasi-modszerek/04-sorrendek-kivalasztas/figures';
import { JumpSequence, PeriodPattern } from '../../topics/01-gondolkodasi-modszerek/05-sorozatok-szabalyok/figures';
import { TapeDiagram } from '../../topics/01-gondolkodasi-modszerek/06-szoveges-strategiak/figures';
import { IntegerNumberLine } from '../../topics/03-szamelmelet-es-szamok/03-muveletek/figures';
import { TimetableCard, TwoWayTableCard } from '../../topics/11-statisztika/01-adatok-tablazatok/figures';
import { BarChartFigure, PictogramFigure } from '../../topics/11-statisztika/02-diagramok/figures';
import { UrnMarbleBox } from '../../topics/11-statisztika/04-valoszinuseg/figures';

/** Ruhatár: 4 póló, 3 nadrág, 2 sapka. */
function WardrobeFigure() {
  const rows = [
    { label: 'póló', d: 'M -9 -14 L -20 -7 L -15 2 L -11 0 L -11 15 L 11 15 L 11 0 L 15 2 L 20 -7 L 9 -14 Q 0 -7 -9 -14 Z', colors: ['#ef4444', '#3b82f6', '#22c55e', '#eab308'] },
    { label: 'nadrág', d: 'M -11 -15 L 11 -15 L 14 16 L 4 16 L 0 -3 L -4 16 L -14 16 Z', colors: ['#1e3a8a', '#78716c', '#a16207'] },
    { label: 'sapka', d: 'M -14 7 Q -14 -12 0 -12 Q 14 -12 14 5 L 22 8 L 21 11 L -14 11 Z', colors: ['#7c3aed', '#f97316'] },
  ];
  return (
    <svg viewBox="0 0 290 150" role="img" aria-label="Négy póló, három nadrág és két sapka" style={{ maxWidth: 320 }}>
      {rows.map((r, i) => (
        <g key={r.label}>
          <text x={8} y={31 + i * 48} fontSize={14} fontWeight={700} fill="#334155">
            {r.label}
          </text>
          {r.colors.map((c, k) => (
            <path key={c} d={r.d} transform={`translate(${94 + k * 52}, ${26 + i * 48})`} fill={c} stroke="#1e293b" strokeWidth={1.4} strokeLinejoin="round" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export const fixIt010311: AdmissionFixItItem[] = [
  // ───────────── 1. Gondolkodási módszerek ─────────────
  {
    id: 'afx-logic-halmazok-1',
    subtopic: 'a-logic-halmazok',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Kutyák és macskák az osztályban',
    errorType: 'Közös rész kétszer számolva',
    problem: 'A 28 fős osztályban 13 gyereknek van kutyája, 9 gyereknek van macskája. 4 gyereknek kutyája is és macskája is van. Hány gyereknek nincs se kutyája, se macskája?',
    figure: <VennDiagram sets={['kutya', 'macska']} universe="osztály" values={{ AB: 4 }} maxWidth={320} />,
    steps: [
      'Összeadjuk a kutyások és a macskások számát: $13 + 9 = 22$.',
      'Ezért 22 olyan gyerek van, akinek van kutyája vagy macskája.',
      'A többieknek egyik állatuk sincs: $28 - 22 = 6$ gyerek.',
    ],
    wrongStep: 1,
    options: [
      'A 4 közös gyereket még hozzáadjuk: $22 + 4 = 26$ gyereknek van kutyája vagy macskája.',
      'A 4 közös gyereket kétszer vonjuk le: $22 - 4 - 4 = 14$ gyereknek van kutyája vagy macskája.',
      'A 4 közös gyereket kétszer számoltuk, ezért $22 - 4 = 18$ gyereknek van kutyája vagy macskája.',
    ],
    correctOption: 2,
    explanation: 'Akinek mindkét állata van, az a 13-ban és a 9-ben is benne van, ezért egyszer le kell vonni. Van állata: $22 - 4 = 18$, nincs: $28 - 18 = 10$ gyereknek.',
  },
  {
    id: 'afx-logic-halmazok-2',
    subtopic: 'a-logic-halmazok',
    levels: ['9-osztaly'],
    title: 'Három sportág',
    errorType: 'Hármas metszet benne maradt',
    problem: 'Egy sporttáborban 6 diák úszik és teniszezik, 5 úszik és fut, 4 teniszezik és fut. Közülük 2 diák mindhárom sportot űzi. Hány diák űz pontosan két sportot?',
    figure: <VennDiagram sets={['úszás', 'tenisz', 'futás']} values={{ ABC: 2 }} maxWidth={320} />,
    steps: [
      'Mindhárom sportot 2 diák űzi, ők a középső részbe kerülnek.',
      'Csak úszik és teniszezik (nem fut): $6 - 2 = 4$ diák.',
      'Csak úszik és fut (nem teniszezik): $5 - 2 = 3$ diák.',
      'Csak teniszezik és fut (nem úszik): 4 diák.',
      'Pontosan két sportot űz: $4 + 3 + 4 = 11$ diák.',
    ],
    wrongStep: 3,
    options: [
      'Csak teniszezik és fut (nem úszik): $4 - 2 = 2$ diák.',
      'Csak teniszezik és fut (nem úszik): $4 + 2 = 6$ diák.',
      'Csak teniszezik és fut (nem úszik): $4 - 3 = 1$ diák.',
    ],
    correctOption: 0,
    explanation: 'A „teniszezik és fut” 4 diákjában benne van az a 2 is, aki úszik. Őket le kell vonni: $4 - 2 = 2$. Pontosan két sportot $4 + 3 + 2 = 9$ diák űz.',
  },
  {
    id: 'afx-logic-allitasok-1',
    subtopic: 'a-logic-allitasok',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Mi van a tálban?',
    errorType: 'A „minden” rossz tagadása',
    problem: 'Egy letakart tálban 6 gyümölcs van. Zita ezt mondja: „A tálban minden gyümölcs alma.” Kiderül, hogy Zita állítása hamis. Mit tudunk biztosan a tálról?',
    steps: [
      'Zita állítása mind a 6 gyümölcsről szól.',
      'Az állítás hamis, tehát nem igaz, hogy minden gyümölcs alma.',
      'Ez azt jelenti, hogy a tálban egyetlen alma sincs.',
      'Tehát mind a 6 gyümölcs valami más, például körte.',
    ],
    wrongStep: 2,
    options: [
      'Ez azt jelenti, hogy a tálban pontosan egy gyümölcs nem alma.',
      'Ez azt jelenti, hogy a tálban van legalább egy gyümölcs, amelyik nem alma.',
      'Ez azt jelenti, hogy a gyümölcsöknek pontosan a fele alma.',
    ],
    correctOption: 1,
    explanation: 'A „minden gyümölcs alma” tagadása: „van olyan gyümölcs, amelyik nem alma”. Biztosan csak annyit tudunk, hogy legalább egy gyümölcs nem alma; a többi lehet alma is.',
  },
  {
    id: 'afx-logic-allitasok-2',
    subtopic: 'a-logic-allitasok',
    levels: ['9-osztaly'],
    title: 'Dóri sporttáskája',
    errorType: 'Megfordított következtetés',
    problem: 'Igaz ez az állítás: „Ha Dórinak edzése van, akkor sporttáskával jön az iskolába.” Kedden sporttáskával jött, szerdán nem volt nála sporttáska. Mit tudunk a keddi és a szerdai edzésről?',
    steps: [
      'Az állítás szerint edzésnapon Dórinál biztosan ott van a sporttáska.',
      'Szerdán nem volt nála sporttáska, tehát szerdán nem volt edzése.',
      'Kedden nála volt a sporttáska, tehát kedden biztosan volt edzése.',
      'A két nap közül így pontosan az egyiken, kedden volt edzése.',
    ],
    wrongStep: 2,
    options: [
      'Kedden nála volt a sporttáska, tehát kedden biztosan nem volt edzése.',
      'Kedden nála volt a sporttáska, tehát az állítás kedden hamis volt.',
      'Kedden nála volt a sporttáska, de ebből nem derül ki, hogy volt-e edzése.',
    ],
    correctOption: 2,
    explanation: 'A „ha edzés, akkor táska” állítás nem fordítható meg: a táska más miatt is nála lehetett. Biztosan csak azt tudjuk, hogy szerdán nem volt edzése; a keddről nem dönthető el.',
  },
  {
    id: 'afx-comb-elemi-1',
    subtopic: 'a-comb-elemi',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hányféleképpen öltözhet fel Marci?',
    errorType: 'Összeadás szorzás helyett',
    problem: 'Marci 4 póló, 3 nadrág és 2 sapka közül választ. Egy pólót, egy nadrágot és egy sapkát vesz fel. Hányféleképpen öltözhet fel?',
    figure: <WardrobeFigure />,
    steps: [
      'A piros pólóhoz 3-féle nadrágot vehet fel.',
      'A másik három póló mindegyikéhez is 3-féle nadrágot vehet fel.',
      'Pólóból és nadrágból ezért $4 + 3 = 7$-féle összeállítás van.',
      'Mindegyikhez 2-féle sapka jöhet: $7 \\cdot 2 = 14$ lehetőség.',
    ],
    wrongStep: 2,
    options: [
      'Pólóból és nadrágból ezért $4 \\cdot 3 = 12$-féle összeállítás van.',
      'Pólóból és nadrágból ezért $4 + 3 + 3 = 10$-féle összeállítás van.',
      'Pólóból és nadrágból ezért $3 \\cdot 3 = 9$-féle összeállítás van.',
    ],
    correctOption: 0,
    explanation: 'Mind a 4 pólóhoz 3-féle nadrág tartozik, ezért szorozni kell: $4 \\cdot 3 = 12$. A 2 sapkával együtt $12 \\cdot 2 = 24$-féleképpen öltözhet fel.',
  },
  {
    id: 'afx-comb-elemi-2',
    subtopic: 'a-comb-elemi',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Háromjegyű számok négy kártyából',
    errorType: 'Nulla az első helyen',
    problem: 'A négy számkártyából hármat teszünk egymás mellé. Hány különböző háromjegyű számot kaphatunk?',
    figure: <NumberCards digits={[0, 4, 5, 9]} />,
    steps: [
      'A százasok helyére bármelyik kártya kerülhet, ez 4 lehetőség.',
      'A tízesek helyére a megmaradt 3 kártya bármelyike kerülhet: 3 lehetőség.',
      'Az egyesek helyére a megmaradt 2 kártya bármelyike kerülhet: 2 lehetőség.',
      'Összesen $4 \\cdot 3 \\cdot 2 = 24$ szám rakható ki.',
    ],
    wrongStep: 0,
    options: [
      'A százasok helyére csak páros szám kerülhet, ez 2 lehetőség.',
      'A százasok helyére a 0 nem kerülhet, ez 3 lehetőség.',
      'A százasok helyére csak a legnagyobb kártya kerülhet, ez 1 lehetőség.',
    ],
    correctOption: 1,
    explanation: 'Háromjegyű szám nem kezdődhet 0-val, ezért elöl csak a 4, az 5 vagy a 9 állhat. A számok száma $3 \\cdot 3 \\cdot 2 = 18$.',
  },
  {
    id: 'afx-comb-sorrend-1',
    subtopic: 'a-comb-sorrend',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Koccintás a szülinapon',
    errorType: 'Minden pár kétszer számolva',
    problem: 'Hat gyerek koccint a szülinapi bulin: mindenki mindenkivel pontosan egyszer. Egyszerre csak két gyerek koccint, és egy koccintás 3 másodpercig tart. Hány másodperc alatt végeznek, ha szünet nélkül követik egymást a koccintások?',
    figure: <HandshakeGraph labels={['A', 'B', 'C', 'D', 'E', 'F']} edges="none" />,
    steps: [
      'Minden gyerek 5 másik gyerekkel koccint.',
      'A hat gyereknél ezeket összeadjuk: $6 \\cdot 5 = 30$.',
      'Tehát összesen 30 koccintás lesz.',
      'Ez $30 \\cdot 3 = 90$ másodpercig tart.',
    ],
    wrongStep: 2,
    options: [
      'Mindenkit egyszer számolunk, tehát $30 : 6 = 5$ koccintás lesz.',
      'Magával senki sem koccint, tehát $30 - 6 = 24$ koccintás lesz.',
      'Minden koccintást kétszer számoltunk, tehát $30 : 2 = 15$ koccintás lesz.',
    ],
    correctOption: 2,
    explanation: 'Ha Anna koccint Bencével, az ugyanaz a koccintás, mint amikor Bence koccint Annával. Ezért felezni kell: 15 koccintás, ami $15 \\cdot 3 = 45$ másodperc.',
  },
  {
    id: 'afx-comb-sorrend-2',
    subtopic: 'a-comb-sorrend',
    levels: ['9-osztaly'],
    title: 'Három segítő kiválasztása',
    errorType: 'Rossz számmal osztás',
    problem: 'Hét jelentkező közül három segítőt választanak a sportnapra. A három segítő feladata azonos. Hányféleképpen választhatják ki őket?',
    steps: [
      'Ha a sorrend is számítana, $7 \\cdot 6 \\cdot 5 = 210$ lehetőség volna.',
      'A feladatuk azonos, ezért a kiválasztás sorrendje nem számít.',
      'Ugyanazt a három embert 3-féle sorrendben számoltuk bele.',
      'Ezért a lehetőségek száma $210 : 3 = 70$.',
    ],
    wrongStep: 2,
    options: [
      'Ugyanazt a három embert $3 \\cdot 2 \\cdot 1 = 6$-féle sorrendben számoltuk bele.',
      'Ugyanazt a három embert 2-féle sorrendben számoltuk bele.',
      'Ugyanazt a három embert $3 \\cdot 3 = 9$-féle sorrendben számoltuk bele.',
    ],
    correctOption: 0,
    explanation: 'Három ember $3 \\cdot 2 \\cdot 1 = 6$-féle sorrendbe állítható, ezért minden hármast hatszor számoltunk. A helyes eredmény $210 : 6 = 35$.',
  },
  {
    id: 'afx-logic-sorozatok-1',
    subtopic: 'a-logic-sorozatok',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Mennyi a 10. szám?',
    errorType: 'Eggyel több lépés',
    problem: 'A számsorozat így kezdődik: 7, 11, 15, 19, … Minden szám ugyanannyival nagyobb az előzőnél. Melyik szám áll a 10. helyen?',
    figure: <JumpSequence terms={[7, 11, 15, 19]} ellipsis showIndex />,
    steps: [
      'Minden szám 4-gyel nagyobb az előzőnél.',
      'Az 1. számtól a 10. számig 10 lépés van.',
      'A 10 lépés összesen $10 \\cdot 4 = 40$.',
      'A 10. szám: $7 + 40 = 47$.',
    ],
    wrongStep: 1,
    options: [
      'Az 1. számtól a 10. számig 11 lépés van.',
      'Az 1. számtól a 10. számig 9 lépés van.',
      'Az 1. számtól a 10. számig 6 lépés van.',
    ],
    correctOption: 1,
    explanation: 'Az 1. számtól a 2.-ig 1 lépés van, a 3.-ig 2 lépés, a 10.-ig tehát 9 lépés. A 10. szám: $7 + 9 \\cdot 4 = 43$.',
  },
  {
    id: 'afx-logic-sorozatok-2',
    subtopic: 'a-logic-sorozatok',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Színes égősor',
    errorType: 'A 0 maradék félreértése',
    problem: 'Egy égősoron ez a hat szín ismétlődik: piros, kék, zöld, zöld, kék, sárga. Milyen színű a 96. égő?',
    figure: (
      <PeriodPattern
        items={['piros', 'kék', 'zöld', 'zöld', 'kék', 'sárga', 'piros', 'kék'].map((c) => ({ s: 'circle' as const, c }))}
      />
    ),
    steps: [
      'A minta 6 égőből áll, utána elölről kezdődik.',
      '$96 : 6 = 16$, a maradék 0.',
      'A 0 maradék miatt a 96. égő egy új minta első eleme.',
      'A minta első eleme piros, tehát a 96. égő piros.',
    ],
    wrongStep: 2,
    options: [
      'A 0 maradék miatt a 96. égő a 16. minta utolsó, hatodik eleme.',
      'A 16 miatt a 96. égő a minta negyedik eleme, mert $16 : 6$ maradéka 4.',
      'A 0 maradék miatt a 96. égő a minta közepe, a harmadik eleme.',
    ],
    correctOption: 0,
    explanation: 'Ha a maradék 0, akkor éppen befejeződött egy teljes minta, tehát az utolsó elemnél járunk. A 96. égő a minta hatodik eleme: sárga.',
  },
  {
    id: 'afx-logic-szoveges-1',
    subtopic: 'a-logic-szoveges',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hány matricája van Dórinak?',
    errorType: 'Benne maradt a többlet',
    problem: 'Máténak és Dórinak összesen 34 matricája van. Dórinak 6-tal több van, mint Máténak. Hány matricája van Dórinak?',
    figure: (
      <TapeDiagram
        rows={[
          { label: 'Máté', segs: [{ w: 3, text: '', tone: 'unit' }] },
          { label: 'Dóri', segs: [{ w: 3, text: '', tone: 'unit' }, { w: 1.2, text: '6', tone: 'extra' }] },
        ]}
        unit={50}
      />
    ),
    steps: [
      'Ha Dóri félreteszi a 6 többletet, akkor mindkettőjüknek ugyanannyi marad.',
      'Ekkor kettőjüknek összesen 34 matricája marad.',
      'Egyiküknek ennek a fele jut: $34 : 2 = 17$, tehát Máténak 17 matricája van.',
      'Dórinak 6-tal több van: $17 + 6 = 23$ matrica.',
    ],
    wrongStep: 1,
    options: [
      'Ekkor kettőjüknek összesen $34 + 6 = 40$ matricája marad.',
      'Ekkor kettőjüknek összesen $34 - 6 - 6 = 22$ matricája marad.',
      'Ekkor kettőjüknek összesen $34 - 6 = 28$ matricája marad.',
    ],
    correctOption: 2,
    explanation: 'A félretett 6 matricát az összegből is le kell vonni: $34 - 6 = 28$. Máténak $28 : 2 = 14$, Dórinak $14 + 6 = 20$ matricája van. Próba: $14 + 20 = 34$.',
  },
  {
    id: 'afx-logic-szoveges-2',
    subtopic: 'a-logic-szoveges',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Olvasás két napon át',
    errorType: 'Maradék helyett az egész',
    problem: 'Kende hétfőn elolvasta egy könyv $\\frac{1}{4}$ részét, kedden a maradék $\\frac{1}{3}$ részét. Ezután 120 oldal maradt. Hány oldalas a könyv?',
    figure: <TapeDiagram rows={[{ label: 'könyv', segs: [{ w: 1, text: 'hétfő', tone: 'used' }, { w: 3, text: 'maradék', tone: 'unit' }] }]} unit={66} />,
    steps: [
      'Hétfő után a könyv $1 - \\frac{1}{4} = \\frac{3}{4}$ része maradt.',
      'Kedden a könyv $\\frac{1}{3}$ részét olvasta el.',
      'A két nap alatt a könyv $\\frac{1}{4} + \\frac{1}{3} = \\frac{7}{12}$ részét olvasta el.',
      'A megmaradt $\\frac{5}{12}$ rész 120 oldal, ezért $\\frac{1}{12}$ rész $120 : 5 = 24$ oldal.',
      'A könyv $12 \\cdot 24 = 288$ oldalas.',
    ],
    wrongStep: 1,
    options: [
      'Kedden a könyv $\\frac{1}{4} \\cdot \\frac{1}{3} = \\frac{1}{12}$ részét olvasta el.',
      'Kedden a könyv $\\frac{3}{4} \\cdot \\frac{1}{3} = \\frac{1}{4}$ részét olvasta el.',
      'Kedden a könyv $\\frac{3}{4} - \\frac{1}{3} = \\frac{5}{12}$ részét olvasta el.',
    ],
    correctOption: 1,
    explanation: 'Kedden nem az egész könyvnek, hanem a maradék $\\frac{3}{4}$ résznek a harmadát olvasta el, ez a könyv $\\frac{1}{4}$ része. Két nap alatt a felét olvasta el, a másik fele 120 oldal, tehát a könyv 240 oldalas.',
  },

  // ───────────── 3. Számelmélet és számok ─────────────
  {
    id: 'afx-num-helyiertek-1',
    subtopic: 'a-num-helyiertek',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Melyik ez a szám?',
    errorType: 'Rossz helyi érték',
    problem: 'Egy szám 3 ezresből, 14 tízesből és 6 egyesből áll. Melyik ez a szám?',
    steps: [
      'A 3 ezres értéke $3 \\cdot 1000 = 3000$.',
      'A 14 tízes értéke $14 \\cdot 100 = 1400$.',
      'A 6 egyes értéke 6.',
      'A szám: $3000 + 1400 + 6 = 4406$.',
    ],
    wrongStep: 1,
    options: [
      'A 14 tízes értéke $14 \\cdot 10 = 140$.',
      'A 14 tízes értéke $14 + 10 = 24$.',
      'A 14 tízes értéke 14.',
    ],
    correctOption: 0,
    explanation: 'Egy tízes értéke 10, nem 100. A 14 tízes $14 \\cdot 10 = 140$, vagyis 1 százas és 4 tízes. A szám: $3000 + 140 + 6 = 3146$.',
  },
  {
    id: 'afx-num-helyiertek-2',
    subtopic: 'a-num-helyiertek',
    levels: ['9-osztaly'],
    title: 'Felcserélt számjegyek',
    errorType: 'Hiányzó zárójel',
    problem: 'Egy kétjegyű szám tízeseinek helyén 3-mal nagyobb számjegy áll, mint az egyesek helyén. Ha a számhoz hozzáadjuk azt a számot, amelyet a számjegyei felcserélésével kapunk, 99 lesz az összeg. Melyik ez a szám?',
    steps: [
      'Legyen az egyesek helyén $x$, ekkor a tízesek helyén $x + 3$ áll.',
      'Az eredeti szám: $10 \\cdot x + 3 + x = 11x + 3$.',
      'A felcserélt szám: $10x + (x + 3) = 11x + 3$.',
      'Az összegük: $(11x + 3) + (11x + 3) = 22x + 6 = 99$.',
      'Innen $22x = 93$, és $x$ nem egész, tehát nincs ilyen szám.',
    ],
    wrongStep: 1,
    options: [
      'Az eredeti szám: $(x + 3) + x = 2x + 3$.',
      'Az eredeti szám: $10x + 10(x + 3) = 20x + 30$.',
      'Az eredeti szám: $10 \\cdot (x + 3) + x = 11x + 30$.',
    ],
    correctOption: 2,
    explanation: 'A tízesek helyén $x + 3$ áll, ezért az egészet 10-zel kell szorozni: $10(x + 3) + x = 11x + 30$. Így $22x + 33 = 99$, $x = 3$, a szám a 63. Ellenőrzés: $63 + 36 = 99$.',
  },
  {
    id: 'afx-num-kerekites-1',
    subtopic: 'a-num-kerekites',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hány könyv van a két könyvtárban?',
    errorType: 'Kétszeri kerekítés',
    problem: 'Az egyik könyvtárban 2447, a másikban 1583 könyv van. Kerekítsd mindkét számot százasokra, és becsüld meg, hány könyv van összesen!',
    steps: [
      'A 2447 százas szomszédai a 2400 és a 2500.',
      'A 2447 tízesekre kerekítve 2450, ezért százasokra kerekítve 2500.',
      'Az 1583 százasokra kerekítve 1600, mert a tízesek helyén 8 áll.',
      'Összesen körülbelül $2500 + 1600 = 4100$ könyv van.',
    ],
    wrongStep: 1,
    options: [
      'A 2447-ben az ezresek helyén 2 áll, ezért százasokra kerekítve 2000.',
      'A 2447-ben a tízesek helyén 4 áll, ezért százasokra kerekítve 2400.',
      'A 2447-ben az egyesek helyén 7 áll, ezért százasokra kerekítve 2450.',
    ],
    correctOption: 1,
    explanation: 'Egy lépésben kell kerekíteni: százasokra kerekítésnél csak a tízesek jegye dönt. Ez itt 4, ezért lefelé kerekítünk: 2400. A becslés $2400 + 1600 = 4000$ könyv.',
  },
  {
    id: 'afx-num-kerekites-2',
    subtopic: 'a-num-kerekites',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Hány látogató lehetett?',
    errorType: 'Rossz felső határ',
    problem: 'Egy kiállítás látogatóinak száma százasokra kerekítve 2600. Hányféle lehet a látogatók pontos száma?',
    figure: <IntegerNumberLine from={2500} to={2700} step={50} maxWidth={380} />,
    steps: [
      'A legkisebb ilyen szám a 2550, mert ha a tízesek helyén 5 áll, felfelé kerekítünk.',
      'A legnagyobb ilyen szám a 2650.',
      'Az egész számok száma 2550-től 2650-ig: $2650 - 2550 + 1 = 101$.',
      'A látogatók pontos száma 101-féle lehet.',
    ],
    wrongStep: 1,
    options: [
      'A legnagyobb ilyen szám a 2699.',
      'A legnagyobb ilyen szám a 2645.',
      'A legnagyobb ilyen szám a 2649.',
    ],
    correctOption: 2,
    explanation: 'A 2650-et már felfelé, 2700-ra kerekítjük, ezért a legnagyobb megfelelő szám a 2649. A lehetőségek száma $2649 - 2550 + 1 = 100$.',
  },
  {
    id: 'afx-num-muveletek-1',
    subtopic: 'a-num-muveletek',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Négy művelet egy sorban',
    errorType: 'Szorzás az osztás előtt',
    problem: 'Számítsd ki: $72 - 48 : 8 \\cdot 2 + 5$.',
    steps: [
      'Nincs zárójel, ezért az összeadás és a kivonás előtt végezzük el a szorzást és az osztást.',
      'A szorzással kezdünk: $8 \\cdot 2 = 16$, ezért $48 : 8 \\cdot 2 = 48 : 16 = 3$.',
      'Ezután balról jobbra haladunk: $72 - 3 = 69$.',
      'Végül $69 + 5 = 74$.',
    ],
    wrongStep: 1,
    options: [
      'Balról jobbra haladunk: $48 : 8 \\cdot 2 = 6 \\cdot 2 = 12$.',
      'Mindkét számmal szorzunk: $48 : 8 \\cdot 2 = 48 \\cdot 16 = 768$.',
      'Mindkét számmal osztunk: $48 : 8 \\cdot 2 = 48 : 10 = 4{,}8$.',
    ],
    correctOption: 0,
    explanation: 'A szorzás és az osztás egyenrangú: balról jobbra végezzük el őket, ezért $48 : 8 \\cdot 2 = 6 \\cdot 2 = 12$. Az eredmény $72 - 12 + 5 = 65$.',
  },
  {
    id: 'afx-num-muveletek-2',
    subtopic: 'a-num-muveletek',
    levels: ['9-osztaly'],
    title: 'Negatív számokkal',
    errorType: 'Hibás előjel szorzásnál',
    problem: 'Számítsd ki: $-20 - (-4) \\cdot (3 - 8)$.',
    steps: [
      'Először a zárójel: $3 - 8 = -5$.',
      'Ezután a szorzás: $(-4) \\cdot (-5) = -20$.',
      'A kivonás következik: $-20 - (-20) = -20 + 20$.',
      'Az eredmény 0.',
    ],
    wrongStep: 1,
    options: [
      'Ezután a szorzás: $(-4) \\cdot (-5) = -9$.',
      'Ezután a szorzás: $(-4) \\cdot (-5) = 20$.',
      'Ezután a szorzás: $(-4) \\cdot (-5) = 9$.',
    ],
    correctOption: 1,
    explanation: 'Két negatív szám szorzata pozitív: $(-4) \\cdot (-5) = 20$. Az eredmény $-20 - 20 = -40$.',
  },
  {
    id: 'afx-num-oszthatosag-1',
    subtopic: 'a-num-oszthatosag',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Öttel osztható számok kártyákból',
    errorType: 'Hiányos oszthatósági szabály',
    problem: 'A négy számkártyából kettőt teszünk egymás mellé. Hány olyan kétjegyű számot kaphatunk, amelyik osztható 5-tel?',
    figure: <NumberCards digits={[0, 3, 5, 8]} />,
    steps: [
      'Egy szám csak akkor osztható 5-tel, ha az utolsó számjegye 5.',
      'Az egyesek helyére ezért csak az 5-ös kártya kerülhet.',
      'A tízesek helyére a 3 vagy a 8 kerülhet, mert kétjegyű szám nem kezdődik 0-val.',
      'A megfelelő számok: 35 és 85, tehát 2 ilyen szám van.',
    ],
    wrongStep: 0,
    options: [
      'Egy szám csak akkor osztható 5-tel, ha az utolsó számjegye páratlan.',
      'Egy szám csak akkor osztható 5-tel, ha a számjegyeinek összege osztható 5-tel.',
      'Egy szám csak akkor osztható 5-tel, ha az utolsó számjegye 0 vagy 5.',
    ],
    correctOption: 2,
    explanation: 'A 0-ra végződő számok is oszthatók 5-tel. Ezért a 35 és a 85 mellett a 30, az 50 és a 80 is jó, összesen 5 szám.',
  },
  {
    id: 'afx-num-oszthatosag-2',
    subtopic: 'a-num-oszthatosag',
    levels: ['9-osztaly'],
    title: 'A hiányzó számjegy',
    errorType: 'Rossz szorzatra bontás',
    problem: 'Milyen számjegy kerülhet a $35\\square 4$ négyjegyű számban a négyzet helyére, hogy a szám osztható legyen 12-vel?',
    steps: [
      '$12 = 2 \\cdot 6$, ezért elég, ha a szám osztható 2-vel és 6-tal.',
      'A szám 4-re végződik, tehát páros, vagyis 2-vel mindig osztható.',
      'Mivel páros, 6-tal akkor osztható, ha 3-mal is osztható.',
      'A számjegyek összege $12 + \\square$, ez 3-mal osztható, ha a négyzet helyén 0, 3, 6 vagy 9 áll.',
      'Tehát négy jó számjegy van: 0, 3, 6, 9.',
    ],
    wrongStep: 0,
    options: [
      '$12 = 3 \\cdot 4$, ezért elég, ha a szám osztható 3-mal és 4-gyel.',
      '$12 = 10 + 2$, ezért elég, ha a szám osztható 10-zel és 2-vel.',
      'Elég, ha a szám számjegyeinek összege osztható 12-vel.',
    ],
    correctOption: 0,
    explanation: 'A 2 és a 6 nem relatív prímek, ezért nem elegendők (a 18 is osztható velük, 12-vel mégsem); a 3 és a 4 relatív prímek. A 4-gyel oszthatóság az utolsó két jegyen múlik: 04 és 64 jó, 34 és 94 nem. A négyzet helyére 0 vagy 6 kerülhet.',
  },
  {
    id: 'afx-num-oszto-1',
    subtopic: 'a-num-oszto',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Tojások dobozokban',
    errorType: 'Túl nagy maradék',
    problem: 'Egy gazda 58 tojást rak 6 férőhelyes dobozokba. A lehető legtöbb dobozt tölti tele. Hány doboz lesz tele, és hány tojás marad ki?',
    steps: [
      'Azt kell megnézni, hányszor van meg a 6 az 58-ban.',
      '$58 : 6 = 8$, a maradék 10, mert $8 \\cdot 6 + 10 = 58$.',
      'Tehát 8 doboz lesz tele.',
      'Kimarad 10 tojás.',
    ],
    wrongStep: 1,
    options: [
      '$58 : 6 = 10$, a maradék 2, mert $10 \\cdot 6 - 2 = 58$.',
      '$58 : 6 = 9$, a maradék 4, mert $9 \\cdot 6 + 4 = 58$.',
      '$58 : 6 = 9$, a maradék 2, mert $9 \\cdot 6 + 2 = 58$.',
    ],
    correctOption: 1,
    explanation: 'A maradék mindig kisebb az osztónál. A 10 tojásból még egy doboz megtelik, ezért $58 : 6 = 9$, a maradék 4. Tehát 9 doboz lesz tele, és 4 tojás marad ki.',
  },
  {
    id: 'afx-num-oszto-2',
    subtopic: 'a-num-oszto',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'A 100 osztói',
    errorType: 'Négyzetszám osztópárja',
    problem: 'Hány pozitív osztója van a 100-nak az 1-en és a 100-on kívül?',
    steps: [
      'Az osztópárok: $1 \\cdot 100$, $2 \\cdot 50$, $4 \\cdot 25$, $5 \\cdot 20$, $10 \\cdot 10$.',
      'Más osztópár nincs, ez összesen 5 pár.',
      'Az 5 pár $5 \\cdot 2 = 10$ különböző osztót ad.',
      'Az 1 és a 100 nélkül $10 - 2 = 8$ osztó marad.',
    ],
    wrongStep: 2,
    options: [
      'Az 5 pár 5 különböző osztót ad, mert páronként egyet számolunk.',
      'Az 5 pár $5 \\cdot 2 + 1 = 11$ különböző osztót ad, mert a 100 négyzetszám.',
      'Az 5 pár $5 \\cdot 2 - 1 = 9$ különböző osztót ad, mert a $10 \\cdot 10$ párban a 10 csak egy osztó.',
    ],
    correctOption: 2,
    explanation: 'A $10 \\cdot 10$ pár mindkét tagja ugyanaz a szám, ezért csak egy osztót ad. A 100-nak 9 osztója van (a négyzetszámoknak páratlan sok), az 1 és a 100 nélkül 7.',
  },
  {
    id: 'afx-num-prim-1',
    subtopic: 'a-num-prim',
    levels: ['6-osztaly'],
    title: 'Prímszámok összege',
    errorType: 'Az 1 nem prímszám',
    problem: 'Mennyi a 12-nél kisebb prímszámok összege?',
    steps: [
      'A 2-nél nagyobb páros számok nem prímek, mert 2-vel is oszthatók.',
      'A páratlan számok közül a 9 nem prím, mert $9 = 3 \\cdot 3$.',
      'A 12-nél kisebb prímszámok: 1, 2, 3, 5, 7, 11.',
      'Az összegük: $1 + 2 + 3 + 5 + 7 + 11 = 29$.',
    ],
    wrongStep: 2,
    options: [
      'A 12-nél kisebb prímszámok: 2, 3, 5, 7, 11.',
      'A 12-nél kisebb prímszámok: 3, 5, 7, 11.',
      'A 12-nél kisebb prímszámok: 1, 3, 5, 7, 11.',
    ],
    correctOption: 0,
    explanation: 'A prímszámnak pontosan két pozitív osztója van. Az 1-nek csak egy osztója van, ezért nem prím, a 2 viszont az. Az összeg $2 + 3 + 5 + 7 + 11 = 28$.',
  },
  {
    id: 'afx-num-prim-2',
    subtopic: 'a-num-prim',
    levels: ['9-osztaly'],
    title: 'Prímszám-e a 221?',
    errorType: 'Túl korán abbahagyva',
    problem: 'Döntsd el, hogy a 221 prímszám vagy összetett szám!',
    steps: [
      'A 221 nem osztható 2-vel, 3-mal és 5-tel.',
      '7-tel sem osztható: $221 = 7 \\cdot 31 + 4$.',
      '11-gyel sem osztható: $221 = 11 \\cdot 20 + 1$.',
      'Ennél nagyobb prímmel már nem kell próbálkozni.',
      'Nem találtunk valódi osztót, tehát a 221 prímszám.',
    ],
    wrongStep: 3,
    options: [
      'Még a 12-t kell kipróbálni, mert $12 \\cdot 12 = 144 < 221$, a 13-at már nem.',
      'A 13-at is ki kell próbálni, mert $13 \\cdot 13 = 169 < 221$; és $221 = 13 \\cdot 17$.',
      'Minden számot ki kell próbálni 220-ig, csak úgy dönthető el biztosan.',
    ],
    correctOption: 1,
    explanation: 'Addig kell a prímekkel próbálkozni, amíg a négyzetük nem nagyobb a számnál. A $13^2 = 169$ még kisebb 221-nél, és a 13 osztó is: $221 = 13 \\cdot 17$. A 221 összetett szám.',
  },
  {
    id: 'afx-num-felbontas-1',
    subtopic: 'a-num-felbontas',
    levels: ['6-osztaly'],
    title: 'A 156 felbontása',
    errorType: 'Összetett szám maradt benne',
    problem: 'Bontsd fel a 156-ot prímszámok szorzatára!',
    steps: [
      'A 156 páros: $156 = 2 \\cdot 78$.',
      'A 78 is páros: $78 = 2 \\cdot 39$.',
      'A 39 már prímszám, nem bontható tovább.',
      'A felbontás: $156 = 2 \\cdot 2 \\cdot 39$.',
    ],
    wrongStep: 2,
    options: [
      'A 39 nem prímszám, mert $39 = 3 \\cdot 19$.',
      'A 39 nem prímszám, mert $39 = 9 \\cdot 4$.',
      'A 39 nem prímszám, mert $39 = 3 \\cdot 13$.',
    ],
    correctOption: 2,
    explanation: 'A 39 számjegyeinek összege 12, ezért 3-mal osztható: $39 = 3 \\cdot 13$. A helyes felbontás $156 = 2 \\cdot 2 \\cdot 3 \\cdot 13$.',
  },
  {
    id: 'afx-num-felbontas-2',
    subtopic: 'a-num-felbontas',
    levels: ['9-osztaly'],
    title: 'A 360 osztóinak száma',
    errorType: 'Kimaradt a +1',
    problem: 'Hány pozitív osztója van a 360-nak? Használd a prímtényezős felbontást!',
    steps: [
      'Szorzatra bontjuk a számot: $360 = 8 \\cdot 45$.',
      'A prímtényezős felbontás: $360 = 2^3 \\cdot 3^2 \\cdot 5$.',
      'A 2 kitevője 3, a 3 kitevője 2, az 5 kitevője 1.',
      'Az osztók száma a kitevők szorzata: $3 \\cdot 2 \\cdot 1 = 6$.',
    ],
    wrongStep: 3,
    options: [
      'Az osztók száma $(3 + 1) \\cdot (2 + 1) \\cdot (1 + 1) = 24$.',
      'Az osztók száma $(3 + 1) + (2 + 1) + (1 + 1) = 9$.',
      'Az osztók száma $(2 + 1) \\cdot (3 + 1) \\cdot (5 + 1) = 72$.',
    ],
    correctOption: 0,
    explanation: 'Egy osztóban a 2 kitevője 0, 1, 2 vagy 3 lehet, ez négy lehetőség; a 0 kitevő is számít. Ezért mindegyik kitevőhöz 1-et kell adni: a 360-nak $4 \\cdot 3 \\cdot 2 = 24$ osztója van.',
  },
  {
    id: 'afx-num-lnko-lkkt-1',
    subtopic: 'a-num-lnko-lkkt',
    levels: ['6-osztaly'],
    title: 'Mikor indulnak újra együtt?',
    errorType: 'LNKO az LKKT helyett',
    problem: 'Az egyik villamos 18 percenként, a másik 24 percenként indul a végállomásról. 7 órakor egyszerre indultak. Mikor indulnak legközelebb ismét egyszerre?',
    steps: [
      'A 18 és a 24 legkisebb közös többszörösét keressük.',
      'A felbontások: $18 = 2 \\cdot 3 \\cdot 3$ és $24 = 2 \\cdot 2 \\cdot 2 \\cdot 3$.',
      'A közös tényezőket szorozzuk össze: $2 \\cdot 3 = 6$.',
      'Tehát 6 perc múlva, 7 óra 6 perckor indulnak ismét egyszerre.',
    ],
    wrongStep: 2,
    options: [
      'Minden tényezőt összeszorzunk: $18 \\cdot 24 = 432$.',
      'Mindkét szám összes tényezője kell, a közösek egyszer: $2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 = 72$.',
      'A nagyobb szám kétszerese kell: $2 \\cdot 24 = 48$.',
    ],
    correctOption: 1,
    explanation: 'A közös tényezők szorzata a legnagyobb közös osztó. A legkisebb közös többszörös $2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3 = 72$, ez a 18-nak és a 24-nek is többszöröse. 72 perc múlva, 8 óra 12 perckor indulnak együtt.',
  },
  {
    id: 'afx-num-lnko-lkkt-2',
    subtopic: 'a-num-lnko-lkkt',
    levels: ['9-osztaly'],
    title: 'Csoportok a táborban',
    errorType: 'LKKT helyett szorzat',
    problem: 'Egy táborban 100-nál több gyerek van. Ha 10 fős vagy ha 15 fős csoportokat alakítanak, mindkétszer 7 gyerek marad ki. Legkevesebb hány gyerek van a táborban?',
    steps: [
      'Ha 7 gyerek hazamenne, a létszám 10-zel és 15-tel is osztható volna.',
      'A 10 és a 15 legkisebb közös többszöröse $10 \\cdot 15 = 150$.',
      'A létszám tehát a 150 egyik többszörösénél 7-tel nagyobb: 7, 157, 307, …',
      'Ezek közül 100-nál nagyobb, és a legkisebb: 157 gyerek.',
    ],
    wrongStep: 1,
    options: [
      'A 10 és a 15 legkisebb közös többszöröse $2 \\cdot 3 \\cdot 5 = 30$.',
      'A 10 és a 15 legkisebb közös többszöröse 5, mert mindkettő osztható 5-tel.',
      'A 10 és a 15 legkisebb közös többszöröse $2 \\cdot 2 \\cdot 3 \\cdot 5 = 60$.',
    ],
    correctOption: 0,
    explanation: 'A szorzat közös többszörös, de itt nem a legkisebb, mert a 10-nek és a 15-nek az 5 közös osztója. A legkisebb közös többszörös 30, a lehetséges létszámok 7, 37, 67, 97, 127, …, tehát legkevesebb 127 gyerek van.',
  },
  {
    id: 'afx-num-hatvanyok-1',
    subtopic: 'a-num-hatvanyok',
    levels: ['6-osztaly'],
    title: 'Hatványok összege',
    errorType: 'Alap szorozva a kitevővel',
    problem: 'Számítsd ki: $5^2 + 2^5 + 10^2$.',
    steps: [
      '$5^2 = 5 \\cdot 5 = 25$.',
      '$2^5 = 2 \\cdot 5 = 10$.',
      '$10^2 = 10 \\cdot 10 = 100$.',
      'Az összeg: $25 + 10 + 100 = 135$.',
    ],
    wrongStep: 1,
    options: [
      '$2^5 = 5 \\cdot 5 = 25$.',
      '$2^5 = 2 + 2 + 2 + 2 + 2 = 10$.',
      '$2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$.',
    ],
    correctOption: 2,
    explanation: 'A kitevő azt mutatja meg, hányszor írjuk le szorzótényezőként az alapot. $2^5$ öt darab 2-es szorzata: 32. Az összeg $25 + 32 + 100 = 157$.',
  },
  {
    id: 'afx-num-hatvanyok-2',
    subtopic: 'a-num-hatvanyok',
    levels: ['9-osztaly'],
    title: 'Tört hatványokkal',
    errorType: 'Kitevők összeadása',
    problem: 'Írd fel egyetlen hatványként, majd számítsd ki: $\\dfrac{(2^3)^4 \\cdot 2^5}{2^{10}}$.',
    steps: [
      'Hatvány hatványozása: $(2^3)^4 = 2^{3 + 4} = 2^7$.',
      'A számláló: $2^7 \\cdot 2^5 = 2^{12}$.',
      'Osztásnál a kitevőket kivonjuk: $2^{12} : 2^{10} = 2^2$.',
      'Az eredmény: $2^2 = 4$.',
    ],
    wrongStep: 0,
    options: [
      'Hatvány hatványozása: $(2^3)^4 = 2^{3^4} = 2^{81}$.',
      'Hatvány hatványozása: $(2^3)^4 = 2^{3 \\cdot 4} = 2^{12}$.',
      'Hatvány hatványozása: $(2^3)^4 = (2 \\cdot 3)^4 = 6^4$.',
    ],
    correctOption: 1,
    explanation: 'Hatvány hatványozásakor a kitevőket összeszorozzuk: $(2^3)^4 = 2^{12}$. A számláló $2^{17}$, az eredmény $2^{17} : 2^{10} = 2^7 = 128$.',
  },
  {
    id: 'afx-num-rendszerek-1',
    subtopic: 'a-num-rendszerek',
    levels: ['9-osztaly'],
    title: 'Hármas számrendszerből tízesbe',
    errorType: 'Rossz helyi értékek',
    problem: 'Írd át tízes számrendszerbe: $2102_3$.',
    steps: [
      'A hármas számrendszer helyi értékei jobbról balra: 1, 3, 6, 9.',
      'Az egyes számjegyek valódi értéke balról jobbra: $2 \\cdot 9$, $1 \\cdot 6$, $0 \\cdot 3$, $2 \\cdot 1$.',
      'Ezek összege: $18 + 6 + 0 + 2 = 26$.',
      'Tehát $2102_3 = 26_{10}$.',
    ],
    wrongStep: 0,
    options: [
      'A hármas számrendszer helyi értékei jobbról balra: 1, 10, 100, 1000.',
      'A hármas számrendszer helyi értékei jobbról balra: 3, 9, 27, 81.',
      'A hármas számrendszer helyi értékei jobbról balra: 1, 3, 9, 27.',
    ],
    correctOption: 2,
    explanation: 'A helyi értékek a 3 hatványai: minden helyi érték háromszorosa az előzőnek. Így $2102_3 = 2 \\cdot 27 + 1 \\cdot 9 + 0 \\cdot 3 + 2 \\cdot 1 = 65$.',
  },
  {
    id: 'afx-num-rendszerek-2',
    subtopic: 'a-num-rendszerek',
    levels: ['9-osztaly'],
    title: 'Az 50 kettes számrendszerben',
    errorType: 'Maradékok rossz sorrendben',
    problem: 'Írd át kettes számrendszerbe az 50-et!',
    steps: [
      '$50 : 2 = 25$, maradék 0; $25 : 2 = 12$, maradék 1; $12 : 2 = 6$, maradék 0.',
      '$6 : 2 = 3$, maradék 0; $3 : 2 = 1$, maradék 1; $1 : 2 = 0$, maradék 1.',
      'A maradékokat az elsőtől az utolsóig haladva írjuk le: $010011$.',
      'A szám elején a 0 elhagyható, tehát $50 = 10011_2$.',
    ],
    wrongStep: 2,
    options: [
      'A maradékokat az utolsótól az elsőig haladva írjuk le: $110010$.',
      'Csak az 1-es maradékokat írjuk le: $111$.',
      'A maradékokat felcseréljük (0 helyett 1, 1 helyett 0): $101100$.',
    ],
    correctOption: 0,
    explanation: 'Az első maradék az egyesek helyére kerül, ezért a maradékokat visszafelé kell leírni. $50 = 110010_2$. Ellenőrzés: $32 + 16 + 2 = 50$.',
  },

  // ───────────── 11. Statisztika és valószínűség ─────────────
  {
    id: 'afx-stat-adatok-1',
    subtopic: 'a-stat-adatok',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Mennyi ideig tart az út?',
    errorType: 'Óra és perc átváltása',
    problem: 'A menetrend szerint hány percig tart a busz útja Tapolcáról Pápára?',
    figure: (
      <TimetableCard
        title="Busz menetrendje"
        headers={['Megálló', 'Idő']}
        rows={[
          ['Tapolca', '7:48'],
          ['Sümeg', '8:20'],
          ['Pápa', '9:25'],
        ]}
        maxWidth={280}
      />
    ),
    steps: [
      '7 óra 48 perctől 8 óráig 12 perc telik el.',
      '8 órától 9 óra 25 percig 1 óra 25 perc telik el.',
      'Ez percben $100 + 25 = 125$ perc.',
      'Az út összesen $12 + 125 = 137$ percig tart.',
    ],
    wrongStep: 2,
    options: [
      'Ez percben $1 + 25 = 26$ perc.',
      'Ez percben $60 + 25 = 85$ perc.',
      'Ez percben $60 - 25 = 35$ perc.',
    ],
    correctOption: 1,
    explanation: '1 óra nem 100, hanem 60 perc, ezért 1 óra 25 perc $= 85$ perc. Az út $12 + 85 = 97$ percig tart.',
  },
  {
    id: 'afx-stat-adatok-2',
    subtopic: 'a-stat-adatok',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'A szemüveges fiúk aránya',
    errorType: 'Rossz viszonyítási alap',
    problem: 'A táblázat egy évfolyam 40 tanulójának adatait mutatja. A fiúk hány százaléka szemüveges?',
    figure: (
      <TwoWayTableCard
        colHeaders={['szemüveges', 'nem szemüveges']}
        rowHeaders={['lány', 'fiú']}
        cells={[
          [5, 11],
          [6, 18],
        ]}
        rowTotals={[16, 24]}
        colTotals={[11, 29]}
        grandTotal={40}
        maxWidth={440}
      />
    ),
    steps: [
      'A táblázat szerint 6 szemüveges fiú van.',
      'A keresett arány: $\\frac{6}{40}$.',
      'Egyszerűsítve és bővítve: $\\frac{6}{40} = \\frac{3}{20} = \\frac{15}{100}$.',
      'Tehát a fiúk $15\\%$-a szemüveges.',
    ],
    wrongStep: 1,
    options: [
      'A keresett arány: $\\frac{6}{11}$.',
      'A keresett arány: $\\frac{6}{18}$.',
      'A keresett arány: $\\frac{6}{24}$.',
    ],
    correctOption: 2,
    explanation: 'A kérdés a fiúkra vonatkozik, ezért nem a 40 tanulóhoz, hanem a 24 fiúhoz kell viszonyítani: $\\frac{6}{24} = \\frac{1}{4} = 25\\%$.',
  },
  {
    id: 'afx-stat-diagramok-1',
    subtopic: 'a-stat-diagramok',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Ki hány könyvet olvasott?',
    errorType: 'A fél jel rossz értéke',
    problem: 'A képdiagram azt mutatja, hány könyvet olvastak a gyerekek. Hány könyvvel olvasott többet Csenge, mint Bence?',
    figure: (
      <PictogramFigure
        icon="book"
        rows={[
          { label: 'Anna', count: 3 },
          { label: 'Bence', count: 2.5 },
          { label: 'Csenge', count: 4 },
        ]}
        legendText="8 könyv"
        maxWidth={380}
      />
    ),
    steps: [
      'Csengénél 4 jel van, ez $4 \\cdot 8 = 32$ könyv.',
      'Bencénél 2 egész jel van, ez $2 \\cdot 8 = 16$ könyv.',
      'Bencénél van még egy fél jel, ez 1 könyv.',
      'Bence összesen $16 + 1 = 17$ könyvet olvasott.',
      'Csenge $32 - 17 = 15$ könyvvel olvasott többet.',
    ],
    wrongStep: 2,
    options: [
      'Bencénél van még egy fél jel, ez $8 : 2 = 4$ könyv.',
      'Bencénél van még egy fél jel, ez is 8 könyv.',
      'Bencénél van még egy fél jel, ez $8 : 4 = 2$ könyv.',
    ],
    correctOption: 0,
    explanation: 'Egy egész jel 8 könyvet ér, a fél jel ennek a felét, 4 könyvet. Bence $16 + 4 = 20$ könyvet olvasott, Csenge $32 - 20 = 12$ könyvvel többet.',
  },
  {
    id: 'afx-stat-diagramok-2',
    subtopic: 'a-stat-diagramok',
    levels: ['9-osztaly'],
    title: 'Jegyeladás két hónapban',
    errorType: 'Csonkított tengely',
    problem: 'Az oszlopdiagram egy mozi két havi jegyeladását mutatja. Hány százalékkal több jegyet adtak el júniusban, mint májusban?',
    figure: <BarChartFigure categories={['május', 'június']} series={[{ name: 'jegyek', values: [250, 300] }]} yMin={200} yMax={320} yStep={20} yLabel="db" maxWidth={360} />,
    steps: [
      'A diagramról leolvasva májusban 250 jegyet adtak el.',
      'Júniusban 300 jegyet adtak el.',
      'A júniusi oszlop kétszer olyan magas, ezért júniusban 2-szer annyi jegyet adtak el.',
      'A 2-szeres mennyiség $100\\%$-kal több, mint az eredeti.',
    ],
    wrongStep: 2,
    options: [
      'Júniusban $300 - 250 = 50$-szer annyi jegyet adtak el.',
      'Júniusban $300 : 250 = 1{,}2$-szer annyi jegyet adtak el.',
      'Júniusban $250 : 300 \\approx 0{,}83$-szor annyi jegyet adtak el.',
    ],
    correctOption: 1,
    explanation: 'A függőleges tengely nem 0-tól, hanem 200-tól indul, ezért az oszlopok magassága nem arányos az adatokkal. A leolvasott számokkal kell számolni: $300 : 250 = 1{,}2$, tehát a növekedés $20\\%$.',
  },
  {
    id: 'afx-stat-jellemzok-1',
    subtopic: 'a-stat-jellemzok',
    levels: ['6-osztaly'],
    title: 'A hiányzó ötödik eredmény',
    errorType: 'Rossz darabszám az átlagnál',
    problem: 'Réka öt napon mérte, hány percet futott. Az öt nap átlaga 12 perc. Az első négy napon 10, 14, 9 és 11 percet futott. Hány percet futott az ötödik napon?',
    steps: [
      'Az első négy nap összege: $10 + 14 + 9 + 11 = 44$ perc.',
      'Az öt nap összege az átlagból: $4 \\cdot 12 = 48$ perc.',
      'Az ötödik napon $48 - 44 = 4$ percet futott.',
    ],
    wrongStep: 1,
    options: [
      'Az öt nap összege az átlagból: $44 + 12 = 56$ perc.',
      'Az öt nap összege az átlagból: $12 : 5 = 2{,}4$ perc.',
      'Az öt nap összege az átlagból: $5 \\cdot 12 = 60$ perc.',
    ],
    correctOption: 2,
    explanation: 'Az átlag öt napra vonatkozik, ezért az összeg $5 \\cdot 12 = 60$ perc. Az ötödik napon $60 - 44 = 16$ percet futott.',
  },
  {
    id: 'afx-stat-jellemzok-2',
    subtopic: 'a-stat-jellemzok',
    levels: ['9-osztaly'],
    title: 'Átlag és medián',
    errorType: 'Rendezés nélküli medián',
    problem: 'Hét diák ennyi percet várt a buszra: 8, 12, 3, 21, 9, 5, 5. Mennyivel tér el a várakozási idők átlaga és mediánja?',
    steps: [
      'Az adatok összege: $8 + 12 + 3 + 21 + 9 + 5 + 5 = 63$.',
      'Az átlag: $63 : 7 = 9$ perc.',
      'A hét adat közül a negyedik a középső, ez a 21, tehát a medián 21 perc.',
      'Az eltérés: $21 - 9 = 12$ perc.',
    ],
    wrongStep: 2,
    options: [
      'Nagyság szerint rendezve: 3, 5, 5, 8, 9, 12, 21; a negyedik a 8, tehát a medián 8 perc.',
      'A leggyakoribb adat az 5, tehát a medián 5 perc.',
      'A legkisebb és a legnagyobb adat közepe $(3 + 21) : 2 = 12$, tehát a medián 12 perc.',
    ],
    correctOption: 0,
    explanation: 'A medián a nagyság szerint sorba rendezett adatok közül a középső. Rendezés után a negyedik adat a 8, ezért az eltérés $9 - 8 = 1$ perc.',
  },
  {
    id: 'afx-stat-valoszinuseg-1',
    subtopic: 'a-stat-valoszinuseg',
    levels: ['6-osztaly'],
    title: 'Melyik dobozból húznál?',
    errorType: 'Darabszám az arány helyett',
    problem: 'Csukott szemmel húzunk egy golyót az A vagy a B dobozból. Akkor nyerünk, ha piros golyót húzunk. Melyik dobozt érdemes választani?',
    figure: (
      <UrnMarbleBox
        boxes={[
          { title: 'A doboz', marbles: [{ color: 'piros', count: 3 }, { color: 'kek', count: 3 }] },
          { title: 'B doboz', marbles: [{ color: 'piros', count: 4 }, { color: 'kek', count: 8 }] },
        ]}
        maxWidth={380}
      />
    ),
    steps: [
      'Az A dobozban 6 golyó van, közülük 3 piros.',
      'A B dobozban 12 golyó van, közülük 4 piros.',
      'A B dobozban több a piros golyó, ezért onnan nagyobb eséllyel húzunk pirosat.',
      'Tehát a B dobozt érdemes választani.',
    ],
    wrongStep: 2,
    options: [
      'Mindkét dobozban van piros és kék golyó is, ezért az esély egyenlő.',
      'Az A dobozban a golyók $\\frac{1}{2}$ része piros, a B dobozban csak $\\frac{1}{3}$ része, ezért az A-ból nagyobb az esély.',
      'A B dobozban több a golyó, ezért onnan nagyobb eséllyel húzunk pirosat.',
    ],
    correctOption: 1,
    explanation: 'Az esélyt nem a piros golyók száma, hanem az aránya dönti el. $\\frac{3}{6} = \\frac{1}{2}$ nagyobb, mint $\\frac{4}{12} = \\frac{1}{3}$, ezért az A dobozt érdemes választani.',
  },
  {
    id: 'afx-stat-valoszinuseg-2',
    subtopic: 'a-stat-valoszinuseg',
    levels: ['9-osztaly'],
    title: 'Két kocka, összeg 9',
    errorType: 'Kimaradt esetek',
    problem: 'Egy piros és egy kék szabályos dobókockával dobunk. Mennyi a valószínűsége, hogy a dobott számok összege 9?',
    steps: [
      'Az összes lehetséges eset száma $6 \\cdot 6 = 36$, és ezek egyenlően valószínűek.',
      'A 9 két dobott számból így állhat elő: $3 + 6$ vagy $4 + 5$.',
      'A kedvező esetek száma tehát 2.',
      'A valószínűség: $\\frac{2}{36} = \\frac{1}{18}$.',
    ],
    wrongStep: 2,
    options: [
      'A kedvező esetek száma 3, mert a $(3; 6)$, a $(6; 3)$ és a $(4; 5)$ is jó.',
      'A kedvező esetek száma 9, mert az összegnek 9-nek kell lennie.',
      'A kedvező esetek száma 4: $(3; 6)$, $(6; 3)$, $(4; 5)$ és $(5; 4)$.',
    ],
    correctOption: 2,
    explanation: 'A piros 3 és kék 6 más eset, mint a piros 6 és kék 3; a 36 esetben is külön számoltuk őket. A kedvező esetek száma 4, a valószínűség $\\frac{4}{36} = \\frac{1}{9}$.',
  },
];
