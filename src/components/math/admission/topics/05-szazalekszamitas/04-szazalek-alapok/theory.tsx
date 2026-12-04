import type { ExamType, LessonBlock } from '../../../types';
import {
  BenchmarkPercentCards,
  PercentBarModel,
  PercentHundredGrid,
  PercentTriangleDiagram,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**A százalék jelentése:** az $1\\%$ egy egész **századrésze**: $1\\% = \\frac{1}{100} = 0{,}01$; a $100\\%$ maga a teljes egész.`,
  `**Nevezetes százalékok (kapcsolat a 2.6-os törtrészekkel):** $50\\% = \\frac{1}{2}$, $25\\% = \\frac{1}{4}$, $75\\% = \\frac{3}{4}$, $20\\% = \\frac{1}{5}$, $10\\% = \\frac{1}{10}$.`,
  `**Fejszámolási építőkockák:** először számold ki a $10\\%$-ot (osztás $10$-zel) és az $1\\%$-ot (osztás $100$-zal), majd rakd össze belőlük a kívánt százalékot (pl. $35\\% = 3 \\cdot 10\\% + 5\\%$).`,
  `**A három szereplő:** a **százalékalap ($A$)** mindig a $100\\%$-os egész; a **százalékérték ($P$)** a kiemelt rész; a **százalékláb ($p\\%$)** a viszonyszám.`,
  `**Három alaptípus következtetéssel:** $P$-hez keresd az $1\\%$-ot és szorozd $p$-vel; $A$-hoz oszd el $P$-t $p$-vel ($1\\%$), majd szorozd $100$-zal; $p\\%$-hoz írd fel a $\\frac{P}{A}$ törtet és bővítsd $100$-adra.`,
];

const SUMMARY_NYOLCADIK = [
  `**Gyors átváltások:** százalék $\\to$ tizedes tört: **osztás $100$-zal** ($12{,}5\\% = 0{,}125$; $150\\% = 1{,}5$; $0{,}4\\% = 0{,}004$); tizedes tört $\\to$ százalék: **szorzás $100$-zal** ($0{,}35 = 35\\%$).`,
  `**Extra nevezetesek:** $12{,}5\\% = \\frac{1}{8}$, $37{,}5\\% = \\frac{3}{8}$, $62{,}5\\% = \\frac{5}{8}$, $87{,}5\\% = \\frac{7}{8}$, $33{,}\\dot{3}\\% = \\frac{1}{3}$.`,
  `**Százalékháromszög és szorzó-módszer:** $P = A \\cdot \\frac{p}{100}$, $A = P : \\frac{p}{100}$, és $p\\% = \\frac{P}{A} \\cdot 100\\%$.`,
  `**Kiegészítés $100\\%$-ra és összehasonlítás:** ha egy osztály $45\\%$-a fiú, akkor $55\\%$-a lány; ha $a$-nak a $15\\%$-a adott, az $A = P : 0{,}15$ osztással azonnal visszakapható.`,
  `**Arany ellenőrzés:** mindig tisztázd, **mi a $100\\%$** (*„minek a”* százaléka), és ellenőrizd a józan ésszel: $100\\%$-nál kisebb rész $< A$, nagyobb rész $> A$.`,
];

/**
 * 5.4 A százalék: százalékérték, alap, százalékláb – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői pontosan idézik – módosításkor ott is igazítsd!
 */
export const szazalekAlapokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Bolti árcédulákon (*„$-25\\%$”*), telefonod akkumulátorán (*„$80\\%$”*) és dolgozatok értékelésénél nap mint nap találkozol a **százalék** jellel. A **2.6-os** leckében már láttad, hogyan számoljuk ki egy mennyiség felét ($\\frac{1}{2}$) vagy negyedét ($\\frac{1}{4}$). A százalék ugyanezt a törtrészes gondolatot teszi egységessé: **mindent századrészekben mérünk**, hogy könnyedén összehasonlíthassunk különböző méretű mennyiségeket.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a százalékszámítás önálló **5 pontos szöveges feladatként** (6. feladat) és az **adatelemző feladat** kérdéseiben is szinte minden évben megjelenik. Az alapokat biztosan kell kezelned mind **következtetéssel**, mind a gyors **szorzó-módszerrel**, különösen akkor, ha $100\\%$-nál nagyobb, $1\\%$-nál kisebb vagy tizedesvesszős százalékokkal ($12{,}5\\%$, $150\\%$, $0{,}4\\%$) számolsz.`,
  },

  // ── 1. Mi a százalék? Századrész és nevezetes százalékok ────
  { type: 'section', title: 'Mi a százalék? Századrész és nevezetes százalékok' },
  {
    type: 'definition',
    term: 'Százalék (1%)',
    body: `A **százalék** latin eredetű szó (*per centum* = „százra vetítve”). Egy **százalék ($1\\%$)** azt jelenti, hogy egy teljes egészet $100$ egyenlő részre osztunk, és abból **$1$ részt** veszünk:

$$
1\\% = \\frac{1}{100} = 0{,}01
$$

A teljes egész mindig **$100\\%$-nak** felel meg ($\\frac{100}{100} = 1$).`,
  },
  {
    type: 'figure',
    figure: <PercentHundredGrid filledCount={37} title="A 37% jelentése a 10×10-es százas rácson" />,
    caption: 'A $100$ egyforma négyzetből $37$ van kiszínezve: ez pontosan a $\\frac{37}{100} = 0{,}37 = 37\\%$ rész.',
  },
  {
    type: 'rule',
    title: 'Nevezetes százalékok – kapcsolat a 2.6-os törtrészekkel',
    body: `Mivel a százalék nevezője mindig $100$, a leggyakoribb százalékok egyszerűsítve a **2.6** leckéből már jól ismert törtrészeket adják. Ha ezeket kívülről tudod, másodpercek alatt számolsz velük fejben is:

| Százalék | Századrész alak | Egyszerűsített tört | Tizedes tört | Fejszámolási jelentés |
|---|---|---|---|---|
| $100\\%$ | $\\frac{100}{100}$ | $1$ | $1$ | a teljes egész |
| $75\\%$ | $\\frac{75}{100}$ | $\\frac{3}{4}$ | $0{,}75$ | háromnegyede |
| $50\\%$ | $\\frac{50}{100}$ | $\\frac{1}{2}$ | $0{,}5$ | a fele ($: 2$) |
| $25\\%$ | $\\frac{25}{100}$ | $\\frac{1}{4}$ | $0{,}25$ | a negyede ($: 4$) |
| $20\\%$ | $\\frac{20}{100}$ | $\\frac{1}{5}$ | $0{,}2$ | az ötöde ($: 5$) |
| $10\\%$ | $\\frac{10}{100}$ | $\\frac{1}{10}$ | $0{,}1$ | a tizede ($: 10$) |
| $5\\%$ | $\\frac{5}{100}$ | $\\frac{1}{20}$ | $0{,}05$ | a huszada ($: 20$, vagy a $10\\%$ fele) |
| $1\\%$ | $\\frac{1}{100}$ | $\\frac{1}{100}$ | $0{,}01$ | a százada ($: 100$) |`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <BenchmarkPercentCards />,
    caption: 'A négy leggyakoribb nevezetes százalék fejszámoláshoz: $50\\%$, $25\\%$, $20\\%$ és $10\\%$.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <BenchmarkPercentCards showEighth />,
    caption: 'A 8. osztályban a $12{,}5\\% = \\frac{1}{8} = 0{,}125$ átváltás is kötelező alapfegyver!',
  },
  {
    type: 'tip',
    levels: HATODIK,
    title: 'Fejszámolás 10%-os és 1%-os építőkockákkal',
    body: `Bármely egész százalékot gyorsan kiszámolhatsz, ha a $10\\%$ és az $1\\%$ segítségével „legózod” össze:
- **Mennyi $300\\text{ Ft}$-nak a $15\\%$-a?** A $10\\%$ egyenlő $300 : 10 = 30\\text{ Ft}$, az $5\\%$ ennek a fele ($15\\text{ Ft}$), így $15\\% = 30 + 15 = 45\\text{ Ft}$.
- **Mennyi $400\\text{-nak}$ a $32\\%$-a?** A $10\\% = 40$, tehát $30\\% = 3 \\cdot 40 = 120$; az $1\\% = 4$, tehát $2\\% = 8$. Összesen $120 + 8 = 128$.`,
  },

  // ── 2. Átváltás százalék, tört és tizedes tört között (8. osztály) ──
  { type: 'section', title: 'Átváltás százalék, tört és tizedes tört között', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Átváltási szabályok oda-vissza (100%-nál nagyobb és 1%-nál kisebb számoknál is)',
    body: `A százalék valójában csak egy rövidített írásmód a $\\frac{\\dots}{100}$ hányadosra:

1. **Százalékból tizedes tört:** oszd el a számot $100$-zal (a tizedesvessző **2 helyiértékkel balra** ugrik), és hagyd el a $\\%$ jelet:
   - $25\\% = 0{,}25$
   - $12{,}5\\% = 0{,}125$
   - $150\\% = 1{,}5$ (mert $150 : 100 = 1{,}5$ — ez $100\\%$-nál nagyobb, azaz másfélszeres!)
   - $0{,}4\\% = 0{,}004$ (mert $0{,}4 : 100 = 0{,}004$ — vigyázz a nullák számára!)
2. **Tizedes törtből százalék:** szorozd meg $100$-zal (a tizedesvessző **2 helyiértékkel jobbra** ugrik), és írd mellé a $\\%$ jelet:
   - $0{,}08 = 8\\%$
   - $0{,}375 = 37{,}5\\%$
   - $2{,}4 = 240\\%$
3. **Törtből százalék:** vagy bővítsd a nevezőt $100$-ra (pl. $\\frac{3}{20} = \\frac{15}{100} = 15\\%$), vagy végezd el az osztást tizedes törtre, majd szorozz $100$-zal (pl. $\\frac{5}{8} = 0{,}625 = 62{,}5\\%$, $\\frac{1}{3} \\approx 33{,}33\\%$).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Gyakori felvételi törtek–százalékok táblázata** (ezek rendszeresen visszaköszönnek az 1. és 6. feladatokban):

| Tört | $\\frac{1}{8}$ | $\\frac{3}{8}$ | $\\frac{5}{8}$ | $\\frac{7}{8}$ | $\\frac{1}{3}$ | $\\frac{2}{3}$ | $\\frac{3}{2}$ | $\\frac{1}{250}$ |
|---|---|---|---|---|---|---|---|---|
| **Tizedes tört** | $0{,}125$ | $0{,}375$ | $0{,}625$ | $0{,}875$ | $0{,}\\dot{3}$ | $0{,}\\dot{6}$ | $1{,}5$ | $0{,}004$ |
| **Százalék** | $12{,}5\\%$ | $37{,}5\\%$ | $62{,}5\\%$ | $87{,}5\\%$ | $33{,}\\dot{3}\\%$ | $66{,}\\dot{6}\\%$ | $150\\%$ | $0{,}4\\%$ |`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Összekeveri a 0,4 tizedes törtet a 0,4%-kal',
    wrong: `„A $0{,}4$ tizedes tört az $0{,}4\\%$, a $0{,}25$ pedig $2{,}5\\%$.”`,
    why: `A százalékra váltáshoz **mindig $100$-zal kell szorozni**! A $0{,}4$ tizedes tört $4$ tized, azaz $40$ század: $0{,}4 \\cdot 100\\% = 40\\%$. Ezzel szemben a $0{,}4\\%$ egy picike mennyiség: $0{,}4 : 100 = 0{,}004$.`,
    right: `$0{,}4 = 40\\%$, míg $0{,}4\\% = 0{,}004$; és $0{,}25 = 25\\%$, míg $2{,}5\\% = 0{,}025$.`,
  },

  // ── 3. A százalékszámítás három alapfogalma: alap, érték, százalékláb ──
  { type: 'section', title: 'A százalékszámítás három alapfogalma: alap, érték, százalékláb' },
  {
    type: 'definition',
    term: 'A százalékszámítás három szereplője (A, P, p%)',
    body: `Minden alapfeladatban három mennyiség kapcsolódik össze — ezek közül kettőt ismerünk, a harmadikat keressük:
- **Százalékalap ($A$):** a teljes egész mennyiség, amelyhez viszonyítunk — mindig ez a **$100\\%$**.
- **Százalékérték ($P$):** a kiválasztott rész valódi mennyisége (ugyanabban a mértékegységben, mint az $A$, pl. $\\text{Ft}$, $\\text{kg}$, fő).
- **Százalékláb ($p\\%$):** megmutatja, hány századrésze a $P$ az $A$-nak (a számérték $p$, a jelölés $p\\%$).`,
  },
  {
    type: 'figure',
    figure: <PercentBarModel baseValue={240} partValue={60} percent={25} unit="Ft" />,
    caption: 'Példa az arányszalagon: a $240\\text{ Ft}$ a teljes $100\\%$ (**alap, $A$**), ennek $25\\%$-a (**százalékláb, $p\\%$**) pontosan $60\\text{ Ft}$ (**százalékérték, $P$**).',
  },
  {
    type: 'tip',
    title: 'Mindig azzal a kérdéssel kezdj: Mi a 100%?',
    body: `A szöveges feladatokban a **százalékalap ($A$)** felismerése a legfontosabb lépés. Figyeld a magyar ragokat:
- *„Mennyi **a $200\\text{ Ft}$-nak** a $15\\%$-a?”* $\\to$ A $200\\text{ Ft}$ a $100\\%$-os alap ($A$), a $15\\%$ a százalékláb, az eredmény lesz a százalékérték ($P$).
- *„A **$24$ fős osztályból** $6$ diák szemüveges. Hány százalékuk szemüveges?”* $\\to$ Az egész osztály ($24$ fő) a $100\\%$-os alap ($A$), a $6$ fő a százalékérték ($P$), a százaléklábat ($p\\%$) keressük.
- *„Melyik szám **$25\\%$-a** a $18$?”* $\\to$ A keresett szám a $100\\%$-os alap ($A$)! A $18$ csak a $25\\%$-ot érő rész ($P$).`,
  },

  // ── 4. A három alaptípus megoldása következtetéssel (6. osztály) ──
  { type: 'section', title: 'A három alaptípus megoldása következtetéssel', levels: HATODIK },
  {
    type: 'rule',
    levels: HATODIK,
    title: 'Az 1%-ra visszavezetés és a törtrészes módszer',
    body: `Mindhárom alapfeladatot biztosan meg tudsz oldani **következtetéssel** (az **5.1**-es egységre következtetéshez hasonlóan az **$1\\%$** értékét keressük):

1. **Százalékérték ($P$) keresése — „Mennyi $400$-nak a $12\\%$-a?”**
   - $100\\% \\longleftrightarrow 400$
   - $1\\% \\longleftrightarrow 400 : 100 = 4$
   - $12\\% \\longleftrightarrow 12 \\cdot 4 = \\mathbf{48}$.
   *(Nevezetesnél gyorsabban: $25\\%$ esetén oszd el $4$-gyel!)*

2. **Százalékalap ($A$) keresése — „Melyik szám $30\\%$-a a $21$?”**
   - $30\\% \\longleftrightarrow 21$
   - $1\\% \\longleftrightarrow 21 : 30 = 0{,}7$ *(vagy $10\\% \\longleftrightarrow 21 : 3 = 7$)*
   - $100\\% \\longleftrightarrow 100 \\cdot 0{,}7 = \\mathbf{70}$ *(vagy $10 \\cdot 7 = 70$)*.

3. **Százalékláb ($p\\%$) keresése — „A $25$-ből $10$ hány százalék?”**
   - Írd fel hányadosként (törtként): $\\frac{\\text{rész}}{\\text{egész}} = \\frac{10}{25}$.
   - Bővítsd vagy egyszerűsítsd $100$-ad nevezőre: $\\frac{10}{25} = \\frac{10 \\cdot 4}{25 \\cdot 4} = \\frac{40}{100} = \\mathbf{40\\%}$.
   - *(Vagy következtetéssel: $1\\% = 25 : 100 = 0{,}25$, és $10 : 0{,}25 = 40\\%$.)*`,
  },
  {
    type: 'mistake',
    levels: HATODIK,
    title: 'Összekeveri a százalékértéket és a százalékalapot',
    wrong: `„Egy könyv árának $25\\%$-a $600\\text{ Ft}$. Mennyibe kerül a teljes könyv?” — Diák megoldása: $600 : 4 = 150\\text{ Ft}$.`,
    why: `A $600\\text{ Ft}$ **nem** a teljes könyv ($100\\%$), hanem csak a $25\\%$-os rész (a negyede)! A teljes könyv ennél sokkal drágább.`,
    right: `Ha a negyedrész ($25\\%$) $600\\text{ Ft}$, akkor az egész ($100\\%$) ennek a $4$-szerese: $600 \\cdot 4 = 2400\\text{ Ft}$.`,
  },

  // ── 5. A három alaptípus szorzóval és a százalékháromszöggel (8. osztály) ──
  { type: 'section', title: 'A három alaptípus szorzóval és a százalékháromszöggel', levels: NYOLCADIK },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PercentTriangleDiagram />,
    caption: 'A százalékháromszögből mindhárom képlet azonnal leolvasható: ha letakarod a keresett betűt, a másik kettő helyzete megadja a műveletet.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A három képlet szorzóval és hányadossal',
    body: `A szorzó-módszer ugyanazt adja, mint az $1\\%$-ra következtetés, csak egyetlen lépésben írjuk fel tizedes tört vagy közönséges tört szorzóval:

1. **Százalékérték ($P$):** szorozd meg az alapot a százalékláb tizedes tört alakjával!
   $$P = A \\cdot \\frac{p}{100}$$
   *Példa:* $240$ liternek a $12{,}5\\%$-a: $P = 240 \\cdot 0{,}125 = 240 \\cdot \\frac{1}{8} = 30\\text{ liter}$.

2. **Százalékalap ($A$):** oszd el a százalékértéket a százalékláb tizedes tört alakjával!
   $$A = P : \\frac{p}{100}$$
   *Példa:* melyik számnak a $15\\%$-a a $18$? $A = 18 : 0{,}15 = 1800 : 15 = 120$.

3. **Százalékláb ($p\\%$):** képezd a $\\frac{P}{A}$ hányadost, és szorozd meg $100\\%$-kal!
   $$p\\% = \\frac{P}{A} \\cdot 100\\%$$
   *Példa:* $400\\text{ g}$ oldatban $50\\text{ g}$ só van: $p\\% = \\frac{50}{400} \\cdot 100\\% = \\frac{1}{8} \\cdot 100\\% = 12{,}5\\%$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Alap keresésekor osztás helyett szoroz, vagy fordítva oszt a százaléklábnál',
    wrong: `„Egy táska $35\\%$-a $4200\\text{ Ft}$. A teljes ár: $4200 \\cdot 0{,}35 = 1470\\text{ Ft}$.”`,
    why: `A $0{,}35$-tel való szorzás kisebbíti a számot! Ha a $4200\\text{ Ft}$ csak $35\\%$, akkor a $100\\%$-os alapnak **nagyobbnak** kell lennie $4200\\text{ Ft}$-nál.`,
    right: `Alap keresésekor **osztani** kell a szorzóval: $A = 4200 : 0{,}35 = 420\\,000 : 35 = 12\\,000\\text{ Ft}$.`,
  },

  // ── 6. Összehasonlító és szöveges százalékfeladatok ────────
  { type: 'section', title: 'Összehasonlító és szöveges százalékfeladatok' },
  {
    type: 'rule',
    title: 'Kiegészítés 100%-ra (a hiányzó rész)',
    body: `Sok szöveges feladat nem annak a résznek a százalékát kérdezi, amelyet megadott, hanem a **többi** részt! Ilyenkor először egészítsd ki $100\\%$-ra:
- Ha egy iskola $600$ diákjának **$45\\%$-a fiú**, akkor a lányok aránya $100\\% - 45\\% = \\mathbf{55\\%}$.
- Ezután már számolhatod a lányok számát: $600$-nak az $55\\%$-a ($330$ lány), vagy $600 - 270 = 330$ lány.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**8. osztályos összehasonlító feladatok:** gyakori, hogy két különböző alap adott százalékát kell összekötni egy egyenlettel vagy arányosítással:
- *„Mennyi $a$, ha $a$-nak a $15\\%$-a egyenlő $90$-nek a $20\\%$-ával?”* $\\to$ Előbb kiszámoljuk a jobb oldalt ($90 \\cdot 0{,}20 = 18$), majd ebből a $18$-ból mint $15\\%$-ból visszakeressük az $a$ alapot ($a = 18 : 0{,}15 = 120$).
- *„A $300$ $120\\%$-a hány százaléka a $450$-nek?”* $\\to$ Előbb $300 \\cdot 1{,}20 = 360$, majd $\\frac{360}{450} \\cdot 100\\% = \\frac{4}{5} \\cdot 100\\% = 80\\%$.
- *„Oldat töménysége:”* egy oldat százalékos töménysége egyszerűen egy százalékláb, ahol a százalékérték az **oldott anyag** (pl. só, cukor), a $100\\%$-os alap pedig a **teljes oldat** (oldott anyag $+$ víz együtt!).`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $200$-nak a $15\\%$-a?`,
        options: ['$15$', '$30$', '$45$'],
        correct: 1,
        feedback: `A $10\\%$ értéke $20$, az $5\\%$ értéke $10$, így $15\\% = 20 + 10 = 30$.`,
      },
      {
        question: `Hány százalékot jelent a $\\frac{3}{4}$ tört?`,
        options: ['$34\\%$', '$75\\%$', '$80\\%$'],
        correct: 1,
        feedback: `$\\frac{3}{4} = \\frac{75}{100} = 75\\%$ (három darab $25\\%$).`,
      },
      {
        question: `Egy $25$ fős osztályból $5$ diák hiányzik. Az osztály hány százaléka **van jelen**?`,
        options: ['$20\\%$', '$75\\%$', '$80\\%$'],
        correct: 2,
        feedback: `$5$ diák $\\frac{5}{25} = \\frac{1}{5} = 20\\%$ hiányzik, így $100\\% - 20\\% = 80\\%$ (azaz $20$ fő) van jelen.`,
      },
      {
        question: `Melyik számnak a $20\\%$-a a $14$?`,
        levels: HATODIK,
        options: ['$70$', '$28$', '$280$'],
        correct: 0,
        feedback: `A $20\\%$ az ötöde ($\\frac{1}{5}$), ezért az egész $14 \\cdot 5 = 70$. (Ellenőrzés: $70 : 5 = 14$.)`,
      },
      {
        question: `Hány százaléka a $0{,}4$ tizedes tört, és mennyi a $0{,}4\\%$ tizedes tört alakja?`,
        levels: NYOLCADIK,
        options: [
          '$0{,}4 = 4\\%$ és $0{,}4\\% = 0{,}04$',
          '$0{,}4 = 40\\%$ és $0{,}4\\% = 0{,}004$',
          '$0{,}4 = 40\\%$ és $0{,}4\\% = 0{,}04$',
        ],
        correct: 1,
        feedback: `Százalékra váltáskor $100$-zal szorzunk ($0{,}4 \\cdot 100 = 40\\%$), tizedes törtre váltáskor $100$-zal osztunk ($0{,}4 : 100 = 0{,}004$).`,
      },
      {
        question: `Egy szám $12{,}5\\%$-a $15$. Melyik ez a szám?`,
        levels: NYOLCADIK,
        options: ['$120$', '$100$', '$187{,}5$'],
        correct: 0,
        feedback: `$12{,}5\\% = \\frac{1}{8} = 0{,}125$. Tehát a szám nyolcada $15$, az egész $15 \\cdot 8 = 120$ (vagy $15 : 0{,}125 = 120$).`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a nevezetes százalékokat, az $1\\%$-os következtetést és a felvételi mintafeladatot!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a gyors átváltásokat, a szorzós példákat és a felvételi mintafeladatot!`,
  },
];
