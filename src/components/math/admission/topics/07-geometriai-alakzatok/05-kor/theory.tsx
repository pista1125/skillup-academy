import type { ExamType, LessonBlock } from '../../../types';
import {
  ChordRadiusIsoscelesFigure,
  CirclePartsFigure,
  CircleRegionsFigure,
  CircleTangentFigure,
  LineCirclePositionsFigure,
  ThalesTheoremFigure,
  TwoCirclesCentralisFigure,
  TwoCirclesRelationFigure,
  TwoTangentsDeltoidFigure,
} from './figures';

// Szintek (a 7.5 altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Kör (körvonal) és körlap:** a **kör** azoknak a pontoknak az összessége, amelyek az $O$ középponttól pontosan $r$ távolságra vannak ($d = r$); a **körlap** a körvonalat és a belsejében lévő pontokat is tartalmazza ($d \\le r$).`,
  `**Sugár ($r$) és átmérő ($d$):** a sugár a középpontot a körvonal egy pontjával összekötő szakasz; az átmérő a középponton áthaladó húr, hossza mindig $d = 2r$ (vagyis $r = d : 2$).`,
  `**Húr és körív:** a húr a körvonal két pontját összekötő szakasz — a **leghosszabb húr maga az átmérő**. A körív a körvonal két pontja közötti darabja.`,
  `**Körzővel rajzolás:** a körzőnyílás mindig a **sugár ($r$)** hosszát adja meg, soha nem az átmérőét!`,
  `**Két kör helyzete:** két kör lehet különálló ($0$ közös pont), metsző ($2$ közös pont), vagy közös középpontú (**koncentrikus**).`,
];

const SUMMARY_NYOLCADIK = [
  `**Kör, körlap, sugár, átmérő, húr:** a körvonal ($OP = r$) két pontját összekötő szakasz a **húr**; a leghosszabb húr a középponton átmenő **átmérő** ($d = 2r$).`,
  `**Körcikk és körszelet:** a **körcikket** két sugár és a köztük lévő körív, a **körszeletet** egy húr és a hozzátartozó körív határolja.`,
  `**Szelő és érintő:** a **szelő** $2$ pontban metszi a kört, míg az **érintőnek** pontosan $1$ közös pontja van a körrel ($T$ érintési pont), és **merőleges az érintési pontba húzott sugárra** ($OT \\perp e$).`,
  `**Thalész-tétel:** ha az $AB$ szakasz egy kör átmérője, és $C$ a körvonal bármely (az $A$-tól és $B$-től különböző) pontja, akkor $ACB\\sphericalangle = 90^\\circ$.`,
  `**Thalész-tétel bizonyítása és szögszámítás:** az $OA = OB = OC = r$ szakaszok miatt az $OAC$ és $OBC$ háromszögek **egyenlő szárúak**, ezért az $A$-nál és $B$-nél lévő hegyesszögek összege pontosan $90^\\circ$.`,
];

/**
 * 7.5 A kör és részei, Thalész-tétel – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const korTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A **kör** a geometria egyik legfontosabb síkbeli alakzata, amelyet körzővel tudunk pontosan megrajzolni. A 6. osztályos felvételin gyakoriak a **sugár és átmérő** kapcsolatára, a **körlapon belüli és kívüli pontok** távolságára, valamint a **több körből álló ábrák méreteire** kérdező feladatok.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételi szögszámítási feladataiban a kör két klasszikus tulajdonsága jelenik meg újra és újra: az **érintő és a sugár merőlegessége**, valamint a **Thalész-tétel** az átmérő fölé rajzolt derékszögű háromszögekről. Ha ezeket összekötöd az egyenlő szárú háromszögek tulajdonságaival, a legösszetettebb ábrák szögeit is gyorsan ki tudod számítani.`,
  },

  // ── 1. A kör és a körlap, középpont, sugár, átmérő ─────────
  { type: 'section', title: 'A kör és a körlap, középpont, sugár, átmérő' },
  {
    type: 'definition',
    term: 'Kör (körvonal) és körlap',
    body: `- **Kör (körvonal):** a sík azon pontjainak összessége, amelyek egy adott $O$ ponttól (**középpont**) pontosan ugyanakkora $r$ távolságra (**sugár**) vannak.
- **Körlap:** a körvonal **és** az általa közrefogott belső rész együttesen — vagyis minden olyan pont, amelynek az $O$ középponttól mért távolsága legfeljebb $r$ ($OP \\le r$).`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CircleRegionsFigure mode="line-vs-disk" />,
    caption: 'A körvonal csak a külső „karika”, a körlap viszont a teljes kitöltött korong.',
  },
  {
    type: 'definition',
    term: 'Középpont, sugár és átmérő',
    body: `- **Középpont ($O$):** az a rögzített pont, amelytől a körvonal minden pontja egyenlő távolságra fekszik.
- **Sugár ($r$):** az $O$ középpontot a körvonal bármely pontjával összekötő szakasz (és annak hossza). Egy kör minden sugara egyenlő hosszúságú.
- **Átmérő ($d$):** a körvonal két pontját összekötő, az $O$ **középponton áthaladó** szakasz.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <CirclePartsFigure variant="basic" />,
    caption: 'A kör alapvető részei: O középpont, r sugár, d átmérő, AB húr és körív.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CirclePartsFigure variant="extended" />,
    caption: 'A kör részei és a hozzá kapcsolódó egyenesek: sugár, átmérő, húr, körív, szelő és érintő.',
  },
  {
    type: 'rule',
    title: 'A sugár és az átmérő összefüggése',
    body: `Mivel az átmérő átmegy a középponton, pontosan **két egymással szemben álló sugárból** áll:

$$
d = 2 \\cdot r \\qquad \\text{és} \\qquad r = \\frac{d}{2}
$$

Például ha egy kör sugara $r = 4{,}5\\text{ cm}$, akkor az átmérője $d = 2 \\cdot 4{,}5 = 9\\text{ cm}$. Megfordítva: ha az átmérő $d = 14\\text{ cm}$, akkor a sugár $r = 14 : 2 = 7\\text{ cm}$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a sugarat az átmérővel, vagy a körvonalat a körlappal',
    wrong: `„Egy $10\\text{ cm}$ átmérőjű kört rajzolok, ezért a körzőmet $10\\text{ cm}$-re nyitom ki.”`,
    why: `A körző hegyét az $O$ középpontba szúrjuk, a ceruzahegy pedig a körvonalon halad, így a két szár közötti távolság a **sugár ($r$)**, nem az átmérő ($d$)! Ha $10\\text{ cm}$-re nyitod a körzőt, akkor $20\\text{ cm}$ átmérőjű kört kapsz.`,
    right: `$10\\text{ cm}$ átmérőhöz a körzőt az átmérő **felére**, azaz $r = 10 : 2 = 5\\text{ cm}$-re kell kinyitni.`,
  },

  // ── 2. Húrok, körívek és körzővel rajzolás ─────────────────
  { type: 'section', title: 'Húrok, körívek és körzővel rajzolás' },
  {
    type: 'definition',
    term: 'Húr és körív',
    body: `- **Húr:** a körvonal két különböző pontját összekötő szakasz (pl. az $AB$ szakasz).
- **Körív:** a körvonal két pontja által közrefogott darabja (a körvonal egy ívelt része).
- **A leghosszabb húr:** az a húr, amelyik áthalad az $O$ középponton — vagyis **maga az átmérő** ($d = 2r$). Egy körben ennél hosszabb húr nem létezhet!`,
  },
  {
    type: 'rule',
    title: 'Pontok helyzete a körhöz képest és a körzővel rajzolás',
    body: `Ha adott egy $O$ középpontú, $r$ sugarú kör, akkor a sík bármely $P$ pontjának az $O$-tól mért $OP$ távolsága azonnal eldönti, hol van $P$:

| Távolság a középponttól | A $P$ pont helyzete | Tartozik-e a körvonalhoz? | Tartozik-e a körlaphoz? |
|---|---|---|---|
| $OP < r$ | a kör **belsejében** van | nem | **igen** |
| $OP = r$ | pontosan a **körvonalon** van | **igen** | **igen** |
| $OP > r$ | a körön **kívül** van | nem | nem |

Két körvonalon lévő pont egymástól mért távolsága **legfeljebb az átmérő ($2r$)** lehet (akkor pontosan ennyi, ha a két pont egy átmérő két végpontja).`,
  },
  {
    type: 'tip',
    title: 'Körzővel szerkesztésnél ne felejtsd el a sugarat ellenőrizni!',
    body: `Ha két pontról tudod, hogy az $O$ középpontú, $r$ sugarú körön fekszenek ($A$ és $B$), akkor automatikusan igaz, hogy $OA = OB = r$. Ezt akkor is felhasználhatod, ha a rajzon nincs külön odaírva, hogy a két szakasz egyforma hosszú!`,
  },

  // ── 3. Körcikk és körszelet, középponti szög ────────────────
  {
    type: 'section',
    title: 'Körcikk és körszelet, középponti szög',
  },
  {
    type: 'definition',
    term: 'Körcikk, körszelet és középponti szög',
    body: `- **Körcikk:** a körlap azon része, amelyet **két sugár** és az általuk közrefogott **körív** határol (olyan, mint egy pizzaszelet vagy tortaszelet).
- **Körszelet:** a körlap azon része, amelyet **egy húr** és a hozzátartozó **körív** határol.
- **Középponti szög:** két, az $O$ középpontból induló sugár által bezárt szög ($\\alpha$). A teljes kör középponti szöge **$360^\\circ$**, a félköré **$180^\\circ$**, a negyedköré **$90^\\circ$**.`,
  },
  {
    type: 'figure',
    figure: <CircleRegionsFigure mode="sector-segment" />,
    caption: 'A körcikket két sugár és egy körív, a körszeletet egy húr és egy körív határolja.',
  },
  {
    type: 'rule',
    title: 'Középponti szög és a kör részei',
    body: `A középponti szög pontosan megmutatja, hogy a körcikk a teljes körlap mekkora részét foglalja el:
- $180^\\circ$-os középponti szög $\\implies$ **félkör** (a körcikk és a körszelet itt egybeesik, mert a húr maga az átmérő!).
- $90^\\circ$-os középponti szög $\\implies$ **negyedkör** (a kör $\\frac{1}{4}$ része).
- $60^\\circ$-os középponti szög $\\implies$ a kör $\\frac{60}{360} = \\frac{1}{6}$ része (az $OAB$ háromszög ilyenkor **szabályos** háromszög, tehát a húr hossza éppen egyenlő a sugárral: $AB = r$!).`,
  },

  // ── 4. (8. osztály) Egyenes és kör kölcsönös helyzete ────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Egyenes és kör kölcsönös helyzete: külső, érintő, szelő',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Külső egyenes, érintő és szelő',
    body: `Egy egyenesnek ($e$) és egy $O$ középpontú, $r$ sugarú körnek $0$, $1$ vagy $2$ közös pontja lehet. A helyzetet egyértelműen eldönti az $O$ középpontnak az $e$ egyenestől mért merőleges távolsága ($d$):

| Közös pontok száma | Elnevezés | Távolság ($d$) és sugár ($r$) viszonya |
|---|---|---|
| **$0$** | **Külső egyenes** (nem metszi a kört) | $d > r$ |
| **$1$** | **Érintő** (egyetlen közös pontja a $T$ érintési pont) | $d = r$ |
| **$2$** | **Szelő** (a körön belüli szakasza egy húr) | $d < r$ |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <LineCirclePositionsFigure />,
    caption: 'Az egyenes és a kör kölcsönös helyzete a középponttól mért d távolság és az r sugár összehasonlításával.',
  },

  // ── 5. (8. osztály) Az érintő merőlegessége és érintőszakaszok ──
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Az érintő merőlegessége a sugárra és az érintőszakaszok egyenlősége',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az érintő és az érintési sugár merőlegessége',
    body: `A kör bármely $T$ pontjába húzott $e$ **érintő mindig merőleges** az érintési pontba húzott $OT$ sugárra:

$$
OT \\perp e \\qquad \\text{vagyis} \\qquad OTe\\sphericalangle = 90^\\circ
$$

Ha egy külső $P$ pontból érintőt húzunk a körhöz a $T$ érintési pontban, akkor az $OTP$ háromszög **derékszögű**, és a derékszög mindig a **$T$ érintési pontnál** van!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleTangentFigure mode="tangent" givenAngle="54°" unknownLabel="?" />,
    caption: 'Mivel OT ⊥ e, az OTP háromszög T csúcsánál derékszög van, így a P-nél lévő szög 90° − 54° = 36°.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Külső pontból húzott két érintőszakasz egyenlősége',
    body: `Ha egy körön kívüli $P$ pontból **mindkét érintőt** meghúzzuk a körhöz ($A$ és $B$ érintési pontokkal):
1. **Az érintőszakaszok egyenlő hosszúak:** $PA = PB$.
2. **Az $OAPB$ négyszög szimmetrikus deltoid**, amelyben $OAP\\sphericalangle = OBP\\sphericalangle = 90^\\circ$.
3. Mivel a négyszög belső szögeinek összege $360^\\circ$, a középponti szög és a két érintő szöge mindig kiegészíti egymást $180^\\circ$-ra:
   $$
   AOB\\sphericalangle + APB\\sphericalangle = 180^\\circ.
   $$
4. Az $OP$ szakasz felezi az $AOB\\sphericalangle$ és az $APB\\sphericalangle$ szögeket is.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TwoTangentsDeltoidFigure />,
    caption: 'Külső P pontból húzott két érintőszakasz egyenlő (PA = PB), és az OAPB deltoidban AOB∠ + APB∠ = 180°.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Rossz csúcsba teszi a derékszöget az érintős háromszögben',
    wrong: `„Az $OTP$ háromszögben az $O$ középpontnál vagy a $P$ külső pontnál van a derékszög.”`,
    why: `A sugár az érintőre merőleges, és a két szakasz a **$T$ érintési pontban** találkozik! A $P$ külső pontnál az érintő és az $OP$ szakasz hegyesszöget zár be, a középpontnál pedig szintén hegyesszög van.`,
    right: `A derékszög mindig a körvonalon lévő **$T$ érintési pontnál** van: $OTP\\sphericalangle = 90^\\circ$.`,
  },

  // ── 6. Két kör kölcsönös helyzete (6. és 8. osztály) ────────
  {
    type: 'section',
    title: 'Két kör kölcsönös helyzete',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha ugyanarra a lapra **két kört** rajzolunk, közös pontjaik száma és középpontjaik elhelyezkedése alapján több jellemző helyzetet különböztetünk meg.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <TwoCirclesRelationFigure mode="gallery" />,
    caption: 'Két kör lehetséges elhelyezkedése: különálló (0 közös pont), metsző (2 közös pont) és közös középpontú (koncentrikus).',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Körök közös pontjai és méreteinek összehasonlítása',
    body: `- **Különálló körök:** nincs közös pontjuk — egymáson kívül fekszenek, vagy a kisebbik teljes egészében a nagyobbik belsejében van.
- **Metsző körök:** pontosan **két közös pontjuk** van ($P$ és $Q$). Ha két metsző kör közül az elsőnek a középpontja $O_1$ (sugara $r_1$), a másodiké $O_2$ (sugara $r_2$), akkor bármely $P$ metszéspontra egyszerre igaz, hogy $O_1P = r_1$ és $O_2P = r_2$!
- **Közös középpontú (koncentrikus) körök:** a középpontjuk megegyezik ($O$), a sugaraik különbözőek ($r_1 < r_2$). A két körvonal közötti távolság minden irányban pontosan $r_2 - r_1$.
- **Sorba rendezett körök:** ha több egyforma vagy különböző kör egymás mellé van helyezve egy egyenes mentén átfedés nélkül, akkor a teljes szélességük az **átmérőik** összege ($d_1 + d_2 + \\dots$).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Két kör helyzete a centrális és a sugarak alapján',
    body: `Két kör középpontjainak távolságát ($d = O_1O_2$) **centrális távolságnak** nevezzük. A sugarak ($r_1, r_2$) összegével és különbségével összehasonlítva pontosan meghatározhatjuk a közös pontjaik számát:

| Két kör helyzete | Közös pontok | Feltétel ($d = O_1O_2$) |
|---|---|---|
| **Egymáson kívül különálló** | $0$ | $d > r_1 + r_2$ |
| **Kívülről érintkező** | $1$ | $d = r_1 + r_2$ |
| **Metsző** | $2$ | $\\lvert r_1 - r_2 \\rvert < d < r_1 + r_2$ |
| **Belülről érintkező** | $1$ | $d = \\lvert r_1 - r_2 \\rvert$ ($r_1 \\neq r_2$) |
| **Egymáson belül (különálló)** | $0$ | $d < \\lvert r_1 - r_2 \\rvert$ (ha $d = 0$: **koncentrikus**) |`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <TwoCirclesCentralisFigure />,
    caption: 'A centrális távolság (d = O₁O₂) és a sugarak összegének/különbségének összevetése azonnal megadja a közös pontok számát.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Két érintkező körnél elfelejti a belülről érintkezés esetét',
    wrong: `„Ha egy $7\\text{ cm}$ és egy $3\\text{ cm}$ sugarú kör érinti egymást, akkor a középpontjaik távolsága biztosan $7 + 3 = 10\\text{ cm}$.”`,
    why: `Két különböző sugarú kör nem csak **kívülről** érintheti egymást! Ha a kisebbik kör a nagyobbikon belül helyezkedik el és egy pontban érinti, akkor a középpontjaik távolsága a sugarak **különbsége**.`,
    right: `Érintkező köröknél mindig vizsgáld mindkét esetet: kívülről érintkezve $d = 7 + 3 = \\mathbf{10\\text{ cm}}$, belülről érintkezve $d = 7 - 3 = \\mathbf{4\\text{ cm}}$.`,
  },

  // ── 7. (8. osztály) A Thalész-tétel és alkalmazása ──────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'A Thalész-tétel és alkalmazása szögszámításban',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A Thalész-tétel',
    body: `Ha egy kör $AB$ **átmérőjének** két végpontját összekötjük a körvonal bármely (az $A$-tól és $B$-től különböző) $C$ pontjával, akkor a $C$ csúcsnál lévő szög **mindig derékszög**:

$$
ACB\\sphericalangle = 90^\\circ
$$

**Megfordítás:** Ha egy $ABC$ háromszög $C$ csúcsánál derékszög van, akkor az $AB$ átfogó fölé rajzolt kör (amelynek középpontja az $AB$ felezőpontja, sugara $\\frac{AB}{2}$) **áthalad a $C$ csúcson**.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ThalesTheoremFigure showProofRadii />,
    caption: 'A Thalész-tétel szemléltetése és bizonyítása: az OC sugár két egyenlő szárú háromszögre bontja az ABC háromszöget.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Miért igaz? – Az egyenlő szárú háromszögek gondolata',
    body: `Húzzuk be az $O$ középpontból a $C$ csúcsba vezető $OC$ sugarat! Mivel a kör minden sugara egyenlő, teljesül, hogy:

$$
OA = OB = OC = r
$$

1. Az $OAC$ háromszög **egyenlő szárú** ($OA = OC$), ezért az alapon fekvő szögei egyenlők: $OAC\\sphericalangle = OCA\\sphericalangle = \\alpha$.
2. Az $OBC$ háromszög is **egyenlő szárú** ($OB = OC$), ezért $OBC\\sphericalangle = OCB\\sphericalangle = \\beta$.
3. Az $ABC$ háromszög belső szögeinek összege $180^\\circ$:
$$
\\alpha + (\\alpha + \\beta) + \\beta = 180^\\circ \\implies 2(\\alpha + \\beta) = 180^\\circ \\implies \\alpha + \\beta = 90^\\circ
$$
Tehát a $C$ csúcsnál lévő teljes szög ($\\alpha + \\beta$) pontosan **$90^\\circ$**!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Felismerési kulcs a felvételin: keresd az átmérőt!',
    body: `Amint egy körös ábrában azt látod, hogy egy szakasz **átmegy az $O$ középponton** (tehát átmérő), és mindkét végpontjából vezet egy-egy szakasz a körvonal egy közös $C$ pontjába, azonnal rajzold be a $C$ csúcsnál a **derékszög-jelölést**! Ezzel az $ABC$ háromszögben máris csak a két hegyesszög marad, amelyek összege $90^\\circ$.`,
  },

  // ── 8. (8. osztály) Húrok és egyenlő szárú sugár-háromszögek ──
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Húrok és egyenlő szárú sugár-háromszögek',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Minden húr egy egyenlő szárú háromszög alapja',
    body: `Ha egy $O$ középpontú kör bármely $AB$ húrjának végpontjait összekötjük az $O$ középponttal, akkor a két sugár egyenlősége ($OA = OB = r$) miatt az $OAB$ háromszög **mindig egyenlő szárú**:
- Az alapon fekvő két szög egyenlő: $OAB\\sphericalangle = OBA\\sphericalangle = \\alpha$.
- A szárszög (a húrhoz tartozó középponti szög): $AOB\\sphericalangle = 180^\\circ - 2\\alpha$.
- **Merőleges a középpontból:** a középpontból az $AB$ húrra bocsátott merőleges **felezi** a húrt ($AF = FB$) és felezi az $AOB\\sphericalangle$ középponti szöget is.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ChordRadiusIsoscelesFigure />,
    caption: 'Az OA = OB = r sugarak egyenlő szárú háromszöget alkotnak az AB húrral, a középpontból húzott merőleges pedig pontosan felezi a húrt.',
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Húrszögek és Thalész-tétel egy ábrában',
    body: `Ha egy feladatban nem adott az összes sugár, **nyugodtan húzd be** az $O$ középpontot a körvonalon lévő pontokkal összekötő sugarakat! Minden egyes új sugár egyenlő hosszúságú ($r$), így új **egyenlő szárú háromszögeket** kapsz, amelyekből sorban kiolvashatod a hiányzó szögeket.`,
  },

  // ── 9. Körös feladatok ellenőrzése és csapdák ───────────────
  {
    type: 'section',
    title: 'Körös feladatok ellenőrzése és csapdák',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Három gyors ellenőrzési pont minden körös feladat végén',
    body: `Mielőtt leírod a végeredményt, fuss végig ezen a három kérdésen:
1. **Sugarat vagy átmérőt kérdeztek?** Mindig ellenőrizd a szövegben, hogy $r$-t (sugarat, körzőnyílást) vagy $d$-t (átmérőt) adott-e meg és melyiket kéri!
2. **Körvonal vagy körlap?** A körvonalnál $OP = r$ kell, a körlapnál az $OP \\le r$ (belső pontok is) beleszámítanak!
3. **Lehet-e ekkora húr?** Semmilyen húr nem lehet hosszabb az átmérőnél ($2r$).`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Négy gyors ellenőrzési pont minden körös feladat végén',
    body: `Mielőtt leírod a végeredményt, fuss végig ezen a négy kérdésen:
1. **Sugarat vagy átmérőt kérdeztek?** Mindig ellenőrizd a szövegben, hogy $r$-t (sugarat, körzőnyílást) vagy $d$-t (átmérőt) adott-e meg és melyiket kéri!
2. **Körvonal vagy körlap?** A körvonalnál $OP = r$ kell, a körlapnál az $OP \\le r$ (belső pontok is) beleszámítanak!
3. **Lehet-e ekkora húr?** Semmilyen húr nem lehet hosszabb az átmérőnél ($2r$).
4. **Tényleg átmérő-e és hol a derékszög?** Thalész-tételt csak $O$-n áthaladó **átmérő** fölött alkalmazhatsz; érintőnél pedig a derékszög mindig a körvonalon lévő **$T$ érintési pontnál** van!`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Összekeveri két kör távolságánál a sugarakat az átmérőkkel',
    wrong: `„Két $3\\text{ cm}$ sugarú kör egymás mellé téve összesen $3 + 3 = 6\\text{ cm}$ széles.”`,
    why: `Egy kör teljes szélessége nem a sugara, hanem az **átmérője** ($d = 2r = 6\\text{ cm}$)! Két egymás melletti kör középpontjai vannak $3 + 3 = 6\\text{ cm}$-re egymástól, de a teljes szélességük mindkét kör két-két sugarát tartalmazza.`,
    right: `Két $3\\text{ cm}$ sugarú kör egymás mellett $d_1 + d_2 = 6 + 6 = \\mathbf{12\\text{ cm}}$ széles!`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Szögszámítási stratégia körös felvételi ábrákhoz',
    body: `Ha egy körös ábrán sok vonal keresztezi egymást, haladj ebben a biztos sorrendben:
1. **Jelöld be az összes $90^\\circ$-os szöget:** minden érintési pontban ($OT \\perp e$) és minden átmérő fölötti kerületi csúcsnál (Thalész-tétel).
2. **Jelöld be az egyenlő sugarakat ($r$):** az $O$-ból induló szakaszok egyenlő szárú háromszögeket alkotnak, amelyeknek az alapszögei egyenlők.
3. **Alkalmazd a háromszög ($180^\\circ$) és négyszög ($360^\\circ$) szögösszegét** a hiányzó szögek lépésről lépésre történő kiszámításához!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Egy kör átmérője $15\\text{ cm}$. Hány centiméterre kell kinyitni a körzőt, ha meg akarjuk rajzolni ezt a kört?`,
        options: ['$30\\text{ cm}$-re', '$15\\text{ cm}$-re', '$7{,}5\\text{ cm}$-re'],
        correct: 2,
        feedback: `A körzőnyílás a **sugár**, amely az átmérő fele: $r = 15 : 2 = 7{,}5\\text{ cm}$.`,
      },
      {
        question: `Egy $O$ középpontú, $r = 6\\text{ cm}$ sugarú körben az $OA$ szakasz hossza $4{,}8\\text{ cm}$. Hol helyezkedik el az $A$ pont?`,
        options: ['A körvonalon', 'A kör belsejében (a körlapon)', 'A körön kívül'],
        correct: 1,
        feedback: `Mivel $4{,}8\\text{ cm} < 6\\text{ cm}$ ($OA < r$), az $A$ pont a kör **belsejében** van, tehát a körlaphoz tartozik, de a körvonalhoz nem.`,
      },
      {
        question: `Melyik a kör leghosszabb húrja?`,
        options: ['A sugár', 'Az átmérő', 'Bármelyik körív'],
        correct: 1,
        feedback: `A sugár nem húr (csak egy végpontja van a körvonalon). A húrok közül a középponton áthaladó **átmérő** a leghosszabb.`,
      },
      {
        question: `Az $AB$ szakasz egy $O$ középpontú kör átmérője, $C$ pedig a körvonal egy pontja. Ha $CAB\\sphericalangle = 32^\\circ$, hány fokos a $CBA\\sphericalangle$ szög?`,
        levels: NYOLCADIK,
        options: ['$32^\\circ$', '$58^\\circ$', '$64^\\circ$'],
        correct: 1,
        feedback: `A Thalész-tétel miatt $ACB\\sphericalangle = 90^\\circ$, ezért $CBA\\sphericalangle = 90^\\circ - 32^\\circ = 58^\\circ$.`,
      },
      {
        question: `Az $O$ középpontú kör $T$ pontjában húzott érintőn fekszik a $P$ pont. Ha $TOP\\sphericalangle = 41^\\circ$, hány fokos az $OPT\\sphericalangle$ szög?`,
        levels: NYOLCADIK,
        options: ['$41^\\circ$', '$49^\\circ$', '$90^\\circ$'],
        correct: 1,
        feedback: `Az érintő merőleges az érintési pontba húzott sugárra ($OTP\\sphericalangle = 90^\\circ$), így $OPT\\sphericalangle = 90^\\circ - 41^\\circ = 49^\\circ$.`,
      },
      {
        question: `Melyik síkrész határolói egy húr és a hozzátartozó körív?`,
        levels: NYOLCADIK,
        options: ['Körcikk', 'Körszelet', 'Szelő'],
        correct: 1,
        feedback: `A **körszeletet** egy húr és egy körív határolja (a körcikket két sugár és egy körív).`,
      },
      {
        question: `Egy $6\\text{ cm}$ és egy $4\\text{ cm}$ sugarú kör középpontjainak távolsága $8\\text{ cm}$. Hány közös pontja van a két körnek?`,
        levels: NYOLCADIK,
        options: ['$0$ (különállók)', '$1$ (érintkezők)', '$2$ (metszők)'],
        correct: 2,
        feedback: `Mivel $\\lvert 6 - 4 \\rvert = 2 < 8 < 6 + 4 = 10$, a két kör **metszi egymást**, tehát **$2$ közös pontjuk** van.`,
      },
      {
        question: `Egy körhöz a külső $P$ pontból két érintőt húztunk ($A$ és $B$ érintési pontokkal). Ha $PA = 9\\text{ cm}$ és $AOB\\sphericalangle = 124^\\circ$, mekkora $PB$ és az $APB\\sphericalangle$ szög?`,
        levels: NYOLCADIK,
        options: ['$9\\text{ cm}$ és $56^\\circ$', '$9\\text{ cm}$ és $62^\\circ$', '$18\\text{ cm}$ és $56^\\circ$'],
        correct: 0,
        feedback: `A két érintőszakasz egyenlő ($PB = PA = 9\\text{ cm}$), az érintők szöge pedig $180^\\circ - 124^\\circ = \\mathbf{56^\\circ}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Most nézd meg a Kidolgozott feladatok fülön a sugaras, átmérős és körvonal–körlap típusú felvételi feladatokat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Most nézd meg a Kidolgozott feladatok fülön a körös, érintős és Thalész-tételes felvételi feladatokat!`,
  },
];
