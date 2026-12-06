import type { ExamType, LessonBlock } from '../../../types';
import {
  ProbabilityScale,
  ProbabilityTree,
  SpinnerWheel,
  TwoDiceGrid,
  UrnMarbleBox,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const valoszinusegExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos központi írásbelin a valószínűség leggyakrabban **dobozok vagy szerencsekerekek összehasonlításaként**, **kísérleti gyakorisági táblázatként**, illetve **egyszerű kocka- vagy golyóhúzásos esélyszámításként** jelenik meg. Ha mindig felírod az összes esetet ($n$) és a kedvező eseteket ($k$), biztosan elkerülöd a leggyakoribb csapdákat.`,
    typicalTasks: [
      'Két dobozban színes golyók vannak. Melyik dobozból valószínűbb piros golyót húzni?',
      'Egy 8 egyenlő cikkelyre osztott szerencsekeréken 3 kék, 2 piros és 3 zöld mező van. Mennyi a valószínűsége, hogy nem pirosra mutat a nyíl?',
      '40 dobásból 12-szer dobtunk 6-ost. Mennyi a relatív gyakoriság százalékban?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a klasszikus valószínűség szinte mindig **összekapcsolódik más témakörökkel**: két dobókocka $36$-os táblázatával, **visszatevés nélküli** fadiagramos húzással, a **„legalább egy…”** ellentett-esemény trükkel, vagy **összeszámlálással** (számkártyák, sorsolás) és **igazságos játékok** vizsgálatával.`,
    typicalTasks: [
      'Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy a dobott számok összege legalább 10?',
      'Egy dobozban 4 piros és 3 kék golyó van. Egyszerre kettőt húzunk ki. Mennyi a valószínűsége, hogy azonos színűek?',
      'Az 1, 2, 3, 4, 5 számkártyákból véletlenszerűen kirakunk egy kétjegyű számot ismétlés nélkül. Mennyi a valószínűsége, hogy 5-tel osztható?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Események elhelyezése a valószínűségi skálán',
    difficulty: 1,
    basedOn: 'Véletlen kísérlet, kimenetelek és események',
    problem: `Egy szabályos hatoldalú dobókockával egyszer dobunk. Határozd meg az alábbi események valószínűségét, és döntsd el, melyik lehetetlen és melyik biztos!
a) $A$: „$6$-nál nagyobb számot dobunk.”
b) $B$: „Páros számot dobunk.”
c) $C$: „$1$-nél nem kisebb és $6$-nál nem nagyobb egész számot dobunk.”`,
    figure: (
      <ProbabilityScale
        markers={[
          { value: 0, label: 'A (0)', color: '#e11d48', side: 'top' },
          { value: 0.5, label: 'B (1/2)', color: '#0284c7', side: 'top' },
          { value: 1, label: 'C (1)', color: '#059669', side: 'top' },
        ]}
      />
    ),
    steps: [
      {
        text: `Az összes egyenlő esélyű kimenetel: $\\{1; 2; 3; 4; 5; 6\\}$, tehát $n = 6$.`,
      },
      {
        text: `**a)** $6$-nál nagyobb szám nincs a kockán ($k = 0$), tehát $A$ **lehetetlen esemény**:
$$
P(A) = \\frac{0}{6} = \\mathbf{0} \\quad (0\\%)
$$`,
      },
      {
        text: `**b)** Páros számok: $\\{2; 4; 6\\}$, azaz $k = 3$:
$$
P(B) = \\frac{3}{6} = \\mathbf{\\frac{1}{2}} = 0{,}5 = 50\\%
$$`,
      },
      {
        text: `**c)** Mind a $6$ kimenetel megfelel a feltételnek ($k = 6$), tehát $C$ **biztos esemény**:
$$
P(C) = \\frac{6}{6} = \\mathbf{1} \\quad (100\\%)
$$`,
      },
    ],
    answer: `a) $P(A) = 0$ (lehetetlen); b) $P(B) = \\frac{1}{2} = 50\\%$; c) $P(C) = 1$ (biztos).`,
  },
  {
    type: 'example',
    title: 'Melyik dobozból valószínűbb kék golyót húzni?',
    difficulty: 1,
    basedOn: 'Esélyek összehasonlítása – melyik valószínűbb?',
    problem: `Az A dobozban $3$ kék és $5$ sárga, a B dobozban $4$ kék és $6$ sárga golyó van. Csukott szemmel egy golyót húzunk. Melyik dobozból nagyobb a valószínűsége, hogy **kék** golyót húzunk?`,
    figure: (
      <UrnMarbleBox
        boxes={[
          {
            title: 'A doboz',
            marbles: [
              { color: 'kek', count: 3 },
              { color: 'sarga', count: 5 },
            ],
          },
          {
            title: 'B doboz',
            marbles: [
              { color: 'kek', count: 4 },
              { color: 'sarga', count: 6 },
            ],
          },
        ]}
      />
    ),
    steps: [
      {
        text: `Számoljuk ki mindkét dobozban az összes golyó számát és a kék golyók arányát!
- **A doboz:** összesen $3 + 5 = 8$ golyó, ebből $3$ kék $\\implies P_A(\\text{kék}) = \\frac{3}{8}$.
- **B doboz:** összesen $4 + 6 = 10$ golyó, ebből $4$ kék $\\implies P_B(\\text{kék}) = \\frac{4}{10} = \\frac{2}{5}$.`,
      },
      {
        text: `Hasonlítsuk össze a két törtet közös nevezőre hozással (vagy tizedes törtként / százalékban):
- $\\frac{3}{8} = \\frac{15}{40} = 0{,}375 = 37{,}5\\%$
- $\\frac{2}{5} = \\frac{16}{40} = 0{,}4 = 40\\%$`,
      },
      {
        text: `Mivel $\\frac{16}{40} > \\frac{15}{40}$ ($40\\% > 37{,}5\\%$), a **B dobozból** nagyobb az esély kék golyót húzni.`,
      },
    ],
    answer: `A B dobozból valószínűbb ($40\\% > 37{,}5\\%$).`,
  },
  {
    type: 'example',
    title: 'Relatív gyakoriság és várható darabszám',
    difficulty: 1,
    basedOn: 'Gyakoriság, relatív gyakoriság és a nagy számok törvénye',
    problem: `Egy osztályban $80$-szor pörgették meg egy társasjáték szerencsekerekét, és $24$-szer állt meg a „Jutalom” mezőn.
a) Mennyi a „Jutalom” mező **relatív gyakorisága** egyszerűsített törtben és százalékban?
b) Ha egy szabályos dobókockát $300$-szor dobunk fel, körülbelül hányszor várható $5$-ösnél kisebb szám?`,
    steps: [
      {
        text: `**a)** A relatív gyakoriság a kedvező kísérletek és az összes kísérlet hányadosa:
$$
g = \\frac{24}{80} = \\frac{3}{10} = 0{,}3 = \\mathbf{30\\%}
$$`,
      },
      {
        text: `**b)** Egy dobásnál az $5$-ösnél kisebb számok: $\\{1; 2; 3; 4\\}$, tehát $P(< 5) = \\frac{4}{6} = \\frac{2}{3}$.`,
      },
      {
        text: `$300$ dobásból a várható darabszám a nagy számok törvénye alapján:
$$
300 \\cdot \\frac{2}{3} = \\mathbf{200}
$$`,
      },
    ],
    answer: `a) $\\frac{3}{10} = 30\\%$; b) körülbelül $200$ alkalommal.`,
  },
  {
    type: 'example',
    title: 'Golyóhúzás: tört, tizedes tört, százalék és ellentett esemény',
    difficulty: 1,
    basedOn: 'A klasszikus valószínűség képlete',
    problem: `Egy dobozban $6$ piros, $9$ kék és $5$ zöld egyforma golyó van. Véletlenszerűen kihúzunk egyet. Add meg a következő események valószínűségét egyszerűsített törtben és százalékban is!
a) Zöld golyót húzunk.
b) **Nem** kék golyót húzunk.`,
    steps: [
      {
        text: `Összes golyó száma: $n = 6 + 9 + 5 = 20$.`,
      },
      {
        text: `**a)** Zöld golyóból $5$ van:
$$
P(\\text{zöld}) = \\frac{5}{20} = \\mathbf{\\frac{1}{4}} = 0{,}25 = \\mathbf{25\\%}
$$`,
      },
      {
        text: `**b)** Kétféleképpen is számolhatunk:
- *Ellentett eseménnyel:* $P(\\text{kék}) = \\frac{9}{20} = 45\\%$, így $P(\\text{nem kék}) = 1 - \\frac{9}{20} = \\frac{11}{20} = 55\\%$.
- *Közvetlenül:* a nem kék golyók a pirosak és a zöldek ($6 + 5 = 11$), tehát $\\frac{11}{20} = 55\\%$. ✓`,
      },
    ],
    answer: `a) $\\frac{1}{4} = 25\\%$; b) $\\frac{11}{20} = 55\\%$.`,
  },
  {
    type: 'example',
    title: 'Szerencsekerék különböző szögű cikkelyekkel',
    difficulty: 1,
    basedOn: 'Klasszikus modellek: kocka, érme, golyóhúzás, szerencsekerék',
    problem: `Az ábrán látható szerencsekeréken a kék cikkely $150^\\circ$-os, a zöld $90^\\circ$-os, a sárga $75^\\circ$-os, a maradék pedig piros. Megpörgetjük a kereket.
a) Hány fokos a piros cikkely?
b) Mennyi a valószínűsége, hogy **pirosra** vagy **zöldre** mutat a nyíl?`,
    figure: (
      <SpinnerWheel
        title="Szerencsekerék középponti szögekkel"
        sectors={[
          { label: '150°', color: '#3b82f6', weight: 150 },
          { label: '90°', color: '#10b981', weight: 90 },
          { label: '75°', color: '#f59e0b', weight: 75 },
          { label: '?', color: '#ef4444', weight: 45 },
        ]}
        footer="Teljes kör = 360°"
      />
    ),
    steps: [
      {
        text: `**a)** A teljes kör $360^\\circ$, ezért a piros cikkely szöge:
$$
360^\\circ - (150^\\circ + 90^\\circ + 75^\\circ) = 360^\\circ - 315^\\circ = \\mathbf{45^\\circ}
$$`,
      },
      {
        text: `**b)** A „piros vagy zöld” kedvező összszöge: $45^\\circ + 90^\\circ = 135^\\circ$.`,
      },
      {
        text: `A valószínűség a teljes körhöz viszonyítva:
$$
P(\\text{piros vagy zöld}) = \\frac{135^\\circ}{360^\\circ} = \\frac{3}{8} = 0{,}375 = \\mathbf{37{,}5\\%}
$$
*(45-tel egyszerűsítettünk: $135 : 45 = 3$, $360 : 45 = 8$.)*`,
      },
    ],
    answer: `a) $45^\\circ$; b) $\\frac{3}{8} = 37{,}5\\%$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Hány golyót kell hozzátenni a kívánt valószínűséghez?',
    difficulty: 2,
    basedOn: 'A klasszikus valószínűség képlete',
    problem: `Egy dobozban $4$ piros és $11$ fehér golyó van. Hány **piros** golyót kell még a dobozba tenni, hogy egy véletlen húzásnál a piros golyó húzásának valószínűsége pontosan $\\frac{1}{2}$ legyen?`,
    steps: [
      {
        text: `Ha a piros golyó esélye $\\frac{1}{2}$ ($50\\%$), az azt jelenti, hogy a dobozban **ugyanannyi piros golyó van, mint fehér**!`,
      },
      {
        text: `Mivel $11$ fehér golyó van, és ez a szám nem változik, a pirosak számának is $11$-re kell nőnie.`,
      },
      {
        text: `Jelenleg $4$ piros van, tehát még $11 - 4 = \\mathbf{7}$ piros golyót kell hozzátenni.
*Ellenőrzés:* ekkor $11$ piros és $11$ fehér, összesen $22$ golyó lesz, így $P(\\text{piros}) = \\frac{11}{22} = \\frac{1}{2}$. ✓`,
      },
    ],
    answer: `$7$ piros golyót kell a dobozba tenni.`,
  },
  {
    type: 'example',
    title: 'Számkártyák húzása: oszthatóság és ellentett esemény',
    difficulty: 2,
    basedOn: 'Ellentett esemény és a „legalább egy” trükk',
    problem: `Egy kalapban az $1$-től $20$-ig megszámozott számkártyák vannak. Véletlenszerűen kihúzunk egyet. Mennyi a valószínűsége, hogy a kihúzott szám:
a) osztható $3$-mal;
b) **nem** osztható $5$-tel?`,
    steps: [
      {
        text: `Összes kártya: $n = 20$.`,
      },
      {
        text: `**a)** $1$-től $20$-ig a $3$-mal osztható számok: $3, 6, 9, 12, 15, 18$ — ez $6$ darab.
$$
P(3\\text{-mal osztható}) = \\frac{6}{20} = \\mathbf{\\frac{3}{10}} = 30\\%
$$`,
      },
      {
        text: `**b)** Használjuk az ellentett eseményt! Az $5$-tel osztható számok: $5, 10, 15, 20$ ($4$ darab), tehát $P(5\\text{-tel osztható}) = \\frac{4}{20} = \\frac{1}{5} = 20\\%$.`,
      },
      {
        text: `Így annak a valószínűsége, hogy **nem** osztható $5$-tel:
$$
P(\\text{nem osztható } 5\\text{-tel}) = 1 - \\frac{1}{5} = \\mathbf{\\frac{4}{5}} = 80\\%
$$`,
      },
    ],
    answer: `a) $\\frac{3}{10} = 30\\%$; b) $\\frac{4}{5} = 80\\%$.`,
  },
  {
    type: 'example',
    title: 'Két dobókocka: összeg legalább 10 és különbség pontosan 2',
    difficulty: 2,
    basedOn: 'Kétlépéses kísérletek táblázattal: két érme és két kocka',
    levels: NYOLCADIK,
    problem: `Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy a dobott két szám:
a) összege **legalább $10$**;
b) különbsége (a nagyobb mínusz a kisebb) pontosan **$2$**?`,
    figure: (
      <TwoDiceGrid
        mode="sum"
        title="Összeg legalább 10 (kiemelve: 10, 11, 12)"
        highlight={(d1, d2) => d1 + d2 >= 10}
        footerText="6 kedvező cella a 36-ból"
      />
    ),
    steps: [
      {
        text: `A két kocka összesen $6 \\cdot 6 = 36$ egyenlő esélyű számpárt adhat.`,
      },
      {
        text: `**a)** A „legalább $10$” azt jelenti, hogy az összeg $10$, $11$ vagy $12$:
- Összeg $= 10$: $(4;6), (5;5), (6;4)$ — $3$ eset
- Összeg $= 11$: $(5;6), (6;5)$ — $2$ eset
- Összeg $= 12$: $(6;6)$ — $1$ eset
Összesen $k = 3 + 2 + 1 = 6$ kedvező eset:
$$
P(\\text{összeg} \\ge 10) = \\frac{6}{36} = \\mathbf{\\frac{1}{6}}
$$`,
      },
      {
        text: `**b)** A különbség pontosan $2$, ha a két szám $(1;3), (2;4), (3;5), (4;6)$ vagy ezek fordított sorrendje $(3;1), (4;2), (5;3), (6;4)$.
Ez $4 + 4 = 8$ kedvező eset:
$$
P(\\text{különbség} = 2) = \\frac{8}{36} = \\mathbf{\\frac{2}{9}}
$$`,
      },
    ],
    answer: `a) $\\frac{1}{6}$; b) $\\frac{2}{9}$.`,
  },
  {
    type: 'example',
    title: 'Három pénzérme: a „legalább egy fej” trükk',
    difficulty: 2,
    basedOn: 'Ellentett esemény és a „legalább egy” trükk',
    levels: NYOLCADIK,
    problem: `Három szabályos pénzérmét dobunk fel egyszerre. Mennyi a valószínűsége, hogy **legalább egy** fej lesz közte?`,
    steps: [
      {
        text: `Három érménél az összes egyenlő esélyű kimenetel száma a szorzási szabály szerint:
$$
n = 2 \\cdot 2 \\cdot 2 = 8
$$`,
      },
      {
        text: `Ahelyett, hogy külön összeszámolnánk az 1, 2 és 3 fejes eseteket, vegyük az **ellentett eseményt**!
A „legalább egy fej” ellentettje: **„egyáltalán nincs fej”**, azaz minden érme írás $(\\text{Í; Í; Í})$.`,
      },
      {
        text: `A csupa írás csak $1$ kimenetel a $8$-ból, így $P(\\text{csupa írás}) = \\frac{1}{8}$.
Ebből:
$$
P(\\text{legalább egy fej}) = 1 - \\frac{1}{8} = \\mathbf{\\frac{7}{8}} = 87{,}5\\%
$$`,
      },
    ],
    answer: `$\\frac{7}{8} = 87{,}5\\%$.`,
  },
  {
    type: 'example',
    title: 'Igazságos-e a dobókockás játék?',
    difficulty: 2,
    basedOn: 'Összeszámlálással kombinált valószínűség és igazságos játék',
    problem: `Dóri és Marci egy szabályos dobókockával játszik. Dóri akkor nyer, ha **prímszámot** dobnak, Marci pedig akkor, ha **összetett számot** dobnak. Ha $1$-est dobnak, döntetlen. Igazságos-e a játék?`,
    steps: [
      {
        text: `Soroljuk fel a kocka $6$ oldalának típusát:
- Prímszámok (Dóri nyer): $2, 3, 5 \\implies 3$ eset.
- Összetett számok (Marci nyer): $4, 6 \\implies 2$ eset.
- Se nem prím, se nem összetett (döntetlen): $1 \\implies 1$ eset.`,
      },
      {
        text: `Számoljuk ki a két játékos nyerési valószínűségét:
- $P(\\text{Dóri nyer}) = \\frac{3}{6} = \\frac{1}{2} = 50\\%$
- $P(\\text{Marci nyer}) = \\frac{2}{6} = \\frac{1}{3} \\approx 33{,}3\\%$`,
      },
      {
        text: `Mivel $\\frac{1}{2} \\neq \\frac{1}{3}$, a játék **nem igazságos**: Dórinak nagyobb az esélye (mert az $1$ nem összetett szám, és csak két összetett szám van $6$-ig).`,
      },
    ],
    answer: `Nem igazságos: Dóri esélye $\\frac{1}{2}$, Marcié csak $\\frac{1}{3}$.`,
  },

  // ── Nehéz feladatok ────────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Két golyó húzása visszatevéssel és visszatevés nélkül',
    difficulty: 3,
    basedOn: 'Fadiagram, visszatevéses és visszatevés nélküli húzás',
    levels: NYOLCADIK,
    problem: `Egy dobozban $4$ piros és $2$ kék golyó van. Két golyót húzunk ki egymás után. Mennyi a valószínűsége, hogy **két különböző színű** golyót húzunk, ha:
a) az első golyót **visszatesszük** a második húzás előtt;
b) az első golyót **nem tesszük vissza**?`,
    figure: (
      <ProbabilityTree
        rootLabel="6 golyó"
        title="b) eset: visszatevés nélküli húzás (4 piros, 2 kék)"
        branches={[
          {
            label: 'Piros',
            prob: '4/6',
            color: '#ef4444',
            children: [
              { label: 'Piros', prob: '3/5', color: '#ef4444', outcome: 'P–P', totalProb: '12/30' },
              { label: 'Kék', prob: '2/5', color: '#3b82f6', outcome: 'P–K', totalProb: '8/30', highlight: true },
            ],
          },
          {
            label: 'Kék',
            prob: '2/6',
            color: '#3b82f6',
            children: [
              { label: 'Piros', prob: '4/5', color: '#ef4444', outcome: 'K–P', totalProb: '8/30', highlight: true },
              { label: 'Kék', prob: '1/5', color: '#3b82f6', outcome: 'K–K', totalProb: '2/30' },
            ],
          },
        ]}
        footerText="Különböző színűek: P–K és K–P útvonalak összege = 8/30 + 8/30 = 16/30 = 8/15"
      />
    ),
    steps: [
      {
        text: `Két különböző színű golyót kétféleképpen húzhatunk: **előbb piros, majd kék** ($\\text{P–K}$), **VAGY** **előbb kék, majd piros** ($\\text{K–P}$).`,
      },
      {
        text: `**a) Visszatevéssel:** mindkét húzásnál $P(\\text{P}) = \\frac{4}{6} = \\frac{2}{3}$ és $P(\\text{K}) = \\frac{2}{6} = \\frac{1}{3}$.
- $P(\\text{P–K}) = \\frac{2}{3} \\cdot \\frac{1}{3} = \\frac{2}{9}$
- $P(\\text{K–P}) = \\frac{1}{3} \\cdot \\frac{2}{3} = \\frac{2}{9}$
Összeadva:
$$
P(\\text{különböző}) = \\frac{2}{9} + \\frac{2}{9} = \\mathbf{\\frac{4}{9}}
$$`,
      },
      {
        text: `**b) Visszatevés nélkül:** a 2. húzáskor már csak $5$ golyó marad!
- $P(\\text{P–K}) = \\frac{4}{6} \\cdot \\frac{2}{5} = \\frac{8}{30}$
- $P(\\text{K–P}) = \\frac{2}{6} \\cdot \\frac{4}{5} = \\frac{8}{30}$
Összeadva:
$$
P(\\text{különböző}) = \\frac{8}{30} + \\frac{8}{30} = \\frac{16}{30} = \\mathbf{\\frac{8}{15}}
$$`,
      },
    ],
    answer: `a) $\\frac{4}{9}$; b) $\\frac{8}{15}$.`,
  },
  {
    type: 'example',
    title: 'Összeszámlálás + valószínűség: háromjegyű számok számkártyákból',
    difficulty: 3,
    basedOn: 'Összeszámlálással kombinált valószínűség és igazságos játék',
    levels: NYOLCADIK,
    problem: `Az $1, 2, 3, 4, 5$ számkártyákból véletlenszerűen kihúzunk hármat, és egymás mellé téve egy **háromjegyű számot** alkotunk (minden kártyát legfeljebb egyszer használunk). Mennyi a valószínűsége, hogy a kapott szám:
a) **páros**;
b) **$400$-nál kisebb**?`,
    steps: [
      {
        text: `Számoljuk ki először az **összes** különböző háromjegyű számot a szorzási szabállyal:
$$
n = 5 \\cdot 4 \\cdot 3 = 60
$$`,
      },
      {
        text: `**a) Páros szám:** az utolsó jegy csak $2$ vagy $4$ lehet ($2$ választás). A maradék $4$ kártyából a százasok helyére $4$-féleképpen, a tízesek helyére $3$-féleképpen választhatunk:
$$
k_a = 4 \\cdot 3 \\cdot 2 = 24 \\implies P(\\text{páros}) = \\frac{24}{60} = \\mathbf{\\frac{2}{5}} = 40\\%
$$
*(Gyors szimmetria-ellenőrzés: az $5$ kártyából $2$ páros, tehát az utolsó helyre $\\frac{2}{5}$ eséllyel kerül páros szám!)*`,
      },
      {
        text: `**b) $400$-nál kisebb szám:** a százasok helyére csak $1, 2$ vagy $3$ kerülhet ($3$ választás), a másik két helyre $4 \\cdot 3 = 12$-féleképpen:
$$
k_b = 3 \\cdot 4 \\cdot 3 = 36 \\implies P(< 400) = \\frac{36}{60} = \\mathbf{\\frac{3}{5}} = 60\\%
$$`,
      },
    ],
    answer: `a) $\\frac{2}{5} = 40\\%$; b) $\\frac{3}{5} = 60\\%$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó golyók száma adott valószínűségből (egyenlettel)',
    difficulty: 3,
    basedOn: 'A klasszikus valószínűség képlete',
    problem: `Egy dobozban $9$ kék golyó és néhány piros golyó van. Ha csukott szemmel kihúzunk egyet, akkor a piros golyó kihúzásának valószínűsége $\\frac{2}{5}$. Hány **piros** golyó van a dobozban?`,
    steps: [
      {
        text: `Használjuk az ellentett eseményt (így akár egyenlet nélkül is megoldható)!
Ha $P(\\text{piros}) = \\frac{2}{5}$, akkor a **kék** golyó valószínűsége:
$$
P(\\text{kék}) = 1 - \\frac{2}{5} = \\frac{3}{5}
$$`,
      },
      {
        text: `A dobozban $9$ kék golyó van, és ez az összes golyó $\\frac{3}{5}$ része!
- Ha $\\frac{3}{5}$ rész $= 9$ golyó, akkor $\\frac{1}{5}$ rész $= 9 : 3 = 3$ golyó.
- A piros golyók száma $\\frac{2}{5}$ rész $= 2 \\cdot 3 = \\mathbf{6}$ golyó.`,
      },
      {
        text: `*Ellenőrzés:* összesen $9 + 6 = 15$ golyó van, és $P(\\text{piros}) = \\frac{6}{15} = \\frac{2}{5}$. ✓`,
      },
    ],
    answer: `$6$ piros golyó van a dobozban.`,
  },
  {
    type: 'example',
    title: 'Két dobókocka szorzata: ki nyeri gyakrabban?',
    difficulty: 3,
    basedOn: 'Kétlépéses kísérletek táblázattal: két érme és két kocka',
    levels: NYOLCADIK,
    problem: `Két szabályos dobókockával dobunk, és összeszorozzuk a két dobott számot. Mennyi a valószínűsége, hogy a szorzat:
a) **páratlan**;
b) **osztható $5$-tel**?`,
    figure: (
      <TwoDiceGrid
        mode="product"
        title="Két dobókocka szorzata (kiemelve: 5-tel osztható szorzatok)"
        highlight={(d1, d2) => (d1 * d2) % 5 === 0}
        footerText="11 cellában osztható 5-tel a szorzat → P = 11/36"
      />
    ),
    steps: [
      {
        text: `**a) Páratlan szorzat:** két egész szám szorzata pontosan akkor páratlan, ha **mindkét** tényező páratlan ($1, 3$ vagy $5$).
Az 1. kockán $3$, a 2. kockán $3$ lehetőség $\\implies k = 3 \\cdot 3 = 9$:
$$
P(\\text{páratlan szorzat}) = \\frac{9}{36} = \\mathbf{\\frac{1}{4}} = 25\\%
$$`,
      },
      {
        text: `**b) $5$-tel osztható szorzat:** pontosan akkor osztható $5$-tel, ha **legalább az egyik** kockán $5$-öst dobunk!
Használjuk az ellentett eseményt: egyik kockán sincs $5$-ös ($5$ lehetőség az 1. kockán és $5$ a 2. kockán, azaz $5 \\cdot 5 = 25$ eset).`,
      },
      {
        text: `Így a kedvező esetek száma $36 - 25 = 11$:
$$
P(5\\text{-tel osztható szorzat}) = 1 - \\frac{25}{36} = \\mathbf{\\frac{11}{36}}
$$
*(Vigyázat: nem $6 + 6 = 12$, mert az $(5; 5)$ cellát kétszer számoltuk volna!)*`,
      },
    ],
    answer: `a) $\\frac{1}{4} = 25\\%$; b) $\\frac{11}{36}$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A nevezőben a másik szín darabszámát írjuk az összes helyett',
    wrong: `„A dobozban $3$ piros és $5$ kék golyó van, tehát a piros valószínűsége $\\frac{3}{5}$.”`,
    why: `A $\\frac{3}{5}$ a piros és a kék golyók **aránya**, nem pedig a piros golyó valószínűsége! A nevezőbe mindig az **összes** golyó számát kell írni ($3 + 5 = 8$).`,
    right: `$P(\\text{piros}) = \\frac{3}{3 + 5} = \\mathbf{\\frac{3}{8}} = 37{,}5\\%$.`,
  },
  {
    type: 'mistake',
    title: 'Két érménél 3 egyenlő esélyű esetet számolunk (2 fej, 1-1, 2 írás)',
    levels: NYOLCADIK,
    wrong: `„Két érmével lehet 2 fej, 2 írás vagy egy fej–egy írás. Ez 3 eset, tehát az egy fej–egy írás valószínűsége $\\frac{1}{3}$.”`,
    why: `Az „egy fej és egy írás” **kétszer olyan valószínű**, mint a két fej, mert két különböző sorrendben is kijöhet: $(\\text{F; Í})$ és $(\\text{Í; F})$!`,
    right: `Mindig a $4$ rendezett párral számolj: $P(\\text{1 fej, 1 írás}) = \\frac{2}{4} = \\mathbf{\\frac{1}{2}}$.`,
  },
  {
    type: 'mistake',
    title: 'Visszatevés nélküli húzásnál elfelejtjük csökkenteni a nevezőt',
    levels: NYOLCADIK,
    wrong: `„$3$ piros és $4$ kék golyóból visszatevés nélkül húzunk kettőt: $P(\\text{P–P}) = \\frac{3}{7} \\cdot \\frac{2}{7} = \\frac{6}{49}$.”`,
    why: `A számlálót helyesen csökkentettük $2$-re, de a dobozban már csak $6$ golyó maradt, nem $7$!`,
    right: `Visszatevés nélkül a 2. húzásnál a nevező is $1$-gyel csökken: $P(\\text{P–P}) = \\frac{3}{7} \\cdot \\frac{2}{6} = \\frac{6}{42} = \\mathbf{\\frac{1}{7}}$.`,
  },
  {
    type: 'mistake',
    title: 'A „legalább egy 5-ös” két kockánál nem 6 + 6 = 12 eset!',
    levels: NYOLCADIK,
    wrong: `„Az 1. kockán $6$-féleképpen lehet $5$-ös, a 2. kockán is $6$-féleképpen, tehát összesen $12$ eset a $36$-ból, $P = \\frac{12}{36} = \\frac{1}{3}$.”`,
    why: `Az $(5; 5)$ dobást **kétszer** számoltuk bele (az 1. kocka $5$-öseinél is és a 2. kocka $5$-öseinél is).`,
    right: `A kedvező esetek száma $6 + 6 - 1 = 11$ (vagy ellentettel: $36 - 5 \\cdot 5 = 11$), tehát $P = \\mathbf{\\frac{11}{36}}$.`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Színes golyók, összehasonlítás és kísérleti gyakoriság (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `Egy társasjátékhoz két dobozban színes golyók vannak:
- Az **A dobozban** $3$ piros, $4$ kék és $3$ sárga golyó van.
- A **B dobozban** $5$ piros és $15$ kék golyó van.

a) Mennyi a valószínűsége, hogy az **A dobozból** csukott szemmel **nem kék** golyót húzunk? Add meg törtben és százalékban is!
b) Melyik dobozból nagyobb a valószínűsége, hogy **piros** golyót húzunk? Indokold számolással!
c) Az A dobozból $50$-szer húztak visszatevéssel, és $18$-szor lett kék. Mennyi a kék golyó **relatív gyakorisága** százalékban?`,
    figure: (
      <UrnMarbleBox
        boxes={[
          {
            title: 'A doboz',
            marbles: [
              { color: 'piros', count: 3 },
              { color: 'kek', count: 4 },
              { color: 'sarga', count: 3 },
            ],
          },
          {
            title: 'B doboz',
            marbles: [
              { color: 'piros', count: 5 },
              { color: 'kek', count: 15 },
            ],
          },
        ]}
      />
    ),
    steps: [
      {
        text: `**a)** Az A dobozban összesen $3 + 4 + 3 = 10$ golyó van. A nem kék golyók száma $3 + 3 = 6$ (vagy $10 - 4 = 6$):
$$
P(\\text{nem kék}) = \\frac{6}{10} = \\mathbf{\\frac{3}{5}} = \\mathbf{60\\%}
$$`,
      },
      {
        text: `**b)** Számoljuk ki a piros golyó valószínűségét mindkét dobozban:
- A doboz: $P_A(\\text{piros}) = \\frac{3}{10} = 30\\%$.
- B doboz: összesen $5 + 15 = 20$ golyó, így $P_B(\\text{piros}) = \\frac{5}{20} = \\frac{1}{4} = 25\\%$.
Mivel $30\\% > 25\\%$, az **A dobozból** valószínűbb pirosat húzni.`,
      },
      {
        text: `**c)** A relatív gyakoriság:
$$
g(\\text{kék}) = \\frac{18}{50} = \\frac{36}{100} = \\mathbf{36\\%}
$$`,
      },
    ],
    answer: `a) $\\frac{3}{5} = 60\\%$; b) az A dobozból ($30\\% > 25\\%$); c) $36\\%$.`,
    scoring: [
      `a) 2 pont: 1 pont az összes ($10$) és kedvező ($6$) golyó helyes meghatározásáért, 1 pont a helyes tört- ($\\frac{3}{5}$) és százalékalakért ($60\\%$).`,
      `b) 2 pont: 1 pont mindkét doboz piros arányának kiszámításáért ($30\\%$ és $25\\%$), 1 pont a helyes döntésért (A doboz).`,
      `c) 1 pont: a relatív gyakoriság helyes kiszámításáért ($\\frac{18}{50} = 36\\%$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Két kocka és visszatevés nélküli golyóhúzás (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Oldd meg az alábbi valószínűségi feladatokat! Minden eredményt egyszerűsített tört alakban adj meg!
a) Két szabályos dobókockával egyszerre dobunk. Mennyi a valószínűsége, hogy a dobott két szám összege **osztható $4$-gyel**?
b) Egy dobozban $5$ piros és $3$ zöld golyó van. Egyszerre kihúzunk belőle **két** golyót. Mennyi a valószínűsége, hogy **mindkettő piros**?
c) Az előző dobozból (ugyanúgy egyszerre két golyót húzva) mennyi a valószínűsége, hogy **legalább az egyik zöld**?`,
    steps: [
      {
        text: `**a)** A $36$ egyenlő esélyű számpárnál a lehetséges $4$-gyel osztható összegek a $4$, a $8$ és a $12$:
- Összeg $= 4$: $(1;3), (2;2), (3;1)$ — $3$ eset
- Összeg $= 8$: $(2;6), (3;5), (4;4), (5;3), (6;2)$ — $5$ eset
- Összeg $= 12$: $(6;6)$ — $1$ eset
Összesen $k = 3 + 5 + 1 = 9$ kedvező eset:
$$
P(\\text{összeg osztható } 4\\text{-gyel}) = \\frac{9}{36} = \\mathbf{\\frac{1}{4}}
$$`,
      },
      {
        text: `**b)** Egyszerre két golyó húzása = visszatevés nélküli húzás! Összesen $5 + 3 = 8$ golyó van.
- 1. húzás piros: $\\frac{5}{8}$.
- 2. húzás piros (marad $7$ golyóból $4$ piros): $\\frac{4}{7}$.
$$
P(\\text{mindkettő piros}) = \\frac{5}{8} \\cdot \\frac{4}{7} = \\frac{20}{56} = \\mathbf{\\frac{5}{14}}
$$`,
      },
      {
        text: `**c)** Használjuk a „legalább egy” trükköt! A *„legalább az egyik zöld”* ellentettje pontosan a **b) rész**, vagyis hogy *„egyik sem zöld”* (= *mindkettő piros*)!
$$
P(\\text{legalább egy zöld}) = 1 - P(\\text{mindkettő piros}) = 1 - \\frac{5}{14} = \\mathbf{\\frac{9}{14}}
$$`,
      },
    ],
    answer: `a) $\\frac{1}{4}$; b) $\\frac{5}{14}$; c) $\\frac{9}{14}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $4, 8, 12$ összegekhez tartozó esetek ($3 + 5 + 1 = 9$) helyes összeszámlálásáért, 1 pont a $\\frac{9}{36} = \\frac{1}{4}$ eredményért.`,
      `b) 2 pont: 1 pont a visszatevés nélküli szorzat ($\\frac{5}{8} \\cdot \\frac{4}{7}$) felírásáért, 1 pont az egyszerűsített $\\frac{5}{14}$ végeredményért.`,
      `c) 2 pont: 1 pont az ellentett esemény felismeréséért ($1 - P(\\text{P–P})$), 1 pont a helyes $\\frac{9}{14}$ eredményért (következményhiba elfogadható).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha bármelyik lépésnél bizonytalan vagy, nézd át újra a klasszikus valószínűség, a $36$-os kockatáblázat és a fadiagram szabályait az elméleti fülön.`,
  },
];
