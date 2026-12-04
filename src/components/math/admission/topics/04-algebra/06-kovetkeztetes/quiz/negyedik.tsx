import type { PracticeQuizSet } from '../../../../types';
import { AgeTimelineShift, ShoppingBudgetBar, ShoppingComparisonCard } from '../figures';

/**
 * 4.6 Szöveges feladatok következtetéssel – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Vásárlás, visszajáró, „legfeljebb hány darab”, gyűjtögetés, időtartam és életkorok egyenlet nélkül.
 */
export const kovetkeztetesQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'kov4-e-1',
      question: `Marci vett **$2$ darab** $350\\text{ Ft}$-os füzetet, és egy **$1000\\text{ Ft}$-ossal** fizetett. Mennyi **visszajárót** kapott?`,
      options: ['200 Ft', '300 Ft', '350 Ft', '650 Ft'],
      correctAnswer: 1,
      explanation: `A $2$ füzet ára $2 \\cdot 350 = 700\\text{ Ft}$. A visszajáró: $1000 - 700 = \\mathbf{300\\text{ Ft}}$.`,
      questionTypeBadge: 'Vásárlás és visszajáró',
    },
    {
      id: 'kov4-e-2',
      question: `Egy csokoládé **$280\\text{ Ft}$-ba** kerül. **Legfeljebb hány** csokoládét tudsz venni **$1000\\text{ Ft}$-ból**?`,
      options: ['2 darabot', '3 darabot', '4 darabot', '5 darabot'],
      correctAnswer: 1,
      explanation: `$3 \\cdot 280 = 840\\text{ Ft}$ (marad $160\\text{ Ft}$), míg $4 \\cdot 280 = 1120\\text{ Ft}$ már nem fér bele $1000\\text{ Ft}$-ba. Legfeljebb **$3$ darabot** vehetsz.`,
      questionTypeBadge: 'Legfeljebb hány darab',
      figure: (
        <ShoppingBudgetBar
          totalBudgetLabel="Összes pénz: 1000 Ft | 1 csoki: 280 Ft"
          segments={[
            { label: '280 Ft', accent: 'indigo' },
            { label: '?', accent: 'purple' },
          ]}
          remainderLabel="maradék"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov4-e-3',
      question: `Bence **$9$ éves**, a nővére **$14$ éves**. Hány évvel lesz idősebb a nővére Bencénél **$5$ év múlva**?`,
      options: ['5 évvel', '10 évvel', '14 évvel', '19 évvel'],
      correctAnswer: 0,
      explanation: `A korkülönbség mindig állandó: most $14 - 9 = 5$ év, tehát $5$ év múlva is pontosan **$5$ évvel** lesz idősebb ($19 - 14 = 5$).`,
      questionTypeBadge: 'Állandó korkülönbség',
    },
    {
      id: 'kov4-e-4',
      question: `Zsófi üres perselyébe minden héten **$400\\text{ Ft}$-ot** tesz félre. Hány hét múlva lesz a perselyben pontosan **$2400\\text{ Ft}$**?`,
      options: ['4 hét múlva', '5 hét múlva', '6 hét múlva', '8 hét múlva'],
      correctAnswer: 2,
      explanation: `Minden héten $400\\text{ Ft}$-tal nő az összeg: $2400 : 400 = \\mathbf{6}$ hét múlva lesz benne $2400\\text{ Ft}$.`,
      questionTypeBadge: 'Gyűjtögetés',
    },
    {
      id: 'kov4-e-5',
      question: `A rajzszakkör **$14\\text{ óra } 20\\text{ perc}$-kor** kezdődik, és **$45\\text{ percig}$** tart. Hány óra hány perckor ér véget?`,
      options: ['14 óra 65 perc', '15 óra 00 perc', '15 óra 05 perc', '15 óra 15 perc'],
      correctAnswer: 2,
      explanation: `$14:20 + 40\\text{ perc} = 15:00$, a maradék $5$ perccel együtt **$15\\text{ óra } 05\\text{ perc}$** lesz.`,
      questionTypeBadge: 'Időszámítás',
    },
    {
      id: 'kov4-e-6',
      question: `Egy darab radír **$160\\text{ Ft}$-ba** kerül. Mennyibe kerül **$4$ darab** ugyanolyan radír?`,
      options: ['480 Ft', '540 Ft', '640 Ft', '680 Ft'],
      correctAnswer: 2,
      explanation: `$4 \\cdot 160 = 4 \\cdot 100 + 4 \\cdot 60 = 400 + 240 = \\mathbf{640\\text{ Ft}}$.`,
      questionTypeBadge: 'Vásárlás',
    },
    {
      id: 'kov4-e-7',
      question: `Anna most **$8$ éves**, az édesapja **$35$ éves**. Mennyi kettejük életkorának összege **most**?`,
      options: ['27 év', '41 év', '43 év', '45 év'],
      correctAnswer: 2,
      explanation: `$8 + 35 = \\mathbf{43}$ év.`,
      questionTypeBadge: 'Életkorok',
    },
    {
      id: 'kov4-e-8',
      question: `Egy zseblámpa **$1450\\text{ Ft}$-ba** kerül. Palinak eddig **$900\\text{ Ft}$-ja** van. Mennyi pénze hiányzik még?`,
      options: ['450 Ft', '550 Ft', '650 Ft', '2350 Ft'],
      correctAnswer: 1,
      explanation: `$1450 - 900 = \\mathbf{550\\text{ Ft}}$ hiányzik még.`,
      questionTypeBadge: 'Gyűjtögetés',
    },
    {
      id: 'kov4-e-9',
      question: `A vonat **$9\\text{ óra } 40\\text{ perc}$-kor** indult, és **$10\\text{ óra } 15\\text{ perc}$-kor** érkezett meg. Hány percig tartott az út?`,
      options: ['25 perc', '35 perc', '45 perc', '75 perc'],
      correctAnswer: 1,
      explanation: `$9:40$-től $10:00$-ig $20$ perc, $10:00$-tól $10:15$-ig $15$ perc: összesen $20 + 15 = \\mathbf{35}$ perc.`,
      questionTypeBadge: 'Időszámítás',
    },
    {
      id: 'kov4-e-10',
      question: `Péter **$2000\\text{ Ft}$-ból** vett egy **$1250\\text{ Ft}$-os** könyvet és egy **$320\\text{ Ft}$-os** tollat. Mennyi pénze maradt?`,
      options: ['430 Ft', '530 Ft', '750 Ft', '1570 Ft'],
      correctAnswer: 0,
      explanation: `Összesen elköltött: $1250 + 320 = 1570\\text{ Ft}$. Maradt: $2000 - 1570 = \\mathbf{430\\text{ Ft}}$.`,
      questionTypeBadge: 'Vásárlás és visszajáró',
    },
  ],
  medium: [
    {
      id: 'kov4-m-1',
      question: `Dóri **$3$ darab** $240\\text{ Ft}$-os kiflit és **$2$ darab** $390\\text{ Ft}$-os kakaót vett. **$2000\\text{ Ft}$-tal** fizetett. Mennyi visszajárót kapott?`,
      options: ['400 Ft', '500 Ft', '600 Ft', '1500 Ft'],
      correctAnswer: 1,
      explanation: `A kiflik ára $3 \\cdot 240 = 720\\text{ Ft}$, a kakaók ára $2 \\cdot 390 = 780\\text{ Ft}$. Összesen: $720 + 780 = 1500\\text{ Ft}$. Visszajáró: $2000 - 1500 = \\mathbf{500\\text{ Ft}}$.`,
      questionTypeBadge: 'Vásárlás és visszajáró',
    },
    {
      id: 'kov4-m-2',
      question: `Petinek **$1900\\text{ Ft}$-ja** van. Először vesz egy **$550\\text{ Ft}$-os** füzetet, majd a maradék pénzből minél több **$290\\text{ Ft}$-os** matricacsomagot vesz. **Legfeljebb hány** matricacsomagot tud venni?`,
      options: ['3 darabot', '4 darabot', '5 darabot', '6 darabot'],
      correctAnswer: 1,
      explanation: `A füzet után marad $1900 - 550 = 1350\\text{ Ft}$. Mivel $4 \\cdot 290 = 1160\\text{ Ft}$, de $5 \\cdot 290 = 1450\\text{ Ft} > 1350\\text{ Ft}$, legfeljebb **$4$ darabot** tud venni.`,
      questionTypeBadge: 'Legfeljebb hány darab',
    },
    {
      id: 'kov4-m-3',
      question: `Anya **$36$ éves**, lánya, Lili **$10$ éves**. **Hány év múlva** lesz kettőjük életkorának összege **$60$ év**?`,
      options: ['6 év múlva', '7 év múlva', '10 év múlva', '14 év múlva'],
      correctAnswer: 1,
      explanation: `Most az összegük $36 + 10 = 46$ év, a célhoz még $60 - 46 = 14$ év hiányzik. Mivel **mindketten** öregszenek, évente $2$ évvel nő az összegük, így $14 : 2 = \\mathbf{7}$ év múlva lesz $43 + 17 = 60$ év.`,
      questionTypeBadge: 'Életkorok eltolása',
      figure: (
        <AgeTimelineShift
          olderName="Anya"
          youngerName="Lili"
          nowOlder="36 év"
          nowYounger="10 év"
          shiftLabel="+? év"
          thenOlder="?"
          thenYounger="?"
          diffLabel="Δ = 26"
          footer="Most összeg: 46 év → Cél összeg: 60 év"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov4-m-4',
      question: `Dani egy **$3500\\text{ Ft}$-os** focilabdára gyűjt. Most **$1100\\text{ Ft}$-ja** van, és hetente **$500\\text{ Ft}$-ot** tesz félre. **Hány hét múlva** lesz elég pénze a labdára?`,
      options: ['4 hét múlva', '5 hét múlva', '6 hét múlva', '7 hét múlva'],
      correctAnswer: 1,
      explanation: `Hiányzik még $3500 - 1100 = 2400\\text{ Ft}$. $4$ hét alatt csak $4 \\cdot 500 = 2000\\text{ Ft}$ jön össze (kevés), az **$5$. héten** $2500\\text{ Ft}$ gyűlik össze, ami már elég!`,
      questionTypeBadge: 'Gyűjtögetés',
    },
    {
      id: 'kov4-m-5',
      question: `A meseelőadás **$16\\text{ óra } 50\\text{ perc}$-kor** ért véget, és **$1\\text{ óra } 25\\text{ percig}$** tartott. Hány óra hány perckor kezdődött?`,
      options: ['15 óra 15 perc', '15 óra 25 perc', '15 óra 35 perc', '18 óra 15 perc'],
      correctAnswer: 1,
      explanation: `Számoljunk visszafelé! $16:50$-ből elvéve $1$ órát $15:50$ lesz, majd még $25$ percet elvéve **$15\\text{ óra } 25\\text{ perc}$**.`,
      questionTypeBadge: 'Időszámítás',
    },
    {
      id: 'kov4-m-6',
      question: `Két testvér életkorának összege **$25$ év**. A báty **$5$ évvel idősebb** az öcsnél. Hány éves az öcs?`,
      options: ['8 éves', '10 éves', '12 éves', '15 éves'],
      correctAnswer: 1,
      explanation: `Vegyük el az $5$ év különbséget: $25 - 5 = 20$ év. Ez kétszer az öcs életkora, így az öcs $20 : 2 = \\mathbf{10}$ éves (a báty $15$).`,
      questionTypeBadge: 'Életkorok',
    },
    {
      id: 'kov4-m-7',
      question: `Egy dobozban **$3400\\text{ Ft}$** van $200\\text{ Ft}$-os és $500\\text{ Ft}$-os pénzekből. Ha pontosan **$4$ darab** $500\\text{ Ft}$-os van benne, hány darab **$200\\text{ Ft}$-os** van a dobozban?`,
      options: ['5 darab', '6 darab', '7 darab', '8 darab'],
      correctAnswer: 2,
      explanation: `A $4$ darab $500$-as értéke $4 \\cdot 500 = 2000\\text{ Ft}$. Marad $3400 - 2000 = 1400\\text{ Ft}$, ami $1400 : 200 = \\mathbf{7}$ darab $200\\text{ Ft}$-os.`,
      questionTypeBadge: 'Pénz és darabszám',
    },
    {
      id: 'kov4-m-8',
      question: `Egy boltban **$3$ ceruza** ugyanannyiba kerül, mint **$2$ toll**. Ha $1$ toll ára **$330\\text{ Ft}$**, mennyibe kerül **$1$ ceruza**?`,
      options: ['110 Ft', '220 Ft', '330 Ft', '440 Ft'],
      correctAnswer: 1,
      explanation: `$2$ toll ára $2 \\cdot 330 = 660\\text{ Ft}$. Mivel $3$ ceruza is $660\\text{ Ft}$-ba kerül, $1$ ceruza ára $660 : 3 = \\mathbf{220\\text{ Ft}}$.`,
      questionTypeBadge: 'Következtetés árakkal',
    },
    {
      id: 'kov4-m-9',
      question: `Gergőnek **$2400\\text{ Ft}$-ja** van, amiből **$320\\text{ Ft}$-os** zsömlékből vesz meg annyit, amennyit csak tud. **Mennyi pénze marad** a vásárlás után?`,
      options: ['80 Ft', '160 Ft', '240 Ft', '320 Ft'],
      correctAnswer: 1,
      explanation: `$7 \\cdot 320 = 2240\\text{ Ft}$ (míg $8 \\cdot 320 = 2560$ már túl sok). Tehát $7$ zsömlét vesz, és marad $2400 - 2240 = \\mathbf{160\\text{ Ft}}$-ja.`,
      questionTypeBadge: 'Maradékos osztás',
      figure: (
        <ShoppingBudgetBar
          totalBudgetLabel="Összes pénz: 2400 Ft | 1 zsömle: 320 Ft"
          segments={[
            { label: '320 Ft', accent: 'emerald' },
            { label: '…', accent: 'emerald' },
            { label: '320 Ft', accent: 'emerald' },
          ]}
          remainderLabel="? Ft"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov4-m-10',
      question: `Három testvér életkorának összege ma **$27$ év**. Mennyi lesz a három testvér életkorának összege **$4$ év múlva**?`,
      options: ['31 év', '35 év', '39 év', '42 év'],
      correctAnswer: 2,
      explanation: `Mind a **$3$ testvér** $4$ évet öregszik, tehát az összegük $3 \\cdot 4 = 12$ évvel nő: $27 + 12 = \\mathbf{39}$ év.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
  ],
  hard: [
    {
      id: 'kov4-h-1',
      question: `Kata **$4000\\text{ Ft}$-tal** ment a boltba. Vett **$2$ egyforma könyvet** és egy **$600\\text{ Ft}$-os** füzetet, így **$400\\text{ Ft}$ visszajárót** kapott. Mennyibe került **$1$ könyv**?`,
      options: ['1300 Ft', '1500 Ft', '1700 Ft', '1800 Ft'],
      correctAnswer: 1,
      explanation: `Összesen elköltött $4000 - 400 = 3600\\text{ Ft}$-ot. Ebből a $600\\text{ Ft}$-os füzetet levonva a $2$ könyv ára $3600 - 600 = 3000\\text{ Ft}$, tehát $1$ könyv $3000 : 2 = \\mathbf{1500\\text{ Ft}}$.`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
    {
      id: 'kov4-h-2',
      question: `Egy apa ma **$38$ éves**, két gyermeke **$9$ és $5$ éves**. **Hány év múlva** lesz az apa életkora egyenlő a két gyermeke életkorának összegével?`,
      options: ['12 év múlva', '18 év múlva', '24 év múlva', '28 év múlva'],
      correctAnswer: 2,
      explanation: `Ma a két gyermek életkorának összege $9 + 5 = 14$ év, az apa tehát $38 - 14 = 24$ évvel előrébb jár. Minden eltelt évben az apa $1$-gyel, a két gyermek együtt $2$-vel nő — vagyis évente **$1$ évvel csökken** a különbség! Így **$24$ év múlva** érik utol ($38 + 24 = 62$, és $33 + 29 = 62$).`,
      questionTypeBadge: 'Életkorok',
    },
    {
      id: 'kov4-h-3',
      question: `Boti zsebpénze hetente **$600\\text{ Ft}$**, de minden héten elkölt belőle **$250\\text{ Ft}$-ot** fagyira, a többit félreteszi. Ha már van **$850\\text{ Ft}$** megtakarítása, **hány hét múlva** lesz neki összesen legalább **$2500\\text{ Ft}$-ja**?`,
      options: ['3 hét múlva', '4 hét múlva', '5 hét múlva', '6 hét múlva'],
      correctAnswer: 2,
      explanation: `Hetente $600 - 250 = 350\\text{ Ft}$-ot takarít meg. A célhoz még $2500 - 850 = 1650\\text{ Ft}$ hiányzik. $4$ hét alatt csak $4 \\cdot 350 = 1400\\text{ Ft}$ gyűlik össze, az **$5$. héten** $1750\\text{ Ft}$, ami már elég ($850 + 1750 = 2600\\text{ Ft}$).`,
      questionTypeBadge: 'Gyűjtögetés',
    },
    {
      id: 'kov4-h-4',
      question: `Az A boltban $1$ tábla csoki **$320\\text{ Ft}$**. A B boltban ugyanabból a csokiból egy $3$ darabos csomag **$870\\text{ Ft}$** (csak egész csomag vehető). **Mennyivel olcsóbb** $6$ darab csokit venni a B boltban, mint az A boltban?`,
      options: ['120 Ft-tal', '180 Ft-tal', '240 Ft-tal', '300 Ft-tal'],
      correctAnswer: 1,
      explanation: `Az A boltban $6$ csoki $6 \\cdot 320 = 1920\\text{ Ft}$. A B boltban $2$ csomag ($6$ db) $2 \\cdot 870 = 1740\\text{ Ft}$. A különbség: $1920 - 1740 = \\mathbf{180\\text{ Ft}}$.`,
      questionTypeBadge: 'Ár-összehasonlítás',
    },
    {
      id: 'kov4-h-5',
      question: `Egy vonat **$8\\text{ óra } 45\\text{ perc}$-kor** indul, menetideje **$2\\text{ óra } 35\\text{ perc}$**, de útközben **$15\\text{ perc}$ késést** szed össze. Hány óra hány perckor ér be az állomásra?`,
      options: ['11 óra 20 perc', '11 óra 35 perc', '11 óra 45 perc', '12 óra 05 perc'],
      correctAnswer: 1,
      explanation: `$8:45$-höz hozzáadva $2$ órát: $10:45$. Még $35 + 15 = 50$ percet kell hozzáadni: $10:45 + 15\\text{ perc} = 11:00$, marad $35$ perc → **$11\\text{ óra } 35\\text{ perc}$**.`,
      questionTypeBadge: 'Időszámítás',
    },
    {
      id: 'kov4-h-6',
      question: `Misi és Áron pénze összesen **$3200\\text{ Ft}$**. Ha Misi ad Áronnak **$400\\text{ Ft}$-ot**, akkor pontosan **ugyanannyi** pénzük lesz. Mennyi pénze volt **Misinek** eredetileg?`,
      options: ['1600 Ft', '1800 Ft', '2000 Ft', '2400 Ft'],
      correctAnswer: 2,
      explanation: `Amikor egyenlő a pénzük, mindkettőjüknek $3200 : 2 = 1600\\text{ Ft}$-ja van. Misi ezt úgy érte el, hogy odaadott $400\\text{ Ft}$-ot, tehát előtte $1600 + 400 = \\mathbf{2000\\text{ Ft}}$-ja volt.`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
    {
      id: 'kov4-h-7',
      question: `**$2$ egyforma füzet** és **$1$ radír** együtt **$850\\text{ Ft}$**. **$1$ ugyanolyan füzet** és **$1$ radír** együtt **$500\\text{ Ft}$**. Mennyibe kerül **$1$ füzet**?`,
      options: ['250 Ft', '300 Ft', '350 Ft', '400 Ft'],
      correctAnswer: 2,
      explanation: `Az első vásárlásban pontosan $1$ füzettel több van, mint a másodikban! Így $1$ füzet ára a két összeg különbsége: $850 - 500 = \\mathbf{350\\text{ Ft}}$.`,
      questionTypeBadge: 'Összehasonlítás',
      figure: (
        <ShoppingComparisonCard
          row1Label="1. eset:"
          row1Items={[{ label: '2 füzet', highlight: true }, { label: '1 radír' }]}
          row1Total="850 Ft"
          row2Label="2. eset:"
          row2Items={[{ label: '1 füzet' }, { label: '1 radír' }]}
          row2Total="500 Ft"
          diffSummary="Különbség: 1 füzet ára = ?"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kov4-h-8',
      question: `**$3$ évvel ezelőtt** Sári és ikertestvére, Dóri életkorának összege **$14$ év** volt. Hány éves **most** Sári?`,
      options: ['7 éves', '9 éves', '10 éves', '11 éves'],
      correctAnswer: 2,
      explanation: `Mivel ikrek, $3$ évvel ezelőtt mindketten $14 : 2 = 7$ évesek voltak. Azóta eltelt $3$ év, így Sári most $7 + 3 = \\mathbf{10}$ éves.`,
      questionTypeBadge: 'Életkorok eltolása',
    },
    {
      id: 'kov4-h-9',
      question: `Egy pénztárcában **$9$ darab** érme van: csak $100\\text{ Ft}$-osok és $200\\text{ Ft}$-osok, összesen **$1300\\text{ Ft}$** értékben. Hány darab **$200\\text{ Ft}$-os** van a pénztárcában?`,
      options: ['3 darab', '4 darab', '5 darab', '6 darab'],
      correctAnswer: 1,
      explanation: `Ha mind a $9$ érme $100$-as lenne, az $900\\text{ Ft}$ volna. Még $1300 - 900 = 400\\text{ Ft}$ hiányzik. Minden $100$-as kicserélése $200$-asra $+100\\text{ Ft}$-ot ad, így $400 : 100 = \\mathbf{4}$ darab $200\\text{ Ft}$-os van ($4 \\cdot 200 + 5 \\cdot 100 = 1300\\text{ Ft}$).`,
      questionTypeBadge: 'Csere-módszer',
    },
    {
      id: 'kov4-h-10',
      question: `Kiránduláson a **$24$ gyerek** fejenként **$800\\text{ Ft}$-ot** adott össze, a busz viszont csak **$17\\,500\\text{ Ft}$-ba** került. A maradék pénzből **$420\\text{ Ft}$-os** jégkrémeket vesznek. **Legfeljebb hány** jégkrémet tudnak venni belőle?`,
      options: ['3 darabot', '4 darabot', '5 darabot', '6 darabot'],
      correctAnswer: 1,
      explanation: `Összegyűlt $24 \\cdot 800 = 19\\,200\\text{ Ft}$. A busz után maradt $19\\,200 - 17\\,500 = 1700\\text{ Ft}$. Mivel $4 \\cdot 420 = 1680\\text{ Ft} \\le 1700\\text{ Ft}$ (és $5 \\cdot 420 = 2100\\text{ Ft}$), legfeljebb **$4$ darabot** tudnak venni.`,
      questionTypeBadge: 'Legfeljebb hány darab',
    },
  ],
  cheatSheets: [
    {
      title: 'Vásárlás és visszajáró',
      items: [
        'Több egyforma darab ára = darabszám · egységár.',
        'Visszajáró = befizetett összeg − összes költés.',
        '„Legfeljebb hány db?”: maradékos osztás — csak a teljes hányados számít, fél darabot nem veszünk!',
      ],
    },
    {
      title: 'Gyűjtögetés és időszámítás',
      items: [
        'Hiányzó összeg = célár − meglévő pénz.',
        'Ha a hetek számánál maradék van, a következő héten gyűlik össze a pénz.',
        '1 óra = 60 perc (soha ne 100-zal számolj!). Ugorj a kerek órára!',
      ],
    },
    {
      title: 'Életkoros feladatok',
      items: [
        'Két ember korkülönbsége soha nem változik!',
        'k év múlva minden szereplő k évet öregszik (2 embernél az összeg 2k-val nő!).',
        'Mindig ellenőrizd a végén, pontosan azt kérdezték-e, amit kiszámoltál.',
      ],
    },
  ],
};
