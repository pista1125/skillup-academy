import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  LogPowerConvertFigure,
  LogDomainCardFigure,
  LogNotableValuesFigure,
  LogSpecialCalcFigure,
  LogIdentitiesParallelFigure,
  LogForbiddenCardFigure,
  LogBaseChangeFigure,
  LogScaleRealWorldFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const logaritmusTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: 'Középszinten a logaritmus **az I. rész rövid feladataiban** szinte minden vizsgán megjelenik (2–4 pont), emellett a II. részben is előkerülhet szöveges növekedési, bomlási, pH- vagy decibel-feladatokban. A biztos pontok kulcsa a definíció magabiztos alkalmazása ($\\log_a b = c \\iff a^c = b$), a számológép helyes használata, valamint a három fő azonosság hibátlan kezelése.',
    typicalTasks: [
      'Logaritmus pontos értékének kiszámítása definícióból (pl. $\\log_2 32$, $\\log_3 \\frac{1}{27}$, $\\log_9 3$, $\\lg 0,001$).',
      'Értelmezési tartomány megadása egyszerű logaritmikus kifejezésnél (pl. $\\lg(2x - 6)$).',
      'Kifejezés összevonása vagy kiszámítása a logaritmus azonosságaival (pl. $\\log_6 4 + \\log_6 9$, $\\log_2 40 - \\log_2 5$).',
      'Logaritmus közelítő értékének kiszámítása számológéppel, vagy szöveges feladat (pH, Richter, decibel) megoldása.',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: 'Emelt szinten a logaritmus az algebra, a függvények és az egyenletek közös hídja. Az írásbeliben gyakoriak az **alapváltást igénylő egyszerűsítések**, a **paraméteres kifejezések** (pl. $\\lg 2 = a, \\lg 3 = b$ segítségével kifejezni egy másik logaritmust), a szóbeli vizsgán pedig klasszikus tétel **a logaritmus-azonosságok és az alapváltási képlet bizonyítása** a definícióból.',
    typicalTasks: [
      'A szorzat, a hányados, a hatvány és az alapváltás azonosságának levezetése a definícióból és a hatványazonosságokból.',
      'Különböző alapú logaritmusok átszámítása közös alapra ($\\log_a b = \\frac{\\log_c b}{\\log_c a}$, $\\log_{a^k} b = \\frac{1}{k}\\log_a b$).',
      'Összetett, törtes vagy gyökös logaritmikus kifejezések értékének pontos meghatározása számológép nélkül.',
      'Adott logaritmusértékek (pl. $\\log_2 3 = a$) segítségével más logaritmusok kifejezése paraméterrel.',
    ],
  },
  {
    type: 'text',
    body: 'Ha tudjuk, hogy $2^3 = 8$, akkor a **hatványozás** megadja az eredményt ($8$), a **gyökvonás** pedig megkeresi az alapot ($\\sqrt[3]{8} = 2$). De mi van akkor, ha az alapot és az eredményt ismerjük, és a **kitevőt** keressük: $2^x = 8$ vagy $2^x = 5$? Erre a kérdésre ad választ a **logaritmus**.',
  },

  // ── 1. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Mi a logaritmus? A hatványozás fordított kérdése',
  },
  {
    type: 'definition',
    term: 'A logaritmus definíciója',
    body: 'Legyen $a > 0$, $a \\ne 1$ és $b > 0$. A $b$ szám **$a$ alapú logaritmusa** — jelölése $\\log_a b$ — az a **kitevő** ($c$), amelyre az $a$ alapot emelve a $b$ számot kapjuk:\n$$\\log_a b = c \\iff a^c = b$$',
  },
  {
    type: 'figure',
    figure: <LogPowerConvertFigure />,
    caption: 'A logaritmus és a hatvány ugyanazt a kapcsolatot írja le két nézőpontból: az alap alulról az alap helyére kerül, a logaritmus értéke pedig a kitevő.',
  },
  {
    type: 'text',
    body: 'A definíciót mindig tedd fel magadnak magyar mondatként: **„Hanyadik hatványára emeljem az alapot, hogy megkapjam a mellette álló számot?”** Néhány gyors példa:\n- $\\log_2 16 = 4$, mert $2^4 = 16$.\n- $\\log_5 \\frac{1}{25} = -2$, mert $5^{-2} = \\frac{1}{25}$.\n- $\\log_9 3 = \\frac{1}{2}$, mert $9^{1/2} = \\sqrt{9} = 3$.\n- $\\log_{1/2} 8 = -3$, mert $\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$.',
  },
  {
    type: 'tip',
    title: 'Vigyázz a tört alapra és a tört argumentumra!',
    body: 'Ha az alap nagyobb $1$-nél ($a > 1$), akkor az $1$-nél kisebb pozitív számok logaritmusa **negatív** (pl. $\\log_2 \\frac{1}{4} = -2$). Ha viszont az alap $0$ és $1$ közé esik ($0 < a < 1$), akkor épp fordítva: az $1$-nél nagyobb számok logaritmusa negatív (pl. $\\log_{1/3} 9 = -2$), a $0$ és $1$ közötti számoké pedig pozitív (pl. $\\log_{1/3} \\frac{1}{9} = 2$).',
  },

  // ── 2. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Értelmezési feltételek: mikor létezik logₐ b?',
  },
  {
    type: 'rule',
    title: 'A logaritmus három értelmezési feltétele',
    body: 'A $\\log_a b$ kifejezés a valós számok halmazán pontosan akkor értelmezett, ha egyszerre teljesül:\n1. **Az alap pozitív:** $a > 0$,\n2. **Az alap nem egyenlő $1$-gyel:** $a \\ne 1$,\n3. **Az argumentum (a logaritmuson belüli szám) pozitív:** $b > 0$.\n\nMaga a logaritmus **értéke** ($c = \\log_a b$) viszont **bármilyen valós szám** lehet: pozitív, nulla vagy negatív is!',
  },
  {
    type: 'figure',
    figure: <LogDomainCardFigure />,
    caption: 'Miért tilos az $a = 1$, a $b = 0$ és a negatív szám? Mert pozitív alapú hatvány mindig pozitív ($a^x > 0$), az $1^x$ pedig mindig $1$.',
  },
  {
    type: 'text',
    body: 'Érettségi feladatokban gyakran kérdezik egy kifejezés értelmezési tartományát. Például a $\\log_{x-1}(6 - 2x)$ kifejezéshez **mindhárom** feltételt fel kell írni:\n- $x - 1 > 0 \\implies x > 1$,\n- $x - 1 \\ne 1 \\implies x \\ne 2$,\n- $6 - 2x > 0 \\implies x < 3$.\n\nEzek metszete: $x \\in \\ ]1; 2[ \\cup \\ ]2; 3[$.',
  },
  {
    type: 'tip',
    title: 'Soha ne keverd össze a b > 0 feltételt az eredménnyel!',
    body: 'A $\\log_2(-4)$ **nem létezik**, mert negatív számnak nincs valós logaritmusa. A $\\log_2\\left(\\frac{1}{4}\\right) = -2$ viszont **teljesen szabályos**: a logaritmus *eredménye* nyugodtan lehet negatív!',
  },

  // ── 3. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Nevezetes értékek és a definíciós azonosságok',
  },
  {
    type: 'rule',
    title: 'Három nevezetes érték, amelyet fejből kell tudni',
    body: 'Minden $a > 0, a \\ne 1$ alapra:\n- $\\log_a 1 = 0$ (mert $a^0 = 1$),\n- $\\log_a a = 1$ (mert $a^1 = a$),\n- $\\log_a \\frac{1}{a} = -1$ (mert $a^{-1} = \\frac{1}{a}$).',
  },
  {
    type: 'rule',
    title: 'A két definíciós azonosság (visszahelyettesítés)',
    body: 'Mivel a hatványozás ($a^x$) és a logaritmus ($\\log_a x$) egymás inverz műveletei, közvetlenül kiütik egymást:\n- **$a^{\\log_a b} = b$** minden $b > 0$-ra (a definíció szerint $\\log_a b$ pont az a kitevő, amire $a$-t emelve $b$-t kapunk),\n- **$\\log_a(a^x) = x$** minden $x \\in \\mathbb{R}$-re.',
  },
  {
    type: 'figure',
    figure: <LogNotableValuesFigure />,
    caption: 'A nevezetes értékek és a két visszahelyettesítési azonosság a leggyorsabb eszköz a számológép nélküli egyszerűsítésekhez.',
  },
  {
    type: 'text',
    body: 'A $a^{\\log_a b} = b$ azonosság különösen hasznos összetettebb kitevőknél. Például:\n$$5^{2 + \\log_5 3} = 5^2 \\cdot 5^{\\log_5 3} = 25 \\cdot 3 = 75$$',
  },

  // ── 1. Ellenőrzés ───────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $\\log_3 \\frac{1}{81}$ pontos értéke?',
        options: ['$-4$', '$\\frac{1}{4}$', '$-27$'],
        correct: 0,
        feedback: 'Mivel $3^4 = 81$, ezért $3^{-4} = \\frac{1}{81}$, tehát $\\log_3 \\frac{1}{81} = -4$.',
      },
      {
        question: 'Az alábbi kifejezések közül melyik **értelmezett** a valós számok halmazán?',
        options: ['$\\log_1 7$', '$\\log_{1/2} 8$', '$\\log_2 0$'],
        correct: 1,
        feedback: 'Az alap nem lehet $1$ ($\\log_1 7$ tilos), az argumentum pedig nem lehet $0$ ($\\log_2 0$ tilos). A $\\log_{1/2} 8 = -3$ teljesen szabályos, mert $\\frac{1}{2} > 0$, $\\frac{1}{2} \\ne 1$ és $8 > 0$.',
      },
      {
        question: 'Mennyi $7^{\\log_7 5}$ értéke?',
        options: ['$7$', '$5$', '$35$'],
        correct: 1,
        feedback: 'A definíciós azonosság szerint $a^{\\log_a b} = b$, ezért $7^{\\log_7 5} = 5$.',
      },
    ],
  },

  // ── 4. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Tízes (lg) és természetes (ln) logaritmus, számológépes számítás',
  },
  {
    type: 'definition',
    term: 'Két kitüntetett logaritmus: lg és ln',
    body: '- **Tízes alapú (Briggs-féle) logaritmus:** $\\lg x = \\log_{10} x$. A számológépeken többnyire **log** gombként szerepel.\n- **Természetes ($e$ alapú) logaritmus:** $\\ln x = \\log_e x$, ahol $e \\approx 2,71828$ az Euler-féle szám. A számológépen az **ln** gomb tartozik hozzá.',
  },
  {
    type: 'figure',
    figure: <LogSpecialCalcFigure />,
    caption: 'Ha a számológépen csak log (lg) és ln gomb van, bármilyen alapú logaritmus kiszámítható a hányadossal: $\\log_a b = \\frac{\\lg b}{\\lg a} = \\frac{\\ln b}{\\ln a}$.',
  },
  {
    type: 'rule',
    title: 'Számológépes számítás tetszőleges alapra',
    body: 'Ha a számológépeden nincs tetszőleges alapú $\\log_{\\square}\\blacksquare$ gomb, akkor bármely $a > 0, a \\ne 1, b > 0$ esetén:\n$$\\log_a b = \\frac{\\lg b}{\\lg a} = \\frac{\\ln b}{\\ln a}$$\nKönnyű megjegyezni: **a „fent” álló $b$ megy a számlálóba, a „lent” (alsó indexben) álló $a$ alap megy a nevezőbe!**',
  },
  {
    type: 'tip',
    title: 'Becsüld meg fejben, mielőtt beütöd a számológépbe!',
    body: 'A $\\log_2 20$ értékéről fejben is látszik, hogy $4$ és $5$ közé esik, mert $2^4 = 16 < 20 < 32 = 2^5$. Ha a számológép $\\frac{\\lg 2}{\\lg 20} \\approx 0,23$-at adna ki, azonnal észreveszed, hogy felcserélted a számlálót és a nevezőt! A helyes érték: $\\frac{\\lg 20}{\\lg 2} \\approx 4,32$.',
  },

  // ── 5. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'A logaritmus azonosságai: szorzat, hányados, hatvány',
  },
  {
    type: 'text',
    body: 'Mivel a logaritmus valójában **kitevő**, a hatványozás jól ismert azonosságai egy az egyben „lefordítódnak” a logaritmus nyelvére: a szorzásból összeadás, az osztásból kivonás, a hatványozásból pedig szorzás lesz.',
  },
  {
    type: 'rule',
    title: 'Szorzat logaritmusa',
    body: 'Azonos alapú logaritmusoknál pozitív tényezők szorzatának logaritmusa egyenlő a tényezők logaritmusainak összegével:\n$$\\log_a(x \\cdot y) = \\log_a x + \\log_a y \\qquad (a > 0,\\ a \\ne 1,\\ x > 0,\\ y > 0)$$',
  },
  {
    type: 'rule',
    title: 'Hányados logaritmusa',
    body: 'Pozitív számok hányadosának logaritmusa egyenlő a számláló és a nevező logaritmusának különbségével:\n$$\\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y \\qquad (a > 0,\\ a \\ne 1,\\ x > 0,\\ y > 0)$$\nSpeciális eset ($x = 1$): $\\log_a\\left(\\frac{1}{y}\\right) = -\\log_a y$.',
  },
  {
    type: 'rule',
    title: 'Hatvány és gyök logaritmusa',
    body: 'Pozitív szám hatványának logaritmusánál a kitevő kiemelhető a logaritmus elé szorzóként:\n$$\\log_a(x^k) = k \\cdot \\log_a x \\qquad (a > 0,\\ a \\ne 1,\\ x > 0,\\ k \\in \\mathbb{R})$$\nGyök esetén írd át a gyököt törtkitevővé ($\\sqrt[n]{x} = x^{1/n}$):\n$$\\log_a\\sqrt[n]{x} = \\frac{1}{n}\\log_a x$$',
  },
  {
    type: 'figure',
    figure: <LogIdentitiesParallelFigure />,
    caption: 'A három fő logaritmus-azonosság közvetlenül a három hatványazonosság tükörképe. Mindkét irányban (szétbontásra és összevonásra is) működnek!',
  },
  {
    type: 'tip',
    title: 'Páros kitevőnél vigyázz az abszolút értékre!',
    body: 'A $\\log_a(x^2) = 2\\log_a x$ átalakítás csak $x > 0$ esetén érvényes. Ha $x$ negatív is lehet ($x \\ne 0$), akkor $x^2 > 0$, tehát $\\log_a(x^2)$ létezik, de $\\log_a x$ nem! Ilyenkor a helyes azonosság: $\\log_a(x^2) = 2\\log_a|x|$.',
  },

  // ── 6. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Tipikus tilalmak: mit NEM szabad szétbontani?',
  },
  {
    type: 'text',
    body: 'A logaritmus-azonosságok kizárólag **szorzatra, hányadosra és hatványra** vonatkoznak. Összegre, különbségre, két logaritmus hányadosára vagy egy logaritmus hatványára **nem** létezik egyszerű szétbontó képlet — ezek a középszintű és emelt szintű érettségi leggyakoribb hibapontjai.',
  },
  {
    type: 'figure',
    figure: <LogForbiddenCardFigure />,
    caption: 'Ha elbizonytalanodsz egy átalakításban, helyettesíts be egyszerű 2-hatványokat (pl. $x = 4, y = 4$ vagy $x = 8, y = 2$), és azonnal kiderül, igaz-e!',
  },
  {
    type: 'rule',
    title: 'Három tiltott átalakítás',
    body: '- **Összeg/különbség nem bontható szét:** $\\log_a(x + y) \\ne \\log_a x + \\log_a y$ és $\\log_a(x - y) \\ne \\log_a x - \\log_a y$.\n- **Logaritmusok hányadosa nem egyenlő a hányados logaritmusával:** $\\frac{\\log_a x}{\\log_a y} \\ne \\log_a\\left(\\frac{x}{y}\\right)$ (a helyes formula az alapváltás: $\\frac{\\log_a x}{\\log_a y} = \\log_y x$!).\n- **A kitevő csak az argumentumról hozható előre:** $(\\log_a x)^k \\ne k\\log_a x$.',
  },

  // ── 2. Ellenőrzés ───────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $\\log_6 4 + \\log_6 9$ értéke?',
        options: ['$2$', '$6$', '$\\log_6 13$'],
        correct: 0,
        feedback: 'Szorzat logaritmusával összevonva: $\\log_6 4 + \\log_6 9 = \\log_6(4 \\cdot 9) = \\log_6 36 = 2$.',
      },
      {
        question: 'Mennyi $\\log_2 48 - \\log_2 3$ értéke?',
        options: ['$4$', '$16$', '$\\log_2 45$'],
        correct: 0,
        feedback: 'Hányados logaritmusával: $\\log_2 48 - \\log_2 3 = \\log_2\\left(\\frac{48}{3}\\right) = \\log_2 16 = 4$.',
      },
      {
        question: 'Melyik átalakítás **helyes** minden $x > 0$ esetén?',
        options: ['$\\lg(x + 10) = \\lg x + 1$', '$\\lg(10x^3) = 1 + 3\\lg x$', '$(\\lg x)^3 = 3\\lg x$'],
        correct: 1,
        feedback: 'Csak a második helyes: $\\lg(10x^3) = \\lg 10 + \\lg(x^3) = 1 + 3\\lg x$. Összeget és a logaritmus hatványát tilos szétbontani.',
      },
    ],
  },

  // ── 7. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Összevonás és szétbontás a gyakorlatban',
  },
  {
    type: 'rule',
    title: 'Kifejezések összevonása egyetlen logaritmussá (3 lépés)',
    body: 'Ha azonos alapú logaritmusokat akarsz egyetlen logaritmussá összevonni:\n1. **Szorzók bevitele kitevőbe:** minden $k\\log_a x$-et írj át $\\log_a(x^k)$ alakra!\n2. **Számok átírása logaritmusra:** ha egy $c$ konstans is szerepel, írd át $c = \\log_a(a^c)$ alakra!\n3. **Összeadás → szorzás, kivonás → osztás:** a pozitív előjelű tagok argumentumai a számlálóba, a negatív előjelűeké a nevezőbe kerülnek.',
  },
  {
    type: 'text',
    body: 'Nézzük meg egy gyors példán! Vonjuk össze: $2\\lg 5 + \\lg 4 - 1$.\n1. Szorzó bevitele: $\\lg(5^2) + \\lg 4 - 1 = \\lg 25 + \\lg 4 - 1$.\n2. A konstans átírása: $1 = \\lg 10$, tehát $\\lg 25 + \\lg 4 - \\lg 10$.\n3. Összevonás: $\\lg\\left(\\frac{25 \\cdot 4}{10}\\right) = \\lg 10 = 1$.',
  },
  {
    type: 'tip',
    title: 'Először mindig a szorzót vidd be kitevőbe!',
    body: 'Az $2\\log_3 5 + \\log_3 4$ kifejezésben **nem** szabad rögtön összeszorozni az $5$-öt és a $4$-et, mert az első tag előtt egy $2$-es szorzó áll! Előbb $2\\log_3 5 = \\log_3(5^2) = \\log_3 25$, és csak utána $\\log_3 25 + \\log_3 4 = \\log_3 100$.',
  },

  // ── 8. szakasz ──────────────────────────────────────────────
  {
    type: 'section',
    title: 'Logaritmikus skálák a való életben (pH, Richter, decibel)',
  },
  {
    type: 'text',
    body: 'A természettudományokban sok mennyiség sok nagyságrendet ölel fel (például a hangintenzitás $10^{12}$-szeres tartományban változik). Ezért **tízes alapú logaritmikus skálát** használnak: minden **tízszeres** változás mindössze **$+1$ egységet** (decibelnél $+10\\text{ dB}$-t) jelent.',
  },
  {
    type: 'figure',
    figure: <LogScaleRealWorldFigure />,
    caption: 'A pH-, a Richter- és a decibel-skála közös lényege: a szorzó tényezők a logaritmus miatt egyszerű összeadássá válnak.',
  },
  {
    type: 'rule',
    title: 'A három leggyakoribb érettségi logaritmikus képlet',
    body: 'A vizsgán a képletet mindig megadják a feladat szövegében, neked behelyettesíteni és átrendezni kell tudnod:\n- **Kémiai pH:** $\\text{pH} = -\\lg[\\text{H}^+]$ (ha a hidrogénion-koncentráció $10$-szeresére nő, a pH $1$-gyel csökken).\n- **Richter-skála:** $M = \\lg\\left(\\frac{A}{A_0}\\right)$ (ha $M$ értéke $2$-vel nagyobb, a kilengés $10^2 = 100$-szoros).\n- **Hangintenzitás-szint:** $L = 10 \\cdot \\lg\\left(\\frac{I}{I_0}\\right)$ (ha $I$ értéke $100$-szorosára nő, a zajszint $10 \\cdot \\lg 100 = 20\\text{ dB}$-lel nő).',
  },

  // ── 3. Ellenőrzés ───────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi $2\\lg 5 + \\lg 4$ pontos értéke?',
        options: ['$2$', '$1$', '$\\lg 14$'],
        correct: 0,
        feedback: '$2\\lg 5 + \\lg 4 = \\lg(5^2) + \\lg 4 = \\lg(25 \\cdot 4) = \\lg 100 = 2$.',
      },
      {
        question: 'Egy földrengés erőssége a Richter-skálán $6,5$, egy másiké $4,5$. Hányszor nagyobb az első rengés amplitúdója a másodikénál?',
        options: ['$2$-szer', '$20$-szor', '$100$-szor'],
        correct: 2,
        feedback: 'A magnitúdók különbsége $6,5 - 4,5 = 2$, tehát $\\lg\\frac{A_1}{A_2} = 2 \\implies \\frac{A_1}{A_2} = 10^2 = 100$.',
      },
      {
        question: 'Ha egy hangforrás intenzitása $1000$-szeresére nő, mennyivel nő a zajszint ($L = 10\\lg\\frac{I}{I_0}$)?',
        options: ['$3\\text{ dB}$-lel', '$30\\text{ dB}$-lel', '$1000\\text{ dB}$-lel'],
        correct: 1,
        feedback: '$\\Delta L = 10\\lg(1000) = 10 \\cdot 3 = 30\\text{ dB}$.',
      },
    ],
  },

  // ── 9. szakasz (EMELT) ──────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'A logaritmus-azonosságok bizonyítása a definícióból',
  },
  {
    type: 'text',
    levels: EMELT,
    body: 'Emelt szinten (főleg a szóbeli érettségin) elvárt, hogy a logaritmus azonosságait **szigorúan be tudd bizonyítani** a definíció ($a^{\\log_a b} = b$) és a hatványozás azonosságai, valamint az exponenciális függvény szigorú monotonitása ($a^u = a^v \\iff u = v$) segítségével.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A szorzat, hányados és hatvány logaritmusának bizonyítása',
    body: 'Legyen $a > 0, a \\ne 1$, továbbá $x > 0, y > 0$, és jelöljük $u = \\log_a x$, $v = \\log_a y$. Ekkor a definíció szerint $a^u = x$ és $a^v = y$.\n\n1. **Szorzat logaritmusa:** $x \\cdot y = a^u \\cdot a^v = a^{u+v}$. A logaritmus definíciója szerint ez pontosan azt jelenti, hogy $\\log_a(x \\cdot y) = u + v = \\log_a x + \\log_a y$.\n2. **Hányados logaritmusa:** $\\frac{x}{y} = \\frac{a^u}{a^v} = a^{u-v}$, amiből definíció szerint $\\log_a\\left(\\frac{x}{y}\\right) = u - v = \\log_a x - \\log_a y$.\n3. **Hatvány logaritmusa ($k \\in \\mathbb{R}$):** $x^k = (a^u)^k = a^{k \\cdot u}$, amiből definíció szerint $\\log_a(x^k) = k \\cdot u = k \\cdot \\log_a x$.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp: mit ne felejts el kimondani!',
    body: 'A bizonyítás elején **mindig mondd ki az értelmezési feltételeket** ($a > 0, a \\ne 1, x > 0, y > 0$), a végén pedig hivatkozz arra, hogy az $f(t) = a^t$ exponenciális függvény szigorúan monoton (ezért $a^p = a^q$-ból egyértelműen következik $p = q$). Ez a két mondat garantálja a maximális pontszámot a szóbelin!',
  },

  // ── 10. szakasz (EMELT) ─────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Áttérés más alapú logaritmusra és következményei',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az alapváltási képlet és bizonyítása',
    body: 'Bármely $a, b, c > 0$ és $a \\ne 1, c \\ne 1$ esetén:\n$$\\log_a b = \\frac{\\log_c b}{\\log_c a}$$\n**Bizonyítás:** Legyen $x = \\log_a b$, azaz $a^x = b$. Vegyük mindkét oldal $c$ alapú logaritmusát (mivel mindkét oldal pozitív): $\\log_c(a^x) = \\log_c b \\implies x \\cdot \\log_c a = \\log_c b$. Mivel $a \\ne 1$, ezért $\\log_c a \\ne 0$, így oszthatunk vele: $x = \\frac{\\log_c b}{\\log_c a}$.',
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LogBaseChangeFigure />,
    caption: 'Az alapváltási képletből három villámgyors érettségi eszköz következik: a reciprok-szabály, a láncszabály és az alap hatványának kiemelése.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az alapváltás három fontos következménye',
    body: '1. **Reciprok-szabály ($b \\ne 1$):** válasszuk $c = b$-t az alapváltásban!\n$$\\log_a b = \\frac{\\log_b b}{\\log_b a} = \\frac{1}{\\log_b a} \\quad \\Longleftrightarrow \\quad \\log_a b \\cdot \\log_b a = 1$$\n2. **Láncszabály ($b \\ne 1$):**\n$$\\log_a b \\cdot \\log_b c = \\frac{\\lg b}{\\lg a} \\cdot \\frac{\\lg c}{\\lg b} = \\frac{\\lg c}{\\lg a} = \\log_a c$$\n3. **Alap hatványa ($k \\ne 0$):**\n$$\\log_{a^k} b = \\frac{\\log_a b}{\\log_a(a^k)} = \\frac{1}{k}\\log_a b$$\nÁltalánosabban: $\\log_{a^k}(b^m) = \\frac{m}{k}\\log_a b$ — az argumentum kitevője a **számlálóba**, az alap kitevője a **nevezőbe** kerül!',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor válassz közös alapot?',
    body: 'Ha egy kifejezésben olyan alapok jelennek meg, mint $2, 4, 8, \\sqrt{2}$ (vagy $3, 9, \\frac{1}{3}$), **mindet írd át a legkisebb közös prímalapra** (itt $2$-re, illetve $3$-ra) a $\\log_{a^k} b = \\frac{1}{k}\\log_a b$ szabállyal! Így percek alatt eltűnnek a különböző alapok.',
  },

  // ── 11. szakasz (EMELT) ─────────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Összetett logaritmikus kifejezések és paraméteres kifejezés',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres kifejezés stratégiája (pl. lg 2 = a, lg 3 = b)',
    body: 'Gyakori emelt szintű feladattípus: adott pl. $\\lg 2 = a$ és $\\lg 3 = b$, fejezzük ki $\\log_6 15$-öt $a$ és $b$ segítségével!\n1. **Áttérés a megadott alapra:** válts át arra az alapra, amelyik az adatokban szerepel (itt $10$-es alapra): $\\log_6 15 = \\frac{\\lg 15}{\\lg 6}$.\n2. **Prímtényezős felbontás:** bontsd fel a számokat prímtényezőkre ($6 = 2 \\cdot 3$, $15 = 3 \\cdot 5$).\n3. **Az 5-ös trükk tízes alapnál:** ha $\\lg 5$ jelenik meg, ne ess kétségbe — használd az $5 = \\frac{10}{2}$ trükköt: $\\lg 5 = \\lg\\frac{10}{2} = 1 - \\lg 2 = 1 - a$!\n4. **Behelyettesítés:** $\\log_6 15 = \\frac{\\lg 3 + \\lg 5}{\\lg 2 + \\lg 3} = \\frac{b + 1 - a}{a + b}$.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Jegyezd meg a lg 5 = 1 − lg 2 trükköt!',
    body: 'Tízes alapú logaritmusnál az $5$-öst szinte soha nem adják meg külön paraméterként, mert $5 = \\frac{10}{2}$ miatt $\\lg 5 = 1 - \\lg 2$ (és fordítva: $\\lg 2 = 1 - \\lg 5$). Ugyanígy például $6$-os alapnál $\\log_6 3 = 1 - \\log_6 2$.',
  },

  // ── 4. Ellenőrzés (EMELT) ───────────────────────────────────
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mennyi $\\log_2 5 \\cdot \\log_5 8$ pontos értéke?',
        options: ['$3$', '$4$', '$\\frac{3}{5}$'],
        correct: 0,
        feedback: 'A láncszabály szerint $\\log_2 5 \\cdot \\log_5 8 = \\log_2 8 = 3$.',
      },
      {
        question: 'Mennyi $\\log_9 27$ értéke a $\\log_{a^k}(b^m) = \\frac{m}{k}\\log_a b$ szabállyal?',
        options: ['$\\frac{2}{3}$', '$\\frac{3}{2}$', '$3$'],
        correct: 1,
        feedback: '$\\log_9 27 = \\log_{3^2}(3^3) = \\frac{3}{2}\\log_3 3 = \\frac{3}{2}$.',
      },
      {
        question: 'Ha $\\lg 2 = a$, akkor mennyi $\\lg 50$ az $a$ paraméterrel kifejezve?',
        options: ['$2 - a$', '$1 + a$', '$5a$'],
        correct: 0,
        feedback: '$50 = \\frac{100}{2}$, ezért $\\lg 50 = \\lg 100 - \\lg 2 = 2 - a$.',
      },
      {
        question: 'Melyik egyenlőség teljesül minden $a, b > 0$ és $a, b \\ne 1$ esetén?',
        options: ['$\\log_a b = -\\log_b a$', '$\\log_a b = \\frac{1}{\\log_b a}$', '$\\log_a b = \\log_b a$'],
        correct: 1,
        feedback: 'Az alapváltási képletből $c = b$ választással $\\log_a b = \\frac{\\log_b b}{\\log_b a} = \\frac{1}{\\log_b a}$.',
      },
    ],
  },

  // ── Összefoglalás ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Definíció:** $\\log_a b = c \\iff a^c = b$ (értelmezési feltételek: $a > 0$, $a \\ne 1$, $b > 0$).',
      '**Nevezetes értékek és visszahelyettesítés:** $\\log_a 1 = 0$, $\\log_a a = 1$, $\\log_a\\frac{1}{a} = -1$; $a^{\\log_a b} = b$ és $\\log_a(a^x) = x$.',
      '**Két speciális logaritmus:** $\\lg x = \\log_{10} x$, $\\ln x = \\log_e x$; számológéppel $\\log_a b = \\frac{\\lg b}{\\lg a} = \\frac{\\ln b}{\\ln a}$.',
      '**Három fő azonosság ($x, y > 0$):** $\\log_a(xy) = \\log_a x + \\log_a y$, $\\log_a\\frac{x}{y} = \\log_a x - \\log_a y$, $\\log_a(x^k) = k\\log_a x$.',
      '**Tilalmak:** összeget/különbséget ($\\log_a(x \\pm y)$), logaritmusok hányadosát ($\\frac{\\log_a x}{\\log_a y}$) és $(\\log_a x)^k$-t nem szabad szétbontani!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Bizonyítási séma:** $u = \\log_a x \\iff a^u = x$, hatványazonosság alkalmazása, majd visszaírás logaritmusra (az $a^t$ szigorú monotonitására hivatkozva).',
      '**Alapváltás és következményei:** $\\log_a b = \\frac{\\log_c b}{\\log_c a}$, $\\log_a b = \\frac{1}{\\log_b a}$, $\\log_a b \\cdot \\log_b c = \\log_a c$, $\\log_{a^k}(b^m) = \\frac{m}{k}\\log_a b$.',
      '**Paraméteres kifejezés:** térj át a megadott alapra, bonts prímtényezőkre, és használd a $\\lg 5 = 1 - \\lg 2$ trükköt!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a kidolgozott feladatokban, hogyan működnek ezek az azonosságok konkrét középszintű és emelt szintű érettségi példákban, és mire figyelj a tipikus hibáknál!',
  },
];
