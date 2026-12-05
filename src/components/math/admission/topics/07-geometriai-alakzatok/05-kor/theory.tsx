import type { ExamType, LessonBlock } from '../../../types';
import {
  CirclePartsFigure,
  CircleRegionsFigure,
  CircleTangentFigure,
  ThalesTheoremFigure,
  TwoCirclesRelationFigure,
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

  // ── 3. (6. osztály) Körök egymáshoz viszonyított helyzete ───
  {
    type: 'section',
    levels: HATODIK,
    title: 'Körök egymáshoz viszonyított helyzete és összehasonlítása',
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

  // ── 3. (8. osztály) Körcikk, körszelet, szelő, érintő ───────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Körcikk, körszelet, szelő és az érintő merőlegessége',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Körcikk és körszelet',
    body: `- **Körcikk:** a körlap azon része, amelyet **két sugár** és az általuk közrefogott **körív** határol (olyan, mint egy pizzaszelet).
- **Körszelet:** a körlap azon része, amelyet **egy húr** és a hozzátartozó **körív** határol.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <CircleRegionsFigure mode="sector-segment" />,
    caption: 'A körcikket két sugár és egy ív, a körszeletet egy húr és egy ív határolja.',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Egyenes és kör közös pontjai: szelő és érintő',
    body: `Egy egyenesnek és egy körnek $0$, $1$ vagy $2$ közös pontja lehet:
- **Szelő:** az az egyenes, amely **két pontban** metszi a kört (a körön belüli szakasza egy húr).
- **Érintő:** az az egyenes, amelynek **pontosan egy közös pontja** van a körrel. Ezt az egyetlen közös pontot **érintési pontnak** ($T$) nevezzük.`,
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
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Rossz csúcsba teszi a derékszöget az érintős háromszögben',
    wrong: `„Az $OTP$ háromszögben az $O$ középpontnál vagy a $P$ külső pontnál van a derékszög.”`,
    why: `A sugár az érintőre merőleges, és a két szakasz a **$T$ érintési pontban** találkozik! A $P$ külső pontnál az érintő és az $OP$ szakasz hegyesszöget zár be, a középpontnál pedig szintén hegyesszög van.`,
    right: `A derékszög mindig a körvonalon lévő **$T$ érintési pontnál** van: $OTP\\sphericalangle = 90^\\circ$.`,
  },

  // ── 4. (8. osztály) A Thalész-tétel és alkalmazása ──────────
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
    ],
  },
];
