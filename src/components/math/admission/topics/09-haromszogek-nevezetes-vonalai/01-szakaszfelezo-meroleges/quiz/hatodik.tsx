import type { PracticeQuizSet } from '../../../../types';
import {
  BisectorCandidateLinesFigure,
  PerpBisectorConstructionFigure,
  PerpBisectorDefinitionFigure,
} from '../figures';

/**
 * 9.1 Szakaszfelező merőleges – 6. osztályos kvíz ('6-osztaly').
 */
export const felezoMerolegesQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'szfm6-e-1',
      question: `Melyik két feltételnek kell **egyszerre** teljesülnie ahhoz, hogy az $f$ egyenes az $AB$ szakasz **felezőmerőlegese** legyen?`,
      options: [
        'Áthaladjon az $A$ végponton, és $90^\\circ$-os szöget zárjon be az $AB$ szakasszal.',
        'Áthaladjon az $AB$ szakasz $F$ felezőpontján, és merőleges legyen az $AB$ szakaszra.',
        'Párhuzamos legyen az $AB$ szakasszal, és ugyanolyan hosszú legyen, mint $AB$.',
        'Áthaladjon az $AB$ szakasz $F$ felezőpontján, és $45^\\circ$-os szöget zárjon be vele.',
      ],
      correctAnswer: 1,
      explanation: `A szakaszfelező merőleges **felezi** a szakaszt ($AF = FB$) **és merőleges** rá ($90^\\circ$-os szöget zár be vele).`,
      questionTypeBadge: 'Definíció',
    },
    {
      id: 'szfm6-e-2',
      question: `Az $AB$ szakasz hossza $14\\text{ cm}$. Felezőmerőlegese az $F$ pontban metszi a szakaszt. Mekkora az $AF$ szakasz hossza?`,
      options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $F$ pont felezi az $AB$ szakaszt, ezért $AF = \\frac{14}{2} = \\mathbf{7\\text{ cm}}$.`,
      questionTypeBadge: 'Szakasz felezése',
    },
    {
      id: 'szfm6-e-3',
      question: `A $P$ pont rajta van az $AB$ szakasz felezőmerőlegesén. Ha $PA = 9\\text{ cm}$, mekkora a $PB$ távolság?`,
      options: ['$4{,}5\\text{ cm}$', '$9\\text{ cm}$', '$18\\text{ cm}$', 'Nem határozható meg'],
      correctAnswer: 1,
      explanation: `A szakaszfelező merőleges minden pontja egyenlő távolságra van a szakasz két végpontjától, így $PB = PA = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Alaptulajdonság',
      figure: (
        <PerpBisectorDefinitionFigure
          paLabel="9 cm"
          pbLabel="?"
          title="P az AB szakasz felezőmerőlegesén"
          footer="Adott: PA = 9 cm. Mekkora a PB szakasz hossza?"
          ariaLabel="AB szakasz felezőmerőlegese P ponttal, PA = 9 cm és PB = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'szfm6-e-4',
      question: `Az alábbi ábrán az $F$ pont felezi az $AB$ szakaszt. Melyik egyenes ($e, f, g$ vagy $h$) az $AB$ szakasz **felezőmerőlegese**?`,
      options: ['Az $e$ egyenes', 'Az $f$ egyenes', 'A $g$ egyenes', 'A $h$ egyenes'],
      correctAnswer: 2,
      explanation: `Az $e$ és a $h$ egyenes nem az $F$ felezőponton megy át, az $f$ egyenes átmegy $F$-en, de ferde (nem merőleges). Egyedül a **$g$ egyenes** halad át az $F$ felezőponton és merőleges $AB$-re.`,
      questionTypeBadge: 'Felismerés ábrán',
      figure: <BisectorCandidateLinesFigure maxWidth={380} />,
    },
    {
      id: 'szfm6-e-5',
      question: `Mekkora szöget zár be az $AB$ szakasz felezőmerőlegese az $AB$ szakasszal?`,
      options: ['$30^\\circ$-os szöget', '$45^\\circ$-os szöget', '$60^\\circ$-os szöget', '$90^\\circ$-os szöget'],
      correctAnswer: 3,
      explanation: `A szakaszfelező **merőleges** nevében is benne van, hogy derékszöget, vagyis **$90^\\circ$-os** szöget zár be a szakasszal.`,
      questionTypeBadge: 'Merőlegesség',
      figure: (
        <PerpBisectorDefinitionFigure
          showPointP={false}
          showRightAngle={false}
          title="Milyen szöget zár be f az AB szakasszal?"
          footer="Az f egyenes merőlegesen felezi az AB szakaszt."
          ariaLabel="AB szakasz és az f felezőmerőleges derékszögjelölés nélkül"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szfm6-e-6',
      question: `Egy $8\\text{ cm}$-es $AB$ szakasz felezőmerőlegesét szerkesztjük körzővel és vonalzóval. Mekkora körzőnyílást célszerű választani az $A$ és $B$ pontokból rajzolt körívekhez?`,
      options: ['$2\\text{ cm}$-t', '$3\\text{ cm}$-t', '$4\\text{ cm}$-t', '$6\\text{ cm}$-t'],
      correctAnswer: 3,
      explanation: `A körzőnyílásnak **nagyobbnak** kell lennie az $AB$ szakasz felénél ($\\frac{8}{2} = 4\\text{ cm}$), hogy a két ív két különböző pontban messe egymást. A lehetőségek közül csak a **$6\\text{ cm}$** nagyobb $4\\text{ cm}$-nél.`,
      questionTypeBadge: 'Szerkesztés',
    },
    {
      id: 'szfm6-e-7',
      question: `Az $AB$ szakasz felezőmerőlegese az $F$ pontban metszi a szakaszt. Ha $FB = 4{,}2\\text{ cm}$, mekkora az egész $AB$ szakasz hossza?`,
      options: ['$2{,}1\\text{ cm}$', '$4{,}2\\text{ cm}$', '$8{,}4\\text{ cm}$', '$12{,}6\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $F$ felezi az $AB$ szakaszt, $AF = FB = 4{,}2\\text{ cm}$, ezért $AB = 2 \\cdot 4{,}2 = \\mathbf{8{,}4\\text{ cm}}$.`,
      questionTypeBadge: 'Szakasz hossza',
    },
    {
      id: 'szfm6-e-8',
      question: `Hány felezőmerőlegese van egy adott $AB$ szakasznak a síkon?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Egy szakasznak pontosan **egy** felezőpontja van, és azon az egy ponton keresztül pontosan **egy** merőleges egyenes húzható rá a síkon.`,
      questionTypeBadge: 'Egyértelműség',
    },
    {
      id: 'szfm6-e-9',
      question: `Az alábbi szerkesztési ábrán látható $M_1$ és $M_2$ pontokat az $A$-ból és $B$-ből ugyanakkora körzőnyílással húzott körívek metszéspontja adja. Mi igaz az $M_1A$ és $M_1B$ távolságokra?`,
      options: [
        '$M_1A$ kétszerese $M_1B$-nek',
        '$M_1A = M_1B$',
        '$M_1A + M_1B = AB$',
        '$M_1A$ mindig kisebb, mint $M_1B$',
      ],
      correctAnswer: 1,
      explanation: `Mindkét körívet **ugyanakkora** sugárral ($r$) húztuk $A$-ból és $B$-ből, ezért $M_1A = r$ és $M_1B = r$, vagyis **$M_1A = M_1B$**.`,
      questionTypeBadge: 'Szerkesztés megértése',
      figure: (
        <PerpBisectorConstructionFigure
          showBisectorLine={false}
          radiusLabel="r"
          title="Körívek metszéspontjai: M₁ és M₂"
          footer="Mindkét körív sugara ugyanakkora (r > AB/2)."
          ariaLabel="Körívek A és B középponttal, metszéspontjaik M1 és M2"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'szfm6-e-10',
      question: `A $P$ pont rajta van az $AB$ szakasz felezőmerőlegesén ($P \\notin AB$). Milyen típusú háromszög biztosan a $PAB$ háromszög?`,
      options: ['Három különböző oldalú', 'Egyenlő szárú', 'Tompaszögű', 'Derékszögű'],
      correctAnswer: 1,
      explanation: `Mivel $PA = PB$, a $PAB$ háromszögnek legalább két egyenlő oldala van, tehát biztosan **egyenlő szárú** háromszög.`,
      questionTypeBadge: 'Háromszög fajtája',
    },
  ],
  medium: [
    {
      id: 'szfm6-m-1',
      question: `Az $AB$ szakasz hossza $9\\text{ cm}$. A szakasz felezőmerőlegesén van egy $P$ pont, amelyre $PA = 6{,}5\\text{ cm}$. Mekkora a $PAB$ háromszög kerülete?`,
      options: ['$15{,}5\\text{ cm}$', '$22\\text{ cm}$', '$24{,}5\\text{ cm}$', '$19{,}5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $P$ a felezőmerőlegesen van, $PB = PA = 6{,}5\\text{ cm}$. A kerület: $9 + 6{,}5 + 6{,}5 = \\mathbf{22\\text{ cm}}$.`,
      questionTypeBadge: 'Kerületszámítás',
    },
    {
      id: 'szfm6-m-2',
      question: `Egy $P$ pont rajta van az $AB$ szakasz felezőmerőlegesén, az $F$ pont pedig az $AB$ felezőpontja. Ha $\\sphericalangle PAF = 58^\\circ$, mekkora az $\\sphericalangle APF$ szög?`,
      options: ['$29^\\circ$', '$32^\\circ$', '$58^\\circ$', '$122^\\circ$'],
      correctAnswer: 1,
      explanation: `A $PFA$ háromszög $F$-nél derékszögű ($90^\\circ$), így $\\sphericalangle APF = 180^\\circ - 90^\\circ - 58^\\circ = \\mathbf{32^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'szfm6-m-3',
      question: `A $PAB$ háromszög kerülete $26\\text{ cm}$, és a $P$ pont rajta van az $AB$ szakasz felezőmerőlegesén. Ha $AB = 10\\text{ cm}$, mekkora a $PA$ szakasz hossza?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $PA = PB$, a két egyenlő szár összege $26 - 10 = 16\\text{ cm}$, így $PA = 16 : 2 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Visszafelé számítás',
      figure: (
        <PerpBisectorDefinitionFigure
          leftHalfLabel="5 cm"
          rightHalfLabel="5 cm"
          paLabel="?"
          pbLabel="?"
          title="Adott: AB = 10 cm, kerület = 26 cm"
          footer="P rajta van az AB szakasz felezőmerőlegesén. Mekkora PA?"
          ariaLabel="AB = 10 cm, F felezőpont, P pont PA = ? távolságra"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'szfm6-m-4',
      question: `Melyik állítás **HAMIS** az $AB$ szakasz $f$ felezőmerőlegesére vonatkozóan?`,
      options: [
        'Az $f$ egyenes az $AB$ szakasz szimmetriatengelye.',
        'Az $f$ egyenes bármely $P$ pontjára $PA = PB$.',
        'Ha $Q \\notin f$, akkor is lehetséges, hogy $QA = QB$.',
        'Az $f$ egyenes $90^\\circ$-os szögben metszi az $AB$ szakaszt.',
      ],
      correctAnswer: 2,
      explanation: `Csak a felezőmerőleges pontjai vannak egyenlő távolságra $A$-tól és $B$-től! Ha $Q$ nincs rajta $f$-en, akkor biztosan $QA \\neq QB$.`,
      questionTypeBadge: 'Igaz–hamis',
    },
    {
      id: 'szfm6-m-5',
      question: `Az $AB$ szakasz felezőmerőlegesét $r = 5\\text{ cm}$-es körzőnyílással próbáljuk megszerkeszteni, de a két körív **egyetlen pontban** érinti csak egymást. Mekkora az $AB$ szakasz hossza?`,
      options: ['$2{,}5\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Két kör pontosan akkor érinti egymást egy pontban kívülről, ha középpontjaik távolsága a két sugár összege: $AB = r + r = 5 + 5 = \\mathbf{10\\text{ cm}}$. (Ezért kell mindig $r > \\frac{AB}{2}$-t választani!)`,
      questionTypeBadge: 'Szerkesztési feltétel',
    },
    {
      id: 'szfm6-m-6',
      question: `Az $AB$ szakasz felezőmerőlegesén lévő $P$ pontra igaz, hogy $\\sphericalangle APF = 27^\\circ$ (ahol $F$ az $AB$ felezőpontja). Mekkora az $\\sphericalangle APB$ szög?`,
      options: ['$27^\\circ$', '$54^\\circ$', '$63^\\circ$', '$126^\\circ$'],
      correctAnswer: 1,
      explanation: `A $PF$ felezőmerőleges szimmetriatengelye a $PAB$ egyenlő szárú háromszögnek, így felezi az $\\sphericalangle APB$ szöget: $\\sphericalangle APB = 2 \\cdot 27^\\circ = \\mathbf{54^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás szimmetriával',
    },
    {
      id: 'szfm6-m-7',
      question: `Egy $ABC$ háromszögben a $BC$ oldal felezőmerőlegese az $E$ pontban metszi az $AC$ oldalt. Ha $EA = 4\\text{ cm}$ és $EB = 7\\text{ cm}$, mekkora az $AC$ oldal hossza?`,
      options: ['$7\\text{ cm}$', '$10\\text{ cm}$', '$11\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $E$ a $BC$ oldal felezőmerőlegesén van, $EC = EB = 7\\text{ cm}$. Mivel $E$ az $AC$ oldalon fekszik, $AC = EA + EC = 4 + 7 = \\mathbf{11\\text{ cm}}$.`,
      questionTypeBadge: 'Háromszögben alkalmazás',
    },
    {
      id: 'szfm6-m-8',
      question: `Hányszor kell egy szakaszfelező merőlegest megszerkesztenünk ahhoz, hogy egy $16\\text{ cm}$-es szakaszból egy pontosan **$4\\text{ cm}$-es** részt jelöljünk ki mérés nélkül?`,
      options: ['Egyszer', 'Kétszer', 'Háromszor', 'Négyszer'],
      correctAnswer: 1,
      explanation: `Az első felezőmerőleges két $8\\text{ cm}$-es félre osztja a szakaszt; az egyik $8\\text{ cm}$-es fél felezőmerőlegese pedig két **$4\\text{ cm}$-es** részre osztja azt — tehát **kétszer**!`,
      questionTypeBadge: 'Szerkesztési stratégia',
    },
    {
      id: 'szfm6-m-9',
      question: `Az $AB$ szakasz felezőmerőlegese az $F$ pontban metszi $AB$-t. A felezőmerőlegesen lévő $P$ pontra igaz, hogy $\\sphericalangle APB = 90^\\circ$. Mekkora az $\\sphericalangle PAB$ szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $PA = PB$, a $PAB$ háromszög egyenlő szárú, az alapja $AB$. Így $\\sphericalangle PAB = \\sphericalangle PBA = \\frac{180^\\circ - 90^\\circ}{2} = \\mathbf{45^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'szfm6-m-10',
      question: `Az $AB$ szakasz hossza $11\\text{ cm}$, az $f$ egyenes pedig a felezőmerőlegese. A sík egy $Q$ pontjára igaz, hogy $QA = 6\\text{ cm}$ és $QB = 7\\text{ cm}$. Rajta van-e $Q$ az $f$ egyenesen?`,
      options: [
        'Igen, mert $6 + 7 > 11$.',
        'Igen, mert $Q$ közel van $A$-hoz és $B$-hez is.',
        'Nem, mert $QA \\neq QB$.',
        'Nem dönthető el az adatokból.',
      ],
      correctAnswer: 2,
      explanation: `A felezőmerőleges minden pontjára $PA = PB$ teljesül. Mivel $QA = 6\\text{ cm} \\neq 7\\text{ cm} = QB$, a $Q$ pont **nincs rajta** az $f$ egyenesen.`,
      questionTypeBadge: 'Döntés tulajdonsággal',
    },
  ],
  hard: [
    {
      id: 'szfm6-h-1',
      question: `Egy $ABC$ háromszögben az $AB$ oldal felezőmerőlegese az $M$ pontban metszi a $BC$ oldalt. Tudjuk, hogy az $AMC$ háromszög kerülete $17\\text{ cm}$, és $AC = 6\\text{ cm}$. Mekkora a $BC$ oldal hossza?`,
      options: ['$8\\text{ cm}$', '$11\\text{ cm}$', '$12\\text{ cm}$', '$23\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $M$ az $AB$ oldal felezőmerőlegesén van, $MA = MB$. Így az $AMC$ háromszög kerülete: $AC + CM + MA = AC + CM + MB = AC + BC = 17\\text{ cm}$. Mivel $AC = 6\\text{ cm}$, ezért $BC = 17 - 6 = \\mathbf{11\\text{ cm}}$.`,
      questionTypeBadge: 'Kerületátvitel',
    },
    {
      id: 'szfm6-h-2',
      question: `Egy $PQ$ szakasz hossza $15\\text{ cm}$. Szerkesszük meg a felezőmerőlegesét ($F$ felezőpont), majd az $FQ$ szakasz felezőmerőlegesét ($G$ felezőpont). Mekkora a $PG$ szakasz hossza?`,
      options: ['$3{,}75\\text{ cm}$', '$7{,}5\\text{ cm}$', '$10\\text{ cm}$', '$11{,}25\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `$PF = FQ = \\frac{15}{2} = 7{,}5\\text{ cm}$. A $G$ pont felezi az $FQ$ szakaszt, így $FG = \\frac{7{,}5}{2} = 3{,}75\\text{ cm}$. Tehát $PG = PF + FG = 7{,}5 + 3{,}75 = \\mathbf{11{,}25\\text{ cm}}$.`,
      questionTypeBadge: 'Többszöri felezés',
    },
    {
      id: 'szfm6-h-3',
      question: `Az $AB$ szakasz felezőmerőlegesén két pontot veszünk fel, $P$-t (a szakasz fölött) és $Q$-t (a szakasz alatt). Tudjuk, hogy $PA = 8\\text{ cm}$ és $QA = 5\\text{ cm}$. Mekkora a $PAQB$ négyszög kerülete?`,
      options: ['$13\\text{ cm}$', '$21\\text{ cm}$', '$26\\text{ cm}$', '$32\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $P$ és $Q$ is az $AB$ felezőmerőlegesén van, $PB = PA = 8\\text{ cm}$ és $QB = QA = 5\\text{ cm}$. A négyszög oldalai $PA, PB, QB, QA$, így a kerülete $8 + 8 + 5 + 5 = \\mathbf{26\\text{ cm}}$.`,
      questionTypeBadge: 'Deltoid és kerület',
    },
    {
      id: 'szfm6-h-4',
      question: `Az $AB$ szakasz felezőmerőlegese az $f$ egyenes. Ha egy $P \\in f$ pontra igaz, hogy $\\sphericalangle PAB = 2 \\cdot \\sphericalangle APF$ (ahol $F$ az $AB$ felezőpontja), mekkora az $\\sphericalangle APB$ szög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `A $PFA$ derékszögű háromszögben $\\sphericalangle PAB + \\sphericalangle APF = 90^\\circ$. Ha $\\sphericalangle APF = x$, akkor $\\sphericalangle PAB = 2x$, tehát $2x + x = 90^\\circ \\implies x = 30^\\circ$. Mivel $PF$ felezi a szárszöget, $\\sphericalangle APB = 2 \\cdot 30^\\circ = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Egyenlet szögekkel',
    },
    {
      id: 'szfm6-h-5',
      question: `Egy egyenesen ebben a sorrendben fekszenek az $A, B, C$ pontok, ahol $AB = 6\\text{ cm}$ és $BC = 10\\text{ cm}$. Mekkora a távolság az $AB$ szakasz felezőmerőlegese és a $BC$ szakasz felezőmerőlegese között?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mindkét felezőmerőleges merőleges ugyanarra az egyenesre, tehát párhuzamosak egymással. A távolságuk az $AB$ és $BC$ felezőpontjainak távolsága: $\\frac{AB}{2} + \\frac{BC}{2} = 3 + 5 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Párhuzamos felezőmerőlegesek',
    },
    {
      id: 'szfm6-h-6',
      question: `Az $ABC$ háromszögben $AB = AC$, és a $BC$ oldal felezőmerőlegese átmegy az $A$ csúcson. Ha $\\sphericalangle ABC = 67^\\circ$, mekkora szögben metszi az $AB$ felezőmerőlegese az $AB$ oldalt? (Vigyázz a kérdésre!)`,
      options: ['$23^\\circ$', '$46^\\circ$', '$67^\\circ$', '$90^\\circ$'],
      correctAnswer: 3,
      explanation: `Figyelj a kérdésre! Bármely szakasz felezőmerőlegese **mindig $90^\\circ$-os szögben** metszi az adott oldalt, függetlenül a háromszög többi szögétől!`,
      questionTypeBadge: 'Beugratós kérdés',
    },
    {
      id: 'szfm6-h-7',
      question: `Az $AB$ szakasz felezőmerőlegesén felvesszük a $P$ pontot úgy, hogy a $PAB$ háromszög **szabályos** legyen ($AB = 7\\text{ cm}$). Hányszor nagyobb a $PAB$ háromszög kerülete az $AF$ szakasznál (ahol $F$ az $AB$ felezőpontja)?`,
      options: ['$3$-szor', '$4$-szer', '$6$-szor', '$7$-szer'],
      correctAnswer: 2,
      explanation: `Ha $PAB$ szabályos, akkor $PA = PB = AB = 7\\text{ cm}$, a kerülete $3 \\cdot 7 = 21\\text{ cm}$. Az $AF$ szakasz az $AB$ fele ($3{,}5\\text{ cm}$), tehát $\\frac{21}{3{,}5} = \\mathbf{6}$-szor nagyobb!`,
      questionTypeBadge: 'Arányosítás',
    },
    {
      id: 'szfm6-h-8',
      question: `Egy téglalap két szomszédos oldala $6\\text{ cm}$ és $10\\text{ cm}$. A hosszabb oldal felezőmerőlegese két egybevágó kisebb téglalapra vágja a téglalapot. Mekkora az **egyik** kisebb téglalap kerülete?`,
      options: ['$16\\text{ cm}$', '$22\\text{ cm}$', '$26\\text{ cm}$', '$32\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $10\\text{ cm}$-es oldal felezőmerőlegese felezi a hosszabb oldalt ($5\\text{ cm}$), a másik oldala $6\\text{ cm}$ marad. Egy kisebb téglalap kerülete: $2 \\cdot (5 + 6) = \\mathbf{22\\text{ cm}}$.`,
      questionTypeBadge: 'Téglalap felosztása',
    },
    {
      id: 'szfm6-h-9',
      question: `Egy $ABC$ háromszögben a $BC$ oldal felezőmerőlegese az $AC$ oldalt a $D$ pontban metszi. Ha $AD = 5\\text{ cm}$, $DC = 8\\text{ cm}$ és $AB = 9\\text{ cm}$, mekkora az $ABD$ háromszög kerülete?`,
      options: ['$18\\text{ cm}$', '$22\\text{ cm}$', '$24\\text{ cm}$', '$27\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $D$ a $BC$ felezőmerőlegesén van, $BD = DC = 8\\text{ cm}$. Az $ABD$ háromszög kerülete: $AB + AD + BD = 9 + 5 + 8 = \\mathbf{22\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület felezőmerőlegessel',
    },
    {
      id: 'szfm6-h-10',
      question: `Az $AB$ szakasz hossza $12\\text{ cm}$, felezőmerőlegese az $F$ pontban metszi $AB$-t. Hány olyan $P$ pont van az $AB$ szakasz felezőmerőlegesén, amelyre a $PAB$ háromszögben $PA = 6\\text{ cm}$?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 0,
      explanation: `Az $F$ pont $6\\text{ cm}$-re van $A$-tól és $B$-től ($FA = FB = 6\\text{ cm}$), de az $F, A, B$ pontok egy egyenesre esnek, így **nem alkotnak háromszöget**! A felezőmerőleges bármely más $P \\neq F$ pontjára a $PFA$ derékszögű háromszögben a ferde $PA$ oldal hosszabb, mint a $6\\text{ cm}$-es $FA$ szakasz ($PA > 6\\text{ cm}$), tehát **$0$** ilyen pont van!`,
      questionTypeBadge: 'Gondolkodtató',
    },
  ],
  cheatSheets: [
    {
      title: 'Szakaszfelező merőleges fogalma és tulajdonsága',
      items: [
        'Az $AB$ szakasz $f$ felezőmerőlegese **felezi** a szakaszt ($AF = FB$) és **merőleges** rá ($f \\perp AB$).',
        '**Fő tulajdonság:** az $f$ egyenes minden $P$ pontjára $PA = PB$ (így $PAB$ egyenlő szárú).',
        'A felezőmerőleges az $AB$ szakasz **szimmetriatengelye**.',
      ],
    },
    {
      title: 'Szerkesztés körzővel és vonalzóval',
      items: [
        '1. Vegyél fel az $AB$ felénél **nagyobb** körzőnyílást ($r > \\frac{AB}{2}$).',
        '2. Rajzolj köríveket $A$-ból és $B$-ből is **ugyanazzal** a sugárral ($M_1, M_2$ metszéspontok).',
        '3. Kösd össze $M_1$-et és $M_2$-t vonalzóval.',
      ],
    },
    {
      title: 'Számítási tippek',
      items: [
        '**Kerületátvitel:** ha $M$ rajta van $BC$ felezőmerőlegesén, akkor $MB = MC$!',
        '**Derékszögű rész-háromszög:** $\\sphericalangle PFA = 90^\\circ$, így $\\sphericalangle PAF + \\sphericalangle APF = 90^\\circ$.',
      ],
    },
  ],
};
