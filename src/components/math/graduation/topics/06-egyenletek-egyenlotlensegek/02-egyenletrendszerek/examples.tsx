import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CircleLineIntersections,
  EliminationFlow,
  GaussStaircase,
  SubstitutionFlow,
  TwoLinesCases,
  WordProblemModel,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.2 Egyenletrendszerek – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const egyenletrendszerekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Számpár ellenőrzése egyenletrendszerben',
    difficulty: 1,
    basedOn: 'Mi az egyenletrendszer, és mi a megoldása?',
    problem:
      'Döntse el behelyettesítéssel, hogy a $(3; 4)$ és a $(4; 3)$ számpárok közül melyik megoldása a $\\begin{cases} 3x - y = 5 \\\\ x + 2y = 11 \\end{cases}$ egyenletrendszernek!',
    steps: [
      {
        text: '**Próbáljuk ki a $(3; 4)$ számpárt ($x = 3, y = 4$):**\n- Első egyenlet: $3 \\cdot 3 - 4 = 9 - 4 = 5$ (igaz).\n- Második egyenlet: $3 + 2 \\cdot 4 = 3 + 8 = 11$ (igaz).',
      },
      {
        text: '**Próbáljuk ki a $(4; 3)$ számpárt ($x = 4, y = 3$):**\n- Első egyenlet: $3 \\cdot 4 - 3 = 12 - 3 = 9 \\ne 5$ (hamis).\nMár az első egyenlet sem teljesül, így $(4; 3)$ nem megoldás.',
      },
    ],
    answer: 'A $(3; 4)$ számpár megoldása a rendszernek, a $(4; 3)$ nem megoldása (a sorrend számít!).',
  },
  {
    type: 'example',
    title: 'Két egyenes metszéspontjának meghatározása',
    difficulty: 1,
    basedOn: 'Kétismeretlenes lineáris rendszer grafikus jelentése',
    problem: 'Számítsa ki az $e_1: y = 2x - 1$ és az $e_2: x + 2y = 8$ egyenesek metszéspontjának koordinátáit!',
    figure: <TwoLinesCases />,
    steps: [
      {
        text: 'A két egyenes metszéspontjának $(x; y)$ koordinátái mindkét egyenes egyenletét kielégítik, tehát a $\\begin{cases} y = 2x - 1 \\\\ x + 2y = 8 \\end{cases}$ rendszert kell megoldanunk.',
      },
      {
        text: 'Az első egyenletből $y$ már ki van fejezve; írjuk be a másodikba: $x + 2(2x - 1) = 8$.',
      },
      {
        text: 'Bontsuk fel a zárójelet és rendezzük: $x + 4x - 2 = 8 \\Rightarrow 5x = 10 \\Rightarrow x = 2$.',
      },
      {
        text: 'Számoljuk ki $y$-t az első egyenletből: $y = 2 \\cdot 2 - 1 = 3$. Ellenőrzés a másodikban: $2 + 2 \\cdot 3 = 8$ ✓.',
      },
    ],
    answer: 'A két egyenes metszéspontja: $M(2; 3)$.',
  },
  {
    type: 'example',
    title: 'Lineáris rendszer megoldása behelyettesítéssel',
    difficulty: 1,
    basedOn: 'Behelyettesítő módszer',
    problem: 'Oldja meg a valós számpárok halmazán a $\\begin{cases} x - 3y = -5 \\\\ 2x + 5y = 23 \\end{cases}$ egyenletrendszert!',
    figure: <SubstitutionFlow />,
    steps: [
      {
        text: '**1. Kifejezés:** Az első egyenletben $x$ együtthatója $1$, ezért innen fejezzük ki $x$-et: $x = 3y - 5$.',
      },
      {
        text: '**2. Behelyettesítés a második egyenletbe:** $2(3y - 5) + 5y = 23 \\Rightarrow 6y - 10 + 5y = 23 \\Rightarrow 11y = 33 \\Rightarrow y = 3$.',
      },
      {
        text: '**3. Visszahelyettesítés:** $x = 3 \\cdot 3 - 5 = 4$.',
      },
      {
        text: '**4. Ellenőrzés:** $4 - 3 \\cdot 3 = 4 - 9 = -5$ ✓ és $2 \\cdot 4 + 5 \\cdot 3 = 8 + 15 = 23$ ✓.',
      },
    ],
    answer: 'A rendszer megoldása: $x = 4$, $y = 3$, vagyis a $(4; 3)$ számpár.',
  },
  {
    type: 'example',
    title: 'Lineáris rendszer egyenlő együtthatók módszerével',
    difficulty: 2,
    basedOn: 'Egyenlő együtthatók módszere',
    problem: 'Oldja meg a valós számok halmazán a $\\begin{cases} 3x + 4y = 18 \\\\ 5x - 2y = 4 \\end{cases}$ egyenletrendszert!',
    figure: <EliminationFlow />,
    steps: [
      {
        text: 'Az $y$ együtthatói $+4$ és $-2$. Ha a második egyenletet megszorozzuk $2$-vel, akkor $+4y$ és $-4y$ lesz (ellentett együtthatók!): $\\begin{cases} 3x + 4y = 18 \\\\ 10x - 4y = 8 \\end{cases}$.',
      },
      {
        text: 'Adjuk össze a két egyenletet tagonként: $(3x + 10x) + (4y - 4y) = 18 + 8 \\Rightarrow 13x = 26 \\Rightarrow x = 2$.',
      },
      {
        text: 'Írjuk vissza $x = 2$-t az első egyenletbe: $3 \\cdot 2 + 4y = 18 \\Rightarrow 6 + 4y = 18 \\Rightarrow 4y = 12 \\Rightarrow y = 3$.',
      },
      {
        text: '**Ellenőrzés:** $3 \\cdot 2 + 4 \\cdot 3 = 6 + 12 = 18$ ✓ és $5 \\cdot 2 - 2 \\cdot 3 = 10 - 6 = 4$ ✓.',
      },
    ],
    answer: 'A megoldás: $(2; 3)$.',
  },
  {
    type: 'example',
    title: 'Ellentmondásra vezető (párhuzamos) egyenletrendszer',
    difficulty: 2,
    basedOn: 'Különleges esetek: 0 és végtelen sok megoldás',
    problem: 'Oldja meg a $\\begin{cases} 2x - 6y = 10 \\\\ 3x - 9y = 12 \\end{cases}$ egyenletrendszert!',
    steps: [
      {
        text: 'Tegyük ellentetté az $x$ együtthatóit: az első egyenletet szorozzuk $3$-mal, a másodikat $-2$-vel: $\\begin{cases} 6x - 18y = 30 \\\\ -6x + 18y = -24 \\end{cases}$.',
      },
      {
        text: 'Adjuk össze a két egyenletet: $(6x - 6x) + (-18y + 18y) = 30 - 24 \\Rightarrow 0 = 6$.',
      },
      {
        text: 'Mivel $0 = 6$ hamis állítás (ellentmondás), nincs olyan $(x; y)$ számpár, amely mindkét egyenletet kielégíti. (Geometriailag két párhuzamos egyenes: $y = \\frac{1}{3}x - \\frac{5}{3}$ és $y = \\frac{1}{3}x - \\frac{4}{3}$.)',
      },
    ],
    answer: 'Az egyenletrendszernek nincs megoldása ($M = \\emptyset$).',
  },
  {
    type: 'example',
    title: 'Folyón való hajózás (szöveges feladat)',
    difficulty: 2,
    basedOn: 'Szöveges feladatok két ismeretlennel',
    problem:
      'Egy motorcsónak a folyón lefelé $48\\text{ km}$-t $2$ óra alatt tesz meg, míg ugyanezt a $48\\text{ km}$-es szakaszt folyással szemben (felfelé) $3$ óra alatt. Mekkora a motorcsónak sebessége állóvízben, és mekkora a folyó sebessége?',
    figure: <WordProblemModel />,
    steps: [
      {
        text: '**Ismeretlenek:** legyen $v$ a csónak állóvízi sebessége ($\\text{km/h}$), $c$ pedig a folyó sebessége ($\\text{km/h}$), ahol $v > c > 0$.',
      },
      {
        text: '**Egyenletek:** Lefelé a sebesség $v + c = \\dfrac{48}{2} = 24$, felfelé pedig $v - c = \\dfrac{48}{3} = 16$.',
      },
      {
        text: '**Megoldás:** A két egyenletet összeadva $c$ kiesik: $2v = 40 \\Rightarrow v = 20$. Visszaírva: $20 + c = 24 \\Rightarrow c = 4$.',
      },
      {
        text: '**Szöveges ellenőrzés:** Lefelé $20 + 4 = 24\\text{ km/h}$-val $2$ óra alatt $48\\text{ km}$-t, felfelé $20 - 4 = 16\\text{ km/h}$-val $3$ óra alatt $48\\text{ km}$-t tesz meg ✓.',
      },
    ],
    answer: 'A motorcsónak állóvízi sebessége $20\\text{ km/h}$, a folyó sebessége $4\\text{ km/h}$.',
  },
  {
    type: 'example',
    title: 'Reciprokos egyenletrendszer új ismeretlennel',
    difficulty: 2,
    basedOn: 'Törtes és zárójeles lineáris egyenletrendszerek',
    problem:
      'Oldja meg a valós számpárok halmazán a $\\begin{cases} \\dfrac{2}{x} + \\dfrac{3}{y} = 2 \\\\[6pt] \\dfrac{4}{x} - \\dfrac{3}{y} = 1 \\end{cases}$ egyenletrendszert!',
    steps: [
      {
        text: '**1. Kikötés:** A nevezők nem lehetnek nullák, tehát $x \\ne 0$ és $y \\ne 0$.',
      },
      {
        text: '**2. Új ismeretlenek:** Legyen $u = \\dfrac{1}{x}$ és $v = \\dfrac{1}{y}$. Ekkor a rendszer lineáris lesz: $\\begin{cases} 2u + 3v = 2 \\\\ 4u - 3v = 1 \\end{cases}$.',
      },
      {
        text: '**3. Megoldás $u, v$-re:** Összeadva a két egyenletet: $6u = 3 \\Rightarrow u = \\dfrac{1}{2}$. Visszaírva az elsőbe: $2 \\cdot \\dfrac{1}{2} + 3v = 2 \\Rightarrow 1 + 3v = 2 \\Rightarrow v = \\dfrac{1}{3}$.',
      },
      {
        text: '**4. Visszaalakítás és ellenőrzés:** $x = \\dfrac{1}{u} = 2$ és $y = \\dfrac{1}{v} = 3$ (teljesítik a kikötést). Ellenőrzés: $\\dfrac{2}{2} + \\dfrac{3}{3} = 1 + 1 = 2$ ✓ és $\\dfrac{4}{2} - \\dfrac{3}{3} = 2 - 1 = 1$ ✓.',
      },
    ],
    answer: 'A megoldás: $(2; 3)$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Egyenes és parabola metszéspontjai (másodfokú rendszer)',
    difficulty: 2,
    basedOn: 'Másodfokú (nemlineáris) egyenletrendszerek',
    problem: 'Oldja meg a valós számpárok halmazán a $\\begin{cases} y = x^2 - 2x \\\\ y = x + 4 \\end{cases}$ egyenletrendszert!',
    figure: <CircleLineIntersections />,
    steps: [
      {
        text: 'Mindkét egyenletben $y$ van kifejezve, tegyük egyenlővé a jobb oldalakat: $x^2 - 2x = x + 4$.',
      },
      {
        text: 'Rendezzük $0$-ra: $x^2 - 3x - 4 = 0$. Szorzattá alakítva: $(x - 4)(x + 1) = 0$, ahonnan $x_1 = 4$ és $x_2 = -1$.',
      },
      {
        text: 'Számoljuk ki a hozzájuk tartozó $y$ értékeket az **elsőfokú** ($y = x + 4$) egyenletből:\n- $x_1 = 4 \\Rightarrow y_1 = 4 + 4 = 8$,\n- $x_2 = -1 \\Rightarrow y_2 = -1 + 4 = 3$.',
      },
      {
        text: '**Ellenőrzés a parabolában is:** $4^2 - 2 \\cdot 4 = 8$ ✓ és $(-1)^2 - 2(-1) = 1 + 2 = 3$ ✓.',
      },
    ],
    answer: 'A két megoldáspár: $(4; 8)$ és $(-1; 3)$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Szimmetrikus rendszer megoldása Viète-trükkel',
    difficulty: 3,
    basedOn: 'Szimmetrikus egyenletrendszerek és a Viète-trükk',
    problem: 'Oldja meg a valós számpárok halmazán a $\\begin{cases} x^2 + y^2 = 29 \\\\ x + y = 7 \\end{cases}$ egyenletrendszert!',
    steps: [
      {
        text: 'Használjuk az $x^2 + y^2 = (x + y)^2 - 2xy$ azonosságot! Mivel $x + y = 7$, behelyettesítve: $29 = 7^2 - 2xy \\Rightarrow 29 = 49 - 2xy$.',
      },
      {
        text: 'Ebből $2xy = 20 \\Rightarrow xy = 10$. Tehát ismerjük a két szám összegét ($s = 7$) és szorzatát ($p = 10$).',
      },
      {
        text: 'A Viète-segédegyenlet: $t^2 - 7t + 10 = 0 \\Rightarrow (t - 2)(t - 5) = 0$, gyökei $t_1 = 2$ és $t_2 = 5$.',
      },
      {
        text: 'A rendszer szimmetrikus, így mindkét sorrend megoldás: $(2; 5)$ és $(5; 2)$. Ellenőrzés: $2^2 + 5^2 = 4 + 25 = 29$ ✓ és $2 + 5 = 7$ ✓.',
      },
    ],
    answer: 'A két megoldáspár: $(2; 5)$ és $(5; 2)$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Másodfokú függvény meghatározása három pontból (3×3-as rendszer)',
    difficulty: 3,
    basedOn: 'Háromismeretlenes lineáris egyenletrendszerek (Gauss-módszer)',
    problem:
      'Határozza meg az $f(x) = ax^2 + bx + c$ másodfokú függvény $a, b, c$ együtthatóit, ha grafikonja átmegy az $(1; 6)$, $(-1; 2)$ és $(2; 11)$ pontokon!',
    figure: <GaussStaircase />,
    steps: [
      {
        text: 'Írjuk be a három pont koordinátáit az $y = ax^2 + bx + c$ egyenletbe:\n(1) $a + b + c = 6$\n(2) $a - b + c = 2$\n(3) $4a + 2b + c = 11$.',
      },
      {
        text: 'Vonjuk ki (2)-t (1)-ből — így $a$ és $c$ is egyszerre kiesik! $2b = 4 \\Rightarrow b = 2$.',
      },
      {
        text: 'Írjuk vissza $b = 2$-t az (1) és (3) egyenletbe:\n(1\') $a + c = 4$\n(3\') $4a + c = 7$.',
      },
      {
        text: 'Vonjuk ki (1\')-t (3\')-ből: $3a = 3 \\Rightarrow a = 1$, ahonnan $c = 4 - 1 = 3$. Ellenőrzés: $f(1) = 1 + 2 + 3 = 6$ ✓, $f(-1) = 1 - 2 + 3 = 2$ ✓, $f(2) = 4 + 4 + 3 = 11$ ✓.',
      },
    ],
    answer: '$a = 1$, $b = 2$, $c = 3$, vagyis a függvény $f(x) = x^2 + 2x + 3$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres lineáris rendszer megoldásszámának vizsgálata',
    difficulty: 3,
    basedOn: 'Paraméteres lineáris egyenletrendszerek megoldásszáma',
    problem:
      'Vizsgálja meg a $p$ valós paraméter értékétől függően a $\\begin{cases} px + 4y = 6 \\\\ x + py = 3 \\end{cases}$ egyenletrendszer megoldásainak számát!',
    steps: [
      {
        text: '**1. Fődetermináns:** $D = a_1 b_2 - a_2 b_1 = p \\cdot p - 1 \\cdot 4 = p^2 - 4 = (p - 2)(p + 2)$.',
      },
      {
        text: '**2. $D \\ne 0$ eset ($p \\ne 2$ és $p \\ne -2$):** a két egyenes nem párhuzamos, ezért a rendszernek **pontosan $1$ megoldása** van.',
      },
      {
        text: '**3. $p = 2$ eset:** a rendszer $\\begin{cases} 2x + 4y = 6 \\\\ x + 2y = 3 \\end{cases}$. Az első egyenlet pontosan a második $2$-szerese, tehát a két egyenes egybeesik $\\Rightarrow$ **végtelen sok megoldás** van (minden $(3 - 2t; t)$ pár, $t \\in \\mathbb{R}$).',
      },
      {
        text: '**4. $p = -2$ eset:** a rendszer $\\begin{cases} -2x + 4y = 6 \\\\ x - 2y = 3 \\end{cases}$. A másodikat $-2$-vel szorozva $-2x + 4y = -6$, ami ellentmond az első egyenletnek ($6 \\ne -6$) $\\Rightarrow$ **$0$ megoldás** van.',
      },
    ],
    answer:
      'Ha $p \\in \\mathbb{R} \\setminus \\{-2; 2\\}$, akkor $1$ megoldás; ha $p = 2$, akkor végtelen sok megoldás; ha $p = -2$, akkor nincs megoldás.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Visszahelyettesítés ugyanabba az egyenletbe (0 = 0)',
    wrong: 'Az (1) $x + 2y = 7$ egyenletből kifejezem $x = 7 - 2y$, majd visszaírom (1)-be: $(7 - 2y) + 2y = 7 \\Rightarrow 7 = 7$, tehát végtelen sok megoldás van.',
    why: 'Ha egy egyenletből kifejezett ismeretlent **ugyanabba** az egyenletbe helyettesítesz vissza, mindig azonosságot kapsz, hiszen a (2)-es egyenletet fel sem használtad!',
    right: 'Az (1)-ből kifejezett $x = 7 - 2y$ kifejezést **mindig a (2)-es (másik)** egyenletbe helyettesítsd be!',
  },
  {
    type: 'mistake',
    title: 'Csak x megadása y nélkül',
    wrong: 'Kijött, hogy $x = 4$, kész a feladat, aláhúzom a $4$-et.',
    why: 'Kétismeretlenes egyenletrendszer megoldása egy **rendezett számpár** $(x; y)$. Ha csak $x$-et adod meg, az érettségi javítási útmutató szerint elveszíted a $y$ kiszámítására és a végső válaszra járó pontokat.',
    right: 'Miután megvan $x$, mindig számold ki $y$-t is, és a végén írd le együtt: $(x; y) = (4; 3)$.',
  },
  {
    type: 'mistake',
    title: 'Egyenlő együtthatóknál a jobb oldal beszorzásának elfelejtése',
    wrong: 'A $2x + 3y = 7$ egyenletet $2$-vel szorozva: $4x + 6y = 7$.',
    why: 'Az egyenlet mérlegelve szerint ha a bal oldalt $2$-vel szorzod, a **jobb oldalt is** kötelező $2$-vel szorozni, különben megváltozik az egyenlet megoldáshalmaza.',
    right: 'Minden egyes tagot szorozz meg: $2x + 3y = 7 \\quad / \\cdot 2 \\implies 4x + 6y = 14$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Másodfokú rendszernél a párba rendezés elrontása',
    wrong: 'Kijött $x_1 = 3, x_2 = 4$ és $y_1 = 4, y_2 = 3$, tehát a megoldások $(3; 3)$ és $(4; 4)$, vagy négy pár.',
    why: 'Az $x_1$-hez kizárólag a belőle kiszámolt $y_1$ tartozik! A keresztezett $(x_1; y_2)$ pár általában nem elégíti ki az elsőfokú egyenletet (pl. $3 + 3 = 6 \\ne 7$).',
    right: 'Minden $x_i$ értékből külön számold ki a hozzá tartozó $y_i$-t az elsőfokú egyenletből, és írd ki páronként: $(3; 4)$ és $(4; 3)$.',
  },
  {
    type: 'mistake',
    title: 'Ellenőrzés elmaradása szöveges feladatnál',
    wrong: 'A felírt egyenletrendszerből $x = 12,5$ diákjegy jött ki, ezt leírom válasznak.',
    why: 'Fél diákjegyet nem lehet venni! Ha nem ellenőrzöl vissza a feladat szövegébe és a valós feltételekbe, nem veszed észre, hogy elírtál egy számot az egyenlet felírásakor.',
    right: 'Szöveges feladat végén mindig ellenőrizd a kapott értékeket **az eredeti szöveg alapján** is, és vizsgáld meg, hogy értelmesek-e (egész darabszám, pozitív hossz/sebesség).',
  },

  // ── 4 érettségi mintafeladat OH pontozással ─────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Zárójeles lineáris egyenletrendszer (Középszint, I. rész)',
    points: 4,
    problem: 'Oldja meg a valós számpárok halmazán a következő egyenletrendszert!\n\n$$\\begin{cases} 2(x - 1) + 3y = 10 \\\\ x - 2(y - 3) = 5 \\end{cases}$$',
    steps: [
      {
        text: '**Zárójelek felbontása és rendezés:**\n- Első egyenlet: $2x - 2 + 3y = 10 \\Rightarrow 2x + 3y = 12$.\n- Második egyenlet: $x - 2y + 6 = 5 \\Rightarrow x - 2y = -1$.',
      },
      {
        text: '**Behelyettesítés:** A második egyenletből $x = 2y - 1$. Írjuk be az elsőbe: $2(2y - 1) + 3y = 12 \\Rightarrow 4y - 2 + 3y = 12 \\Rightarrow 7y = 14 \\Rightarrow y = 2$.',
      },
      {
        text: '**Visszahelyettesítés:** $x = 2 \\cdot 2 - 1 = 3$.',
      },
      {
        text: '**Ellenőrzés az eredeti egyenletekben:** $2(3 - 1) + 3 \\cdot 2 = 4 + 6 = 10$ ✓ és $3 - 2(2 - 3) = 3 - (-2) = 5$ ✓.',
      },
    ],
    answer: 'Az egyenletrendszer megoldása: $x = 3$, $y = 2$, azaz a $(3; 2)$ számpár.',
    scoring: [
      'A zárójelek helyes felbontása és rendezése mindkét egyenletben: **1 pont**.',
      'Az egyik ismeretlen ($y = 2$ vagy $x = 3$) helyes kiszámítása: **1 pont**.',
      'A másik ismeretlen helyes kiszámítása: **1 pont**.',
      'Ellenőrzés vagy ekvivalens átalakításokra való hivatkozás és a megoldáspár egyértelmű megadása: **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Színházjegyek vásárlása (Középszint, II. rész)',
    points: 12,
    problem:
      'Egy gimnáziumi osztály színházlátogatásra $30$ jegyet vásárolt, összesen $95\\ 000\\text{ Ft}$ értékben. Kétféle jegyet vettek: a földszinti jegy ára $3500\\text{ Ft}$, az erkélyjegy ára $2500\\text{ Ft}$.\n\n**a)** Hány földszinti és hány erkélyjegyet vásároltak eredetileg?\n**b)** Az előadás napján még $4$ tanuló csatlakozott az osztályhoz; ők is földszinti és erkélyjegyeket vettek, összesen $12\\ 000\\text{ Ft}$-ért. Hány százalékkal nőtt a földszinti jegyek száma az eredetihez képest?',
    steps: [
      {
        text: '**a) Ismeretlenek és egyenletrendszer:** Legyen $x$ a földszinti, $y$ az erkélyjegyek száma ($x, y \\in \\mathbb{N}$).\n$$\\begin{cases} x + y = 30 \\\\ 3500x + 2500y = 95\\ 000 \\end{cases}$$',
      },
      {
        text: '**a) Megoldás:** A második egyenletet osszuk el $500$-zal: $7x + 5y = 190$. Az első egyenletet szorozzuk meg $-5$-tel: $-5x - 5y = -150$. Összeadva: $2x = 40 \\Rightarrow x = 20$, ahonnan $y = 30 - 20 = 10$.',
      },
      {
        text: '**a) Ellenőrzés:** $20 + 10 = 30$ jegy, összár: $20 \\cdot 3500 + 10 \\cdot 2500 = 70\\ 000 + 25\\ 000 = 95\\ 000\\text{ Ft}$ ✓.',
      },
      {
        text: '**b) Új jegyek rendszere:** Legyen $u$ az új földszinti, $v$ az új erkélyjegyek száma: $\\begin{cases} u + v = 4 \\\\ 3500u + 2500v = 12\\ 000 \\end{cases}$. A másodikat $500$-zal osztva $7u + 5v = 24$, az elsőt $-5$-tel szorozva $-5u - 5v = -20$. Összeadva: $2u = 4 \\Rightarrow u = 2$, $v = 2$.',
      },
      {
        text: '**b) Százalékos növekedés:** A földszinti jegyek száma $20$-ról $2$-vel nőtt, a növekedés aránya: $\\dfrac{2}{20} = 0{,}1 = 10\\%$.',
      },
    ],
    answer: '**a)** $20$ földszinti és $10$ erkélyjegyet vásároltak. **b)** A földszinti jegyek száma $10\\%$-kal nőtt.',
    scoring: [
      '**a)** Az ismeretlenek kijelölése és a két egyenlet helyes felírása: **2 pont**.',
      '**a)** A rendszer helyes egyszerűsítése és az egyik ismeretlen ($x = 20$) kiszámítása: **3 pont**.',
      '**a)** A másik ismeretlen ($y = 10$) kiszámítása és szöveges ellenőrzés: **2 pont**.',
      '**b)** Az új egyenletrendszer felírása és megoldása ($u = 2, v = 2$): **3 pont**.',
      '**b)** A százalékos növekedés helyes kiszámítása ($10\\%$) és válasz: **2 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Kör és egyenes metszéspontjai, érintési feltétel (Emelt szint)',
    points: 14,
    problem:
      'Adott a koordináta-síkon a $k: x^2 + y^2 = 50$ egyenletű kör és az $e: y = x + 8$ egyenletű egyenes.\n\n**a)** Határozza meg a $k$ kör és az $e$ egyenes metszéspontjainak ($A$ és $B$) koordinátáit!\n**b)** Számítsa ki az $AB$ húr hosszát és felezőpontjának koordinátáit!\n**c)** Mely $b$ valós értékek esetén érinti az $y = x + b$ egyenes a $k$ kört?',
    steps: [
      {
        text: '**a) Behelyettesítés:** Helyettesítsük $y = x + 8$-at a kör egyenletébe: $x^2 + (x + 8)^2 = 50 \\Rightarrow x^2 + x^2 + 16x + 64 = 50 \\Rightarrow 2x^2 + 16x + 14 = 0$.',
      },
      {
        text: '**a) Másodfokú egyenlet megoldása:** Osszuk el $2$-vel: $x^2 + 8x + 7 = 0 \\Rightarrow (x + 7)(x + 1) = 0$, ahonnan $x_1 = -7$ és $x_2 = -1$.',
      },
      {
        text: '**a) Páronkénti $y$ értékek:** $y_1 = -7 + 8 = 1$, $y_2 = -1 + 8 = 7$. Ellenőrzés: $(-7)^2 + 1^2 = 50$ ✓ és $(-1)^2 + 7^2 = 50$ ✓. Tehát $A(-7; 1)$ és $B(-1; 7)$.',
      },
      {
        text: '**b) Húr hossza és felezőpontja:**\n$AB = \\sqrt{(-1 - (-7))^2 + (7 - 1)^2} = \\sqrt{6^2 + 6^2} = \\sqrt{72} = 6\\sqrt{2}$.\nFelezőpont: $F\\left(\\dfrac{-7 + (-1)}{2};\\ \\dfrac{1 + 7}{2}\\right) = (-4; 4)$.',
      },
      {
        text: '**c) Érintési feltétel ($D = 0$):** $x^2 + (x + b)^2 = 50 \\Rightarrow 2x^2 + 2bx + (b^2 - 50) = 0$. Az egyenes pontosan akkor érinti a kört, ha a diszkrimináns $0$: $D = (2b)^2 - 4 \\cdot 2 \\cdot (b^2 - 50) = 4b^2 - 8b^2 + 400 = 400 - 4b^2 = 0 \\Rightarrow b^2 = 100 \\Rightarrow b = 10$ vagy $b = -10$.',
      },
    ],
    answer: '**a)** $A(-7; 1)$ és $B(-1; 7)$. **b)** $AB = 6\\sqrt{2}$, $F(-4; 4)$. **c)** $b = 10$ vagy $b = -10$.',
    scoring: [
      '**a)** Behelyettesítés és a $2x^2 + 16x + 14 = 0$ (vagy $x^2 + 8x + 7 = 0$) egyenlet felírása: **3 pont**.',
      '**a)** Az $x_1 = -7, x_2 = -1$ gyökök és a hozzájuk tartozó $y_1 = 1, y_2 = 7$ értékek helyes párba rendezése, ellenőrzés: **4 pont**.',
      '**b)** Az $AB = 6\\sqrt{2}$ távolság helyes kiszámítása: **2 pont**.',
      '**b)** Az $F(-4; 4)$ felezőpont koordinátáinak meghatározása: **2 pont**.',
      '**c)** A $D = 0$ érintési feltétel felírása és mindkét érték ($b = 10, b = -10$) megadása: **3 pont**.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Háromismeretlenes és szimmetrikus egyenletrendszer (Emelt szint)',
    points: 16,
    problem:
      'Oldja meg a valós számok halmazán az alábbi két egyenletrendszert!\n\n**a)** $\\begin{cases} x + y + z = 9 \\\\ 2x - y + z = 5 \\\\ x + 2y - z = 4 \\end{cases}$\n\n**b)** $\\begin{cases} x^2 + y^2 = 34 \\\\ xy = 15 \\end{cases}$',
    steps: [
      {
        text: '**a) A $z$ kiküszöbölése két egyenletpárból:**\n- (1) + (3): $2x + 3y = 13$.\n- (2) + (3): $3x + y = 9 \\Rightarrow y = 9 - 3x$.',
      },
      {
        text: '**a) A $2 \\times 2$-es rendszer megoldása:** Helyettesítsük $y = 9 - 3x$-et a $2x + 3y = 13$ egyenletbe: $2x + 3(9 - 3x) = 13 \\Rightarrow 2x + 27 - 9x = 13 \\Rightarrow -7x = -14 \\Rightarrow x = 2$.',
      },
      {
        text: '**a) Visszafejtés és ellenőrzés:** $y = 9 - 3 \\cdot 2 = 3$, majd az (1)-ből $z = 9 - 2 - 3 = 4$. Ellenőrzés: $2 + 3 + 4 = 9$ ✓, $4 - 3 + 4 = 5$ ✓, $2 + 6 - 4 = 4$ ✓.',
      },
      {
        text: '**b) Teljes négyzetté kiegészítés:** $(x + y)^2 = x^2 + y^2 + 2xy = 34 + 2 \\cdot 15 = 64$, tehát $x + y = 8$ vagy $x + y = -8$.',
      },
      {
        text: '**b) Viète-egyenletek mindkét esetre:**\n- 1. eset ($x + y = 8, xy = 15$): $t^2 - 8t + 15 = 0 \\Rightarrow (t - 3)(t - 5) = 0 \\Rightarrow (3; 5)$ és $(5; 3)$.\n- 2. eset ($x + y = -8, xy = 15$): $t^2 + 8t + 15 = 0 \\Rightarrow (t + 3)(t + 5) = 0 \\Rightarrow (-3; -5)$ és $(-5; -3)$.\nEllenőrzés: $(\\pm 3)^2 + (\\pm 5)^2 = 34$ ✓ és $(\\pm 3)(\\pm 5) = 15$ ✓.',
      },
    ],
    answer: '**a)** $(2; 3; 4)$. **b)** Négy megoldáspár: $(3; 5)$, $(5; 3)$, $(-3; -5)$ és $(-5; -3)$.',
    scoring: [
      '**a)** Ugyanazon ismeretlen ($z$ vagy $y$) helyes kiküszöbölése két párból: **3 pont**.',
      '**a)** A kapott $2 \\times 2$-es rendszer megoldása ($x = 2, y = 3$): **3 pont**.',
      '**a)** A $z = 4$ kiszámítása és ellenőrzés mindhárom egyenletben: **2 pont**.',
      '**b)** A $(x + y)^2 = 64$ egyenlet felírása és mindkét előjel ($\\pm 8$) figyelembevétele: **3 pont**.',
      '**b)** A két Viète-egyenlet megoldása és mind a $4$ szimmetrikus számpár megadása: **5 pont**.',
    ],
  },
];
