import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AltitudesOrthocenterFigure,
  AngleBisectorPythagorasProofFigure,
  CircumcircleFigure,
  IncircleFigure,
  MediansCentroidFigure,
  PythagorasSpecialTrianglesFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.2 Háromszögek, Pitagorasz-tétel – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const haromszogekExamples: GradLessonBlock[] = [
  // ── 1–9. Közös példák ────────────────────────────────────────
  {
    type: 'example',
    title: 'Egyenlő szárú háromszög magassága és területe',
    difficulty: 1,
    basedOn: 'Háromszögek osztályozása',
    problem: `Egy egyenlő szárú háromszög alapja $c = 16\\text{ cm}$, szárai $a = b = 10\\text{ cm}$ hosszúak. Számítsd ki az alaphoz tartozó magasságot és a háromszög területét!`,
    steps: [
      {
        text: `Az egyenlő szárú háromszög alaphoz tartozó $m_c$ magassága egyben felezi is az alapot, így két egybevágó derékszögű háromszöget kapunk, amelyek egyik befogója $\\frac{c}{2} = 8\\text{ cm}$, átfogója pedig $a = 10\\text{ cm}$.`,
      },
      {
        text: `A Pitagorasz-tételből a magasság:
$$
m_c = \\sqrt{10^2 - 8^2} = \\sqrt{100 - 64} = \\sqrt{36} = 6\\text{ cm}.
$$`,
      },
      {
        text: `A háromszög területe:
$$
T = \\frac{c \\cdot m_c}{2} = \\frac{16 \\cdot 6}{2} = 48\\text{ cm}^2.
$$`,
      },
    ],
    answer: `Az alaphoz tartozó magasság $m_c = 6\\text{ cm}$, a háromszög területe $T = 48\\text{ cm}^2$.`,
  },

  {
    type: 'example',
    title: 'Belső és külső szögek arányból',
    difficulty: 1,
    basedOn: 'Belső és külső szögek',
    problem: `Egy háromszög belső szögeinek aránya $2 : 3 : 4$. Határozd meg a háromszög belső és külső szögeit!`,
    steps: [
      {
        text: `Jelöljük a belső szögeket $2x$, $3x$ és $4x$-szel! A belső szögek összege $180^\\circ$:
$$
2x + 3x + 4x = 180^\\circ \\quad \\Longrightarrow \\quad 9x = 180^\\circ \\quad \\Longrightarrow \\quad x = 20^\\circ.
$$`,
      },
      {
        text: `A belső szögek tehát:
$$
\\alpha = 2 \\cdot 20^\\circ = 40^\\circ, \\qquad \\beta = 3 \\cdot 20^\\circ = 60^\\circ, \\qquad \\gamma = 4 \\cdot 20^\\circ = 80^\\circ.
$$`,
      },
      {
        text: `A külső szögek a megfelelő belső szögek mellékszögei ($180^\\circ$-ra egészítik ki őket):
$$
\\alpha' = 140^\\circ, \\qquad \\beta' = 120^\\circ, \\qquad \\gamma' = 100^\\circ.
$$
Ellenőrzés: $140^\\circ + 120^\\circ + 100^\\circ = 360^\\circ$.`,
      },
    ],
    answer: `Belső szögek: $40^\\circ, 60^\\circ, 80^\\circ$; külső szögek: $140^\\circ, 120^\\circ, 100^\\circ$.`,
  },

  {
    type: 'example',
    title: 'Harmadik oldal lehetséges egész értékei',
    difficulty: 1,
    basedOn: 'Háromszög-egyenlőtlenség és oldal–szög viszonyok',
    problem: `Egy háromszög két oldala $a = 7\\text{ cm}$ és $b = 12\\text{ cm}$. Hányféle egész centiméter lehet a harmadik $c$ oldal hossza, és ezek közül hány esetben lesz $c$ a háromszög egyértelműen leghosszabb oldala?`,
    steps: [
      {
        text: `A háromszög-egyenlőtlenség szerint:
$$
|b - a| < c < a + b \\quad \\Longrightarrow \\quad 12 - 7 < c < 12 + 7 \\quad \\Longrightarrow \\quad 5 < c < 19.
$$`,
      },
      {
        text: `Az $5 < c < 19$ feltételt kielégítő egész számok: $6, 7, 8, \\dots, 18$. Darabszámuk $18 - 6 + 1 = 13$.`,
      },
      {
        text: `Ahhoz, hogy $c$ legyen az egyértelműen leghosszabb oldal, $c > 12$ is kell: $12 < c < 19$, azaz $c \\in \\{13, 14, 15, 16, 17, 18\\}$ — ez $6$ eset.`,
      },
    ],
    answer: `Összesen $13$ egész hosszúság lehetséges ($6\\text{ cm}$-től $18\\text{ cm}$-ig), ebből $6$ esetben a $c$ oldal a leghosszabb.`,
  },

  {
    type: 'example',
    title: 'Második magasság számítása területtel',
    difficulty: 2,
    basedOn: 'Magasságok és a magasságpont',
    problem: `Egy háromszög két oldala $a = 10\\text{ cm}$ és $b = 15\\text{ cm}$. Az $a$ oldalhoz tartozó magasság $m_a = 9\\text{ cm}$. Mekkora a $b$ oldalhoz tartozó $m_b$ magasság?`,
    figure: <AltitudesOrthocenterFigure maxWidth={480} />,
    steps: [
      {
        text: `Írjuk fel a háromszög területét az $a$ oldallal és a hozzá tartozó magassággal:
$$
T = \\frac{a \\cdot m_a}{2} = \\frac{10 \\cdot 9}{2} = 45\\text{ cm}^2.
$$`,
      },
      {
        text: `Ugyanez a terület a $b$ oldallal is felírható:
$$
T = \\frac{b \\cdot m_b}{2} \\quad \\Longrightarrow \\quad 45 = \\frac{15 \\cdot m_b}{2} \\quad \\Longrightarrow \\quad m_b = \\frac{90}{15} = 6\\text{ cm}.
$$
Ellenőrzés: a hosszabb oldalhoz ($15 > 10$) valóban rövidebb magasság tartozik ($6 < 9$).`,
      },
    ],
    answer: `A $b$ oldalhoz tartozó magasság $m_b = 6\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Súlypont távolságai és a középvonal hossza',
    difficulty: 2,
    basedOn: 'Súlyvonalak, súlypont és a középvonal tétele',
    problem: `Az $ABC$ háromszögben az $AB$ oldal hossza $c = 14\\text{ cm}$, az ehhez az oldalhoz tartozó $CF_c$ súlyvonal hossza pedig $s_c = 15\\text{ cm}$. Határozd meg a súlypont ($S$) távolságát a $C$ csúcstól és az $F_c$ felezőponttól, valamint az $AB$-vel párhuzamos $F_a F_b$ középvonal hosszát!`,
    figure: <MediansCentroidFigure maxWidth={480} />,
    steps: [
      {
        text: `A súlypont minden súlyvonalat a csúcstól kezdve $2 : 1$ arányban oszt, vagyis $CS + SF_c = 2x + x = 3x = 15\\text{ cm}$, ahonnan $x = 5\\text{ cm}$.`,
      },
      {
        text: `Így $CS = 2x = 10\\text{ cm}$ és $SF_c = x = 5\\text{ cm}$.`,
      },
      {
        text: `A középvonal tétele szerint $F_a F_b \\parallel AB$ és hossza a harmadik oldal fele:
$$
F_a F_b = \\frac{AB}{2} = \\frac{14}{2} = 7\\text{ cm}.
$$`,
      },
    ],
    answer: `$CS = 10\\text{ cm}$, $SF_c = 5\\text{ cm}$, az $F_a F_b$ középvonal hossza $7\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Derékszögű háromszög köré írt köre és átfogóhoz tartozó súlyvonala',
    difficulty: 2,
    basedOn: 'Oldalfelező merőlegesek és a köré írt kör',
    problem: `Egy derékszögű háromszög két befogója $a = 9\\text{ cm}$ és $b = 12\\text{ cm}$. Mekkora a köré írt körének sugara ($R$) és az átfogóhoz tartozó súlyvonalának hossza ($s_c$)?`,
    figure: <CircumcircleFigure maxWidth={480} />,
    steps: [
      {
        text: `Először a Pitagorasz-tétellel kiszámítjuk az átfogót:
$$
c = \\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15\\text{ cm}.
$$`,
      },
      {
        text: `Derékszögű háromszögben a köré írt kör középpontja ($O$) az átfogó felezőpontja, ezért:
$$
R = \\frac{c}{2} = \\frac{15}{2} = 7{,}5\\text{ cm}.
$$`,
      },
      {
        text: `Az átfogóhoz tartozó súlyvonal a derékszögű csúcsot éppen $O$-val köti össze, tehát hossza szintén a köré írt kör sugara: $s_c = R = 7{,}5\\text{ cm}$.`,
      },
    ],
    answer: `A köré írt kör sugara $R = 7{,}5\\text{ cm}$, az átfogóhoz tartozó súlyvonal hossza $s_c = 7{,}5\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Egyenlő szárú háromszög beírt körének sugara és érintőszakaszai',
    difficulty: 2,
    basedOn: 'Szögfelezők és a beírt kör',
    problem: `Egy egyenlő szárú háromszög alapja $c = 12\\text{ cm}$, két szára $a = b = 10\\text{ cm}$. Számítsd ki a beírt körének sugarát ($r$) és az egyes csúcsokból húzott érintőszakaszok hosszát!`,
    figure: <IncircleFigure maxWidth={480} />,
    steps: [
      {
        text: `Az alaphoz tartozó magasság a Pitagorasz-tételből ($\\frac{c}{2} = 6\\text{ cm}$):
$$
m_c = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}.
$$
A háromszög területe $T = \\frac{12 \\cdot 8}{2} = 48\\text{ cm}^2$.`,
      },
      {
        text: `A félkerület $s = \\frac{10 + 10 + 12}{2} = 16\\text{ cm}$. Innen a beírt kör sugara:
$$
r = \\frac{T}{s} = \\frac{48}{16} = 3\\text{ cm}.
$$`,
      },
      {
        text: `Az $A$ és $B$ csúcsokból induló érintőszakaszok hossza $s - a = 16 - 10 = 6\\text{ cm}$, a $C$ csúcsból induló érintőszakaszok hossza pedig $s - c = 16 - 12 = 4\\text{ cm}$. (Ellenőrzés: $6 + 4 = 10 = a$ és $6 + 6 = 12 = c$.)`,
      },
    ],
    answer: `A beírt kör sugara $r = 3\\text{ cm}$; az érintőszakaszok hossza az $A, B$ csúcsokból $6\\text{ cm}$, a $C$ csúcsból $4\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Szögfajta eldöntése és átfogóhoz tartozó magasság',
    difficulty: 2,
    basedOn: 'A Pitagorasz-tétel és megfordítása',
    problem: `Egy háromszög oldalai $a = 8\\text{ cm}$, $b = 15\\text{ cm}$ és $c = 17\\text{ cm}$. Döntsd el, milyen szögfajtájú a háromszög, majd számítsd ki a leghosszabb oldalhoz tartozó magasságát!`,
    steps: [
      {
        text: `Először ellenőrizzük a háromszög-egyenlőtlenséget: $8 + 15 = 23 > 17$, tehát a háromszög létezik.`,
      },
      {
        text: `Hasonlítsuk össze a két rövidebb oldal négyzetösszegét a leghosszabb oldal négyzetével:
$$
a^2 + b^2 = 8^2 + 15^2 = 64 + 225 = 289 = 17^2 = c^2.
$$
A Pitagorasz-tétel megfordítása miatt a háromszög **derékszögű**, a derékszög a $c = 17\\text{ cm}$-es oldallal szemben van.`,
      },
      {
        text: `A terület kétféle felírásából ($\\frac{ab}{2} = \\frac{c \\cdot m_c}{2}$):
$$
m_c = \\frac{a \\cdot b}{c} = \\frac{8 \\cdot 15}{17} = \\frac{120}{17} \\approx 7{,}06\\text{ cm}.
$$`,
      },
    ],
    answer: `A háromszög derékszögű, a leghosszabb oldalhoz tartozó magasság $m_c = \\frac{120}{17} \\approx 7{,}06\\text{ cm}$.`,
  },

  {
    type: 'example',
    title: 'Nevezetes szögek összekapcsolása egy magassággal',
    difficulty: 2,
    basedOn: 'Nevezetes derékszögű háromszögek',
    problem: `Az $ABC$ háromszögben $\\alpha = 45^\\circ$, $\\beta = 30^\\circ$, és a $C$ csúcsból az $AB$ oldalra bocsátott magasság $CD = 6\\text{ cm}$ ($D \\in AB$). Számítsd ki a háromszög pontos kerületét és területét!`,
    figure: <PythagorasSpecialTrianglesFigure maxWidth={480} />,
    steps: [
      {
        text: `Az $ADC$ háromszög $45^\\circ - 45^\\circ - 90^\\circ$-os derékszögű háromszög, így:
$$
AD = CD = 6\\text{ cm}, \\qquad AC = 6\\sqrt{2}\\text{ cm}.
$$`,
      },
      {
        text: `A $BDC$ háromszög $30^\\circ - 60^\\circ - 90^\\circ$-os, ahol a $30^\\circ$-os szöggel szemközti befogó $CD = 6\\text{ cm}$. Ezért:
$$
BC = 2 \\cdot 6 = 12\\text{ cm}, \\qquad BD = 6\\sqrt{3}\\text{ cm}.
$$`,
      },
      {
        text: `Az $AB$ oldal hossza $AB = AD + BD = 6 + 6\\sqrt{3}\\text{ cm}$. Innen a kerület és a terület:
$$
K = (6 + 6\\sqrt{3}) + 12 + 6\\sqrt{2} = 18 + 6\\sqrt{2} + 6\\sqrt{3} \\approx 36{,}88\\text{ cm},
$$
$$
T = \\frac{AB \\cdot CD}{2} = \\frac{(6 + 6\\sqrt{3}) \\cdot 6}{2} = 18 + 18\\sqrt{3} \\approx 49{,}18\\text{ cm}^2.
$$`,
      },
    ],
    answer: `Kerület: $18 + 6\\sqrt{2} + 6\\sqrt{3}\\text{ cm}$ ($\\approx 36{,}88\\text{ cm}$); terület: $18 + 18\\sqrt{3}\\text{ cm}^2$ ($\\approx 49{,}18\\text{ cm}^2$).`,
  },

  // ── 10–11. Emelt szintű példák ───────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Szögfelezőtétel és részterületek aránya',
    difficulty: 3,
    basedOn: 'A szögfelezőtétel és alkalmazásai',
    problem: `Az $ABC$ háromszög oldalai $a = 10\\text{ cm}$, $b = 14\\text{ cm}$, $c = 12\\text{ cm}$. A $C$ csúcsból húzott belső szögfelező a $D$ pontban metszi az $AB$ oldalt. Számítsd ki a $BD$ és $DA$ szakaszok hosszát, valamint a $BCD$ és $ACD$ háromszögek területének arányát!`,
    figure: <AngleBisectorPythagorasProofFigure maxWidth={480} />,
    steps: [
      {
        text: `A belső szögfelezőtétel szerint a szögfelező a szemközti $AB$ oldalt a szomszédos oldalak arányában osztja:
$$
\\frac{BD}{DA} = \\frac{BC}{AC} = \\frac{10}{14} = \\frac{5}{7}.
$$`,
      },
      {
        text: `Mivel $BD + DA = AB = 12\\text{ cm}$, írjuk a szeleteket $5k$ és $7k$ alakban:
$$
5k + 7k = 12 \\quad \\Longrightarrow \\quad 12k = 12 \\quad \\Longrightarrow \\quad k = 1\\text{ cm}.
$$
Tehát $BD = 5\\text{ cm}$ és $DA = 7\\text{ cm}$.`,
      },
      {
        text: `A $BCD$ és $ACD$ háromszögek $C$ csúcsból az $AB$ egyenesre bocsátott magassága közös ($m_c$), ezért területük aránya megegyezik az alapjaik arányával:
$$
\\frac{T_{BCD}}{T_{ACD}} = \\frac{BD}{DA} = \\frac{5}{7}.
$$`,
      },
    ],
    answer: `$BD = 5\\text{ cm}$, $DA = 7\\text{ cm}$, a két részterület aránya $5 : 7$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Derékszögű háromszög beírt és köré írt sugarának összefüggése',
    difficulty: 3,
    basedOn: 'Nevezetes pontok és a Pitagorasz-tétel bizonyítása',
    problem: `Bizonyítsd be, hogy minden $a, b$ befogójú és $c$ átfogójú derékszögű háromszögben a köré írt kör sugara ($R$) és a beírt kör sugara ($r$) kielégíti a $2R + 2r = a + b$ összefüggést!`,
    steps: [
      {
        text: `A köré írt kör középpontja derékszögű háromszögben az átfogó felezőpontja, így $R = \\frac{c}{2}$, vagyis $2R = c$.`,
      },
      {
        text: `Jelöljük a beírt kör érintési pontjait a $BC = a$, $CA = b$, $AB = c$ oldalakon rendre $E_a$, $E_b$, $E_c$-vel! A derékszögű $C$ csúcsnál az $IE_a$ és $IE_b$ sugarak merőlegesek a befogókra, így az $IE_a C E_b$ négyszög $r$ oldalú négyzet, azaz $CE_a = CE_b = r$.`,
      },
      {
        text: `Egy külső pontból körhöz húzott érintőszakaszok egyenlő hosszúak, ezért:
$$
AE_c = AE_b = b - r, \\qquad BE_c = BE_a = a - r.
$$
Összeadva az átfogó két darabját:
$$
c = AE_c + BE_c = (b - r) + (a - r) = a + b - 2r \\quad \\Longrightarrow \\quad c + 2r = a + b.
$$
Mivel $c = 2R$, pontosan $2R + 2r = a + b$ adódik.`,
      },
    ],
    answer: `Igazoltuk, hogy $2R + 2r = c + 2r = a + b$ minden derékszögű háromszögben.`,
  },

  // ── Tipikus hibák (5 db) ─────────────────────────────────────
  {
    type: 'mistake',
    title: 'Átfogó és befogó felcserélése a Pitagorasz-tételben',
    wrong: `Egy derékszögű háromszög átfogója $10\\text{ cm}$, egyik befogója $6\\text{ cm}$. A másik befogó: $b = \\sqrt{10^2 + 6^2} = \\sqrt{136} \\approx 11{,}66\\text{ cm}$.`,
    why: `A Pitagorasz-tételben az átfogó ($c$) mindig **egyedül** áll az egyenlőség egyik oldalán ($a^2 + b^2 = c^2$). Ráadásul egy befogó soha nem lehet hosszabb az átfogónál ($11{,}66 > 10$ már azonnal gyanús!).`,
    right: `Ha befogót keresel, mindig **kivonni** kell az átfogó négyzetéből: $b = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8\\text{ cm}$.`,
  },
  {
    type: 'mistake',
    title: 'Egyenlőség megengedése a háromszög-egyenlőtlenségben',
    wrong: `A $3\\text{ cm}$, $4\\text{ cm}$ és $7\\text{ cm}$ hosszú szakaszokból szerkeszthető háromszög, mert $3 + 4 \\ge 7$.`,
    why: `A háromszög-egyenlőtlenségben **szigorú** egyenlőtlenség ($a + b > c$) kell! Ha $3 + 4 = 7$, a két rövidebb oldal pontosan rásimul a leghosszabbra, a három csúcs egy egyenesre esik, így nem keletkezik háromszög.`,
    right: `Mivel $3 + 4 = 7 \\ngtr 7$, ezekből a szakaszokból **nem** szerkeszthető háromszög.`,
  },
  {
    type: 'mistake',
    title: 'Külső szög összekeverése a 360° − α reflexszöggel',
    wrong: `Ha a belső szög $\\alpha = 50^\\circ$, akkor a külső szög $360^\\circ - 50^\\circ = 310^\\circ$.`,
    why: `A $360^\\circ - \\alpha$ szög a teljes szögből fennmaradó **homorú (reflex) szög**, nem a háromszög külső szöge!`,
    right: `A külső szög mindig a belső szög **mellékszöge** (az egyik oldal és a másik oldal meghosszabbítása közti szög): $\\alpha' = 180^\\circ - 50^\\circ = 130^\\circ$.`,
  },
  {
    type: 'mistake',
    title: 'A súlypont 2 : 1 arányának fordított alkalmazása',
    wrong: `Ha a $CF_c$ súlyvonal hossza $12\\text{ cm}$, akkor a súlypont a $C$ csúcstól $4\\text{ cm}$-re, az $F_c$ oldalfelező ponttól pedig $8\\text{ cm}$-re van.`,
    why: `A súlypont mindig az **oldalhoz van közelebb**, a csúcstól távolabb! A $2 : 1$ arány a **csúcstól** az oldalfelező pont felé értendő ($CS : SF_c = 2 : 1$).`,
    right: `$CS = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}$ (a csúcstól távolabb) és $SF_c = \\frac{1}{3} \\cdot 12 = 4\\text{ cm}$ (az oldalhoz közelebb).`,
  },
  {
    type: 'mistake',
    title: 'Tompaszögű háromszög magasságpontja vagy köré írt körének középpontja belülre rajzolva',
    wrong: `Minden háromszögben mind a négy nevezetes pont ($M, S, O, I$) a háromszög belsejében helyezkedik el.`,
    why: `Ez csak **hegyesszögű** háromszögre igaz! Tompaszögű háromszögben a két hegyesszögű csúcsból húzott magasság az oldalak meghosszabbítását metszi, ezért a magasságpont ($M$) és a köré írt kör középpontja ($O$) is a háromszögön **kívül** van.`,
    right: `Csak a súlypont ($S$) és a beírt kör középpontja ($I$) van mindig belül; tompaszögű háromszögben $M$ és $O$ kívül esik (derékszögűben $M$ a derékszögű csúcs, $O$ pedig az átfogó felezőpontja).`,
  },

  // ── Érettségi mintafeladatok (2 KOZEP + 2 EMELT) ─────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Egyenlő szárú szögek és Pitagorasz-tétel',
    points: 4,
    problem: `a) Egy egyenlő szárú háromszög egyik belső szöge $52^\\circ$. Add meg a háromszög másik két belső szögének összes lehetséges értékét!
b) Egy derékszögű háromszög átfogója $25\\text{ cm}$, egyik befogója $7\\text{ cm}$. Számítsd ki a háromszög területét!`,
    steps: [
      {
        text: `**a) 1. eset:** Az $52^\\circ$-os szög a két egyenlő szár közötti szög. Ekkor a két alapon fekvő szög egyenlő:
$$
\\frac{180^\\circ - 52^\\circ}{2} = \\frac{128^\\circ}{2} = 64^\\circ.
$$
Tehát a másik két szög $64^\\circ$ és $64^\\circ$.`,
      },
      {
        text: `**a) 2. eset:** Az $52^\\circ$-os szög az alapon fekvő egyik szög. Ekkor a másik alapon fekvő szög is $52^\\circ$, a harmadik szög pedig $180^\\circ - 2 \\cdot 52^\\circ = 76^\\circ$. Tehát a másik két szög $52^\\circ$ és $76^\\circ$.`,
      },
      {
        text: `**b)** A másik befogó a Pitagorasz-tételből:
$$
b = \\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24\\text{ cm}.
$$
A derékszögű háromszög területe:
$$
T = \\frac{7 \\cdot 24}{2} = 84\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a) $64^\\circ, 64^\\circ$ vagy $52^\\circ, 76^\\circ$. b) $T = 84\\text{ cm}^2$.`,
    scoring: [
      'a) Az 1. eset ($64^\\circ, 64^\\circ$) helyes megadása: **1 pont**.',
      'a) A 2. eset ($52^\\circ, 76^\\circ$) helyes megadása: **1 pont**.',
      'b) A másik befogó ($24\\text{ cm}$) kiszámítása Pitagorasz-tétellel: **1 pont**.',
      'b) A terület ($84\\text{ cm}^2$) helyes kiszámítása: **1 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Háromszög alakú virágágyás és szökőkút',
    points: 12,
    problem: `Egy parkban egyenlő szárú háromszög alakú virágágyást alakítanak ki, amelynek oldalai $a = 13\\text{ m}$, $b = 13\\text{ m}$ és $c = 10\\text{ m}$.
a) Számítsd ki a $c$ oldalhoz tartozó magasságot és a virágágyás területét!
b) A virágágyás belsejében a lehető legnagyobb sugarú kör alakú szökőkutat helyeznek el (a háromszög beírt körét). Mekkora a szökőkút sugara és területe?
c) Milyen távolságra van a szökőkút középpontja a két $13\\text{ m}$-es oldal közös $C$ csúcsától, és milyen távolságra van a virágágyás $S$ súlypontjától?`,
    steps: [
      {
        text: `**a)** Az alaphoz tartozó magasság felezi a $c = 10\\text{ m}$-es alapot ($\\frac{c}{2} = 5\\text{ m}$). Pitagorasz-tétellel:
$$
m_c = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ m}.
$$
A virágágyás területe:
$$
T = \\frac{c \\cdot m_c}{2} = \\frac{10 \\cdot 12}{2} = 60\\text{ m}^2.
$$`,
      },
      {
        text: `**b)** A háromszög félkerülete $s = \\frac{13 + 13 + 10}{2} = 18\\text{ m}$. A beírt kör sugara:
$$
r = \\frac{T}{s} = \\frac{60}{18} = \\frac{10}{3}\\text{ m} \\approx 3{,}33\\text{ m}.
$$
A szökőkút területe:
$$
T_{\\text{kör}} = r^2 \\pi = \\frac{100}{9}\\pi \\approx 34{,}91\\text{ m}^2.
$$`,
      },
      {
        text: `**c)** Egyenlő szárú háromszögben a $C$ csúcsból induló $CF_c$ szimmetriatengelyen rajta van a beírt kör $I$ középpontja és az $S$ súlypont is.
- Mivel $I$ az $AB$ oldaltól $IF_c = r = \\frac{10}{3}\\text{ m}$ távolságra van, a $C$ csúcstól mért távolsága:
$$
CI = m_c - r = 12 - \\frac{10}{3} = \\frac{26}{3}\\text{ m} \\approx 8{,}67\\text{ m}.
$$
- Az $S$ súlypont a $CF_c = 12\\text{ m}$-es súlyvonalat $2 : 1$ arányban osztja, így $CS = \\frac{2}{3} \\cdot 12 = 8\\text{ m}$ (és $SF_c = 4\\text{ m}$).
- Mivel $C$, $S$, $I$, $F_c$ egy egyenesen, ebben a sorrendben helyezkednek el:
$$
SI = CI - CS = \\frac{26}{3} - 8 = \\frac{2}{3}\\text{ m} \\approx 0{,}67\\text{ m}.
$$`,
      },
    ],
    answer: `a) $m_c = 12\\text{ m}$, $T = 60\\text{ m}^2$. b) $r = \\frac{10}{3} \\approx 3{,}33\\text{ m}$, $T_{\\text{kör}} \\approx 34{,}91\\text{ m}^2$. c) $CI = \\frac{26}{3} \\approx 8{,}67\\text{ m}$, $SI = \\frac{2}{3} \\approx 0{,}67\\text{ m}$.`,
    scoring: [
      'a) A magasság ($12\\text{ m}$) kiszámítása Pitagorasz-tétellel: **2 pont**; a terület ($60\\text{ m}^2$): **2 pont**.',
      'b) Félkerület és $r = \\frac{T}{s} = \\frac{10}{3}\\text{ m}$: **2 pont**; a kör területe ($\\approx 34{,}91\\text{ m}^2$): **2 pont**.',
      'c) Annak felismerése, hogy $I$ és $S$ is a $CF_c$ szimmetriatengelyen van, $CI = \\frac{26}{3}\\text{ m}$: **2 pont**; $CS = 8\\text{ m}$ és $SI = \\frac{2}{3}\\text{ m}$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Derékszögű háromszög nevezetes vonalai és pontjai',
    points: 14,
    problem: `Az $ABC$ derékszögű háromszögben $\\gamma = 90^\\circ$, a befogók hossza $a = 15\\text{ cm}$ és $b = 20\\text{ cm}$.
a) Számítsd ki az átfogót ($c$), az átfogóhoz tartozó magasságot ($m_c$), valamint a köré írt ($R$) és a beírt ($r$) kör sugarát!
b) A $C$ csúcsból húzott belső szögfelező a $D$ pontban metszi az $AB$ átfogót. Határozd meg a $BD$ és $DA$ szakaszok pontos hosszát!
c) Bizonyítsd be, hogy a $CD$ szögfelező a $C$-ből induló $CT_c$ magasság és $CO$ súlyvonal közötti szöget is felezi, majd számítsd ki az $O$ (köré írt kör középpontja) és $I$ (beírt kör középpontja) pontok távolságát!`,
    steps: [
      {
        text: `**a)** Pitagorasz-tétellel: $c = \\sqrt{15^2 + 20^2} = \\sqrt{625} = 25\\text{ cm}$.
- Terület kétféleképpen: $m_c = \\frac{ab}{c} = \\frac{15 \\cdot 20}{25} = 12\\text{ cm}$.
- Köré írt kör sugara: $R = \\frac{c}{2} = 12{,}5\\text{ cm}$.
- Beírt kör sugara: $r = \\frac{a + b - c}{2} = \\frac{15 + 20 - 25}{2} = 5\\text{ cm}$ (vagy $r = \\frac{T}{s} = \\frac{150}{30} = 5\\text{ cm}$).`,
      },
      {
        text: `**b)** A szögfelezőtétel szerint:
$$
\\frac{BD}{DA} = \\frac{BC}{AC} = \\frac{15}{20} = \\frac{3}{4}.
$$
Mivel $BD + DA = 25\\text{ cm}$:
$$
BD = 25 \\cdot \\frac{3}{7} = \\frac{75}{7}\\text{ cm} \\approx 10{,}71\\text{ cm}, \\qquad DA = 25 \\cdot \\frac{4}{7} = \\frac{100}{7}\\text{ cm} \\approx 14{,}29\\text{ cm}.
$$`,
      },
      {
        text: `**c) Bizonyítás:**
- A $CT_c B$ derékszögű háromszögben $\\angle T_c C B = 90^\\circ - \\beta = \\alpha$.
- Az $OCA$ háromszög egyenlő szárú ($OA = OC = R$), ezért $\\angle OCA = \\alpha$.
- Mivel $CD$ felezi a $90^\\circ$-os szöget, $\\angle BCD = \\angle ACD = 45^\\circ$. Így:
$$
\\angle T_c CD = 45^\\circ - \\alpha = \\angle DCO,
$$
tehát $CD$ valóban felezi a magasság és a súlyvonal közötti szöget.`,
      },
      {
        text: `**c) Az $OI$ távolság:** Helyezzük a háromszöget koordináta-rendszerbe: $C(0; 0)$, $A(20; 0)$, $B(0; 15)$!
- $O$ az $AB$ felezőpontja: $O(10; 7{,}5)$.
- $I$ mindkét tengelytől $r = 5$ távolságra van az első síknegyedben: $I(5; 5)$.
- Távolságuk:
$$
OI = \\sqrt{(10 - 5)^2 + (7{,}5 - 5)^2} = \\sqrt{25 + 6{,}25} = \\sqrt{31{,}25} = \\frac{5\\sqrt{5}}{2} \\approx 5{,}59\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $c = 25\\text{ cm}$, $m_c = 12\\text{ cm}$, $R = 12{,}5\\text{ cm}$, $r = 5\\text{ cm}$. b) $BD = \\frac{75}{7}\\text{ cm}$, $DA = \\frac{100}{7}\\text{ cm}$. c) $OI = \\frac{5\\sqrt{5}}{2} \\approx 5{,}59\\text{ cm}$.`,
    scoring: [
      'a) $c = 25\\text{ cm}$ (**1 pont**), $m_c = 12\\text{ cm}$ (**1 pont**), $R = 12{,}5\\text{ cm}$ (**1 pont**), $r = 5\\text{ cm}$ (**2 pont**).',
      'b) Szögfelezőtétel felírása ($3 : 4$ arány): **2 pont**; $BD = \\frac{75}{7}\\text{ cm}$ és $DA = \\frac{100}{7}\\text{ cm}$: **2 pont**.',
      'c) $\\angle T_c C B = \\alpha$ és $\\angle OCA = \\alpha$ igazolása, szögfelezés lezárása: **2 pont**; $O$ és $I$ koordinátái (vagy más helyes geometriai módszer) és $OI = \\frac{5\\sqrt{5}}{2}\\text{ cm}$: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Súlyvonalak bizonyítása és merőleges súlyvonalak',
    points: 15,
    problem: `Az $ABC$ háromszög $BC$, $CA$, $AB$ oldalainak felezőpontjai rendre $F_a$, $F_b$, $F_c$.
a) Bizonyítsd be, hogy az $AF_a$, $BF_b$, $CF_c$ súlyvonalak egy pontban metszik egymást, és ez a pont minden súlyvonalat a csúcstól kezdve $2 : 1$ arányban oszt!
b) Bizonyítsd be, hogy az $F_a F_b F_c$ középvonal-háromszög területe pontosan a negyede az $ABC$ háromszög területének!
c) Egy $ABC$ háromszögben két súlyvonal hossza $s_a = 9\\text{ cm}$ és $s_b = 12\\text{ cm}$, továbbá $AF_a \\perp BF_b$. Számítsd ki az $AB$ oldal hosszát és az $ABC$ háromszög területét!`,
    steps: [
      {
        text: `**a)** Legyen $S$ az $AF_a$ és $BF_b$ súlyvonalak metszéspontja. A középvonal tétele miatt $F_a F_b \\parallel AB$ és $F_a F_b = \\frac{1}{2} AB$. Váltószögek és csúcsszögek egyenlősége miatt $ABS \\triangle \\sim F_a F_b S \\triangle$, a hasonlóság aránya $\\frac{AB}{F_a F_b} = 2$. Így $\\frac{AS}{SF_a} = \\frac{BS}{SF_b} = 2$. Ugyanígy a $CF_c$ súlyvonal is abban a pontban metszi $AF_a$-t, amely azt a csúcstól $2 : 1$ arányban osztja — ez pontosan az $S$ pont, tehát mindhárom súlyvonal $S$-en megy át.`,
      },
      {
        text: `**b)** A középvonal tétele szerint $F_a F_b = \\frac{c}{2}$, $F_b F_c = \\frac{a}{2}$ és $F_c F_a = \\frac{b}{2}$. Így az $F_a F_b F_c$ háromszög oldalai feleekkorák az $ABC$ háromszög oldalainál, tehát $F_a F_b F_c \\triangle \\sim ABC \\triangle$, a hasonlóság aránya $\\lambda = \\frac{1}{2}$. Hasonló alakzatok területének aránya $\\lambda^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.`,
      },
      {
        text: `**c)** A $2 : 1$ osztási arány miatt:
$$
AS = \\frac{2}{3} \\cdot 9 = 6\\text{ cm}, \\qquad BS = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}.
$$
Mivel $AF_a \\perp BF_b$, az $ABS$ háromszög $S$-nél derékszögű, így Pitagorasz-tétellel:
$$
AB = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}.
$$`,
      },
      {
        text: `Az $ABS$ háromszög területe $T_{ABS} = \\frac{6 \\cdot 8}{2} = 24\\text{ cm}^2$. Mivel a három súlyvonal $6$ egyenlő területű kis háromszögre bontja $ABC$-t, és $ABS$ ezek közül $2$-t foglal magában ($ASF_c$ és $BSF_c$), ezért $T_{ABS} = \\frac{1}{3} T_{ABC}$, ahonnan:
$$
T_{ABC} = 3 \\cdot 24 = 72\\text{ cm}^2.
$$`,
      },
    ],
    answer: `a)–b) Igazoltuk a szövegben. c) $AB = 10\\text{ cm}$, $T_{ABC} = 72\\text{ cm}^2$.`,
    scoring: [
      'a) Középvonal tétele ($F_a F_b \\parallel AB$ és fele): **2 pont**; hasonlóság és $2:1$ arány: **2 pont**; harmadik súlyvonal áthaladásának indoklása: **2 pont**.',
      'b) Hasonlóság ($\\lambda = \\frac{1}{2}$) igazolása: **2 pont**; területarány ($\\lambda^2 = \\frac{1}{4}$) lezárása: **2 pont**.',
      'c) $AS = 6\\text{ cm}$, $BS = 8\\text{ cm}$ és $AB = 10\\text{ cm}$: **2 pont**; $T_{ABS} = 24\\text{ cm}^2$ és $T_{ABC} = 72\\text{ cm}^2$ indoklással: **3 pont**.',
    ],
  },
];
