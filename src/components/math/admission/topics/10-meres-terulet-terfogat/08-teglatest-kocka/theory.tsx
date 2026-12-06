import type { ExamType, LessonBlock } from '../../../types';
import {
  CornerCutoutSurfaceFigure,
  CuboidDimensionsFigure,
  CuboidEdgeSumFigure,
  CuboidLayerCubesFigure,
  CuboidSurfacePairsFigure,
  GluedCubeCompositeFigure,
  ScalingCubeComparisonFigure,
  WaterTankLevelFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const HAT_NYOLC: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_NEGYEDIK = [
  `**Lapok, élek, csúcsok:** mind a kockának, mind a téglatestnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van.`,
  `**Lapok alakja:** a kocka mind a $6$ lapja egyforma négyzet; a téglatestben $3$ pár szemközti, egyforma téglalap (esetleg $2$ négyzet és $4$ téglalap) van.`,
  `**Doboz kitöltése kiskockákkal (térfogat):** először számold ki, hány kiskocka fér az **alsó rétegbe** (sor $\\times$ oszlop), majd szorozd meg a **rétegek számával**!`,
  `**Mennyi hiányzik még?** Ha a doboz félig van pakolva, vond ki a már benne lévő kockák számát a teljes dobozba férő mennyiségből!`,
];

const SUMMARY_HATODIK = [
  `**Élek összege:** téglatestnél **$4(a + b + c)$**, kockánál **$12a$** (minden irányban $4$-$4$ egyenlő hosszú él).`,
  `**Felszín ($A$):** kocka $A = 6a^2$; téglatest $A = 2(ab + ac + bc)$. **Nyitott tetejű doboz / akvárium:** csak $5$ lap ($A_{\\text{nyitott}} = ab + 2ac + 2bc$)!`,
  `**Térfogat ($V$) és hiányzó él:** kocka $V = a^3$; téglatest $V = a \\cdot b \\cdot c$. Hiányzó él: $c = \\dfrac{V}{a \\cdot b}$.`,
  `**Vízszint és liter:** $1\\text{ dm}^3 = 1\\text{ liter}$, a vízmagasság pedig $h = \\dfrac{V_{\\text{víz}}}{a \\cdot b}$.`,
];

const SUMMARY_NYOLCADIK = [
  `**Alapképletek (téglatest és kocka):** élösszeg $4(a+b+c)$ és $12a$; felszín $A = 2(ab+ac+bc)$ és $6a^2$; nyitott doboz $5$ lap ($ab + 2ac + 2bc$); térfogat $V = abc$ és $a^3$.`,
  `**Vízszint és átöntés:** $1\\text{ dm}^3 = 1\\text{ l}$; átöntéskor vagy a tartály elforgatásakor $V_{\\text{víz}}$ állandó, így $h' = \\dfrac{V_{\\text{víz}}}{T_{\\text{új alap}}}$.`,
  `**Ragasztott testek:** térfogat $V = n \\cdot a^3$; felszín (1) **6 irányú nézet** vagy (2) **ragasztásos kivonás** $A = (6n - 2r)a^2$.`,
  `**Kivágás és nagyítás:** sarokkocka elvételekor a felszín **változatlan** ($-3 + 3 = 0$); élközépnél $+2$, lapközépnél $+4$ négyzetlap! Az élek $k$-szorozásakor $A \\to k^2 A$, $V \\to k^3 V$.`,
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
    body: `A 6. osztályos felvételin bevezetjük a téglatest és a kocka pontos **élösszeg-, felszín- és térfogatképleteit** ($A$ és $V$), megoldjuk a **fedél nélküli doboz** (akvárium, medence) és a **folyadékszint** feladatait, kiszámoljuk a **hiányzó él** hosszát, és egyszerű **összerakott téglatesteket** vizsgálunk.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételi egyik legnépszerűbb típusfeladata (a 9. feladat!) a **téglatestek, kockák és egybevágó kiskockákból ragasztott vagy kivágott testek** térfogatának és felszínének kiszámítása. Az alapvető élösszeg-, felszín-, nyitott doboz- és folyadékszint-számításoktól eljutunk a **ragasztott lapok kivonásáig**, a **6 irányú nézetig**, a **sarok- és átmenő lyuk kivágásáig**, valamint az **élek $k$-szoros nagyításáig**.`,
  },

  // ══════════════════════════════════════════════════════════
  // 4. OSZTÁLYOS TANANYAG (3 szakasz, érintetlenül megőrizve)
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
  // 6. ÉS 8. OSZTÁLYOS TANANYAG (6. o.: 7 szakasz · 8. o.: 9 szakasz)
  // ══════════════════════════════════════════════════════════

  // ── 1. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'A téglatest és a kocka élei és élösszege',
  },
  {
    type: 'rule',
    levels: HAT_NYOLC,
    title: 'Összes él hossza (drótváz és ajándékcsomagolás)',
    body: `A téglatestnek és a kockának is **$12$ éle** van, amelyek $3$ párhuzamos négyes csoportot alkotnak:
- **Téglatest összes élének hossza:** $4$ darab $a$, $4$ darab $b$ és $4$ darab $c$ hosszúságú él:
$$K_{\\text{él}} = 4 \\cdot (a + b + c).$$
- **Kocka összes élének hossza:** mind a $12$ él egyforma ($a$):
$$K_{\\text{él}} = 12 \\cdot a.$$
- **Visszaszámolás:** ha egy kocka drótvázához $96\\text{ cm}$ drót kell, akkor egy él hossza $a = 96 : 12 = 8\\text{ cm}$. Ha téglatestnél adott az élösszeg és két él, először oszd el az élösszeget **$4$-gyel** ($a + b + c = K_{\\text{él}} : 4$)!`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <CuboidEdgeSumFigure />,
    caption: 'A téglatest 12 élében minden méret pontosan 4-szer szerepel; a kockánál mind a 12 él egyenlő.',
  },

  // ── 2. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'A téglatest és a kocka felszíne',
  },
  {
    type: 'definition',
    levels: HAT_NYOLC,
    term: 'A test felszíne (A)',
    body: `A test **felszíne** a testet határoló összes külső lap területének **összege** (mértékegysége például $\\text{cm}^2, \\text{dm}^2, \\text{m}^2$).
- **Kocka felszíne:** $6$ egybevágó $a \\times a$-s négyzetlap:
$$A_{\\text{kocka}} = 6 \\cdot a^2.$$
- **Téglatest felszíne:** $3$ pár egybevágó téglalap ($a \\cdot b$, $a \\cdot c$, $b \\cdot c$):
$$A_{\\text{téglatest}} = 2 \\cdot (a \\cdot b + a \\cdot c + b \\cdot c).$$`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <CuboidSurfacePairsFigure />,
    caption: 'A téglatest hálóján jól látszik a három azonos színű, egybevágó téglalappár.',
  },

  // ── 3. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Nyitott tetejű doboz, akvárium és medence felszíne',
  },
  {
    type: 'rule',
    levels: HAT_NYOLC,
    title: 'Hány lapot kell számolni a mindennapi feladatokban?',
    body: `Nem minden téglatest alakú tárgynak van $6$ külső lapja! Olvasd el mindig pontosan a szöveget:

| Feladat típusa | Hány lap szerepel? | Képlet ($a, b$ alap, $c$ magasság) |
|---|---|---|
| **Zárt doboz, csomag** | $6$ lap | $A = 2ab + 2ac + 2bc$ |
| **Akvárium, nyitott doboz, medence csempézése** | **$5$ lap** (nincs tető!) | $A = ab + 2ac + 2bc$ |
| **Szoba falainak és mennyezetének festése** | **$5$ lap** (nincs padló!) | $A = ab + 2ac + 2bc$ |
| **Kémény, csatorna, szoba oldalfalai (tapéta)** | **$4$ oldallap** (nincs alja, teteje) | $A = 2ac + 2bc = 2(a + b)c$ |`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: (
      <CuboidSurfacePairsFigure
        aLabel="a = 5 dm"
        bLabel="b = 3 dm"
        cLabel="c = 4 dm"
        openTop
        title="Felül nyitott doboz / akvárium hálója (csak 5 lap!)"
        footer="A felső a·b lap hiányzik, ezért A(nyitott) = a·b + 2·a·c + 2·b·c."
      />
    ),
    caption: 'Nyitott tetejű doboznál vagy medencénél csak 1 darab a·b alaplappal és 4 oldallappal számolunk.',
  },

  // ── 4. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'A téglatest és a kocka térfogata, hiányzó él',
  },
  {
    type: 'rule',
    levels: HAT_NYOLC,
    title: 'Térfogatképletek és visszaszámolás',
    body: `- **Kocka térfogata:** $V = a \\cdot a \\cdot a = a^3$.
- **Téglatest térfogata:** $V = a \\cdot b \\cdot c$ (vagyis alapterület $\\times$ magasság: $T_{\\text{alap}} \\cdot c$).
- **Mértékegységek:** ügyelj arra, hogy $a, b, c$ **azonos mértékegységben** legyenek szorzás előtt! Emlékezz: $1\\text{ dm}^3 = 1\\text{ liter}$, $1\\text{ m}^3 = 1000\\text{ liter}$, $1\\text{ cm}^3 = 1\\text{ ml}$.
- **Hiányzó él keresése:** ha ismert a térfogat és két él, akkor:
$$c = \\frac{V}{a \\cdot b}.$$`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <CuboidDimensionsFigure mode="cuboid" aLabel="a = 5 cm" bLabel="b = 3 cm" cLabel="c = 2 cm" title="Téglatest méretei: A = 2·(15+10+6) = 62 cm², V = 30 cm³" />,
    caption: 'Mindig írd fel a három él hosszát azonos mértékegységben, mielőtt szorzol!',
  },

  // ── 5. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Folyadékszint téglatest alakú tartályokban',
  },
  {
    type: 'tip',
    levels: HAT_NYOLC,
    title: 'Vízmagasság, átöntés és a tartály elforgatása',
    body: `Ha egy $a \\times b$ alapú téglatest alakú akváriumban $h$ magasságig áll a víz, akkor a víz maga is egy téglatest, amelynek térfogata $V_{\\text{víz}} = a \\cdot b \\cdot h$:
- **Vízmagasság literből:** váltsd át a litert $\\text{dm}^3$-be ($1\\text{ l} = 1\\text{ dm}^3$), és oszd el az alapterülettel:
$$h = \\frac{V_{\\text{víz}}}{a \\cdot b}.$$
- **Átöntés másik tartályba:** a víz térfogata **nem változik**, ezért az új vízmagasság $h' = \\dfrac{V_{\\text{víz}}}{a' \\cdot b'}$.
- **Tartály másik lapjára állítása:** ha egy zárt tartályt elforgatunk, $V_{\\text{víz}}$ ugyanannyi marad, csak az új alapterület változik!`,
  },
  {
    type: 'figure',
    levels: HAT_NYOLC,
    figure: <WaterTankLevelFigure />,
    caption: 'Az 5 dm × 3 dm alapú akváriumban 2,5 dm magasan álló víz térfogata 5 · 3 · 2,5 = 37,5 dm³ = 37,5 liter.',
  },

  // ── 6. szakasz (6. o.: összerakott téglatestek; 8. o.: ragasztott kockák) ─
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
- Felszínnél viszont vigyázz: a két téglatest érintkező felülete **bent van**, ezért azt **nem** szabad külső felszínként beleszámolni! Minden összeragasztott érintkezésnél **$2$ darab** érintkező lap tűnik el a külső felszínből.`,
  },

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
    caption: 'A 6 irányú nézet másodpercek alatt megadja a ragasztott test külső négyzetlapjainak számát.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Csak 1 négyzetlapot von le ragasztásonként',
    wrong: `„Ha két kockát összeragasztok, a $12$ lapból $1$ tűnik el, így $11$ marad.”`,
    why: `Mindkét kockának eltakaródik egy-egy lapja, ezért **egyetlen ragasztásnál mindig $2$ négyzetlap** válik láthatatlanná!`,
    right: `Két kocka összeragasztásakor $6 + 6 - 2 = \\mathbf{10}$ külső lap marad. Általánosan: minden érintkezés $-2$ négyzetlap.`,
  },

  // ── 7. szakasz (csak 8. o.) ───────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Kockák elvétele és az élek nagyítása',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Mi történik a felszínnel, ha kiveszünk 1 kiskockát, vagy k-szorosára növeljük az éleket?',
    body: `| Hol volt a kivett kiskocka? | Eltűnő külső lapok | Megjelenő új belső lapok | Felszín változása |
|---|---|---|---|
| **Saroknál** (3 szabad lap) | $-3$ | $+3$ | **Változatlan ($0$)**! |
| **Élen** (2 szabad lap) | $-2$ | $+4$ | **$+2$ négyzetlap** |
| **Lap közepén** (1 szabad lap) | $-1$ | $+5$ | **$+4$ négyzetlap** |

**Nagyítás ($k$-szoros élnövelés):** ha egy kocka vagy téglatest minden élét $k$-szorosára növeljük:
- Az élek összege **$k$-szorosára** nő.
- A felszín **$k^2$-szeresére** nő (pl. $3$-szoros él $\\implies 9$-szeres felszín).
- A térfogat **$k^3$-szeresére** nő (pl. $3$-szoros él $\\implies 27$-szeres térfogat).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CornerCutoutSurfaceFigure />,
    caption: 'A sarokkocka kivételénél a 3 eltűnő külső lapot pontosan 3 új belső lap pótolja, így a felszín nem változik.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ScalingCubeComparisonFigure />,
    caption: 'Az él duplázásakor (k = 2) a felszín 2² = 4-szeresére, a térfogat pedig 2³ = 8-szorosára nő.',
  },

  // ── 8. szakasz (csak 8. o.) ───────────────────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Kivágott és összetett testek haladó feladatai',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Átmenő lyuk (alagút) és U-alakú kivágás',
    body: `Ha egy $3 \\times 3 \\times 3$-as nagy kocka közepén **átfúrunk** egy $1 \\times 1 \\times 3$-as átmenő alagutat (azaz kiszedjük a két szemközti lapközép-kockát ÉS a legbelső központi kockát — összesen $3$ kiskockát):
- **Térfogat:** $27 - 3 = 24$ kiskocka.
- **Felszín:** a két külső lapon eltűnik **$2$** négyzetlap (a lyuk bejárata és kijárata), de az alagút belsejében megjelenik **$4$** belső fal, mindegyik $3$ kiskocka hosszú ($4 \\cdot 3 = 12$ új négyzetlap)!
- **Felszín változása:** $-2 + 12 = \\mathbf{+10}$ négyzetlap (a $6$ irányú nézet itt önmagában nem látja a belső falakat — mindig add hozzá az alagút belső palástját!).`,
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
        title="2 × 2 × 2-es kocka 1 hiányzó sarokkockával (7 kiskocka)"
        footer="Térfogat: 7 · 27 = 189 cm³, felszín változatlanul 24 · 9 = 216 cm²!"
      />
    ),
    caption: 'Összetett testnél mindig ellenőrizd: van-e belső alagút vagy visszaforduló öböl, amelyet a külső nézetek nem mutatnak!',
  },

  // ── 9. szakasz (6. és 8. o.) ──────────────────────────────
  {
    type: 'section',
    levels: HAT_NYOLC,
    title: 'Tipikus csapdák és gyors ellenőrzés',
  },
  {
    type: 'mistake',
    levels: HAT_NYOLC,
    title: 'Elfelejti a nyitott tetőt vagy összekeveri a felszínt a térfogattal',
    wrong: `„Egy $5\\text{ dm} \\times 3\\text{ dm} \\times 4\\text{ dm}$-es akváriumhoz $2(15 + 20 + 12) = 94\\text{ dm}^2$ üveg kell.”`,
    why: `Az akvárium (és az úszómedence, nyitott doboz) **teteje nyitott**, így csak **$1$ darab** $5 \\cdot 3 = 15\\text{ dm}^2$-es alaplapra van szükség, nem kettőre!`,
    right: `Nyitott tetejű akvárium: $A = 15 + 2 \\cdot 20 + 2 \\cdot 12 = 15 + 40 + 24 = \\mathbf{79\\text{ dm}^2}$.`,
  },
  {
    type: 'tip',
    levels: HAT_NYOLC,
    title: '4 pontos gyors ellenőrzőlista téglatest- és kockafeladatokhoz',
    body: `1. **Mértékegységek:** minden él ($a, b, c$) **ugyanabban** a mértékegységben van? (Ne szorozz össze $\\text{dm}$-t és $\\text{cm}$-t!)
2. **Mértékegység-dimenzó:** az élösszeg hosszegység ($\\text{cm}$), a felszín területegység ($\\text{cm}^2$), a térfogat térfogategység ($\\text{cm}^3$, $\\text{dm}^3 = \\text{l}$).
3. **Lapok száma:** zárt ($6$ lap), nyitott tetejű ($5$ lap), vagy csak $4$ oldalfal?
4. **Nagyságrend-becslés:** egy $10\\text{ cm}$-es kocka pontosan $1\\text{ liter}$ ($1000\\text{ cm}^3 = 1\\text{ dm}^3$) — ehhez bármelyik akváriumi vagy tartályos választ könnyen viszonyíthatod!`,
  },

  // ── Összefoglaló kártyák ──────────────────────────────────────────────────
  { type: 'summary', levels: NEGYEDIK, items: SUMMARY_NEGYEDIK },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés (9 kérdés) ───────────────────────────────────────────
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
        question: `Mennyi egy $5\\text{ cm} \\times 4\\text{ cm} \\times 3\\text{ cm}$-es téglatest **összes élének hossza**?`,
        levels: HATODIK,
        options: ['$24\\text{ cm}$', '$48\\text{ cm}$', '$60\\text{ cm}$'],
        correct: 1,
        feedback: `Minden élből $4$ darab van: $4 \\cdot (5 + 4 + 3) = 4 \\cdot 12 = \\mathbf{48\\text{ cm}}$.`,
      },
      {
        question: `Egy $5\\text{ dm} \\times 4\\text{ dm}$ alapú akváriumba $60\\text{ liter}$ vizet öntünk. Milyen magasra ér a víz?`,
        levels: HAT_NYOLC,
        options: ['$2\\text{ dm}$', '$3\\text{ dm}$', '$4\\text{ dm}$'],
        correct: 1,
        feedback: `$60\\text{ liter} = 60\\text{ dm}^3$, az alapterület $5 \\cdot 4 = 20\\text{ dm}^2$, így $h = 60 : 20 = \\mathbf{3\\text{ dm}}$.`,
      },
      {
        question: `Három darab $2\\text{ cm}$ élű kockát egymás mellé egy sorba összeragasztunk. Hány $\\text{cm}^2$ az új test felszíne?`,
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
      {
        question: `Egy $4 \\times 4 \\times 4$-es nagy kockából kiveszünk **egy sarokkockát**. Hogyan változik a test **felszíne**?`,
        levels: NYOLCADIK,
        options: ['Csökken $3$ négyzetlappal', 'Nem változik', 'Nő $3$ négyzetlappal'],
        correct: 1,
        feedback: `A sarokkocka kivételekor $3$ külső lap tűnik el, de pontosan $3$ új belső lap válik láthatóvá ($-3 + 3 = 0$), tehát a felszín **nem változik**!`,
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
    body: `Nézd meg a Kidolgozott feladatok fülön az élösszeg-, felszín-, térfogat-, nyitott doboz és vízszint-számítási példákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a ragasztott kockás felvételi mintapéldákat, a sarok- és alagút-kivágást, a nagyítást és a vizes tartályos feladatokat!`,
  },
];
