import type { ExamType, LessonBlock } from '../../../types';
import {
  RightTriangleSpecialFigure,
  TriangleByAnglesFigure,
  TriangleBySidesFigure,
  TriangleCountingFigure,
  TriangleExteriorAngleFigure,
  TriangleInequalityFigure,
  TriangleIntegerRangeFigure,
  TriangleInteriorSumFigure,
  TriangleQuizDiagramFigure,
  TriangleSideAngleOrderFigure,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**A háromszög részei:** pontosan **$3$ csúcsa**, **$3$ oldala** és **$3$ szöge** van. Az oldalai mindig egyenes szakaszok.`,
  `**Derékszögű és egyenlő oldalú háromszög:** a **derékszögű** háromszögben van pontosan **egy derékszög** (ezt negyedkörívvel és ponttal jelöljük). Az **egyenlő oldalú** háromszögnek mind a $3$ oldala egyforma hosszú. Az **egyenlő szárú** háromszögnek legalább $2$ egyforma oldala van.`,
  `**Háromszögek számolása ábrán:** ne csak a kicsiket számold! Először számold meg az **$1$ részből** álló háromszögeket, majd a **$2$ részből**, végül a **$3$ vagy több részből** összeilleszthető nagy háromszögeket.`,
  `**Téglalap kontra háromszög:** ha egy téglalapot egy vonallal átlósan kettévágunk, két egyforma derékszögű háromszöget kapunk — de vigyázz, két összeillesztett kis háromszögből néha **négyszög** lesz, nem háromszög!`,
];

const SUMMARY_HATODIK = [
  `**Kettős osztályozás:** a háromszögeket **oldalaik hossza** szerint (*általános, egyenlő szárú, szabályos*) és **szögeik fajtája** szerint (*hegyesszögű, derékszögű, tompaszögű*) csoportosítjuk.`,
  `**Belső szögek összege:** bármely háromszög három belső szögének összege pontosan **$180^\\circ$** ($\\alpha + \\beta + \\gamma = 180^\\circ$). Ezért egy háromszögben legfeljebb **egy** derékszög vagy **egy** tompaszög lehet.`,
  `**Különleges háromszögek szögei:** a **derékszögű** háromszög két hegyesszögének összege **$90^\\circ$**; az **egyenlő szárú** háromszög alapon fekvő két szöge **egyenlő**; a **szabályos** háromszög minden szöge **$60^\\circ$**.`,
];

const SUMMARY_NYOLCADIK = [
  `**Belső szögek összege:** $\\alpha + \\beta + \\gamma = 180^\\circ$. Egyenlő szárú háromszögben két szög egyenlő (az alapszögek), szabályos háromszögben minden szög $60^\\circ$.`,
  `**Külső szögek és külsőszög-tétel:** a külső szög a mellette lévő belső szög **mellékszöge** ($\\gamma + \\gamma' = 180^\\circ$). A külső szög egyenlő a **két nem mellette fekvő belső szög összegével** ($\\gamma' = \\alpha + \\beta$). A három külső szög összege **$360^\\circ$**.`,
  `**Háromszög-egyenlőtlenség:** három szakaszból akkor alkotható háromszög, ha **bármely két oldal összege nagyobb a harmadiknál** ($a + b > c$, vagyis elég ellenőrizni, hogy a két rövidebb összege nagyobb a leghosszabbnál).`,
  `**Oldalak és szögek viszonya:** egy háromszögben **nagyobb szöggel szemben nagyobb oldal** fekszik (és fordítva); egyenlő szögekkel szemben egyenlő oldalak állnak. A $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os háromszögben a $30^\\circ$-kal szemközti befogó az átfogó fele.`,
];

/**
 * 7.3 Háromszögek: fajták, belső és külső szögek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const haromszogekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A **háromszög** az egyik leggyakoribb és legfontosabb síkidom — találkozhatsz vele a háztetőkben, a közlekedési táblákon vagy éppen a vonalzód alakjában. A 4. osztályos felvételin két dologra különösen gyakran kérdeznek rá: hogyan ismered fel a **derékszögű** és az **egyenlő oldalú** háromszögeket, illetve **hány háromszöget** látsz egy vonalakkal felosztott ábrán!`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már pontosan osztályozzuk a háromszögeket az **oldalaik** és a **szögeik** szerint is, és megtanuljuk a geometria egyik legfontosabb alapszabályát: bármely háromszög három belső szögének összege mindig **$180^\\circ$**. Ennek segítségével könnyedén kiszámolhatod az egyenlő szárú, a szabályos és a derékszögű háromszögek hiányzó szögeit!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a háromszögek szögei és oldalviszonyai szinte minden összetett geometriai feladat alapját adják. A belső szögek összege mellett itt elengedhetetlen a **külsőszög-tétel** ($\\gamma' = \\alpha + \\beta$), a **háromszög-egyenlőtlenség** ($a + b > c$), az oldalak és szögek nagyságrendi kapcsolata, valamint az egyenlő szárú és a $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os háromszögek gyors szögszámítási fogásai.`,
  },

  // ── 1. Háromszögek fajtái és felismerése (Minden szint) ──────
  { type: 'section', title: 'Háromszögek fajtái és felismerése' },
  {
    type: 'definition',
    term: 'Háromszög',
    body: `A **háromszög** olyan síkidom, amelyet három egyenes szakasz (oldal) határol. Pontosan **$3$ csúcsa**, **$3$ oldala** és **$3$ belső szöge** van. A csúcsokat általában nagybetűkkel ($A, B, C$), az oldalak hosszát kisbetűkkel ($a, b, c$) jelöljük.`,
  },
  {
    type: 'rule',
    title: 'Háromszögek az oldalak hossza szerint (4. osztály)',
    levels: NEGYEDIK,
    body: `Figyeld meg az oldalak hosszát! Háromféle háromszöget különböztetünk meg:
- **Általános háromszög:** mind a $3$ oldala különböző hosszúságú (például $4\\text{ cm}$, $5\\text{ cm}$, $7\\text{ cm}$).
- **Egyenlő szárú háromszög:** van legalább **két egyforma hosszú oldala** (ezek a *szárak*, a harmadik az *alap*). Például $5\\text{ cm}$, $5\\text{ cm}$, $3\\text{ cm}$.
- **Egyenlő oldalú háromszög:** mind a **$3$ oldala egyforma hosszú** (például $4\\text{ cm}$, $4\\text{ cm}$, $4\\text{ cm}$). *(Mivel mindhárom oldala egyenlő, egyben egyenlő szárúnak is tekinthető!)*`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <TriangleBySidesFigure showAngleEqualities={false} />,
    caption: 'A kis egyenlőségi vonások az egyforma hosszú oldalakat jelölik.',
  },
  {
    type: 'rule',
    title: 'Háromszögek a szögek fajtája szerint (4. osztály)',
    levels: NEGYEDIK,
    body: `Ha a háromszög szögeit összehasonlítjuk a derékszöggel (például egy vonalzó sarkával):
- **Hegyesszögű háromszög:** mind a $3$ szöge **kisebb a derékszögnél** (hegyesszög).
- **Derékszögű háromszög:** van benne pontosan **egy derékszög** (a másik két szög hegyesszög). Az ábrán a derékszöget mindig **negyedkörívvel és benne ponttal** jelöljük!
- **Tompaszögű háromszög:** van benne pontosan **egy tompaszög** (nagyobb a derékszögnél; a másik két szög hegyesszög).`,
  },
  {
    type: 'rule',
    title: 'Osztályozás oldalak és szögek szerint (6–8. osztály)',
    levels: FELSO,
    body: `Minden háromszöget két szempontból is besorolhatunk:

**1. Az oldalak hossza alapján:**
- **Általános háromszög:** $a \\neq b$, $b \\neq c$, $a \\neq c$ (mindhárom oldal különböző).
- **Egyenlő szárú háromszög:** legalább két oldala egyenlő ($a = b$); ezek a **szárak**, a harmadik oldal az **alap**.
- **Szabályos (egyenlő oldalú) háromszög:** mindhárom oldala egyenlő ($a = b = c$). *(Minden szabályos háromszög egyben egyenlő szárú is!)*

**2. A legnagyobb szöge alapján:**
- **Hegyesszögű:** minden szöge kisebb $90^\\circ$-nál.
- **Derékszögű:** egyik szöge pontosan $90^\\circ$ (a derékszöggel szemközti leghosszabb oldal az **átfogó**, a derékszöget közrefogó két oldal a **befogó**).
- **Tompaszögű:** egyik szöge nagyobb $90^\\circ$-nál ($90^\\circ$-nál nagyobb, $180^\\circ$-nál kisebb).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <TriangleBySidesFigure showAngleEqualities={true} />,
    caption: 'Oldalak szerinti osztályozás: az egyenlő szárú háromszögben két szög, a szabályosban mindhárom szög egyenlő.',
  },
  {
    type: 'figure',
    figure: <TriangleByAnglesFigure />,
    caption: 'Szögek szerinti osztályozás: a derékszöget magyar jelöléssel negyedkörív és pont jelöli.',
  },
  {
    type: 'rule',
    title: 'A két osztályozás kombinációi (3 × 3 táblázat)',
    levels: FELSO,
    body: `Nem minden párosítás létezik! A **szabályos** háromszög minden szöge $60^\\circ$, ezért kizárólag **hegyesszögű** lehet. Az alábbi táblázat mutatja a lehetséges eseteket:

| Oldalak / Szögek | Hegyesszögű | Derékszögű | Tompaszögű |
|---|---|---|---|
| **Általános** | Lehetséges ($50^\\circ, 60^\\circ, 70^\\circ$) | Lehetséges ($30^\\circ, 60^\\circ, 90^\\circ$) | Lehetséges ($25^\\circ, 45^\\circ, 110^\\circ$) |
| **Egyenlő szárú** | Lehetséges ($70^\\circ, 70^\\circ, 40^\\circ$) | Lehetséges ($45^\\circ, 45^\\circ, 90^\\circ$) | Lehetséges ($30^\\circ, 30^\\circ, 120^\\circ$) |
| **Szabályos** | Mindig ($60^\\circ, 60^\\circ, 60^\\circ$) | **Lehetetlen** | **Lehetetlen** |`,
  },

  // ── 2–3. 4. osztályos külön szekciók ────────────────────────
  {
    type: 'section',
    title: 'Háromszögek számolása összetett ábrákon',
    levels: NEGYEDIK,
  },
  {
    type: 'rule',
    title: 'A biztos összeszámlálás módszere: kicsiktől a nagyok felé',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételi egyik kedvenc feladata: *„Hány háromszög látható az ábrán?”* Ha csak ránézésre számolsz, könnyen kihagysz egy-egy nagyobb, több darabból összeálló háromszöget! Kövesd mindig ezt a sorrendet:

1. **Számozd meg** gondolatban (vagy ceruzával) a kis, különálló részeket ($1, 2, 3\\dots$)!
2. Számold össze az **$1$ részből álló** háromszögeket!
3. Nézd meg páronként a szomszédos részeket: melyik **$2$ részből** álló alakzat háromszög?
4. Folytasd a **$3$ részből**, **$4$ részből** stb. álló háromszögekkel egészen a legnagyobb, külső háromszögig!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <TriangleCountingFigure variant="fan-3" showRegionNumbers={true} title="Három részből álló háromszög (3 + 2 + 1 = 6 db)" />,
    caption: '1 részesek: (1), (2), (3) → 3 db; 2 részesek: (1+2), (2+3) → 2 db; 3 részes: (1+2+3) → 1 db. Összesen 6 háromszög!',
  },
  {
    type: 'mistake',
    title: 'Elfelejti az összeillesztett háromszögeket — vagy négyszöget is beleszámol',
    levels: NEGYEDIK,
    wrong: `„Az ábrán csak $3$ kis szám van ($1, 2, 3$), tehát $3$ háromszög van rajta.”`,
    why: `A $1$ és $2$ rész együtt szintén egy érvényes, $3$ egyenes oldalú háromszöget alkot — és az egész nagy ábra is egy háromszög! Ugyanakkor vigyázz az emeletes ábráknál: az alsó szint részei gyakran **$4$ oldalúak (négyszögek)**, azokat tilos beleszámolni!`,
    right: `Mindig ellenőrizd a kis részek összekapcsolásával kapott nagyobb háromszögeket is, és minden jelöltnél számold meg, hogy tényleg **$3$ oldala** van-e!`,
  },

  {
    type: 'section',
    title: 'Különleges háromszögek a környezetünkben',
    levels: NEGYEDIK,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A mindennapi életben és a geometriai rajzokon sokszor találkozol két nagyon különleges háromszöggel:
- A **derékszögű háromszög** olyan, mintha egy téglalapot vagy négyzetet átlósan kettévágtál volna: egyik sarkában pontosan derékszög van (mint egy rajzszögmérő vonalzó sarkán).
- Az **egyenlő oldalú háromszög** mindhárom oldala pontosan egyforma hosszú (mint az elsőbbségadás vagy veszélyt jelző KRESZ-táblák kerete).
- Ha egy téglalapba mindkét átlót behúzzuk, az ábrán **$4$ kisebb** háromszöget és **$4$ nagyobb derékszögű** háromszöget találunk — összesen **$8$** háromszöget!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <TriangleCountingFigure variant="two-tier" showRegionNumbers={true} title="Kétszintes háromszög (3 fent + 3 nagy = 6 db)" />,
    caption: 'A vízszintes vonal felett 3 háromszög van (1, 2, és 1+2), és teljes magasságban is 3 háromszög. Az alsó két rész négyszög!',
  },
  {
    type: 'tip',
    title: 'Így ellenőrizd a derékszöget füzetben vagy rajzon!',
    levels: NEGYEDIK,
    body: `Ha egy háromszögről el kell döntened, hogy **derékszögű-e**, illeszd a vonalzód derékszögű sarkát (vagy egy füzetlap sarkát) a háromszög sarkaihoz! Ha pontosan ráfekszik mindkét oldalra, akkor derékszögű; ha a háromszög oldala beljebb hajlik, hegyesszög; ha kijjebb nyílik, tompaszög.`,
  },

  // ── 4–5. 6. és 8. osztályos közös (FELSO) szekciók ───────────
  {
    type: 'section',
    title: 'A háromszög belső szögeinek összege',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'A háromszög belső szögeinek összege mindig 180°',
    levels: FELSO,
    body: `Bármilyen háromszöget rajzolsz (kicsit, nagyot, hegyesszögűt vagy tompaszögűt), a három belső szögének összege mindig pontosan egy egyenesszöget ad ki:
$$
\\alpha + \\beta + \\gamma = 180^\\circ.
$$
**Fontos következmények:**
- Ha két szöget ismersz, a harmadikat azonnal megkapod: $\\gamma = 180^\\circ - (\\alpha + \\beta)$.
- Egy háromszögben **nem lehet két derékszög** (mert $90^\\circ + 90^\\circ = 180^\\circ$, így a harmadik szögre $0^\\circ$ maradna).
- Egy háromszögben **nem lehet két tompaszög** sem (mert két $90^\\circ$-nál nagyobb szög összege már több mint $180^\\circ$).`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <TriangleInteriorSumFigure />,
    caption: 'Ha a C csúcson át párhuzamos egyenest húzunk az AB alappal, az α, γ és β szögek együtt pontosan 180°-os egyenesszöget adnak.',
  },
  {
    type: 'tip',
    title: 'Gyors számolás derékszögű háromszögben',
    levels: FELSO,
    body: `Ha tudod, hogy a háromszög **derékszögű** (az egyik szöge $90^\\circ$), akkor a másik két hegyesszög összege mindig pontosan **$90^\\circ$**:
$$
\\alpha + \\beta = 180^\\circ - 90^\\circ = 90^\\circ.
$$
Például ha az egyik hegyesszög $37^\\circ$, akkor a másikat rögtön kivonással kapod meg: $90^\\circ - 37^\\circ = 53^\\circ$.`,
  },

  {
    type: 'section',
    title: 'Egyenlő szárú, szabályos és derékszögű háromszögek szögei',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Szabályos és egyenlő szárú háromszög szögösszefüggései',
    levels: FELSO,
    body: `1. **Szabályos (egyenlő oldalú) háromszög:** mindhárom szöge egyenlő, ezért mindegyik pontosan:
   $$
   \\frac{180^\\circ}{3} = 60^\\circ.
   $$
2. **Egyenlő szárú háromszög:** a két egyenlő szár közötti szög a **szárszög** ($\\gamma$), a harmadik oldalon (az alapon) fekvő két szög pedig az **alapszög** ($\\alpha$), és ezek mindig **egyenlők**:
   - Ha a **szárszöget** ismered ($\\gamma$): az alapszögek egyenként $\\alpha = \\dfrac{180^\\circ - \\gamma}{2}$.
   - Ha az **alapszöget** ismered ($\\alpha$): a szárszög $\\gamma = 180^\\circ - 2\\alpha$.
3. **Derékszögű egyenlő szárú háromszög:** a derékszög a szárszög ($90^\\circ$), így a két egyenlő alapszög $\\dfrac{180^\\circ - 90^\\circ}{2} = \\mathbf{45^\\circ}$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <TriangleQuizDiagramFigure
        kind="isosceles"
        angles={['α', 'α', 'γ']}
        title="Egyenlő szárú háromszög (2α + γ = 180°)"
        maxWidth={330}
      />
    ),
    caption: 'Az egyenlő szárakkal szemközti két alapszög mindig ugyanakkora.',
  },
  {
    type: 'mistake',
    title: 'Összekeveri a szárszöget az alapszöggel',
    levels: FELSO,
    wrong: `„Az egyenlő szárú háromszög egyik szöge $50^\\circ$, tehát a másik kettő biztosan $50^\\circ$ és $80^\\circ$!”`,
    why: `Ha a feladat csak annyit mond, hogy *„egyik szöge $50^\\circ$”* (és nem árulja el, hogy szárszög vagy alapszög-e), akkor **két különböző megoldás** is lehetséges! (Ha viszont a megadott szög $\\ge 90^\\circ$, pl. $110^\\circ$, az biztosan csak a szárszög lehet!)`,
    right: `Vizsgáld meg mindkét esetet: ha $50^\\circ$ az alapszög, a szögek $50^\\circ, 50^\\circ, 80^\\circ$; ha $50^\\circ$ a szárszög, az alapszögek $\\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ$, így a szögek $50^\\circ, 65^\\circ, 65^\\circ$.`,
  },

  // ── 6. Derékszögű háromszög speciális tulajdonságai (6–8. o.) ──
  {
    type: 'section',
    title: 'Derékszögű háromszög speciális tulajdonságai',
    levels: FELSO,
  },
  {
    type: 'definition',
    term: 'Befogók és átfogó',
    levels: FELSO,
    body: `A **derékszögű háromszögben** a $90^\\circ$-os szöget közrefogó két oldalt **befogónak**, a derékszöggel szemközti (mindig leghosszabb) oldalt pedig **átfogónak** nevezzük.`,
  },
  {
    type: 'rule',
    title: 'A derékszögű háromszög legfontosabb szög- és oldalviszonyai',
    levels: FELSO,
    body: `- **Hegyesszögek összege:** a derékszögű háromszög két hegyesszöge mindig **pótszögpárt** alkot, vagyis összegük pontosan **$90^\\circ$** ($\\alpha + \\beta = 90^\\circ$).
- **Derékszögű egyenlő szárú háromszög ($45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$):** ha egy négyzetet az egyik átlója mentén kettévágunk, két egyforma $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$-os háromszöget kapunk. Ebben a két befogó egyenlő hosszú, és a két hegyesszög egyaránt $45^\\circ$.`,
  },
  {
    type: 'rule',
    title: 'A fél szabályos (30°–60°–90°-os) háromszög szabálya',
    levels: NYOLCADIK,
    body: `Ha egy szabályos háromszöget a csúcsából az alapra bocsátott merőlegessel kettévágunk, két egybevágó **$30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os** derékszögű háromszög keletkezik.
- A háromszög **átfogója** a szabályos háromszög egy oldala ($c$).
- A **$30^\\circ$-os szöggel szemközti rövidebb befogó** a szabályos háromszög oldalának pontosan a **fele**:
$$
a = \\frac{c}{2} \\qquad \\Longleftrightarrow \\qquad c = 2a.
$$
Ez a kapcsolat a 8. osztályos felvételi szögszámítási és szakaszszámítási feladataiban kiemelten fontos!`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <RightTriangleSpecialFigure />,
    caption: 'Balra a fél négyzet (45°–45°–90°), jobbra a fél szabályos háromszög (30°–60°–90°), amelyben a 30°-kal szemközti befogó az átfogó fele.',
  },
  {
    type: 'tip',
    title: 'Hogyan ismered fel a 30°–60°–90°-os háromszöget?',
    levels: NYOLCADIK,
    body: `Amint egy derékszögű háromszögben az egyik hegyesszög **$30^\\circ$** vagy **$60^\\circ$** (vagy a szögek aránya $1 : 2 : 3$), azonnal tudd: a legrövidebb oldal ($30^\\circ$-kal szemben) pontosan az átfogó fele! Ha például az átfogó $14\\text{ cm}$, a rövidebb befogó rögtön $7\\text{ cm}$.`,
  },

  // ── 6b. Szögarányok és egyenletes szögszámítás (6–8. o.) ─────
  {
    type: 'section',
    title: 'Szögarányok és egyenletes szögszámítás háromszögekben',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Szögek kiszámítása arányokból és szögkülönbségekből',
    levels: FELSO,
    body: `A felvételin gyakran nem adják meg közvetlenül a szögeket, hanem az **arányukat** vagy az egymáshoz való **különbségüket** írják le:
1. **Arányos szögek ($\\alpha : \\beta : \\gamma = p : q : r$):** jelöld a szögeket $px$, $qx$ és $rx$-szel, majd írd fel a belső szögösszeget:
   $$
   (p + q + r)x = 180^\\circ \\quad \\Longrightarrow \\quad x = \\frac{180^\\circ}{p + q + r}.
   $$
   Például $2 : 3 : 4$ aránynál $9x = 180^\\circ \\Rightarrow x = 20^\\circ$, tehát a szögek $40^\\circ$, $60^\\circ$ és $80^\\circ$.
2. **Szögkülönbségek és többszörösök:** jelöld a legkisebb szöget $x$-szel, a többit fejezd ki $x$-szel (pl. $x$, $x + 15^\\circ$, $2x$), és add össze őket $180^\\circ$-ra!

| Gyakori szögarány | $x$ értéke | A három szög | A háromszög fajtája |
|---|---|---|---|
| $1 : 1 : 1$ | $60^\\circ$ | $60^\\circ,\\ 60^\\circ,\\ 60^\\circ$ | Szabályos (hegyesszögű) |
| $1 : 1 : 2$ | $45^\\circ$ | $45^\\circ,\\ 45^\\circ,\\ 90^\\circ$ | Derékszögű egyenlő szárú |
| $1 : 2 : 3$ | $30^\\circ$ | $30^\\circ,\\ 60^\\circ,\\ 90^\\circ$ | Derékszögű (fél szabályos) |
| $2 : 3 : 4$ | $20^\\circ$ | $40^\\circ,\\ 60^\\circ,\\ 80^\\circ$ | Általános hegyesszögű |
| $1 : 2 : 6$ | $20^\\circ$ | $20^\\circ,\\ 40^\\circ,\\ 120^\\circ$ | Általános tompaszögű |`,
  },
  {
    type: 'tip',
    title: 'Háromszög fajtája egy pillantás alatt a szögarányból',
    levels: FELSO,
    body: `Hasonlítsd össze a **legnagyobb arányszámot** a **két kisebb arányszám összegével**!
- Ha **egyenlő** ($1 + 2 = 3$, vagy $2 + 3 = 5$): a legnagyobb szög pontosan $90^\\circ$, vagyis **derékszögű** a háromszög!
- Ha **nagyobb** ($1 + 2 < 6$): a legnagyobb szög $> 90^\\circ$, vagyis **tompaszögű**!
- Ha **kisebb** ($2 + 3 > 4$): minden szög $< 90^\\circ$, vagyis **hegyesszögű**!`,
  },
  {
    type: 'mistake',
    title: 'Az x egyrész-értéket adja meg végeredményként a kért szög helyett',
    levels: FELSO,
    wrong: `„A háromszög szögeinek aránya $2 : 3 : 4$. Mivel $9x = 180^\\circ$, ezért $x = 20^\\circ$, tehát a legkisebb szög $20^\\circ$.”`,
    why: `Az $x = 20^\\circ$ csak **egyetlen arányegység**! A legkisebb szög nem $1$ egység, hanem $2$ egység ($2x$).`,
    right: `Mindig szorozz vissza a kért arányszámmal: a legkisebb szög $2 \\cdot 20^\\circ = \\mathbf{40^\\circ}$, a legnagyobb pedig $4 \\cdot 20^\\circ = \\mathbf{80^\\circ}$!`,
  },

  // ── 7. Külső szögek (8. osztály) ─────────────────────────────
  {
    type: 'section',
    title: 'A háromszög külső szögei és a külsőszög-tétel',
    levels: NYOLCADIK,
  },
  {
    type: 'definition',
    term: 'A háromszög külső szöge',
    levels: NYOLCADIK,
    body: `Ha a háromszög egyik oldalát valamelyik csúcsán túl meghosszabbítjuk, akkor a meghosszabbítás és a szomszédos oldal által bezárt szög a csúcshoz tartozó **külső szög** ($\\alpha', \\beta', \\gamma'$). Minden belső szög és a mellette lévő külső szög **mellékszögek**, vagyis összegük $180^\\circ$:
$$
\\alpha + \\alpha' = 180^\\circ, \\qquad \\beta + \\beta' = 180^\\circ, \\qquad \\gamma + \\gamma' = 180^\\circ.
$$`,
  },
  {
    type: 'rule',
    title: 'A külsőszög-tétel és a külső szögek összege',
    levels: NYOLCADIK,
    body: `Mivel $\\alpha + \\beta + \\gamma = 180^\\circ$ és $\\beta + \\beta' = 180^\\circ$, azonnal adódik a rendkívül hasznos **külsőszög-tétel**:

1. **Külsőszög-tétel:** a háromszög bármely külső szöge egyenlő a **két nem mellette fekvő belső szög összegével**:
   $$
   \\beta' = \\alpha + \\gamma.
   $$
   *(Ennek következménye, hogy minden külső szög nagyobb bármelyik nem mellette fekvő belső szögnél.)*
2. **Külső szögek összege:** bármely háromszög három (csúcsonként egy-egy) külső szögének összege mindig:
   $$
   \\alpha' + \\beta' + \\gamma' = 360^\\circ.
   $$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleExteriorAngleFigure />,
    caption: 'A B csúcsnál lévő β\' külső szög kiegészíti β-t 180°-ra, ezért pontosan egyenlő α + γ-val.',
  },
  {
    type: 'tip',
    title: 'Külső szögből egy lépéssel tovább!',
    levels: NYOLCADIK,
    body: `Összetett szögszámítási ábrákon (ahol több háromszög kapcsolódik egymáshoz) a külsőszög-tétellel sokszor megspórolhatsz egy kivonást: nem kell először kiszámolnod a belső mellékszöget $180^\\circ$-ból, mert a két távoli belső szög összege **azonnal** megadja a külső szöget!`,
  },

  // ── 8. Oldal–szög összefüggés a háromszögben (8. osztály) ────
  {
    type: 'section',
    title: 'Oldal–szög összefüggés a háromszögben',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'Nagyobb oldallal szemben nagyobb szög fekszik',
    levels: NYOLCADIK,
    body: `Egy háromszög oldalainak hossza és a velük szemközti belső szögek nagysága szigorú összhangban van:
- **Nagyobb oldallal szemben nagyobb szög** fekszik, és megfordítva: **nagyobb szöggel szemben nagyobb oldal** áll:
  $$
  a < b < c \\qquad \\Longleftrightarrow \\qquad \\alpha < \\beta < \\gamma.
  $$
- **Egyenlő oldalakkal szemben egyenlő szögek** fekszenek (ez az egyenlő szárú háromszög alapszögeinek egyenlősége).
- **Azonnali következmények:**
  - Derékszögű háromszögben a $90^\\circ$-os szög a legnagyobb, ezért mindig az **átfogó a leghosszabb oldal**.
  - Tompaszögű háromszögben mindig a **tompaszöggel szemközti oldal** a leghosszabb.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleSideAngleOrderFigure />,
    caption: 'A legkisebb szöggel (35°) szemben a legrövidebb oldal (a), a legnagyobb szöggel (80°) szemben a leghosszabb oldal (c) fekszik.',
  },
  {
    type: 'mistake',
    title: 'Nem a szemközti oldalt párosítja a szöghöz',
    levels: NYOLCADIK,
    wrong: `„Az $ABC$ háromszögben az $A$ csúcsnál van a legnagyobb szög, tehát az $AB$ oldal a leghosszabb.”`,
    why: `Az $AB$ oldal az $A$ csúcs **mellett** fekszik (az egyik szára az $\\alpha$ szögnek), nem pedig vele szemben!`,
    right: `Az $A$ csúccsal szemközti oldal az a szakasz, amelyik **nem tartalmazza az $A$ betűt**, vagyis a **$BC$ oldal** ($a$).`,
  },

  // ── 9. Háromszög-egyenlőtlenség egész oldalhosszú feladatokban (8. o.) ──
  {
    type: 'section',
    title: 'Háromszög-egyenlőtlenség egész oldalhosszú feladatokban',
    levels: NYOLCADIK,
  },
  {
    type: 'rule',
    title: 'Háromszög-egyenlőtlenség: mikor szerkeszthető háromszög?',
    levels: NYOLCADIK,
    body: `Három szakaszból ($a, b, c$) pontosan akkor alkotható (nem elfajuló) háromszög, ha **bármely két oldal hosszának összege szigorúan nagyobb a harmadik oldal hosszánál**:
$$
a + b > c, \\qquad a + c > b, \\qquad b + c > a.
$$
**Gyors ellenőrzés:** ha rendezed a három számot nagyság szerint ($a \\le b \\le c$), elég egyetlen egyenlőtlenséget megnézni: **a két rövidebb oldal összege nagyobb-e a leghosszabbnál** ($a + b > c$)?
- Ha $a + b = c$, a két rövidebb oldal „rásimul” a harmadikra — nem jön létre háromszög!
- **Harmadik oldal lehetséges hossza:** két adott oldal ($a$ és $b$) esetén a harmadik $c$ oldalra:
  $$
  \\lvert a - b \\rvert < c < a + b.
  $$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleInequalityFigure />,
    caption: 'Balra: 3 + 4 = 7 < 9, ezért nem érnek össze a végek. Jobbra: 5 + 6 = 11 > 8, így bezáródik a háromszög.',
  },
  {
    type: 'rule',
    title: 'Egész oldalhosszú háromszögek számlálása és egyenlő szárú csapda',
    levels: NYOLCADIK,
    body: `A felvételin gyakori kérdés: *„Két oldal adott ($a$ és $b$), hányféle egész centiméter hosszú lehet a harmadik $c$ oldal?”*
1. Írd fel a nyílt tartományt: $\\lvert a - b \\rvert < c < a + b$.
2. A **legkisebb** egész érték: $\\lvert a - b \\rvert + 1$; a **legnagyobb** egész érték: $(a + b) - 1$.
3. Az egész értékek darabszáma: $\\text{legnagyobb} - \\text{legkisebb} + 1$.
4. **Egyenlő szárú csapda:** ha egy egyenlő szárú háromszög két oldala például $4\\text{ cm}$ és $9\\text{ cm}$, akkor a harmadik oldal **nem lehet $4\\text{ cm}$**, mert $4 + 4 = 8 < 9$! Csak a $9\\text{ cm}$ jó ($4 + 9 = 13 > 9$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TriangleIntegerRangeFigure />,
    caption: 'Az a = 6 cm és b = 10 cm oldalak mellett a c oldal nyílt tartománya 4 < c < 16, amelyben 11 egész érték (5-től 15-ig) található.',
  },

  // ── 9b. Háromszöges feladatok ellenőrzése és tipikus csapdák (6–8. o.) ──
  {
    type: 'section',
    title: 'Háromszöges feladatok ellenőrzése és tipikus csapdák',
    levels: FELSO,
  },
  {
    type: 'rule',
    title: 'Három gyors ellenőrzési pont minden háromszöges feladat végén',
    levels: HATODIK,
    body: `Mielőtt leírod a végeredményt, ellenőrizd ezt a három dolgot:
1. **Összeg = $180^\\circ$?** Add össze a három kiszámolt belső szöget — pontosan $180^\\circ$-ot kell kapnod!
2. **Egyenlő szárú csapda:** ha csak egyetlen hegyesszöget adtak meg, ellenőrizd, hogy **alapszögként** és **szárszögként** is lehet-e megoldás!
3. **Derékszögű gyorspróba:** a két hegyesszög összege pontosan $90^\\circ$?`,
  },
  {
    type: 'rule',
    title: 'Öt gyors ellenőrzési pont minden háromszöges feladat végén',
    levels: NYOLCADIK,
    body: `Mielőtt leírod a végeredményt, fuss végig ezen az öt ellenőrzésen:
1. **Belső szögösszeg = $180^\\circ$?** Mindig add vissza a három kiszámolt szöget, hogy biztosan $180^\\circ$-ot adnak-e!
2. **Egyenlő szárú két eset:** ha egy hegyesszög adott, de nincs megmondva, hogy alapszög vagy szárszög, két megoldás létezik!
3. **Külső szög nem belső mellékszög:** a külső szög a két *nem mellette lévő* belső szög összege ($\\gamma' = \\alpha + \\beta$), és a három külső szög összege $360^\\circ$.
4. **Szigorú egyenlőtlenség ($>$):** a két rövidebb oldal összege **szigorúan nagyobb** legyen a leghosszabbnál ($a + b > c$; az egyenlőség nem ad háromszöget!).
5. **Szemközti oldal párosítás:** az $A$ csúccsal szemközti oldal a $BC$ ($a$), a $B$-vel szemközti az $AC$ ($b$), a $C$-vel szemközti az $AB$ ($c$).`,
  },
  {
    type: 'tip',
    title: 'Mindig készíts vázlatrajzot jelölésekkel!',
    levels: FELSO,
    body: `Ha szöveges háromszög-feladatot kapsz, **rajzolj egy gyors vázlatot**, és jelöld be rajta:
- az egyenlő oldalakat kis rovátkákkal (így azonnal látod az egyenlő alapszögeket),
- a derékszöget negyedkörívvel és ponttal,
- a megadott és keresett szögeket (pl. $\\alpha$, $x$). A jó vázlat a megoldás fele!`,
  },

  // ── Összefoglaló kártyák ───────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik háromszögben van pontosan egy derékszög?`,
        levels: NEGYEDIK,
        options: ['Egyenlő oldalú háromszög', 'Derékszögű háromszög', 'Tompaszögű háromszög'],
        correct: 1,
        feedback: `A **derékszögű háromszög** egyik szöge derékszög (a másik kettő hegyesszög).`,
      },
      {
        question: `Egy háromszög oldalai $6\\text{ cm}$, $6\\text{ cm}$ és $6\\text{ cm}$ hosszúak. Hogy hívjuk ezt a háromszöget?`,
        levels: NEGYEDIK,
        options: ['Általános háromszög', 'Derékszögű háromszög', 'Egyenlő oldalú háromszög'],
        correct: 2,
        feedback: `Mivel mind a három oldala egyforma hosszú ($6\\text{ cm}$), ez egy **egyenlő oldalú háromszög**.`,
      },
      {
        question: `Egy háromszöget a felső csúcsából induló $1$ egyenes szakasszal két kisebb háromszögre vágunk. Összesen hány háromszög látható az ábrán?`,
        levels: NEGYEDIK,
        options: ['$2$', '$3$', '$4$'],
        correct: 1,
        feedback: `Van $2$ kis háromszög ($1$ és $2$), valamint a kettő együtt kiadja az $1$ nagy külső háromszöget: $2 + 1 = \\mathbf{3}$ háromszög.`,
      },
      {
        question: `Egy háromszög két belső szöge $48^\\circ$ és $72^\\circ$. Hány fokos a harmadik szöge?`,
        levels: FELSO,
        options: ['$50^\\circ$', '$60^\\circ$', '$70^\\circ$'],
        correct: 1,
        feedback: `A belső szögek összege $180^\\circ$: $180^\\circ - (48^\\circ + 72^\\circ) = 180^\\circ - 120^\\circ = \\mathbf{60^\\circ}$.`,
      },
      {
        question: `Egy egyenlő szárú háromszög szárszöge $100^\\circ$. Hány fokos az egyik alapon fekvő szöge?`,
        levels: FELSO,
        options: ['$40^\\circ$', '$50^\\circ$', '$80^\\circ$'],
        correct: 0,
        feedback: `A két alapszög összege $180^\\circ - 100^\\circ = 80^\\circ$, egy alapszög pedig $80^\\circ : 2 = \\mathbf{40^\\circ}$.`,
      },
      {
        question: `Egy háromszög két nem egymás melletti belső szöge $42^\\circ$ és $63^\\circ$. Hány fokos a harmadik csúcsnál lévő **külső szög**?`,
        levels: NYOLCADIK,
        options: ['$75^\\circ$', '$105^\\circ$', '$117^\\circ$'],
        correct: 1,
        feedback: `A külsőszög-tétel alapján a külső szög egyenlő a két nem mellette fekvő belső szög összegével: $42^\\circ + 63^\\circ = \\mathbf{105^\\circ}$.`,
      },
      {
        question: `Egy derékszögű háromszög egyik hegyesszöge $34^\\circ$. Hány fokos a másik hegyesszöge?`,
        levels: FELSO,
        options: ['$46^\\circ$', '$56^\\circ$', '$66^\\circ$'],
        correct: 1,
        feedback: `Derékszögű háromszögben a két hegyesszög összege $90^\\circ$, tehát $90^\\circ - 34^\\circ = \\mathbf{56^\\circ}$.`,
      },
      {
        question: `Egy $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$-os derékszögű háromszög átfogója $18\\text{ cm}$. Milyen hosszú a $30^\\circ$-os szöggel szemközti befogója?`,
        levels: NYOLCADIK,
        options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
        correct: 1,
        feedback: `A fél szabályos háromszögben a $30^\\circ$-kal szemközti befogó az átfogó fele: $18 : 2 = \\mathbf{9\\text{ cm}}$.`,
      },
      {
        question: `Melyik három oldalhosszból **NEM** alkotható háromszög?`,
        levels: NYOLCADIK,
        options: [
          '$5\\text{ cm},\\ 6\\text{ cm},\\ 9\\text{ cm}$',
          '$4\\text{ cm},\\ 7\\text{ cm},\\ 11\\text{ cm}$',
          '$8\\text{ cm},\\ 8\\text{ cm},\\ 15\\text{ cm}$',
        ],
        correct: 1,
        feedback: `A $4 + 7 = 11$ egyenlőség miatt a két rövidebb oldal összege nem **nagyobb** a leghosszabbnál, így a $4, 7, 11$ szakaszokból nem jön létre háromszög.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a Kidolgozott feladatok fülön a háromszögszámlálós, szögszámítós és felvételi feladatokat!`,
  },
];
