import type { ExamType, LessonBlock } from '../../../types';
import {
  DirectProportionArrows,
  InverseProportionArrows,
  InverseProportionBlocks,
  ProportionGraphCompare,
  ProportionTableCard,
  WorkStageTimeline,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const aranyossagExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin az **egyenes arányosság** többnyire vásárlási, csomagolási vagy egyenletes haladási szöveges feladatokban jelenik meg. A biztos pontokhoz elég két dolog: **először számolj le $1$ egységre** (vagy közös osztóra, ha gyorsabb), majd **ellenőrizd, hogy egyáltalán arányos-e** a helyzet (nincs-e benne fix alapdíj vagy állandó különbség)!`,
    typicalTasks: [
      'Ha 4 egyforma csomagban 36 matrica van, hány matrica van 7 ilyen csomagban?',
      'Egy 3 kg-os kosár eper 2400 Ft. Mennyibe kerül 5 kg eper, és hány kg-ot kapunk 4000 Ft-ért?',
      'Döntsd el táblázatból vagy szövegből, melyik helyzet egyenesen arányos és melyik nem!',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már egyszerre szerepel az **egyenes** és a **fordított arányosság**. A feladatok gyakran két dolgot tesztelnek: felismered-e a szövegből, hogy **több segítő → kevesebb idő** (fordított), valamint el tudod-e végezni a kétlépéses következtetést (1 egységre, majd a keresett értékre) csapdák nélkül.`,
    typicalTasks: [
      'Egy medencét 3 egyforma csap 12 óra alatt tölt meg. Hány óra alatt tölti meg 4 ugyanilyen csap?',
      'Egy nyomtató 6 perc alatt 210 oldalt nyomtat ki. Hány oldalt nyomtat 10 perc alatt?',
      'Hiányos arányossági táblázat kitöltése és a nem arányos / állandó idejű csapdák kiszűrése.',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az arányosság az egyik leggyakoribb alapeszköz: előfordul **táblázatok és grafikonok elemzésében** (4. és 6. feladat típus), **többlépcsős munka- és készletfeladatokban** (amikor útközben változik a munkások vagy állatok száma), valamint a **hármasszabály**, a százalékszámítás és a méretarány előkészítéseként.`,
    typicalTasks: [
      'Állapítsd meg táblázatból vagy grafikonból, hogy egyenes, fordított vagy nem arányos a kapcsolat!',
      '12 munkás 10 nap alatt végez egy felújítással; 4 nap után 4 munkás elmegy. Hány napig tart a maradék munka?',
      'Írd fel az állandó hányadost (y/x = k) vagy az állandó szorzatot (x·y = k) az ismeretlen kiszámításához!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egyenes arányosság táblázatban és közvetlen szorzás',
    difficulty: 1,
    basedOn: 'Az egyenes arányosság lényege',
    levels: NEGYEDIK,
    problem: `Egy írószerboltban minden egyforma dobozban ugyanannyi színes ceruza van. Tudjuk, hogy **$3$ dobozban $36$ ceruza** található.
a) Hány ceruza van **$6$ dobozban** és **$12$ dobozban**?
b) Hány dobozban van pontosan **$60$ ceruza**?`,
    steps: [
      {
        text: `**a)** Mivel a dobozok egyformák, a dobozok száma és a ceruzák száma **egyenesen arányos**.
- $6$ doboz pontosan a **kétszerese** a $3$ doboznak ($\\cdot 2$), tehát: $36 \\cdot 2 = \\mathbf{72\\text{ ceruza}}$.
- $12$ doboz a kétszerese a $6$ doboznak (vagy $4$-szerese a $3$ doboznak), tehát: $72 \\cdot 2 = \\mathbf{144\\text{ ceruza}}$.`,
        figure: (
          <ProportionTableCard
            title="Ceruzák egyforma dobozokban"
            row1Header="Doboz (db)"
            row2Header="Ceruza (db)"
            badgeText="Egyenes arány"
            badgeTone="emerald"
            cols={[
              { top: '1', bottom: '12' },
              { top: '3', bottom: '36' },
              { top: '6', bottom: '72' },
              { top: '?', bottom: '60' },
            ]}
            footer="1 dobozban 36 : 3 = 12 ceruza van."
          />
        ),
      },
      {
        text: `**b)** Számoljuk ki **$1$ doboz** tartalmát: $36 : 3 = 12$ ceruza.
Nézzük meg, hányszor van meg a $12$ a $60$-ban:
$$
60 : 12 = \\mathbf{5\\text{ doboz}}.
$$
*(Ellenőrzés: $5 \\cdot 12 = 60$ ceruza. ✓)*`,
      },
    ],
    answer: `a) $6$ dobozban $72$, $12$ dobozban $144$ ceruza van; b) $5$ dobozban van $60$ ceruza.`,
  },
  {
    type: 'example',
    title: 'Egységre következtetés nyilas táblával',
    difficulty: 1,
    basedOn: 'Egységre következtetés és a nyilas táblázat',
    levels: NEGYEDIK,
    problem: `A piacon **$4\\text{ kg}$ őszibarack $1800\\text{ Ft}$-ba** kerül.
a) Mennyibe kerül **$7\\text{ kg}$** ugyanilyen őszibarack?
b) Hány kilogramm őszibarackot tudunk venni **$2700\\text{ Ft}$-ért**?`,
    steps: [
      {
        text: `**a)** Mivel a $7$ nem többszöröse a $4$-nek, először számoljuk ki **$1\\text{ kg}$ barack árát** ($4$-gyel osztunk mindkét oldalon):
$$
1800 : 4 = 450\\text{ Ft/kg}.
$$`,
        figure: (
          <DirectProportionArrows
            topLeft="4 kg"
            topRight="1800 Ft"
            midLeft="1 kg"
            midRight="450 Ft"
            botLeft="7 kg"
            botRight="?"
            op1Left=": 4"
            op1Right=": 4"
            op2Left="· 7"
            op2Right="· 7"
            hideUnknown
            footer="Először ossz 4-gyel 1 kg-ra, aztán szorozz 7-tel!"
          />
        ),
      },
      {
        text: `Most szorozzuk meg az $1\\text{ kg}$ árát $7$-tel:
$$
7 \\cdot 450 = 7 \\cdot 400 + 7 \\cdot 50 = 2800 + 350 = \\mathbf{3150\\text{ Ft}}.
$$`,
      },
      {
        text: `**b)** Nézzük meg, hányszor van meg az $1\\text{ kg}$ ára ($450\\text{ Ft}$) a $2700\\text{ Ft}$-ban:
$$
2700 : 450 = 270 : 45 = \\mathbf{6\\text{ kg}}.
$$
*(Ellenőrzés: $6 \\cdot 450 = 2700\\text{ Ft}$. ✓)*`,
      },
    ],
    answer: `a) $7\\text{ kg}$ barack $3150\\text{ Ft}$-ba kerül; b) $2700\\text{ Ft}$-ért $6\\text{ kg}$ barackot kapunk.`,
  },
  {
    type: 'example',
    title: 'Pénzváltás és egyenletes haladás egységre következtetéssel',
    difficulty: 1,
    basedOn: 'Egységre következtetés és a nyilas táblázat',
    levels: HATODIK,
    problem: `a) Egy pénzváltónál kezelési költség nélkül **$5$ euróért $1950\\text{ Ft}$-ot** kapunk. Hány forintot kapunk **$12$ euróért**?
b) Egy vonat állandó sebességgel haladva **$4$ óra** alatt **$340\\text{ km}$-t** tesz meg. Mennyi idő alatt tesz meg **$595\\text{ km}$-t**?`,
    steps: [
      {
        text: `**a) Pénzváltás:** kezelési költség nélkül a forint összege **egyenesen arányos** az euró mennyiségével.
- $1$ euró értéke: $1950 : 5 = 390\\text{ Ft}$.
- $12$ euró értéke: $12 \\cdot 390 = 10 \\cdot 390 + 2 \\cdot 390 = 3900 + 780 = \\mathbf{4680\\text{ Ft}}$.`,
      },
      {
        text: `**b) Egyenletes haladás:** állandó sebességnél a megtett út és az eltelt idő **egyenesen arányos**.
- $1$ óra alatt megtett út (sebesség): $340 : 4 = 85\\text{ km}$.
- $595\\text{ km}$ megtételéhez szükséges idő:
$$
595 : 85 = \\mathbf{7\\text{ óra}}.
$$
*(Ellenőrzés: $7 \\cdot 85 = 560 + 35 = 595\\text{ km}$. ✓)*`,
      },
    ],
    answer: `a) $12$ euróért $4680\\text{ Ft}$-ot kapunk; b) $595\\text{ km}$-t $7$ óra alatt tesz meg a vonat.`,
  },
  {
    type: 'example',
    title: 'Fordított arányosság: festők és napok száma',
    difficulty: 1,
    basedOn: 'A fordított arányosság',
    levels: FELSO,
    problem: `Egy iskola tornatermét **$3$ festő $10$ nap** alatt festi ki. Hány nap alatt festi ki ugyanazt a tornatermet **$5$ ugyanolyan tempóban dolgozó festő**?`,
    steps: [
      {
        text: `Ellenőrizzük a kapcsolat típusát: ha **többen** festenek, akkor **kevesebb** nap alatt végeznek, tehát a festők száma és a napok száma **fordítottan arányos**.`,
        figure: (
          <InverseProportionBlocks
            title="A tornaterem kifestése: állandó munkamennyiség"
            case1Label="3 festő × 10 nap"
            rows1={3}
            cols1={10}
            case2Label="5 festő × ? nap"
            rows2={5}
            cols2={6}
            totalLabel="Teljes munkamennyiség: 3 · 10 = 30 festő-nap"
            hideUnknown
          />
        ),
      },
      {
        text: `Számoljuk ki a teljes munkát (**1 festő idejét**):
$$
3 \\cdot 10 = 30\\text{ festő-nap} \\quad (\\text{1 festő egyedül } 30\\text{ nap alatt végezne}).
$$`,
      },
      {
        text: `Osszuk szét ezt a $30$ festő-napnyi munkát **$5$ festő** között:
$$
30 : 5 = \\mathbf{6\\text{ nap}}.
$$
*(Ellenőrzés: $5 \\cdot 6 = 30$ festő-nap, ugyanannyi, mint $3 \\cdot 10 = 30$. ✓)*`,
      },
    ],
    answer: `$5$ festő **$6$ nap** alatt festi ki a tornatermet.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Közös osztós gyorsítás: recept átméretezése',
    difficulty: 2,
    basedOn: 'Közös osztós és többszörös gyorsítás',
    levels: NEGYEDIK,
    problem: `Egy palacsintarecept szerint **$6$ adag** palacsintához **$420\\text{ g}$ liszt** és **$9\\text{ dl}$ tej** szükséges.
a) Mennyi liszt és mennyi tej kell **$4$ adag** palacsintához?
b) Mennyi liszt és tej kell **$10$ adag** palacsintához? *(Használd a közös osztós gyorsítást!)*`,
    steps: [
      {
        text: `**a)** A $6$, a $4$ és a $10$ közös osztója a **$2$**, ezért elég **$2$ adagra** lemenni ($: 3$):
- Liszt $2$ adaghoz: $420 : 3 = 140\\text{ g}$.
- Tej $2$ adaghoz: $9 : 3 = 3\\text{ dl}$.
Ebből **$4$ adaghoz** ($\\cdot 2$):
- Liszt: $140 \\cdot 2 = \\mathbf{280\\text{ g}}$, tej: $3 \\cdot 2 = \\mathbf{6\\text{ dl}}$.`,
      },
      {
        text: `**b)** A $2$ adag értékeiből **$10$ adagra** egyetlen szorzással ($\\cdot 5$) jutunk el:
- Liszt: $140 \\cdot 5 = \\mathbf{700\\text{ g}}$.
- Tej: $3 \\cdot 5 = \\mathbf{15\\text{ dl}}$ (azaz $1{,}5\\text{ liter}$).
*(Észreveheted azt is, hogy $10\\text{ adag} = 6\\text{ adag} + 4\\text{ adag}$: $420 + 280 = 700\\text{ g}$ és $9 + 6 = 15\\text{ dl}$. ✓)*`,
      },
    ],
    answer: `a) $4$ adaghoz $280\\text{ g}$ liszt és $6\\text{ dl}$ tej; b) $10$ adaghoz $700\\text{ g}$ liszt és $15\\text{ dl}$ tej kell.`,
  },
  {
    type: 'example',
    title: 'Táblázat ellenőrzése: arányos vagy sem?',
    difficulty: 2,
    basedOn: 'Mikor NEM arányos két mennyiség?',
    levels: NEGYEDIK,
    problem: `Egy játszóházban **belépőjegy** mellett **óránkénti játékdíjat** is kell fizetni. Az alábbi táblázat mutatja a teljes árat:
- $1\\text{ óra} \\to 1500\\text{ Ft}$
- $2\\text{ óra} \\to 2300\\text{ Ft}$
- $3\\text{ óra} \\to 3100\\text{ Ft}$

a) **Egyenesen arányos-e** a fizetett összeg az eltöltött órák számával? Indokold!
b) Mennyibe kerül a **$5\\text{ órás}$** tartózkodás, és mennyi a belépőjegy alapdíja?`,
    steps: [
      {
        text: `**a)** Használjuk a „duplázási próbát”!
Ha $1$ óra $1500\\text{ Ft}$, akkor egyenes arányosságnál $2$ órának pontosan $2 \\cdot 1500 = 3000\\text{ Ft}$-nak kellene lennie. A táblázatban viszont $2$ óra csak **$2300\\text{ Ft}$**! Tehát a két mennyiség **NEM egyenesen arányos**.`,
        figure: (
          <ProportionTableCard
            title="Játszóházi belépés ára"
            row1Header="Idő (óra)"
            row2Header="Teljes ár (Ft)"
            badgeText="NEM arányos!"
            badgeTone="rose"
            cols={[
              { top: '1', bottom: '1500' },
              { top: '2', bottom: '2300' },
              { top: '3', bottom: '3100' },
              { top: '5', bottom: '?' },
            ]}
            footer="1500 · 2 = 3000 ≠ 2300 → fix belépőjegy is van az óradíj mellett!"
          />
        ),
      },
      {
        text: `**b)** Nézzük meg, mennyivel nő az ár **minden plusz $1$ órával**:
- $2300 - 1500 = 800\\text{ Ft}$
- $3100 - 2300 = 800\\text{ Ft}$
Tehát **egy óra díja $800\\text{ Ft}$**, az $1$ órás árból pedig az alapdíj: $1500 - 800 = \\mathbf{700\\text{ Ft}}$.`,
      },
      {
        text: `Ezek után **$5$ óra** ára:
$$
700 + 5 \\cdot 800 = 700 + 4000 = \\mathbf{4700\\text{ Ft}}.
$$
*(Vagy $3$ óra $+ 2$ óra díja: $3100 + 2 \\cdot 800 = 3100 + 1600 = 4700\\text{ Ft}$. ✓)*`,
      },
    ],
    answer: `a) Nem egyenesen arányos, mert $2$ óra ára nem kétszerese $1$ óra árának; b) az alapdíj $700\\text{ Ft}$, és $5$ óra $4700\\text{ Ft}$-ba kerül.`,
  },
  {
    type: 'example',
    title: 'Sebesség és menetidő: fordított arányosság nyilas táblával',
    difficulty: 2,
    basedOn: 'A fordított arányosság',
    levels: FELSO,
    problem: `Egy kirándulóbusz két város közötti távolságot **$60\\text{ km/h}$** átlagsebességgel **$4$ óra** alatt tesz meg.
a) Mennyi idő alatt tenné meg ugyanezt az utat **$80\\text{ km/h}$** átlagsebességgel?
b) Mekkora átlagsebességgel kellene haladnia, ha **$2\\text{ óra } 30\\text{ perc}$** ($2{,}5$ óra) alatt szeretne odaérni?`,
    steps: [
      {
        text: `**a)** Mivel az út hossza állandó, **nagyobb sebességgel kevesebb idő** alatt ér oda a busz → **fordított arányosság**!
Az állandó szorzat itt a két város távolsága:
$$
60 \\cdot 4 = 240\\text{ km}.
$$`,
        figure: (
          <InverseProportionArrows
            topLeft="60 km/h"
            topRight="4 óra"
            midLeft="1 km/h"
            midRight="240 óra"
            botLeft="80 km/h"
            botRight="3 óra"
            op1Left=": 60"
            op1Right="· 60"
            op2Left="· 80"
            op2Right=": 80"
            footer="A távolság állandó: 60 · 4 = 80 · 3 = 240 km."
          />
        ),
      },
      {
        text: `$80\\text{ km/h}$ sebességgel a menetidő:
$$
240 : 80 = \\mathbf{3\\text{ óra}}.
$$`,
      },
      {
        text: `**b)** Váltsuk át az időt órába: $2\\text{ óra } 30\\text{ perc} = 2{,}5\\text{ óra}$.
A szükséges sebesség:
$$
240 : 2{,}5 = 480 : 5 = \\mathbf{96\\text{ km/h}}.
$$
*(Ellenőrzés: $96 \\cdot 2{,}5 = 96 \\cdot 2 + 48 = 192 + 48 = 240\\text{ km}$. ✓)*`,
      },
    ],
    answer: `a) $3$ óra alatt; b) $96\\text{ km/h}$ átlagsebességgel kellene haladnia.`,
  },
  {
    type: 'example',
    title: 'Kettős próba: ugyanabban a szövegben egyenes és fordított',
    difficulty: 2,
    basedOn: 'Egyenes vagy fordított? Felismerés szövegből és csapdák',
    levels: HATODIK,
    problem: `Egy cukrászüzemben **$4$ egyforma csomagológép $6$ óra** alatt **$1200$ doboz** bonbont csomagol be.
a) Mennyi idő alatt csomagol be **$3$ ilyen gép** ugyanannyi ($1200$) dobozt?
b) Mennyi dobozt csomagol be **$4$ gép $10$ óra** alatt?`,
    steps: [
      {
        text: `**a)** Itt a dobozok száma **változatlan ($1200$ doboz)**, csak a gépek száma csökken $4$-ről $3$-ra. Kevesebb gépnek **több idő** kell → **fordított arányosság**!
- $1$ gépnek egyedül: $4 \\cdot 6 = 24\\text{ óra}$ kellene.
- $3$ gép együtt: $24 : 3 = \\mathbf{8\\text{ óra}}$ alatt végez.`,
      },
      {
        text: `**b)** Itt a gépek száma **változatlan ($4$ gép)**, csak a munkaidő nő $6$ óráról $10$ órára. Több idő alatt **több doboz** készül → **egyenes arányosság**!`,
        figure: (
          <ProportionTableCard
            title="4 gép termelése (b kérdés)"
            row1Header="Idő (óra)"
            row2Header="Doboz (db)"
            badgeText="Egyenes arány"
            badgeTone="emerald"
            cols={[
              { top: '6', bottom: '1200' },
              { top: '1', bottom: '200' },
              { top: '10', bottom: '?' },
            ]}
            footer="4 gépnél az idő és a becsomagolt dobozok száma egyenesen arányos."
          />
        ),
      },
      {
        text: `Következtessünk $1$ órára: $4$ gép $1$ óra alatt $1200 : 6 = 200$ dobozt csomagol.
Így $10$ óra alatt: $10 \\cdot 200 = \\mathbf{2000\\text{ doboz}}$.`,
      },
    ],
    answer: `a) $3$ gép $8$ óra alatt; b) $4$ gép $10$ óra alatt $2000$ dobozt csomagol be.`,
  },
  {
    type: 'example',
    title: 'Táblázatok és grafikonok azonosítása képlettel',
    difficulty: 2,
    basedOn: 'Állandó hányados, állandó szorzat és grafikonok',
    levels: NYOLCADIK,
    problem: `Az alábbi három táblázat három különböző kapcsolatot ír le $x$ és $y$ között. Állapítsd meg mindegyikről, hogy **egyenes arányosság**, **fordított arányosság**, vagy **nem arányos** kapcsolat-e, és pótold a hiányzó $?$ értéket!
- **I. táblázat:** $(2; 15)$, $(5; 6)$, $(10; ?)$
- **II. táblázat:** $(2; 700)$, $(4; 1400)$, $(7; ?)$
- **III. táblázat:** $(1; 1200)$, $(2; 1900)$, $(4; ?)$ *(egyforma különbséggel növekszik)*`,
    steps: [
      {
        text: `**I. táblázat:** Ellenőrizzük a szorzatot: $2 \\cdot 15 = 30$, $5 \\cdot 6 = 30$. Mivel $x \\cdot y = 30$ állandó, ez **fordított arányosság**!
Tehát $10 \\cdot ? = 30 \\implies ? = 30 : 10 = \\mathbf{3}$. (Grafikonja hiperbola-ív.)`,
      },
      {
        text: `**II. táblázat:** Ellenőrizzük a hányadost: $\\frac{700}{2} = 350$, $\\frac{1400}{4} = 350$. Mivel $\\frac{y}{x} = 350$ állandó, ez **egyenes arányosság** ($y = 350x$)!
Tehát $? = 7 \\cdot 350 = \\mathbf{2450}$. (Grafikonja origón átmenő egyenes.)`,
      },
      {
        text: `**III. táblázat:** Se a hányados ($1200 \\neq 950$), se a szorzat ($1200 \\neq 3800$) nem állandó! Minden $+1$ lépésnél $+700$-zal nő az érték ($y = 700x + 500$), tehát **nem arányos** (grafikonja nem az origóból induló egyenes).
Így $x = 4$-hez $700 \\cdot 4 + 500 = \\mathbf{3300}$ tartozik.`,
        figure: <ProportionGraphCompare mode="all-three" />,
      },
    ],
    answer: `I. fordított arányosság ($?=3$); II. egyenes arányosság ($?=2450$); III. nem arányos kapcsolat ($?=3300$).`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Közös osztóra ugrás és ár-összehasonlítás',
    difficulty: 3,
    basedOn: 'Közös osztós és többszörös gyorsítás',
    levels: NEGYEDIK,
    problem: `Az A boltban **$6$ csomag** gyümölcslé **$2100\\text{ Ft}$-ba** kerül. A B boltban ugyanabból a gyümölcsléből **$4$ csomag $1480\\text{ Ft}$-ba** kerül.
a) Mennyibe kerül **$9$ csomag** gyümölcslé az **A boltban**?
b) **Melyik boltban olcsóbb** $12$ csomag gyümölcslé, és **mennyivel**?`,
    steps: [
      {
        text: `**a)** Az A boltban a $6$ és a $9$ közös osztója a $3$ (de lemehetünk $1$ csomagra is!).
- $6$ csomag $\\to 2100\\text{ Ft}$
- Felezve ($: 2$): $3$ csomag $\\to 1050\\text{ Ft}$
- Háromszorozva ($\\cdot 3$): $9$ csomag $\\to 3 \\cdot 1050 = \\mathbf{3150\\text{ Ft}}$.
*(Ellenőrzés $1$-re osztással: $2100 : 6 = 350\\text{ Ft/csomag}$, és $9 \\cdot 350 = 3150\\text{ Ft}$. ✓)*`,
      },
      {
        text: `**b)** Számoljuk ki **$12$ csomag** árát mindkét boltban közvetlen szorzással (hiszen $12 = 2 \\cdot 6$ és $12 = 3 \\cdot 4$!):
- **A bolt:** $12$ csomag $= 2 \\cdot 2100 = \\mathbf{4200\\text{ Ft}}$.
- **B bolt:** $12$ csomag $= 3 \\cdot 1480 = 3 \\cdot 1400 + 3 \\cdot 80 = 4200 + 240 = \\mathbf{4440\\text{ Ft}}$.`,
      },
      {
        text: `Hasonlítsuk össze a két árat:
$$
4440 - 4200 = \\mathbf{240\\text{ Ft}}.
$$
Tehát az **A boltban $240\\text{ Ft}$-tal olcsóbb** a $12$ csomag gyümölcslé.`,
      },
    ],
    answer: `a) $9$ csomag az A boltban $3150\\text{ Ft}$; b) az A boltban olcsóbb $12$ csomag, pontosan **$240\\text{ Ft}$-tal**.`,
  },
  {
    type: 'example',
    title: 'Takarmánykészlet változó létszámmal (6. osztály)',
    difficulty: 3,
    basedOn: 'Egyenes vagy fordított? Felismerés szövegből és csapdák',
    levels: HATODIK,
    problem: `Egy tanyán **$12$ lónak $15$ napra** elegendő széna van a pajtában. **Még a legelején** (az etetés megkezdése előtt) eladnak **$2$ lovat**, vagyis csak $10$ ló marad, **majd $6$ nap múlva** hoznak **$5$ új lovat**. Összesen **hány napra** lesz így elég a széna?`,
    steps: [
      {
        text: `Számoljuk ki a teljes készletet **ló-nap** egységben (fordított arányosság: kevesebb lónak több napig elég):
$$
12 \\cdot 15 = 180\\text{ ló-napnyi széna van összesen.}
$$`,
      },
      {
        text: `Az első **$6$ napban** $12 - 2 = \\mathbf{10}$ ló eszi a szénát:
$$
10 \\cdot 6 = 60\\text{ ló-napnyi széna fogy el.}
$$
A maradék készlet: $180 - 60 = \\mathbf{120\\text{ ló-nap}}$.`,
      },
      {
        text: `A $6$. nap után hoznak még $5$ lovat, így mostantól $10 + 5 = \\mathbf{15}$ ló eszi a maradék $120$ ló-napnyi szénát:
$$
120 : 15 = \\mathbf{8\\text{ napig}} \\text{ elég még.}
$$
Összesen tehát $6 + 8 = \\mathbf{14\\text{ napra}}$ volt elég a széna.`,
      },
    ],
    answer: `Összesen **$14$ napra** lesz elég a széna (az első $6$ nap után még $8$ napig).`,
  },
  {
    type: 'example',
    title: 'Kétszeres összetett arányosság: gépek, órák és alkatrészek',
    difficulty: 3,
    basedOn: 'Hármasszabály és összetett munkavégzési feladatok',
    levels: NYOLCADIK,
    problem: `Egy üzemben **$3$ egyforma CNC-gép $4$ óra** alatt összesen **$240$ alkatrészt** gyárt le.
a) Hány alkatrészt gyárt le **$5$ ilyen gép $6$ óra** alatt?
b) Hány óra alatt gyárt le **$4$ ilyen gép $400$ alkatrészt**?`,
    steps: [
      {
        text: `**a)** Számoljuk ki a közös alapegységet: mennyit gyárt **$1$ gép $1$ óra alatt**!
- $3$ gép $4$ óra alatt $\\to 240$ db
- $1$ gép $4$ óra alatt ($: 3$) $\\to 80$ db
- $1$ gép $1$ óra alatt ($: 4$) $\\to 20$ db.
Ebből **$5$ gép $6$ óra alatt**:
$$
20 \\cdot 5 \\cdot 6 = \\mathbf{600\\text{ alkatrész}}.
$$`,
      },
      {
        text: `**b)** $4$ gép $1$ óra alatt $4 \\cdot 20 = 80$ alkatrészt gyárt le.
A $400$ alkatrészhez szükséges idő:
$$
400 : 80 = \\mathbf{5\\text{ óra}}.
$$
*(Ellenőrzés: $4\\text{ gép} \\cdot 5\\text{ óra} \\cdot 20\\text{ db/(gép·óra)} = 400$ db. ✓)*`,
      },
    ],
    answer: `a) $600$ alkatrészt; b) $5$ óra alatt gyártanak le $400$ alkatrészt.`,
  },
  {
    type: 'example',
    title: 'Kettős váltás: munkások érkezése munka közben (8. osztály)',
    difficulty: 3,
    basedOn: 'Hármasszabály és összetett munkavégzési feladatok',
    levels: NYOLCADIK,
    problem: `Egy építkezésen **$9$ munkás** egy feladatot **$16$ nap** alatt tudna elvégezni. **$4$ nap** közös munka után azonban megbetegszik **$3$ munkás**, ezért a többiek egyedül folytatják $5$ napig. A $9$. nap végén megérkezik **$4$ új munkás** segíteni. **Összesen hány nap** alatt készül el a teljes feladat?`,
    steps: [
      {
        text: `Számoljuk ki az **állandó szorzatot** (teljes munkamennyiséget):
$$
9 \\cdot 16 = 144\\text{ munkanap.}
$$`,
        figure: (
          <WorkStageTimeline
            title="Építkezés szakaszai (144 munkanap)"
            totalWorkLabel="Teljes munka: 9 · 16 = 144 munkanap"
            stage1Title="1–2. szakasz (9 nap)"
            stage1Detail="36 + 30 = 66 munkanap"
            stage1Share={0.46}
            stage2Title="Maradék: 78 munkanap"
            stage2Detail="10 munkás · 7,8 nap"
            footer="Összesen: 4 + 5 + 7,8 = 16,8 nap."
          />
        ),
      },
      {
        text: `Követjük az egyes szakaszokban elvégzett munkát:
- **1. szakasz ($4$ nap):** $9$ munkás dolgozik $\\implies 9 \\cdot 4 = 36$ munkanap készül el.
- **2. szakasz ($5$ nap):** $9 - 3 = 6$ munkás dolgozik $\\implies 6 \\cdot 5 = 30$ munkanap készül el.
Eddig elkészült: $36 + 30 = 66$ munkanap, összesen $4 + 5 = 9$ nap telt el.`,
      },
      {
        text: `**Maradék munka és 3. szakasz:**
- Hátravan még: $144 - 66 = 78$ munkanap.
- A $9$. nap végén $6 + 4 = \\mathbf{10}$ munkás dolgozik tovább.
- Szükséges további napok: $78 : 10 = \\mathbf{7{,}8\\text{ nap}}$ (vagyis a $8$. napon fejezik be, pontosan $7{,}8$ munkanap alatt).
Összes időtartam: $4 + 5 + 7{,}8 = \\mathbf{16{,}8\\text{ nap}}$. *(Ellenőrzés: $36 + 30 + 78 = 144$ munkanap. ✓)*`,
      },
    ],
    answer: `A teljes feladat **$16{,}8$ nap** alatt készül el (vagyis a $17$. napon fejezik be).`,
  },
  {
    type: 'example',
    title: 'Csapdák felismerése és ellenőrzés: állandó idő, fix díj, arányosság',
    difficulty: 3,
    basedOn: 'Arányosság ellenőrzési stratégiák',
    levels: FELSO,
    problem: `Az alábbi három rövid kérdés közül mindegyik másképp működik! Döntsd el, melyik **egyenes**, melyik **fordított** és melyik **nem arányos**, majd számold ki a választ!
a) Egy kerti kötélre kiteregetett **$5$ póló $3$ óra** alatt szárad meg a napon. Mennyi idő alatt szárad meg **$10$ ugyanolyan póló** egyszerre kiterítve?
b) Egy szerelő **$4000\\text{ Ft}$ kiszállási díjat** és óránként **$6000\\text{ Ft}$ munkadíjat** kér. Ha $2$ óra munka $16\\,000\\text{ Ft}$, mennyi $4$ óra munka?
c) **$8$ csap $45$ perc** alatt tölt meg egy tartályt. Hány **óra** alatt tölti meg **$5$ ilyen csap**?`,
    steps: [
      {
        text: `**a) Nem arányos (állandó idő):** a nap egyszerre szárítja mind a $10$ pólót, így a száradási idő nem duplázódik és nem is feleződik — ugyanúgy **$3$ óra** alatt száradnak meg!`,
      },
      {
        text: `**b) Nem arányos (fix alapdíj):** a $4000\\text{ Ft}$-os kiszállási díjat csak **egyszer** kell kifizetni!
$$
4000 + 4 \\cdot 6000 = 4000 + 24\\,000 = \\mathbf{28\\,000\\text{ Ft}} \\quad (\\text{nem } 32\\,000\\text{ Ft!}).
$$`,
      },
      {
        text: `**c) Fordított arányosság + mértékegység-váltás:**
Teljes munka: $8 \\cdot 45 = 360$ csap-perc.
$5$ csappal: $360 : 5 = 72\\text{ perc}$.
Váltsuk át **órába**: $72\\text{ perc} = 60\\text{ perc} + 12\\text{ perc} = 1\\text{ óra } 12\\text{ perc} = \\mathbf{1{,}2\\text{ óra}}$.
*(Visszaellenőrzés: $5 \\cdot 72 = 360 = 8 \\cdot 45$. ✓)*`,
      },
    ],
    answer: `a) Nem arányos, $3$ óra; b) nem arányos, $28\\,000\\text{ Ft}$; c) fordított arányosság, $1{,}2$ óra ($1$ óra $12$ perc).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Különbözetből számol arányos szorzás helyett',
    levels: NEGYEDIK,
    wrong: `„Ha $2$ füzet $700\\text{ Ft}$, akkor $5$ füzet $700 + 3 = 703\\text{ Ft}$ (vagy mert $3$-mal több, $700 + 300 = 1000\\text{ Ft}$).”`,
    why: `Minden egyes újabb füzet annyiba kerül, amennyi **$1$ füzet ára**, nem $1$ vagy $100\\text{ Ft}$-ba!`,
    right: `Először $1$ füzet ára: $700 : 2 = 350\\text{ Ft}$, majd $5$ füzet ára: $5 \\cdot 350 = \\mathbf{1750\\text{ Ft}}$.`,
  },
  {
    type: 'mistake',
    title: 'Fordított arányosságnál is egyenesen szoroz',
    levels: FELSO,
    wrong: `„Ha $6$ gép $12$ óra alatt végez, akkor $4$ gép $12 : 6 \\cdot 4 = 8$ óra alatt végez.”`,
    why: `Ha **kevesebb** gép dolgozik ($6 \\to 4$), akkor **nem lehet rövidebb** a munkaidő ($12 \\to 8$)! Ez fordított arányosság.`,
    right: `Teljes munka: $6 \\cdot 12 = 72$ gép-óra. $4$ géppel: $72 : 4 = \\mathbf{18\\text{ óra}}$.`,
  },
  {
    type: 'mistake',
    title: 'A maradék időt és a teljes munkaidőt összekeveri',
    levels: FELSO,
    wrong: `„$8$ munkás $3$ napig dolgozott, a maradék munka $6$ munkással még $12$ napig tartott — tehát a válasz a teljes munkaidőre: $12$ nap.”`,
    why: `A $12$ nap csak a **maradék** munkához szükséges idő! A kérdés viszont gyakran a **teljes** munkaidőre (az elejétől a végéig) kérdez rá.`,
    right: `Mindig húzd alá a kérdésben a *„még hány napig”* vagy az *„összesen hány napig”* szavakat! Teljes idő: $3 + 12 = \\mathbf{15\\text{ nap}}$.`,
  },
  {
    type: 'mistake',
    title: 'Nem az origóból induló egyenest is egyenes arányosságnak nézi',
    levels: NYOLCADIK,
    wrong: `„A grafikon egy szép egyenes vonal, tehát biztosan egyenes arányosságot ábrázol!”`,
    why: `Az egyenes arányosság ($y = k \\cdot x$) grafikonja **nem csak egyenes**, hanem kötelezően átmegy az **origón $(0; 0)$** is! Ha $(0; 5)$-ből indul ($y = ax + 5$), akkor a $\\frac{y}{x}$ hányados nem állandó.`,
    right: `Mindig ellenőrizd a grafikonon, hogy $x = 0$-hoz $y = 0$ tartozik-e, és állandó-e az $\\frac{y}{x}$ hányados!`,
  },
  {
    type: 'tip',
    title: 'A 3 másodperces józanész-próba',
    levels: NEGYEDIK,
    body: `Mielőtt leírod a végeredményt, kérdezd meg magadtól:
- **Egyenes arányosság:** *„Többet vettem → biztosan többet kell fizetnem?”*
- **Van-e csapda?** *„Nincs-e fix alapdíj vagy állandó különbség (pl. életkor)?”*
- **Mértékegység:** egyforma egységben számoltam végig ($\\text{óra}$–$\\text{perc}$, $\\text{kg}$–$\\text{dkg}$, $\\text{Ft}$)?`,
  },
  {
    type: 'tip',
    title: 'A 3 másodperces józanész-próba',
    levels: FELSO,
    body: `Mielőtt leírod a végeredményt, kérdezd meg magadtól:
- **Egyenesnél:** *„Többet vettem → biztosan többet kell fizetnem?”*
- **Fordítottnál:** *„Többen dolgoznak → biztosan kevesebb idő alatt végeznek?”*
- **Mértékegység:** egyforma egységben számoltam végig ($\\text{óra}$–$\\text{perc}$, $\\text{kg}$–$\\text{dkg}$, $\\text{Ft}$)?`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Egyenes arányosság és táblázat a boltban (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `a) Egy pékségben **$4$ darab** túrós batyu **$1120\\text{ Ft}$-ba** kerül. Mennyibe kerül **$6$ darab** ugyanilyen túrós batyu?
b) Az alábbi két állítás közül döntsd el, melyik igaz (**I**) és melyik hamis (**H**):
   1. *Ha $1\\text{ méter}$ szalag $240\\text{ Ft}$, akkor a megvásárolt szalag hossza és a fizetett ár egyenesen arányos.*
   2. *Peti $8$ éves, nővére $12$ éves. Amikor Peti kétszer annyi idős ($16$ éves) lesz, a nővére is kétszer annyi idős ($24$ éves) lesz.*`,
    steps: [
      {
        text: `**a)** Számoljuk ki **$1$ túrós batyu** árát:
$$
1120 : 4 = 280\\text{ Ft}.
$$
Ebből **$6$ darab** batyu ára:
$$
6 \\cdot 280 = 6 \\cdot 200 + 6 \\cdot 80 = 1200 + 480 = \\mathbf{1680\\text{ Ft}}.
$$
*(Gyors út: $2$ batyu a fele, $560\\text{ Ft}$; így $6$ batyu $= 3 \\cdot 560 = 1680\\text{ Ft}$. ✓)*`,
      },
      {
        text: `**b) 1. állítás:** Ha kétszer akkora szalagot veszünk, kétszer annyit fizetünk ($0\\text{ m} \\to 0\\text{ Ft}$), tehát **Igaz (I)**.
**2. állítás:** Amikor Peti $8$-ról $16$ éves lesz, $+8$ év telik el, így a nővére $12 + 8 = 20$ éves lesz, nem $24$! (A korkülönbség állandó, az életkorok nem arányosak.) Tehát **Hamis (H)**.`,
      },
    ],
    answer: `a) $6$ túrós batyu $1680\\text{ Ft}$; b) 1. Igaz (I), 2. Hamis (H).`,
    scoring: [
      `a) 3 pont: 1 pont az 1 darab árának kiszámításáért ($280$ Ft), 1 pont a szorzásért ($6 \\cdot 280$), 1 pont a helyes végeredményért ($1680$ Ft).`,
      `b) 2 pont: 1 pont az 1. állítás helyes megítéléséért (I), 1 pont a 2. állítás helyes megítéléséért (H).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Egyenes és fordított arányosság a gyakorlatban (6. osztályos felvételi)',
    points: 5,
    levels: HATODIK,
    problem: `a) Egy kerti medencét **$4$ egyforma csap** egyszerre nyitva **$9$ óra** alatt tölt meg. Hány óra alatt tölti meg ugyanazt a medencét **$6$ ilyen csap**? *(Írd le a számolás menetét!)*
b) Egy autó állandó sebességgel haladva **$3$ óra** alatt **$225\\text{ km}$-t** tesz meg. Hány kilométert tesz meg ugyanezzel a sebességgel **$5$ óra** alatt?`,
    steps: [
      {
        text: `**a)** A csapok száma és a töltési idő **fordítottan arányos** (több csappal gyorsabban megtelik).
1 csap egyedül $4 \\cdot 9 = 36$ óra alatt töltené meg a medencét.
$6$ csap együtt:
$$
36 : 6 = \\mathbf{6\\text{ óra}} \\text{ alatt tölti meg.}
$$`,
      },
      {
        text: `**b)** Állandó sebességnél a megtett út és az idő **egyenesen arányos**.
1 óra alatt megtett út (sebesség): $225 : 3 = 75\\text{ km}$.
$5$ óra alatt:
$$
5 \\cdot 75 = \\mathbf{375\\text{ km}}.
$$`,
      },
    ],
    answer: `a) $6$ óra alatt; b) $375\\text{ km}$-t tesz meg.`,
    scoring: [
      `a) 3 pont: 1 pont a fordított arányosság felismeréséért ($4 \\cdot 9 = 36$ csap-óra), 1 pont a $6$-tal való osztásért, 1 pont a helyes válaszért ($6$ óra).`,
      `b) 2 pont: 1 pont az $1$ órás út ($75$ km) kiszámításáért, 1 pont a helyes válaszért ($375$ km).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Változó munkáslétszám és arányossági táblázat (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Egy útburkoló csapatban **$8$ munkás $12$ nap** alatt végez egy szakaszon. **$3$ nap** közös munka után $2$ munkást áthelyeznek máshova, így csak **$6$ munkás** dolgozik tovább. Hány nap alatt készül el a **teljes** munka? *(Írd le a számolás menetét!)*
b) Egy egyenes arányossági táblázatban $x = 6$-hoz $y = 45$ tartozik. Mennyi az $y$ értéke, ha $x = 14$, és mennyi az $x$, ha $y = 120$?`,
    steps: [
      {
        text: `**a)** Teljes munkamennyiség: $8 \\cdot 12 = 96$ munkanap.
Az első $3$ napban $8$ munkás elvégzett $8 \\cdot 3 = 24$ munkanapnyi munkát.
Maradék munka: $96 - 24 = 72$ munkanap.
A megmaradt $6$ munkásnak ehhez még $72 : 6 = \\mathbf{12\\text{ nap}}$ kell.
A **teljes** munkaidő: $3 + 12 = \\mathbf{15\\text{ nap}}$.`,
      },
      {
        text: `**b)** Állandó hányados:
$$
k = \\frac{y}{x} = \\frac{45}{6} = \\frac{15}{2} = 7{,}5.
$$
- Ha $x = 14$: $y = 14 \\cdot 7{,}5 = 14 \\cdot 7 + 14 \\cdot 0{,}5 = 98 + 7 = \\mathbf{105}$.
- Ha $y = 120$: $x = 120 : 7{,}5 = 240 : 15 = \\mathbf{16}$.`,
      },
    ],
    answer: `a) A teljes munka $15$ nap alatt készül el; b) $x = 14 \\implies y = 105$, illetve $y = 120 \\implies x = 16$.`,
    scoring: [
      `a) 4 pont: 1 pont a teljes munka ($96$ munkanap) és a $3$ napi munka ($24$) kiszámításáért, 1 pont a maradékért ($72$), 1 pont a maradék időért ($12$ nap), 1 pont a teljes időért ($3 + 12 = 15$ nap).`,
      `b) 2 pont: 1 pont az $y = 105$ értékért ($x = 14$ esetén), 1 pont az $x = 16$ értékért ($y = 120$ esetén).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha szeretnéd átismételni az elméleti összefoglalót, a szabályokat és a táblázatokat, térj vissza a Tananyag fülre.`,
  },
];
