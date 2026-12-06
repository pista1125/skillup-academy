import type { ExamType, LessonBlock } from '../../../types';
import {
  AreaHundredGridFigure,
  AreaVolumeLadderFigure,
  DimensionExponentComparisonFigure,
  LandAreaScaleFigure,
  VolumeCapacityBridgeFigure,
  VolumeCapacityMapFigure,
  VolumeThousandCubeFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_HATODIK = [
  `**Terület ($100$-as váltószám):** $1\\text{ m}^2 = 100\\text{ dm}^2$, $1\\text{ dm}^2 = 100\\text{ cm}^2$, $1\\text{ cm}^2 = 100\\text{ mm}^2$ ($10 \\cdot 10 = 100$).`,
  `**Térfogat ($1000$-es váltószám):** $1\\text{ m}^3 = 1000\\text{ dm}^3$, $1\\text{ dm}^3 = 1000\\text{ cm}^3$, $1\\text{ cm}^3 = 1000\\text{ mm}^3$ ($10 \\cdot 10 \\cdot 10 = 1000$).`,
  `**Térfogat és űrtartalom hídja:** $1\\text{ dm}^3 = 1\\text{ liter}$, $1\\text{ cm}^3 = 1\\text{ ml}$, $1\\text{ m}^3 = 1000\\text{ liter}$, $1\\text{ hl} = 100\\text{ liter} = 100\\text{ dm}^3$.`,
  `**Vigyázat:** a terület és térfogat váltószáma **nem $10$**, hanem $100$, illetve $1000$! Mindig ellenőrizd a kitevőt ($2$ vagy $3$): ahány dimenzió, annyi nulla szerepel a váltószámban!`,
];

const SUMMARY_NYOLCADIK = [
  `**Terület teljes létra ($\\times 100$ / $:100$):** $\\text{km}^2 \\leftrightarrow \\text{ha} \\leftrightarrow \\text{a} \\leftrightarrow \\text{m}^2 \\leftrightarrow \\text{dm}^2 \\leftrightarrow \\text{cm}^2 \\leftrightarrow \\text{mm}^2$.`,
  `**Földterületek:** $1\\text{ a (ár)} = 100\\text{ m}^2$, $1\\text{ ha (hektár)} = 100\\text{ a} = 10\\,000\\text{ m}^2$, $1\\text{ km}^2 = 100\\text{ ha} = 1\\,000\\,000\\text{ m}^2$.`,
  `**Térfogat és űrtartalom:** $1\\text{ cm}^3 = 1\\text{ ml}$, $1\\text{ dl} = 100\\text{ cm}^3$, $1\\text{ dm}^3 = 1\\text{ l}$, $100\\text{ dm}^3 = 1\\text{ hl}$, $1\\text{ m}^3 = 10\\text{ hl} = 1000\\text{ l} = 1000\\text{ dm}^3$.`,
  `**Tizedesvessző-eltolás:** területnél lépésenként **$2$** helyiértékkel, térfogatnál lépésenként **$3$** helyiértékkel mozdul a tizedesvessző!`,
];

/**
 * 10.3 Terület és térfogat mértékegységei – ELMÉLET (Tananyag fül, 6. és 8. osztály).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák!
 */
export const teruletTerfogatMertekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `A hosszúságnál megszoktuk, hogy a méter, deciméter és centiméter között $10$ a váltószám. De vajon hány kis $1\\text{ cm}^2$-es négyzet fér el egy $1\\text{ dm}^2$-es négyzetben, és hány kis $1\\text{ cm}^3$-es kocka fér el egy $1\\text{ dm}^3$-es dobozban? A 6. osztályos felvételin az egyik leggyakoribb pontvesztés épp a **$100$-as** és **$1000$-es** váltószámok eltévesztése — ebben a leckében képekben is meglátod, miért pontosan ennyi!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a terület és térfogat mértékegységei két új elemmel bővülnek: megjelennek a nagy földterületek mértékegységei (**ár, hektár, $\\text{km}^2$**), valamint a **tizedes törtes átváltások** és az **űrtartalommal ($\\text{ml}, \\text{dl}, \\text{l}, \\text{hl}$) vegyes** egyenlőségek.`,
  },

  // ── 1. Miért 100-as a terület váltószáma? (6, 8) ──────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Miért 100-as a terület váltószáma?',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Négyzetmilliméter, négyzetcentiméter, négyzetdeciméter, négyzetméter',
    body: `A terület alapegységei akkora négyzetek területei, amelyeknek az oldala $1\\text{ mm}$, $1\\text{ cm}$, $1\\text{ dm}$ vagy $1\\text{ m}$:
- $1\\text{ mm}^2$: egy $1\\text{ mm} \\times 1\\text{ mm}$-es apró négyzet területe.
- $1\\text{ cm}^2$: egy $1\\text{ cm} \\times 1\\text{ cm}$-es négyzet területe (kb. egy füzetkocka $4$-szerese).
- $1\\text{ dm}^2$: egy $1\\text{ dm} \\times 1\\text{ dm}$-es négyzet területe (kb. egy tenyérnyi felület).
- $1\\text{ m}^2$: egy $1\\text{ m} \\times 1\\text{ m}$-es négyzet területe.

Mivel egy $1\\text{ dm}$-es oldalú négyzet egyik oldalán $10\\text{ cm}$, a másik oldalán is $10\\text{ cm}$ fér el, összesen $10 \\cdot 10 = \\mathbf{100}$ darab $1\\text{ cm}^2$-es négyzetből áll:
$$1\\text{ m}^2 = 100\\text{ dm}^2, \\qquad 1\\text{ dm}^2 = 100\\text{ cm}^2, \\qquad 1\\text{ cm}^2 = 100\\text{ mm}^2.$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <AreaHundredGridFigure />,
    caption: '10 sor, soronként 10 négyzet: 1 dm² pontosan 100 cm², ezért a területnél minden szomszédos lépésnél 100 a váltószám!',
  },

  // ── 2. A terület mértékegységeinek létrája (6, 8) ─────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'A terület mértékegységeinek létrája',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AreaVolumeLadderFigure mode="area" includeHectare={false} title="A terület váltószám-létrája (m² – mm²)" />,
    caption: 'Minden szomszédos lépésnél 100-zal szorzunk jobbra és 100-zal osztunk balra.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AreaVolumeLadderFigure mode="area" includeHectare={true} title="A terület teljes váltószám-létrája (km² – mm²)" />,
    caption: 'A km², ha, a, m², dm², cm², mm² szomszédos lépései között kivétel nélkül 100 a váltószám!',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Többlépcsős terület-átváltások',
    body: `Ha két vagy három lépést ugrasz a terület-létrán, a $100$-as szorzók **összeszorzódnak** (minden lépés $+2$ nulla):

| Átváltás | Lépések száma | Váltószám | Példa |
|---|---|---|---|
| $\\text{m}^2 \\leftrightarrow \\text{dm}^2$ | $1$ lépés | $100$ | $5\\text{ m}^2 = 500\\text{ dm}^2$ |
| $\\text{m}^2 \\leftrightarrow \\text{cm}^2$ | $2$ lépés | $100 \\cdot 100 = 10\\,000$ | $3\\text{ m}^2 = 30\\,000\\text{ cm}^2$ |
| $\\text{dm}^2 \\leftrightarrow \\text{mm}^2$ | $2$ lépés | $10\\,000$ | $2\\text{ dm}^2 = 20\\,000\\text{ mm}^2$ |`,
  },

  // ── 3. Nagy területegységek: ár, hektár, km² (8 ONLY!) ───────────────────
  {
    type: 'section',
    levels: NYOLCADIK,
    title: 'Nagy területegységek: ár, hektár és négyzetkilométer',
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Ár (a), hektár (ha) és négyzetkilométer (km²)',
    body: `Nagyobb telkek, szántóföldek, erdők és országok területéhez használjuk az árt, a hektárt és a négyzetkilométert. A szép bennük, hogy pontosan illeszkednek a $100$-as létrába:
- **$1\\text{ a (ár)}$** $= 10\\text{ m} \\times 10\\text{ m} = \\mathbf{100\\text{ m}^2}$
- **$1\\text{ ha (hektár)}$** $= 100\\text{ m} \\times 100\\text{ m} = 100\\text{ a} = \\mathbf{10\\,000\\text{ m}^2}$
- **$1\\text{ km}^2$** $= 1000\\text{ m} \\times 1000\\text{ m} = 100\\text{ ha} = 10\\,000\\text{ a} = \\mathbf{1\\,000\\,000\\text{ m}^2}$`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <LandAreaScaleFigure />,
    caption: 'Az ár és a hektár pontosan kitölti a km² és az m² közötti 1 000 000-os ugrást három 100-as lépésre!',
  },

  // ── 4. Miért 1000-es a térfogat váltószáma? (6, 8) ────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Miért 1000-es a térfogat váltószáma?',
  },
  {
    type: 'definition',
    levels: FELSO,
    term: 'Köbcentiméter, köbdeciméter, köbméter',
    body: `A térfogat egységei akkora kockák térfogatai, amelyeknek az éle $1\\text{ mm}$, $1\\text{ cm}$, $1\\text{ dm}$ vagy $1\\text{ m}$.
Egy $1\\text{ dm}$ ($10\\text{ cm}$) élű kocka aljára $10 \\cdot 10 = 100$ darab $1\\text{ cm}^3$-es kiskocka fér, és pontosan $10$ ilyen réteg fér egymásra:
$$10 \\cdot 10 \\cdot 10 = \\mathbf{1000\\text{ cm}^3}.$$`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <VolumeThousandCubeFigure />,
    caption: 'Egy 1 dm élű kocka alján 10 × 10 = 100 db kiskocka van, és 10 ilyen réteg fér egymásra: 100 × 10 = 1000 cm³.',
  },

  // ── 5. A térfogat mértékegységeinek létrája (6, 8) ────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'A térfogat mértékegységeinek létrája',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'Térfogat-átváltások szomszédos egységek között',
    body: `A térfogat mértékegységeinél a három irány ($\\text{hossz} \\times \\text{szélesség} \\times \\text{magasság}$) miatt minden szomszédos lépésnél **$10 \\cdot 10 \\cdot 10 = 1000$** a váltószám:
- $1\\text{ m}^3 = 1000\\text{ dm}^3$
- $1\\text{ dm}^3 = 1000\\text{ cm}^3$
- $1\\text{ cm}^3 = 1000\\text{ mm}^3$
- Két lépésben (pl. $\\text{m}^3 \\to \\text{cm}^3$): $1000 \\cdot 1000 = \\mathbf{1\\,000\\,000}$ ($6$ nulla)!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <AreaVolumeLadderFigure mode="both" includeHectare={false} title="Terület (×100) és térfogat (×1000) létrája 6. osztályban" />,
    caption: 'Figyeld a kitevőket: a négyzetes egységeknél 2 nulla (100), a köbös egységeknél 3 nulla (1000) a váltószám!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AreaVolumeLadderFigure mode="volume" includeHectare={false} title="A térfogat váltószám-létrája (m³ – mm³)" />,
    caption: 'Térfogatnál minden szomszédos lépés 1000-es váltószámú (3 helyiérték)!',
  },

  // ── 6. A nagy híd: térfogat és űrtartalom kapcsolata (6, 8) ───────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'A nagy híd: térfogat és űrtartalom kapcsolata',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <VolumeCapacityBridgeFigure />,
    caption: 'Egy pontosan 1 dm × 1 dm × 1 dm belméretű kockadobozba színültig pontosan 1 liter víz fér!',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <VolumeCapacityBridgeFigure
        cubeLabel="1 m³ = 1000 dm³"
        jugLabel="10 hl = 1000 l"
        bottomNote="1 hl = 100 l = 100 dm³  ·  1 l = 1 dm³ = 1000 cm³  ·  1 dl = 100 cm³"
        title="Teljes híd a térfogat és az űrtartalom között"
      />
    ),
    caption: 'Minden űrtartalom-egység átírható köbös mértékegységbe: 1 l = 1 dm³, 1 ml = 1 cm³, 1 dl = 100 cm³, 1 hl = 100 dm³.',
  },
  {
    type: 'rule',
    levels: FELSO,
    title: 'A négy legfontosabb térfogat–űrtartalom egyenlőség',
    body: `Ezt a négy összefüggést feltétlenül tanuld meg kívülről — szinte minden akváriumos, medencés és tartályos feladathoz kellenek:
1. **$1\\text{ dm}^3 = 1\\text{ liter}$** (egy $10\\text{ cm}$-es kocka = egy literes tejesdoboz!)
2. **$1\\text{ cm}^3 = 1\\text{ ml}$** (mivel $1\\text{ dm}^3 = 1000\\text{ cm}^3$ és $1\\text{ l} = 1000\\text{ ml}$)
3. **$1\\text{ m}^3 = 1000\\text{ dm}^3 = 1000\\text{ liter} = 10\\text{ hl}$** (egy köbméteres tartály = ezer liter)
4. **$1\\text{ hl} = 100\\text{ liter} = 100\\text{ dm}^3$**, és **$1\\text{ dl} = 100\\text{ ml} = 100\\text{ cm}^3$**`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <VolumeCapacityMapFigure />,
    caption: 'A négy kulcs-egyenlőség egyetlen pillantással: m³, hl, dm³ és cm³ közvetlen kapcsolata a literrel és milliliterrel.',
  },

  // ── 7. Tizedes törtek és vegyes alakok (6, 8) ─────────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Tizedes törtek és vegyes alakok terület- és térfogat-átváltásban',
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Vegyes alakoknál figyelj a helyiértékek számára!',
    body: `Ha vegyes alakot írsz át kisebb egységbe, nézd meg, hány helyiérték (nulla) tartozik egy lépéshez:
- **Területnél ($100$-as lépés = $2$ helyiérték):**
  $$3\\text{ dm}^2\\; 7\\text{ cm}^2 = 300 + 7 = \\mathbf{307\\text{ cm}^2} \\quad (\\text{NEM } 37\\text{ cm}^2!).$$
- **Térfogatnál ($1000$-es lépés = $3$ helyiérték):**
  $$2\\text{ m}^3\\; 45\\text{ dm}^3 = 2000 + 45 = \\mathbf{2045\\text{ dm}^3} \\quad (\\text{NEM } 245\\text{ dm}^3!).$$`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Helyiérték-tolás négyzetes és köbös egységeknél',
    body: `- **Területnél** minden szomszédos lépésnél **$2$ helyiértékkel** toljuk a tizedesvesszőt:
  $$0{,}045\\text{ ha} = 0{,}045 \\cdot 10\\,000\\text{ m}^2 = \\mathbf{450\\text{ m}^2}, \\qquad 350\\text{ cm}^2 = \\mathbf{3{,}5\\text{ dm}^2} = \\mathbf{0{,}035\\text{ m}^2}.$$
- **Térfogatnál** minden szomszédos lépésnél **$3$ helyiértékkel** toljuk a tizedesvesszőt:
  $$1{,}4\\text{ m}^3 = 1{,}4 \\cdot 1000\\text{ dm}^3 = \\mathbf{1400\\text{ dm}^3}, \\qquad 85\\text{ cm}^3 = \\mathbf{0{,}085\\text{ dm}^3}.$$
- **Vegyes alak tizedesként:** $3\\text{ dm}^2\\; 7\\text{ cm}^2 = 3{,}07\\text{ dm}^2$; $2\\text{ m}^3\\; 45\\text{ dm}^3 = 2{,}045\\text{ m}^3$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <AreaHundredGridFigure sideLabel="1 dm = 10 cm" totalLabel="1 cm² = 0,01 dm²" title="Területnél 2 tizedesjegy egy lépés (0,01)" />,
    caption: 'Egyetlen 1 cm²-es kis négyzet az 1 dm²-nek pontosan a századrésze (0,01 dm²).',
  },

  // ── 8. Összehasonlítás és hiányzó mérőszámos egyenlőségek (6, 8) ──────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Összehasonlítás és hiányzó mérőszámos egyenlőségek',
  },
  {
    type: 'tip',
    levels: FELSO,
    title: 'Hogyan oldd meg hibátlanul az összehasonlító és egyenlőséges feladatokat?',
    body: `Ha egy feladatban keverednek a mértékegységek (pl. $\\text{m}^2$ és $\\text{cm}^2$, vagy $\\text{dm}^3$, $\\text{l}$ és $\\text{ml}$):
1. **Mindig válts közös (lehetőleg a legkisebb) mértékegységre!**
2. Ha térfogat és űrtartalom keveredik, válassz egy „közös nyelvet”: nagy mennyiségeknél a **liter ($= \\text{dm}^3$)**, kicsiknél a **milliliter ($= \\text{cm}^3$)** a legkényelmesebb!
3. Például: $1\\text{ dm}^3\\; 250\\text{ cm}^3 - 450\\text{ ml} = 1250\\text{ ml} - 450\\text{ ml} = \\mathbf{800\\text{ ml}} = \\mathbf{800\\text{ cm}^3}$.`,
  },

  // ── 9. Tipikus csapdák és ellenőrzés (6, 8) ───────────────────────────────
  {
    type: 'section',
    levels: FELSO,
    title: 'Tipikus csapdák: 10, 100 és 1000 keverése és ellenőrzés',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <DimensionExponentComparisonFigure />,
    caption: 'A legfontosabb szabály egy ábrán: 1D → 10, 2D → 100, 3D → 1000!',
  },
  {
    type: 'mistake',
    levels: FELSO,
    title: '10-es váltószámmal számol területnél vagy térfogatnál',
    wrong: `„$3\\text{ dm}^2 = 30\\text{ cm}^2$, és $2\\text{ m}^3 = 200\\text{ dm}^3$.”`,
    why: `A $10$-es váltószám csak a hosszúságra ($\\text{m–dm–cm}$) igaz! Területnél két irányban ($10 \\cdot 10 = 100$), térfogatnál három irányban ($10 \\cdot 10 \\cdot 10 = 1000$) növekszik az egység.`,
    right: `$3\\text{ dm}^2 = 3 \\cdot 100 = \\mathbf{300\\text{ cm}^2}$, és $2\\text{ m}^3 = 2 \\cdot 1000 = \\mathbf{2000\\text{ dm}^3}$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri az 1 dl és az 1 cm³ kapcsolatát',
    wrong: `„Mivel $1\\text{ l} = 1\\text{ dm}^3$, ezért $1\\text{ dl} = 1\\text{ cm}^3$.”`,
    why: `A liternek a **tizedrésze** a deciliter ($1\\text{ l} = 10\\text{ dl}$), míg a $\\text{dm}^3$-nek az **ezredrésze** a $\\text{cm}^3$ ($1\\text{ dm}^3 = 1000\\text{ cm}^3$)!`,
    right: `$1\\text{ l} = 1000\\text{ cm}^3$, ezért $1\\text{ dl} = 1000 : 10 = \\mathbf{100\\text{ cm}^3}$, és $1\\text{ ml} = 1\\text{ cm}^3$.`,
  },

  // ── Összefoglalók ──────────────────────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ────────────────────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Hány $\\text{cm}^2$ pontosan $4\\text{ dm}^2$?`,
        levels: HATODIK,
        options: ['$40\\text{ cm}^2$', '$400\\text{ cm}^2$', '$4000\\text{ cm}^2$'],
        correct: 1,
        feedback: `Területnél a váltószám $100$: $4\\text{ dm}^2 = 4 \\cdot 100 = \\mathbf{400\\text{ cm}^2}$.`,
      },
      {
        question: `Hány liter víz fér el egy pontosan $2\\text{ m}^3$-es tartályban?`,
        levels: HATODIK,
        options: ['$20\\text{ liter}$', '$200\\text{ liter}$', '$2000\\text{ liter}$'],
        correct: 2,
        feedback: `$2\\text{ m}^3 = 2000\\text{ dm}^3$, és mivel $1\\text{ dm}^3 = 1\\text{ liter}$, ezért $\\mathbf{2000\\text{ liter}}$.`,
      },
      {
        question: `Hány $\\text{cm}^2$ pontosan $5\\text{ dm}^2\\; 6\\text{ cm}^2$?`,
        levels: HATODIK,
        options: ['$56\\text{ cm}^2$', '$506\\text{ cm}^2$', '$560\\text{ cm}^2$'],
        correct: 1,
        feedback: `$5\\text{ dm}^2 = 500\\text{ cm}^2$, plusz $6\\text{ cm}^2 = \\mathbf{506\\text{ cm}^2}$.`,
      },
      {
        question: `Hány $\\text{ml}$ víz fér el egy $450\\text{ cm}^3$-es edényben?`,
        levels: HATODIK,
        options: ['$45\\text{ ml}$', '$450\\text{ ml}$', '$4500\\text{ ml}$'],
        correct: 1,
        feedback: `Mivel $1\\text{ cm}^3 = 1\\text{ ml}$, a $450\\text{ cm}^3$ pontosan $\\mathbf{450\\text{ ml}}$.`,
      },
      {
        question: `Hány négyzetméter $0{,}25\\text{ ha}$?`,
        levels: NYOLCADIK,
        options: ['$250\\text{ m}^2$', '$2500\\text{ m}^2$', '$25\\,000\\text{ m}^2$'],
        correct: 1,
        feedback: `$1\\text{ ha} = 10\\,000\\text{ m}^2$, így $0{,}25 \\cdot 10\\,000 = \\mathbf{2500\\text{ m}^2}$.`,
      },
      {
        question: `Hány $\\text{cm}^3$ térfogatú $3{,}5\\text{ dl}$ narancslé?`,
        levels: NYOLCADIK,
        options: ['$3{,}5\\text{ cm}^3$', '$35\\text{ cm}^3$', '$350\\text{ cm}^3$'],
        correct: 2,
        feedback: `$3{,}5\\text{ dl} = 350\\text{ ml}$, és mivel $1\\text{ ml} = 1\\text{ cm}^3$, a válasz $\\mathbf{350\\text{ cm}^3}$.`,
      },
      {
        question: `Hány hektoliter víz fér egy $1{,}8\\text{ m}^3$-es medencébe?`,
        levels: NYOLCADIK,
        options: ['$18\\text{ hl}$', '$180\\text{ hl}$', '$1800\\text{ hl}$'],
        correct: 0,
        feedback: `$1\\text{ m}^3 = 1000\\text{ l} = 10\\text{ hl}$, tehát $1{,}8\\text{ m}^3 = 1{,}8 \\cdot 10 = \\mathbf{18\\text{ hl}}$.`,
      },
      {
        question: `Hány hektár $0{,}04\\text{ km}^2$?`,
        levels: NYOLCADIK,
        options: ['$0{,}4\\text{ ha}$', '$4\\text{ ha}$', '$40\\text{ ha}$'],
        correct: 1,
        feedback: `$1\\text{ km}^2 = 100\\text{ ha}$, ezért $0{,}04 \\cdot 100 = \\mathbf{4\\text{ ha}}$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a terület-, térfogat- és akváriumtöltős mintapéldákat!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a hektáros, tizedes törtes és űrtartalommal vegyes felvételi feladatokat!`,
  },
];
