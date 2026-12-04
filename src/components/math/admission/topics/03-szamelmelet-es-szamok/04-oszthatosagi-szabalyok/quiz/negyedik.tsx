import type { PracticeQuizSet } from '../../../../types';
import { LastDigitsHighlight, MissingDigitPattern, ParityRulesGrid } from '../figures';

/**
 * 3.4 Oszthatósági szabályok – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Páros és páratlan számok, paritás műveleteknél, oszthatóság 2-vel, 5-tel, 10-zel,
 * számképzés számkártyákból és hétköznapi oszthatósági feladatok.
 */
export const oszthatosagQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'oszth4-e-1',
      question: `Melyik szám osztható **2-vel**?`,
      options: ['604', '519', '347', '825'],
      correctAnswer: 0,
      explanation: `A 2-vel osztható (páros) számok utolsó jegye 0, 2, 4, 6 vagy 8. Ezek közül csak a **604** páros.`,
      questionTypeBadge: 'Oszthatóság 2-vel',
    },
    {
      id: 'oszth4-e-2',
      question: `Melyik szám osztható **5-tel**?`,
      options: ['432', '705', '618', '554'],
      correctAnswer: 1,
      explanation: `Az 5-tel osztható számok utolsó jegye 0 vagy 5. A **705** 5-re végződik.`,
      questionTypeBadge: 'Oszthatóság 5-tel',
    },
    {
      id: 'oszth4-e-3',
      question: `Melyik szám osztható **10-zel**?`,
      options: ['205', '340', '502', '1005'],
      correctAnswer: 1,
      explanation: `A 10-zel osztható számok utolsó számjegye mindig **0**. Csak a **340** végződik 0-ra.`,
      questionTypeBadge: 'Oszthatóság 10-zel',
      figure: <LastDigitsHighlight digits={['3', '4', '0']} highlightCount={1} divisorLabel="10-zel oszthatóság" result="?" maxWidth={320} />,
    },
    {
      id: 'oszth4-e-4',
      question: `Melyik állítás igaz a **0** számról?`,
      options: ['Páratlan szám', 'Sem nem páros, sem nem páratlan', 'Csak 5-tel osztható, 2-vel nem', 'Páros szám'],
      correctAnswer: 3,
      explanation: `A **0** páros szám, mert maradék nélkül elosztható 2-vel ($0 : 2 = 0$).`,
      questionTypeBadge: 'Páros és páratlan',
    },
    {
      id: 'oszth4-e-5',
      question: `Az alábbiak közül melyik szám osztható **5-tel, de nem osztható 10-zel**?`,
      options: ['420', '315', '800', '246'],
      correctAnswer: 1,
      explanation: `Ha 5-tel osztható, de 10-zel nem, akkor az utolsó jegye **5** kell legyen: ilyen a **315**. (A 420 és 800 10-zel is osztható.)`,
      questionTypeBadge: 'Oszthatóság 5-tel',
    },
    {
      id: 'oszth4-e-6',
      question: `Kiszámolás nélkül döntsd el: milyen lesz a $43 + 85$ összeg?`,
      options: ['Páratlan', 'Páros', '10-zel osztható', '5-tel osztható'],
      correctAnswer: 1,
      explanation: `Mindkét szám páratlan (3 és 5 az utolsó jegy). Két páratlan szám összege mindig **páros** ($43 + 85 = 128$).`,
      questionTypeBadge: 'Paritás',
      figure: <ParityRulesGrid maxWidth={340} />,
    },
    {
      id: 'oszth4-e-7',
      question: `Hány darab olyan szám van a **12, 25, 30, 47, 50, 64** listában, amelyik osztható **2-vel**?`,
      options: ['2', '3', '4', '5'],
      correctAnswer: 2,
      explanation: `A 2-vel oszthatók (párosak): **12, 30, 50, 64** — ez **4** darab szám.`,
      questionTypeBadge: 'Oszthatóság 2-vel',
    },
    {
      id: 'oszth4-e-8',
      question: `Melyik a **legkisebb** háromjegyű szám, amely osztható **10-zel**?`,
      options: ['110', '105', '102', '100'],
      correctAnswer: 3,
      explanation: `A legkisebb háromjegyű szám a **100**, és mivel 0-ra végződik, osztható is 10-zel.`,
      questionTypeBadge: 'Oszthatóság 10-zel',
    },
    {
      id: 'oszth4-e-9',
      question: `Marci **65** matricát kapott. Szét tudja-e osztani az összes matricát maradék nélkül **5** barátja között egyenlően?`,
      options: ['Nem, mert 65 páratlan', 'Igen, mindenkinek 13 jut', 'Nem, mert 5 marad', 'Igen, mindenkinek 15 jut'],
      correctAnswer: 1,
      explanation: `A 65 utolsó jegye 5, így osztható 5-tel: $65 : 5 = 13$ matrica jut mindenkinek.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'oszth4-e-10',
      question: `Milyen lesz a $24 \\cdot 37$ szorzat eredménye?`,
      options: ['Páros', '5-tel osztható', 'Páratlan', '10-zel osztható'],
      correctAnswer: 0,
      explanation: `A 24 páros szám. Ha egy szorzatnak van páros tényezője, az egész szorzat **páros** lesz.`,
      questionTypeBadge: 'Paritás',
    },
  ],
  medium: [
    {
      id: 'oszth4-m-1',
      question: `Melyik szám osztható **2-vel és 5-tel is**?`,
      options: ['435', '612', '705', '890'],
      correctAnswer: 3,
      explanation: `Amelyik szám 2-vel és 5-tel is osztható, az 10-zel osztható, tehát **0-ra végződik**: ilyen a **890**.`,
      questionTypeBadge: 'Közös feltétel',
    },
    {
      id: 'oszth4-m-2',
      question: `A **3, 0, 8, 5** számkártyák mindegyikét egyszer felhasználva melyik a **legnagyobb** 5-tel osztható négyjegyű szám?`,
      options: ['8503', '8305', '8530', '8035'],
      correctAnswer: 2,
      explanation: `A 0-ra végződő számok is oszthatók 5-tel! Ha a **0** kerül a végére, az 5-ös elöl maradhat: **8530** ($8530 > 8305$).`,
      questionTypeBadge: 'Számkártyák',
      figure: (
        <MissingDigitPattern
          slots={[
            { value: '?', label: 'ezres', accent: 'indigo' },
            { value: '?', label: 'százas', accent: 'fixed' },
            { value: '?', label: 'tízes', accent: 'fixed' },
            { value: '0 vagy 5', label: '5-tel osztható', accent: 'purple' },
          ]}
          maxWidth={340}
        />
      ),
    },
    {
      id: 'oszth4-m-3',
      question: `A **6, 0, 5, 1** számkártyák mindegyikét egyszer felhasználva melyik a **legkisebb** 5-tel osztható négyjegyű szám?`,
      options: ['1065', '1560', '1650', '1056'],
      correctAnswer: 0,
      explanation: `Az **5** kerüljön a végére, hogy a 0 a második helyre juthasson: az eleje 1, 0, 6 → **1065** ($1065 < 1560$; az 1056 pedig nem osztható 5-tel).`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'oszth4-m-4',
      question: `Kiszámolás nélkül döntsd el: páros vagy páratlan lesz-e a $13 \\cdot 15 + 24 \\cdot 19$ kifejezés?`,
      options: ['Páros', 'Páratlan', '10-zel osztható', 'Nem dönthető el kiszámolás nélkül'],
      correctAnswer: 1,
      explanation: `Az első tag ($13 \\cdot 15$) két páratlan szorzata → **páratlan**. A második tag ($24 \\cdot 19$) páros tényezője miatt **páros**. Páratlan + páros = **páratlan**.`,
      questionTypeBadge: 'Paritás',
    },
    {
      id: 'oszth4-m-5',
      question: `Melyik a **legnagyobb** háromjegyű szám, amely osztható **5-tel**, és minden számjegye **különböző**?`,
      options: ['995', '980', '985', '975'],
      correctAnswer: 2,
      explanation: `Az első két jegy a két legnagyobb különböző jegy: **9** és **8**. Az utolsó jegy 0 vagy 5 lehet — a nagyobbik az **5** → **985**.`,
      questionTypeBadge: 'Számjegyes feltétel',
    },
    {
      id: 'oszth4-m-6',
      question: `Egy szám utolsó jegye **4**. Melyik állítás **biztosan hamis** róla?`,
      options: ['Osztható 2-vel', 'Páros szám', 'Nagyobb lehet 100-nál', 'Osztható 5-tel'],
      correctAnswer: 3,
      explanation: `Az 5-tel osztható számok 0-ra vagy 5-re végződnek. Ha egy szám 4-re végződik, **biztosan nem** osztható 5-tel.`,
      questionTypeBadge: 'Igaz vagy hamis',
      figure: <LastDigitsHighlight digits={['?', '?', '?', '4']} highlightCount={1} divisorLabel="Utolsó jegy: 4" result="?" maxWidth={320} />,
    },
    {
      id: 'oszth4-m-7',
      question: `Hány olyan **kétjegyű** szám van, amely osztható **10-zel**?`,
      options: ['8', '9', '10', '11'],
      correctAnswer: 1,
      explanation: `A kétjegyű 10-zel osztható számok: 10, 20, 30, 40, 50, 60, 70, 80, 90 — összesen **9 darab** (a 0 nem kétjegyű, a 100 már háromjegyű).`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth4-m-8',
      question: `Két szám összege **páratlan**. Melyik állítás biztosan igaz a két számról?`,
      options: ['Az egyik páros, a másik páratlan', 'Mindkettő páratlan', 'Mindkettő páros', 'A szorzatuk is páratlan'],
      correctAnswer: 0,
      explanation: `Páros + páros = páros, páratlan + páratlan = páros. Összegük csak akkor **páratlan**, ha **az egyik páros, a másik páratlan**.`,
      questionTypeBadge: 'Paritás',
    },
    {
      id: 'oszth4-m-9',
      question: `Egy boltba **120** darab tojás érkezett. Hányas csomagokba lehet szétosztani maradék nélkül?`,
      options: ['Csak 10-esekbe', 'Csak 2-esekbe és 5-ösökbe', '2-esekbe, 5-ösökbe és 10-esekbe is', 'Csak 5-ösökbe és 10-esekbe'],
      correctAnswer: 2,
      explanation: `A 120 utolsó jegye 0, ezért osztható **10-zel**, és így **2-vel** ($60$ kettes) és **5-tel** ($24$ ötös) is!`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'oszth4-m-10',
      question: `Mennyi a **legnagyobb** kétjegyű 5-tel osztható szám és a **legkisebb** kétjegyű 2-vel osztható szám különbsége?`,
      options: ['85', '89', '83', '80'],
      correctAnswer: 0,
      explanation: `Legnagyobb kétjegyű 5-tel osztható: **95**. Legkisebb kétjegyű 2-vel osztható: **10**. Különbségük: $95 - 10 = 85$.`,
      questionTypeBadge: 'Különbség',
    },
  ],
  hard: [
    {
      id: 'oszth4-h-1',
      question: `Az **1, 4, 5, 7** számkártyák mindegyikét egyszer felhasználva hány különböző **5-tel osztható** négyjegyű szám rakható ki?`,
      options: ['4', '6', '8', '12'],
      correctAnswer: 1,
      explanation: `Mivel nincs 0-ás kártya, az utolsó jegy **csak az 5** lehet. Az első három helyre a maradék 3 kártya (1, 4, 7) 6-féle sorrendben tehető: 1475, 1745, 4175, 4715, 7145, 7415 → **6 darab**.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth4-h-2',
      question: `Hány olyan **kétjegyű** szám van, amely osztható **5-tel**, de **nem** osztható **2-vel**?`,
      options: ['8', '9', '10', '18'],
      correctAnswer: 1,
      explanation: `Ha 5-tel osztható, de 2-vel nem, akkor az utolsó jegye csak **5** lehet! A kétjegyűek: 15, 25, 35, 45, 55, 65, 75, 85, 95 — összesen **9 darab**.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth4-h-3',
      question: `Egy kétjegyű szám osztható **5-tel**, a számjegyeinek összege pedig **9**. Melyik lehet ez a szám a **legnagyobb**?`,
      options: ['90', '45', '81', '95'],
      correctAnswer: 0,
      explanation: `Az utolsó jegy 0 vagy 5. Ha 0, az első jegy 9 → **90** ($9 + 0 = 9$). Ha 5, az első jegy 4 → **45** ($4 + 5 = 9$). A nagyobbik a **90**. (A 95 jegyösszege 14!)`,
      questionTypeBadge: 'Két feltétel',
    },
    {
      id: 'oszth4-h-4',
      question: `Öt egész szám összege **páratlan**. Legfeljebb hány **páratlan** szám lehet az öt tag között?`,
      options: ['1', '3', '4', '5'],
      correctAnswer: 3,
      explanation: `Öt páratlan szám összege: $(\\text{ptl} + \\text{ptl}) + (\\text{ptl} + \\text{ptl}) + \\text{ptl} = \\text{páros} + \\text{páros} + \\text{ptl} = \\text{páratlan}$. Tehát mind a **5** tag is lehet páratlan!`,
      questionTypeBadge: 'Paritás',
    },
    {
      id: 'oszth4-h-5',
      question: `A **2, 0, 5, 8** kártyák mindegyikét egyszer felhasználva melyik a **legkisebb páros** szám, amely **nem** osztható 10-zel?`,
      options: ['2058', '2508', '2580', '2085'],
      correctAnswer: 0,
      explanation: `Nem osztható 10-zel, így a **0** nem lehet a végén. Páros végződéshez a **2** vagy a **8** mehet a végére. Ha a **8** van a végén, az eleje 2, 0, 5 → **2058**! (Ha a 2 lenne a végén, 5008? Nem, 5082 lenne, ami sokkal nagyobb.)`,
      questionTypeBadge: 'Számkártyák',
      figure: (
        <MissingDigitPattern
          slots={[
            { value: '≠ 0', label: 'első', accent: 'rose' },
            { value: '?', label: 'második', accent: 'fixed' },
            { value: '?', label: 'harmadik', accent: 'fixed' },
            { value: '2 vagy 8', label: 'páros, de ≠ 0', accent: 'purple' },
          ]}
          maxWidth={340}
        />
      ),
    },
    {
      id: 'oszth4-h-6',
      question: `Egy dobozban cukorkák vannak. Ha **2-esével** vesszük ki őket, **1** marad. Ha **5-ösével** vesszük ki őket, **0** marad. Hány cukorka lehet a dobozban, ha **20 és 40 között** van a számuk?`,
      options: ['25 vagy 30', '25 vagy 35', '30 vagy 35', '21 vagy 35'],
      correctAnswer: 1,
      explanation: `Ha 5-ösével 0 marad, akkor a szám osztható 5-tel (25, 30, 35). Ha 2-esével 1 marad, akkor **páratlan**. A 20 és 40 közötti páratlan, 5-tel osztható számok: **25 vagy 35**.`,
      questionTypeBadge: 'Maradékos feltétel',
    },
    {
      id: 'oszth4-h-7',
      question: `A $342 + a$ összeg osztható **10-zel**, az $a$ pedig egy **egyjegyű** szám. Mennyi $a$?`,
      options: ['2', '5', '8', '0'],
      correctAnswer: 2,
      explanation: `A 342 utáni első 10-zel osztható szám a **350**. Így $342 + a = 350 \\implies a = 8$ (egyjegyűként csak a 8 jó).`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'oszth4-h-8',
      question: `Három egymást követő egész szám összege **mindig**:`,
      options: ['páros', 'páratlan', 'osztható 5-tel', 'lehet páros is és páratlan is'],
      correctAnswer: 3,
      explanation: `Próbáljuk ki! $1 + 2 + 3 = 6$ (páros), de $2 + 3 + 4 = 9$ (páratlan)! Tehát **lehet páros is és páratlan is**.`,
      questionTypeBadge: 'Paritás',
    },
    {
      id: 'oszth4-h-9',
      question: `Egy négyjegyű szám minden számjegye **páratlan**, és a szám osztható **5-tel**. Hányféle lehet az utolsó két jegye, ha a számjegyek **különbözők**?`,
      options: ['4', '5', '9', '10'],
      correctAnswer: 0,
      explanation: `Mivel minden jegye páratlan és osztható 5-tel, az utolsó jegy csak **5** lehet (a 0 páros!). Az előtte álló tízesjegy bármely más páratlan jegy lehet: **1, 3, 7 vagy 9** → ez **4** különböző végződés (15, 35, 75, 95).`,
      questionTypeBadge: 'Számjegyes feltétel',
    },
    {
      id: 'oszth4-h-10',
      question: `Peti és Sári egy-egy természetes számot gondolt. A két szám **szorzata páratlan**. Melyik állítás igaz biztosan a két szám **összegére**?`,
      options: ['Az összeg páratlan', 'Az összeg páros', 'Az összeg osztható 5-tel', 'Nem dönthető el'],
      correctAnswer: 1,
      explanation: `Ha a szorzat páratlan, akkor **mindkét** szám páratlan! Két páratlan szám összege pedig mindig **páros**.`,
      questionTypeBadge: 'Paritás',
    },
  ],
  cheatSheets: [
    {
      title: 'Páros és páratlan számok',
      items: [
        'Páros: utolsó jegye 0, 2, 4, 6 vagy 8 (a 0 is páros!).',
        'Páratlan: utolsó jegye 1, 3, 5, 7 vagy 9.',
        'Azonos paritásúak összege/különbsége páros (páratlan + páratlan = páros).',
        'Szorzat: ha van legalább egy páros tényező, a szorzat páros.',
      ],
    },
    {
      title: 'Oszthatóság 2-vel, 5-tel, 10-zel',
      items: [
        '2-vel osztható: az utolsó jegy 0, 2, 4, 6 vagy 8.',
        '5-tel osztható: az utolsó jegy 0 vagy 5 (ne felejtsd a 0-t!).',
        '10-zel osztható: az utolsó jegy 0.',
        'Ami 10-zel osztható, az 2-vel és 5-tel is osztható.',
      ],
    },
    {
      title: 'Tippek számkártyás feladatokhoz',
      items: [
        'Először mindig az utolsó jegyet kösd le (pl. 0 vagy 5)!',
        'Többjegyű szám nem kezdődhet 0-val — legkisebb számnál a 0 menjen a 2. helyre.',
        'Legnagyobb 5-tel oszthatónál sokszor jobb a 0-t tenni a végére, hogy az 5-ös elöl maradjon.',
      ],
    },
  ],
};
