import type { ExamType, LessonBlock } from '../../../types';
import {
  DistanceTimeGraph,
  MeetingCatchUpDiagram,
  SvtTriangleDiagram,
  UnitConversionCard,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Alapképletek:** $s = v \\cdot t$ (út), $v = \\frac{s}{t}$ (sebesség), $t = \\frac{s}{v}$ (idő) — az $s$–$v$–$t$ háromszögből bármelyik könnyen leolvasható.`,
  `**Egységes mértékegység:** számolás előtt mindig váltsd át az adatokat azonos rendszerbe (pl. $\\text{km/h}$-hoz **órába**, $\\text{m/s}$-hoz **másodpercbe**)!`,
  `**Percből órába:** oszd el a perceket $60$-nal ($15\\text{ perc} = \\frac{1}{4}\\text{ óra}$, $30\\text{ perc} = 0{,}5\\text{ óra}$, $45\\text{ perc} = 0{,}75\\text{ óra}$). Az $1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$, és **nem** $1{,}3\\text{ óra}$!`,
  `**Sebességváltás:** $\\text{km/h} \\xrightarrow{: 3{,}6} \\text{m/s}$ és $\\text{m/s} \\xrightarrow{\\cdot 3{,}6} \\text{km/h}$.`,
  `**Szembehaladás:** ha két test egyszerre indul egymással szemben, sebességeik összeadódnak: $(v_1 + v_2) \\cdot t = d$.`,
];

const SUMMARY_NYOLCADIK = [
  `**Alapösszefüggés és egységváltás:** $s = v \\cdot t$; $\\text{km/h} \\leftrightarrow \\text{m/s}$ váltószáma a $3{,}6$, és $a\\text{ óra } b\\text{ perc} = a + \\frac{b}{60}\\text{ óra}$.`,
  `**Találkozás (szembehaladás):** egyidejű indulásnál $(v_1 + v_2)t = d$; eltérő indulásnál előbb számold ki a korábban induló **előnyét**, majd vonj le az egész távból (vagy írj egyenletet a két eltérő időre)!`,
  `**Utolérés (azonos irány):** a gyorsabb test óránként $(v_{\\text{gyors}} - v_{\\text{lassú}})$ távolságot dolgoz le a $\\Delta s_0$ előnyből: $(v_{\\text{gyors}} - v_{\\text{lassú}}) \\cdot t = \\Delta s_0$.`,
  `**Átlagsebesség:** mindig $v_{\\text{átlag}} = \\frac{s_{\\text{összes}}}{t_{\\text{összes}}}$! Egyenlő útszakaszokon (pl. oda-vissza úton) **nem** a két sebesség számtani közepe.`,
  `**Idő–út grafikon:** a meredekség adja a sebességet ($v = \\frac{\\Delta s}{\\Delta t}$), a vízszintes szakasz pihenőt ($v = 0$) jelent, két görbe metszéspontja pedig a találkozást vagy utolérést.`,
];

/**
 * 4.8 Mozgásos feladatok (út, idő, sebesség) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const mozgasTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Hány kilométert tesz meg egy kerékpáros másfél óra alatt? Mennyi idő alatt ér be a vonat két város között, és hol találkozik két egymással szemben induló túrázó? A **mozgásos feladatok** a 6. osztályos felvételi leggyakoribb gyakorlati szöveges feladatai közé tartoznak. A siker titka három dolog: a biztos $s = v \\cdot t$ kapcsolat, a pontos **mértékegység-átváltás** (különösen az óra–perc csapda elkerülése!), valamint egy gyors vázlatrajz.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a mozgásos feladatok két formában is előkerülnek: szöveges egyenletfelírásos feladatként (**találkozás eltérő indulással, utolérés, átlagsebesség**), valamint **idő–út grafikon** leolvasásaként (gyakran a 4. feladatban). Ha tisztán kezeled a relatív sebességeket, nem kevered össze az átlagsebességet a számtani középpel, és pontosan váltod az időegységeket, biztos pontokat gyűjthetsz.`,
  },

  // ── 1. Az út, a sebesség és az idő kapcsolata ────────────────
  { type: 'section', title: 'Az út, a sebesség és az idő kapcsolata' },
  {
    type: 'definition',
    term: 'Egyenletes mozgás és sebesség',
    body: `Egy test **egyenletesen mozog**, ha egyenlő időközök alatt mindig ugyanakkora utat tesz meg (vagyis a sebessége állandó).
- A **megtett út ($s$)** megmutatja, mekkora távolságot tett meg a test (pl. $\\text{km}$, $\\text{m}$).
- A **sebesség ($v$)** az egységnyi idő alatt megtett út (pl. $\\text{km/h}$ vagy $\\text{m/s}$). Ha egy autó sebessége $60\\text{ km/h}$, akkor minden egyes órában $60\\text{ km}$-t halad.
- Az **időtartam ($t$)** a mozgás teljes ideje (pl. $\\text{óra}$, $\\text{perc}$, $\\text{s}$).`,
  },
  {
    type: 'rule',
    title: 'A három alapösszefüggés és az s–v–t háromszög',
    body: `Az út, a sebesség és az idő között három, egymásból közvetlenül adódó képlet él:

$$
s = v \\cdot t \\qquad\\qquad v = \\frac{s}{t} \\qquad\\qquad t = \\frac{s}{v}
$$

A **háromszög-módszerrel** soha nem kevered el, mikor kell szorozni és mikor osztani: **takard le** a háromszögben azt a betűt, amelyet keresel!
- Ha az **$s$**-t keresed: alul a $v$ és a $t$ egymás mellett van $\\implies s = v \\cdot t$.
- Ha a **$v$**-t keresed: az $s$ van felül, alatta a $t \\implies v = \\frac{s}{t}$.
- Ha a **$t$**-t keresed: az $s$ van felül, alatta a $v \\implies t = \\frac{s}{v}$.`,
  },
  {
    type: 'figure',
    figure: <SvtTriangleDiagram caption="s = v · t,  v = s / t,  t = s / v" />,
    caption: 'Az s–v–t háromszög egy pillantással megmutatja a helyes műveletet.',
  },
  {
    type: 'tip',
    title: 'Gyors józanész-próba minden számolás után',
    body: `Kérdezd meg magadtól az eredmény láttán: *„Lehetséges ez a valóságban?”* Egy gyalogos sebessége $4\\text{–}6\\text{ km/h}$, egy kerékpárosé $15\\text{–}25\\text{ km/h}$, egy autóé $50\\text{–}130\\text{ km/h}$, egy vonaté $80\\text{–}160\\text{ km/h}$. Ha egy gyalogosra $120\\text{ km/h}$ jött ki, biztosan fordítva osztottál vagy elrontottad a mértékegységet!`,
  },

  // ── 2. Mértékegységek átváltása ─────────────────────────────
  { type: 'section', title: 'Mértékegységek átváltása' },
  {
    type: 'text',
    body: `A mozgásos feladatok hibáinak több mint fele nem a képletből, hanem a **különböző mértékegységekből** fakad. Soha nem szabad például $\\text{km/h}$-t közvetlenül $\\text{perccel}$ vagy $\\text{méterrel}$ szorozni! Először mindig **egységesíts**:
- Ha a sebesség $\\text{km/h}$-ban van, az út legyen $\\text{km}$-ben, az idő pedig **órában**.
- Ha a sebesség $\\text{m/s}$-ban van, az út legyen $\\text{m}$-ben, az idő pedig **másodpercben**.`,
  },
  {
    type: 'rule',
    title: 'Sebesség átváltása: a 3,6-os szabály',
    body: `Mivel $1\\text{ km} = 1000\\text{ m}$ és $1\\text{ óra} = 3600\\text{ s}$:

$$
1\\text{ km/h} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{1}{3{,}6}\\text{ m/s}
$$

Ezért:
- **$\\text{km/h} \\to \\text{m/s}$:** osztunk $3{,}6$-tal (pl. $72\\text{ km/h} = 72 : 3{,}6 = 20\\text{ m/s}$).
- **$\\text{m/s} \\to \\text{km/h}$:** szorzunk $3{,}6$-tal (pl. $15\\text{ m/s} = 15 \\cdot 3{,}6 = 54\\text{ km/h}$).

| Sebesség ($\\text{km/h}$) | Sebesség ($\\text{m/s}$) | Sebesség ($\\text{m/perc}$) |
|---|---|---|
| $18\\text{ km/h}$ | $5\\text{ m/s}$ | $300\\text{ m/perc}$ |
| $36\\text{ km/h}$ | $10\\text{ m/s}$ | $600\\text{ m/perc}$ |
| $54\\text{ km/h}$ | $15\\text{ m/s}$ | $900\\text{ m/perc}$ |
| $72\\text{ km/h}$ | $20\\text{ m/s}$ | $1200\\text{ m/perc}$ |
| $90\\text{ km/h}$ | $25\\text{ m/s}$ | $1500\\text{ m/perc}$ |
| $108\\text{ km/h}$ | $30\\text{ m/s}$ | $1800\\text{ m/perc}$ |`,
  },
  {
    type: 'rule',
    title: 'Idő átváltása órába (a 60-nal való osztás)',
    body: `Egy óra **$60$ perc**, nem $100$ perc! Ezért a perceket mindig **$60$-nal osztva** írjuk át órába (gyakran egyszerűbb **közönséges törtként** meghagyni, mert szép számokkal egyszerűsödik!):
- $10\\text{ perc} = \\frac{10}{60} = \\frac{1}{6}\\text{ óra}$
- $12\\text{ perc} = \\frac{12}{60} = \\frac{1}{5} = 0{,}2\\text{ óra}$
- $15\\text{ perc} = \\frac{15}{60} = \\frac{1}{4} = 0{,}25\\text{ óra}$
- $20\\text{ perc} = \\frac{20}{60} = \\frac{1}{3}\\text{ óra}$ *(törtként hagyd, ne kerekítsd $0{,}33$-ra!)*
- $30\\text{ perc} = \\frac{30}{60} = \\frac{1}{2} = 0{,}5\\text{ óra}$
- $45\\text{ perc} = \\frac{45}{60} = \\frac{3}{4} = 0{,}75\\text{ óra}$

*Fordítva (órából percbe):* a tört- vagy tizedesórát megszorozzuk $60$-nal! Például $0{,}4\\text{ óra} = 0{,}4 \\cdot 60 = 24\\text{ perc}$, vagy $\\frac{5}{12}\\text{ óra} = \\frac{5}{12} \\cdot 60 = 25\\text{ perc}$.`,
  },
  {
    type: 'figure',
    figure: <UnitConversionCard />,
    caption: 'A leggyakrabban használt sebesség- és időátváltások egy lapon.',
  },
  {
    type: 'mistake',
    title: 'Az 1 óra 30 perc nem 1,3 óra!',
    wrong: `„Egy vonat $1\\text{ óra } 30\\text{ perc}$ alatt ért oda $80\\text{ km/h}$-val, ezért az út $80 \\cdot 1{,}3 = 104\\text{ km}$.”`,
    why: `A tizedesvessző utáni számjegy **tizedórát** ($6\\text{ percet}$) jelent, nem percet! Mivel $1\\text{ óra} = 60\\text{ perc}$, a $30\\text{ perc}$ az órának a **fele**, vagyis $0{,}5\\text{ óra}$ (nem $0{,}3$).`,
    right: `$1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$, így a megtett út $80 \\cdot 1{,}5 = 120\\text{ km}$. (Hasonlóan: $2\\text{ óra } 15\\text{ perc} = 2{,}25\\text{ óra}$, $1\\text{ óra } 20\\text{ perc} = 1\\frac{1}{3} = \\frac{4}{3}\\text{ óra}$.)`,
  },

  // ── 3. Szemből haladás és találkozás ─────────────────────────
  { type: 'section', title: 'Szemből haladás és találkozás' },
  {
    type: 'text',
    body: `Két kerékpáros vagy autó két, egymástól $d$ távolságra lévő településről **egymással szemben** indul el. Ilyenkor mindketten ugyanazon az úton haladnak, és a találkozás pillanatáig **együtt** pontosan a teljes $d$ távolságot teszik meg:

$$
s_1 + s_2 = d
$$`,
  },
  {
    type: 'rule',
    title: 'Egyidejű indulás: a közeledési sebesség',
    body: `Ha a két test **ugyanabban az időpontban** indul, akkor a találkozásig pontosan ugyanannyi $t$ ideig mozognak. Így:

$$
v_1 \\cdot t + v_2 \\cdot t = d \\quad\\implies\\quad (v_1 + v_2) \\cdot t = d \\quad\\implies\\quad t = \\frac{d}{v_1 + v_2}
$$

Értelmezzük szavakkal is: 1 óra alatt az egyik $v_1$-et, a másik $v_2$-t tesz meg szembe haladva, vagyis **együtt** óránként $(v_1 + v_2)$ távolsággal közelednek egymáshoz!`,
  },
  {
    type: 'figure',
    figure: (
      <MeetingCatchUpDiagram
        mode="meeting"
        leftName="A"
        rightName="B"
        leftSpeed="60 km/h"
        rightSpeed="40 km/h"
        totalDistanceLabel="d = 250 km"
        meetLabel="Találkozás (t = 2,5 óra)"
        caption="1 óra alatt 60 + 40 = 100 km-rel közelednek"
      />
    ),
    caption: 'Szembehaladásnál a két sebesség összege adja a közeledési sebességet.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Eltérő idejű indulás: először számold az előnyt!',
    body: `A 8. osztályos felvételin gyakran az egyik jármű **korábban indul** (például $1$ órával vagy $30$ perccel előbb). Ilyenkor két biztos módszer közül választhatsz:

1. **Szakaszos módszer (nagyon gyors):** Számold ki, mekkora utat tesz meg a korábban induló, amíg a másik még el sem indult: $s_{\\text{előny}} = v_1 \\cdot \\Delta t$. Vond le ezt a teljes $d$ távolságból! A maradék $d - s_{\\text{előny}}$ távon már **egyszerre** haladnak szembe: $t_{\\text{közös}} = \\frac{d - s_{\\text{előny}}}{v_1 + v_2}$.
2. **Egyenlettel:** Legyen $t$ a *második* jármű utazási ideje (óra). Ekkor az első jármű $(t + \\Delta t)$ ideig halad, így:
$$
v_1 \\cdot (t + \\Delta t) + v_2 \\cdot t = d
$$`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Eltérő indulásnál nem ugyanaz az utazási idő!',
    wrong: `„Anna $8{:}00$-kor indul $6\\text{ km/h}$-val, Béla $8{:}30$-kor $4\\text{ km/h}$-val szemben a $23\\text{ km}$-es távon, tehát $23 : (6 + 4) = 2{,}3\\text{ óra}$ múlva találkoznak.”`,
    why: `Az első fél órában csak Anna ment ($6 \\cdot 0{,}5 = 3\\text{ km}$), Béla még nem mozgott! A közös közeledés csak $8{:}30$-kor kezdődik a maradék $23 - 3 = 20\\text{ km}$-en.`,
    right: `$8{:}30$-tól a közös idő $20 : (6 + 4) = 2\\text{ óra}$, tehát $10{:}30$-kor találkoznak. (Ellenőrzés: Anna $2{,}5\\text{ óra}$ alatt $15\\text{ km}$-t, Béla $2\\text{ óra}$ alatt $8\\text{ km}$-t megy; $15 + 8 = 23\\text{ km}$.)`,
  },

  // ── 4. Többszakaszos mozgás és oda-vissza út ─────────────────
  { type: 'section', title: 'Többszakaszos mozgás és oda-vissza út' },
  {
    type: 'rule',
    title: 'Szakaszokra bontás és közbülső pihenő',
    body: `Sok feladatban az út több különböző sebességű részből áll, vagy az utazó megáll pihenni útközben. Ilyenkor ne próbálj egyetlen képlettel számolni:
1. Készíts rövid **táblázatot vagy vázlatot** a szakaszokról ($s_1, v_1, t_1$; pihenő $t_{\\text{pihenő}}$; $s_2, v_2, t_2$)!
2. Minden szakaszra számold ki a hiányzó adatot a három alapösszefüggéssel!
3. A teljes utazási időbe a **pihenőidő is beleszámít**: $t_{\\text{összes}} = t_1 + t_{\\text{pihenő}} + t_2$.`,
  },
  {
    type: 'tip',
    title: 'Érkezési és indulási időpont kiszámítása',
    body: `Ha a feladat azt kérdezi, **hány óra hány perckor** ér célba vagy találkozik két utazó, a kiszámított $t$ időtartamot előbb alakítsd **óra és perc** alakra (pl. $2{,}25\\text{ óra} = 2\\text{ óra } 15\\text{ perc}$), és csak utána add hozzá az indulás időpontjához!`,
  },

  // ── 5. Utolérés és azonos irányú mozgás (8. osztály) ────────
  { type: 'section', title: 'Utolérés és azonos irányú mozgás', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Mi történik, ha két jármű **ugyanabból a városból (vagy egymás mögül), ugyanabba az irányba** halad, és a hátsó gyorsabb az elsőnél? A gyorsabb fokozatosan ledolgozza a köztük lévő $\\Delta s_0$ távolságot, míg végül **utoléri** a lassabbat.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Utolérési egyenlet és távolodási sebesség',
    body: `Ha a lassabb test $\\Delta s_0$ előnnyel indul (vagy $\\Delta t$ idővel korábban indult, így $\\Delta s_0 = v_{\\text{lassú}} \\cdot \\Delta t$ előnyre tett szert):
- A gyorsabb óránként $(v_{\\text{gyors}} - v_{\\text{lassú}})$ távolsággal csökkenti a lemaradását.
- Az utolérésig eltelt közös idő ($t$):

$$
(v_{\\text{gyors}} - v_{\\text{lassú}}) \\cdot t = \\Delta s_0 \\qquad\\iff\\qquad v_{\\text{gyors}} \\cdot t = \\Delta s_0 + v_{\\text{lassú}} \\cdot t
$$

*Megjegyzés:* ha két jármű ugyanarról a helyről **ellentétes** irányba indul el, akkor a köztük lévő távolság óránként $(v_1 + v_2)$-vel nő!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <MeetingCatchUpDiagram
        mode="catchup"
        leftName="B"
        rightName="A"
        leftSpeed="80 km/h"
        rightSpeed="50 km/h"
        gapLabel="Δs₀ = 60 km"
        meetLabel="Utolérés: 2 óra"
        caption="B óránként 80 − 50 = 30 km-t dolgoz le"
      />
    ),
    caption: 'Utolérésnél a sebességek különbségével számolunk, hiszen a lassabb is halad előre.',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összeadás kivonás helyett utolérésnél',
    wrong: `„Egy $60\\text{ km}$-rel hátrébb induló motoros $80\\text{ km/h}$-val üldözi az $50\\text{ km/h}$-s autót: $60 : (80 + 50)$ óra alatt éri utol.”`,
    why: `A két jármű **ugyanabba az irányba** halad! Amíg a motoros $80\\text{ km}$-t megy előre, addig az autó is elmegy $50\\text{ km}$-t ugyanabba az irányba, tehát nem $130\\text{ km}$-rel, hanem csak $80 - 50 = 30\\text{ km}$-rel kerül közelebb óránként.`,
    right: `Azonos irányú utolérésnél **kivonjuk** a sebességeket: $t = \\frac{60}{80 - 50} = \\frac{60}{30} = 2\\text{ óra}$.`,
  },

  // ── 6. Átlagsebesség (8. osztály) ───────────────────────────
  { type: 'section', title: 'Átlagsebesség', levels: NYOLCADIK },
  {
    type: 'definition',
    term: 'Átlagsebesség',
    levels: NYOLCADIK,
    body: `Ha egy test többféle sebességgel halad (vagy pihen is közben), az egész útra jellemző **átlagsebesség** mindig a teljes megtett út és a teljes eltelt idő hányadosa:

$$
v_{\\text{átlag}} = \\frac{s_{\\text{összes}}}{t_{\\text{összes}}}
$$`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Mikor számtani közép és mikor nem?',
    body: `Nagyon fontos különbséget tenni két helyzet között:

| Helyzet | Példa | Helyes átlagsebesség | Számtani közép? |
|---|---|---|---|
| **Egyenlő idők** | $1$ órán át $40\\text{ km/h}$, majd $1$ órán át $60\\text{ km/h}$ | $\\frac{40 + 60}{2} = 50\\text{ km/h}$ | **Igen** |
| **Egyenlő utak** | $60\\text{ km}$ oda $40\\text{ km/h}$-val, $60\\text{ km}$ vissza $60\\text{ km/h}$-val | $\\frac{120}{1{,}5 + 1} = \\frac{120}{2{,}5} = 48\\text{ km/h}$ | **NEM!** |

Miért kisebb $48$ az $50$-nél? Mert a lassabb ($40\\text{ km/h}$-s) szakaszon **több időt** ($1{,}5\\text{ órát}$) töltöttünk, mint a gyorsabb szakaszon ($1\\text{ órát}$)! Ha nincs megadva az út hossza, nyugodtan vegyél fel egy könnyen osztható próbatávot (pl. $s = 120\\text{ km}$), vagy számolj betűvel ($s$ kiesik az osztásnál)!`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A két sebesség számtani közepe oda-vissza úton',
    wrong: `„Ha felfelé a hegyre $3\\text{ km/h}$-val, lefelé $6\\text{ km/h}$-val megyünk ugyanazon az úton, az átlagsebesség $\\frac{3 + 6}{2} = 4{,}5\\text{ km/h}$.”`,
    why: `Felfelé kétszer annyi ideig gyalogolsz, mint lefelé! Legyen a táv $6\\text{ km}$: felfelé $6 : 3 = 2\\text{ óra}$, lefelé $6 : 6 = 1\\text{ óra}$.`,
    right: `Összes út $6 + 6 = 12\\text{ km}$, összes idő $2 + 1 = 3\\text{ óra}$, tehát $v_{\\text{átlag}} = \\frac{12}{3} = 4\\text{ km/h}$!`,
  },

  // ── 7. Idő–út grafikon leolvasása (8. osztály) ──────────────
  { type: 'section', title: 'Idő–út grafikon leolvasása', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin szinte minden évben van grafikonleolvasásos feladat (gyakran a 4. feladat). Az **idő–út grafikon** vízszintes tengelyén az **idő ($t$)**, a függőleges tengelyén pedig a **megtett út** vagy a **kiindulóponttól mért távolság ($s$)** látható.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A grafikon négy kulcsjele',
    body: `1. **Felfelé dőlő egyenes szakasz:** egyenletes haladás. Minél **meredekebb** az egyenes, annál **nagyobb a sebesség**: $v = \\frac{\\Delta s}{\\Delta t} = \\frac{s_{\\text{vég}} - s_{\\text{kezd}}}{t_{\\text{vég}} - t_{\\text{kezd}}}$.
2. **Vízszintes szakasz:** a távolság nem változik az idő múlásával $\\implies$ a test **áll / pihen** ($v = 0$).
3. **Lefelé dőlő szakasz:** a test **visszafelé** halad a kiindulópont felé (ilyenkor a tengely felirata *„kiindulóponttól mért távolság”*; ha a tengely az *„összes megtett út”*, az sosem csökken!).
4. **Két grafikon metszéspontja:** ebben az időpontban mindkét test ugyanott tartózkodik — tehát ekkor **találkoznak** vagy **érik utol** egymást!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <DistanceTimeGraph
        series={[
          {
            label: 'Túrázó',
            points: [
              { t: 0, s: 0 },
              { t: 2, s: 10 },
              { t: 3, s: 10 },
              { t: 4, s: 18 },
            ],
          },
        ]}
        tMax={4}
        sMax={20}
        tStep={1}
        sStep={5}
        annotations={[
          { t: 1, s: 5, text: '5 km/h', dx: -26, dy: -8 },
          { t: 2.5, s: 10, text: 'Pihenő (v = 0)', dy: -10 },
          { t: 3.5, s: 14, text: '8 km/h', dx: -28, dy: -8 },
        ]}
        caption="1. szakasz: 5 km/h | 2–3 óra: pihenő | 3–4 óra: 8 km/h"
      />
    ),
    caption: 'A grafikon meredeksége közvetlenül mutatja, melyik szakaszon haladt gyorsabban a túrázó.',
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Hány óra a **$45\\text{ perc}$**?`,
        options: ['$0{,}45\\text{ óra}$', '$0{,}75\\text{ óra}$', '$0{,}6\\text{ óra}$'],
        correct: 1,
        feedback: `Mivel $1\\text{ óra} = 60\\text{ perc}$, ezért $45\\text{ perc} = \\frac{45}{60} = \\frac{3}{4} = 0{,}75\\text{ óra}$.`,
      },
      {
        question: `Mekkora sebesség felel meg **$72\\text{ km/h}$**-nak $\\text{m/s}$-ban?`,
        options: ['$12\\text{ m/s}$', '$20\\text{ m/s}$', '$25\\text{ m/s}$'],
        correct: 1,
        feedback: `$\\text{km/h}$-ról $\\text{m/s}$-ra $3{,}6$-tal osztunk: $72 : 3{,}6 = 20\\text{ m/s}$.`,
      },
      {
        question: `Két kerékpáros $90\\text{ km}$ távolságból egyszerre indul el egymással szemben $16\\text{ km/h}$ és $14\\text{ km/h}$ sebességgel. Hány óra múlva találkoznak?`,
        options: ['$2\\text{ óra}$', '$3\\text{ óra}$', '$4{,}5\\text{ óra}$'],
        correct: 1,
        feedback: `Szembehaladásnál a sebességek összeadódnak: $16 + 14 = 30\\text{ km/h}$. Így $t = \\frac{90}{30} = 3\\text{ óra}$.`,
      },
      {
        question: `Egy autó $80\\text{ km/h}$ sebességgel **$2\\text{ óra } 15\\text{ percet}$** halad. Hány kilométert tesz meg?`,
        levels: HATODIK,
        options: ['$172\\text{ km}$', '$180\\text{ km}$', '$190\\text{ km}$'],
        correct: 1,
        feedback: `$2\\text{ óra } 15\\text{ perc} = 2{,}25\\text{ óra}$ (mert $15\\text{ perc} = \\frac{1}{4}\\text{ óra}$). A megtett út: $80 \\cdot 2{,}25 = 160 + 20 = 180\\text{ km}$.`,
      },
      {
        question: `Egy autó $30\\text{ km}$-rel van egy gyorsabb autó előtt. A hátsó autó $95\\text{ km/h}$-val, az első $80\\text{ km/h}$-val halad ugyanabba az irányba. Mennyi idő alatt éri utol a hátsó az elsőt?`,
        levels: NYOLCADIK,
        options: ['$1\\text{ óra}$', '$2\\text{ óra}$', '$3\\text{ óra}$'],
        correct: 1,
        feedback: `Azonos iránynál a sebességek különbségével osztunk: $t = \\frac{30}{95 - 80} = \\frac{30}{15} = 2\\text{ óra}$.`,
      },
      {
        question: `Egy kerékpáros A-ból B-be $20\\text{ km/h}$-val, majd ugyanazon az úton vissza B-ből A-ba $30\\text{ km/h}$-val teker. Mennyi az egész útra számított **átlagsebessége**?`,
        levels: NYOLCADIK,
        options: ['$25\\text{ km/h}$', '$24\\text{ km/h}$', '$26\\text{ km/h}$'],
        correct: 1,
        feedback: `Vegyünk például $60\\text{ km}$ távot egyik irányba: oda $60 : 20 = 3\\text{ óra}$, vissza $60 : 30 = 2\\text{ óra}$. Összes út $120\\text{ km}$, összes idő $5\\text{ óra}$, tehát $v_{\\text{átlag}} = \\frac{120}{5} = 24\\text{ km/h}$.`,
      },
      {
        question: `Mit jelent egy idő–út grafikonon a **vízszintes** szakasz?`,
        levels: NYOLCADIK,
        options: ['A test állandó, nagy sebességgel halad', 'A test áll (pihen, $v = 0$)', 'A test visszafelé indul'],
        correct: 1,
        feedback: `A vízszintes szakaszon az idő múlásával a megtett távolság nem változik, tehát a test áll ($v = 0$).`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott példák az átváltásoktól és az egyszerű út–idő számításoktól a találkozáson, utolérésen és átlagsebességen át az idő–út grafikonos felvételi feladatokig.`,
  },
];
