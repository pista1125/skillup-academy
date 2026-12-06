import type { ExamType, LessonBlock } from '../../../types';
import {
  CuboidDimensionsFigure,
  CuboidLayerCubesFigure,
  CuboidSurfacePairsFigure,
  GluedCubeCompositeFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Lapok, élek, csúcsok:** mind a kockának, mind a téglatestnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van.`,
  `**Lapok alakja:** a kocka mind a $6$ lapja egyforma négyzet; a téglatestben $3$ pár szemközti, egyforma téglalap (esetleg $2$ négyzet és $4$ téglalap) van.`,
  `**Doboz kitöltése kiskockákkal (térfogat):** először számold ki, hány kiskocka fér az **alsó rétegbe** (sor $\\times$ oszlop), majd szorozd meg a **rétegek számával**!`,
  `**Mennyi hiányzik még?** Ha a doboz félig van pakolva, vond ki a már benne lévő kockák számát a teljes dobozba férő mennyiségből!`,
];

const SUMMARY_HATODIK = [
  `**Kocka:** felszíne $A = 6a^2$, térfogata $V = a^3 = a \\cdot a \\cdot a$, éleinek összege $12a$.`,
  `**Téglatest:** felszíne $A = 2 \\cdot (ab + ac + bc)$, térfogata $V = a \\cdot b \\cdot c$, éleinek összege $4(a + b + c)$.`,
  `**Nyitott doboz / akvárium:** ha nincs teteje, csak **$5$ lap** területét adjuk össze ($A_{\\text{nyitott}} = ab + 2ac + 2bc$)!`,
  `**Hiányzó él a térfogatból:** ha ismert a térfogat és két él, az ismeretlen él $c = \\dfrac{V}{a \\cdot b}$.`,
];

const SUMMARY_NYOLCADIK = [
  `**Ragasztott test térfogata:** az összetett test térfogata mindig pontosan a részek térfogatának **összege** ($V = n \\cdot a^3$).`,
  `**Ragasztott test felszíne (2 módszer):** (1) **6 irányú nézet** (a külső kis négyzetek összeszámolása minden irányból); (2) **ragasztásos kivonás**: $A = n \\cdot 6a^2 - 2 \\cdot r \\cdot a^2$, ahol $r$ a ragasztott lapok száma.`,
  `**Kocka kivétele:** egy sarokkocka elvételekor a felszín **nem változik** ($-3 + 3 = 0$); élközép elvételekor $+2$ lap; lapközép elvételekor $+4$ lap növekedés!`,
  `**Élek $k$-szoros növelése:** a felszín **$k^2$-szeresére**, a térfogat **$k^3$-szeresére** nő!`,
];

/**
 * 10.8 Téglatest és kocka felszíne és térfogata – ELMÉLET (Tananyag fül).
 */
export const teglatestTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `Ha egy üres cipősdobozt telepakolunk $1\\text{ cm}$-es fakockákkal, vagy meg akarjuk mondani, hány négyzetlap határolja a dobozt, máris a **téglatesttel és a kockával** számolunk! A 4. osztályos felvételin megtanuljuk a lapok számát és alakját, és **rétegenkénti számolással** meghatározzuk, hány kiskocka fér egy dobozba.`,
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos felvételin bevezetjük a téglatest és a kocka pontos **felszín- és térfogatképleteit** ($A$ és $V$), megoldjuk a **fedél nélküli doboz** (akvárium, szobafestés) feladatait, és a térfogatból kiszámoljuk a **hiányzó él** hosszát.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételi egyik legnépszerűbb típusfeladata (a 9. feladat!) az **egybevágó kockákból vagy hasábokból ragasztott testek** térfogatának és felszínének kiszámítása. Megtanuljuk a **ragasztott lapok levonásának** és a **6 irányú nézetnek** a trükkjét, a sarokkocka elvételének hatását, valamint az élek nagyításának szabályát és a vízszintes tartályos feladatokat.`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'A téglatest és a kocka lapjai, élei, csúcsai',
  },
  {
    type: 'definition',
    levels: NEGYEDIK,
    term: 'Téglatest és kocka jellemzői',
    body: `- Mindkettőnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van.
- A **kocka** mind a $12$ éle egyforma hosszú, és mind a $6$ lapja **egyforma négyzet**.
- A **téglatest** élei általában háromféle hosszúságúak (szélesség, mélység, magasság), és minden szemközti lappárja **egyforma téglalap** ($3$ pár egyforma lap).`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <CuboidDimensionsFigure mode="both" aLabel="hossz" bLabel="szélesség" cLabel="magasság" cubeEdgeLabel="él" />,
    caption: 'A téglatestnek 3 különböző irányú éle lehet, a kocka minden éle egyenlő.',
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Doboz kitöltése kiskockákkal (rétegenkénti számolás)',
  },
  {
    type: 'rule',
    levels: NEGYEDIK,
    title: 'Hány egységkocka fér a dobozba?',
    body: `Képzelj el egy téglatest alakú dobozt, amelybe $1\\text{ cm}$ élű kiskockákat pakolunk szorosan egymás mellé:
1. **Alsó réteg:** először számold ki, hány kiskocka fér el az alján egyetlen rétegben (például $4$ sorban, soronként $3$ kocka $\\implies 4 \\cdot 3 = 12$ kocka).
2. **Rétegek száma:** nézd meg, hány ilyen réteg fér egymás fölé a doboz magasságáig (például $2$ réteg).
3. **Összes kiskocka (térfogat):** szorozd össze az egy rétegben lévő kockák számát a rétegek számával: $12 \\cdot 2 = 24$ kiskocka!`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <CuboidLayerCubesFigure cols={4} rows={3} layers={2} filledCols={4} filledRows={3} filledLayers={2} />,
    caption: 'A sárga alsó rétegben 4 × 3 = 12 kiskocka van, erre kerül még 1 réteg: összesen 24 kiskocka.',
  },

  {
    type: 'section',
    levels: NEGYEDIK,
    title: 'Részben megtöltött doboz kiegészítése',
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: (
      <CuboidLayerCubesFigure
        cols={4}
        rows={3}
        layers={2}
        filledCols={4}
        filledRows={2}
        filledLayers={1}
        title="Részben teli doboz: hány kiskocka hiányzik még?"
        footer="A 4 × 3 × 2-es dobozban jelenleg csak 4 × 2 × 1 = 8 kiskocka van."
      />
    ),
    caption: 'Ha egy doboz még nincs tele, a hiányzó kockák száma = (teljes doboz) − (már benne lévő kockák).',
  },
  {
    type: 'mistake',
    levels: NEGYEDIK,
    title: 'Összeadja az éleket szorzás helyett',
    wrong: `„Egy $4$ kocka hosszú, $3$ kocka széles és $2$ kocka magas dobozba $4 + 3 + 2 = 9$ kiskocka fér.”`,
    why: `Az összeadás csak egyetlen sor kockát és egy oszlopot számolna meg, nem a teljes doboz belsejét!`,
    right: `Mindig **szorozd** össze a három irány kockaszámát: $4 \\cdot 3 \\cdot 2 = \\mathbf{24}$ kiskocka!`,
  },

  // ══════════════════════════════════════════════════════════
  // 6. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: HATODIK,
    title: 'A téglatest és a kocka felszíne',
  },
  {
    type: 'definition',
    levels: HATODIK,
    term: 'A test felszíne (A)',
    body: `A test **felszíne** a testet határoló összes külső lap területének **összege** (mértékegysége például $\\text{cm}^2, \\text{dm}^2, \\text{m}^2$).
- **Kocka felszíne:** $6$ egybevágó $a \\times a$-s négyzetlap:
$$A_{\\text{kocka}} = 6 \\cdot a^2.$$
- **Téglatest felszíne:** $3$ pár egybevágó téglalap ($a \\cdot b$, $a \\cdot c$, $b \\cdot c$):
$$A_{\\text{téglatest}} = 2 \\cdot (a \\cdot b + a \\cdot c + b \\cdot c).$$`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CuboidSurfacePairsFigure />,
    caption: 'A téglatest hálóján jól látszik a három azonos színű, egybevágó téglalappár.',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Nyitott tetejű doboz vagy akvárium (5 lap!)',
    body: `Ha a feladat **fedél nélküli dobozról**, **üvegakváriumról** vagy **úszómedence kicsempézéséről** szól, akkor a felső $a \\cdot b$ lap **hiányzik**! Ilyenkor a felszín csak **$5$ lap** összege:
$$A_{\\text{nyitott}} = a \\cdot b + 2 \\cdot a \\cdot c + 2 \\cdot b \\cdot c.$$`,
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'A téglatest és a kocka térfogata, hiányzó él',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Térfogatképletek és visszaszámolás',
    body: `- **Kocka térfogata:** $V = a \\cdot a \\cdot a = a^3$.
- **Téglatest térfogata:** $V = a \\cdot b \\cdot c$ (vagyis alapterület $\\times$ magasság: $T_{\\text{alap}} \\cdot c$).
- **Mértékegységek:** ügyelj arra, hogy $a, b, c$ **azonos mértékegységben** legyenek szorzás előtt! Emlékezz: $1\\text{ dm}^3 = 1\\text{ liter}$.
- **Hiányzó él keresése:** ha $V = a \\cdot b \\cdot c$, akkor $c = \\dfrac{V}{a \\cdot b}$.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CuboidDimensionsFigure mode="cuboid" aLabel="a = 5 cm" bLabel="b = 3 cm" cLabel="c = 2 cm" title="Téglatest méretei: A = 2·(15+10+6) = 62 cm², V = 30 cm³" />,
    caption: 'Mindig írd fel a három él hosszát azonos mértékegységben, mielőtt szorzol!',
  },

  {
    type: 'section',
    levels: HATODIK,
    title: 'Összerakott téglatestek',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Lépcsős vagy L-alakú test szétvágása',
    body: `Ha két téglatestből álló egyszerű összetett test térfogatát keressük:
- Vágd szét gondolatban két téglatestre (vízszintesen vagy függőlegesen), számold ki $V_1$-et és $V_2$-t, majd **add össze** őket ($V = V_1 + V_2$)!
- Felszínnél viszont vigyázz: a két téglatest érintkező felülete **bent van**, ezért azt **nem** szabad külső felszínként beleszámolni!`,
  },

  // ══════════════════════════════════════════════════════════
  // 8. OSZTÁLYOS TANANYAG
  // ══════════════════════════════════════════════════════════
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Ragasztott kockákból és hasábokból álló testek térfogata és felszíne',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két biztos módszer ragasztott testek felszínére',
    body: `Ha $n$ darab $a$ élű egybevágó kiskockából ragasztunk össze egy testet:
- **Térfogat:** mindig egyszerűen $V = n \\cdot a^3$.
- **Felszín – 1. módszer (Ragasztásos kivonás):** minden ragasztási síknál **$2$ darab** $a^2$ területű négyzetlap tűnik el a külső felszínből! Ha $r$ érintkező négyzetpár van:
$$A = (6n - 2r) \\cdot a^2.$$
- **Felszín – 2. módszer (6 irányú nézet):** számold össze, hány kis négyzet látszik **elölről, hátulról, balról, jobbról, felülről, alulról**! (Ha nincs belső lyuk vagy „visszaforduló” üreg, az ellentétes irányokból mindig ugyanannyi négyzet látszik: $\\text{elöl} = \\text{hátul}$, $\\text{bal} = \\text{jobb}$, $\\text{felül} = \\text{alul}$!)`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <GluedCubeCompositeFigure
        heights={[
          [2, 1],
          [1, 1],
        ]}
        cubeEdgeLabel="2 cm"
        title="5 db 2 cm élű kockából ragasztott saroktorony"
        footer="Alul 4, felül 4, elöl 3, hátul 3, balra 3, jobbra 3: összesen 20 négyzetlap (80 cm²)."
      />
    ),
    caption: 'A 6 irányú nézet szinte másodpercek alatt megadja a ragasztott test külső négyzetlapjainak számát.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Csak 1 négyzetlapot von le ragasztásonként',
    wrong: `„Ha két kockát összeragasztok, az $12$ lapból $1$ tűnik el, így $11$ marad.”`,
    why: `Mindkét kockának eltakaródik egy-egy lapja, ezért **egyetlen ragasztásnál mindig $2$ négyzetlap** válik láthatatlanná!`,
    right: `Két kocka összeragasztásakor $6 + 6 - 2 = \\mathbf{10}$ külső lap marad. Általánosan: minden érintkezés $-2$ négyzetlap.`,
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Kockák elvétele és az élek nagyítása',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Mi történik a felszínnel, ha kiveszünk 1 kiskockát egy nagy testből?',
    body: `| Hol volt a kivett kiskocka? | Eltűnő külső lapok | Megjelenő új belső lapok | Felszín változása |
|---|---|---|---|
| **Saroknál** (3 szabad lap) | $-3$ | $+3$ | **Változatlan ($0$)**! |
| **Élen** (2 szabad lap) | $-2$ | $+4$ | **$+2$ négyzetlap** |
| **Lap közepén** (1 szabad lap) | $-1$ | $+5$ | **$+4$ négyzetlap** |

**Nagyítás ($k$-szoros élnövelés):** ha egy kocka vagy téglatest minden élét $k$-szorosára növeljük:
- A felszín **$k^2$-szeresére** nő (pl. $3$-szoros él $\\implies 9$-szeres felszín).
- A térfogat **$k^3$-szeresére** nő (pl. $3$-szoros él $\\implies 27$-szeres térfogat).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <GluedCubeCompositeFigure
        heights={[
          [2, 2],
          [2, 1],
        ]}
        cubeEdgeLabel="3 cm"
        title="2 × 2 × 2-es kocka 1 hiányzó sarokkockával"
        footer="A felszín ugyanakkora, mintha a hiányzó sarokkocka ott lenne: 24 négyzetlap!"
      />
    ),
    caption: 'A hiányzó sarokkocka helyén 3 új belső négyzetlap tűnik elő pontosan a 3 eltűnt külső lap helyett.',
  },

  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Folyadékszint téglatest alakú tartályokban',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Átöntés és vízszint-számítás',
    body: `Ha egy $a \\times b$ alapú téglatest alakú akváriumban $h$ magasságig áll a víz, akkor a víz térfogata $V_{\\text{víz}} = a \\cdot b \\cdot h$.
- Ha átöntjük egy másik, $a' \\times b'$ alapú tartályba, a víz térfogata **nem változik**, ezért az új vízmagasság:
$$h' = \\frac{V_{\\text{víz}}}{a' \\cdot b'}.$$
- Ha az akváriumot elforgatjuk és egy másik lapjára állítjuk, szintén $V_{\\text{víz}}$ marad állandó, csak az új alapterület változik!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ──────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Hány $1\\text{ cm}$-es kiskocka fér egy $5\\text{ cm}$ hosszú, $3\\text{ cm}$ széles és $2\\text{ cm}$ magas téglatest dobozba?`,
        levels: NEGYEDIK,
        options: ['$10$', '$20$', '$30$'],
        correct: 2,
        feedback: `Az alsó rétegbe $5 \\cdot 3 = 15$ kiskocka fér, és $2$ réteg fér egymás fölé, így $15 \\cdot 2 = \\mathbf{30}$ kiskocka fér bele.`,
      },
      {
        question: `Egy $4 \\times 3 \\times 2$-es doboz alsó rétegébe már beraktunk $12$ kiskockát (az első réteg megtelt). Hány kiskocka hiányzik még, hogy tele legyen a doboz?`,
        levels: NEGYEDIK,
        options: ['$8$', '$12$', '$24$'],
        correct: 1,
        feedback: `A teljes dobozba $4 \\cdot 3 \\cdot 2 = 24$ kiskocka fér. Mivel $12$ már benne van, még $24 - 12 = \\mathbf{12}$ kiskocka hiányzik.`,
      },
      {
        question: `Mekkora egy $4\\text{ cm}$ élű kocka **felszíne**?`,
        levels: HATODIK,
        options: ['$16\\text{ cm}^2$', '$64\\text{ cm}^2$', '$96\\text{ cm}^2$'],
        correct: 2,
        feedback: `A kockának $6$ egyforma négyzetlapja van: $A = 6 \\cdot 4^2 = 6 \\cdot 16 = \\mathbf{96\\text{ cm}^2}$.`,
      },
      {
        question: `Egy téglatest térfogata $120\\text{ cm}^3$, alapélei $a = 6\\text{ cm}$ és $b = 4\\text{ cm}$. Mekkora a harmadik éle ($c$)?`,
        levels: HATODIK,
        options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$10\\text{ cm}$'],
        correct: 0,
        feedback: `Mivel $V = a \\cdot b \\cdot c$, ezért $120 = 6 \\cdot 4 \\cdot c = 24c \\implies c = 120 : 24 = \\mathbf{5\\text{ cm}}$.`,
      },
      {
        question: `Három darab $2\\text{ cm}$ élű kockát egymás mellé egy sorba összeragasztunk (így egy $6 \\times 2 \\times 2\\text{ cm}$-es hasábot kapunk). Hány $\\text{cm}^2$ az új test felszíne?`,
        levels: NYOLCADIK,
        options: ['$48\\text{ cm}^2$', '$56\\text{ cm}^2$', '$72\\text{ cm}^2$'],
        correct: 1,
        feedback: `Egy kocka lapja $2^2 = 4\\text{ cm}^2$. Három kocka összesen $3 \\cdot 6 = 18$ lap, és $2$ ragasztásnál $2 \\cdot 2 = 4$ lap tűnik el, így $18 - 4 = 14$ négyzetlap marad: $14 \\cdot 4 = \\mathbf{56\\text{ cm}^2}$.`,
      },
      {
        question: `Ha egy kocka minden élét a **$3$-szorosára** növeljük, hányszorosára nő a **térfogata**?`,
        levels: NYOLCADIK,
        options: ['$3$-szorosára', '$9$-szeresére', '$27$-szeresére'],
        correct: 2,
        feedback: `A térfogat az él köbével arányos: ha $a \\to 3a$, akkor $V \\to (3a)^3 = 27a^3$, vagyis a **$27$-szeresére** nő.`,
      },
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a kiskockás dobozok és rétegenkénti számolás mintapéldáit!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a felszín-, térfogat-, nyitott doboz és hiányzó él számítási példáit!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a ragasztott kockás felvételi mintapéldákat, a sarok-kivágást és a vizes tartályos feladatokat!`,
  },
];
