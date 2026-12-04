import type { PracticeQuizSet } from '../../../../types';
import { DecimalShift, DigitCards, DigitSlots, PlaceValueTable } from '../figures';

/**
 * 3.1 Számok és helyi érték – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Helyiértékes alak (10a + b, 100a + 10b + c), számjegyek felcserélése, számjegyek összege és szorzata,
 * számjegyes feltételekkel megadott számok keresése és megszámolása, tizedes törtek helyi értéke és eltolása.
 */
export const helyiertekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'hely8-e-1',
      question: `Egy kétjegyű szám tízesjegye $a$, egyesjegye $b$. Melyik kifejezés adja meg a szám **értékét**?`,
      options: ['$a + b$', '$10a + b$', '$a \\cdot b$', '$10b + a$'],
      correctAnswer: 1,
      explanation: `A tízesek helyén álló $a$ valódi értéke $10a$, az egyeseké $b$, tehát $\\overline{ab} = 10a + b$.`,
      questionTypeBadge: 'Helyiértékes alak',
    },
    {
      id: 'hely8-e-2',
      question: `A **3,0748** számban melyik számjegy áll az **ezredek** helyén?`,
      options: ['7', '0', '4', '8'],
      correctAnswer: 2,
      explanation: `A vessző után: 0 tized, 7 század, **4 ezred**, 8 tízezred.`,
      questionTypeBadge: 'Tizedes helyi érték',
      figure: <PlaceValueTable headers={['e', '', 'tized', 'század', 'ezred', 'tízezred']} digits={['3', ',', '0', '7', '4', '8']} highlight={4} maxWidth={360} />,
    },
    {
      id: 'hely8-e-3',
      question: `Mennyi $0{,}085 \\cdot 1000$?`,
      options: ['85', '8,5', '850', '0,85'],
      correctAnswer: 0,
      explanation: `1000-rel szorozva a tizedesvessző 3 hellyel jobbra tolódik: $0{,}085 \\cdot 1000 = 85$.`,
      questionTypeBadge: 'Helyiérték-eltolás',
      figure: <DecimalShift before="0,085" op="· 1000" after="?" maxWidth={320} />,
    },
    {
      id: 'hely8-e-4',
      question: `Mennyi $47{,}2 : 100$?`,
      options: ['4,72', '0,0472', '4720', '0,472'],
      correctAnswer: 3,
      explanation: `100-zal osztva a tizedesvessző 2 hellyel balra tolódik: $47{,}2 : 100 = 0{,}472$.`,
      questionTypeBadge: 'Helyiérték-eltolás',
    },
    {
      id: 'hely8-e-5',
      question: `Melyik a **legkisebb** háromjegyű szám, amelynek számjegyei összege **18**?`,
      options: ['189', '198', '279', '179'],
      correctAnswer: 0,
      explanation: `Hátulról töltjük fel 9-esekkel: ha az utolsó jegy 9, a középső 8, az első 1 → **189** ($1 + 8 + 9 = 18$). (198 nagyobb, 179 összege csak 17.)`,
      questionTypeBadge: 'Jegyösszeg',
    },
    {
      id: 'hely8-e-6',
      question: `Melyik szám az: $5 \\cdot 10^4 + 3 \\cdot 10^2 + 7$?`,
      options: ['5307', '50 370', '50 307', '53 007'],
      correctAnswer: 2,
      explanation: `$5 \\cdot 10\\,000 + 3 \\cdot 100 + 7 = 50\\,307$. Az ezresek és tízesek helyén 0 áll.`,
      questionTypeBadge: 'Helyiértékes alak',
    },
    {
      id: 'hely8-e-7',
      question: `Melyik a **legnagyobb** háromjegyű szám, amelynek számjegyei **különbözőek** és **szorzata 12**?`,
      options: ['621', '431', '632', '921'],
      correctAnswer: 0,
      explanation: `A 12 felbontásai három különböző számjegyre: $6 \\cdot 2 \\cdot 1$ és $4 \\cdot 3 \\cdot 1$. A legnagyobb ezekből a **621**.`,
      questionTypeBadge: 'Jegyszorzat',
    },
    {
      id: 'hely8-e-8',
      question: `Egy kétjegyű szám és a számjegyei felcserélésével kapott szám **különbsége** mindig osztható…`,
      options: ['7-tel', '9-cel', '11-gyel', '5-tel'],
      correctAnswer: 1,
      explanation: `$(10a + b) - (10b + a) = 9(a - b)$, ami minden egész $a, b$-re osztható **9-cel**.`,
      questionTypeBadge: 'Felcserélt jegyek',
    },
    {
      id: 'hely8-e-9',
      question: `A **0, 3, 5, 8** számkártyákból (mindet egyszer használva) melyik a **legkisebb négyjegyű** szám?`,
      options: ['0358', '3508', '3085', '3058'],
      correctAnswer: 3,
      explanation: `0-val nem kezdődhet, tehát az első jegy 3, a második 0, utána növekvőben 5 és 8 → **3058**.`,
      questionTypeBadge: 'Számkártyák',
      figure: <DigitCards digits={['0', '3', '5', '8']} highlightIndices={[0]} maxWidth={280} />,
    },
    {
      id: 'hely8-e-10',
      question: `Hány **kétjegyű** természetes szám létezik összesen?`,
      options: ['89', '90', '99', '100'],
      correctAnswer: 1,
      explanation: `10-től 99-ig: $99 - 10 + 1 = 90$ darab (vagy rekeszekkel: első jegy 9-féle, második 10-féle → $9 \\cdot 10 = 90$).`,
      questionTypeBadge: 'Megszámolás',
    },
  ],
  medium: [
    {
      id: 'hely8-m-1',
      question: `Egy kétjegyű szám számjegyeinek összege **12**. Ha a jegyeket felcseréljük, az eredetinél **36-tal nagyobb** számot kapunk. Melyik az eredeti szám?`,
      options: ['48', '84', '39', '57'],
      correctAnswer: 0,
      explanation: `$a + b = 12$ és $9(b - a) = 36 \\implies b - a = 4$. Összeadva: $2b = 16 \\implies b = 8$, $a = 4$. A szám **48** ($84 - 48 = 36$). ✓`,
      questionTypeBadge: 'Felcserélt jegyek',
    },
    {
      id: 'hely8-m-2',
      question: `Hány olyan **háromjegyű** szám van, amelyben **minden számjegy páratlan**?`,
      options: ['60', '100', '125', '25'],
      correctAnswer: 2,
      explanation: `Öt páratlan számjegy van (1, 3, 5, 7, 9), és ismétlődhetnek: $5 \\cdot 5 \\cdot 5 = 125$.`,
      questionTypeBadge: 'Megszámolás',
      figure: (
        <DigitSlots
          slots={[
            { header: 'százasok', value: '1,3,5,7,9', note: '5 lehetőség', accent: 'indigo' },
            { header: 'tízesek', value: '1,3,5,7,9', note: '5 lehetőség', accent: 'purple' },
            { header: 'egyesek', value: '1,3,5,7,9', note: '5 lehetőség', accent: 'rose' },
          ]}
          maxWidth={340}
        />
      ),
    },
    {
      id: 'hely8-m-3',
      question: `Egy pozitív tizedes tört tizedesvesszőjét **egy hellyel jobbra** tolva az eredetinél **34,2-vel nagyobb** számot kapunk. Melyik az eredeti szám?`,
      options: ['3,42', '3,8', '0,38', '4,2'],
      correctAnswer: 1,
      explanation: `A vessző 1 hellyel jobbra tolása 10-zel való szorzás: $10x - x = 34{,}2 \\implies 9x = 34{,}2 \\implies x = 3{,}8$. Ellenőrzés: $38 - 3{,}8 = 34{,}2$. ✓`,
      questionTypeBadge: 'Helyiérték-eltolás',
    },
    {
      id: 'hely8-m-4',
      question: `Melyik a **legkisebb** háromjegyű szám, amelynek számjegyei **szorzata 36**?`,
      options: ['149', '166', '229', '139'],
      correctAnswer: 0,
      explanation: `Az első jegy legyen 1, a másik kettő szorzata 36: a lehetőségek $4 \\cdot 9$ és $6 \\cdot 6$. A kisebbik a 49 → **149** ($149 < 166$).`,
      questionTypeBadge: 'Jegyszorzat',
    },
    {
      id: 'hely8-m-5',
      question: `Egy kétjegyű szám és a számjegyei felcserélésével kapott szám **összege 121**. Mennyi a két számjegy összege?`,
      options: ['10', '12', '11', '9'],
      correctAnswer: 2,
      explanation: `$(10a + b) + (10b + a) = 11(a + b) = 121 \\implies a + b = 121 : 11 = 11$.`,
      questionTypeBadge: 'Felcserélt jegyek',
    },
    {
      id: 'hely8-m-6',
      question: `Hány olyan **háromjegyű** szám van, amelynek számjegyei **különbözőek**, és kizárólag az **1, 2, 3, 4, 5** jegyekből állnak?`,
      options: ['125', '60', '20', '120'],
      correctAnswer: 1,
      explanation: `Első jegy 5-féle, második 4-féle, harmadik 3-féle: $5 \\cdot 4 \\cdot 3 = 60$.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hely8-m-7',
      question: `Egy háromjegyű szám első és utolsó jegyét felcseréljük. Ha a százasjegy **5-tel nagyobb** volt az egyesjegynél, mennyivel változik a szám értéke?`,
      options: ['495-tel csökken', '500-zal csökken', '45-tel csökken', '495-tel nő'],
      correctAnswer: 0,
      explanation: `$\\overline{abc} - \\overline{cba} = 99(a - c) = 99 \\cdot 5 = 495$, tehát a szám **495-tel csökken**.`,
      questionTypeBadge: 'Felcserélt jegyek',
    },
    {
      id: 'hely8-m-8',
      question: `Hány olyan **kétjegyű** szám van, amelynek számjegyei összege **14**?`,
      options: ['4', '6', '7', '5'],
      correctAnswer: 3,
      explanation: `Felsorolva: **59, 68, 77, 86, 95** — összesen **5 darab**.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hely8-m-9',
      question: `Egy pozitív egész szám végére írunk egy **0-t**, így a szám **324-gyel nő**. Melyik volt az eredeti szám?`,
      options: ['32', '36', '40', '34'],
      correctAnswer: 1,
      explanation: `A végére írt 0 a számot 10-szeresére növeli: $10x - x = 324 \\implies 9x = 324 \\implies x = 36$. Ellenőrzés: $360 - 36 = 324$. ✓`,
      questionTypeBadge: 'Helyiértékes alak',
    },
    {
      id: 'hely8-m-10',
      question: `Hány olyan **háromjegyű** szám van, amelyikben a **százasok és az egyesek jegye egyenlő** (palindrom szám)?`,
      options: ['90', '100', '81', '99'],
      correctAnswer: 0,
      explanation: `A szám alakja $\\overline{aba}$: $a$ az 1–9 jegyek közül választható (**9**-féle), $b$ a 0–9 jegyek közül (**10**-féle), így $9 \\cdot 10 = \\mathbf{90}$ darab.`,
      questionTypeBadge: 'Megszámolás',
    },
  ],
  hard: [
    {
      id: 'hely8-h-1',
      question: `A **0, 1, 2, 3, 4** jegyekből (mindegyiket legfeljebb egyszer használva) hány **háromjegyű páros** szám alkotható?`,
      options: ['24', '30', '36', '27'],
      correctAnswer: 1,
      explanation: `Két eset az utolsó jegy szerint: ha 0 a vége, $4 \\cdot 3 \\cdot 1 = 12$ szám; ha 2 vagy 4 a vége (2 lehetőség), elöl nem lehet 0 ($3$ lehetőség), középen $3$ lehetőség → $3 \\cdot 3 \\cdot 2 = 18$ szám. Összesen $12 + 18 = \\mathbf{30}$.`,
      questionTypeBadge: 'Megszámolás',
      figure: (
        <DigitSlots
          slots={[
            { header: 'százasok', value: '≠ 0', note: '4 vagy 3 db', accent: 'rose' },
            { header: 'tízesek', value: 'maradék', note: '3 db', accent: 'indigo' },
            { header: 'egyesek', value: '0 | 2, 4', note: '2 eset!', accent: 'purple' },
          ]}
          maxWidth={340}
        />
      ),
    },
    {
      id: 'hely8-h-2',
      question: `Egy kétjegyű szám **7-szerese** a számjegyei összegének. Hány ilyen kétjegyű szám van?`,
      options: ['2', '3', '4', '5'],
      correctAnswer: 2,
      explanation: `$10a + b = 7(a + b) \\implies 3a = 6b \\implies a = 2b$. Mivel $1 \\le a \\le 9$ és $b \\ge 1$, a megoldások: $b = 1, 2, 3, 4$, azaz **21, 42, 63, 84** — összesen **4 darab**.`,
      questionTypeBadge: 'Helyiértékes alak',
    },
    {
      id: 'hely8-h-3',
      question: `Egy pozitív egész szám végére írunk egy **5-ös** számjegyet, így a szám **410-zel nő**. Melyik volt az eredeti szám?`,
      options: ['41', '45', '46', '50'],
      correctAnswer: 1,
      explanation: `Az új szám $10x + 5$. A feltétel: $(10x + 5) - x = 410 \\implies 9x = 405 \\implies x = 45$. Ellenőrzés: $455 - 45 = 410$. ✓`,
      questionTypeBadge: 'Helyiértékes alak',
    },
    {
      id: 'hely8-h-4',
      question: `Hány olyan **háromjegyű** szám van, amelynek számjegyei **szigorúan növekvő** sorrendben állnak ($a < b < c$), és **a szám 500-nál nagyobb**?`,
      options: ['10', '20', '15', '24'],
      correctAnswer: 0,
      explanation: `Mivel a szám > 500, az első jegy $a \\ge 5$. A lehetséges 3 különböző jegyű növekvő hármasok az $\\{5, 6, 7, 8, 9\\}$ halmazból:
- $a = 5$: 567, 568, 569, 578, 579, 589 (6 db)
- $a = 6$: 678, 679, 689 (3 db)
- $a = 7$: 789 (1 db)
Összesen $6 + 3 + 1 = \\mathbf{10}$ darab.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hely8-h-5',
      question: `Egy kétjegyű szám jegyeit felcserélve a kapott szám **18-cal kisebb** az eredetinél, a két szám **összege pedig 110**. Melyik az eredeti szám?`,
      options: ['46', '64', '73', '55'],
      correctAnswer: 1,
      explanation: `$(10a + b) - (10b + a) = 18 \\implies a - b = 2$, és $(10a + b) + (10b + a) = 110 \\implies a + b = 10$. Összeadva $2a = 12 \\implies a = 6, b = 4$ → **64** ($64 - 46 = 18$, $64 + 46 = 110$). ✓`,
      questionTypeBadge: 'Felcserélt jegyek',
    },
    {
      id: 'hely8-h-6',
      question: `Hány **7-es** számjegyet írunk le, ha az **1-től 100-ig** tartó összes természetes számot leírjuk?`,
      options: ['19', '18', '20', '21'],
      correctAnswer: 2,
      explanation: `Egyesek helyén: 7, 17, 27, …, 97 (**10 db**). Tízesek helyén: 70, 71, 72, …, 79 (**10 db**). A 77-ben mindkét helyen szerepel, ezért kétszer is kell számolni: $10 + 10 = \\mathbf{20}$ darab 7-es számjegy.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hely8-h-7',
      question: `Egy pozitív tizedes tört tizedesvesszőjét **két hellyel balra** tolva a szám **12,375-del csökken**. Melyik volt az eredeti szám?`,
      options: ['12,5', '125', '1,25', '12,375'],
      correctAnswer: 0,
      explanation: `A vessző 2 hellyel balra tolása 100-zal való osztás: $x - \\frac{x}{100} = 12{,}375 \\implies 0{,}99x = 12{,}375 \\implies x = 12{,}375 : 0{,}99 = \\mathbf{12{,}5}$. Ellenőrzés: $12{,}5 - 0{,}125 = 12{,}375$. ✓`,
      questionTypeBadge: 'Helyiérték-eltolás',
    },
    {
      id: 'hely8-h-8',
      question: `Hány olyan **háromjegyű** szám van, amelynek pontosan **két számjegye 0**?`,
      options: ['10', '9', '18', '27'],
      correctAnswer: 1,
      explanation: `Mivel az első jegy nem lehet 0, pontosan két 0 csak a tízesek és az egyesek helyén lehet: 100, 200, 300, …, 900 → **9 darab**.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hely8-h-9',
      question: `Egy háromjegyű szám jegyeinek összege **4**. Hány ilyen háromjegyű szám létezik?`,
      options: ['9', '10', '12', '8'],
      correctAnswer: 1,
      explanation: `Szisztematikusan az első jegy szerint ($a \\ge 1$):
- $a = 1$: a másik kettő összege 3 → 103, 112, 121, 130 (4 db)
- $a = 2$: a másik kettő összege 2 → 202, 211, 220 (3 db)
- $a = 3$: a másik kettő összege 1 → 301, 310 (2 db)
- $a = 4$: 400 (1 db)
Összesen $4 + 3 + 2 + 1 = \\mathbf{10}$ darab.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'hely8-h-10',
      question: `Egy **háromjegyű** szám első jegyét (százasjegyét) letöröljük, így az eredeti szám **egyötödét** kapjuk. **Hány** ilyen háromjegyű szám létezik?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 2,
      explanation: `Legyen a szám $100a + k$ (ahol $1 \\le a \\le 9$ és $0 \\le k < 100$). A feltétel: $100a + k = 5k \\implies 100a = 4k \\implies k = 25a$. Mivel $k < 100$, csak $a = 1, 2, 3$ lehetséges: **125** ($5 \\cdot 25$), **250** ($5 \\cdot 50$) és **375** ($5 \\cdot 75$), tehát összesen **3** ilyen szám van.`,
      questionTypeBadge: 'Helyiértékes alak',
    },
  ],
};
