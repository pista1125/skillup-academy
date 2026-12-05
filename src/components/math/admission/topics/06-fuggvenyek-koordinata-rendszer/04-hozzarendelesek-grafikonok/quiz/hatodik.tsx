import type { PracticeQuizSet } from '../../../../types';
import { LineGraphFigure, MappingDiagramFigure, TableCardFigure } from '../figures';

/**
 * 6.4 Hozzárendelések, táblázatok, grafikonok – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Témakörök: szabálygép (előre és visszafelé), értéktáblázat kitöltése és szabályfelismerés,
 * pontgrafikon és vonalgrafikon olvasása (hőmérséklet, tartály, egyszerű idő–út grafikon).
 */
export const grafikonokQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'graf6-e-1',
      question: `Egy szabálygép a bedobott számot megszorozza $4$-gyel, majd hozzáad $3$-at. Mit ad ki a gép, ha az $5$-ös számot dobjuk be?`,
      options: ['$12$', '$23$', '$32$', '$20$'],
      correctAnswer: 1,
      explanation: `Először szorzunk $4$-gyel: $5 \\cdot 4 = 20$, majd hozzáadunk $3$-at: $20 + 3 = 23$.`,
      questionTypeBadge: 'Szabálygép',
    },
    {
      id: 'graf6-e-2',
      question: `Az ábrán látható szabálygép a $3 \\cdot x + 2$ utasítást hajtja végre. Melyik szám kerül a kérdőjel helyére?`,
      options: ['$11$', '$12$', '$14$', '$18$'],
      correctAnswer: 2,
      explanation: `Behelyettesítjük a $4$-et: $3 \\cdot 4 + 2 = 12 + 2 = 14$.`,
      questionTypeBadge: 'Nyíldiagram',
      figure: (
        <MappingDiagramFigure
          title="Szabálygép: mi kerül a kérdőjel helyére?"
          ruleLabel={'3 · x + 2'}
          pairs={[
            { input: '1', output: '5' },
            { input: '4', output: '?' },
            { input: '7', output: '23' },
          ]}
          ariaLabel="Szabálygép nyíldiagram egy ismeretlen kimeneti értékkel"
        />
      ),
    },
    {
      id: 'graf6-e-3',
      question: `Egy gép a bedobott $x$ számhoz az $y = 2x + 1$ számot rendeli. Ha a gép a $15$-öt adta ki, melyik számot dobtuk be?`,
      options: ['$7$', '$8$', '$14$', '$31$'],
      correctAnswer: 0,
      explanation: `Visszafelé számolunk: előbb kivonunk $1$-et ($15 - 1 = 14$), majd osztunk $2$-vel ($14 : 2 = 7$).`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'graf6-e-4',
      question: `Melyik képlet felel meg annak a szöveges szabálynak, hogy *„gondolj egy $x$ számra, adj hozzá $5$-öt, majd az összeget szorozd meg $2$-vel”*?`,
      options: ['$y = 2x + 5$', '$y = 2 \\cdot (x + 5)$', '$y = 5x + 2$', '$y = x + 10$'],
      correctAnswer: 1,
      explanation: `Először adjuk hozzá az $5$-öt ($x + 5$), és az egész összeget szorozzuk $2$-vel, ezért zárójel kell: $y = 2 \\cdot (x + 5)$.`,
      questionTypeBadge: 'Szöveg és képlet',
    },
    {
      id: 'graf6-e-5',
      question: `Az alábbi értéktáblázat egy egyszerű szabály szerint készült. Melyik szám hiányzik a kérdőjel helyéről?`,
      options: ['$14$', '$15$', '$16$', '$20$'],
      correctAnswer: 2,
      explanation: `Minden $x$-et $4$-gyel kell megszorozni: $1 \\cdot 4 = 4$, $2 \\cdot 4 = 8$, $3 \\cdot 4 = 12$, így $4 \\cdot 4 = 16$.`,
      questionTypeBadge: 'Értéktáblázat',
      figure: (
        <TableCardFigure
          title="Hiányos értéktáblázat"
          topLabel="x"
          bottomLabel="y"
          columns={[
            { top: '1', bottom: '4' },
            { top: '2', bottom: '8' },
            { top: '3', bottom: '12' },
            { top: '4', bottom: '?' },
          ]}
          ariaLabel="Értéktáblázat egy hiányzó kimeneti mezővel"
        />
      ),
    },
    {
      id: 'graf6-e-6',
      question: `Egy táblázatban $x = 1, 2, 3, 4$ értékekhez rendre az $y = 5, 6, 7, 8$ számok tartoznak. Mi a hozzárendelés szabálya?`,
      options: ['$y = 5x$', '$y = x + 4$', '$y = 2x + 3$', '$y = x - 4$'],
      correctAnswer: 1,
      explanation: `Minden $x$ értéknél pontosan $4$-gyel nagyobb az $y$ érték: $1 + 4 = 5$, $2 + 4 = 6$, $3 + 4 = 7$, $4 + 4 = 8$, vagyis $y = x + 4$.`,
      questionTypeBadge: 'Szabályfelismerés',
    },
    {
      id: 'graf6-e-7',
      question: `Mit jelent egy idő–távolság grafikonon, ha a vonal egy szakaszon teljesen **vízszintes**?`,
      options: [
        'Az utazó nagyon gyorsan halad',
        'Az utazó visszafordult hazafelé',
        'Az utazó megállt pihenni',
        'Elromlott a grafikon',
      ],
      correctAnswer: 2,
      explanation: `A vízszintes szakaszon az idő múlik, de az otthonától mért távolság nem változik — vagyis az utazó egy helyben áll (pihen).`,
      questionTypeBadge: 'Grafikon értelmezése',
    },
    {
      id: 'graf6-e-8',
      question: `A pontgrafikon azt mutatja, hány forintba kerül $1, 2, 3, 4$ vagy $5$ darab füzet. Mennyibe kerül pontosan $3$ darab füzet?`,
      options: ['$500\\text{ Ft}$', '$750\\text{ Ft}$', '$800\\text{ Ft}$', '$1000\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $3$-as darabszámhoz tartozó pont pontosan az $500$ és az $1000$ közötti rácsvonalon áll: ez $750\\text{ Ft}$.`,
      questionTypeBadge: 'Pontgrafikon',
      figure: (
        <LineGraphFigure
          title="Füzetek ára darabszám szerint"
          xMin={0}
          xMax={6}
          xStep={1}
          yMin={0}
          yMax={1500}
          yStep={500}
          yGridStep={250}
          xLabel="Darabszám (db)"
          yLabel="Ár (Ft)"
          connectPoints={false}
          series={[
            {
              label: 'Ár',
              points: [
                { x: 1, y: 250 },
                { x: 2, y: 500 },
                { x: 3, y: 750 },
                { x: 4, y: 1000 },
                { x: 5, y: 1250 },
              ],
            },
          ]}
          ariaLabel="Pontgrafikon füzetek darabszámával és árával"
        />
      ),
    },
    {
      id: 'graf6-e-9',
      question: `Egy szabály szerint minden számhoz a **háromszorosánál $2$-vel kisebb** számot rendeljük. Melyik szám tartozik a $6$-hoz?`,
      options: ['$12$', '$16$', '$18$', '$20$'],
      correctAnswer: 1,
      explanation: `A $6$ háromszorosa $3 \\cdot 6 = 18$, ennél $2$-vel kisebb szám a $18 - 2 = 16$.`,
      questionTypeBadge: 'Szöveges szabály',
    },
    {
      id: 'graf6-e-10',
      question: `Miért **nem** kötjük össze a pontokat egy olyan grafikonon, amely $1, 2, 3, 4$ darab mozijegy árát ábrázolja?`,
      options: [
        'Mert $1{,}5$ vagy $2{,}3$ darab mozijegyet nem lehet vásárolni',
        'Mert a pontok túl messze vannak egymástól',
        'Mert az ár mindig csökken',
        'Mert vonalgrafikon csak hőmérsékletnél létezik',
      ],
      correctAnswer: 0,
      explanation: `A darabszám csak egész lehet; köztes törtdarab mozijegynek nincs értelme, ezért **pontgrafikont** használunk.`,
      questionTypeBadge: 'Pont- és vonalgrafikon',
    },
  ],
  medium: [
    {
      id: 'graf6-m-1',
      question: `Melyik szabály van elrejtve az ábrán látható gép belsejében?`,
      options: ['$y = x + 5$', '$y = 2x + 3$', '$y = 3x + 1$', '$y = 4x - 1$'],
      correctAnswer: 2,
      explanation: `Mindhárom párra igaz a $3x + 1$: $3 \\cdot 2 + 1 = 7$, $3 \\cdot 5 + 1 = 16$, $3 \\cdot 8 + 1 = 25$.`,
      questionTypeBadge: 'Szabály felismerése',
      figure: (
        <MappingDiagramFigure
          title="Melyik szabály van elrejtve a gépben?"
          ruleLabel=""
          hideRule
          pairs={[
            { input: '2', output: '7' },
            { input: '5', output: '16' },
            { input: '8', output: '25' },
          ]}
          ariaLabel="Rejtett szabályú nyíldiagram három bemenet–kimenet párral"
        />
      ),
    },
    {
      id: 'graf6-m-2',
      question: `Egy gép az $x$ számból előbb kivon $3$-at, majd az eredményt megszorozza $5$-tel ($y = 5 \\cdot (x - 3)$). Ha a kimenet $35$, melyik volt a bemenet?`,
      options: ['$4$', '$7$', '$10$', '$12$'],
      correctAnswer: 2,
      explanation: `Visszafelé: az utolsó művelet a $\\cdot 5$ volt, ezért előbb osztunk $5$-tel ($35 : 5 = 7$), majd a $-3$ fordítottjaként hozzáadunk $3$-at ($7 + 3 = 10$).`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'graf6-m-3',
      question: `Egy értéktáblázatban $x$ értékei $0, 1, 2, 3$, a hozzájuk tartozó $y$ értékek pedig $7, 10, 13, 16$. Mennyi lesz $y$, ha $x = 8$?`,
      options: ['$24$', '$29$', '$31$', '$33$'],
      correctAnswer: 2,
      explanation: `Amikor $x$ $1$-gyel nő, $y$ mindig $3$-mal nő, és $x = 0$-hoz $7$ tartozik. Tehát a szabály $y = 3x + 7$, így $x = 8$ esetén $3 \\cdot 8 + 7 = 31$.`,
      questionTypeBadge: 'Értéktáblázat',
    },
    {
      id: 'graf6-m-4',
      question: `A téli hőmérsékleti grafikon alapján hány fokkal emelkedett a hőmérséklet reggel $6:00$-tól déli $12:00$-ig?`,
      options: ['$5\\,^\\circ\\text{C}$-kal', '$7\\,^\\circ\\text{C}$-kal', '$9\\,^\\circ\\text{C}$-kal', '$11\\,^\\circ\\text{C}$-kal'],
      correctAnswer: 2,
      explanation: `Reggel $6:00$-kor $-4\\,^\\circ\\text{C}$ volt, $12:00$-kor pedig $+5\\,^\\circ\\text{C}$. A $-4$-től $0$-ig $4$ fok, onnan $+5$-ig még $5$ fok: összesen $9\\,^\\circ\\text{C}$-kal emelkedett.`,
      questionTypeBadge: 'Hőmérsékleti grafikon',
      figure: (
        <LineGraphFigure
          title="Téli napi hőmérséklet"
          xMin={6}
          xMax={18}
          xStep={2}
          xGridStep={1}
          yMin={-4}
          yMax={6}
          yStep={2}
          yGridStep={1}
          xTickLabels={{ 6: '6:00', 8: '8:00', 10: '10:00', 12: '12:00', 14: '14:00', 16: '16:00', 18: '18:00' }}
          xLabel="Időpont"
          yLabel="Hőmérséklet (°C)"
          series={[
            {
              label: 'Hőmérséklet',
              points: [
                { x: 6, y: -4 },
                { x: 8, y: -1 },
                { x: 10, y: 2 },
                { x: 12, y: 5 },
                { x: 14, y: 6 },
                { x: 16, y: 4 },
                { x: 18, y: 0 },
              ],
            },
          ]}
          ariaLabel="Vonalgrafikon a napi hőmérséklet változásáról"
        />
      ),
    },
    {
      id: 'graf6-m-5',
      question: `Az előző grafikonon szereplő téli napon mikor haladt át felfelé a hőmérséklet pontosan $0\\,^\\circ\\text{C}$-on?`,
      options: ['$8:00$-kor', '$8:40$-kor', '$9:00$-kor', '$9:30$-kor'],
      correctAnswer: 1,
      explanation: `$8:00$-kor $-1\\,^\\circ\\text{C}$, $10:00$-kor $+2\\,^\\circ\\text{C}$ volt. A $2$ óra ($120$ perc) alatt $3$ fokot emelkedett, vagyis $1$ fok emelkedéshez $40$ perc kellett — így $8:40$-kor érte el a $0\\,^\\circ\\text{C}$-ot.`,
      questionTypeBadge: 'Köztes érték olvasása',
      figure: (
        <LineGraphFigure
          title="Téli napi hőmérséklet"
          xMin={6}
          xMax={18}
          xStep={2}
          xGridStep={1}
          yMin={-4}
          yMax={6}
          yStep={2}
          yGridStep={1}
          xTickLabels={{ 6: '6:00', 8: '8:00', 10: '10:00', 12: '12:00', 14: '14:00', 16: '16:00', 18: '18:00' }}
          xLabel="Időpont"
          yLabel="Hőmérséklet (°C)"
          series={[
            {
              label: 'Hőmérséklet',
              points: [
                { x: 6, y: -4 },
                { x: 8, y: -1 },
                { x: 10, y: 2 },
                { x: 12, y: 5 },
                { x: 14, y: 6 },
                { x: 16, y: 4 },
                { x: 18, y: 0 },
              ],
            },
          ]}
          ariaLabel="Vonalgrafikon a napi hőmérséklet változásáról"
        />
      ),
    },
    {
      id: 'graf6-m-6',
      question: `Egy szabály szerint az $x = 2$-höz $y = 6$ tartozik. Ha a következő oszlopban $x = 3$-hoz $y = 11$ tartozik, melyik szabály **lehet** igaz mindkettőre?`,
      options: ['$y = 3x$', '$y = x + 4$', '$y = 5x - 4$', '$y = 4x - 2$'],
      correctAnswer: 2,
      explanation: `Ellenőrizzük mindkét pontot! A $5x - 4$-re: $5 \\cdot 2 - 4 = 6$ ✓ és $5 \\cdot 3 - 4 = 11$ ✓. A többi szabály csak az egyik oszlopra teljesül.`,
      questionTypeBadge: 'Több oszlop ellenőrzése',
    },
    {
      id: 'graf6-m-7',
      question: `Egy taxi alapdíja $700\\text{ Ft}$, és minden megtett kilométer után további $400\\text{ Ft}$-ot kell fizetni. Hány kilométert utazott az az utas, aki $3500\\text{ Ft}$-ot fizetett?`,
      options: ['$6\\text{ km}$', '$7\\text{ km}$', '$8\\text{ km}$', '$9\\text{ km}$'],
      correctAnswer: 1,
      explanation: `Vonjuk le az alapdíjat: $3500 - 700 = 2800\\text{ Ft}$ maradt a kilométerekre. Osztva $400$-zal: $2800 : 400 = 7\\text{ km}$.`,
      questionTypeBadge: 'Szöveges hozzárendelés',
    },
    {
      id: 'graf6-m-8',
      question: `Az ábrán látható értéktáblázat egy szabály szerint készült. Melyik $x$ bemenet hiányzik a kérdőjel helyéről?`,
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 1,
      explanation: `Amikor $x$ $1$-gyel nő, $y$ mindig $3$-mal nő, és $x = 0$-hoz $4$ tartozik: $y = 3x + 4$. Így $19 = 3x + 4 \\implies 3x = 15 \\implies x = 5$.`,
      questionTypeBadge: 'Értéktáblázat',
      figure: (
        <TableCardFigure
          title="Melyik bemenet (x) hiányzik?"
          topLabel="x"
          bottomLabel="y"
          columns={[
            { top: '0', bottom: '4' },
            { top: '1', bottom: '7' },
            { top: '2', bottom: '10' },
            { top: '?', bottom: '19' },
          ]}
          ariaLabel="Értéktáblázat egy hiányzó bemeneti értékkel"
        />
      ),
    },
    {
      id: 'graf6-m-9',
      question: `Egy számsorozatban minden lépésben $2$-vel szorozzuk a bemenetet, majd kivonunk $1$-et ($y = 2x - 1$). Ha az első bemenet $x = 3$, és a kapott eredményt újra bedobjuk a gépbe, mit kapunk másodjára?`,
      options: ['$5$', '$9$', '$11$', '$13$'],
      correctAnswer: 1,
      explanation: `Első menet: $2 \\cdot 3 - 1 = 5$. Második menetben az $5$-öt dobjuk be: $2 \\cdot 5 - 1 = 9$.`,
      questionTypeBadge: 'Kétlépéses szabálygép',
    },
    {
      id: 'graf6-m-10',
      question: `Egy vízmelegítő hőmérséklete $20\\,^\\circ\\text{C}$-ról $8$ perc alatt egyenletesen $68\\,^\\circ\\text{C}$-ra emelkedik. Hány fokos a víz pontosan $5$ perc elteltével?`,
      options: ['$44\\,^\\circ\\text{C}$', '$48\\,^\\circ\\text{C}$', '$50\\,^\\circ\\text{C}$', '$54\\,^\\circ\\text{C}$'],
      correctAnswer: 2,
      explanation: `$8$ perc alatt $68 - 20 = 48\\,^\\circ\\text{C}$-ot emelkedett, vagyis percenként $48 : 8 = 6\\,^\\circ\\text{C}$-ot. $5$ perc alatt: $20 + 5 \\cdot 6 = 50\\,^\\circ\\text{C}$.`,
      questionTypeBadge: 'Egyenletes változás',
    },
  ],
  hard: [
    {
      id: 'graf6-h-1',
      question: `Egy számolótáblázatban az $x = 2$-höz $y = 11$, az $x = 5$-höz $y = 23$, az $x = 7$-hez pedig $y = 31$ tartozik. Mennyi $y$, ha $x = 12$?`,
      options: ['$47$', '$49$', '$51$', '$53$'],
      correctAnswer: 2,
      explanation: `$x = 2$-ről $5$-re ($+3$ lépés) $y$ $11$-ről $23$-ra ($+12$) nőtt, tehát $1$-es $x$-lépésre $12 : 3 = 4$ jut. A szabály $y = 4x + 3$ (ellenőrzés: $4 \\cdot 7 + 3 = 31$ ✓). Így $x = 12$-re: $4 \\cdot 12 + 3 = 51$.`,
      questionTypeBadge: 'Ugró táblázat',
    },
    {
      id: 'graf6-h-2',
      question: `Az ábrán egy víztartály vízmennyisége látható. Hány liter víz folyt ki a tartályból a $4.$ és a $6.$ óra között?`,
      options: ['$30\\text{ liter}$', '$40\\text{ liter}$', '$50\\text{ liter}$', '$80\\text{ liter}$'],
      correctAnswer: 2,
      explanation: `A $4.$ órában $80\\text{ liter}$ volt a tartályban, a $6.$ órára pedig $30\\text{ literre}$ csökkent (a $20$ és $40$ közötti rácsvonalra). A különbség: $80 - 30 = 50\\text{ liter}$.`,
      questionTypeBadge: 'Tartálygrafikon',
      figure: (
        <LineGraphFigure
          title="Víztartály töltése és ürítése"
          xMin={0}
          xMax={6}
          xStep={1}
          yMin={0}
          yMax={100}
          yStep={20}
          yGridStep={10}
          xLabel="Idő (óra)"
          yLabel="Vízmennyiség (liter)"
          series={[
            {
              label: 'Tartály',
              points: [
                { x: 0, y: 20 },
                { x: 2, y: 80 },
                { x: 4, y: 80 },
                { x: 6, y: 30 },
              ],
            },
          ]}
          ariaLabel="Vonalgrafikon egy víztartály vízmennyiségének változásáról"
        />
      ),
    },
    {
      id: 'graf6-h-3',
      question: `Az előző tartálygrafikonon a vízmennyiség az első $2$ órában egyenletesen nőtt. Hány liter víz volt a tartályban pontosan $1{,}5$ óra elteltével?`,
      options: ['$55\\text{ liter}$', '$60\\text{ liter}$', '$65\\text{ liter}$', '$70\\text{ liter}$'],
      correctAnswer: 2,
      explanation: `$0$ órától $2$ óráig $20$-ról $80\\text{ literre}$, azaz $60\\text{ literrel}$ nőtt a vízmennyiség ($30\\text{ liter/óra}$). Így $1{,}5$ óra alatt $1{,}5 \\cdot 30 = 45\\text{ liter}$ folyt bele: $20 + 45 = 65\\text{ liter}$.`,
      questionTypeBadge: 'Köztes érték számítása',
      figure: (
        <LineGraphFigure
          title="Víztartály töltése és ürítése"
          xMin={0}
          xMax={6}
          xStep={1}
          yMin={0}
          yMax={100}
          yStep={20}
          yGridStep={10}
          xLabel="Idő (óra)"
          yLabel="Vízmennyiség (liter)"
          series={[
            {
              label: 'Tartály',
              points: [
                { x: 0, y: 20 },
                { x: 2, y: 80 },
                { x: 4, y: 80 },
                { x: 6, y: 30 },
              ],
            },
          ]}
          ariaLabel="Vonalgrafikon egy víztartály vízmennyiségének változásáról"
        />
      ),
    },
    {
      id: 'graf6-h-4',
      question: `Egy gép minden páros számot eloszt $2$-vel, minden páratlan számot pedig megszoroz $3$-mal és hozzáad $1$-et. Ha a $7$-est dobjuk be, majd a kijött számot még **egyszer** visszadobjuk, mi lesz a végeredmény?`,
      options: ['$11$', '$22$', '$17$', '$6$'],
      correctAnswer: 0,
      explanation: `1. menet: a $7$ páratlan, ezért $3 \\cdot 7 + 1 = 22$. 2. menet: a $22$-t visszadobjuk, ami páros, ezért $22 : 2 = 11$.`,
      questionTypeBadge: 'Elágazó szabálygép',
    },
    {
      id: 'graf6-h-5',
      question: `Egy négyzet oldalhosszához ($a$) rendeljük hozzá a kerületét ($K = 4a$). Egy másik szabály ugyanahhoz az $a$-hoz a területét rendeli ($T = a \\cdot a$). Melyik pozitív oldalhossz esetén lesz pontosan **egyenlő** a kerület és a terület mérőszáma?`,
      options: ['$a = 2$', '$a = 3$', '$a = 4$', '$a = 8$'],
      correctAnswer: 2,
      explanation: `Próbáljuk ki: $a = 4$ esetén a kerület $4 \\cdot 4 = 16$, a terület pedig $4 \\cdot 4 = 16$ — pontosan megegyeznek!`,
      questionTypeBadge: 'Két szabály összehasonlítása',
    },
    {
      id: 'graf6-h-6',
      question: `Egy olyan táblázatban, ahol $x$ növekedésével $y$ négyzetesen nő ($y = x^2 + 1$), az $x = 1; 2; 3; 4$ számokhoz rendre $2; 5; 10; 17$ tartozik. Melyik $x$ pozitív számhoz tartozik az $y = 65$?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation: `Ha $x^2 + 1 = 65$, akkor $x^2 = 64$. A pozitív szám, amelynek a négyzete $64$, a $8$ ($8 \\cdot 8 = 64$).`,
      questionTypeBadge: 'Nem állandó növekedés',
    },
    {
      id: 'graf6-h-7',
      question: `A grafikon Zsófi kirándulását mutatja $9:00$-tól $13:00$-ig. Összesen hány **percet** pihent Zsófi útközben?`,
      options: ['$30\\text{ percet}$', '$45\\text{ percet}$', '$60\\text{ percet}$', '$90\\text{ percet}$'],
      correctAnswer: 2,
      explanation: `Két vízszintes (pihenő) szakasz van a grafikonon: $10:00$–$10:30$ ($30$ perc) és $11:30$–$12:00$ ($30$ perc). Összesen $30 + 30 = 60\\text{ percet}$ pihent.`,
      questionTypeBadge: 'Idő–távolság grafikon',
      figure: (
        <LineGraphFigure
          title="Zsófi kirándulása (9:00–13:00)"
          xMin={9}
          xMax={13}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={35}
          yStep={5}
          xTickLabels={{ 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00' }}
          xLabel="Időpont"
          yLabel="Távolság otthontól (km)"
          series={[
            {
              label: 'Zsófi',
              points: [
                { x: 9, y: 0 },
                { x: 10, y: 15 },
                { x: 10.5, y: 15 },
                { x: 11.5, y: 30 },
                { x: 12, y: 30 },
                { x: 13, y: 0 },
              ],
            },
          ]}
          ariaLabel="Idő–távolság grafikon egy kirándulásról megállásokkal és visszaúttal"
        />
      ),
    },
    {
      id: 'graf6-h-8',
      question: `Az előző kirándulós grafikonon összesen hány kilométert tett meg Zsófi $9:00$-tól $13:00$-ig (oda és vissza együtt)?`,
      options: ['$15\\text{ km}$-t', '$30\\text{ km}$-t', '$45\\text{ km}$-t', '$60\\text{ km}$-t'],
      correctAnswer: 3,
      explanation: `A legtávolabbi pont $30\\text{ km}$-re volt az otthonától. Odaút $30\\text{ km}$, majd $12:00$-tól $13:00$-ig hazaért ($+30\\text{ km}$): összesen $30 + 30 = 60\\text{ km}$-t tett meg.`,
      questionTypeBadge: 'Idő–távolság grafikon',
      figure: (
        <LineGraphFigure
          title="Zsófi kirándulása (9:00–13:00)"
          xMin={9}
          xMax={13}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={35}
          yStep={5}
          xTickLabels={{ 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00' }}
          xLabel="Időpont"
          yLabel="Távolság otthontól (km)"
          series={[
            {
              label: 'Zsófi',
              points: [
                { x: 9, y: 0 },
                { x: 10, y: 15 },
                { x: 10.5, y: 15 },
                { x: 11.5, y: 30 },
                { x: 12, y: 30 },
                { x: 13, y: 0 },
              ],
            },
          ]}
          ariaLabel="Idő–távolság grafikon egy kirándulásról megállásokkal és visszaúttal"
        />
      ),
    },
    {
      id: 'graf6-h-9',
      question: `Két szabálygép közül az $A$ gép szabálya $y = 2x + 7$, a $B$ gép szabálya $y = 5x - 8$. Melyik $x$ bemenetnél adja ki mindkét gép pontosan **ugyanazt** az $y$ kimenetet?`,
      options: ['$x = 3$', '$x = 4$', '$x = 5$', '$x = 6$'],
      correctAnswer: 2,
      explanation: `Próbáljuk ki vagy állítsuk egyenlővé: $2x + 7 = 5x - 8 \\implies 15 = 3x \\implies x = 5$. Ellenőrzés: $2 \\cdot 5 + 7 = 17$ és $5 \\cdot 5 - 8 = 17$.`,
      questionTypeBadge: 'Két szabálygép egyenlősége',
    },
    {
      id: 'graf6-h-10',
      question: `Egy táblázat első három oszlopában $x = 1 \\to y = 2$, $x = 2 \\to y = 6$, $x = 3 \\to y = 12$, és $x = 4 \\to y = 20$. Melyik szabály illik mind a négy oszlopra?`,
      options: ['$y = 4x - 2$', '$y = x \\cdot (x + 1)$', '$y = 2x$', '$y = x^2 + 1$'],
      correctAnswer: 1,
      explanation: `Teszteljük $x \\cdot (x + 1)$-et: $1 \\cdot 2 = 2$ ✓, $2 \\cdot 3 = 6$ ✓, $3 \\cdot 4 = 12$ ✓, $4 \\cdot 5 = 20$ ✓!`,
      questionTypeBadge: 'Szabályfelismerés',
    },
  ],
  cheatSheets: [
    {
      title: 'Szabálygép: előre és visszafelé',
      items: [
        `**Előrefelé:** dobd be $x$-et, és végezd el sorban a műveleteket (pl. $y = 3x + 2$).`,
        `**Visszafelé:** az utolsó művelettől visszafelé haladva végezd az ellentétes műveletet (pl. $y = 17 \\to 17 - 2 = 15 \\to 15 : 3 = 5$).`,
        `**Zárójel figyelése:** „adj hozzá $5$-öt, majd szorozd $2$-vel” $= 2 \\cdot (x + 5)$, nem $2x + 5$!`,
      ],
    },
    {
      title: 'Szabály felismerése táblázatból',
      items: [
        `**Lépésköz:** ha $x$ $1$-gyel nő, nézd meg, mennyivel változik $y$ (ez lesz az $x$ szorzója).`,
        `**Ellenőrzés:** egyetlen oszlop nem elég! Mindig legalább **3 oszlopon** ellenőrizd a megtalált szabályt.`,
      ],
    },
    {
      title: 'Vonal- és pontgrafikon olvasása',
      items: [
        `**Pontgrafikon:** ha a köztes értékeknek nincs értelme (pl. darabszám), a pontokat **nem kötjük össze**.`,
        `**Vízszintes szakasz:** a mennyiség állandó (nem változik a vízszint, vagy az utazó megállt pihenni).`,
        `**Felfelé / lefelé:** a felfelé haladó szakasz növekedést, a lefelé haladó csökkenést (pl. ürülést vagy hazautat) mutat.`,
      ],
    },
  ],
};
