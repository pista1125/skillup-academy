import type { PracticeQuizSet } from '../../../../types';
import { CuboidDimensionsFigure, CuboidLayerCubesFigure } from '../figures';

/**
 * 10.8 Téglatest és kocka felszíne és térfogata – 4. osztályos kvíz ('8-osztaly').
 */
export const teglatestQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'teg4-e-1',
      question: `Hány **lapja** van egy téglatestnek összesen?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 1,
      explanation: `Minden téglatestnek (és kockának) **$6$ lapja** van (alul, felül, elöl, hátul, balra és jobbra).`,
      questionTypeBadge: 'Lapok száma',
      figure: (
        <CuboidDimensionsFigure
          mode="cuboid"
          aLabel="hossz"
          bLabel="szélesség"
          cLabel="magasság"
          title="Hány lap határolja a téglatestet?"
          footer="Figyeld meg a szaggatott vonallal jelölt hátsó éleket is!"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'teg4-e-2',
      question: `Milyen alakú minden egyes lapja egy **kockának**?`,
      options: ['Kör', 'Háromszög', 'Egybevágó négyzet', 'Különböző téglalap'],
      correctAnswer: 2,
      explanation: `A kocka mind a $6$ lapja pontosan egyforma (**egybevágó**) négyzet.`,
      questionTypeBadge: 'Lapok alakja',
    },
    {
      id: 'teg4-e-3',
      question: `Egy téglatest alakú doboz aljára pontosan $4$ sorban, soronként $3$ darab $1\\text{ cm}$-es kiskocka fér. Hány kiskocka fér el ebbe az **egyetlen alsó rétegbe**?`,
      options: ['$7$', '$10$', '$12$', '$16$'],
      correctAnswer: 2,
      explanation: `Az alsó rétegben $4 \\cdot 3 = \\mathbf{12}$ darab kiskocka fér el.`,
      questionTypeBadge: 'Egy réteg',
    },
    {
      id: 'teg4-e-4',
      question: `Az alábbi $4$ kiskocka hosszú, $3$ kiskocka széles és $2$ kiskocka magas dobozba hány kiskocka fér el összesen, ha **teljesen telepakoljuk**?`,
      options: ['$9$', '$12$', '$18$', '$24$'],
      correctAnswer: 3,
      explanation: `Az alsó rétegbe $4 \\cdot 3 = 12$ kiskocka fér. Mivel $2$ réteg fér egymás fölé, összesen $12 \\cdot 2 = \\mathbf{24}$ kiskocka fér a dobozba.`,
      questionTypeBadge: 'Rétegenkénti számolás',
      figure: (
        <CuboidLayerCubesFigure
          cols={4}
          rows={3}
          layers={2}
          filledCols={4}
          filledRows={3}
          filledLayers={2}
          title="Hány kiskocka van ebben a telepakolt dobozban?"
          footer="Számold meg az alsó réteg kockáit, majd szorozd meg a rétegek számával!"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'teg4-e-5',
      question: `Egy dobozba egy rétegbe $10$ kiskocka fér el, és összesen $3$ réteg fér egymás fölé. Hány kiskocka fér a dobozba?`,
      options: ['$13$', '$20$', '$30$', '$40$'],
      correctAnswer: 2,
      explanation: `A $3$ rétegben összesen $3 \\cdot 10 = \\mathbf{30}$ kiskocka fér el.`,
      questionTypeBadge: 'Doboz kitöltése',
    },
    {
      id: 'teg4-e-6',
      question: `Egy dobozban összesen $20$ kiskocka fér el. Már beleraktunk $14$ kiskockát. Hány kiskocka **hiányzik** még a telepakolásához?`,
      options: ['$4$', '$6$', '$8$', '$34$'],
      correctAnswer: 1,
      explanation: `A teljes dobozból kivonjuk a már benne lévőket: $20 - 14 = \\mathbf{6}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Hiányzó kockák',
    },
    {
      id: 'teg4-e-7',
      question: `Hány darab egyforma **négyzet** van egy olyan téglatest lapjai között, amelynek méretei $2\\text{ cm}$, $2\\text{ cm}$ és $5\\text{ cm}$?`,
      options: ['$0$', '$2$', '$4$', '$6$'],
      correctAnswer: 1,
      explanation: `A $2\\text{ cm} \\times 2\\text{ cm}$-es két szemközti alaplap négyzet ($2$ db), a másik négy oldallap pedig $2\\text{ cm} \\times 5\\text{ cm}$-es téglalap.`,
      questionTypeBadge: 'Lapok alakja',
    },
    {
      id: 'teg4-e-8',
      question: `Hány $1\\text{ cm}$-es kiskockából építhető meg egy $2\\text{ cm}$ élű nagy **kocka**?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 2,
      explanation: `Az alsó rétegben $2 \\cdot 2 = 4$ kiskocka van, és $2$ réteg van egymáson, így összesen $4 \\cdot 2 = \\mathbf{8}$ kiskocka kell.`,
      questionTypeBadge: 'Kocka építése',
    },
    {
      id: 'teg4-e-9',
      question: `Egy téglatestnek hány pár **szemközti, egyforma** lapja van?`,
      options: ['$2$ pár', '$3$ pár', '$4$ pár', '$6$ pár'],
      correctAnswer: 1,
      explanation: `A téglatest $6$ lapja $3$ szemközti párt alkot (alsó–felső, elülső–hátsó, bal–jobb), mindegyik pár két lapja egyforma téglalap.`,
      questionTypeBadge: 'Téglatest lapjai',
    },
    {
      id: 'teg4-e-10',
      question: `Egy $3\\text{ cm}$ hosszú, $2\\text{ cm}$ széles és $2\\text{ cm}$ magas téglatest térfogata hány $1\\text{ cm}^3$-es kiskockával egyenlő?`,
      options: ['$7$', '$10$', '$12$', '$14$'],
      correctAnswer: 2,
      explanation: `Az alsó rétegben $3 \\cdot 2 = 6$ kiskocka van, és $2$ réteg magas, így $6 \\cdot 2 = \\mathbf{12}$ darab $1\\text{ cm}^3$-es kiskocka fér bele.`,
      questionTypeBadge: 'Térfogat kiskockával',
    },
  ],
  medium: [
    {
      id: 'teg4-m-1',
      question: `Az alábbi $4 \\times 3 \\times 2$-es dobozba már beleraktunk néhány kiskockát ($1$ rétegben $4 \\times 2$ kockát). Hány kiskocka **hiányzik még** ahhoz, hogy a doboz teljesen tele legyen?`,
      options: ['$8$', '$12$', '$16$', '$20$'],
      correctAnswer: 2,
      explanation: `A teljes dobozba $4 \\cdot 3 \\cdot 2 = 24$ kiskocka fér. A képen $4 \\cdot 2 = 8$ kiskocka már benne van, így még $24 - 8 = \\mathbf{16}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Doboz kiegészítése',
      figure: (
        <CuboidLayerCubesFigure
          cols={4}
          rows={3}
          layers={2}
          filledCols={4}
          filledRows={2}
          filledLayers={1}
          title="Hány kiskocka hiányzik még a telepakoláshoz?"
          footer="A doboz teljes mérete: 4 × 3 × 2."
          maxWidth={380}
        />
      ),
    },
    {
      id: 'teg4-m-2',
      question: `Hány $1\\text{ cm}$-es kiskockából áll egy $3\\text{ cm}$ élű tömör kocka?`,
      options: ['$9$', '$18$', '$27$', '$36$'],
      correctAnswer: 2,
      explanation: `Egy rétegben $3 \\cdot 3 = 9$ kiskocka van, és $3$ réteg magas, így összesen $9 \\cdot 3 = \\mathbf{27}$ kiskocka alkotja.`,
      questionTypeBadge: 'Kocka térfogata',
    },
    {
      id: 'teg4-m-3',
      question: `Egy téglatest alakú doboz aljára pontosan $15$ kiskocka fér egy rétegben. Ha összesen $60$ kiskocka fér bele, **hány réteg** magas a doboz?`,
      options: ['$3$ réteg', '$4$ réteg', '$5$ réteg', '$6$ réteg'],
      correctAnswer: 1,
      explanation: `Osszuk el az összes kockaszámot egy réteg kockaszámával: $60 : 15 = \\mathbf{4}$ réteg magas a doboz.`,
      questionTypeBadge: 'Rétegek száma',
    },
    {
      id: 'teg4-m-4',
      question: `Melyik méretű téglatestbe fér **több** $1\\text{ cm}$-es kiskocka: egy $4 \\times 3 \\times 3$-asba vagy egy $5 \\times 4 \\times 2$-esbe?`,
      options: [
        'A $4 \\times 3 \\times 3$-asba ($4$-gyel több)',
        'Az $5 \\times 4 \\times 2$-esbe ($4$-gyel több)',
        'Az $5 \\times 4 \\times 2$-esbe ($10$-zel több)',
        'Pontosan ugyanannyi fér mindkettőbe',
      ],
      correctAnswer: 1,
      explanation: `Számoljuk ki mindkettőt:
- $4 \\cdot 3 \\cdot 3 = 36$ kiskocka.
- $5 \\cdot 4 \\cdot 2 = 40$ kiskocka.
Tehát az **$5 \\times 4 \\times 2$-es** dobozba fér több ($40 > 36$).`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'teg4-m-5',
      question: `Egy kocka alakú díszdoboz egyik élének hossza $6\\text{ cm}$. Milyen hosszú a kocka **összes éle** együtt?`,
      options: ['$24\\text{ cm}$', '$36\\text{ cm}$', '$48\\text{ cm}$', '$72\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A kockának $12$ egyenlő hosszú éle van, ezért az összes él hossza $12 \\cdot 6 = \\mathbf{72\\text{ cm}}$.`,
      questionTypeBadge: 'Élhosszak összege',
      figure: (
        <CuboidDimensionsFigure
          mode="cube"
          cubeEdgeLabel="6 cm"
          title="6 cm élű kocka"
          footer="Hány éle van összesen egy kockának?"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'teg4-m-6',
      question: `Egy $5$ kocka hosszú, $4$ kocka széles és $3$ kocka magas dobozban az alsó $2$ réteg már teljesen tele van kiskockákkal. Hány kiskocka hiányzik még?`,
      options: ['$12$', '$20$', '$30$', '$40$'],
      correctAnswer: 1,
      explanation: `A legfelső $3.$ réteg üres még, és egy rétegbe pontosan $5 \\cdot 4 = \\mathbf{20}$ kiskocka fér, tehát $20$ kiskocka hiányzik.`,
      questionTypeBadge: 'Hiányzó réteg',
    },
    {
      id: 'teg4-m-7',
      question: `Egy téglatest egyik csúcsából kiinduló három különböző él hossza $7\\text{ cm}$, $5\\text{ cm}$ és $3\\text{ cm}$. Hány darab $3\\text{ cm}$-es éle van ennek a téglatestnek?`,
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 2,
      explanation: `A téglatestben minden élirányból pontosan **$4$** párhuzamos, egyenlő hosszú él van, tehát a $3\\text{ cm}$-es élekből is **$4$** darab van.`,
      questionTypeBadge: 'Téglatest élei',
    },
    {
      id: 'teg4-m-8',
      question: `Hány darab $1\\text{ cm}$-es kiskocka fér egy $8\\text{ cm}$ hosszú, $5\\text{ cm}$ széles és $2\\text{ cm}$ magas tolltartóba?`,
      options: ['$40$', '$60$', '$80$', '$100$'],
      correctAnswer: 2,
      explanation: `Az alsó rétegben $8 \\cdot 5 = 40$ kiskocka fér el, $2$ rétegben pedig $40 \\cdot 2 = \\mathbf{80}$ kiskocka.`,
      questionTypeBadge: 'Doboz kitöltése',
    },
    {
      id: 'teg4-m-9',
      question: `Egy dobozba $36$ kiskocka fér, és pontosan $3$ réteg magas. Hányféle téglalap alakú alapra ($\\text{hossz} \\times \\text{szélesség}$) épülhetett az egy réteg, ha az alsó réteg egyik oldala sem $1$ kocka hosszú?`,
      options: ['$1$-féle ($3 \\times 4$)', '$2$-féle ($2 \\times 6$ és $3 \\times 4$)', '$3$-féle', '$4$-féle'],
      correctAnswer: 1,
      explanation: `Egy rétegben $36 : 3 = 12$ kiskocka van. A $12$ szorzattá bontása úgy, hogy egyik tényező se legyen $1$: **$2 \\cdot 6$** és **$3 \\cdot 4$** (a $2 \\times 6$ és $6 \\times 2$ ugyanaz a téglalap elforgatva), tehát **$2$-féle**.`,
      questionTypeBadge: 'Szorzattá bontás',
    },
    {
      id: 'teg4-m-10',
      question: `Melyik állítás **HAMIS** a téglatestre?`,
      options: [
        'Minden szemközti lapja egyforma téglalap.',
        'Összesen $12$ éle van.',
        'Minden lapja biztosan négyzet.',
        'Összesen $8$ csúcsa van.',
      ],
      correctAnswer: 2,
      explanation: `Csak a kocka (a téglatest speciális esete) minden lapja négyzet; általános téglatestnek téglalap alakú lapjai vannak.`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'teg4-h-1',
      question: `Egy nagy kartondoboz belső méretei $12\\text{ cm} \\times 8\\text{ cm} \\times 6\\text{ cm}$. Hány darab **$2\\text{ cm}$ élű** fakocka fér bele?`,
      options: ['$24$', '$48$', '$72$', '$96$'],
      correctAnswer: 2,
      explanation: `Számoljuk ki, hány $2\\text{ cm}$-es kocka fér el az egyes irányokba:
- Hosszában: $12 : 2 = 6$ kocka.
- Széltében: $8 : 2 = 4$ kocka.
- Magasságban: $6 : 2 = 3$ réteg.
Összesen: $6 \\cdot 4 \\cdot 3 = \\mathbf{72}$ fakocka.`,
      questionTypeBadge: '2 cm-es kockák',
    },
    {
      id: 'teg4-h-2',
      question: `Egy $5 \\times 4 \\times 3$-as dobozban $2$ teljes réteg már megvan, és a $3.$ (legfelső) rétegbe is beraktunk már $7$ kiskockát. Hány kiskocka hiányzik még, hogy tele legyen?`,
      options: ['$13$', '$17$', '$20$', '$27$'],
      correctAnswer: 0,
      explanation: `A legfelső $3.$ rétegbe összesen $5 \\cdot 4 = 20$ kiskocka fér. Mivel $7$ már benne van ebben a rétegben, még $20 - 7 = \\mathbf{13}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Többlépéses kiegészítés',
    },
    {
      id: 'teg4-h-3',
      question: `Két egyforma dobozunk van. Mindkettőbe $36$ kiskocka fér. Az első dobozba beleraktuk a kockák felét, a másodikba pedig $10$ kockát. Mennyivel több kocka hiányzik a második dobozból, mint az elsőből?`,
      options: ['$6$-tal', '$8$-cal', '$10$-zel', '$18$-cal'],
      correctAnswer: 1,
      explanation: `Az első dobozból $36 - 18 = 18$ kocka hiányzik, a másodikból $36 - 10 = 26$ kocka hiányzik. Különbségük: $26 - 18 = \\mathbf{8}$ (vagy egyszerűen: a másodikban $18 - 10 = 8$-cal kevesebb van).`,
      questionTypeBadge: 'Összehasonlító szöveges',
    },
    {
      id: 'teg4-h-4',
      question: `Egy $4\\text{ cm}$ élű nagy kockát szétvágunk $1\\text{ cm}$ élű kiskockákra, majd a kiskockákat **egymás mellé egyetlen hosszú sorba** rakjuk az asztalon. Hány centiméter hosszú lesz a sor?`,
      options: ['$16\\text{ cm}$', '$32\\text{ cm}$', '$48\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A $4\\text{ cm}$ élű kockában egy rétegben $4 \\cdot 4 = 16$ kiskocka van, $4$ rétegben pedig $16 \\cdot 4 = 64$ darab $1\\text{ cm}$-es kiskocka. Egy sorba rakva ezek hossza $\\mathbf{64\\text{ cm}}$.`,
      questionTypeBadge: 'Kocka feldarabolása',
    },
    {
      id: 'teg4-h-5',
      question: `Egy téglatest alakú dobozba $3\\text{ cm}$ élű kockákat pakolunk. A doboz belső méretei $10\\text{ cm} \\times 7\\text{ cm} \\times 6\\text{ cm}$. Hány darab **$3\\text{ cm}$ élű** kocka fér el benne **egészben** (nem vágjuk szét a kockákat)?`,
      options: ['$8$', '$12$', '$14$', '$16$'],
      correctAnswer: 1,
      explanation: `Vizsgáljuk meg irányonként, hány teljes $3\\text{ cm}$-es kocka fér el:
- $10\\text{ cm}$ hosszba: $3$ kocka ($3 \\cdot 3 = 9\\text{ cm} \\le 10\\text{ cm}$, marad $1\\text{ cm}$ üres hely).
- $7\\text{ cm}$ szélességbe: $2$ kocka ($2 \\cdot 3 = 6\\text{ cm} \\le 7\\text{ cm}$, marad $1\\text{ cm}$ üres hely).
- $6\\text{ cm}$ magasságba: $2$ réteg ($2 \\cdot 3 = 6\\text{ cm}$).
Összesen $3 \\cdot 2 \\cdot 2 = \\mathbf{12}$ egész kocka fér bele.`,
      questionTypeBadge: 'Maradékos pakolás',
    },
    {
      id: 'teg4-h-6',
      question: `Egy dobozban egy sorba $6$ kocka fér, és az aljára $24$ kocka fér. A doboz magassága pedig pontosan akkora, mint a szélessége (hány sor van az alján). Hány kiskocka fér összesen a dobozba?`,
      options: ['$48$', '$72$', '$96$', '$144$'],
      correctAnswer: 2,
      explanation: `Ha az alján egy sorban $6$ kocka van és összesen $24$ kocka fér az aljára, akkor a szélessége $24 : 6 = 4$ kocka. Mivel a magassága is ennyi ($4$ réteg), összesen $24 \\cdot 4 = \\mathbf{96}$ kiskocka fér bele.`,
      questionTypeBadge: 'Szöveges rejtvény',
    },
    {
      id: 'teg4-h-7',
      question: `Egy téglatest egyik csúcsából kiinduló $3$ élének összege $15\\text{ cm}$. Mekkora a téglatest **összes ($12$) élének** az összege?`,
      options: ['$30\\text{ cm}$', '$45\\text{ cm}$', '$60\\text{ cm}$', '$90\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A téglatest minden élirányából $4$-$4$ egyenlő hosszú él van, ezért a $12$ él összege az egy csúcsból induló $3$ él összegének a $4$-szerese: $4 \\cdot 15 = \\mathbf{60\\text{ cm}}$.`,
      questionTypeBadge: 'Élhosszok összege',
    },
    {
      id: 'teg4-h-8',
      question: `Egy $3 \\times 3 \\times 3$-as nagy kocka építéséhez $27$ kiskocka kell. Anna összerakott egy olyan építményt, amelyben a $3 \\times 3$-as alsó réteg kész van, a $2.$ rétegben csak $5$ kocka van, a $3.$ rétegben pedig csak $2$ kocka. Hány kiskocka hiányzik még a teljes $3 \\times 3 \\times 3$-as kockához?`,
      options: ['$9$', '$10$', '$11$', '$12$'],
      correctAnswer: 2,
      explanation: `Anna már felhasznált $9 + 5 + 2 = 16$ kiskockát. A teljes $27$ kockás nagy kockához még $27 - 16 = \\mathbf{11}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Kocka befejezése',
    },
    {
      id: 'teg4-h-9',
      question: `Egy $4 \\times 3 \\times 2$-es doboz alsó rétegében (a két hosszabbik oldal mentén) körberaktuk a széleket kiskockákkal, de a közepét ($2 \\times 1$-es belső részt) és a felső réteget üresen hagytuk. Hány kiskocka hiányzik még a doboz telepakolásához?`,
      options: ['$10$', '$12$', '$14$', '$16$'],
      correctAnswer: 2,
      explanation: `A teljes dobozba $4 \\cdot 3 \\cdot 2 = 24$ kiskocka fér. Az alsó rétegbe $12$ férne, de a $2 \\times 1 = 2$ középső hely üres maradt, így csak $12 - 2 = 10$ kocka van a dobozban. Még $24 - 10 = \\mathbf{14}$ kiskocka hiányzik.`,
      questionTypeBadge: 'Logikai pakolás',
    },
    {
      id: 'teg4-h-10',
      question: `Peti $24$ darab $1\\text{ cm}$-es kiskockából különböző **tömör téglatesteket** épít (mindegyiknél elhasználja mind a $24$ kockát). Ha csak az számít különbözőnek, amiben az élek méretei különböznek (pl. $2 \\times 3 \\times 4$ és $4 \\times 3 \\times 2$ ugyanaz), **hányféle** téglatestet tud építeni úgy, hogy minden él legalább $2\\text{ cm}$ legyen?`,
      options: ['$1$-féle', '$2$-féle', '$3$-féle', '$4$-féle'],
      correctAnswer: 1,
      explanation: `Keressük a $24$ három, legalább $2$-es egész szám szorzatára bontásait ($a \\le b \\le c$, $a \\ge 2$):
1. $2 \\cdot 2 \\cdot 6 = 24$,
2. $2 \\cdot 3 \\cdot 4 = 24$.
(Ha $a \\ge 3$, akkor $3 \\cdot 3 \\cdot 3 = 27 > 24$, tehát nincs több!) Összesen **$2$-féle** ilyen téglatest van.`,
      questionTypeBadge: 'Téglatestek száma',
    },
  ],
  cheatSheets: [
    {
      title: 'A téglatest és a kocka tulajdonságai',
      items: [
        'Mindkettőnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van.',
        '**Kocka:** minden éle egyenlő, mind a $6$ lapja egyforma négyzet.',
        '**Téglatest:** $3$ pár szemközti, egyforma téglalap lapja van ($4$-$4$ egyforma él).',
      ],
    },
    {
      title: 'Hány kiskocka fér a dobozba?',
      items: [
        '**1. lépés (alsó réteg):** hossz $\\times$ szélesség.',
        '**2. lépés (összes kocka):** (alsó réteg) $\\times$ (rétegek száma).',
        '**Hiányzó kockák:** (teljes doboz) $-$ (már benne lévő kockák).',
      ],
    },
    {
      title: 'Nagyobb vagy maradékos kockák dobozban',
      items: [
        'Ha $2\\text{ cm}$-es vagy $3\\text{ cm}$-es kockát pakolsz, **irányonként külön-külön** oszd el a doboz méretét a kocka élével!',
        'Csak az egész darabszámokat szorozd össze (maradék helyre nem fér fél kocka!).',
      ],
    },
  ],
};
