import type { PracticeQuizSet } from '../../../../types';
import { LineGraphFigure, MappingDiagramFigure, TableCardFigure } from '../figures';

/**
 * 6.4 Hozzárendelések, táblázatok, grafikonok – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Témakörök: f(x) jelölés, függvényérték és f(x) = b egyenlet, pont illeszkedése, táblázatból szabály,
 * szakaszos idő–út grafikon (megállás, szakaszonkénti sebesség, visszaút, átlagsebesség), két utazó találkozása.
 */
export const grafikonokQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'graf8-e-1',
      question: `Mennyi az $f(x) = 2x + 3$ függvény értéke az $x = 4$ helyen?`,
      options: ['$7$', '$9$', '$11$', '$14$'],
      correctAnswer: 2,
      explanation: `Behelyettesítünk $x = 4$-et: $f(4) = 2 \\cdot 4 + 3 = 8 + 3 = 11$.`,
      questionTypeBadge: 'Függvényérték',
    },
    {
      id: 'graf8-e-2',
      question: `Az ábrán az $f(x) = 3x - 4$ szabálygép látható. Milyen szám kerül a kérdőjel helyére ($f(5)$ értéke)?`,
      options: ['$11$', '$12$', '$15$', '$19$'],
      correctAnswer: 0,
      explanation: `$f(5) = 3 \\cdot 5 - 4 = 15 - 4 = 11$.`,
      questionTypeBadge: 'Nyíldiagram',
      figure: (
        <MappingDiagramFigure
          title="Függvénygép: mennyi f(5)?"
          inputHeader="x"
          outputHeader="f(x)"
          ruleLabel={'f(x) = 3x − 4'}
          pairs={[
            { input: '−1', output: '−7' },
            { input: '2', output: '2' },
            { input: '5', output: '?' },
          ]}
          ariaLabel="Függvénygép nyíldiagram egy hiányzó kimeneti értékkel"
        />
      ),
    },
    {
      id: 'graf8-e-3',
      question: `Mennyi a $g(x) = x^2$ hozzárendelés értéke $x = -3$ esetén?`,
      options: ['$-9$', '$-6$', '$6$', '$9$'],
      correctAnswer: 3,
      explanation: `Negatív szám négyzetre emelésénél zárójelbe tesszük: $g(-3) = (-3)^2 = (-3) \\cdot (-3) = 9$.`,
      questionTypeBadge: 'Függvényérték',
    },
    {
      id: 'graf8-e-4',
      question: `Adott az $f(x) = 4x - 5$ szabály. Melyik $x$ értékre teljesül, hogy $f(x) = 19$?`,
      options: ['$x = 4$', '$x = 6$', '$x = 8$', '$x = 71$'],
      correctAnswer: 1,
      explanation: `Egyenletet írunk fel: $4x - 5 = 19 \\implies 4x = 24 \\implies x = 6$.`,
      questionTypeBadge: 'Egyenlet függvénnyel',
    },
    {
      id: 'graf8-e-5',
      question: `Melyik pont van rajta az $f(x) = 2x - 1$ hozzárendelés grafikonján?`,
      options: ['$P(1;\\ 3)$', '$Q(3;\\ 5)$', '$R(2;\\ 4)$', '$S(0;\\ 1)$'],
      correctAnswer: 1,
      explanation: `Helyettesítsük be az $x$-koordinátát: $f(3) = 2 \\cdot 3 - 1 = 5$, tehát a $Q(3;\\ 5)$ pont rajta van.`,
      questionTypeBadge: 'Pont illeszkedése',
    },
    {
      id: 'graf8-e-6',
      question: `Egy táblázatban minden bemenethez az **ellentettjénél $5$-tel nagyobb** számot rendelünk. Melyik képlet írja le ezt a szabályt?`,
      options: ['$f(x) = x + 5$', '$f(x) = -x + 5$', '$f(x) = 5x$', '$f(x) = x - 5$'],
      correctAnswer: 1,
      explanation: `Az $x$ ellentettje $-x$, ennél $5$-tel nagyobb a $-x + 5$.`,
      questionTypeBadge: 'Szabály felírása',
    },
    {
      id: 'graf8-e-7',
      question: `Az alábbi táblázat az $f(x) = 2x + 1$ hozzárendelés értékeit tartalmazza. Melyik szám hiányzik a kérdőjel helyéről?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `Behelyettesítve $x = 4$-et: $f(4) = 2 \\cdot 4 + 1 = 9$.`,
      questionTypeBadge: 'Értéktáblázat',
      figure: (
        <TableCardFigure
          title="Hiányzó függvényérték a táblázatban"
          topLabel="x"
          bottomLabel="f(x)"
          columns={[
            { top: '−2', bottom: '−3' },
            { top: '0', bottom: '1' },
            { top: '2', bottom: '5' },
            { top: '4', bottom: '?' },
          ]}
          ariaLabel="Értéktáblázat egy hiányzó függvényértékkel"
        />
      ),
    },
    {
      id: 'graf8-e-8',
      question: `Egy kiránduló idő–távolság grafikonján a vonal $11:00$-tól $13:00$-ig egyenesen lefelé tart a $0\\text{ km}$-ig. Mit tett a kiránduló ebben a két órában?`,
      options: [
        'Megállt pihenni két órára',
        'Gyorsabban távolodott az otthonától',
        'Hazafelé haladt, és $13:00$-ra ért vissza a kiindulópontra',
        'Két kilométerrel messzebbre ment',
      ],
      correctAnswer: 2,
      explanation: `A $0\\text{ km}$-hez tartó süllyedő szakasz azt jelenti, hogy a kiindulási ponttól (otthontól) mért távolsága csökkent, vagyis hazaért.`,
      questionTypeBadge: 'Idő–út grafikon',
    },
    {
      id: 'graf8-e-9',
      question: `Egy gyalogos $2$ óra alatt $10\\text{ km}$-t tesz meg állandó sebességgel. Mekkora a sebessége ebben a szakaszban?`,
      options: ['$5\\text{ km/h}$', '$8\\text{ km/h}$', '$12\\text{ km/h}$', '$20\\text{ km/h}$'],
      correctAnswer: 0,
      explanation: `A sebesség az út és az idő hányadosa: $v = \\frac{10\\text{ km}}{2\\text{ óra}} = 5\\text{ km/h}$.`,
      questionTypeBadge: 'Szakaszonkénti sebesség',
    },
    {
      id: 'graf8-e-10',
      question: `Mit jelöl két utazó közös idő–távolság grafikonján a két görbe **metszéspontja**?`,
      options: [
        'Az egyik utazó megállásának kezdetét',
        'A két utazó indulási sebességének különbségét',
        'Azt az időpontot és helyet, amikor és ahol találkoznak',
        'A teljes túra végpontját',
      ],
      correctAnswer: 2,
      explanation: `A metszéspontban mindkét görbének ugyanaz az idő- és távolságkoordinátája, tehát egyszerre vannak ugyanazon a helyen.`,
      questionTypeBadge: 'Találkozás grafikonon',
    },
  ],
  medium: [
    {
      id: 'graf8-m-1',
      question: `Az alábbi idő–út grafikon egy kerékpáros túráját mutatja. Mekkora volt a kerékpáros sebessége $9:30$ és $11:30$ között?`,
      options: ['$12\\text{ km/h}$', '$15\\text{ km/h}$', '$18\\text{ km/h}$', '$21\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `$9:30$-kor $12\\text{ km}$-re, $11:30$-kor $42\\text{ km}$-re volt. A $2$ óra alatt megtett út $42 - 12 = 30\\text{ km}$, így a sebessége $30 : 2 = 15\\text{ km/h}$.`,
      questionTypeBadge: 'Szakaszonkénti sebesség',
      figure: (
        <LineGraphFigure
          title="Kerékpártúra idő–út grafikonja"
          xMin={8}
          xMax={14}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={48}
          yStep={6}
          xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00', 14: '14:00' }}
          xLabel="Idő (óra)"
          yLabel="Távolság otthontól (km)"
          series={[
            {
              label: 'Kerékpáros',
              points: [
                { x: 8, y: 0 },
                { x: 9, y: 12 },
                { x: 9.5, y: 12 },
                { x: 11.5, y: 42 },
                { x: 12, y: 42 },
                { x: 14, y: 0 },
              ],
            },
          ]}
          ariaLabel="Többszakaszos idő–út grafikon egy kerékpártúráról"
        />
      ),
    },
    {
      id: 'graf8-m-2',
      question: `Az előző grafikonon szereplő kerékpáros hány kilométert tett meg **összesen** $8:00$ és $14:00$ között, és mennyi volt az átlagsebessége hazafelé ($12:00$–$14:00$)?`,
      options: [
        '$42\\text{ km}$ és $21\\text{ km/h}$',
        '$84\\text{ km}$ és $21\\text{ km/h}$',
        '$84\\text{ km}$ és $14\\text{ km/h}$',
        '$42\\text{ km}$ és $42\\text{ km/h}$',
      ],
      correctAnswer: 1,
      explanation: `A legtávolabbi pont $42\\text{ km}$-re volt, így oda és vissza összesen $2 \\cdot 42 = 84\\text{ km}$-t tett meg. Hazafelé $2$ óra alatt tette meg a $42\\text{ km}$-t: $42 : 2 = 21\\text{ km/h}$.`,
      questionTypeBadge: 'Idő–út grafikon',
      figure: (
        <LineGraphFigure
          title="Kerékpártúra idő–út grafikonja"
          xMin={8}
          xMax={14}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={48}
          yStep={6}
          xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00', 14: '14:00' }}
          xLabel="Idő (óra)"
          yLabel="Távolság otthontól (km)"
          series={[
            {
              label: 'Kerékpáros',
              points: [
                { x: 8, y: 0 },
                { x: 9, y: 12 },
                { x: 9.5, y: 12 },
                { x: 11.5, y: 42 },
                { x: 12, y: 42 },
                { x: 14, y: 0 },
              ],
            },
          ]}
          ariaLabel="Többszakaszos idő–út grafikon egy kerékpártúráról"
        />
      ),
    },
    {
      id: 'graf8-m-3',
      question: `Melyik pont fekszik rajta az $y = x^2 - 2x + 1$ hozzárendelés grafikonján?`,
      options: ['$(2;\\ 3)$', '$(3;\\ 4)$', '$(-1;\\ 0)$', '$(1;\\ 2)$'],
      correctAnswer: 1,
      explanation: `Behelyettesítve $x = 3$-at: $y = 3^2 - 2 \\cdot 3 + 1 = 9 - 6 + 1 = 4$, tehát a $(3;\\ 4)$ pont van rajta.`,
      questionTypeBadge: 'Pont illeszkedése',
    },
    {
      id: 'graf8-m-4',
      question: `Legyen $f(x) = -2x + 5$. Mennyi $f(-3) + f(2)$ értéke?`,
      options: ['$10$', '$11$', '$12$', '$0$'],
      correctAnswer: 2,
      explanation: `$f(-3) = -2 \\cdot (-3) + 5 = 6 + 5 = 11$, és $f(2) = -2 \\cdot 2 + 5 = -4 + 5 = 1$. Összegük: $11 + 1 = 12$.`,
      questionTypeBadge: 'Függvényértékek összege',
    },
    {
      id: 'graf8-m-5',
      question: `Egy táblázatban $x = -2$-höz $11$, $x = 0$-hoz $5$, $x = 2$-höz $-1$ tartozik. Mennyi $f(5)$?`,
      options: ['$-10$', '$-7$', '$-12$', '$20$'],
      correctAnswer: 0,
      explanation: `Amikor $x$ $2$-vel nő, az érték $6$-tal csökken, így $1$-es $x$-lépésre $-3$ jut. A $0$-hoz $5$ tartozik, tehát $f(x) = -3x + 5$. Így $f(5) = -3 \\cdot 5 + 5 = -10$.`,
      questionTypeBadge: 'Táblázatból szabály',
    },
    {
      id: 'graf8-m-6',
      question: `Melyik függvényszabály tartozik az alábbi nyíldiagramhoz?`,
      options: ['$f(x) = 3x - 3$', '$f(x) = 3x + 3$', '$f(x) = 2x - 2$', '$f(x) = -3x + 3$'],
      correctAnswer: 0,
      explanation: `Ellenőrizzük mindhárom párt a $3x - 3$ szabályra: $3(-2) - 3 = -9$ ✓, $3(1) - 3 = 0$ ✓, $3(4) - 3 = 9$ ✓.`,
      questionTypeBadge: 'Szabály felismerése',
      figure: (
        <MappingDiagramFigure
          title="Melyik szabály tartozik a nyíldiagramhoz?"
          inputHeader="x"
          outputHeader="f(x)"
          ruleLabel=""
          hideRule
          pairs={[
            { input: '−2', output: '−9' },
            { input: '1', output: '0' },
            { input: '4', output: '9' },
          ]}
          ariaLabel="Rejtett szabályú függvénygép három bemenet–kimenet párral"
        />
      ),
    },
    {
      id: 'graf8-m-7',
      question: `Adott a $h(x) = \\frac{x + 4}{2}$ hozzárendelés. Melyik $x$ helyen veszi fel a $h$ a $-3$ értéket?`,
      options: ['$x = -10$', '$x = -2$', '$x = 2$', '$x = -7$'],
      correctAnswer: 0,
      explanation: `Oldjuk meg a $\\frac{x + 4}{2} = -3$ egyenletet! Szorozzunk $2$-vel: $x + 4 = -6 \\implies x = -10$.`,
      questionTypeBadge: 'Egyenlet függvénnyel',
    },
    {
      id: 'graf8-m-8',
      question: `Egy kerékpáros $2$ óra alatt $30\\text{ km}$-t tesz meg, majd $30\\text{ percet}$ pihen, végül $1{,}5$ óra alatt visszaér az indulási pontjára. Mennyi a teljes túrára számított átlagsebessége?`,
      options: ['$12\\text{ km/h}$', '$15\\text{ km/h}$', '$17{,}1\\text{ km/h}$', '$7{,}5\\text{ km/h}$'],
      correctAnswer: 1,
      explanation: `Összes megtett út: $30 + 30 = 60\\text{ km}$. Összes eltelt idő (a pihenővel együtt): $2 + 0{,}5 + 1{,}5 = 4\\text{ óra}$. Átlagsebesség: $60 : 4 = 15\\text{ km/h}$.`,
      questionTypeBadge: 'Átlagsebesség',
    },
    {
      id: 'graf8-m-9',
      question: `Az $f(x) = ax + 7$ függvényről tudjuk, hogy $f(3) = 19$. Mennyi az $a$ szám értéke, és mennyi $f(-2)$?`,
      options: ['$a = 4$ és $f(-2) = -1$', '$a = 4$ és $f(-2) = 15$', '$a = 3$ és $f(-2) = 1$', '$a = -4$ és $f(-2) = 15$'],
      correctAnswer: 0,
      explanation: `$f(3) = 3a + 7 = 19 \\implies 3a = 12 \\implies a = 4$. Ekkor $f(-2) = 4 \\cdot (-2) + 7 = -8 + 7 = -1$.`,
      questionTypeBadge: 'Paraméter meghatározása',
    },
    {
      id: 'graf8-m-10',
      question: `Melyik $x$ pozitív számra veszi fel az $f(x) = 2x^2 - 5$ szabály a $27$ értéket?`,
      options: ['$x = 3$', '$x = 4$', '$x = 5$', '$x = 6$'],
      correctAnswer: 1,
      explanation: `$2x^2 - 5 = 27 \\implies 2x^2 = 32 \\implies x^2 = 16$, ahonnan a pozitív megoldás $x = 4$.`,
      questionTypeBadge: 'Egyenlet függvénnyel',
    },
  ],
  hard: [
    {
      id: 'graf8-h-1',
      question: `Egy $A$ városból reggel $8:00$-kor elindul egy gyalogos $4\\text{ km/h}$ sebességgel. $9:30$-kor utána indul egy kerékpáros $16\\text{ km/h}$ sebességgel ugyanazon az úton. Hány órakor éri utol a kerékpáros a gyalogost?`,
      options: ['$9:50$-kor', '$10:00$-kor', '$10:15$-kor', '$10:30$-kor'],
      correctAnswer: 1,
      explanation: `$9:30$-ig ($1{,}5$ óra alatt) a gyalogos $1{,}5 \\cdot 4 = 6\\text{ km}$ előnyt szerez. A kerékpáros óránként $16 - 4 = 12\\text{ km}$-rel közeledik, így $6 : 12 = 0{,}5\\text{ óra} = 30\\text{ perc}$ múlva, vagyis $10:00$-kor éri utol.`,
      questionTypeBadge: 'Utolérés',
    },
    {
      id: 'graf8-h-2',
      question: `A grafikon két utazó mozgását mutatja egy $48\\text{ km}$-es úton. Mekkora távolság van köztük pontosan $9:30$-kor?`,
      options: ['$8\\text{ km}$', '$12\\text{ km}$', '$16\\text{ km}$', '$24\\text{ km}$'],
      correctAnswer: 2,
      explanation: `Péter $8:00$-tól $11:00$-ig ($3$ óra alatt) tesz meg $48\\text{ km}$-t ($16\\text{ km/h}$), így $9:30$-kor ($1{,}5$ óra) $24\\text{ km}$-re van $A$-tól. Anna $9:00$-tól $12:00$-ig ($3$ óra alatt) jön $B$-ből ($16\\text{ km/h}$), így $9:30$-kor ($0{,}5$ óra) $48 - 8 = 40\\text{ km}$-re van $A$-tól. Távolságuk: $40 - 24 = 16\\text{ km}$.`,
      questionTypeBadge: 'Két utazó grafikonja',
      figure: (
        <LineGraphFigure
          title="Két utazó találkozása (A és B között)"
          xMin={8}
          xMax={12}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={48}
          yStep={12}
          xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00' }}
          xLabel="Idő (óra)"
          yLabel="Távolság A-tól (km)"
          series={[
            {
              label: 'Péter (A → B)',
              points: [
                { x: 8, y: 0 },
                { x: 11, y: 48 },
              ],
            },
            {
              label: 'Anna (B → A)',
              points: [
                { x: 9, y: 48 },
                { x: 12, y: 0 },
              ],
            },
          ]}
          ariaLabel="Két szembehaladó utazó idő–távolság grafikonja"
        />
      ),
    },
    {
      id: 'graf8-h-3',
      question: `Az előző két utazós grafikonon pontosan hány órakor és az $A$ várostól hány km-re találkozott Péter és Anna?`,
      options: [
        '$9:45$-kor, $28\\text{ km}$-re',
        '$10:00$-kor, $32\\text{ km}$-re',
        '$10:15$-kor, $36\\text{ km}$-re',
        '$10:30$-kor, $24\\text{ km}$-re',
      ],
      correctAnswer: 1,
      explanation: `Mindketten $16\\text{ km/h}$ sebességgel haladnak. $9:00$-kor Péter $16\\text{ km}$-re van, tehát $32\\text{ km}$ van köztük. Együttes sebességük $32\\text{ km/h}$, így $1$ óra múlva, $10:00$-kor találkoznak, $A$-tól $2 \\cdot 16 = 32\\text{ km}$-re.`,
      questionTypeBadge: 'Találkozási pont',
      figure: (
        <LineGraphFigure
          title="Két utazó találkozása (A és B között)"
          xMin={8}
          xMax={12}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={48}
          yStep={12}
          xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00' }}
          xLabel="Idő (óra)"
          yLabel="Távolság A-tól (km)"
          series={[
            {
              label: 'Péter (A → B)',
              points: [
                { x: 8, y: 0 },
                { x: 11, y: 48 },
              ],
            },
            {
              label: 'Anna (B → A)',
              points: [
                { x: 9, y: 48 },
                { x: 12, y: 0 },
              ],
            },
          ]}
          ariaLabel="Két szembehaladó utazó idő–távolság grafikonja"
        />
      ),
    },
    {
      id: 'graf8-h-4',
      question: `Adott az $f(x) = 3x - 2$ és a $g(x) = -x + 10$ szabály. Melyik $x$ helyen egyezik meg a két függvény értéke ($f(x) = g(x)$)?`,
      options: ['$x = 2$', '$x = 3$', '$x = 4$', '$x = 6$'],
      correctAnswer: 1,
      explanation: `$3x - 2 = -x + 10 \\implies 4x = 12 \\implies x = 3$. Ellenőrzés: $f(3) = 7$ és $g(3) = 7$.`,
      questionTypeBadge: 'Két szabály egyenlősége',
    },
    {
      id: 'graf8-h-5',
      question: `Az alábbi túragrafikon szerint mekkora volt a kiránduló átlagsebessége a **teljes túrán** ($8:00$-tól $13:00$-ig), a pihenőket is beleszámítva?`,
      options: ['$12\\text{ km/h}$', '$15\\text{ km/h}$', '$16\\text{ km/h}$', '$20\\text{ km/h}$'],
      correctAnswer: 2,
      explanation: `A legtávolabbi pont $40\\text{ km}$-re volt, így oda és vissza összesen $80\\text{ km}$-t tett meg. A teljes idő $8:00$-tól $13:00$-ig $5\\text{ óra}$, ezért az átlagsebesség $80 : 5 = 16\\text{ km/h}$.`,
      questionTypeBadge: 'Teljes átlagsebesség',
      figure: (
        <LineGraphFigure
          title="Kirándulás idő–út grafikonja (8:00–13:00)"
          xMin={8}
          xMax={13}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={40}
          yStep={10}
          yGridStep={5}
          xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00' }}
          xLabel="Idő (óra)"
          yLabel="Távolság otthontól (km)"
          series={[
            {
              label: 'Kiránduló',
              points: [
                { x: 8, y: 0 },
                { x: 9, y: 15 },
                { x: 9.5, y: 15 },
                { x: 11.5, y: 40 },
                { x: 12, y: 40 },
                { x: 13, y: 0 },
              ],
            },
          ]}
          ariaLabel="Többszakaszos idő–út grafikon egy kirándulásról"
        />
      ),
    },
    {
      id: 'graf8-h-6',
      question: `Az előző túragrafikonon milyen messze volt a kiránduló otthonától pontosan $10:30$-kor?`,
      options: ['$25\\text{ km}$-re', '$27{,}5\\text{ km}$-re', '$30\\text{ km}$-re', '$32{,}5\\text{ km}$-re'],
      correctAnswer: 1,
      explanation: `$9:30$-kor $15\\text{ km}$-re, $11:30$-kor $40\\text{ km}$-re volt. A $2$ óra alatt $25\\text{ km}$-t tett meg egyenletesen, így $10:30$-kor (pont félúton) $15 + 12{,}5 = 27{,}5\\text{ km}$-re volt.`,
      questionTypeBadge: 'Köztes helyzet leolvasása',
      figure: (
        <LineGraphFigure
          title="Kirándulás idő–út grafikonja (8:00–13:00)"
          xMin={8}
          xMax={13}
          xStep={1}
          xGridStep={0.5}
          yMin={0}
          yMax={40}
          yStep={10}
          yGridStep={5}
          xTickLabels={{ 8: '8:00', 9: '9:00', 10: '10:00', 11: '11:00', 12: '12:00', 13: '13:00' }}
          xLabel="Idő (óra)"
          yLabel="Távolság otthontól (km)"
          series={[
            {
              label: 'Kiránduló',
              points: [
                { x: 8, y: 0 },
                { x: 9, y: 15 },
                { x: 9.5, y: 15 },
                { x: 11.5, y: 40 },
                { x: 12, y: 40 },
                { x: 13, y: 0 },
              ],
            },
          ]}
          ariaLabel="Többszakaszos idő–út grafikon egy kirándulásról"
        />
      ),
    },
    {
      id: 'graf8-h-7',
      question: `Egy $f$ hozzárendelés minden számhoz a négyzete és önmaga összegét rendeli ($f(x) = x^2 + x$). Mennyi $f(-4) - f(2)$?`,
      options: ['$6$', '$14$', '$-18$', '$18$'],
      correctAnswer: 0,
      explanation: `$f(-4) = (-4)^2 + (-4) = 16 - 4 = 12$. $f(2) = 2^2 + 2 = 6$. Különbségük: $12 - 6 = 6$.`,
      questionTypeBadge: 'Függvényértékek különbsége',
    },
    {
      id: 'graf8-h-8',
      question: `Az alábbi táblázat a $g(x) = x^2 + 1$ hozzárendelés néhány értékét mutatja. Melyik szám kerül a kérdőjel helyére?`,
      options: ['$-15$', '$9$', '$15$', '$17$'],
      correctAnswer: 3,
      explanation: `Behelyettesítünk $x = -4$-et: $g(-4) = (-4)^2 + 1 = 16 + 1 = 17$.`,
      questionTypeBadge: 'Értéktáblázat',
      figure: (
        <TableCardFigure
          title="Mi kerül a kérdőjel helyére?"
          topLabel="x"
          bottomLabel="g(x)"
          columns={[
            { top: '−2', bottom: '5' },
            { top: '0', bottom: '1' },
            { top: '3', bottom: '10' },
            { top: '−4', bottom: '?' },
          ]}
          ariaLabel="Értéktáblázat egy hiányzó függvényértékkel negatív bemenethez"
        />
      ),
    },
    {
      id: 'graf8-h-9',
      question: `Egy függvényre teljesül, hogy ha $x$ $3$-mal nő, akkor $f(x)$ értéke $12$-vel csökken, és $f(2) = 1$. Mennyi $f(-1)$ értéke?`,
      options: ['$-11$', '$5$', '$13$', '$17$'],
      correctAnswer: 2,
      explanation: `Ha $x$ $3$-mal nőve $-12$ a változás, akkor visszafelé ($x$ $3$-mal csökken: $2 \\to -1$) az érték éppen $+12$-vel nő! Így $f(-1) = 1 + 12 = 13$.`,
      questionTypeBadge: 'Lépésközös következtetés',
    },
    {
      id: 'graf8-h-10',
      question: `Egy víztartályban kezdetben $120\\text{ liter}$ víz van. Egy csapon percenként $8\\text{ liter}$ víz folyik ki belőle, miközben egy másik csapon percenként $3\\text{ liter}$ folyik bele. Hány perc múlva lesz pontosan $45\\text{ liter}$ víz a tartályban?`,
      options: ['$9\\text{ perc}$', '$12\\text{ perc}$', '$15\\text{ perc}$', '$24\\text{ perc}$'],
      correctAnswer: 2,
      explanation: `A tartályban percenként $8 - 3 = 5\\text{ literrel}$ csökken a víz: $V(t) = 120 - 5t$. Így $120 - 5t = 45 \\implies 5t = 75 \\implies t = 15\\text{ perc}$.`,
      questionTypeBadge: 'Szöveges függvényegyenlet',
    },
  ],
  cheatSheets: [
    {
      title: 'Függvényjelölés és behelyettesítés',
      items: [
        `**Függvényérték ($f(a)$):** helyettesítsd az $a$ számot az $x$ helyére! Negatív számnál használj zárójelet: $(-3)^2 = 9$.`,
        `**Egyenlet ($f(x) = b$):** a képletet tedd egyenlővé $b$-vel, és oldd meg $x$-re!`,
        `**Pont illeszkedése:** $P(x_0;\\ y_0)$ akkor van rajta a grafikonon, ha $f(x_0) = y_0$.`,
      ],
    },
    {
      title: 'Szakaszos idő–út grafikon',
      items: [
        `**Vízszintes szakasz:** pihenés / megállás ($\\Delta s = 0$, $v = 0$).`,
        `**Lefelé tartó szakasz:** hazaút / visszafordulás — a megtett út összeadódik (odaút $+$ visszaút)!`,
        `**Szakaszonkénti sebesség:** $v = \\frac{\\Delta s}{\\Delta t}$.`,
        `**Teljes átlagsebesség:** $\\frac{\\text{összes megtett út}}{\\text{teljes idő (pihenőkkel együtt)}}$.`,
      ],
    },
    {
      title: 'Két utazó és táblázatból szabály',
      items: [
        `**Metszéspont:** két görbe metszéspontja adja a találkozás / utolérés idejét és helyét.`,
        `**Ugró táblázat:** oszd el $f(x)$ változását az $x$ lépésközével ($\\frac{\\Delta y}{\\Delta x}$), majd ellenőrizz több oszlopon!`,
      ],
    },
  ],
};
