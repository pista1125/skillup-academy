import type { ExamType, LessonBlock } from '../../../types';
import { DotPattern, IoMachine, JumpSequence, MatchFigures, PeriodPattern, RuleTable, Staircase } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SHAPE3 = [
  { s: 'triangle', c: 'piros' },
  { s: 'circle', c: 'kék' },
  { s: 'square', c: 'sárga' },
] as const;

export const sorozatokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a sorozatos feladat jellemzően **alakzatsorozattal** vagy **táblázattal** indul, és a részkérdések egyre messzebbre visznek: előbb a következő ábra, aztán a 20. vagy 50., végül gyakran az, hogy **hányadik** ábrához kell adott mennyiség, vagy hogy egyáltalán **létezik-e** ilyen ábra. Itt a képlet ($a_n = a_1 + (n - 1) \\cdot d$) és a rajz értelmezése a gyors út.`,
    typicalTasks: [
      'Hány gyufaszál / négyzet / pötty kell a 10. (20., 50.) ábrához?',
      'Add meg az $n$-edik tagot $n$ segítségével, és indokold a rajzból!',
      'Hányadik ábrához kell pontosan 100 gyufa? Van-e olyan ábra, amelyhez 250 kell?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén gyakoriak a **gyufaszálas** és **kockás** alakzatsorozatok, a szabálytáblázatok és az ismétlődő minták. Az első kérdés még kijön rajzolással, a későbbiekhez viszont **szabály** kell: a 20. tag kiszámolása végigszámolás nélkül, vagy egy ismétlődő minta 100. eleme maradékos osztással.`,
    typicalTasks: [
      'Hány gyufa kell a 10. ábrához? Miért?',
      'Mi a minta 100. eleme?',
      'Egészítsd ki a táblázatot, és fogalmazd meg a szabályt!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén gyakran kérik, hogy **folytasd** a sorozatot, **pótold** a hiányzó tagot, egészítsd ki a „gép” táblázatát, vagy rajzold tovább az ábrákat. Sokszor azt is kérdezik, hogy **milyen szabály** szerint képezték a sorozatot: ezt mondd ki pontosan, az első taggal és a lépéssel együtt.`,
    typicalTasks: [
      'Folytasd a sorozatot két taggal! Milyen szabály szerint készült?',
      'Mi kerül a hiányzó helyekre?',
      'Mit ad ki a gép? Mit tettünk bele, ha 15 jött ki?',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Folytasd a sorozatokat!',
    difficulty: 1,
    basedOn: 'Lépések a tagok között',
    problem: `Folytasd mindegyik sorozatot két taggal!
a) 5, 9, 13, 17, …
b) 96, 48, 24, …
c) 2, 7, 5, 10, 8, …`,
    steps: [
      {
        text: `**a)** Írjuk a lépéseket a tagok közé: mindenhol **+4**. A következő két tag: $17 + 4 = 21$ és $21 + 4 = 25$.`,
        figure: <JumpSequence terms={[5, 9, 13, 17, '?', '?']} jumps={['+4', '+4', '+4', '?', '?']} />,
      },
      {
        text: `**b)** A különbségek (48, 24) nem egyformák, de minden tag az előző **fele**: $96 : 2 = 48$, $48 : 2 = 24$. Tovább: $24 : 2 = 12$, $12 : 2 = 6$.`,
        figure: <JumpSequence terms={[96, 48, 24, '?', '?']} jumps={[':2', ':2', '?', '?']} />,
      },
      {
        text: `**c)** A lépések: $+5$, $-2$, $+5$, $-2$. A lépések **váltakoznak**. A következő lépés $+5$, majd $-2$: $8 + 5 = 13$, $13 - 2 = 11$.`,
        figure: <JumpSequence terms={[2, 7, 5, 10, 8, '?', '?']} jumps={['+5', '−2', '+5', '−2', '?', '?']} />,
      },
    ],
    answer: `a) 21, 25; b) 12, 6; c) 13, 11.`,
  },
  {
    type: 'example',
    title: 'Hiányzó tagok',
    difficulty: 1,
    basedOn: 'A szabály szavakkal és a hiányzó tag',
    problem: `Pótold a hiányzó tagokat, és fogalmazd meg a sorozat szabályát!

12, ?, 26, 33, ?, 47`,
    figure: <JumpSequence terms={[12, '?', 26, 33, '?', 47]} />,
    steps: [
      { text: `Ahol két szomszédos tag ismert: $33 - 26 = 7$. Valószínű szabály: **mindig 7-tel nő**.` },
      {
        text: `Pótoljuk a hiányzó tagokat: $12 + 7 = 19$, és ellenőrizzük: $19 + 7 = 26$ ✓. Hasonlóan $33 + 7 = 40$, és $40 + 7 = 47$ ✓.`,
        figure: <JumpSequence terms={[12, 19, 26, 33, 40, 47]} jumps={['+7', '+7', '+7', '+7', '+7']} />,
      },
      { text: `A szabály teljes megfogalmazása: **az első tag 12, és minden további tag 7-tel nagyobb az előzőnél.**` },
    ],
    answer: `A hiányzó tagok: **19** és **40**. Szabály: az első tag 12, és minden tag 7-tel nagyobb az előzőnél.`,
  },
  {
    type: 'example',
    title: 'Milyen alakzat lesz a 17.?',
    difficulty: 1,
    basedOn: 'Ismétlődő minták',
    levels: NEGYEDIK,
    problem: `Dóri ismétlődő mintát rajzol: piros háromszög, kék kör, sárga négyzet, piros háromszög, kék kör, sárga négyzet, …
a) Milyen lesz a 17. alakzat?
b) Hány kék kör van az első 17 alakzat között?`,
    figure: <PeriodPattern items={[...SHAPE3, ...SHAPE3, SHAPE3[0], SHAPE3[1]]} ask="17." />,
    steps: [
      {
        text: `Az ismétlődő csoport: háromszög, kör, négyzet, tehát **3** alakzatból áll. A csoportok végén mindig négyzet van: a 3., 6., 9., 12., 15. helyen.`,
        figure: <PeriodPattern items={[...SHAPE3, ...SHAPE3, ...SHAPE3]} period={3} />,
      },
      { text: `**a)** A 15. alakzattal ér véget az 5. csoport. Utána újra kezdődik: a 16. piros háromszög, a **17. kék kör**.` },
      { text: `**b)** Minden teljes csoportban 1 kék kör van: az első 15 alakzatban 5. A 16. háromszög, a 17. kör, ez még 1. Összesen $5 + 1 = 6$.` },
    ],
    answer: `a) kék kör; b) 6 kék kör.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Számológép',
    difficulty: 2,
    basedOn: 'Bemenet és kimenet: gép és táblázat',
    levels: NEGYEDIK,
    problem: `A gép a beírt számot megszorozza 2-vel, majd hozzáad 1-et. Egészítsd ki a táblázatot!`,
    figure: <RuleTable labels={['bemenet', 'kimenet']} top={[3, 5, '?', 10]} bottom={[7, '?', 15, '?']} />,
    steps: [
      {
        text: `Ellenőrizzük az első oszlopon, jól értjük-e a gépet: $3 \\cdot 2 = 6$, $6 + 1 = 7$ ✓.`,
        figure: <IoMachine rule="· 2, majd + 1" input="3" output="7" />,
      },
      { text: `Az 5-ből: $5 \\cdot 2 + 1 = 11$. A 10-ből: $10 \\cdot 2 + 1 = 21$.` },
      {
        text: `A harmadik oszlopban a **kimenetet** tudjuk (15), visszafelé kell számolni: fordított sorrendben, ellenkező művelettel. Először elveszünk 1-et: $15 - 1 = 14$, aztán elosztjuk 2-vel: $14 : 2 = 7$. Ellenőrzés: $7 \\cdot 2 + 1 = 15$ ✓.`,
      },
    ],
    answer: `A hiányzó számok: 5 → **11**, **7** → 15, 10 → **21**.`,
  },
  {
    type: 'example',
    title: 'Gyufaháromszögek',
    difficulty: 2,
    basedOn: 'Növekvő alakzatsorozatok',
    levels: NEGYEDIK,
    problem: `Andris gyufaszálakból háromszögeket rak ki egy sorban, az ábrák szerint.
a) Hány gyufa kell a 4. és az 5. ábrához?
b) Hányadik ábrához kell 15 gyufa?`,
    figure: <MatchFigures kind="triangles" counts={[1, 2, 3]} unknown />,
    steps: [
      { text: `Számoljuk meg a gyufákat: az 1. ábrán **3**, a 2.-on **5**, a 3.-on **7**.` },
      {
        text: `Nézzük a rajzot: minden új háromszöghöz csak **2** gyufa kell, mert az egyik oldala közös az előző háromszöggel. Ezért a sorozat mindig 2-vel nő: 3, 5, 7, …`,
        figure: <MatchFigures kind="triangles" counts={[1, 2, 3]} showCounts />,
      },
      { text: `**a)** 4. ábra: $7 + 2 = 9$ gyufa. 5. ábra: $9 + 2 = 11$ gyufa.` },
      { text: `**b)** Folytassuk: 6. ábra 13, 7. ábra **15** gyufa.` },
    ],
    answer: `a) 9 és 11 gyufa; b) a 7. ábrához.`,
  },

  {
    type: 'example',
    title: 'Kétsoros gyufarács',
    difficulty: 2,
    basedOn: 'Növekvő alakzatsorozatok',
    levels: FELSO,
    problem: `Gyufaszálakból két sor magas négyzetrácsot rakunk ki, az ábrák szerint egyre hosszabbat.
a) Hány gyufa kell a 10. ábrához?
b) Hányadik ábrához kell 102 gyufa?`,
    figure: <MatchFigures kind="squares" rows={2} counts={[1, 2, 3]} unknown />,
    steps: [
      {
        text: `Számoljunk: az 1. ábrán 7, a 2.-on 12, a 3.-on 17 gyufa van. A sorozat mindig **5**-tel nő.`,
        figure: <MatchFigures kind="squares" rows={2} counts={[1, 2, 3]} showCounts />,
      },
      { text: `*Miért 5?* Minden új oszlophoz 3 vízszintes gyufa (fent, középen, lent) és 2 függőleges gyufa (a jobb oldalon) kell. A bal oldali függőlegesek az előző oszlopéval közösek.` },
      { text: `**a)** Az 1. ábrától a 10.-ig 9 lépés van: $7 + 9 \\cdot 5 = 52$. *Másképp a rajzból:* a bal szélen 2 függőleges gyufa, és mind a 10 oszlophoz 5: $2 + 10 \\cdot 5 = 52$ ✓.` },
      { text: `**b)** A bal szél 2 gyufáján felül $102 - 2 = 100$ gyufa jut az oszlopokra, oszloponként 5: $100 : 5 = 20$ oszlop. Ellenőrzés: $7 + 19 \\cdot 5 = 102$ ✓.` },
    ],
    answer: `a) 52 gyufa; b) a 20. ábrához.`,
  },
  {
    type: 'example',
    title: 'MATEKMATEK…',
    difficulty: 2,
    basedOn: 'Ismétlődő minták',
    levels: FELSO,
    problem: `Egy hosszú papírcsíkra újra és újra ugyanazt írták: MATEKMATEKMATEK…
a) Melyik betű áll a 100. helyen?
b) Melyik betű áll a 2026. helyen?
c) Hány K betű van az első 2026 betű között?`,
    steps: [
      {
        text: `Az ismétlődő csoport a MATEK szó, **5** betűből áll. A csoportok mindig K-val érnek véget: az 5., 10., 15., … helyen.`,
        figure: (
          <PeriodPattern
            items={[...'MATEKMATEK'].map((t) => ({ s: 'letter' as const, t }))}
            period={5}
          />
        ),
      },
      { text: `**a)** $100 : 5 = 20$, maradék **0**. A 100. betűvel éppen a 20. csoport ér véget, tehát ez a csoport **utolsó** betűje: **K**.` },
      { text: `**b)** $2026 : 5 = 405$, maradék **1** (mert $5 \\cdot 405 = 2025$). 405 teljes csoport után a következő csoport 1. betűje jön: **M**.` },
      { text: `**c)** Minden teljes csoportban 1 K van: 405 csoportban 405. A 2026. betű M, az nem K. Tehát **405** K betű van.` },
    ],
    answer: `a) K; b) M; c) 405.`,
  },
  {
    type: 'example',
    title: 'A 20. és az 50. tag',
    difficulty: 2,
    basedOn: 'A távoli tag kiszámolása',
    levels: FELSO,
    problem: `Számold ki a 7, 11, 15, 19, … sorozat 20. és 50. tagját, végigszámolás nélkül!`,
    figure: <JumpSequence terms={[7, 11, 15, 19]} jumps={['+4', '+4', '+4']} ellipsis showIndex />,
    steps: [
      { text: `A sorozat mindig **4-gyel** nő, az első tag 7.` },
      { text: `A 20. tagig az 1. tagtól **19** lépés van: $7 + 19 \\cdot 4 = 7 + 76 = 83$.` },
      { text: `Az 50. tagig **49** lépés: $7 + 49 \\cdot 4 = 7 + 196 = 203$.` },
      { text: `*Ellenőrzés más úton:* a tag = 4 · sorszám + 3 (mert $4 \\cdot 1 + 3 = 7$). Ebből $4 \\cdot 20 + 3 = 83$ ✓ és $4 \\cdot 50 + 3 = 203$ ✓.` },
    ],
    answer: `A 20. tag **83**, az 50. tag **203**.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Képlet és visszafelé',
    difficulty: 3,
    basedOn: 'Az n-edik tag képlete',
    levels: NYOLCADIK,
    problem: `Adott a 7, 13, 19, 25, … sorozat, amely mindig ugyanannyival nő.
a) Add meg az $n$-edik tag képletét!
b) Hányadik tag a 121?
c) Tagja-e a sorozatnak a 250?
d) Melyik a sorozat első 500-nál nagyobb tagja?`,
    steps: [
      { text: `**a)** $a_1 = 7$, $d = 6$. $a_n = 7 + (n - 1) \\cdot 6 = 6n + 1$. *Ellenőrzés:* $a_1 = 7$ ✓, $a_2 = 13$ ✓.` },
      { text: `**b)** $6n + 1 = 121 \\Rightarrow 6n = 120 \\Rightarrow n = 20$. A 121 a **20.** tag.` },
      { text: `**c)** $6n + 1 = 250 \\Rightarrow 6n = 249$. A 249 nem osztható 6-tal ($6 \\cdot 41 = 246$, $6 \\cdot 42 = 252$), tehát $n$ nem egész: a 250 **nem tagja** a sorozatnak.` },
      { text: `**d)** $6n + 1 > 500 \\Rightarrow 6n > 499 \\Rightarrow n > 83{,}1\\ldots$ A legkisebb ilyen egész $n = 84$, és $a_{84} = 6 \\cdot 84 + 1 = 505$. *Ellenőrzés:* $a_{83} = 499$, ez még nem nagyobb 500-nál ✓.` },
    ],
    answer: `a) $a_n = 6n + 1$; b) a 20. tag; c) nem tagja; d) az 505 (a 84. tag).`,
  },
  {
    type: 'example',
    title: 'Háromszögszámok',
    difficulty: 3,
    basedOn: 'Növekvő alakzatsorozatok',
    levels: NYOLCADIK,
    problem: `Pöttyökből háromszögeket rakunk ki az ábra szerint.
a) Hány pötty van a 6. ábrán?
b) Hány pötty van a 20. ábrán?
c) Hányadik ábrán van 78 pötty?`,
    figure: <DotPattern kind="triangle" ns={[1, 2, 3, 4]} showValues={false} unknown />,
    steps: [
      { text: `A pöttyök száma: 1, 3, 6, 10, … A lépések: +2, +3, +4, tehát az $n$-edik ábrán $1 + 2 + \\ldots + n$ pötty van.` },
      { text: `**a)** Folytatjuk: $10 + 5 = 15$, $15 + 6 = 21$. A 6. ábrán **21** pötty van.` },
      { text: `**b)** A 20-ig nem érdemes végigadni. Két egyforma háromszögből egy 20 soros, 21 oszlopos téglalap lesz, ennek fele: $\\frac{20 \\cdot 21}{2} = 210$.` },
      { text: `**c)** $\\frac{n(n + 1)}{2} = 78 \\Rightarrow n(n + 1) = 156$. Két szomszédos egész szám szorzata: $12 \\cdot 13 = 156$, tehát $n = 12$. *Ellenőrzés:* $\\frac{12 \\cdot 13}{2} = 78$ ✓.` },
    ],
    answer: `a) 21; b) 210; c) a 12. ábrán.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Csak az első lépést nézted',
    wrong: `„A 3, 6, 12, 24, … sorozatban $6 - 3 = 3$, tehát mindig 3-mal nő, a következő tag 27.”`,
    why: `A második lépés már $12 - 6 = 6$, a harmadik $24 - 12 = 12$. A „+3” csak az első lépésre igaz.`,
    right: `Minden tag az előző **kétszerese**: a következő tag $24 \\cdot 2 = 48$. Mindig ellenőrizd a szabályt az összes tagon!`,
  },
  {
    type: 'mistake',
    title: 'Eggyel több lépés',
    levels: FELSO,
    wrong: `„A 7, 11, 15, … sorozat 20. tagja: $7 + 20 \\cdot 4 = 87$.”`,
    why: `Az 1. tagtól a 20.-ig csak **19** lépés van: az első taghoz még nem adtunk hozzá semmit. Ellenőrizd kis számmal: a 2. tag $7 + 1 \\cdot 4 = 11$, nem $7 + 2 \\cdot 4$.`,
    right: `$7 + 19 \\cdot 4 = 83$.`,
  },
  {
    type: 'mistake',
    title: 'A 0 maradék',
    levels: FELSO,
    wrong: `„MATEKMATEK… 100. betűje: $100 : 5 = 20$, maradék 0, tehát a csoport 0. betűje… ilyen nincs, legyen az első: M.”`,
    why: `A 0 maradék azt jelenti, hogy a 100. betűvel **éppen véget ér** egy csoport.`,
    right: `A 100. betű a csoport **utolsó** betűje: **K**. (A 101. lenne M.)`,
  },
  {
    type: 'tip',
    title: 'Írd ki a lépéseket!',
    body: `Mielőtt bármit számolnál, írd a tagok közé (ívekkel) a lépéseket. Így ránézésre látszik, állandó-e a lépés, váltakozik-e, vagy egyre nagyobb, és nem csúszol el egyetlen rossz különbségen.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a képletet az első tagokon',
    levels: NYOLCADIK,
    body: `Ha felírtál egy képletet, helyettesíts be $n = 1$-et és $n = 2$-t. Ha nem a sorozat első két tagját kapod, rossz a képlet. Ez 10 másodperc, és sok pontot megment.`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Gyufaházak',
    points: 5,
    levels: NYOLCADIK,
    problem: `Gyufaszálakból egymás mellé épített házakat rakunk ki az ábra szerint (a szomszédos házak fala közös).
a) Hány gyufa kell 4 házhoz?
b) Add meg, hány gyufa kell $n$ házhoz, és indokold a rajz alapján!
c) Legfeljebb hány házat rakhatunk ki 200 gyufából, és ekkor hány gyufa marad?
d) Lehet-e pontosan 150 gyufát úgy felhasználni, hogy egy se maradjon?`,
    figure: <MatchFigures kind="houses" counts={[1, 2, 3]} unknown />,
    steps: [
      {
        text: `**a)** A gyufák száma: 6, 11, 16, … Mindig 5-tel nő, így 4 házhoz $16 + 5 = 21$ gyufa kell.`,
        figure: <MatchFigures kind="houses" counts={[1, 2, 3]} showCounts />,
      },
      {
        text: `**b)** A rajzból: a bal szélen van **1** függőleges fal, és minden házhoz még **5** gyufa tartozik (padló, mennyezet, jobb oldali fal, két tetőgyufa). Ezért $n$ házhoz $5n + 1$ gyufa kell. *Ellenőrzés:* $n = 1$: 6 ✓, $n = 2$: 11 ✓.`,
      },
      {
        text: `**c)** $5n + 1 \\le 200 \\Rightarrow 5n \\le 199 \\Rightarrow n \\le 39{,}8$. Legfeljebb **39** ház fér ki, ehhez $5 \\cdot 39 + 1 = 196$ gyufa kell, így **4** marad. (40 házhoz már 201 gyufa kellene.)`,
      },
      {
        text: `**d)** $5n + 1 = 150 \\Rightarrow 5n = 149$, ami nem osztható 5-tel, tehát **nem lehet**. (29 házhoz 146, 30 házhoz 151 gyufa kell; a 150 a kettő közé esik.)`,
      },
    ],
    answer: `a) 21; b) $5n + 1$; c) 39 ház, 4 gyufa marad; d) nem lehet.`,
    scoring: [
      `a) 1 pont.`,
      `b) 2 pont: 1 pont a helyes képletért, 1 pont a rajzon alapuló indoklásért (1 + minden házhoz 5).`,
      `c) 1 pont: a 39 ház és a 4 maradék gyufa együtt.`,
      `d) 1 pont: a válasz indoklással (149 nem osztható 5-tel).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Színházi sorok',
    points: 4,
    levels: HATODIK,
    problem: `Egy színházteremben az 1. sorban 14 szék van, és minden további sorban 2-vel több, mint az előtte lévőben.
a) Hány szék van az 5. sorban?
b) Hány szék van a 20. sorban?
c) Hányadik sorban van 40 szék?`,
    figure: <RuleTable labels={['sor', 'székek']} top={['1.', '2.', '3.', '…', '20.']} bottom={[14, 16, 18, '…', '?']} labelWidth={74} />,
    steps: [
      { text: `**a)** Az 1. sortól az 5.-ig 4 lépés van, minden lépés +2: $14 + 4 \\cdot 2 = 22$. (Végigszámolva is: 14, 16, 18, 20, **22**.)` },
      { text: `**b)** A 20. sorig **19** lépés van: $14 + 19 \\cdot 2 = 14 + 38 = 52$.` },
      { text: `**c)** A 14-től a 40-ig $40 - 14 = 26$ széket kell „hozzáadni”, soronként 2-t: $26 : 2 = 13$ lépés. Az 1. sor után 13 lépéssel a **14.** sorhoz jutunk. *Ellenőrzés:* $14 + 13 \\cdot 2 = 40$ ✓.` },
    ],
    answer: `a) 22; b) 52; c) a 14. sorban.`,
    scoring: [
      `a) 1 pont.`,
      `b) 1 pont: helyes számolás (19 lépés) és eredmény.`,
      `c) 2 pont: 1 pont a lépések számáért (13), 1 pont a helyes sorszámért (14., nem 13.).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Lépcsők',
    points: 3,
    levels: NEGYEDIK,
    problem: `Panni kis négyzetekből lépcsőket rak ki az ábra szerint.
a) Hány négyzetből áll a 4. és az 5. lépcső?
b) Fogalmazd meg, hogyan nő a négyzetek száma!
c) Hány négyzetből áll a 7. lépcső?`,
    figure: <Staircase ns={[1, 2, 3]} unknown />,
    steps: [
      { text: `Számoljuk meg: az 1. lépcső 1, a 2. lépcső 3, a 3. lépcső 6 négyzetből áll. A lépések: +2, +3.` },
      {
        text: `**a)** Minden új lépcsőhöz egy új, eggyel magasabb oszlop kerül a jobb szélre. A 4. lépcsőhöz egy 4 magas oszlop jön: $6 + 4 = 10$. Az 5.-hez egy 5 magas: $10 + 5 = 15$.`,
        figure: <JumpSequence terms={[1, 3, 6, 10, 15]} jumps={['+2', '+3', '+4', '+5']} showIndex />,
      },
      { text: `**b)** Az 1. lépcső 1 négyzet, és minden következő lépcsőhöz **mindig eggyel több** négyzetet teszünk, mint az előző alkalommal: +2, +3, +4, +5, …` },
      { text: `**c)** 6. lépcső: $15 + 6 = 21$; 7. lépcső: $21 + 7 = 28$.` },
    ],
    answer: `a) 10 és 15; b) mindig eggyel többet adunk hozzá, mint az előző lépésben (+2, +3, +4, …); c) 28.`,
    scoring: [`a) 1 pont: mindkét szám helyes.`, `b) 1 pont: érthető, helyes szabály.`, `c) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
