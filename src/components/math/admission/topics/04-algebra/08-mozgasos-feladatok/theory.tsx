import type { ExamType, LessonBlock } from '../../../types';
import {
  DistanceTimeGraph,
  GapSnapshots,
  HourlyStepsBar,
  MeetingCatchUpDiagram,
  MotionPlanTable,
  RoundTripSketch,
  SegmentTimeline,
  SvtTriangleDiagram,
  UnitConversionCard,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Alapképletek:** $s = v \\cdot t$ (út), $v = \\frac{s}{t}$ (sebesség), $t = \\frac{s}{v}$ (idő); az $s$–$v$–$t$ háromszögből bármelyik könnyen leolvasható.`,
  `**Egységes mértékegység:** számolás előtt mindig váltsd át az adatokat azonos rendszerbe (pl. $\\text{km/h}$-hoz **órába**, $\\text{m/s}$-hoz **másodpercbe**)!`,
  `**Percből órába:** oszd el a perceket $60$-nal ($15\\text{ perc} = \\frac{1}{4}\\text{ óra}$, $30\\text{ perc} = 0{,}5\\text{ óra}$, $45\\text{ perc} = 0{,}75\\text{ óra}$). Az $1\\text{ óra } 30\\text{ perc} = 1{,}5\\text{ óra}$, és **nem** $1{,}3\\text{ óra}$!`,
  `**Sebességváltás:** $\\text{km/h} \\xrightarrow{: 3{,}6} \\text{m/s}$ és $\\text{m/s} \\xrightarrow{\\cdot 3{,}6} \\text{km/h}$.`,
  `**Szembehaladás:** ha két test egyszerre indul egymással szemben, sebességeik összeadódnak: $(v_1 + v_2) \\cdot t = d$.`,
  `**Utolérés:** ha egy irányba mennek, a távolság a sebességek **különbségével** fogy óránként: az utolérés ideje $\\text{előny} : (v_{\\text{gyors}} - v_{\\text{lassú}})$.`,
  `**Időpontok:** a menetidőkhöz add hozzá a pihenőket, és az órát kerek órákon át lépve számold (pl. $9{:}48 + 2\\text{ óra } 26\\text{ perc} = 12{:}14$).`,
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

  // ── 0. Bevezető: mit jelent a mozgásos feladat? ─────────────
  { type: 'section', title: 'Mit jelent a mozgásos feladat?' },
  {
    type: 'text',
    body: `Minden mozgásos feladatban ugyanaz a három mennyiség szerepel: a megtett **út**, a **sebesség** és az eltelt **idő**. Ha ezek közül kettőt ismersz, a harmadikat mindig ki tudod számolni. A feladat nehézsége ritkán a számolásban van, inkább abban, hogy a szövegből **kiválogasd**, melyik adat melyik mozgóhoz tartozik.
- **Vázlat:** rajzolj egy vonalat, jelöld rajta az indulási helyeket, nyíllal a haladás irányát, és írd a nyilak fölé a sebességeket!
- **Táblázat:** minden mozgónak (vagy szakasznak) egy sor jut, oszlopai: út, sebesség, idő. A hiányzó adat helyére „?” kerül.
- **Számolás és ellenőrzés:** a sorokban az $s = v \\cdot t$ kapcsolat érvényes; a végén nézd meg, hogy a kapott számok illenek-e a szöveghez.`,
  },
  {
    type: 'figure',
    figure: (
      <MotionPlanTable
        rows={[
          { label: 'Kerékpáros', s: '36 km', v: '12 km/h', t: '?' },
          { label: 'Busz', s: '?', v: '60 km/h', t: '1/2 óra' },
        ]}
        caption="Minden sorban s = v · t, ezért soronként két adat elég"
      />
    ),
    caption: 'Az adatok táblázatba rendezve: a kerékpárosnál az idő ($36 : 12 = 3$ óra), a busznál az út ($60 \\cdot \\frac{1}{2} = 30$ km) hiányzik.',
  },
  {
    type: 'text',
    body: `**Miért elég két adat?** Mert a három mennyiséget egyetlen szorzás köti össze: $s = v \\cdot t$. Egy szorzásban, ha a szorzat és az egyik tényező ismert, a másik tényező osztással megkapható (ahogy $36 = 12 \\cdot ?$ esetén $? = 36 : 12 = 3$). Ezért nem kell három külön képletet bemagolni: elég ez az egy, és tudni, hogy a hiányzó tényezőt osztással kapjuk.`,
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
    type: 'text',
    body: `**Miért szorzunk?** A $60\\text{ km/h}$ azt jelenti, hogy az autó **minden egyes órában** $60\\text{ km}$-t tesz meg. Ha $3$ órán át megy, akkor háromszor teszi meg ugyanazt a $60\\text{ km}$-t, vagyis $3 \\cdot 60 = 180\\text{ km}$-t. A szorzás tehát csak rövidítés: ugyanazt a darabot adjuk össze annyiszor, ahány óra eltelt. Fordítva pedig: ha a $180\\text{ km}$-t $60\\text{ km}$-es darabokra vágjuk, $180 : 60 = 3$ darab (óra) jön ki. Ezért **osztással** kapjuk az időt.`,
  },
  {
    type: 'figure',
    figure: <HourlyStepsBar speed={60} hours={3} caption="Minden órában ugyanannyi: 60 km" />,
    caption: 'Az út egyórás darabokból áll: $3$ darab $60\\text{ km}$-es szakasz összesen $180\\text{ km}$.',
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
    type: 'text',
    body: `**Miért éppen 3,6?** Gondolj egy futóra, aki $1\\text{ m/s}$ sebességgel halad: minden másodpercben $1\\text{ m}$-t tesz meg. Egy óra $60 \\cdot 60 = 3600$ másodperc, tehát egy óra alatt $3600\\text{ m}$-t, azaz $3{,}6\\text{ km}$-t fut. Vagyis $1\\text{ m/s} = 3{,}6\\text{ km/h}$. A $\\text{km/h}$ szám ezért mindig **nagyobb**, mint ugyanannak a sebességnek a $\\text{m/s}$ értéke: ha $\\text{m/s}$-ból váltasz, a szám nő (szorzol), ha $\\text{km/h}$-ból, a szám csökken (osztasz).`,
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
    levels: HATODIK,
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
    type: 'text',
    body: `**Miért adódnak össze a sebességek?** Nézd meg a két jármű közti **távolságot** óráról órára! Egy óra alatt $A$ $60\\text{ km}$-t megy $B$ felé, ezzel a távolság $60\\text{ km}$-rel fogy. Ugyanebben az órában $B$ is $40\\text{ km}$-t megy $A$ felé, ez további $40\\text{ km}$. A köztük lévő út tehát **mindkét oldalról** rövidül, óránként $60 + 40 = 100\\text{ km}$-rel. Ezt a számot hívjuk **közeledési sebességnek**: úgy számolhatsz, mintha az egyik jármű állna, a másik pedig $100\\text{ km/h}$-val menne felé.`,
  },
  {
    type: 'figure',
    figure: (
      <GapSnapshots
        mode="meeting"
        v1={60}
        v2={40}
        d={250}
        times={[0, 1, 2, 2.5]}
        caption="A távolság óránként 100 km-rel fogy: 250, 150, 50, 0"
      />
    ),
    caption: 'Pillanatképek óráról órára: a köztük lévő távolság mindkét oldalról rövidül.',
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
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért kell előbb az előnyt levonni?** A $(v_1 + v_2)$ közeledési sebesség csak addig igaz, amíg **mindketten** mozognak. Amíg a második jármű áll, a távolság csak $v_1$-gyel fogy óránként. Ezért az időt két részre kell vágni: az első részben egy jármű halad (ez az előny), a másodikban kettő. A két módszer ugyanezt írja le: az egyenletben a $v_1 \\cdot \\Delta t$ tag éppen az előny.`,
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
    type: 'figure',
    figure: (
      <SegmentTimeline
        startClock="9:00"
        segments={[
          { label: '1. szakasz', minutes: 90, kind: 'move', detail: '24 km, 16 km/h' },
          { label: 'pihenő', minutes: 30, kind: 'rest' },
          { label: '2. szakasz', minutes: 90, kind: 'move', detail: '18 km, 12 km/h' },
        ]}
        caption="90 + 30 + 90 = 210 perc = 3 óra 30 perc"
      />
    ),
    caption: 'Kerékpártúra idősávja: $24 : 16 = 1{,}5$ óra menet, fél óra pihenő, majd $18 : 12 = 1{,}5$ óra menet.',
  },
  {
    type: 'text',
    body: `**Miért kell szakaszonként számolni?** Az $s = v \\cdot t$ csak akkor igaz, ha a sebesség végig **ugyanaz**. Ha az út egyik részén $16\\text{ km/h}$-val, a másikon $12\\text{ km/h}$-val megy valaki, nincs egyetlen $v$, amivel az egész utat számolhatnád. Minden szakaszon viszont állandó a sebesség, ott a képlet működik. A szakaszok **útjai** és **idői** ezután egyszerűen összeadódnak, a sebességek viszont nem!`,
  },
  {
    type: 'text',
    body: `**Oda-vissza út.** Ha valaki elmegy egy helyre, majd ugyanazon az úton visszajön, a két út **egyforma hosszú**, de a sebesség (és így az idő) más lehet. Rajzold fel két nyíllal: felül az odaút, alul a visszaút, középen a közös távolság. Az odaút és a visszaút két külön szakasz, mindkettőnek saját ideje van.`,
  },
  {
    type: 'figure',
    figure: (
      <RoundTripSketch
        from="O"
        to="T"
        distanceLabel="8 km"
        goLabel="oda: 16 km/h, 30 perc"
        backLabel="vissza: 12 km/h, 40 perc"
        restLabel="45 perc ott"
        caption="O: otthon, T: tanya. Egyforma út, más sebesség"
      />
    ),
    caption: 'Lili a $8\\text{ km}$-re lévő tanyára megy: oda $8 : 16 = \\frac{1}{2}$ óra, vissza $8 : 12 = \\frac{2}{3}$ óra $= 40$ perc.',
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'A pihenő kimarad az érkezési időből',
    wrong: `„Lili $9{:}00$-kor indul, oda $30$ percig, vissza $40$ percig teker, tehát $10{:}10$-re ér haza.”`,
    why: `A tanyán töltött $45$ perc alatt Lili nem halad, de az óra közben is jár! Az érkezés időpontjához a **teljes eltelt idő** kell, a pihenőkkel együtt.`,
    right: `$30 + 45 + 40 = 115\\text{ perc} = 1\\text{ óra } 55\\text{ perc}$, így Lili $9{:}00 + 1\\text{ óra } 55\\text{ perc} = 10{:}55$-re ér haza.`,
  },
  {
    type: 'tip',
    title: 'Érkezési és indulási időpont kiszámítása',
    body: `Ha a feladat azt kérdezi, **hány óra hány perckor** ér célba vagy találkozik két utazó, a kiszámított $t$ időtartamot előbb alakítsd **óra és perc** alakra (pl. $2{,}25\\text{ óra} = 2\\text{ óra } 15\\text{ perc}$), és csak utána add hozzá az indulás időpontjához!`,
  },

  // ── 4/b. Időpontok és menetidő (6. osztály) ────────────────
  { type: 'section', title: 'Időpontok és menetidő', levels: HATODIK },
  {
    type: 'text',
    levels: HATODIK,
    body: `A 6. osztályos feladatok gyakran nem azt kérdezik, **mennyi ideig** tart az út, hanem azt, hogy **hány órakor** ér célba valaki, vagy mikor kell elindulnia. Ehhez két dolgot kell ügyesen csinálni: a kiszámolt időtartamot átírni óra–perc alakba, és hozzáadni (vagy levonni) az órából.`,
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Időpont plusz időtartam: lépés kerek órán át',
    body: `Példa: a vonat $9{:}48$-kor indul, és $2\\text{ óra } 26\\text{ perc}$ az út.
- Először lépj a következő **kerek óráig**: $9{:}48 \\to 10{:}00$, ez $12$ perc.
- A maradék: $2\\text{ óra } 26\\text{ perc} - 12\\text{ perc} = 2\\text{ óra } 14\\text{ perc}$.
- Ezt már könnyű hozzáadni: $10{:}00 + 2\\text{ óra } 14\\text{ perc} = 12{:}14$.

Visszafelé (mikor kell indulni?) ugyanígy: az érkezésből lépj vissza előbb a kerek óráig, aztán a maradékkal.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <SegmentTimeline
        startClock="9:48"
        segments={[
          { label: 'kerek óráig', minutes: 12, kind: 'move', durationLabel: '12 perc' },
          { label: 'egész órák', minutes: 120, kind: 'move', durationLabel: '2 óra' },
          { label: 'maradék', minutes: 14, kind: 'move', durationLabel: '14 perc' },
        ]}
        caption="12 perc + 2 óra + 14 perc = 2 óra 26 perc"
      />
    ),
    caption: 'A $2$ óra $26$ perc három darabban: előbb a kerek óráig, aztán egész órák, végül a maradék percek.',
  },
  {
    type: 'text',
    levels: HATODIK,
    body: `**Miért ugrunk kerek órára?** Mert egy óra $60$ percből áll, nem $100$-ból. Ha a perceket simán összeadnád ($48 + 26 = 74$), olyan „perc” jönne ki, ami már több egy óránál, és könnyű elrontani az átvitelt. A kerek óránál viszont a percek $0$-ról indulnak, onnan már nem kell átváltani.`,
  },

  // ── 5. Utolérés és azonos irányú mozgás (8. osztály) ────────
  { type: 'section', title: 'Utolérés és azonos irányú mozgás' },
  {
    type: 'text',
    levels: HATODIK,
    body: `Ha két mozgó **ugyanabba az irányba** halad, és a hátsó a gyorsabb, akkor a hátsó lassan behozza a lemaradását, és végül **utoléri** az elsőt. Tipikus helyzet: valaki elindul gyalog, és később a testvére utána indul kerékpárral. Ilyenkor két kérdést kell megválaszolni: mekkora az **előny** abban a pillanatban, amikor az üldöző elindul, és óránként **mennyit hoz be** belőle.`,
  },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Az utolérés két lépése',
    body: `- **Előny:** amíg a második el sem indult, az első egyedül halad. Az előny $= \\text{az első sebessége} \\cdot \\text{a késés ideje}$.
- **Behozás:** óránként a két sebesség **különbségével** fogy a távolság. Az utolérés ideje $= \\text{előny} : (\\text{gyorsabb sebessége} - \\text{lassabb sebessége})$.

Példa: Dóri $4\\text{ km/h}$-val indul gyalog, bátyja fél órával később $12\\text{ km/h}$-val kerékpározik utána. Az előny $4 \\cdot \\frac{1}{2} = 2\\text{ km}$, a behozás óránként $12 - 4 = 8\\text{ km}$, így $2 : 8 = \\frac{1}{4}$ óra $= 15$ perc alatt éri utol.`,
  },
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
    type: 'text',
    body: `**Miért vonódnak ki a sebességek?** Megint a köztük lévő távolságot figyeljük. Egy óra alatt a hátsó, gyorsabb jármű $80\\text{ km}$-t megy előre, ezzel $80\\text{ km}$-rel közelebb kerülne. Csakhogy az első jármű sem áll: ugyanabban az órában **ugyanabba az irányba** $50\\text{ km}$-t megy, ennyivel **távolodik**. A kettő együtt: a távolság óránként $80 - 50 = 30\\text{ km}$-rel fogy. Szemből haladásnál mindkét mozgás a távolságot csökkenti (összeadás), egy irányban az egyik csökkenti, a másik növeli (kivonás).

Ugyanígy gondolkodhatsz, ha két jármű **egy helyről, ellentétes irányba** indul: mindkettő a távolságot növeli, ezért a távolság óránként $(v_1 + v_2)$-vel nő.`,
  },
  {
    type: 'figure',
    figure: (
      <GapSnapshots
        mode="catchup"
        v1={80}
        v2={50}
        d={60}
        times={[0, 1, 2]}
        names={['B', 'A']}
        caption="A lemaradás óránként 30 km-rel fogy: 60, 30, 0"
      />
    ),
    caption: 'Utolérés pillanatképei: $B$ $80\\text{ km}$-t megy előre, de $A$ is $50\\text{ km}$-t, így csak $30\\text{ km}$-t hoz be óránként.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <GapSnapshots
        mode="apart"
        v1={4}
        v2={5}
        times={[0, 1, 2]}
        names={['A', 'B']}
        caption="A távolság óránként 4 + 5 = 9 km-rel nő"
      />
    ),
    caption: 'Ellentétes irányba indulva mindkét mozgás növeli a távolságot: $9$, majd $18\\text{ km}$.',
  },
  {
    type: 'mistake',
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
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <SegmentTimeline
        segments={[
          { label: 'oda: 40 km/h', minutes: 90, kind: 'move', durationLabel: '1,5 óra', detail: '60 km' },
          { label: 'vissza: 60 km/h', minutes: 60, kind: 'move', durationLabel: '1 óra', detail: '60 km' },
        ]}
        caption="(40 · 1,5 + 60 · 1) : 2,5 = 120 : 2,5 = 48 km/h"
      />
    ),
    caption: 'Az egyforma utak nem egyforma ideig tartanak: a lassú szakasz hosszabb ideig „számít”.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért nem a sebességek átlaga az átlagsebesség?** Az átlagsebesség azt mondja meg, milyen állandó sebességgel kellett volna menni, hogy **ugyanannyi idő** alatt ugyanannyi utat tegyünk meg. A sebességek tehát annyiszor „számítanak”, **ameddig** tartottak. A fenti oda-vissza úton $1{,}5$ órát mentünk $40$-nel és csak $1$ órát $60$-nal, ezért a lassabb sebesség többször számít: $\\frac{40 \\cdot 1{,}5 + 60 \\cdot 1}{2{,}5} = \\frac{120}{2{,}5} = 48$. Egyszerű számtani közép csak akkor jön ki, ha a két sebességgel **egyforma ideig** haladtunk. Ezért egyenlő utaknál az átlagsebesség mindig a lassabb sebesség felé húz.

**Miért szabad tetszőleges próbatávot választani?** Ha a távot kétszeresére veszed, az összes út és az összes idő is a kétszeresére nő, a hányadosuk nem változik. Ezért az eredmény nem függ attól, mekkora távot választottál.`,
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
4. **Két grafikon metszéspontja:** ebben az időpontban mindkét test ugyanott tartózkodik, tehát ekkor **találkoznak** vagy **érik utol** egymást!`,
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
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Miért a meredekség a sebesség?** A meredekség azt mutatja, hogy **egy óra** alatt (egy egységnyit jobbra lépve) mennyivel megy feljebb a vonal, vagyis hány kilométerrel nőtt a távolság. Ez pontosan a sebesség definíciója: az egységnyi idő alatt megtett út. A fenti grafikon első szakaszán $2$ óra alatt $10\\text{ km}$-t emelkedik a vonal, óránként $5\\text{ km}$-t; a harmadik szakaszon $1$ óra alatt $8\\text{ km}$-t, ezért ott meredekebb. Ahol a vonal vízszintes, ott egy óra alatt $0\\text{ km}$ a változás, tehát a sebesség $0$.`,
  },

  // ── 8. Összefoglaló döntési tábla ──────────────────────────
  { type: 'section', title: 'Melyik mozgástípus? Összefoglaló döntési tábla' },
  {
    type: 'text',
    body: `Mielőtt számolni kezdesz, döntsd el a vázlatod alapján, melyik helyzetről van szó. A kulcskérdés mindig ez: **óránként hogyan változik a két mozgó közti távolság** (vagy a hátralévő út)?

| Helyzet | Vázlat | Mi történik a távolsággal? | Számolás |
|---|---|---|---|
| Egy mozgó, egy sebesség | $A \\to B$ | óránként $v$-vel fogy a hátralévő út | $s = v \\cdot t$ |
| Szakaszok, pihenővel | $A \\to \\cdot \\to B$ | szakaszonként más | szakaszonként, idők összege |
| Szemből haladás | $\\to \\; \\leftarrow$ | óránként $v_1 + v_2$-vel fogy | $t = d : (v_1 + v_2)$ |
| Utolérés | $\\to \\; \\to$ | óránként $v_{\\text{gyors}} - v_{\\text{lassú}}$-val fogy | $t = \\text{előny} : (v_{\\text{gyors}} - v_{\\text{lassú}})$ |
| Ellentétes irány, egy helyről | $\\leftarrow \\; \\to$ | óránként $v_1 + v_2$-vel nő | $d = (v_1 + v_2) \\cdot t$ |
| Oda-vissza | $A \\rightleftarrows B$ | két egyforma út | két külön idő, összeadva |

Ha valaki **később indul**, mindig az előnnyel kezdd: amíg csak az egyik mozog, addig az ő sebességével változik a távolság.`,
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
        question: `Egy vonat $10{:}35$-kor indul, és $1\\text{ óra } 40\\text{ perc}$ az út. Hány órakor érkezik?`,
        levels: HATODIK,
        options: ['$11{:}75$', '$12{:}15$', '$11{:}15$'],
        correct: 1,
        feedback: `Kerek óráig $25$ perc ($10{:}35 \\to 11{:}00$), a maradék $1\\text{ óra } 40\\text{ perc} - 25\\text{ perc} = 1\\text{ óra } 15\\text{ perc}$. Így $11{:}00 + 1\\text{ óra } 15\\text{ perc} = 12{:}15$.`,
      },
      {
        question: `Egy gyalogos $2\\text{ km}$-rel jár egy kerékpáros előtt, ugyanabba az irányba. A gyalogos $5\\text{ km/h}$-val, a kerékpáros $15\\text{ km/h}$-val halad. Hány perc múlva éri utol a kerékpáros?`,
        levels: HATODIK,
        options: ['$8\\text{ perc}$', '$12\\text{ perc}$', '$6\\text{ perc}$'],
        correct: 1,
        feedback: `Egy irányban a sebességek különbségével fogy a távolság: óránként $15 - 5 = 10\\text{ km}$. A $2\\text{ km}$ ledolgozása $2 : 10 = \\frac{1}{5}$ óra $= 12$ perc. (A $6$ perc az, ha összeadod a sebességeket, a $8$ perc pedig az, ha elfelejted, hogy a gyalogos is halad.)`,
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
