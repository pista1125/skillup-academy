import type { PracticeQuizSet } from '../../../../types';
import { EratosthenesGrid, ParityPrimeDiagram, PrimeCheckSteps } from '../figures';

/**
 * 3.6 Prímszámok és összetett számok – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Prím és összetett definíciója, az 1 és a 2 különleges szerepe, prímszámok 50-ig, Eratoszthenész szitája,
 * álprím csapdák (39, 49, 51, 57), ikerprímek, két prím összege/különbsége (paritás).
 */

export const primekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'prim6-e-1',
      question: `Melyik állítás **igaz** az $1$-es számra?`,
      options: [
        `Sem nem prímszám, sem nem összetett.`,
        `A legkisebb prímszám.`,
        `A legkisebb összetett szám.`,
        `Az egyetlen egyosztós prímszám.`,
      ],
      correctAnswer: 0,
      explanation: `Az $1$-nek csak egyetlen pozitív osztója van (önmaga). A prímszámoknak **pontosan két** különböző pozitív osztójuk van, az összetett számoknak pedig legalább három, ezért az $1$ egyik csoportba sem tartozik.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'prim6-e-2',
      question: `Hány **páros** prímszám létezik?`,
      options: [`$0$`, `$1$`, `$2$`, `Végtelen sok`],
      correctAnswer: 1,
      explanation: `Egyetlen páros prímszám van: a **$2$**. Minden $2$-nél nagyobb páros szám osztható $2$-vel, tehát az $1$-en és önmagán kívül van még legalább egy osztója, így összetett.`,
      questionTypeBadge: 'A 2 szerepe',
    },
    {
      id: 'prim6-e-3',
      question: `Melyik a **legkisebb összetett** szám?`,
      options: [`$1$`, `$2$`, `$4$`, `$6$`],
      correctAnswer: 2,
      explanation: `Az $1$ nem összetett (csak 1 osztója van), a $2$ és a $3$ prímszámok. A $4$ osztói az $1, 2, 4$ (3 osztó), tehát a **$4$** a legkisebb összetett szám.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'prim6-e-4',
      question: `A rácson kiemelt négy szám közül melyik **prímszám**?`,
      options: [`$21$`, `$25$`, `$23$`, `$27$`],
      correctAnswer: 2,
      explanation: `A $21 = 3 \\cdot 7$, a $25 = 5 \\cdot 5$ és a $27 = 3 \\cdot 9$ mind összetett számok. A **$23$** csak $1$-gyel és $23$-mal osztható, így prímszám.`,
      questionTypeBadge: 'Prím felismerése',
      figure: <EratosthenesGrid max={30} hideMarks highlightNumbers={[21, 23, 25, 27]} />,
    },
    {
      id: 'prim6-e-5',
      question: `Mennyi a $10$-nél kisebb prímszámok **összege**?`,
      options: [`$18$`, `$17$`, `$15$`, `$26$`],
      correctAnswer: 1,
      explanation: `A $10$-nél kisebb prímszámok: $2, 3, 5, 7$. Összegük: $2 + 3 + 5 + 7 = 17$. (A $18$ akkor jön ki, ha tévesen az $1$-et is beleszámolod; a $15$ akkor, ha kifelejted a $2$-t.)`,
      questionTypeBadge: 'Prímszámok összege',
    },
    {
      id: 'prim6-e-6',
      question: `Hány prímszám található $1$-től $20$-ig?`,
      options: [`$7$`, `$9$`, `$8$`, `$6$`],
      correctAnswer: 2,
      explanation: `Az $1$-től $20$-ig terjedő prímszámok: $2, 3, 5, 7, 11, 13, 17, 19$ — ez összesen **$8$** darab. A $9$ és a $15$ páratlanok, de összetettek ($9 = 3 \\cdot 3$, $15 = 3 \\cdot 5$).`,
      questionTypeBadge: 'Számlálás',
    },
    {
      id: 'prim6-e-7',
      question: `Melyik szám **összetett** az alábbiak közül?`,
      options: [`$31$`, `$37$`, `$41$`, `$39$`],
      correctAnswer: 3,
      explanation: `A **$39$** számjegyeinek összege $3 + 9 = 12$, ezért osztható $3$-mal: $39 = 3 \\cdot 13$. A $31, 37, 41$ valódi prímszámok.`,
      questionTypeBadge: 'Álprím csapda',
    },
    {
      id: 'prim6-e-8',
      question: `Prímszám-e a $49$?`,
      options: [
        `Igen, mert nem osztható sem $2$-vel, sem $3$-mal, sem $5$-tel.`,
        `Nem, mert $49 = 7 \\cdot 7$.`,
        `Igen, mert a $9$-re végződő kétjegyűek prímek.`,
        `Nem, mert $49 = 3 \\cdot 17$.`,
      ],
      correctAnswer: 1,
      explanation: `A $49$ osztható $7$-tel ($49 = 7 \\cdot 7$), tehát $3$ osztója van ($1, 7, 49$), vagyis összetett szám. Az $51 = 3 \\cdot 17$, nem a $49$.`,
      questionTypeBadge: 'Próbaosztás',
      figure: (
        <PrimeCheckSteps
          targetLabel="49 = ?"
          boundLabel="Ellenőrizd: 2, 3, 5, 7"
          checks={[
            { p: 2, status: 'unknown' },
            { p: 3, status: 'unknown' },
            { p: 5, status: 'unknown' },
            { p: 7, status: 'unknown' },
          ]}
          verdict="?"
          verdictTone="unknown"
        />
      ),
    },
    {
      id: 'prim6-e-9',
      question: `Melyik két szám alkot **ikerprím-párt**?`,
      options: [`$11$ és $13$`, `$7$ és $11$`, `$9$ és $11$`, `$2$ és $3$`],
      correctAnswer: 0,
      explanation: `Az ikerprímek olyan prímszámok, amelyek különbsége $2$. A **$11$ és a $13$** mindketten prímek, és $13 - 11 = 2$. A $9$ nem prím, a $7$ és $11$ különbsége $4$, a $2$ és $3$ különbsége $1$.`,
      questionTypeBadge: 'Ikerprímek',
    },
    {
      id: 'prim6-e-10',
      question: `Két prímszám összege $19$. Mennyi a **nagyobbik** prím?`,
      options: [`$13$`, `$16$`, `$18$`, `$17$`],
      correctAnswer: 3,
      explanation: `A $19$ páratlan, ezért a két prímszám egyike biztosan páros, vagyis **$2$**. A másik prím: $19 - 2 = 17$ (és a $17$ valóban prímszám).`,
      questionTypeBadge: 'Paritás',
    },
  ],
  medium: [
    {
      id: 'prim6-m-1',
      question: `Hány prímszám van $1$-től $50$-ig?`,
      options: [`$14$`, `$15$`, `$16$`, `$17$`],
      correctAnswer: 1,
      explanation: `$1$-től $50$-ig pontosan **$15$** prímszám van: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47$.`,
      questionTypeBadge: 'Prímek 50-ig',
    },
    {
      id: 'prim6-m-2',
      question: `Hány prímszám van $30$ és $50$ **között**?`,
      options: [`$4$`, `$6$`, `$5$`, `$3$`],
      correctAnswer: 2,
      explanation: `A $30$ és $50$ közötti prímszámok: $31, 37, 41, 43, 47$ — összesen **$5$ darab**. (A $33 = 3 \\cdot 11$, a $39 = 3 \\cdot 13$ és a $49 = 7 \\cdot 7$ összetettek!)`,
      questionTypeBadge: 'Tartomány',
    },
    {
      id: 'prim6-m-3',
      question: `Eratoszthenész szitájában az $1$-től $30$-ig terjedő rácson már kihúztuk az $1$-et, valamint a $2$ és a $3$ többi többszörösét. Amikor az $5$-höz érünk, melyik lesz az **első** még ki nem húzott szám, amelyet az $5$ miatt húzunk ki?`,
      options: [`$10$`, `$15$`, `$25$`, `$35$`],
      correctAnswer: 2,
      explanation: `A $10$ és a $20$ már a $2$ többszöröseiként, a $15$ pedig a $3$ többszöröseként kiesett. Az első új szám, amelyet az $5$ szűr ki, az $5 \\cdot 5 = 25$. (A $35$ már nincs is a $30$-as rácson.)`,
      questionTypeBadge: 'Eratoszthenész szitája',
      figure: <EratosthenesGrid max={30} hideMarks />,
    },
    {
      id: 'prim6-m-4',
      question: `Az alábbi számok közül melyik **prímszám**?`,
      options: [`$51$`, `$57$`, `$53$`, `$49$`],
      correctAnswer: 2,
      explanation: `Az $51 = 3 \\cdot 17$ ($5+1=6$), az $57 = 3 \\cdot 19$ ($5+7=12$) és a $49 = 7 \\cdot 7$ mind összetett számok. Az **$53$**-at sem a $2$, sem a $3$, sem az $5$, sem a $7$ nem osztja, ezért prímszám.`,
      questionTypeBadge: 'Álprím csapda',
      figure: (
        <PrimeCheckSteps
          targetLabel="?"
          boundLabel="Ellenőrizd: 2, 3, 5, 7"
          checks={[
            { p: 2, status: 'unknown' },
            { p: 3, status: 'unknown' },
            { p: 5, status: 'unknown' },
            { p: 7, status: 'unknown' },
          ]}
          verdict="?"
          verdictTone="unknown"
        />
      ),
    },
    {
      id: 'prim6-m-5',
      question: `Két prímszám különbsége $29$. Melyik ez a két prímszám?`,
      options: [`$2$ és $31$`, `$3$ és $32$`, `$2$ és $27$`, `$11$ és $40$`],
      correctAnswer: 0,
      explanation: `Mivel a $29$ páratlan, a két prím egyikének párosnak kell lennie, vagyis a kisebbik biztosan **$2$**. A nagyobbik $2 + 29 = 31$, amely szintén prímszám.`,
      questionTypeBadge: 'Paritás',
      figure: <ParityPrimeDiagram left="?" op="−" right="?" result="29 (páratlan)" />,
    },
    {
      id: 'prim6-m-6',
      question: `Hány különböző módon írható fel a $28$ két prímszám összegeként (az összeadandók sorrendje nem számít)?`,
      options: [`$1$`, `$2$`, `$3$`, `$4$`],
      correctAnswer: 1,
      explanation: `Vizsgáljuk meg sorban a prímeket $14$-ig: $2 + 26$ (nem), **$5 + 23$** ✓, $7 + 21$ (nem), **$11 + 17$** ✓, $13 + 15$ (nem). (A $3 + 25$-ben a $25 = 5 \\cdot 5$ nem prím.) Összesen **$2$** módon.`,
      questionTypeBadge: 'Szisztematikus keresés',
    },
    {
      id: 'prim6-m-7',
      question: `Egy ikerprím-pár két tagjának összege $36$. Mennyi a két prímszám **szorzata**?`,
      options: [`$323$`, `$221$`, `$357$`, `$319$`],
      correctAnswer: 0,
      explanation: `Az ikerprímek különbsége $2$, összegük $36$, így a kisebbik $(36 - 2) : 2 = 17$, a nagyobbik $19$. Mindkettő prím, szorzatuk $17 \\cdot 19 = 323$.`,
      questionTypeBadge: 'Ikerprímek',
    },
    {
      id: 'prim6-m-8',
      question: `Hány olyan kétjegyű prímszám van, amelyben a számjegyek összege $11$?`,
      options: [`$2$`, `$4$`, `$5$`, `$3$`],
      correctAnswer: 3,
      explanation: `A $11$-es jegyösszegű kétjegyűek: $29, 38, 47, 56, 65, 74, 83, 92$. A párosak és a $65$ kiesnek, maradnak a **$29, 47, 83$** — mindhárom prímszám ($3$ darab).`,
      questionTypeBadge: 'Számjegyes feltétel',
    },
    {
      id: 'prim6-m-9',
      question: `Mennyi a $40$-nél nagyobb **legkisebb** prímszám és a $40$-nél kisebb **legnagyobb** prímszám különbsége?`,
      options: [`$2$`, `$6$`, `$4$`, `$8$`],
      correctAnswer: 2,
      explanation: `A $40$-nél nagyobb legkisebb prímszám a $41$. A $40$-nél kisebb legnagyobb prímszám a $37$ (mert $39 = 3 \\cdot 13$ összetett!). Különbségük $41 - 37 = 4$.`,
      questionTypeBadge: 'Prímek 50-ig',
    },
    {
      id: 'prim6-m-10',
      question: `Melyik számnak van **pontosan $3$** pozitív osztója?`,
      options: [`$6$`, `$9$`, `$12$`, `$15$`],
      correctAnswer: 1,
      explanation: `A **$9$** pozitív osztói: $1, 3, 9$ — pontosan $3$ darab. (Egy prím négyzetének mindig pontosan 3 osztója van.) A $6$-nak és a $15$-nek $4$, a $12$-nek $6$ osztója van.`,
      questionTypeBadge: 'Osztók száma',
    },
  ],
  hard: [
    {
      id: 'prim6-h-1',
      question: `Három különböző prímszám összege $20$. A két kisebbik szorzata $10$. Mekkora a **legnagyobb** prím?`,
      options: [`$11$`, `$13$`, `$15$`, `$17$`],
      correctAnswer: 1,
      explanation: `Három különböző prím összege páros ($20$), így a legkisebbük biztosan **$2$**. A két kisebbik szorzata $10$, tehát a második prím $10 : 2 = 5$. A harmadik: $20 - 2 - 5 = 13$ (prímszám!).`,
      questionTypeBadge: 'Három prím',
    },
    {
      id: 'prim6-h-2',
      question: `Az $1$, $4$ és $7$ számkártyákból (ismétlés nélkül) kétjegyű számokat készítünk. Hány **prímszámot** kaphatunk?`,
      options: [`$2$`, `$3$`, `$4$`, `$5$`],
      correctAnswer: 2,
      explanation: `Az alkotható kétjegyűek: $14$ (páros), **$17$** ✓, **$41$** ✓, **$47$** ✓, **$71$** ✓, $74$ (páros). Összesen **$4$** prímszámot kapunk.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'prim6-h-3',
      question: `Hány olyan $p$ prímszám létezik, amelyre $p$, $p + 2$ és $p + 4$ **mindhárman prímszámok**?`,
      options: [`$0$`, `$1$`, `$2$`, `Végtelen sok`],
      correctAnswer: 1,
      explanation: `Ha $p = 2$, akkor $2, 4, 6$ nem mind prím. Ha $p = 3$, akkor **$3, 5, 7$** mindhárom prím! Minden $p > 3$ esetén a $p, p+2, p+4$ számok közül az egyik biztosan osztható $3$-mal, így már nem lehet mindhárom prím. Tehát csak **$1$** ilyen van.`,
      questionTypeBadge: 'Prímhármas',
    },
    {
      id: 'prim6-h-4',
      question: `Két prímszám összege $43$. Mennyi a két prímszám **szorzata**?`,
      options: [`$82$`, `$41$`, `$86$`, `$123$`],
      correctAnswer: 0,
      explanation: `Mivel $43$ páratlan, az egyik prímszám biztosan **$2$**, a másik pedig $43 - 2 = 41$ (valóban prím). Szorzatuk $2 \\cdot 41 = 82$.`,
      questionTypeBadge: 'Paritás',
      figure: <ParityPrimeDiagram left="?" op="+" right="?" result="43 (páratlan)" />,
    },
    {
      id: 'prim6-h-5',
      question: `Hány prímszám esik $50$ és $60$ közé?`,
      options: [`$1$`, `$3$`, `$4$`, `$2$`],
      correctAnswer: 3,
      explanation: `A páratlan számok $50$ és $60$ között: $51 = 3 \\cdot 17$ (összetett), **$53$** (prím), $55 = 5 \\cdot 11$ (összetett), $57 = 3 \\cdot 19$ (összetett), **$59$** (prím). Összesen **$2$** darab.`,
      questionTypeBadge: 'Álprím csapda',
    },
    {
      id: 'prim6-h-6',
      question: `Egy prímszám és egy páratlan összetett szám összege $24$. Mekkora a két szám **különbsége**?`,
      options: [`$6$`, `$12$`, `$18$`, `$22$`],
      correctAnswer: 2,
      explanation: `A $24$-nél kisebb páratlan összetett számok csak a $9$, a $15$ és a $21$ (az $1$ nem összetett!). Ellenőrizzük a párjukat: $24 - 9 = 15$ (összetett), $24 - 15 = 9$ (összetett), $24 - 21 = 3$ (prím!). Tehát csak $21$ és $3$ lehet, különbségük $21 - 3 = 18$.`,
      questionTypeBadge: 'Logikai szűkítés',
    },
    {
      id: 'prim6-h-7',
      question: `Három különböző prímszám szorzata $105$. Mennyi a három prímszám **összege**?`,
      options: [`$15$`, `$17$`, `$23$`, `$13$`],
      correctAnswer: 0,
      explanation: `A $105$ végződik $5$-re, tehát egyik prímtényezője az $5$: $105 = 5 \\cdot 21 = 3 \\cdot 5 \\cdot 7$. Mindhárom prímszám, összegük $3 + 5 + 7 = 15$.`,
      questionTypeBadge: 'Szorzatból prímek',
    },
    {
      id: 'prim6-h-8',
      question: `Hány olyan $50$-nél kisebb kétjegyű prímszám van, amelynek a számjegyeit felcserélve **összetett** számot kapunk?`,
      options: [`$5$`, `$6$`, `$7$`, `$4$`],
      correctAnswer: 1,
      explanation: `Az $50$-nél kisebb kétjegyű prímek ($11$ db): $11 \\to 11$ (prím), $13 \\to 31$ (prím), $17 \\to 71$ (prím), **$19 \\to 91 = 7 \\cdot 13$** ✓, **$23 \\to 32$** ✓, **$29 \\to 92$** ✓, $31 \\to 13$ (prím), $37 \\to 73$ (prím), **$41 \\to 14$** ✓, **$43 \\to 34$** ✓, **$47 \\to 74$** ✓. Összesen **$6$** darab.`,
      questionTypeBadge: 'Számjegycsere',
    },
    {
      id: 'prim6-h-9',
      question: `Melyik az a **legkisebb** pozitív egész szám, amelytől kezdve **öt egymást követő** szám mindegyike összetett?`,
      options: [`$20$`, `$25$`, `$32$`, `$24$`],
      correctAnswer: 3,
      explanation: `A $23$ és a $29$ két egymást követő prímszám, közöttük öt összetett szám áll sorban: $24, 25, 26, 27, 28$. Ennél kisebb számoknál legfeljebb $3$ egymást követő összetett szám van ($8,9,10$; $14,15,16$; $20,21,22$). A legkisebb kezdőszám tehát a **$24$**.`,
      questionTypeBadge: 'Prímhézag',
    },
    {
      id: 'prim6-h-10',
      question: `Melyik állítás **hamis** az alábbiak közül?`,
      options: [
        `Minden $2$-nél nagyobb prímszám páratlan.`,
        `Két prímszám szorzata mindig összetett szám.`,
        `Két különböző prímszám összege mindig páros.`,
        `Az $1$ sem nem prím, sem nem összetett.`,
      ],
      correctAnswer: 2,
      explanation: `Ha az egyik prím a $2$, a másik pedig egy páratlan prím (például $2 + 3 = 5$), az összeg **páratlan** lesz, így a harmadik állítás hamis.`,
      questionTypeBadge: 'Igaz-hamis',
    },
  ],
  cheatSheets: [
    {
      title: 'Prím, összetett és az 1',
      items: [
        'Prímszám: pontosan 2 különböző pozitív osztó (1 és önmaga).',
        'Összetett szám: legalább 3 pozitív osztó (legkisebb: 4).',
        'Az 1-nek csak 1 osztója van: sem nem prím, sem nem összetett.',
        'A 2 a legkisebb prím és az egyetlen páros prímszám.',
      ],
    },
    {
      title: 'Prímszámok 50-ig (15 db)',
      items: [
        '1–20: 2, 3, 5, 7, 11, 13, 17, 19 (8 db).',
        '21–50: 23, 29, 31, 37, 41, 43, 47 (7 db).',
        'Álprím csapdák: 27 = 3·9, 39 = 3·13, 49 = 7·7, 51 = 3·17, 57 = 3·19.',
        'Ikerprímek: 2 különbségű prímek, pl. (3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43).',
      ],
    },
    {
      title: 'Paritás prímekkel',
      items: [
        'Minden 2-nél nagyobb prím páratlan.',
        'Ha két prím összege vagy különbsége páratlan → az egyikük biztosan 2!',
        'Ha három különböző prím összege páros → a legkisebbük biztosan 2!',
      ],
    },
    {
      title: 'Gyors ellenőrzés 100-ig',
      items: [
        'Elég a 2, 3, 5, 7 prímekkel ellenőrizni az oszthatóságot.',
        '3-mal osztható, ha a számjegyek összege osztható 3-mal (pl. 51: 5 + 1 = 6).',
        '7-tel való próba: vonj ki 70-et vagy 49-et (pl. 91 − 70 = 21 = 7 · 3).',
      ],
    },
  ],
};
