import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CircleLineIntersections,
  EliminationFlow,
  GaussStaircase,
  LineParabolaCases,
  SubstitutionFlow,
  SymmetricVieteDiagram,
  TwoLinesCases,
  WordProblemModel,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.2 Egyenletrendszerek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const egyenletrendszerekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a **kétismeretlenes lineáris egyenletrendszer** szinte minden érettségi feladatsorban előkerül: önálló **3–4 pontos** feladatként az I. részben, illetve **10–12 pontos szöveges, geometriai vagy sorozatos feladat** motorjaként a II. részben. Biztosan kell tudnod a **behelyettesítő** és az **egyenlő együtthatók módszerét**, a két egyenes metszéspontjaként való **grafikus értelmezést**, és nem szabad elfelejtened, hogy a megoldás **rendezett számpár** $(x; y)$, nem pusztán egyetlen szám! A 2024-es vizsgaleírás szerint a másodfokú (nemlineáris) és a háromismeretlenes egyenletrendszerek középszinten **nem** szerepelnek.`,
    typicalTasks: [
      'Oldja meg a valós számok halmazán a $\\begin{cases} 2x + y = 7 \\\\ 3x - 2y = 7 \\end{cases}$ egyenletrendszert!',
      'Számítsa ki az $y = 2x - 1$ és az $x + 2y = 8$ egyenesek metszéspontjának koordinátáit!',
      'Egy moziba $30$ jegyet vettek összesen $57\\ 000$ Ft-ért. A diákjegy $1500$ Ft, a felnőttjegy $2500$ Ft. Hány diákjegyet vettek?',
      'Egy számtani sorozat $3.$ tagja $11$, a $7.$ tagja $23$. Határozza meg az első tagot ($a_1$) és a differenciát ($d$)!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a kétismeretlenes lineáris rendszerek rutineszközök, és a 2024-es vizsgaleírás értelmében **kizárólag emelt szinten** jelennek meg az egyszerű **másodfokú (nemlineáris) egyenletrendszerek** (pl. egyenes + parabola, kör + egyenes, szimmetrikus rendszerek) és a **háromismeretlenes lineáris rendszerek** (pl. másodfokú függvény $a, b, c$ együtthatóinak meghatározása három pontból). Emellett gyakoriak a **paraméteres lineáris rendszerek** (mely $p$ értékre van $0$, $1$ vagy végtelen sok megoldás). Emelten a **helyes párba rendezés** $(x_1; y_1)$, $(x_2; y_2)$ és a kikötések ellenőrzése kulcsfontosságú pontszerzési feltétel.`,
    typicalTasks: [
      'Oldja meg a valós számpárok halmazán a $\\begin{cases} x^2 + y^2 = 25 \\\\ x + y = 7 \\end{cases}$ egyenletrendszert!',
      'Oldja meg a $\\begin{cases} x + y = 5 \\\\ xy = 6 \\end{cases}$ szimmetrikus egyenletrendszert!',
      'Határozza meg az $f(x) = ax^2 + bx + c$ másodfokú függvényt, ha grafikonja átmegy az $(1; 6)$, $(-1; 2)$ és $(2; 11)$ pontokon!',
      'Mely $k$ valós értékek esetén nincs megoldása a $\\begin{cases} kx + 2y = 5 \\\\ 3x + y = 4 \\end{cases}$ egyenletrendszernek?',
    ],
  },
  {
    type: 'text',
    body: `Sok valós és matematikai problémában **egyszerre több ismeretlen** szerepel — például egy diákjegy és egy felnőttjegy darabszáma, egy téglalap két oldala, vagy egy egyenes és egy kör metszéspontjának két koordinátája. Egyetlen egyenlet ilyenkor nem elég: általában **ahány ismeretlenünk van, annyi független egyenletre** van szükség ahhoz, hogy egyértelmű megoldást kapjunk.`,
  },

  // ── 1. Mi az egyenletrendszer, és mi a megoldása? ───────────
  { type: 'section', title: 'Mi az egyenletrendszer, és mi a megoldása?' },
  {
    type: 'definition',
    term: 'Egyenletrendszer és megoldása',
    body: `**Egyenletrendszernek** nevezzük két vagy több egyenlet együttesét, amelyeknek a **közös megoldásait** keressük. Kétismeretlenes rendszer jelölése kapcsos zárójellel:

$$
\\begin{cases}
a_1 x + b_1 y = c_1 \\\\
a_2 x + b_2 y = c_2
\\end{cases}
$$

A rendszer **megoldása** minden olyan **rendezett számpár** $(x_0; y_0)$, amelyet behelyettesítve **mindkét egyenlet egyszerre igazzá válik**.`,
  },
  {
    type: 'rule',
    title: 'Mitől lineáris (elsőfokú) egy egyenletrendszer?',
    body: `Egy kétismeretlenes egyenletrendszert **lineárisnak** (elsőfokúnak) nevezünk, ha minden egyenletében az ismeretlenek csak az **első hatványon** szerepelnek, és nem fordul elő bennük az ismeretlenek szorzata ($xy$), sem gyök, törtnevező vagy magasabb hatvány ($x^2, y^2$).

- **Lineáris:** $2x - 5y = 11$ és $x + 3y = 0$.
- **Nemlineáris (másodfokú):** $x^2 + y^2 = 25$, $y = x^2 - 3x$, vagy $xy = 12$.`,
  },
  {
    type: 'tip',
    title: 'A megoldás mindig számpár (vagy számhármas)!',
    body: `Az érettségin gyakori hiba, hogy miután valaki megkapja $x = 3$-at, lezárja a feladatot. Egy kétismeretlenes egyenletrendszer megoldása **mindig** tartalmazza $x$-et és $y$-t is, és a sorrend is számít: $(3; 2) \\ne (2; 3)$. Ha több megoldás van, írd ki őket külön párokként: $(x_1; y_1)$ és $(x_2; y_2)$.`,
  },

  // ── 2. Kétismeretlenes lineáris rendszer grafikus jelentése ─
  { type: 'section', title: 'Kétismeretlenes lineáris rendszer grafikus jelentése' },
  {
    type: 'text',
    body: `Egy kétismeretlenes lineáris egyenlet ($ax + by = c$, ahol $a$ és $b$ nem egyszerre $0$) megoldáshalmaza a koordináta-sík egy **egyenese**. Ezért egy kétismeretlenes lineáris egyenletrendszer megoldása geometriailag nem más, mint **két egyenes közös pontjainak (metszéspontjának) megkeresése**.`,
  },
  {
    type: 'figure',
    figure: <TwoLinesCases />,
    caption: 'Két egyenes a síkon pontosan háromféle helyzetben lehet: **metsző** ($1$ közös pont), **párhuzamos** ($0$ közös pont) vagy **egybeeső** (végtelen sok közös pont).',
  },
  {
    type: 'rule',
    title: 'Meredekség és tengelymetszet alapján (y = mx + b alak)',
    body: `Ha mindkét egyenletet kifejezzük $y$-ra ($y = m_1 x + b_1$ és $y = m_2 x + b_2$), azonnal leolvasható a megoldások száma:

- **$m_1 \\ne m_2$:** a két egyenes meredeksége különböző $\\Rightarrow$ **metszők**, pontosan **$1$ megoldás** van.
- **$m_1 = m_2$ és $b_1 \\ne b_2$:** azonos meredekség, különböző $y$-tengelymetszet $\\Rightarrow$ **párhuzamosak**, **$0$ megoldás** van.
- **$m_1 = m_2$ és $b_1 = b_2$:** azonos egyenlet $\\Rightarrow$ **egybeesők**, **végtelen sok megoldás** van (az egyenes minden pontja).`,
  },
  {
    type: 'tip',
    title: 'Grafikus leolvasás vs. algebrai számolás',
    body: `Ha az érettségi feladat két egyenes metszéspontját kéri, **mindig algebrai úton** számold ki a koordinátákat! A rajzról leolvasott érték (főleg ha tört, pl. $\\frac{7}{3}$) pontatlan lehet, és a javítási útmutató a számolást pontozza — a vázlat viszont kiváló ellenőrzés arra, hogy jó síknegyedben jársz-e.`,
  },

  // ── 3. Behelyettesítő módszer ───────────────────────────────
  { type: 'section', title: 'Behelyettesítő módszer' },
  {
    type: 'text',
    body: `A **behelyettesítő módszer** alapötlete pofonegyszerű: az egyik egyenletből kifejezzük az egyik ismeretlent a másik segítségével, majd ezt a kifejezést beírjuk a **másik egyenletbe**. Így egyetlen, egyismeretlenes egyenletet kapunk, amelyet már könnyedén megoldunk.`,
  },
  {
    type: 'figure',
    figure: <SubstitutionFlow />,
    caption: 'A behelyettesítő módszer akkor a leggyorsabb, ha valamelyik ismeretlen együtthatója **$1$ vagy $-1$** — ilyenkor elkerülöd a törteket!',
  },
  {
    type: 'rule',
    title: 'A behelyettesítő módszer 4 lépése',
    body: `1. **Válassz és fejezz ki:** Keress egy olyan ismeretlent, amelynek az együtthatója $1$ vagy $-1$ (pl. $y$ vagy $-x$), és fejezd ki abból az egyenletből.
2. **Helyettesíts a MÁSIK egyenletbe:** Írd be a kapott kifejezést a másik egyenletbe (zárójelben, hogy az előjelet ne rontsd el!), majd oldd meg az így kapott egyismeretlenes egyenletet.
3. **Számold ki a másik ismeretlent:** A kapott számértéket írd vissza az 1. lépésben kapott kifejezésbe.
4. **Ellenőrizz:** Helyettesítsd be a kapott $(x; y)$ párt az **eredeti** rendszer mindkét egyenletébe!`,
  },
  {
    type: 'tip',
    title: 'Soha ne ugyanabba az egyenletbe írd vissza!',
    body: `Ha az (1)-es egyenletből fejezted ki $y$-t, és véletlenül **visszaírod ugyanabba az (1)-es egyenletbe**, mindig $0 = 0$ azonosságot kapsz — ez nem azt jelenti, hogy végtelen sok megoldás van, hanem hogy elfelejtetted használni a (2)-es egyenletet!`,
  },

  // ── 4. Egyenlő együtthatók módszere ─────────────────────────
  { type: 'section', title: 'Egyenlő együtthatók módszere' },
  {
    type: 'text',
    body: `Ha egyik ismeretlen együtthatója sem $1$ vagy $-1$ (például $2x + 3y = 13$ és $5x - 2y = 4$), akkor a behelyettesítés csúnya törtekhez vezetne. Ilyenkor sokkal tisztább és gyorsabb az **egyenlő együtthatók (eliminációs) módszere**: az egyenleteket alkalmas számokkal megszorozzuk úgy, hogy az egyik ismeretlen együtthatói **egymás ellentettjei** legyenek, majd **összeadjuk** a két egyenletet.`,
  },
  {
    type: 'figure',
    figure: <EliminationFlow />,
    caption: 'A $+6y$ és a $-6y$ összeadáskor kioltja egymást ($0$), így azonnal egyetlen egyismeretlenes egyenlet marad ($19x = 38$).',
  },
  {
    type: 'rule',
    title: 'Miért jobb ellentett együtthatókat csinálni és összeadni?',
    body: `Bár két egyenlő együtthatójú egyenletet ki is lehet vonni egymásból, a kivonásnál rendkívül könnyű elrontani a negatív tagok előjelét (pl. $-3y - (-3y)$ vagy $5 - (-7)$).

**Biztosabb stratégia:** szorozz úgy, hogy a kiszemelt ismeretlen együtthatói **ellentett előjelűek** legyenek (pl. $+6y$ és $-6y$), és **add össze** a két egyenletet!

Ne feledd: ha egy egyenletet megszorzol egy $k \\ne 0$ számmal, a **bal és a jobb oldal minden egyes tagját** meg kell szorozni $k$-val!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mi a $\\begin{cases} x + y = 9 \\\\ x - y = 3 \\end{cases}$ egyenletrendszer megoldása?',
        options: ['$(3; 6)$', '$(6; 3)$', '$(5; 4)$', '$(7; 2)$'],
        correct: 1,
        feedback: 'A két egyenletet összeadva $y$ kiesik: $2x = 12 \\Rightarrow x = 6$. Visszaírva: $6 + y = 9 \\Rightarrow y = 3$. Ellenőrzés: $6 + 3 = 9$ és $6 - 3 = 3$.',
      },
      {
        question: 'Melyik számpár megoldása a $\\begin{cases} 2x + y = 8 \\\\ 3x - y = 7 \\end{cases}$ rendszernek?',
        options: ['$(3; 2)$', '$(2; 4)$', '$(4; 0)$', '$(1; 6)$'],
        correct: 0,
        feedback: 'Összeadva: $5x = 15 \\Rightarrow x = 3$. Az elsőből: $2 \\cdot 3 + y = 8 \\Rightarrow y = 2$. Ellenőrzés a másodikban: $3 \\cdot 3 - 2 = 7$.',
      },
      {
        question: 'A $\\begin{cases} 2x + 3y = 12 \\\\ 5x - 4y = 7 \\end{cases}$ rendszerben mivel érdemes szorozni a két egyenletet, hogy az $y$ essen ki összeadáskor?',
        options: [
          'Az elsőt $3$-mal, a másodikat $4$-gyel',
          'Az elsőt $4$-gyel, a másodikat $3$-mal',
          'Az elsőt $5$-tel, a másodikat $2$-vel',
          'Az elsőt $-4$-gyel, a másodikat $3$-mal',
        ],
        correct: 1,
        feedback: 'Az elsőt $4$-gyel szorozva $+12y$, a másodikat $3$-mal szorozva $-12y$ lesz, így összeadáskor az $y$ azonnal kiesik.',
      },
    ],
  },

  // ── 5. Különleges esetek: 0 és végtelen sok megoldás ────────
  { type: 'section', title: 'Különleges esetek: 0 és végtelen sok megoldás' },
  {
    type: 'text',
    body: `Előfordul, hogy elimináció vagy behelyettesítés közben **mindkét ismeretlen egyszerre kiesik**. Nem rontottál el semmit! Ilyenkor a két egyenes vagy párhuzamos, vagy egybeesik — a megmaradó számegyenlőség dönti el, melyik eset áll fenn.`,
  },
  {
    type: 'rule',
    title: 'Ellentmondás vs. azonosság',
    body: `Ha az átalakítás során mindkét ismeretlen eltűnik:

- **Hamis állítás (ellentmondás)** marad, például $0 = 5$ vagy $0 = -3$: a két egyenes **párhuzamos**, az egyenletrendszernek **nincs megoldása** ($M = \\emptyset$).
- **Igaz állítás (azonosság)** marad, például $0 = 0$ vagy $6 = 6$: a két egyenlet egymás többszöröse, a két egyenes **egybeesik**, ezért **végtelen sok megoldás** van.

Végtelen sok megoldás esetén a megoldáshalmazt paraméteresen adhatjuk meg: pl. ha az egyenlet $2x + y = 5$, akkor minden $(t; 5 - 2t)$ pár ($t \\in \\mathbb{R}$) megoldás.`,
  },
  {
    type: 'rule',
    title: 'Gyors együttható-arány teszt',
    body: `A $\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}$ rendszerben (ha $a_2, b_2, c_2 \\ne 0$):

- $\\dfrac{a_1}{a_2} \\ne \\dfrac{b_1}{b_2} \\iff$ **pontosan $1$ megoldás** (metsző egyenesek).
- $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2} \\iff$ **$0$ megoldás** (párhuzamos egyenesek).
- $\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2} \\iff$ **végtelen sok megoldás** (egybeeső egyenesek).`,
  },
  {
    type: 'tip',
    title: 'Végtelen sok megoldás ≠ „minden számpár megoldás”!',
    body: `Nagyon fontos különbség: ha a rendszer $x + y = 4$ és $2x + 2y = 8$, akkor végtelen sok megoldása van, de **nem tetszőleges** $(x; y)$ pár megoldás! Például $(1; 1)$ nem megoldás, mert $1 + 1 = 2 \\ne 4$. Csak az egyenesen lévő pontok, vagyis az $(x; 4 - x)$ alakú párok megoldások.`,
  },

  // ── 6. Szöveges feladatok két ismeretlennel ─────────────────
  { type: 'section', title: 'Szöveges feladatok két ismeretlennel' },
  {
    type: 'text',
    body: `A középszintű érettségi egyik kedvenc feladattípusa, amikor egy hétköznapi helyzetet (vásárlás, jegyek, keverés, mozgás, számjegyek, életkor, geometria) kétismeretlenes egyenletrendszerrel kell modellezni. Sok szöveges feladat sokkal átláthatóbb két ismeretlennel ($x$ és $y$), mint ha görcsösen egyetlen ismeretlennel próbálnád felírni.`,
  },
  {
    type: 'figure',
    figure: <WordProblemModel />,
    caption: 'A szöveges feladat kulcsa: jelöld ki tisztán (mértékegységgel!) a két ismeretlent, és keress a szövegben két független összefüggést!',
  },
  {
    type: 'rule',
    title: 'Tipikus kétismeretlenes szöveges minták',
    body: `- **Darabszám + összérték (jegy, érme, csomag):** $x + y = N$ és $p_1 x + p_2 y = S$.
- **Kétjegyű szám számjegyei:** ha a tízesek helyén $x$, az egyesek helyén $y$ áll ($1 \\le x \\le 9$, $0 \\le y \\le 9$), akkor a szám értéke **$10x + y$**, a felcserélt számjegyekkel kapott szám pedig **$10y + x$**.
- **Folyón való hajózás / széllel szemben repülés:** folyásirányban a sebesség $v + c$, árral szemben $v - c$ (ahol $v$ a hajó állóvízi, $c$ a folyó sebessége).
- **Keverési feladat:** két különböző töménységű oldatból $x$ és $y$ kg-ot keverünk: össztömeg $x + y = M$, oldott anyag tömege $p_1 x + p_2 y = p \\cdot M$.`,
  },
  {
    type: 'tip',
    title: 'Szöveges feladatnál a szövegbe is ellenőrizz vissza!',
    body: `Ha a felírt egyenletrendszert jól oldottad meg, de rosszul fordítottad le a szöveget, az egyenletbe való visszahelyettesítés nem buktatja le a hibát. Mindig olvasd újra a feladat szövegét a kapott $x, y$ értékekkel, és ellenőrizd a **realitást** is (darabszám csak nemnegatív egész lehet, sebesség és oldalhossz csak pozitív!).`,
  },

  // ── 7. Törtes és zárójeles lineáris egyenletrendszerek ──────
  { type: 'section', title: 'Törtes és zárójeles lineáris egyenletrendszerek' },
  {
    type: 'text',
    body: `Az érettségin az egyenletrendszerek gyakran nincsenek „konyhakész” $ax + by = c$ alakban: zárójelek, törtek vagy akár az ismeretlenek a nevezőben (pl. $\\frac{1}{x}, \\frac{1}{y}$) szerepelnek. Ilyenkor az első lépés mindig a **rendezés normálalakra** (vagy alkalmas új ismeretlen bevezetése).`,
  },
  {
    type: 'rule',
    title: 'Hogyan kezeljük a törteket és zárójeleket?',
    body: `1. **Számnevezős törtek:** Szorozd meg az egész egyenletet a nevezők legkisebb közös többszörösével! Vigyázz a törtvonal előtti mínuszjelre: $-\\dfrac{x - 2}{3}$ szorzásakor zárójelbe tedd a számlálót!
2. **Zárójelek:** Bontsd fel a zárójeleket, majd rendezd az $x$-es és $y$-os tagokat a bal, a konstansokat a jobb oldalra ($ax + by = c$).
3. **Ismeretlen a nevezőben (reciprokos rendszer):** Ha az egyenletekben $\\dfrac{1}{x}$ és $\\dfrac{1}{y}$ szerepel (kikötés: $x \\ne 0, y \\ne 0$), vezess be új ismeretleneket:
$$
u = \\frac{1}{x}, \\qquad v = \\frac{1}{y}.
$$
Így a rendszer azonnal egyszerű lineáris rendszerré válik $u$-ra és $v$-re! A végén ne felejtsd el visszaszámolni $x = \\frac{1}{u}$ és $y = \\frac{1}{v}$ értékét.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Hány megoldása van a $\\begin{cases} 2x - 6y = 10 \\\\ x - 3y = 4 \\end{cases}$ egyenletrendszernek?',
        options: ['Pontosan $1$ megoldás', '$0$ megoldás', 'Végtelen sok megoldás', '$2$ megoldás'],
        correct: 1,
        feedback: 'A második egyenletet $2$-vel szorozva $2x - 6y = 8$, ami ellentmond az első egyenletnek ($2x - 6y = 10$). A két egyenes párhuzamos, nincs megoldás.',
      },
      {
        question: 'Egy kétjegyű szám számjegyeinek összege $11$. Ha felcseréljük a számjegyeket, $27$-tel nagyobb számot kapunk. Melyik ez a szám?',
        options: ['$47$', '$74$', '$38$', '$56$'],
        correct: 0,
        feedback: '$x + y = 11$ és $(10y + x) - (10x + y) = 27 \\Rightarrow 9(y - x) = 27 \\Rightarrow y - x = 3$. Összeadva $2y = 14 \\Rightarrow y = 7$, $x = 4$, tehát a szám $47$ (és $74 - 47 = 27$).',
      },
      {
        question: 'Mi a $\\begin{cases} \\dfrac{1}{x} + \\dfrac{1}{y} = 5 \\\\[6pt] \\dfrac{1}{x} - \\dfrac{1}{y} = 1 \\end{cases}$ egyenletrendszer megoldása ($x, y \\ne 0$)?',
        options: [
          '$(3; 2)$',
          '$\\left(\\dfrac{1}{3};\\ \\dfrac{1}{2}\\right)$',
          '$\\left(\\dfrac{1}{2};\\ \\dfrac{1}{3}\\right)$',
          '$(2; 3)$',
        ],
        correct: 1,
        feedback: 'Legyen $u = \\frac{1}{x}, v = \\frac{1}{y}$. Ekkor $u + v = 5$ és $u - v = 1$, ahonnan $u = 3, v = 2$. Visszaalakítva: $x = \\frac{1}{3}$ és $y = \\frac{1}{2}$.',
      },
    ],
  },

  // ── 8. Másodfokú (nemlineáris) egyenletrendszerek (EMELT) ───
  {
    type: 'section',
    levels: EMELT,
    title: 'Másodfokú (nemlineáris) egyenletrendszerek',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `A 2024-es érettségi vizsgaleírás szerint a **másodfokú (nemlineáris) egyenletrendszerek kizárólag emelt szinten** szerepelnek. A leggyakoribb eset, amikor **az egyik egyenlet elsőfokú (lineáris), a másik másodfokú** — geometriailag ez egy **egyenes és egy parabola** vagy egy **egyenes és egy kör** (esetleg hiperbola) metszéspontjainak megkeresése.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LineParabolaCases />,
    caption: 'Egyenes és parabola kölcsönös helyzete: a behelyettesítés után kapott másodfokú egyenlet **diszkriminánsa** ($D = b^2 - 4ac$) adja meg a metszéspontok számát ($2$, $1$ érintési pont, vagy $0$).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az elsőfokú + másodfokú rendszer aranyszabálya',
    body: `1. **Mindig az ELSŐFOKÚ egyenletből** fejezd ki az egyik ismeretlent (pl. $y = mx + b$)!
2. **Helyettesítsd be** a másodfokú egyenletbe! Egy egyismeretlenes másodfokú egyenletet kapsz ($ax^2 + bx + c = 0$).
3. **Oldd meg** (megoldóképlettel vagy szorzattá alakítással), így $0$, $1$ vagy $2$ értéket kapsz ($x_1$, $x_2$).
4. **Páronként számold ki** a hozzájuk tartozó $y_1$, $y_2$ értékeket az **elsőfokú** kifejezésből!
5. **Ellenőrizz** mindegyik számpárral a kiinduló rendszerben!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CircleLineIntersections />,
    caption: 'Az $x^2 + y^2 = 25$ kör és az $x + y = 7$ egyenes két pontban metszi egymást: $P_1(3; 4)$ és $P_2(4; 3)$. A megoldásokat mindig **összetartozó párokban** add meg!',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Miért az elsőfokúba helyettesíts vissza, és ne a másodfokúba?',
    body: `Ha $x_1 = 3$-at a másodfokú $x^2 + y^2 = 25$ egyenletbe írnád vissza, akkor $y^2 = 16 \\Rightarrow y = \\pm 4$ adódna — csakhogy $(3; -4)$ **nem** elégíti ki az $x + y = 7$ egyenletet (hamis gyök)! Az elsőfokú $y = 7 - x$ egyenletbe visszaírva viszont azonnal és egyértelműen az igazi párt ($y_1 = 4$) kapod.`,
  },

  // ── 9. Szimmetrikus egyenletrendszerek és a Viète-trükk (EMELT)
  {
    type: 'section',
    levels: EMELT,
    title: 'Szimmetrikus egyenletrendszerek és a Viète-trükk',
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Szimmetrikus egyenletrendszer',
    body: `Egy kétismeretlenes egyenletrendszert **szimmetrikusnak** nevezünk, ha $x$ és $y$ felcserélésekor a rendszer változatlan marad (pl. $x + y = 7$ és $xy = 12$, vagy $x^2 + y^2 = 25$ és $xy = 12$).

Fontos következmény: ha $(a; b)$ megoldása egy szimmetrikus rendszernek, akkor a felcserélt **$(b; a)$ számpár is** garantáltan megoldása!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SymmetricVieteDiagram />,
    caption: 'A Viète-formulák megfordítása: ha ismerjük két szám összegét ($s = x + y$) és szorzatát ($p = xy$), akkor a két szám a $t^2 - st + p = 0$ másodfokú egyenlet két gyöke.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szimmetrikus rendszerek átalakítása (s, p behelyettesítés)',
    body: `Ha a rendszerben $x + y$, $xy$, $x^2 + y^2$ vagy $x^3 + y^3$ szerepel, vezesd be az $s = x + y$ és $p = xy$ új ismeretleneket a következő azonosságokkal:

- $x^2 + y^2 = (x + y)^2 - 2xy = s^2 - 2p$
- $(x - y)^2 = (x + y)^2 - 4xy = s^2 - 4p$
- $x^3 + y^3 = (x + y)^3 - 3xy(x + y) = s^3 - 3sp$

Miután megkaptad $(s; p)$-t, oldd meg a $t^2 - st + p = 0$ segédegyenletet! Minden valós gyökpár ($t_1 \\ne t_2$) **két** megoldást ad: $(t_1; t_2)$ és $(t_2; t_1)$. (Ha $s^2 - 4p < 0$, az adott $(s; p)$-hez nincs valós megoldás!)`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Hány valós megoldása van a $\\begin{cases} y = x^2 \\\\ y = 2x - 5 \\end{cases}$ egyenletrendszernek?',
        options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
        correct: 0,
        feedback: 'Egyenlővé téve: $x^2 - 2x + 5 = 0$. A diszkrimináns $D = (-2)^2 - 4 \\cdot 1 \\cdot 5 = 4 - 20 = -16 < 0$, így nincs valós metszéspont.',
      },
      {
        question: 'Melyik másodfokú segédegyenlet gyökei adják a $\\begin{cases} x + y = 8 \\\\ xy = 15 \\end{cases}$ rendszer megoldásait?',
        options: [
          '$t^2 + 8t + 15 = 0$',
          '$t^2 - 8t + 15 = 0$',
          '$t^2 - 15t + 8 = 0$',
          '$t^2 - 8t - 15 = 0$',
        ],
        correct: 1,
        feedback: 'A Viète-egyenlet $t^2 - st + p = 0$, itt $s = 8$ és $p = 15$, tehát $t^2 - 8t + 15 = 0$. Gyökei $3$ és $5$, a megoldások: $(3; 5)$ és $(5; 3)$.',
      },
      {
        question: 'Mely számpárok megoldásai a $\\begin{cases} x^2 + y^2 = 13 \\\\ xy = 6 \\end{cases}$ rendszernek?',
        options: [
          'Csak $(2; 3)$ és $(3; 2)$',
          '$(2; 3), (3; 2), (-2; -3), (-3; -2)$',
          '$(2; 3)$ és $(-2; -3)$',
          '$(1; 6), (6; 1), (-1; -6), (-6; -1)$',
        ],
        correct: 1,
        feedback: '$(x + y)^2 = x^2 + y^2 + 2xy = 13 + 12 = 25 \\Rightarrow x + y = 5$ vagy $x + y = -5$. Mindkét eset két-két szimmetrikus párt ad: $(2; 3), (3; 2)$ és $(-2; -3), (-3; -2)$ — összesen $4$ megoldás!',
      },
    ],
  },

  // ── 10. Háromismeretlenes lineáris egyenletrendszerek (EMELT)
  {
    type: 'section',
    levels: EMELT,
    title: 'Háromismeretlenes lineáris egyenletrendszerek (Gauss-módszer)',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Háromismeretlenes ($x, y, z$) lineáris egyenletrendszerekkel emelt szinten gyakran találkozol: például amikor egy $f(x) = ax^2 + bx + c$ parabola egyenletét kell meghatározni három adott pontból, vagy egy háromszereplős szöveges feladatot kell megoldani. A cél mindig ugyanaz: **szisztematikusan csökkentsük az ismeretlenek számát** $3 \\to 2 \\to 1$-re!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <GaussStaircase />,
    caption: 'A Gauss-elimináció lényege: először **ugyanazt** az egy ismeretlent (itt az $x$-et) küszöböld ki két különböző egyenletpárból, így egy $2 \\times 2$-es rendszert kapsz, majd alulról felfelé fejtsd vissza a megoldást!',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A 3×3-as rendszer megoldásának biztos menetrendje',
    body: `1. **Válassz egy „áldozat” ismeretlent** (amelynek egyszerű az együtthatója, pl. $1$ vagy $-1$, vagy már eleve hiányzik valamelyik egyenletből!).
2. **Küszöböld ki UGYANAZT az ismeretlent** az (1)–(2) és az (1)–(3) egyenletpárból (vagy helyettesítsd be az egyikből a másik kettőbe). Kapsz egy **kétismeretlenes** rendszert.
3. **Oldd meg a $2 \\times 2$-es rendszert**, majd a kapott két értékkel számold ki a harmadik ismeretlent az egyik legegyszerűbb eredeti egyenletből.
4. **Ellenőrizz mindhárom** eredeti egyenletben!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne küszöbölj ki két különböző ismeretlent!',
    body: `Gyakori időrabló hiba 3×3-as rendszernél: az első párból kiejtik $x$-et (marad $y, z$), a második párból pedig $y$-t (marad $x, z$) — így továbbra is $3$ ismeretlened van! Mindig **ugyanazt** az ismeretlent ejtsd ki mindkét párból, hogy valódi $2 \\times 2$-es rendszert kapj.`,
  },

  // ── 11. Paraméteres lineáris egyenletrendszerek (EMELT) ─────
  {
    type: 'section',
    levels: EMELT,
    title: 'Paraméteres lineáris egyenletrendszerek megoldásszáma',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten kedvelt feladat, amikor a lineáris egyenletrendszer együtthatói között egy **paraméter** (pl. $p$, $k$ vagy $m$) is szerepel, és azt kérdezik: mely paraméterértékekre van a rendszernek **pontosan $1$**, **$0$** vagy **végtelen sok** megoldása.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres 2×2-es rendszer vizsgálata determinánssal (fődetermináns)',
    body: `A $\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}$ rendszerben a keresztbe szorzott különbség (a **fődetermináns**):

$$
D = a_1 b_2 - a_2 b_1.
$$

- **Ha $D \\ne 0$:** a két egyenes meredeksége különböző $\\Rightarrow$ **pontosan $1$ megoldás** van.
- **Ha $D = 0$:** a két egyenes párhuzamos vagy egybeeső! Ekkor a $D = 0$-ból kapott **konkrét paraméterértékeket egyenként helyettesítsd vissza** az eredeti rendszerbe, és nézd meg, hogy **ellentmondást** ($0$ megoldás) vagy **azonosságot** (végtelen sok megoldás) kapsz-e!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Miért jobb D = 0-t használni, mint az a₁/a₂ = b₁/b₂ törtet?',
    body: `Ha a paraméter a nevezőbe kerülne (pl. $p = 0$), az arányos felírásnál $0$-val osztanál és elveszíthetsz egy esetet. A szorzat alakú $a_1 b_2 - a_2 b_1 = 0$ feltétel **soha nem oszt nullával**, minden kritikus paraméterértéket megtalál — utána pedig a konkrét értékek visszahelyettesítése 100%-osan eldönti, hogy $0$ vagy végtelen sok megoldás van!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mi a $\\begin{cases} x + y + z = 6 \\\\ y + z = 5 \\\\ z = 3 \\end{cases}$ lépcsős egyenletrendszer megoldása?',
        options: ['$(1; 2; 3)$', '$(2; 1; 3)$', '$(1; 3; 2)$', '$(3; 2; 1)$'],
        correct: 0,
        feedback: 'Alulról felfelé: $z = 3$, ebből $y + 3 = 5 \\Rightarrow y = 2$, majd $x + 2 + 3 = 6 \\Rightarrow x = 1$.',
      },
      {
        question: 'Ha egy $3 \\times 3$-as rendszerben az (1) és (2) egyenletből $z$-t küszöböltük ki, melyik ismeretlent kell kiküszöbölni az (1) és (3) egyenletből?',
        options: ['Az $x$-et', 'Az $y$-t', 'Szintén a $z$-t', 'Bármelyiket'],
        correct: 2,
        feedback: 'Ugyanazt az ismeretlent ($z$-t) kell kiküszöbölni, hogy két darab, csak $x$-et és $y$-t tartalmazó egyenletet kapjunk.',
      },
      {
        question: 'Mely $p$ valós számra nincs megoldása a $\\begin{cases} px + 2y = 5 \\\\ 3x + y = 4 \\end{cases}$ rendszernek?',
        options: ['$p = 3$', '$p = 6$', '$p = -6$', '$p = \\dfrac{3}{2}$'],
        correct: 1,
        feedback: '$D = p \\cdot 1 - 3 \\cdot 2 = p - 6 = 0 \\Rightarrow p = 6$. Visszaírva: $6x + 2y = 5$ és (a másodikat $2$-vel szorozva) $6x + 2y = 8$, ami ellentmondás ($0$ megoldás).',
      },
      {
        question: 'Mely $k$ értékre van végtelen sok megoldása a $\\begin{cases} 2x - 4y = 6 \\\\ x - 2y = k \\end{cases}$ rendszernek?',
        options: ['$k = 6$', '$k = 12$', '$k = 3$', '$k = -3$'],
        correct: 2,
        feedback: 'Az első egyenletet $2$-vel elosztva $x - 2y = 3$. Ahhoz, hogy a két egyenes egybeessen (végtelen sok megoldás), $k = 3$-nak kell lennie.',
      },
    ],
  },

  // ── Összefoglalás + átvezetés ───────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      'A kétismeretlenes lineáris egyenletrendszer megoldása egy **rendezett számpár** $(x; y)$, amely mindkét egyenletet kielégíti.',
      '**Grafikusan** két egyenes közös pontját keressük: metszők ($1$ megoldás), párhuzamosak ($0$ megoldás, ellentmondás: pl. $0 = 5$), egybeesők (végtelen sok megoldás, azonosság: $0 = 0$).',
      '**Behelyettesítés:** ha van $1$ vagy $-1$ együtthatójú ismeretlen, fejezd ki és írd be a **másik** egyenletbe.',
      '**Egyenlő együtthatók:** szorozz ellentett együtthatókra (a jobb oldalt is!), majd add össze a két egyenletet.',
      '**Szöveges feladatnál** mindig írd le mit jelöl $x$ és $y$ (mértékegységgel), és a végén a szövegbe is ellenőrizz vissza!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      'A lineáris rendszerek mellett emelt szinten a **másodfokú (nemlineáris)**, a **szimmetrikus**, a **háromismeretlenes ($3 \\times 3$)** és a **paraméteres** rendszerek is vizsgaanyagok.',
      '**Elsőfokú + másodfokú rendszer:** mindig az **elsőfokúból** fejezz ki, a kapott $x$-eket is az **elsőfokúba** írd vissza, és páronként add meg a megoldásokat: $(x_1; y_1)$, $(x_2; y_2)$.',
      '**Szimmetrikus rendszer:** $s = x + y$, $p = xy$, majd Viète-egyenlet: $t^2 - st + p = 0$; minden $t_1 \\ne t_2$ gyökpár mindkét sorrendben ($(t_1; t_2)$ és $(t_2; t_1)$) megoldás.',
      '**Háromismeretlenes rendszer:** ugyanazt az $1$ ismeretlent küszöböld ki két párból $\\to$ $2 \\times 2$-es rendszer $\\to$ visszafejtés $\\to$ ellenőrzés mindhárom egyenletben.',
      '**Paraméteres $2 \\times 2$-es rendszer:** $D = a_1 b_2 - a_2 b_1 \\ne 0$ esetén $1$ megoldás; a $D = 0$ eseteket egyenként helyettesítsd vissza ($0$ vs. végtelen sok megoldás).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a $11$ lépésről lépésre megoldott példát, az $5$ leggyakoribb érettségi hibát és a pontozott érettségi mintafeladatokat!',
  },
];
