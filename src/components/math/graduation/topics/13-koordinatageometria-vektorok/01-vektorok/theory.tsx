import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DotProductAngleFigure,
  PerpendicularRotateFigure,
  ScalarMultFigure,
  Vector3DBoxFigure,
  VectorAddSubFigure,
  VectorCoordsLengthFigure,
  VectorDecompositionFigure,
  VectorProofFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 13.1 Vektorok, műveletek, skaláris szorzat – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const vektorokTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **vektorok és a skaláris szorzat** a koordinátageometria alapnyelve a középszintű matematika érettségin. Az I. részben rendszeresen kérdeznek **két pont közötti vektor** ($\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$) koordinátáit, **vektor hosszát**, **lineáris kombináció** (pl. $2\\mathbf{a} - 3\\mathbf{b}$) kiszámítását, illetve **párhuzamossági és merőlegességi** feltételből paraméter meghatározását. A II. részben a skaláris szorzat a leggyorsabb eszköz **háromszög vagy sokszög szögeinek kiszámítására**, derékszög igazolására, illetve párhuzamos/merőleges egyenesek irány- és normálvektorainak megadására.`,
    typicalTasks: [
      'Adottak az $A(-2; 5)$ és $B(4; -3)$ pontok. Határozd meg az $\\overrightarrow{AB}$ vektor koordinátáit és hosszát!',
      'Adottak az $\\mathbf{a}(3; -1)$ és $\\mathbf{b}(-2; 4)$ vektorok. Számítsd ki a $2\\mathbf{a} + 3\\mathbf{b}$ vektor koordinátáit és hosszát!',
      'Milyen $k$ valós szám esetén merőleges egymásra a $\\mathbf{u}(4; k)$ és $\\mathbf{v}(-3; 6)$ vektor? Milyen $k$ esetén párhuzamosak?',
      'Az $A(1; 2)$, $B(5; 4)$ és $C(2; 7)$ csúcsok háromszöget alkotnak. Számítsd ki az $A$ csúcsnál lévő belső szöget skaláris szorzattal!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű koordinátás rutin kiegészül a **síkbeli vektorfelbontással** (két nem párhuzamos bázisvektor segítségével felírt geometriai kapcsolatok, osztópontok, súlypontok, szakaszarányok), a **térbeli ($\\mathbb{R}^3$) vektorokkal** (három koordináta, térbeli távolság, merőlegesség, hajlásszög kockában, téglatestben, gúlában), valamint a **skaláris szorzat algebrai tulajdonságainak** alkalmazásával **geometriai bizonyításokban** (koszinusztétel, rombusz átlóinak merőlegessége, Thalesz-tétel, háromszög magasságvonalainak egy pontban való metszése).`,
    typicalTasks: [
      'Az $ABCD$ paralelogrammában $\\overrightarrow{AB} = \\mathbf{a}$ és $\\overrightarrow{AD} = \\mathbf{b}$. Fejezd ki $\\mathbf{a}$ és $\\mathbf{b}$ segítségével a $BC$ oldal $F$ felezőpontjába mutató $\\overrightarrow{AF}$ és a $\\overrightarrow{DF}$ vektort!',
      'Adottak a térben az $A(1; -2; 3)$, $B(3; 0; 2)$ és $C(2; 2; 5)$ pontok. Igazold, hogy az $ABC$ háromszög derékszögű, vagy számítsd ki az $A$ csúcsnál lévő szögét!',
      'Két vektor hossza $\\lvert \\mathbf{a} \\rvert = 4$, $\\lvert \\mathbf{b} \\rvert = 6$, hajlásszögük $60^\\circ$. Számítsd ki $\\lvert 2\\mathbf{a} - \\mathbf{b} \\rvert$ pontos értékét skaláris szorzat tulajdonságaival!',
      'Bizonyítsd be vektorokkal és skaláris szorzattal, hogy a rombusz átlói merőlegesek egymásra, illetve hogy a kör átmérője fölé írt kerületi szög derékszög (Thalesz-tétel)!',
    ],
  },
  {
    type: 'text',
    body: `A mindennapi életben és a fizikában sok olyan mennyiség van (elmozdulás, sebesség, erő), amelyet nem elég egyetlen számmal megadni: az is számít, **merre** hat. A matematikában ezeket **vektorokkal** írjuk le. A vektorok segítségével a geometriai kérdések (távolság, merőlegesség, szög, párhuzamosság) egyszerű **algebrai számításokra** vezethetők vissza.`,
  },

  // ── 1. A vektor fogalma, egyenlősége, ellentett és nullvektor ──
  { type: 'section', title: 'A vektor fogalma, egyenlősége, ellentett és nullvektor' },
  {
    type: 'definition',
    term: 'Vektor, hossz, irány és irányítás',
    body: `A **vektor** irányított szakasz, amelyet három adat határoz meg egyértelműen:
- **hossza (abszolút értéke):** a szakasz hossza, jele $\\lvert \\mathbf{v} \\rvert$ vagy $\\lvert \\overrightarrow{AB} \\rvert$;
- **iránya (állása):** a vektort tartó egyenes (és az azzal párhuzamos egyenesek) iránya;
- **irányítása (értelme):** a két lehetséges haladási irány közül az egyik (a nyíl hegye mutatja a kezdőpontból a végpontba).`,
  },
  {
    type: 'rule',
    title: 'Egyenlő vektorok, ellentett vektor és nullvektor',
    body: `1. **Vektorok egyenlősége:** Két vektor akkor és csak akkor egyenlő ($\\mathbf{a} = \\mathbf{b}$), ha **hosszuk, irányuk és irányításuk** is megegyezik. A vektor tehát **szabadon eltolható** önmagával párhuzamosan (nem a kezdőpontja, hanem az elmozdulás számít).
2. **Ellentett vektor:** A $-\\mathbf{a}$ vektor hossza és iránya megegyezik $\\mathbf{a}$-éval, de **irányítása ellentétes**: $\\overrightarrow{BA} = -\\overrightarrow{AB}$.
3. **Nullvektor ($\\mathbf{0}$):** Hossza $0$, kezdőpontja és végpontja egybeesik ($\\overrightarrow{AA} = \\mathbf{0}$). Iránya tetszőlegesnek tekinthető, ezért a nullvektort minden vektorral **párhuzamosnak és merőlegesnek** is tekintjük.
4. **Egységvektor:** Az $1$ hosszúságú vektor. Bármely $\\mathbf{v} \\neq \\mathbf{0}$ vektorral azonos irányítású egységvektor: $\\mathbf{e} = \\dfrac{\\mathbf{v}}{\\lvert \\mathbf{v} \\rvert}$.`,
  },
  {
    type: 'tip',
    title: 'Írásmód az érettségin: nyíl vagy aláhúzás',
    body: `Nyomtatásban a vektorokat félkövér betűvel ($\\mathbf{a}, \\mathbf{v}$) vagy föléírt nyíllal ($\\vec{a}, \\overrightarrow{AB}$) jelölik. Kézzel írva mindig tegyél **nyilat a betű fölé** ($\\vec{a}$), hogy egyértelműen elkülönüljön a valós számoktól (skalároktól)!`,
  },

  // ── 2. Vektorok összeadása és kivonása ───────────────────────
  { type: 'section', title: 'Vektorok összeadása és kivonása' },
  {
    type: 'rule',
    title: 'Háromszögszabály, paralelogrammaszabály és kivonás',
    body: `1. **Háromszögszabály (egymás után fűzés):** Az $\\mathbf{a}$ vektor végpontjába mérjük fel a $\\mathbf{b}$ vektort; az $\\mathbf{a} + \\mathbf{b}$ összegvektor az $\\mathbf{a}$ kezdőpontjából a $\\mathbf{b}$ végpontjába mutat:
$$
\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}.
$$
2. **Paralelogrammaszabály (közös kezdőpont):** Ha $\\mathbf{a}$ és $\\mathbf{b}$ közös kezdőpontból indul, akkor $\\mathbf{a} + \\mathbf{b}$ az általuk kifeszített paralelogramma **közös kezdőpontból induló átlója**.
3. **Vektorok kivonása:** Az $\\mathbf{a} - \\mathbf{b}$ különbségvektort az ellentett vektor hozzáadásaként értelmezzük: $\\mathbf{a} - \\mathbf{b} = \\mathbf{a} + (-\\mathbf{b})$. Közös kezdőpont esetén $\\mathbf{a} - \\mathbf{b}$ a **kivonandó ($\\mathbf{b}$) végpontjából** a kisebbítendő ($\\mathbf{a}$) végpontjába mutat!
4. **Műveleti tulajdonságok:** Az összeadás kommutatív ($\\mathbf{a} + \\mathbf{b} = \\mathbf{b} + \\mathbf{a}$), asszociatív ($(\\mathbf{a} + \\mathbf{b}) + \\mathbf{c} = \\mathbf{a} + (\\mathbf{b} + \\mathbf{c})$), neutrális eleme a nullvektor ($\\mathbf{a} + \\mathbf{0} = \\mathbf{a}$), és $\\mathbf{a} + (-\\mathbf{a}) = \\mathbf{0}$.`,
  },
  {
    type: 'figure',
    figure: <VectorAddSubFigure />,
    caption: 'Balra: az a + b összegvektor a paralelogramma- és háromszögszabállyal. Jobbra: az a − b különbségvektor a b végpontjából az a végpontjába mutat.',
  },
  {
    type: 'tip',
    title: 'Hogyan ellenőrizd a különbségvektor irányát?',
    body: `Ha bizonytalan vagy, merre mutat $\\mathbf{a} - \\mathbf{b}$, használd a „visszaadós” próbát: $\\mathbf{b} + (\\mathbf{a} - \\mathbf{b}) = \\mathbf{a}$. Mivel $\\mathbf{b}$ végpontjához fűzzük $\\mathbf{a} - \\mathbf{b}$-t, hogy $\\mathbf{a}$ végpontjába jussunk, $\\mathbf{a} - \\mathbf{b}$ biztosan $\\mathbf{b}$ végétől $\\mathbf{a}$ vége felé mutat!`,
  },

  // ── 3. Vektor szorzása skalárral és párhuzamosság ────────────
  { type: 'section', title: 'Vektor szorzása skalárral és párhuzamosság' },
  {
    type: 'definition',
    term: 'Vektor szorzása valós számmal (skalárral)',
    body: `Egy $\\mathbf{a}$ vektor és egy $\\lambda \\in \\mathbb{R}$ valós szám szorzata a $\\lambda \\mathbf{a}$ vektor, amelyre:
- hossza $\\lvert \\lambda \\mathbf{a} \\rvert = \\lvert \\lambda \\rvert \\cdot \\lvert \\mathbf{a} \\rvert$,
- ha $\\lambda > 0$, iránya és irányítása **megegyezik** $\\mathbf{a}$-éval,
- ha $\\lambda < 0$, iránya megegyezik $\\mathbf{a}$-éval, de **irányítása ellentétes**,
- ha $\\lambda = 0$ (vagy $\\mathbf{a} = \\mathbf{0}$), akkor $\\lambda \\mathbf{a} = \\mathbf{0}$.`,
  },
  {
    type: 'rule',
    title: 'Párhuzamosság (kollinearitás) feltétele',
    body: `Két nemnulla vektor ($\\mathbf{a} \\neq \\mathbf{0}, \\mathbf{b} \\neq \\mathbf{0}$) akkor és csak akkor **párhuzamos** ($\\mathbf{a} \\parallel \\mathbf{b}$), ha az egyik a másik skalárszorosa:
$$
\\mathbf{a} \\parallel \\mathbf{b} \\iff \\exists \\lambda \\in \\mathbb{R} \\setminus \\{0\\}: \\quad \\mathbf{b} = \\lambda \\mathbf{a}.
$$
Koordinátákkal, ha $\\mathbf{a}(a_1; a_2)$ és $\\mathbf{b}(b_1; b_2)$:
$$
\\mathbf{a} \\parallel \\mathbf{b} \\iff a_1 b_2 - a_2 b_1 = 0 \\quad \\left(\\text{ha } a_1, a_2 \\neq 0\\text{: } \\frac{b_1}{a_1} = \\frac{b_2}{a_2}\\right).
$$
**Disztributivitás:** $\\lambda(\\mathbf{a} + \\mathbf{b}) = \\lambda\\mathbf{a} + \\lambda\\mathbf{b}$ és $(\\lambda + \\mu)\\mathbf{a} = \\lambda\\mathbf{a} + \\mu\\mathbf{a}$.`,
  },
  {
    type: 'figure',
    figure: <ScalarMultFigure />,
    caption: 'Pozitív skalárral való szorzás megőrzi az irányítást, negatív skalár megfordítja; minden λ·a vektor párhuzamos az a vektorral.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $ABCD$ paralelogrammában $\\overrightarrow{AB} = \\mathbf{a}$ és $\\overrightarrow{AD} = \\mathbf{b}$. Melyik kifejezés egyenlő a $\\overrightarrow{DB}$ átlóvektorral?`,
        options: ['$\\mathbf{a} + \\mathbf{b}$', '$\\mathbf{a} - \\mathbf{b}$', '$\\mathbf{b} - \\mathbf{a}$', '$-\\mathbf{a} - \\mathbf{b}$'],
        correct: 1,
        feedback: `Mivel $\\overrightarrow{AD} + \\overrightarrow{DB} = \\overrightarrow{AB}$, innen $\\overrightarrow{DB} = \\overrightarrow{AB} - \\overrightarrow{AD} = \\mathbf{a} - \\mathbf{b}$.`,
      },
      {
        question: `Melyik állítás igaz biztosan, ha $\\mathbf{b} = -3\\mathbf{a}$ ($\\mathbf{a} \\neq \\mathbf{0}$)?`,
        options: [
          '$\\mathbf{b}$ háromszor rövidebb $\\mathbf{a}$-nál és azonos irányítású',
          '$\\mathbf{b}$ hossza $3\\lvert \\mathbf{a} \\rvert$, és irányítása ellentétes $\\mathbf{a}$-éval',
          '$\\mathbf{b}$ merőleges $\\mathbf{a}$-ra',
          '$\\mathbf{b}$ hossza $-3\\lvert \\mathbf{a} \\rvert$',
        ],
        correct: 1,
        feedback: `A hossz mindig nemnegatív: $\\lvert -3\\mathbf{a} \\rvert = \\lvert -3 \\rvert \\cdot \\lvert \\mathbf{a} \\rvert = 3\\lvert \\mathbf{a} \\rvert$, a mínusz előjel pedig ellentétes irányítást jelent.`,
      },
      {
        question: `Ha egy $\\mathbf{v}$ vektor hossza $5$, mekkora a $\\mathbf{e} = \\frac{1}{5}\\mathbf{v}$ vektor hossza?`,
        options: ['$5$', '$\\frac{1}{5}$', '$1$', '$25$'],
        correct: 2,
        feedback: `$\\lvert \\mathbf{e} \\rvert = \\frac{1}{5} \\cdot \\lvert \\mathbf{v} \\rvert = \\frac{1}{5} \\cdot 5 = 1$, tehát $\\mathbf{e}$ a $\\mathbf{v}$-vel azonos irányítású egységvektor.`,
      },
    ],
  },

  // ── 4. Helyvektor, két pont közötti vektor, koordináták és hossz ─
  { type: 'section', title: 'Helyvektor, két pont közötti vektor, koordináták és hossz' },
  {
    type: 'definition',
    term: 'Helyvektor és vektor koordinátái a síkban',
    body: `A derékszögű koordináta-rendszerben az origóból az $A(a_1; a_2)$ pontba mutató $\\mathbf{a} = \\overrightarrow{OA}$ vektort az $A$ pont **helyvektorának** nevezzük.
Minden síkbeli $\\mathbf{v}(v_1; v_2)$ vektor egyértelműen felírható a tengelyirányú $\\mathbf{i}(1; 0)$ és $\\mathbf{j}(0; 1)$ egységvektorokkal:
$$
\\mathbf{v} = v_1\\mathbf{i} + v_2\\mathbf{j} = (v_1; v_2).
$$`,
  },
  {
    type: 'rule',
    title: 'Két pont közötti vektor, műveletek koordinátákkal és vektor hossza',
    body: `Legyen $A(a_1; a_2)$ és $B(b_1; b_2)$ két pont a síkban, továbbá $\\mathbf{u}(u_1; u_2)$ és $\\mathbf{v}(v_1; v_2)$ két vektor, $\\lambda \\in \\mathbb{R}$. Ekkor:
1. **Két pont közötti vektor (Végpont mínusz Kezdőpont):**
$$
\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = (b_1 - a_1;\\; b_2 - a_2).
$$
2. **Összeadás, kivonás, skalárral szorzás koordinátánként történik:**
$$
\\mathbf{u} \\pm \\mathbf{v} = (u_1 \\pm v_1;\\; u_2 \\pm v_2), \\qquad \\lambda \\mathbf{u} = (\\lambda u_1;\\; \\lambda u_2).
$$
3. **Vektor hossza (Pitagorasz-tétellel):**
$$
\\lvert \\mathbf{v} \\rvert = \\sqrt{v_1^2 + v_2^2}, \\qquad AB = \\lvert \\overrightarrow{AB} \\rvert = \\sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2}.
$$`,
  },
  {
    type: 'figure',
    figure: <VectorCoordsLengthFigure />,
    caption: 'Az A(1; 1) pontból a B(5; 4) pontba mutató AB vektor koordinátái (5 − 1; 4 − 1) = (4; 3), hossza pedig a Pitagorasz-tétellel √(4² + 3²) = 5.',
  },
  {
    type: 'tip',
    title: 'Jegyezd meg: „Végpont mínusz Kezdőpont”!',
    body: `Az $\\overrightarrow{AB}$ vektor kiszámításakor a leggyakoribb hiba a sorrend felcserélése. Mindig a **nyíl hegyénél lévő** pont ($B$) koordinátáiból vond ki a **kezdőpont** ($A$) koordinátáit: $\\overrightarrow{AB} = B - A$! Ellenőrzésként: ha $A$-hoz hozzáadod $\\overrightarrow{AB}$-t, vissza kell kapnod $B$-t.`,
  },

  // ── 5. A skaláris szorzat definíciója és koordinátás alakja ────
  { type: 'section', title: 'A skaláris szorzat definíciója és koordinátás alakja' },
  {
    type: 'definition',
    term: 'Két vektor skaláris szorzata',
    body: `Az $\\mathbf{a}$ és $\\mathbf{b}$ vektorok **skaláris szorzata** (jele $\\mathbf{a} \\cdot \\mathbf{b}$ vagy $\\mathbf{a}\\mathbf{b}$) egy **valós szám (skalár)**, amelyet így definiálunk:
$$
\\mathbf{a} \\cdot \\mathbf{b} = \\lvert \\mathbf{a} \\rvert \\cdot \\lvert \\mathbf{b} \\rvert \\cdot \\cos\\gamma,
$$
ahol $\\gamma \\in [0^\\circ; 180^\\circ]$ a közös kezdőpontba tolt $\\mathbf{a}$ és $\\mathbf{b}$ vektorok hajlásszöge. (Ha valamelyik vektor a nullvektor, akkor $\\mathbf{a} \\cdot \\mathbf{b} = 0$.)`,
  },
  {
    type: 'rule',
    title: 'Koordinátás alak és a skaláris szorzat előjele',
    body: `Derékszögű koordináta-rendszerben az $\\mathbf{a}(a_1; a_2)$ és $\\mathbf{b}(b_1; b_2)$ vektorok skaláris szorzata a megfelelő koordináták szorzatainak összege:
$$
\\mathbf{a} \\cdot \\mathbf{b} = a_1 b_1 + a_2 b_2.
$$
Mivel $\\lvert \\mathbf{a} \\rvert > 0$ és $\\lvert \\mathbf{b} \\rvert > 0$ nemnulla vektorokra, a skaláris szorzat előjele **teljesen meghatározza a hajlásszög típusát**:

| Skaláris szorzat | $\\cos\\gamma$ előjele | Hajlásszög ($\\gamma$) | Geometriai helyzet |
| --- | --- | --- | --- |
| $\\mathbf{a} \\cdot \\mathbf{b} > 0$ | $\\cos\\gamma > 0$ | $0^\\circ \\le \\gamma < 90^\\circ$ | Hegyesszög (vagy $0^\\circ$, azonos irányítás) |
| $\\mathbf{a} \\cdot \\mathbf{b} = 0$ | $\\cos\\gamma = 0$ | $\\gamma = 90^\\circ$ | Merőleges vektorok ($\\mathbf{a} \\perp \\mathbf{b}$) |
| $\\mathbf{a} \\cdot \\mathbf{b} < 0$ | $\\cos\\gamma < 0$ | $90^\\circ < \\gamma \\le 180^\\circ$ | Tompaszög (vagy $180^\\circ$, ellentétes irányítás) |

**Önmagával vett skaláris szorzat (skaláris négyzet):** $\\mathbf{a} \\cdot \\mathbf{a} = \\mathbf{a}^2 = \\lvert \\mathbf{a} \\rvert^2 \\cdot \\cos 0^\\circ = \\lvert \\mathbf{a} \\rvert^2$.`,
  },
  {
    type: 'figure',
    figure: <DotProductAngleFigure />,
    caption: 'A skaláris szorzat geometriai jelentése (vetületszorzat) és előjelének kapcsolata a vektorok hajlásszögével.',
  },
  {
    type: 'tip',
    title: 'A skaláris szorzat eredménye SZÁM, nem vektor!',
    body: `Sokan koordinátapárként írják fel: $(2; 3) \\cdot (4; -1) = (8; -3)$ — ez **hibás**! A helyes eredmény a két szorzat **összege**, egyetlen szám: $2 \\cdot 4 + 3 \\cdot (-1) = 8 - 3 = 5$.`,
  },

  // ── 6. Merőlegesség és a 90°-kal elforgatott normálvektor ────
  { type: 'section', title: 'Merőlegesség és a 90°-kal elforgatott normálvektor' },
  {
    type: 'rule',
    title: 'Merőlegesség feltétele és 90°-os elforgatás',
    body: `1. **Merőlegességi feltétel:** Két nemnulla vektor akkor és csak akkor merőleges egymásra, ha skaláris szorzatuk nulla:
$$
\\mathbf{a} \\perp \\mathbf{b} \\iff \\mathbf{a} \\cdot \\mathbf{b} = 0 \\iff a_1 b_1 + a_2 b_2 = 0.
$$
2. **90°-kal elforgatott (merőleges) vektor megadása:** A $\\mathbf{v}(v_1; v_2)$ vektorra merőleges, vele azonos hosszúságú két vektor:
- pozitív irányban ($+90^\\circ$, az óramutató járásával ellentétesen) elforgatva: $\\mathbf{v}_{\\perp} = (-v_2;\\; v_1)$,
- negatív irányban ($-90^\\circ$, az óramutató járásával megegyezően) elforgatva: $-\\mathbf{v}_{\\perp} = (v_2;\\; -v_1)$.
Ellenőrzés: $v_1 \\cdot (-v_2) + v_2 \\cdot v_1 = 0$, és hosszuk is egyenlő: $\\sqrt{(-v_2)^2 + v_1^2} = \\sqrt{v_1^2 + v_2^2} = \\lvert \\mathbf{v} \\rvert$.`,
  },
  {
    type: 'figure',
    figure: <PerpendicularRotateFigure />,
    caption: 'A v = (3; 2) vektor +90°-os elforgatottja n₁ = (−2; 3), −90°-os elforgatottja n₂ = (2; −3); mindkettő merőleges v-re és azonos hosszúságú vele.',
  },
  {
    type: 'tip',
    title: 'A 90°-os elforgatás trükkje egyeneseknél és négyzeteknél',
    body: `Ha egy irányvektor $\\mathbf{v}(v_1; v_2)$, akkor a normálvektorhoz csak **cseréld fel a két számot, és változtasd meg az egyik előjelét**! Ez a négyzet, téglalap vagy derékszögű háromszög hiányzó csúcsainak megkeresésekor is villámgyors eszköz.`,
  },

  // ── 7. Két vektor hajlásszögének kiszámítása ─────────────────
  { type: 'section', title: 'Két vektor hajlásszögének kiszámítása' },
  {
    type: 'rule',
    title: 'Hajlásszög koszinuszának képlete',
    body: `A skaláris szorzat két alakjának egyenlőségéből ($\\lvert \\mathbf{a} \\rvert \\lvert \\mathbf{b} \\rvert \\cos\\gamma = a_1 b_1 + a_2 b_2$) kifejezhető a két nemnulla vektor $\\gamma \\in [0^\\circ; 180^\\circ]$ hajlásszögének koszinusza:
$$
\\cos\\gamma = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lvert \\mathbf{a} \\rvert \\cdot \\lvert \\mathbf{b} \\rvert} = \\frac{a_1 b_1 + a_2 b_2}{\\sqrt{a_1^2 + a_2^2} \\cdot \\sqrt{b_1^2 + b_2^2}}.
$$
**Lépéssorozat szögszámításhoz:**
1. Írd fel a két vektort **közös kezdőpontból indulva**! (Pl. az $ABC$ háromszög $A$ csúcsánál lévő szöghöz $\\overrightarrow{AB}$ és $\\overrightarrow{AC}$ kell, **nem** $\\overrightarrow{BA}$ és $\\overrightarrow{AC}$!)
2. Számítsd ki a skaláris szorzatot ($a_1 b_1 + a_2 b_2$) és a két vektor hosszát!
3. Osztással add meg $\\cos\\gamma$-t, majd számológéppel (**DEG** módban!) $\\gamma = \\arccos(\\cos\\gamma)$.`,
  },
  {
    type: 'tip',
    title: 'Ügyelj a közös kezdőpontra háromszögek szögeinél!',
    body: `Ha az $ABC$ háromszög $B$ csúcsánál lévő belső szögét keresed, mindkét vektornak a **$B$ pontból kell indulnia**: $\\overrightarrow{BA}$ és $\\overrightarrow{BC}$. Ha az egyiket fordítva veszed ($\\overrightarrow{AB}$ és $\\overrightarrow{BC}$), a kapott szög a **külső szög** ($180^\\circ - \\beta$) lesz!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Adottak az $A(2; -1)$ és $B(-3; 11)$ pontok. Mekkora az $\\overrightarrow{AB}$ vektor hossza?`,
        options: ['$12$', '$13$', '$\\sqrt{101}$', '$17$'],
        correct: 1,
        feedback: `$\\overrightarrow{AB} = (-3 - 2;\\; 11 - (-1)) = (-5; 12)$, hossza $\\sqrt{(-5)^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$.`,
      },
      {
        question: `Milyen $m$ valós szám esetén merőleges a $\\mathbf{a}(3; -4)$ és a $\\mathbf{b}(8; m)$ vektor?`,
        options: ['$m = 6$', '$m = -6$', '$m = \\frac{32}{3}$', '$m = -\\frac{32}{3}$'],
        correct: 0,
        feedback: `Merőlegesség feltétele: $\\mathbf{a} \\cdot \\mathbf{b} = 3 \\cdot 8 + (-4) \\cdot m = 24 - 4m = 0 \\implies m = 6$.`,
      },
      {
        question: `Mennyi a $\\mathbf{u}(1; 1)$ és $\\mathbf{v}(0; -3)$ vektorok hajlásszöge?`,
        options: ['$45^\\circ$', '$90^\\circ$', '$135^\\circ$', '$150^\\circ$'],
        correct: 2,
        feedback: `$\\cos\\gamma = \\frac{1 \\cdot 0 + 1 \\cdot (-3)}{\\sqrt{2} \\cdot 3} = -\\frac{1}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{2}$, innen $\\gamma = 135^\\circ$.`,
      },
    ],
  },

  // ── 8. Emelt: Vektorfelbontás két nem párhuzamos irányra ──────
  { type: 'section', levels: EMELT, title: 'Vektorfelbontás két nem párhuzamos irányra' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A síkbeli vektorfelbontás tétele (bázisvektorok)',
    body: `Ha $\\mathbf{a}$ és $\\mathbf{b}$ két **nem párhuzamos** (és nemnulla) vektor a síkban, akkor a sík bármely $\\mathbf{v}$ vektora **egyértelműen** felírható $\\mathbf{a}$ és $\\mathbf{b}$ lineáris kombinációjaként:
$$
\\mathbf{v} = \\lambda \\mathbf{a} + \\mu \\mathbf{b} \\qquad (\\lambda, \\mu \\in \\mathbb{R}).
$$
Az egyértelműség gyakorlati következménye (gyakori bizonyítási eszköz!):
$$
\\lambda_1 \\mathbf{a} + \\mu_1 \\mathbf{b} = \\lambda_2 \\mathbf{a} + \\mu_2 \\mathbf{b} \\iff \\lambda_1 = \\lambda_2 \\quad \\text{és} \\quad \\mu_1 = \\mu_2.
$$
**Hasznos speciális esetek:**
- Az $AB$ szakasz $F$ felezőpontjának helyvektora: $\\mathbf{f} = \\dfrac{\\mathbf{a} + \\mathbf{b}}{2}$.
- Az $AB$ szakaszt $m : n$ arányban osztó $P$ belső osztópont helyvektora: $\\mathbf{p} = \\dfrac{n\\mathbf{a} + m\\mathbf{b}}{m + n}$.
- Az $ABC$ háromszög $S$ súlypontjának helyvektora: $\\mathbf{s} = \\dfrac{\\mathbf{a} + \\mathbf{b} + \\mathbf{c}}{3}$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <VectorDecompositionFigure />,
    caption: 'Bármely síkbeli v vektor egyértelműen felbontható két nem párhuzamos a és b bázisvektor irányába a paralelogrammaszabály megfordításával.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szakaszarányok bizonyítása kétféle úton való felírással',
    body: `Ha két szakasz metszéspontjának osztási arányát keresed (pl. háromszög súlyvonalai vagy paralelogramma átlói), válassz két nem párhuzamos alapvektort ($\\mathbf{a}, \\mathbf{b}$), írd fel a metszéspontba mutató vektort **két különböző úton** ismeretlen arányokkal ($\\lambda, \\mu$), majd **tedd egyenlővé $\\mathbf{a}$ és $\\mathbf{b}$ együtthatóit**!`,
  },

  // ── 9. Emelt: Vektorok a térben ──────────────────────────────
  { type: 'section', levels: EMELT, title: 'Vektorok a térben: koordináták, hossz és skaláris szorzat' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Műveletek, hossz és skaláris szorzat a háromdimenziós térben',
    body: `A háromdimenziós derékszögű koordináta-rendszerben ($\\mathbb{R}^3$) a pontoknak és vektoroknak **három koordinátájuk** van: $A(a_1; a_2; a_3)$, $B(b_1; b_2; b_3)$, $\\mathbf{u}(u_1; u_2; u_3)$, $\\mathbf{v}(v_1; v_2; v_3)$. Minden síkbeli képlet természetes módon bővül a harmadik koordinátával:
1. **Két pont közötti vektor:** $\\overrightarrow{AB} = (b_1 - a_1;\\; b_2 - a_2;\\; b_3 - a_3)$.
2. **Hossz (térbeli Pitagorasz-tétel):** $\\lvert \\mathbf{v} \\rvert = \\sqrt{v_1^2 + v_2^2 + v_3^2}$.
3. **Skaláris szorzat:** $\\mathbf{u} \\cdot \\mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3 = \\lvert \\mathbf{u} \\rvert \\lvert \\mathbf{v} \\rvert \\cos\\gamma$.
4. **Merőlegesség:** $\\mathbf{u} \\perp \\mathbf{v} \\iff u_1 v_1 + u_2 v_2 + u_3 v_3 = 0$.
5. **Hajlásszög:** $\\cos\\gamma = \\dfrac{u_1 v_1 + u_2 v_2 + u_3 v_3}{\\sqrt{u_1^2 + u_2^2 + u_3^2} \\cdot \\sqrt{v_1^2 + v_2^2 + v_3^2}}$.
6. **Párhuzamosság:** $\\mathbf{u} \\parallel \\mathbf{v} \\iff \\mathbf{v} = \\lambda \\mathbf{u}$ (mindhárom koordináta aránya azonos).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <Vector3DBoxFigure />,
    caption: 'A térbeli v = (v₁; v₂; v₃) vektor hossza a koordináták által kifeszített téglatest testátlójának hossza: √(v₁² + v₂² + v₃²).',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Térgeometriai hajlásszögek pillanatok alatt koordinátákkal!',
    body: `Ha kockában, téglatestben vagy derékszögű gúlában két kitérő egyenes, testátló vagy lapátló hajlásszögét kérdezik, **helyezd a testet koordináta-rendszerbe** (egy csúcs legyen az origó, három merőleges él a tengelyeken)! Ekkor az irányvektorok koordinátái leolvashatók, és egyetlen skaláris szorzattal megkapod a szöget.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mekkora a térbeli $\\mathbf{v}(2; -3; 6)$ vektor hossza?`,
        options: ['$5$', '$7$', '$\\sqrt{11}$', '$11$'],
        correct: 1,
        feedback: `$\\lvert \\mathbf{v} \\rvert = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.`,
      },
      {
        question: `Milyen $t$ valós számra merőleges a térbeli $\\mathbf{a}(1; -2; 4)$ és $\\mathbf{b}(2; t; -1)$ vektor?`,
        options: ['$t = -1$', '$t = 1$', '$t = 3$', '$t = -3$'],
        correct: 0,
        feedback: `$\\mathbf{a} \\cdot \\mathbf{b} = 1 \\cdot 2 + (-2) \\cdot t + 4 \\cdot (-1) = 2 - 2t - 4 = -2 - 2t = 0 \\implies t = -1$.`,
      },
      {
        question: `Az $\\mathbf{a}(1; 2)$ és $\\mathbf{b}(2; -1)$ bázisvektorokkal felírva a $\\mathbf{v}(5; 0)$ vektor: $\\mathbf{v} = \\lambda\\mathbf{a} + \\mu\\mathbf{b}$. Mennyi $\\lambda$ és $\\mu$?`,
        options: ['$\\lambda = 1, \\mu = 2$', '$\\lambda = 2, \\mu = 1$', '$\\lambda = 3, \\mu = 1$', '$\\lambda = -1, \\mu = 3$'],
        correct: 0,
        feedback: `A $\\lambda + 2\\mu = 5$ és $2\\lambda - \\mu = 0$ egyenletrendszerből $\\mu = 2\\lambda$, így $5\\lambda = 5 \\implies \\lambda = 1, \\mu = 2$.`,
      },
    ],
  },

  // ── 10. Emelt: A skaláris szorzat algebrai tulajdonságai ─────
  { type: 'section', levels: EMELT, title: 'A skaláris szorzat algebrai tulajdonságai' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Számolási törvények és nevezetes vektoros azonosságok',
    body: `A skaláris szorzat a valós számok szorzásához hasonlóan viselkedik (zárójelek felbonthatók!):
1. **Kommutativitás:** $\\mathbf{a} \\cdot \\mathbf{b} = \\mathbf{b} \\cdot \\mathbf{a}$.
2. **Skalárral való asszociativitás:** $(\\lambda \\mathbf{a}) \\cdot \\mathbf{b} = \\mathbf{a} \\cdot (\\lambda \\mathbf{b}) = \\lambda (\\mathbf{a} \\cdot \\mathbf{b})$.
3. **Disztributivitás:** $(\\mathbf{a} + \\mathbf{b}) \\cdot \\mathbf{c} = \\mathbf{a} \\cdot \\mathbf{c} + \\mathbf{b} \\cdot \\mathbf{c}$.
4. **Nevezetes azonosságok vektorhosszra:**
$$
\\lvert \\mathbf{a} + \\mathbf{b} \\rvert^2 = (\\mathbf{a} + \\mathbf{b})^2 = \\lvert \\mathbf{a} \\rvert^2 + 2\\mathbf{a} \\cdot \\mathbf{b} + \\lvert \\mathbf{b} \\rvert^2,
$$
$$
\\lvert \\mathbf{a} - \\mathbf{b} \\rvert^2 = (\\mathbf{a} - \\mathbf{b})^2 = \\lvert \\mathbf{a} \\rvert^2 - 2\\mathbf{a} \\cdot \\mathbf{b} + \\lvert \\mathbf{b} \\rvert^2,
$$
$$
(\\mathbf{a} + \\mathbf{b}) \\cdot (\\mathbf{a} - \\mathbf{b}) = \\lvert \\mathbf{a} \\rvert^2 - \\lvert \\mathbf{b} \\rvert^2.
$$
**Fontos korlát:** A skaláris szorzat **nem asszociatív** három vektorra (mert $(\\mathbf{a}\\cdot\\mathbf{b})\\mathbf{c}$ a $\\mathbf{c}$-vel, míg $\\mathbf{a}(\\mathbf{b}\\cdot\\mathbf{c})$ az $\\mathbf{a}$-val párhuzamos vektor!), és $\\mathbf{a} \\cdot \\mathbf{b} = 0$-ból **nem** következik, hogy $\\mathbf{a} = \\mathbf{0}$ vagy $\\mathbf{b} = \\mathbf{0}$ (merőlegesek is lehetnek)!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Vektorösszeg hosszát MINDIG a négyzetével számold!',
    body: `Ha csak $\\lvert \\mathbf{a} \\rvert$, $\\lvert \\mathbf{b} \\rvert$ és a hajlásszögük ismert (koordináták nélkül!), és $\\lvert 2\\mathbf{a} - 3\\mathbf{b} \\rvert$-t kérdezik, **emeld négyzetre**:
$\\lvert 2\\mathbf{a} - 3\\mathbf{b} \\rvert^2 = (2\\mathbf{a} - 3\\mathbf{b})^2 = 4\\lvert \\mathbf{a} \\rvert^2 - 12\\mathbf{a}\\cdot\\mathbf{b} + 9\\lvert \\mathbf{b} \\rvert^2$,
helyettesítsd be $\\mathbf{a}\\cdot\\mathbf{b} = \\lvert \\mathbf{a} \\rvert \\lvert \\mathbf{b} \\rvert \\cos\\gamma$-t, és a végén vonj négyzetgyököt!`,
  },

  // ── 11. Emelt: Geometriai bizonyítások skaláris szorzattal ───
  { type: 'section', levels: EMELT, title: 'Geometriai bizonyítások skaláris szorzattal' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Három klasszikus érettségi bizonyítás néhány sorban',
    body: `1. **Koszinusztétel bizonyítása:** Az $ABC$ háromszögben legyen $\\overrightarrow{CA} = \\mathbf{b}$, $\\overrightarrow{CB} = \\mathbf{a}$, ekkor $\\overrightarrow{AB} = \\mathbf{a} - \\mathbf{b}$. Négyzetre emelve:
$$
c^2 = \\lvert \\mathbf{a} - \\mathbf{b} \\rvert^2 = \\lvert \\mathbf{a} \\rvert^2 - 2\\mathbf{a}\\cdot\\mathbf{b} + \\lvert \\mathbf{b} \\rvert^2 = a^2 + b^2 - 2ab\\cos\\gamma.
$$
2. **Rombusz átlói merőlegesek:** Ha $\\overrightarrow{AB} = \\mathbf{a}$ és $\\overrightarrow{AD} = \\mathbf{b}$, akkor a rombuszban $\\lvert \\mathbf{a} \\rvert = \\lvert \\mathbf{b} \\rvert$. A két átló $\\overrightarrow{AC} = \\mathbf{a} + \\mathbf{b}$ és $\\overrightarrow{DB} = \\mathbf{a} - \\mathbf{b}$. Skaláris szorzatuk:
$$
(\\mathbf{a} + \\mathbf{b}) \\cdot (\\mathbf{a} - \\mathbf{b}) = \\lvert \\mathbf{a} \\rvert^2 - \\lvert \\mathbf{b} \\rvert^2 = 0 \\implies \\overrightarrow{AC} \\perp \\overrightarrow{DB}.
$$
3. **Thalesz-tétel bizonyítása:** Legyen a kör középpontja $O$, sugara $r$, az átmérő végpontjai $A$ és $B$, a körvonal tetszőleges (nem $A, B$) pontja $P$. Ha $\\overrightarrow{OB} = \\mathbf{r}$ és $\\overrightarrow{OP} = \\mathbf{p}$, akkor $\\overrightarrow{OA} = -\\mathbf{r}$ és $\\lvert \\mathbf{p} \\rvert = \\lvert \\mathbf{r} \\rvert = r$. A két húrvektor: $\\overrightarrow{AP} = \\mathbf{p} - (-\\mathbf{r}) = \\mathbf{p} + \\mathbf{r}$ és $\\overrightarrow{BP} = \\mathbf{p} - \\mathbf{r}$. Skaláris szorzatuk:
$$
\\overrightarrow{AP} \\cdot \\overrightarrow{BP} = (\\mathbf{p} + \\mathbf{r}) \\cdot (\\mathbf{p} - \\mathbf{r}) = \\lvert \\mathbf{p} \\rvert^2 - \\lvert \\mathbf{r} \\rvert^2 = r^2 - r^2 = 0 \\implies \\overrightarrow{AP} \\perp \\overrightarrow{BP}.
$$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <VectorProofFigure />,
    caption: 'Mind a rombusz átlóinak merőlegessége, mind a Thalesz-tétel egyetlen azonosságra — (u + v)·(u − v) = |u|² − |v|² = 0 — vezethető vissza.',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Ha $\\lvert \\mathbf{a} \\rvert = 3$, $\\lvert \\mathbf{b} \\rvert = 5$ és $\\mathbf{a} \\cdot \\mathbf{b} = 7$, mennyi $\\lvert \\mathbf{a} + \\mathbf{b} \\rvert$?`,
        options: ['$\\sqrt{48}$', '$\\sqrt{34}$', '$\\sqrt{20}$', '$8$'],
        correct: 0,
        feedback: `$\\lvert \\mathbf{a} + \\mathbf{b} \\rvert^2 = \\lvert \\mathbf{a} \\rvert^2 + 2\\mathbf{a}\\cdot\\mathbf{b} + \\lvert \\mathbf{b} \\rvert^2 = 9 + 14 + 25 = 48$, tehát $\\lvert \\mathbf{a} + \\mathbf{b} \\rvert = \\sqrt{48} = 4\\sqrt{3}$.`,
      },
      {
        question: `Ha $\\lvert \\mathbf{a} \\rvert = \\lvert \\mathbf{b} \\rvert = 4$ és $\\mathbf{a}, \\mathbf{b}$ hajlásszöge $60^\\circ$, mennyi $(\\mathbf{a} + \\mathbf{b}) \\cdot (\\mathbf{a} - \\mathbf{b})$?`,
        options: ['$0$', '$8$', '$16$', '$-8$'],
        correct: 0,
        feedback: `$(\\mathbf{a} + \\mathbf{b}) \\cdot (\\mathbf{a} - \\mathbf{b}) = \\lvert \\mathbf{a} \\rvert^2 - \\lvert \\mathbf{b} \\rvert^2 = 16 - 16 = 0$ (független a hajlásszögtől!).`,
      },
      {
        question: `Mi a paralelogramma-tétel vektoros alakja (az átlók négyzetösszege)?`,
        options: [
          '$\\lvert \\mathbf{a} + \\mathbf{b} \\rvert^2 + \\lvert \\mathbf{a} - \\mathbf{b} \\rvert^2 = \\lvert \\mathbf{a} \\rvert^2 + \\lvert \\mathbf{b} \\rvert^2$',
          '$\\lvert \\mathbf{a} + \\mathbf{b} \\rvert^2 + \\lvert \\mathbf{a} - \\mathbf{b} \\rvert^2 = 2(\\lvert \\mathbf{a} \\rvert^2 + \\lvert \\mathbf{b} \\rvert^2)$',
          '$\\lvert \\mathbf{a} + \\mathbf{b} \\rvert^2 - \\lvert \\mathbf{a} - \\mathbf{b} \\rvert^2 = 2(\\lvert \\mathbf{a} \\rvert^2 + \\lvert \\mathbf{b} \\rvert^2)$',
          '$\\lvert \\mathbf{a} + \\mathbf{b} \\rvert^2 + \\lvert \\mathbf{a} - \\mathbf{b} \\rvert^2 = 4\\mathbf{a} \\cdot \\mathbf{b}$',
        ],
        correct: 1,
        feedback: `A két négyzetes azonosságot összeadva a $+2\\mathbf{a}\\cdot\\mathbf{b}$ és $-2\\mathbf{a}\\cdot\\mathbf{b}$ tagok kiesnek, így $\\lvert \\mathbf{a}+\\mathbf{b} \\rvert^2 + \\lvert \\mathbf{a}-\\mathbf{b} \\rvert^2 = 2(\\lvert \\mathbf{a} \\rvert^2 + \\lvert \\mathbf{b} \\rvert^2)$.`,
      },
      {
        question: `Egy $2$ élű $ABCDEFGH$ kockában ($A(0;0;0)$, $B(2;0;0)$, $D(0;2;0)$, $E(0;0;2)$) mennyi az $\\overrightarrow{AC}$ és $\\overrightarrow{AF}$ lapátlók skaláris szorzata?`,
        options: ['$0$', '$2$', '$4$', '$8$'],
        correct: 2,
        feedback: `$C(2; 2; 0) \\implies \\overrightarrow{AC} = (2; 2; 0)$, $F(2; 0; 2) \\implies \\overrightarrow{AF} = (2; 0; 2)$. Skaláris szorzatuk: $2\\cdot 2 + 2\\cdot 0 + 0\\cdot 2 = 4$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Alapműveletek és koordináták:** $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = (b_1 - a_1;\\; b_2 - a_2)$; összeadás, kivonás és skalárral szorzás koordinátánként történik; vektor hossza $\\lvert \\mathbf{v} \\rvert = \\sqrt{v_1^2 + v_2^2}$.',
      '**Párhuzamosság:** $\\mathbf{a} \\parallel \\mathbf{b} \\iff \\mathbf{b} = \\lambda \\mathbf{a} \\iff a_1 b_2 - a_2 b_1 = 0$.',
      '**Skaláris szorzat:** $\\mathbf{a} \\cdot \\mathbf{b} = \\lvert \\mathbf{a} \\rvert \\lvert \\mathbf{b} \\rvert \\cos\\gamma = a_1 b_1 + a_2 b_2$. Eredménye mindig **valós szám**; előjele jelzi, hogy $\\gamma$ hegyes ($>0$), derék ($=0$) vagy tompa ($<0$).',
      '**Merőlegesség és szögszámítás:** $\\mathbf{a} \\perp \\mathbf{b} \\iff a_1 b_1 + a_2 b_2 = 0$; a $(v_1; v_2)$ vektor $90^\\circ$-os elforgatottja $(-v_2; v_1)$; hajlásszög $\\cos\\gamma = \\dfrac{\\mathbf{a} \\cdot \\mathbf{b}}{\\lvert \\mathbf{a} \\rvert \\lvert \\mathbf{b} \\rvert}$ (közös kezdőpontból!).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Középszint alapjai:** műveletek koordinátákkal, $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$, hossz, párhuzamosság, merőlegesség ($\\mathbf{a}\\cdot\\mathbf{b} = 0$), $90^\\circ$-os elforgatás és hajlásszög-számítás.',
      '**Vektorfelbontás:** két nem párhuzamos $\\mathbf{a}, \\mathbf{b}$ vektorral minden síkbeli vektor egyértelműen felírható $\\mathbf{v} = \\lambda\\mathbf{a} + \\mu\\mathbf{b}$ alakban; osztópont $\\mathbf{p} = \\frac{n\\mathbf{a} + m\\mathbf{b}}{m+n}$, súlypont $\\mathbf{s} = \\frac{\\mathbf{a}+\\mathbf{b}+\\mathbf{c}}{3}$.',
      '**Vektorok a 3D térben:** $\\lvert \\mathbf{v} \\rvert = \\sqrt{v_1^2 + v_2^2 + v_3^2}$, $\\mathbf{u}\\cdot\\mathbf{v} = u_1 v_1 + u_2 v_2 + u_3 v_3$; merőlegesség és hajlásszög pontosan a síkbeli képletekkel számolható.',
      '**Algebrai tulajdonságok és bizonyítások:** $\\lvert \\mathbf{a} \\pm \\mathbf{b} \\rvert^2 = \\lvert \\mathbf{a} \\rvert^2 \\pm 2\\mathbf{a}\\cdot\\mathbf{b} + \\lvert \\mathbf{b} \\rvert^2$, $(\\mathbf{a}+\\mathbf{b})\\cdot(\\mathbf{a}-\\mathbf{b}) = \\lvert \\mathbf{a} \\rvert^2 - \\lvert \\mathbf{b} \\rvert^2$ — ezekkel azonnal igazolható a koszinusztétel, a rombusz átlóinak merőlegessége és a Thalesz-tétel.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
