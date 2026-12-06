import type { PracticeQuizSet } from '../../../../types';
import {
  BalanceMeanFigure,
  ModeFrequencyBars,
  RangeAndOutlierLine,
  WeightedMeanTable,
} from '../figures';

/**
 * 11.3 Középértékek – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Számtani átlag, átlag diagramból és táblázatból, hiányzó adat, módusz és terjedelem.
 */
export const kozepertekekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'kozep6-e-1',
      question: `Mennyi a $4; 7; 10; 11$ számok számtani átlaga?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation: `A négy szám összege $4 + 7 + 10 + 11 = 32$. Elosztva $4$-gyel: $32 : 4 = \\mathbf{8}$.`,
      questionTypeBadge: 'Számtani átlag',
    },
    {
      id: 'kozep6-e-2',
      question: `Mennyi a $12; 15; 18; 20; 25$ adatsor átlaga?`,
      options: ['$16$', '$17$', '$18$', '$19$'],
      correctAnswer: 2,
      explanation: `Összegük $12 + 15 + 18 + 20 + 25 = 90$. Öt adat van, tehát az átlag $90 : 5 = \\mathbf{18}$.`,
      questionTypeBadge: 'Számtani átlag',
    },
    {
      id: 'kozep6-e-3',
      question: `Mi a módusza a következő adatsornak: $3; 5; 2; 5; 7; 5; 3$?`,
      options: ['$2$', '$3$', '$5$', '$7$'],
      correctAnswer: 2,
      explanation: `Az $5$-ös fordul elő a legtöbbször ($3$-szor), a $3$-as kétszer, a $2$ és a $7$ egyszer. Tehát a módusz **$5$**.`,
      questionTypeBadge: 'Módusz',
    },
    {
      id: 'kozep6-e-4',
      question: `Mennyi a $8; 15; 6; 21; 11$ adatsor terjedelme?`,
      options: ['$11$', '$13$', '$15$', '$21$'],
      correctAnswer: 2,
      explanation: `A terjedelem a legnagyobb és a legkisebb adat különbsége: $21 - 6 = \\mathbf{15}$.`,
      questionTypeBadge: 'Terjedelem',
    },
    {
      id: 'kozep6-e-5',
      question: `Az oszlopdiagram négy nap eladott füzeteit mutatja. Hány füzetet adtak el naponta átlagosan?`,
      options: ['$4$', '$5$', '$6$', '$20$'],
      correctAnswer: 1,
      explanation: `A négy nap összes eladása $3 + 5 + 4 + 8 = 20$ füzet. Négy napra elosztva: $20 : 4 = \\mathbf{5}$ füzet.`,
      questionTypeBadge: 'Átlag diagramból',
      figure: (
        <BalanceMeanFigure
          items={[
            { label: 'Hétfő', value: 3 },
            { label: 'Kedd', value: 5 },
            { label: 'Szerda', value: 4 },
            { label: 'Csüt.', value: 8 },
          ]}
          title="Eladott füzetek száma"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep6-e-6',
      question: `Öt szám számtani átlaga $12$. Mennyi az öt szám összege?`,
      options: ['$17$', '$48$', '$60$', '$72$'],
      correctAnswer: 2,
      explanation: `Az összeg mindig $\\text{átlag} \\cdot \\text{darabszám}$, tehát $12 \\cdot 5 = \\mathbf{60}$.`,
      questionTypeBadge: 'Összeg és átlag',
    },
    {
      id: 'kozep6-e-7',
      question: `A diagram egy osztály cipőméreteit mutatja. Mennyi a cipőméretek módusza?`,
      options: ['$7$', '$36$', '$37$', '$38$'],
      correctAnswer: 2,
      explanation: `A legmagasabb oszlop a $37$-es cipőméretnél van ($7$ fő). A módusz maga a cipőméret, tehát **$37$** (nem a $7$!).`,
      questionTypeBadge: 'Módusz diagramból',
      figure: (
        <ModeFrequencyBars
          items={[
            { label: '35', count: 2 },
            { label: '36', count: 4 },
            { label: '37', count: 7 },
            { label: '38', count: 5 },
            { label: '39', count: 1 },
          ]}
          highlightModes={false}
          xAxisLabel="Cipőméret"
          yAxisLabel="fő"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep6-e-8',
      question: `Mennyi a $3; 4; 5; 6$ számok átlaga?`,
      options: ['$4$', '$4{,}25$', '$4{,}5$', '$5$'],
      correctAnswer: 2,
      explanation: `Összegük $3 + 4 + 5 + 6 = 18$, négy szám van: $18 : 4 = \\mathbf{4{,}5}$.`,
      questionTypeBadge: 'Számtani átlag',
    },
    {
      id: 'kozep6-e-9',
      question: `Az alábbi adatsorok közül melyiknek **nincs** módusza?`,
      options: ['$2; 4; 4; 6$', '$1; 3; 5; 7$', '$5; 5; 8; 8; 9$', '$3; 3; 3; 6$'],
      correctAnswer: 1,
      explanation: `Az $1; 3; 5; 7$ adatsorban minden érték pontosan egyszer szerepel, nincs leggyakoribb elem, ezért nincs módusza.`,
      questionTypeBadge: 'Módusz fogalma',
    },
    {
      id: 'kozep6-e-10',
      question: `Mennyi a $14; 14; 14; 14$ adatsor terjedelme?`,
      options: ['$0$', '$1$', '$4$', '$14$'],
      correctAnswer: 0,
      explanation: `A legnagyobb és a legkisebb elem is $14$, ezért a terjedelem $14 - 14 = \\mathbf{0}$.`,
      questionTypeBadge: 'Terjedelem',
    },
  ],
  medium: [
    {
      id: 'kozep6-m-1',
      question: `Négy szám átlaga $10$. Az első három szám $7$, $12$ és $9$. Mennyi a negyedik szám?`,
      options: ['$10$', '$11$', '$12$', '$13$'],
      correctAnswer: 2,
      explanation: `A négy szám összege $4 \\cdot 10 = 40$. Az első három összege $7 + 12 + 9 = 28$, így a negyedik $40 - 28 = \\mathbf{12}$.`,
      questionTypeBadge: 'Hiányzó adat',
    },
    {
      id: 'kozep6-m-2',
      question: `A négy nap átlaga pontosan $12$. Melyik szám kerül a kérdőjel helyére?`,
      options: ['$12$', '$13$', '$14$', '$15$'],
      correctAnswer: 2,
      explanation: `A négy nap összértéke $4 \\cdot 12 = 48$. Az első három nap összege $10 + 15 + 9 = 34$, tehát a 4. nap $48 - 34 = \\mathbf{14}$.`,
      questionTypeBadge: 'Hiányzó adat diagramból',
      figure: (
        <BalanceMeanFigure
          items={[
            { label: '1. nap', value: 10 },
            { label: '2. nap', value: 15 },
            { label: '3. nap', value: 9 },
            { label: '4. nap', value: null, placeholderHeight: 13 },
          ]}
          mean={12}
          maxValue={18}
          footerText="4 nap átlaga = 12  →  4. nap = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep6-m-3',
      question: `Mennyi az osztályzatok átlaga az alábbi $10$ fős csoportban?`,
      options: ['$4$', '$4{,}1$', '$4{,}2$', '$4{,}3$'],
      correctAnswer: 1,
      explanation: `A jegyek összege: $3 \\cdot 2 + 4 \\cdot 5 + 5 \\cdot 3 = 6 + 20 + 15 = 41$. Elosztva $10$ fővel: $41 : 10 = \\mathbf{4{,}1}$.`,
      questionTypeBadge: 'Átlag táblázatból',
      figure: (
        <WeightedMeanTable
          headers={['Osztályzat', 'Tanulók (fő)']}
          rows={[
            { value: '3', frequency: '2' },
            { value: '4', frequency: '5' },
            { value: '5', frequency: '3' },
          ]}
          totalFrequency="10 fő"
          showProductCol={false}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kozep6-m-4',
      question: `Mi a módusza a $4; 7; 2; 7; 9; 4; 5$ adatsornak?`,
      options: ['Csak a $4$', 'Csak a $7$', '$4$ és $7$', 'Nincs módusz'],
      correctAnswer: 2,
      explanation: `A $4$ és a $7$ is $2$-szer fordul elő, minden más szám csak egyszer — holtverseny van, így két módusz van: **$4$ és $7$**.`,
      questionTypeBadge: 'Többmóduszú adatsor',
    },
    {
      id: 'kozep6-m-5',
      question: `A számegyenesen öt téli reggel hőmérséklete látható ($^\\circ\\text{C}$-ban). Mennyi a hőmérsékletek terjedelme?`,
      options: ['$3\\,^\\circ\\text{C}$', '$6\\,^\\circ\\text{C}$', '$8\\,^\\circ\\text{C}$', '$9\\,^\\circ\\text{C}$'],
      correctAnswer: 3,
      explanation: `A legnagyobb adat $+6$, a legkisebb $-3$. A terjedelem $6 - (-3) = 6 + 3 = \\mathbf{9\\,^\\circ\\text{C}}$.`,
      questionTypeBadge: 'Terjedelem',
      figure: (
        <RangeAndOutlierLine
          values={[-3, -1, 2, 4, 6]}
          minTick={-4}
          maxTick={7}
          tickStep={1}
          showRange={false}
          title="Reggeli hőmérsékletek (°C)"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep6-m-6',
      question: `Peti első három matekdolgozatának jegye $4$, $3$ és $5$. Milyen jegyet kell kapnia a negyedikre, hogy a négy jegy átlaga pontosan $4{,}25$ legyen?`,
      options: ['$3$', '$4$', '$4{,}5$', '$5$'],
      correctAnswer: 3,
      explanation: `Négy jegy összege $4 \\cdot 4{,}25 = 17$ kell legyen. Eddig $4 + 3 + 5 = 12$, tehát $17 - 12 = \\mathbf{5}$-öst kell kapnia.`,
      questionTypeBadge: 'Hiányzó adat',
    },
    {
      id: 'kozep6-m-7',
      question: `Mennyi a $198; 203; 201; 197; 206$ számok átlaga?`,
      options: ['$200$', '$201$', '$202$', '$203$'],
      correctAnswer: 1,
      explanation: `Eltérések $200$-tól: $-2; +3; +1; -3; +6$, összegük $+5$. Öt adat van, így $+5 : 5 = +1$, az átlag $200 + 1 = \\mathbf{201}$.`,
      questionTypeBadge: 'Eltérés-módszer',
    },
    {
      id: 'kozep6-m-8',
      question: `Egy adatsor legkisebb eleme $7$, terjedelme pedig $18$. Mennyi a legnagyobb eleme?`,
      options: ['$11$', '$18$', '$24$', '$25$'],
      correctAnswer: 3,
      explanation: `Mivel $\\max - \\min = T$, ezért $\\max = 7 + 18 = \\mathbf{25}$.`,
      questionTypeBadge: 'Terjedelem',
    },
    {
      id: 'kozep6-m-9',
      question: `Öt szám átlaga $8$. Hozzáveszünk még egy számot, a $14$-et. Mennyi lesz a hat szám átlaga?`,
      options: ['$8{,}5$', '$9$', '$10$', '$11$'],
      correctAnswer: 1,
      explanation: `Az $5$ szám összege $5 \\cdot 8 = 40$. A $14$-gyel együtt $40 + 14 = 54$, osztva $6$-tal: $54 : 6 = \\mathbf{9}$.`,
      questionTypeBadge: 'Új adat hatása',
    },
    {
      id: 'kozep6-m-10',
      question: `Egy dolgozaton $2$-est $3$ fő, $3$-ast $6$ fő, $4$-est $8$ fő, $5$-öst $3$ fő kapott. Melyik állítás **igaz**?`,
      options: [
        'Az átlag pontosan $3{,}5$.',
        'A módusz $8$.',
        'A módusz $4$, és $20$ tanuló írt dolgozatot.',
        'A terjedelem $5$.',
      ],
      correctAnswer: 2,
      explanation: `Összesen $3 + 6 + 8 + 3 = 20$ tanuló írt, a leggyakoribb jegy a $4$-es ($8$ fő), tehát a módusz **$4$**. (Az átlag $71 : 20 = 3{,}55$, a terjedelem $5 - 2 = 3$.)`,
      questionTypeBadge: 'Gyakorisági táblázat',
    },
  ],
  hard: [
    {
      id: 'kozep6-h-1',
      question: `Hat szám átlaga $15$. Elhagyjuk az egyik számot, így a maradék öt szám átlaga $14$ lesz. Melyik számot hagytuk el?`,
      options: ['$10$', '$15$', '$18$', '$20$'],
      correctAnswer: 3,
      explanation: `A $6$ szám összege $6 \\cdot 15 = 90$, a maradék $5$ szám összege $5 \\cdot 14 = 70$. Az elhagyott szám $90 - 70 = \\mathbf{20}$.`,
      questionTypeBadge: 'Törölt adat',
    },
    {
      id: 'kozep6-h-2',
      question: `Négy barát átlagos életkora $10$ év. Csatlakozik hozzájuk egy ikerpár (két egyforma korú gyerek), így a hat gyerek átlagéletkora $11$ évre nő. Hány éves az ikerpár?`,
      options: ['$11$ évesek', '$12$ évesek', '$13$ évesek', '$14$ évesek'],
      correctAnswer: 2,
      explanation: `A $4$ gyerek összege $40$ év, a $6$ gyereké $6 \\cdot 11 = 66$ év. Az ikerpár együtt $66 - 40 = 26$ éves, tehát egyenként $26 : 2 = \\mathbf{13}$ évesek.`,
      questionTypeBadge: 'Szöveges átlag',
    },
    {
      id: 'kozep6-h-3',
      question: `A táblázat egy $20$ fős osztályban az egy hónapban elolvasott könyvek számát mutatja. Hány könyvet olvastak el fejenként átlagosan?`,
      options: ['$2$', '$2{,}15$', '$2{,}25$', '$2{,}5$'],
      correctAnswer: 1,
      explanation: `Összes könyv: $0 \\cdot 2 + 1 \\cdot 4 + 2 \\cdot 6 + 3 \\cdot 5 + 4 \\cdot 3 = 0 + 4 + 12 + 15 + 12 = 43$. Átlag: $43 : 20 = \\mathbf{2{,}15}$.`,
      questionTypeBadge: 'Átlag táblázatból',
      figure: (
        <WeightedMeanTable
          headers={['Könyvek (db)', 'Tanulók (fő)']}
          rows={[
            { value: '0', frequency: '2' },
            { value: '1', frequency: '4' },
            { value: '2', frequency: '6' },
            { value: '3', frequency: '5' },
            { value: '4', frequency: '3' },
          ]}
          totalFrequency="20 fő"
          showProductCol={false}
          maxWidth={360}
        />
      ),
    },
    {
      id: 'kozep6-h-4',
      question: `Öt szám átlaga $12$. Hányat kell még hozzánézni hatodik számként, hogy az új átlag $14$ legyen?`,
      options: ['$16$', '$20$', '$22$', '$24$'],
      correctAnswer: 3,
      explanation: `Öt szám összege $5 \\cdot 12 = 60$, hat számé $6 \\cdot 14 = 84$. A hatodik szám $84 - 60 = \\mathbf{24}$.`,
      questionTypeBadge: 'Hiányzó adat',
    },
    {
      id: 'kozep6-h-5',
      question: `Öt láda átlagos tömege $15\\text{ kg}$. Az első négy láda eltérése az átlagtól sorban: $+3\\text{ kg}$, $-2\\text{ kg}$, $+4\\text{ kg}$ és $-1\\text{ kg}$. Hány kg az ötödik láda?`,
      options: ['$11\\text{ kg}$', '$13\\text{ kg}$', '$15\\text{ kg}$', '$19\\text{ kg}$'],
      correctAnswer: 0,
      explanation: `Az első négy eltérés összege $+3 - 2 + 4 - 1 = +4\\text{ kg}$. Az egyensúlyhoz az ötödik láda $-4\\text{ kg}$ eltérésű kell legyen: $15 - 4 = \\mathbf{11\\text{ kg}}$.`,
      questionTypeBadge: 'Kiegyenlítés',
    },
    {
      id: 'kozep6-h-6',
      question: `Az ábrán látható $5$ forduló átlaga pontosan $16$ pont. Hány pontot szerzett a csapat az $5.$ fordulóban?`,
      options: ['$17$', '$19$', '$21$', '$23$'],
      correctAnswer: 2,
      explanation: `Az $5$ forduló összpontszáma $5 \\cdot 16 = 80$. Az első négy összege $14 + 18 + 12 + 15 = 59$, tehát az $5.$ forduló $80 - 59 = \\mathbf{21}$ pont.`,
      questionTypeBadge: 'Hiányzó adat diagramból',
      figure: (
        <BalanceMeanFigure
          items={[
            { label: '1.', value: 14 },
            { label: '2.', value: 18 },
            { label: '3.', value: 12 },
            { label: '4.', value: 15 },
            { label: '5.', value: null, placeholderHeight: 17 },
          ]}
          mean={16}
          maxValue={24}
          footerText="5 forduló átlaga = 16  →  5. forduló = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'kozep6-h-7',
      question: `Nyolc szám átlaga $20$. Az egyik számot $12$-ről $28$-ra cseréljük. Mennyi lesz az új átlag?`,
      options: ['$21$', '$22$', '$24$', '$28$'],
      correctAnswer: 1,
      explanation: `Az összeg $28 - 12 = 16$-tal nő, ami $8$ számra elosztva $16 : 8 = 2$-vel növeli az átlagot: $20 + 2 = \\mathbf{22}$.`,
      questionTypeBadge: 'Adat módosítása',
    },
    {
      id: 'kozep6-h-8',
      question: `Négy pozitív egész szám sorba rendezve: $4; 5; 5; x$. Ha a négy szám átlaga $6$, mennyi az adatsor terjedelme?`,
      options: ['$5$', '$6$', '$8$', '$10$'],
      correctAnswer: 1,
      explanation: `A négy szám összege $4 \\cdot 6 = 24$, innen $x = 24 - (4 + 5 + 5) = 10$. A terjedelem $10 - 4 = \\mathbf{6}$.`,
      questionTypeBadge: 'Átlag és terjedelem',
    },
    {
      id: 'kozep6-h-9',
      question: `Egy kiránduláson $4$ fiú átlagosan $8\\text{ km}$-t, $6$ lány pedig átlagosan $13\\text{ km}$-t gyalogolt. Hány km-t gyalogolt a $10$ gyerek átlagosan?`,
      options: ['$10\\text{ km}$', '$10{,}5\\text{ km}$', '$11\\text{ km}$', '$11{,}5\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Összes megtett út: $4 \\cdot 8 + 6 \\cdot 13 = 32 + 78 = 110\\text{ km}$. Tíz gyerekre elosztva: $110 : 10 = \\mathbf{11\\text{ km}}$.`,
      questionTypeBadge: 'Két csoport átlaga',
    },
    {
      id: 'kozep6-h-10',
      question: `Egy $5$ napos túrán naponta átlagosan $16\\text{ km}$-t mentek. Az első $3$ napon összesen $44\\text{ km}$-t tettek meg, a $4.$ napon pedig $4\\text{ km}$-rel többet, mint az $5.$ napon. Hány km-t mentek a $4.$ napon?`,
      options: ['$16\\text{ km}$', '$18\\text{ km}$', '$20\\text{ km}$', '$22\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Összesen $5 \\cdot 16 = 80\\text{ km}$-t mentek, így az utolsó két napra $80 - 44 = 36\\text{ km}$ jutott. Az $5.$ nap $(36 - 4) : 2 = 16\\text{ km}$, a $4.$ nap $16 + 4 = \\mathbf{20\\text{ km}}$.`,
      questionTypeBadge: 'Összetett szöveges',
    },
  ],
  cheatSheets: [
    {
      title: 'Számtani átlag és összeg',
      items: [
        'Átlag = (adatok összege) : (adatok darabszáma).',
        'Visszafelé: adatok összege = átlag · darabszám.',
        'Hiányzó adat = (célátlag · új darabszám) − (ismert adatok összege).',
      ],
    },
    {
      title: 'Átlag táblázatból és diagramból',
      items: [
        'Egyedi oszlopoknál: oszlopok összege : oszlopok száma.',
        'Gyakorisági táblázatnál: szorozz minden értéket a darabszámával, és oszd el az összlétszámmal!',
        'Soha ne a táblázat sorainak számával ossz!',
      ],
    },
    {
      title: 'Módusz (leggyakoribb érték)',
      items: [
        'A módusz az adatsorban legtöbbször előforduló ÉRTÉK (nem a darabszám!).',
        'Holtverseny esetén több módusz is lehet.',
        'Ha minden érték ugyanannyiszor szerepel, nincs módusz.',
      ],
    },
    {
      title: 'Terjedelem (szóródás)',
      items: [
        'Terjedelem: T = legnagyobb adat − legkisebb adat (max − min).',
        'Negatív számoknál vigyázz: 6 − (−3) = 6 + 3 = 9!',
        'Ha minden adat egyenlő, a terjedelem 0.',
      ],
    },
  ],
};
