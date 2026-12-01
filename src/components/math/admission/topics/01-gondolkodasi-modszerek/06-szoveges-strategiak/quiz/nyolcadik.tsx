import type { PracticeQuizSet } from '../../../../types';
import { BackwardChain, LogicGrid, TapeDiagram, TrialTable, grid } from '../figures';

/**
 * 1.6 Szöveges feladatok stratégiái – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Szint: visszafelé következtetés összetett lépésekkel („a felét és még 2-t”), törtrészes szalag, szalagból egyenlet,
 * próbálgatás ugrással, logikai táblázat rejtett kizárással, becslés, szűrés több feltétellel, ellenőrzés a szöveg alapján.
 */
export const szovegesQuizNyolcadik: PracticeQuizSet = {
  // ── Könnyű: egy lépés, alapfogalom ─────────────────────────
  easy: [
    {
      id: 'szv8-e-1',
      question: `Gondoltam egy számra. Megszoroztam 4-gyel, hozzáadtam 12-t, és 60-at kaptam. Melyik számra gondoltam?`,
      options: ['3', '18', '12', '15'],
      correctAnswer: 2,
      explanation: `Hátulról, fordított műveletekkel: $60 - 12 = 48$, $48 : 4 = 12$. A 3 a rossz sorrend ($60 : 4 - 12$), a 18 a rossz előjel ($(60 + 12) : 4$).`,
      questionTypeBadge: 'Visszafelé',
      figure: <BackwardChain boxes={['?', '', '60']} ops={['· 4', '+ 12']} />,
    },
    {
      id: 'szv8-e-2',
      question: `Bea $x$ forintot kapott. Anna 500 Ft-tal kevesebbet kapott, mint Bea háromszorosa. Melyik kifejezés írja le Anna pénzét?`,
      options: ['$3(x - 500)$', '$3x - 500$', '$x - 1500$', '$500 - 3x$'],
      correctAnswer: 1,
      explanation: `Bea háromszorosa $3x$, ennél 500-zal kevesebb: $3x - 500$. A $3(x - 500)$ azt jelentené, hogy Bea pénzéből vonunk le 500-at, és azt szorozzuk 3-mal.`,
      questionTypeBadge: 'Ábráról kifejezés',
      figure: (
        <TapeDiagram
          unit={80}
          rows={[
            { label: 'Bea', segs: [{ w: 1, text: 'x' }] },
            { label: 'Anna', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }, { w: 0.5 }, { w: 0.5, text: '500', tone: 'ghost' }] },
          ]}
        />
      ),
    },
    {
      id: 'szv8-e-3',
      question: `Valaki elköltötte a pénze $\\frac{2}{5}$ részét, majd a **maradék** felét. Az egész pénz hányad része maradt meg?`,
      options: ['$\\frac{1}{10}$', '$\\frac{1}{2}$', '$\\frac{3}{5}$', '$\\frac{3}{10}$'],
      correctAnswer: 3,
      explanation: `Az első költés után $\\frac{3}{5}$ maradt, ennek a fele maradt meg: $\\frac{1}{2} \\cdot \\frac{3}{5} = \\frac{3}{10}$. Az $\\frac{1}{10}$ akkor jön ki, ha a felét az egész pénzre érted.`,
      questionTypeBadge: 'Maradék',
    },
    {
      id: 'szv8-e-4',
      question: `Két szám összege 52, és az egyik háromszorosa a másiknak. A kisebbik szám legyen $x$. Melyik egyenlet írja le a feladatot?`,
      options: ['$x + 3 = 52$', '$3x = 52$', '$x + 3x = 52$', '$x + x + 3 = 52$'],
      correctAnswer: 2,
      explanation: `A kisebbik $x$, a nagyobbik $3x$, és az összegük 52: $x + 3x = 52$. Ebből $x = 13$, a nagyobbik 39. A $3x = 52$ elfelejti a kisebbik számot.`,
      questionTypeBadge: 'Egyenlet felírása',
    },
    {
      id: 'szv8-e-5',
      question: `Három testvér együtt 31 500 Ft-ot gyűjtött. Melyik összeg **nem lehet** annak a gyűjtése, aki a legtöbbet gyűjtötte?`,
      options: ['9800 Ft', '11 200 Ft', '14 000 Ft', '20 500 Ft'],
      correctAnswer: 0,
      explanation: `Egy testvérre átlagosan $31\\,500 : 3 = 10\\,500$ Ft jut. A legtöbbet gyűjtő legalább ennyit gyűjtött, így 9800 Ft nem lehet. (Ha mindenki legfeljebb 9800 Ft-ot gyűjtött volna, együtt legfeljebb 29 400 Ft lenne.)`,
      questionTypeBadge: 'Becslés',
    },
    {
      id: 'szv8-e-6',
      question: `Egy logikai feladatban ez áll: „A tanár fiatalabb Bencénél, és Bence húga az orvos.” Mi következik **biztosan** Bencéről?`,
      options: ['Bence a tanár', 'se nem tanár, se nem orvos', 'Bence az orvos', 'Bence a legidősebb'],
      correctAnswer: 1,
      explanation: `Két rejtett kizárás: a tanár Bencétől különböző ember (fiatalabb nála), az orvos pedig Bence húga, tehát szintén nem Bence. A táblázatba két ✗ kerül.`,
      questionTypeBadge: 'Rejtett kizárás',
    },
    {
      id: 'szv8-e-7',
      question: `Egy kölcsönzőben kerékpárok és triciklik vannak: összesen 15 jármű és 37 kerék. Hány **tricikli** van?`,
      options: ['8', '22', '5', '7'],
      correctAnswer: 3,
      explanation: `Csupa kerékpárral 30 kerék lenne, hiányzik 7. Egy kerékpár → tricikli csere 1 kereket ad, tehát 7 tricikli (és 8 kerékpár). Ellenőrzés: $8 \\cdot 2 + 7 \\cdot 3 = 37$.`,
      questionTypeBadge: 'Ugrás a jó sorhoz',
      figure: (
        <TrialTable
          headers={['kerékpár', 'tricikli', 'jármű', 'kerék']}
          rows={[
            ['15', '0', '15', '30'],
            ['14', '1', '15', '31'],
            ['?', '?', '15', '37'],
          ]}
        />
      ),
    },
    {
      id: 'szv8-e-8',
      question: `Egy szám $\\frac{3}{4}$ része 27. Melyik ez a szám?`,
      options: ['36', '20,25', '108', '9'],
      correctAnswer: 0,
      explanation: `A 3 egység 27, így 1 egység $27 : 3 = 9$, a teljes szám 4 egység: $4 \\cdot 9 = 36$. A 20,25 akkor jön ki, ha a 27-nek veszed a $\\frac{3}{4}$ részét.`,
      questionTypeBadge: 'Törtrész',
      figure: (
        <TapeDiagram
          unit={70}
          labelWidth={50}
          rows={[{ label: 'szám', segs: [{ w: 1 }, { w: 1 }, { w: 1 }, { w: 1, tone: 'ghost' }] }]}
          braces={[
            { row: 0, from: 0, to: 3, text: '27', side: 'top' },
            { row: 0, from: 0, to: 4, text: '?' },
          ]}
        />
      ),
    },
    {
      id: 'szv8-e-9',
      question: `Keresünk egy számot: kétjegyű, a 13 többszöröse, páros, és nagyobb 40-nél. Melyik feltétellel érdemes **kezdeni** a szűrést?`,
      options: ['kétjegyű', 'páros', 'a 13 többszöröse', 'nagyobb 40-nél'],
      correctAnswer: 2,
      explanation: `A legszigorúbb feltétel adja a legrövidebb listát: kétjegyű 13-többszörös csak 7 van (13, 26, …, 91). Ebből páros és 40-nél nagyobb: 52 és 78.`,
      questionTypeBadge: 'Szűrés',
    },
    {
      id: 'szv8-e-10',
      question: `Apa most háromszor annyi idős, mint a fia, és 30 évvel idősebb nála. Hány éves a fia?`,
      options: ['10', '45', '30', '15'],
      correctAnswer: 3,
      explanation: `A fiú 1 egység, apa 3 egység; a különbség 2 egység $= 30$ év, így a fiú 15, apa 45 éves. A 10 akkor jön ki, ha a 30-at 3 egységnek veszed.`,
      questionTypeBadge: 'Életkor',
    },
  ],
  // ── Közepes: több lépés, szöveges helyzet ──────────────────
  medium: [
    {
      id: 'szv8-m-1',
      question: `Három barát együtt 2850 Ft-ot költött. Bori kétszer annyit, mint Cili, Ádám pedig 450 Ft-tal többet, mint Bori. Mennyit költött **Ádám**?`,
      options: ['480 Ft', '960 Ft', '1410 Ft', '1500 Ft'],
      correctAnswer: 2,
      explanation: `Cili $x$, Bori $2x$, Ádám $2x + 450$: $5x + 450 = 2850$, így $x = 480$. Bori 960 Ft, Ádám 1410 Ft. Ellenőrzés: $480 + 960 + 1410 = 2850$.`,
      questionTypeBadge: 'Szalagból egyenlet',
      figure: (
        <TapeDiagram
          unit={64}
          rows={[
            { label: 'Cili', segs: [{ w: 1, text: 'x' }] },
            { label: 'Bori', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }] },
            { label: 'Ádám', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }, { w: 0.8, text: '450', tone: 'extra' }] },
          ]}
          total="2850"
        />
      ),
    },
    {
      id: 'szv8-m-2',
      question: `Kata a pénze $\\frac{3}{8}$ részét elköltötte, majd a **maradék** $\\frac{2}{5}$ részét is. Így 1800 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['8000 Ft', '4800 Ft', '2880 Ft', '3000 Ft'],
      correctAnswer: 1,
      explanation: `Az első költés után $\\frac{5}{8}$ maradt, ennek $\\frac{3}{5}$ része maradt meg: $\\frac{3}{5} \\cdot \\frac{5}{8} = \\frac{3}{8}$ rész $= 1800$ Ft. Egy nyolcad 600 Ft, az egész 4800 Ft. Ellenőrzés: 1800 Ft-ot költött, maradt 3000, ebből 1200-at, marad 1800. A 8000 Ft a „maradék” elfelejtésének eredménye.`,
      questionTypeBadge: 'Visszafelé törttel',
    },
    {
      id: 'szv8-m-3',
      question: `Gergő a matricái felét és még 3-at elcserélte, majd a megmaradtak harmadát és még 2-t elajándékozta. Így 10 matricája maradt. Hány matricája volt eredetileg?`,
      options: ['36', '48', '42', '30'],
      correctAnswer: 2,
      explanation: `Visszafelé: $10 + 2 = 12$, ez a második lépés előtti mennyiség $\\frac{2}{3}$ része, így az 18. Majd $18 + 3 = 21$, ez a fele, az eredeti $42$. Ellenőrzés: $42 \\to 42 - 24 = 18 \\to 18 - 8 = 10$.`,
      questionTypeBadge: 'Összetett lépések',
    },
    {
      id: 'szv8-m-4',
      question: `Egy moziban 45 jegyet adtak el: 1200 Ft-os felnőtt- és 800 Ft-os diákjegyeket, összesen 41 200 Ft értékben. Hány **felnőttjegy** fogyott?`,
      options: ['32', '13', '12', '26'],
      correctAnswer: 1,
      explanation: `Csupa diákjeggyel $45 \\cdot 800 = 36\\,000$ Ft lenne, hiányzik 5200 Ft. Egy csere 400 Ft-ot ad: $5200 : 400 = 13$ felnőttjegy (és 32 diákjegy). Ellenőrzés: $15\\,600 + 25\\,600 = 41\\,200$.`,
      questionTypeBadge: 'Ugrás a jó sorhoz',
      figure: (
        <TrialTable
          headers={['felnőtt', 'diák', 'jegyek', 'bevétel (Ft)']}
          rows={[
            ['0', '45', '45', '36 000'],
            ['1', '44', '45', '36 400'],
            ['?', '?', '45', '41 200'],
          ]}
        />
      ),
    },
    {
      id: 'szv8-m-5',
      question: `Apa most 40, a fia 12 éves. Hány év múlva lesz apa éppen kétszer annyi idős, mint a fia?`,
      options: ['16', '28', '14', '8'],
      correctAnswer: 0,
      explanation: `A korkülönbség mindig 28 év. Amikor apa kétszer annyi idős, a különbség éppen a fiú kora: a fiú ekkor 28 éves. Ez $28 - 12 = 16$ év múlva lesz (apa 56). A 28 a fiú akkori kora.`,
      questionTypeBadge: 'Életkor',
    },
    {
      id: 'szv8-m-6',
      question: `Anna, Bella, Cecília és Dóra négy különböző sportot űz: úszás, tenisz, kosárlabda, röplabda. Cecília teniszezik. Az úszó Anna szomszédja. Dóra és a röplabdás testvérek. Anna nem röplabdázik. **Ki röplabdázik?**`,
      options: ['Anna', 'Bella', 'Cecília', 'Dóra'],
      correctAnswer: 1,
      explanation: `Rejtett kizárások: Anna nem úszó (az úszó a szomszédja), Dóra nem röplabdás. Annának így a kosárlabda marad, Dórának az úszás, Bellának a röplabda.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Anna', 'Bella', 'Cecília', 'Dóra']}
          colLabels={['úszás', 'tenisz', 'kosár', 'röplabda']}
          cells={grid('....', '....', '....', '....')}
        />
      ),
    },
    {
      id: 'szv8-m-7',
      question: `Három egymást követő páros szám összege 78. Melyik a **legnagyobb**?`,
      options: ['26', '24', '30', '28'],
      correctAnswer: 3,
      explanation: `Ha a középső $x$, a számok $x - 2$, $x$, $x + 2$, összegük $3x = 78$, így $x = 26$. A számok 24, 26, 28; a legnagyobb 28. A 26 a középső szám.`,
      questionTypeBadge: 'Egyenlet',
    },
    {
      id: 'szv8-m-8',
      question: `Apa háromszor annyi idős, mint a fia, anya 4 évvel fiatalabb apánál. Hárman együtt 80 évesek. Hány éves **anya**?`,
      options: ['36', '12', '28', '32'],
      correctAnswer: 3,
      explanation: `Fiú $x$, apa $3x$, anya $3x - 4$: $7x - 4 = 80$, $x = 12$. Apa 36, anya 32 éves. Ellenőrzés: $12 + 36 + 32 = 80$. A 36 apa kora.`,
      questionTypeBadge: 'Szalagból egyenlet',
    },
    {
      id: 'szv8-m-9',
      question: `Egy kétjegyű szám a 13 többszöröse, páros, és a jegyeinek összege 8. Melyik ez a szám?`,
      options: ['26', '52', '44', '62'],
      correctAnswer: 0,
      explanation: `A 13 kétjegyű többszörösei közül páros: 26, 52, 78. Ezek jegyösszege 8, 7, 15, tehát a 26. A 44 és a 62 jegyösszege is 8, de nem oszthatók 13-mal.`,
      questionTypeBadge: 'Szűrés',
    },
    {
      id: 'szv8-m-10',
      question: `Egy szám fele 12-vel nagyobb, mint a harmada. Melyik ez a szám?`,
      options: ['36', '24', '144', '72'],
      correctAnswer: 3,
      explanation: `A számot 6 egyenlő részre vágva a fele 3, a harmada 2 egység; a különbség 1 egység $= 12$, a szám $6 \\cdot 12 = 72$. Ellenőrzés: $36 - 24 = 12$. Egyenlettel: $\\frac{x}{2} - \\frac{x}{3} = 12$.`,
      questionTypeBadge: 'Különbség',
      figure: (
        <TapeDiagram
          unit={60}
          labelWidth={70}
          rows={[
            { label: 'fele', segs: [{ w: 1 }, { w: 1 }, { w: 1 }] },
            { label: 'harmada', segs: [{ w: 1 }, { w: 1 }] },
          ]}
          braces={[{ row: 0, from: 2, to: 3, text: '12', side: 'top' }]}
        />
      ),
    },
  ],
  // ── Nehéz: felvételi szint (8. osztály) ────────────────────
  hard: [
    {
      id: 'szv8-h-1',
      question: `Ági az első boltban a pénze felénél 100 Ft-tal többet költött el, a másodikban a megmaradt pénze felénél 100 Ft-tal többet. Így 400 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
      options: ['2200 Ft', '1800 Ft', '2000 Ft', '1000 Ft'],
      correctAnswer: 0,
      explanation: `Visszafelé, minden boltnál előbb $+100$, aztán $\\cdot 2$: $(400 + 100) \\cdot 2 = 1000$, majd $(1000 + 100) \\cdot 2 = 2200$ Ft. Ellenőrzés: 1200 Ft-ot költ, marad 1000; 600-at költ, marad 400. Az 1800 Ft a rossz sorrend ($\\cdot 2$, aztán $+100$).`,
      questionTypeBadge: 'Összetett lépések',
      figure: <BackwardChain boxes={['?', '', '', '', '400']} ops={[': 2', '− 100', ': 2', '− 100']} />,
    },
    {
      id: 'szv8-h-2',
      question: `Egy kétjegyű számban a tízesek jegye 2-vel nagyobb, mint az egyesek jegye. Ha a számhoz hozzáadjuk a jegyei felcserélésével kapott számot, 110-et kapunk. Melyik ez a szám?`,
      options: ['46', '64', '82', '55'],
      correctAnswer: 1,
      explanation: `A szám és a fordítottja összege $11 \\cdot$ (jegyösszeg), így a jegyösszeg $110 : 11 = 10$. Két jegy, összegük 10, különbségük 2: 6 és 4, a tízesek jegye a nagyobb: 64. Ellenőrzés: $64 + 46 = 110$. A 46-ban az egyesek jegye a nagyobb.`,
      questionTypeBadge: 'Számjegyek',
    },
    {
      id: 'szv8-h-3',
      question: `Lili az első napon egy könyv negyedét olvasta el, a második napon a **maradék** $\\frac{2}{5}$ részét, a harmadik napon az addig megmaradt rész felét. Még 54 oldal van hátra. Hány oldalas a könyv?`,
      options: ['180', '360', '240', '216'],
      correctAnswer: 2,
      explanation: `Megmaradt rész: $\\frac{3}{4} \\to \\frac{3}{5} \\cdot \\frac{3}{4} = \\frac{9}{20} \\to \\frac{1}{2} \\cdot \\frac{9}{20} = \\frac{9}{40}$. Ez 54 oldal, egy negyvened 6 oldal, a könyv 240 oldalas. Ellenőrzés: 60, marad 180; 72, marad 108; 54, marad 54.`,
      questionTypeBadge: 'Visszafelé törttel',
    },
    {
      id: 'szv8-h-4',
      question: `Egy 25 kérdéses tesztben a jó válasz 4 pontot ér, a rosszért 1 pontot levonnak, a kihagyott kérdés 0 pont. Zsófi 5 kérdést kihagyott, és 60 pontot ért el. Hány kérdésre válaszolt **jól**?`,
      options: ['15', '16', '4', '20'],
      correctAnswer: 1,
      explanation: `20 kérdésre válaszolt. Csupa jóval 80 pont lenne, hiányzik 20. Egy jó → rossz csere 5 pontot visz el: $20 : 5 = 4$ rossz, tehát 16 jó. Ellenőrzés: $16 \\cdot 4 - 4 = 60$. A 15 akkor jön ki, ha egy cserét csak 4 pontnak számolsz (elfelejted a levonást).`,
      questionTypeBadge: 'Ugrás a jó sorhoz',
      figure: (
        <TrialTable
          headers={['jó', 'rossz', 'kihagyott', 'pontok']}
          rows={[
            ['20', '0', '5', '80'],
            ['19', '1', '5', '75'],
            ['?', '?', '5', '60'],
          ]}
        />
      ),
    },
    {
      id: 'szv8-h-5',
      question: `Annának kétszer annyi pénze van, mint Beának. Mindketten elköltenek 600 Ft-ot, és ezután Annának háromszor annyi pénze marad, mint Beának. Mennyi pénze volt eredetileg **Beának**?`,
      options: ['600 Ft', '2400 Ft', '1800 Ft', '1200 Ft'],
      correctAnswer: 3,
      explanation: `Bea $x$, Anna $2x$: $2x - 600 = 3(x - 600)$, azaz $2x - 600 = 3x - 1800$, így $x = 1200$. Ellenőrzés: Anna 2400 Ft; költés után 1800 és 600, ez valóban háromszoros. A 2400 Ft Anna pénze.`,
      questionTypeBadge: 'Egyenlet',
    },
    {
      id: 'szv8-h-6',
      question: `Ági, Bori, Cili és Dóri futóversenyen indult (nem volt holtverseny). Bori nem nyert, de megelőzte Cilit. Ági Dóri után ért célba. Ági dobogós lett, de nem második. **Hányadik lett Cili?**`,
      options: ['1.', '2.', '3.', '4.'],
      correctAnswer: 3,
      explanation: `Ági 1. vagy 3.; mivel Dóri után ért be, nem nyert, tehát 3. Ha Dóri 2. lenne, Borinak és Cilinek az 1. és a 4. hely maradna, de Bori nem nyert, és megelőzte Cilit: ez lehetetlen. Így Dóri 1., Bori 2., Cili 4.`,
      questionTypeBadge: 'Logikai táblázat',
      figure: (
        <LogicGrid
          rowLabels={['Ági', 'Bori', 'Cili', 'Dóri']}
          colLabels={['1.', '2.', '3.', '4.']}
          cells={grid('....', '....', '....', '....')}
        />
      ),
    },
    {
      id: 'szv8-h-7',
      question: `Két kosárban együtt 72 alma van. Ha az elsőből 9 almát átteszünk a másodikba, a másodikban kétszer annyi alma lesz, mint az elsőben. Hány alma van **eredetileg** az első kosárban?`,
      options: ['24', '39', '48', '33'],
      correctAnswer: 3,
      explanation: `Az összeg az átrakás után is 72: az első 1 egység, a második 2 egység, $72 : 3 = 24$. Ez az átrakás **utáni** állapot, eredetileg az elsőben $24 + 9 = 33$ alma volt (a másodikban 39). A 24 akkor jön ki, ha az átrakást elfelejted visszacsinálni.`,
      questionTypeBadge: 'Visszafelé + szalag',
      figure: (
        <TapeDiagram
          unit={80}
          labelWidth={110}
          rows={[
            { label: 'első (utána)', segs: [{ w: 1 }] },
            { label: 'második (utána)', segs: [{ w: 1 }, { w: 1 }] },
          ]}
          total="72"
        />
      ),
    },
    {
      id: 'szv8-h-8',
      question: `Egy apa és két fia együtt 64 évesek. Az apa háromszor annyi idős, mint a két fia együtt, és az idősebb fiú 4 évvel idősebb az öccsénél. Hány éves a **kisebbik** fiú?`,
      options: ['6', '10', '8', '16'],
      correctAnswer: 0,
      explanation: `A két fiú együtt 1 egység, az apa 3 egység: $64 : 4 = 16$ év a két fiú együtt, apa 48. Két szám összege 16, különbsége 4: $(16 - 4) : 2 = 6$ és 10. A kisebbik 6 éves.`,
      questionTypeBadge: 'Szalag két lépésben',
    },
    {
      id: 'szv8-h-9',
      question: `Egy kétjegyű szám osztható 3-mal és 4-gyel is, a jegyeinek összege 12, és nagyobb 50-nél. Melyik ez a szám?`,
      options: ['48', '75', '84', '66'],
      correctAnswer: 2,
      explanation: `3-mal és 4-gyel osztható = 12 többszöröse: 12, 24, 36, 48, 60, 72, 84, 96. Jegyösszeg 12: 48 és 84; 50-nél nagyobb: 84. A 75 és a 66 jegyösszege is 12, de nem oszthatók 4-gyel.`,
      questionTypeBadge: 'Szűrés',
    },
    {
      id: 'szv8-h-10',
      question: `„Ha az életkorom harmadához hozzáadom a negyedét, 21-et kapok.” Hány éves vagyok?`,
      options: ['36', '42', '28', '84'],
      correctAnswer: 0,
      explanation: `A kort 12 egyenlő részre vágva a harmada 4, a negyede 3 egység, együtt 7 egység $= 21$, egy egység 3 év, a kor 36 év. Egyenlettel: $\\frac{x}{3} + \\frac{x}{4} = 21$. Ellenőrzés: $12 + 9 = 21$.`,
      questionTypeBadge: 'Törtrész',
    },
  ],
  cheatSheets: [
    {
      title: 'Visszafelé következtetés',
      items: [
        'A végeredményből indulj, fordított műveletekkel és fordított sorrendben.',
        '„A felét és még 2-t vitte el” visszafelé: előbb + 2, aztán · 2.',
        '„Elköltötte a harmadát” → a maradék a 2/3 rész.',
        'Ellenőrizz előre: a kapott számmal végig kell jönnie a szövegnek.',
      ],
    },
    {
      title: 'Szalagból egyenlet',
      items: [
        'A legkisebb szereplő legyen x; minden szalag x-szel: pl. 2x + 300.',
        'A kapcsos zárójel (összeg, különbség) adja az egyenletet.',
        'Életkor: a különbség állandó. Átrakás: az összeg állandó.',
        'Az x-ből számold ki mindazt, amit kérdeznek!',
      ],
    },
    {
      title: 'Törtrészek',
      items: [
        'Minek a része? A „maradék 2/5-e” a maradékra vonatkozik.',
        'Ami megmarad: szorozd össze a megmaradt részeket (pl. 3/4 · 3/5).',
        'Ha a fele és a harmada szerepel: vágd 6 részre az egészet.',
      ],
    },
    {
      title: 'Próbálgatás, táblázat, szűrés',
      items: [
        'Két fajta, két összeg: indulj „csupa egyformával”; cserék = hiány : egy csere hatása.',
        'Logikai táblázat: ✓ után sor és oszlop többi mezője ✗; figyelj a rejtett kizárásokra.',
        'Több feltétel: a legszigorúbbal kezdd, a többivel szűrj.',
        'Becsülj előre: a legnagyobb rész legalább az átlag.',
      ],
    },
  ],
};
