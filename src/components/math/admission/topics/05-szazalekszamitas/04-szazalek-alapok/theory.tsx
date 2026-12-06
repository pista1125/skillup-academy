import type { ExamType, LessonBlock } from '../../../types';
import {
  BenchmarkPercentCards,
  PercentBarModel,
  PercentComplementBar,
  PercentConversionWheel,
  PercentHundredGrid,
  PercentStepMethodCard,
  PercentSwapTrickCard,
  PercentTriangleDiagram,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**A százalék jelentése:** az $1\\%$ egy egész **századrésze**: $1\\% = \\frac{1}{100} = 0{,}01$; a $100\\%$ maga a teljes egész.`,
  `**Nevezetes százalékok (kapcsolat a 2.6-os törtrészekkel):** $50\\% = \\frac{1}{2}$, $25\\% = \\frac{1}{4}$, $75\\% = \\frac{3}{4}$, $20\\% = \\frac{1}{5}$, $10\\% = \\frac{1}{10}$, $5\\% = \\frac{1}{20}$, $1\\% = \\frac{1}{100}$.`,
  `**Fejszámolási építőkockák és csere-trükk:** számold ki a $10\\%$-ot ($: 10$) és az $1\\%$-ot ($: 100$), majd rakd össze a kívánt százalékot; illetve használd a $p\\%$ az $a$-ból $= a\\%$ a $p$-ből szimmetriát!`,
  `**A három szereplő:** a **százalékalap ($A$)** mindig a $100\\%$-os egész; a **százalékérték ($P$ vagy $E$)** a kiemelt rész; a **százalékláb ($p\\%$)** a viszonyszám.`,
  `**Három alaptípus következtetéssel:** $P$-hez keresd az $1\\%$-ot és szorozd $p$-vel; $p\\%$-hoz írd fel a $\\frac{P}{A}$ törtet és bővítsd $100$-adra; $A$-hoz oszd el $P$-t $p$-vel ($1\\%$), majd szorozd $100$-zal.`,
];

const SUMMARY_NYOLCADIK = [
  `**Gyors átváltások:** százalék $\\to$ tizedes tört: **osztás $100$-zal** ($12{,}5\\% = 0{,}125$; $150\\% = 1{,}5$; $0{,}4\\% = 0{,}004$); tizedes tört $\\to$ százalék: **szorzás $100$-zal** ($0{,}35 = 35\\%$).`,
  `**Extra nevezetesek:** $12{,}5\\% = \\frac{1}{8}$, $37{,}5\\% = \\frac{3}{8}$, $62{,}5\\% = \\frac{5}{8}$, $87{,}5\\% = \\frac{7}{8}$, $33\\frac{1}{3}\\% = \\frac{1}{3}$, $66\\frac{2}{3}\\% = \\frac{2}{3}$.`,
  `**Százalékháromszög és szorzó-módszer:** $P = A \\cdot \\frac{p}{100}$, $A = P : \\frac{p}{100}$, és $p\\% = \\frac{P}{A} \\cdot 100\\%$.`,
  `**Kiegészítés $100\\%$-ra és összehasonlítás:** ha egy osztály $45\\%$-a fiú, akkor $55\\%$-a lány; oldat töménységénél az alap mindig a **teljes oldat** (oldott anyag $+$ víz együtt!).`,
  `**Arany ellenőrzés és fejszámolás:** mindig tisztázd, **mi a $100\\%$** (*„minek a”* százaléka), ellenőrizz becsléssel, és használd a $p\\%$ az $a$-ból $= a\\%$ a $p$-ből trükköt!`,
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

  // ── 1. Mi a százalék? Századrész és 10×10-es rács ──────────
  { type: 'section', title: 'Mi a százalék? Századrész és 10×10-es rács' },
  {
    type: 'definition',
    term: 'Százalék (1%)',
    body: `A **százalék** latin eredetű szó (*per centum* = „százra vetítve”). Egy **százalék ($1\\%$)** azt jelenti, hogy egy teljes egészet $100$ egyenlő részre osztunk, és abból **$1$ részt** veszünk:

$$
1\\% = \\frac{1}{100} = 0{,}01
$$

A teljes egész mindig **$100\\%$-nak** felel meg ($\\frac{100}{100} = 1$). Ha $p$ darab századrészt veszünk, azt $p\\%$-nak írjuk: $p\\% = \\frac{p}{100}$.`,
  },
  {
    type: 'figure',
    figure: <PercentHundredGrid filledCount={37} title="A 37% jelentése a 10×10-es százas rácson" />,
    caption: 'A $100$ egyforma négyzetből $37$ van kiszínezve: ez pontosan a $\\frac{37}{100} = 0{,}37 = 37\\%$ rész.',
  },
  {
    type: 'tip',
    title: 'Miért találta ki az emberiség a százalékot?',
    body: `Ha két osztályban dolgozatot írnak — az egyikben $25$-ből $20$ diák, a másikban $20$-ból $17$ diák kapott ötöst — első ránézésre nehéz eldönteni, hol jobb az arány. Ha viszont mindkettőt **századrészekre** váltjuk ($\\frac{20}{25} = 80\\%$, míg $\\frac{17}{20} = 85\\%$), egyetlen pillantással látszik, hogy a második osztály aránya magasabb!`,
  },
  {
    type: 'text',
    body: `**Hétköznapi százalékok értelmezése a $10\\times 10$-es rácson:**
- **$0\\%$** $\\to$ egyetlen négyzet sincs kiszínezve (semmi).
- **$50\\%$** $\\to$ pontosan $50$ négyzet (a rács fele, azaz $5$ teljes sor).
- **$100\\%$** $\\to$ mind a $100$ négyzet (a teljes egész).
- **$125\\%$** (8. o.) $\\to$ egy teljes $100$-as rács **és még** $25$ négyzet egy második rácsból (azaz $1{,}25$-szörös mennyiség)!`,
  },

  // ── 2. Fejből tudandó nevezetes százalékok ─────────────────
  { type: 'section', title: 'Fejből tudandó nevezetes százalékok' },
  {
    type: 'rule',
    title: 'Nevezetes százalékok – kapcsolat a törtrészekkel',
    body: `Mivel a százalék nevezője mindig $100$, a leggyakoribb százalékok egyszerűsítve jól ismert törtrészeket adnak. Ha ezeket kívülről tudod, másodpercek alatt számolsz velük fejben is:

| Százalék | Századrész alak | Egyszerűsített tört | Tizedes tört | Fejszámolási jelentés |
|---|---|---|---|---|
| $100\\%$ | $\\frac{100}{100}$ | $1$ | $1$ | a teljes egész |
| $75\\%$ | $\\frac{75}{100}$ | $\\frac{3}{4}$ | $0{,}75$ | háromnegyede ($: 4 \\cdot 3$) |
| $50\\%$ | $\\frac{50}{100}$ | $\\frac{1}{2}$ | $0{,}5$ | a fele ($: 2$) |
| $25\\%$ | $\\frac{25}{100}$ | $\\frac{1}{4}$ | $0{,}25$ | a negyede ($: 4$) |
| $20\\%$ | $\\frac{20}{100}$ | $\\frac{1}{5}$ | $0{,}2$ | az ötöde ($: 5$) |
| $10\\%$ | $\\frac{10}{100}$ | $\\frac{1}{10}$ | $0{,}1$ | a tizede ($: 10$) |
| $5\\%$ | $\\frac{5}{100}$ | $\\frac{1}{20}$ | $0{,}05$ | a huszada ($: 20$, vagy a $10\\%$ fele) |
| $1\\%$ | $\\frac{1}{100}$ | $\\frac{1}{100}$ | $0{,}01$ | a százada ($: 100$) |
| $12{,}5\\%$ | $\\frac{12{,}5}{100}$ | $\\frac{1}{8}$ | $0{,}125$ | a nyolcada ($: 8$, a $25\\%$ fele!) |
| $33\\frac{1}{3}\\%$ | $\\frac{33{,}\\dot{3}}{100}$ | $\\frac{1}{3}$ | $0{,}\\dot{3}$ | a harmada ($: 3$) |`,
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
    caption: 'A 8. osztályban a $12{,}5\\% = \\frac{1}{8} = 0{,}125$ (és a nyolcadok többszörösei: $37{,}5\\%$, $62{,}5\\%$, $87{,}5\\%$) is kötelező alapfegyver!',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Nyolcadok és harmadok a 8. osztályos felvételin:** mivel $12{,}5\\% = \\frac{1}{8}$, a többszörösei is gyakoriak:
- $\\frac{3}{8} = 0{,}375 = 37{,}5\\%$
- $\\frac{5}{8} = 0{,}625 = 62{,}5\\%$
- $\\frac{7}{8} = 0{,}875 = 87{,}5\\%$
- $\\frac{1}{3} = 33\\frac{1}{3}\\% \\approx 33{,}33\\%$, és $\\frac{2}{3} = 66\\frac{2}{3}\\% \\approx 66{,}67\\%$.`,
  },

  // ── 3. Átváltás százalék, tört és tizedes tört között ──────
  { type: 'section', title: 'Átváltás százalék, tört és tizedes tört között' },
  {
    type: 'rule',
    title: 'Átváltási szabályok oda-vissza (100%-nál nagyobb és 1%-nál kisebb is!)',
    body: `A százalék valójában csak egy rövidített írásmód a $\\frac{\\dots}{100}$ hányadosra, ezért az átváltás mindig a **$100$-as számon** alapul:

1. **Százalékból tizedes tört:** oszd el a számot $100$-zal (a tizedesvessző **2 helyiértékkel balra** ugrik), és hagyd el a $\\%$ jelet:
   - $25\\% = 0{,}25$, $\\quad 8\\% = 0{,}08$
   - $12{,}5\\% = 0{,}125$
   - **$150\\% = 1{,}5$** ($100\\%$-nál nagyobb: másfélszeres, azaz $\\frac{3}{2}$!)
   - **$0{,}4\\% = 0{,}004$** ($1\\%$-nál kisebb: nagyon pici mennyiség, $\\frac{4}{1000} = \\frac{1}{250}$!)
2. **Tizedes törtből százalék:** szorozd meg $100$-zal (a tizedesvessző **2 helyiértékkel jobbra** ugrik), és írd mellé a $\\%$ jelet:
   - $0{,}08 = 8\\%$, $\\quad 0{,}375 = 37{,}5\\%$, $\\quad 2{,}4 = 240\\%$
3. **Törtből százalék:** bővítsd a nevezőt $100$-ra (pl. $\\frac{3}{20} = \\frac{15}{100} = 15\\%$), vagy végezd el az osztást tizedes törtre, majd szorozz $100$-zal (pl. $\\frac{5}{8} = 0{,}625 = 62{,}5\\%$).`,
  },
  {
    type: 'figure',
    figure: <PercentConversionWheel />,
    caption: 'Százalékból tizedes törtbe : 100 (2 hely balra), visszafelé · 100 (2 hely jobbra) — a 100%-nál nagyobb és 1%-nál kisebb számokra is pontosan így működik!',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Gyakori felvételi törtek–százalékok táblázata** (ezek rendszeresen visszaköszönnek az 1. és 6. feladatokban):

| Tört | $\\frac{1}{8}$ | $\\frac{3}{8}$ | $\\frac{5}{8}$ | $\\frac{7}{8}$ | $\\frac{1}{3}$ | $\\frac{2}{3}$ | $\\frac{3}{2}$ | $\\frac{1}{250}$ |
|---|---|---|---|---|---|---|---|---|
| **Tizedes tört** | $0{,}125$ | $0{,}375$ | $0{,}625$ | $0{,}875$ | $0{,}\\dot{3}$ | $0{,}\\dot{6}$ | $1{,}5$ | $0{,}004$ |
| **Százalék** | $12{,}5\\%$ | $37{,}5\\%$ | $62{,}5\\%$ | $87{,}5\\%$ | $33\\frac{1}{3}\\%$ | $66\\frac{2}{3}\\%$ | $150\\%$ | $0{,}4\\%$ |`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a 0,4 tizedes törtet a 0,4%-kal',
    wrong: `„A $0{,}4$ tizedes tört az $0{,}4\\%$, a $0{,}25$ pedig $2{,}5\\%$.”`,
    why: `A százalékra váltáshoz **mindig $100$-zal kell szorozni**! A $0{,}4$ tizedes tört $4$ tized, azaz $40$ század: $0{,}4 \\cdot 100\\% = 40\\%$. Ezzel szemben a $0{,}4\\%$ egy picike mennyiség: $0{,}4 : 100 = 0{,}004$.`,
    right: `$0{,}4 = 40\\%$, míg $0{,}4\\% = 0{,}004$; és $0{,}25 = 25\\%$, míg $2{,}5\\% = 0{,}025$.`,
  },

  // ── 4. A százalékszámítás három alapfogalma ────────────────
  { type: 'section', title: 'A százalékszámítás három alapfogalma: alap (A), érték (P), százalékláb (p)' },
  {
    type: 'definition',
    term: 'A százalékszámítás három szereplője (A, P / E, p%)',
    body: `Minden alapfeladatban három mennyiség kapcsolódik össze — ezek közül kettőt ismerünk, a harmadikat keressük:
- **Százalékalap ($A$):** a teljes egész mennyiség, amelyhez viszonyítunk — mindig ez a **$100\\%$**.
- **Százalékérték ($P$, tankönyvekben gyakran $E$):** a kiválasztott rész valódi mennyisége (ugyanabban a mértékegységben, mint az $A$, pl. $\\text{Ft}$, $\\text{kg}$, fő).
- **Százalékláb ($p\\%$):** megmutatja, hány századrésze a $P$ az $A$-nak (a számérték $p$, a jelölés $p\\%$).`,
  },
  {
    type: 'figure',
    figure: <PercentBarModel baseValue={240} partValue={60} percent={25} unit="Ft" />,
    caption: 'Példa az arányszalagon: a $240\\text{ Ft}$ a teljes $100\\%$ (**alap, $A$**), ennek $25\\%$-a (**százalékláb, $p\\%$**) pontosan $60\\text{ Ft}$ (**százalékérték, $P$**).',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PercentTriangleDiagram />,
    caption: 'A százalékháromszögből mindhárom képlet azonnal leolvasható: ha letakarod a keresett betűt, a másik kettő helyzete megadja a műveletet.',
  },
  {
    type: 'tip',
    title: 'Mindig azzal a kérdéssel kezdj: Mi a 100%?',
    body: `A szöveges feladatokban a **százalékalap ($A$)** felismerése a legfontosabb lépés. Figyeld a magyar ragokat:
- *„Mennyi **a $200\\text{ Ft}$-nak** a $15\\%$-a?”* $\\to$ A $200\\text{ Ft}$ a $100\\%$-os alap ($A$), a $15\\%$ a százalékláb, az eredmény lesz a százalékérték ($P$).
- *„A **$24$ fős osztályból** $6$ diák szemüveges. Hány százalékuk szemüveges?”* $\\to$ Az egész osztály ($24$ fő) a $100\\%$-os alap ($A$), a $6$ fő a százalékérték ($P$), a százaléklábat ($p\\%$) keressük.
- *„Melyik szám **$25\\%$-a** a $18$?”* $\\to$ A keresett szám a $100\\%$-os alap ($A$)! A $18$ csak a $25\\%$-ot érő rész ($P$).`,
  },
  {
    type: 'rule',
    title: 'Gyors típusfelismerő táblázat a szöveges feladatokhoz',
    body: `| Mit kérdez a feladat? | Mit keresünk? | Mit ismerünk? | Művelet / irány |
|---|---|---|---|
| *„Mennyi $A$-nak a $p\\%$-a?”* | Százalékérték ($P$) | $A$ és $p\\%$ | $A : 100 \\cdot p$ vagy $A \\cdot \\frac{p}{100}$ |
| *„Hány százaléka $P$ az $A$-nak?”* | Százalékláb ($p\\%$) | $P$ és $A$ | $\\frac{P}{A} \\cdot 100\\%$ |
| *„Melyik szám $p\\%$-a a $P$?”* | Százalékalap ($A$) | $P$ és $p\\%$ | $P : p \\cdot 100$ vagy $P : \\frac{p}{100}$ |`,
  },

  // ── 5. 1. alaptípus: százalékérték számítása ───────────────
  { type: 'section', title: '1. alaptípus: százalékérték számítása (következtetéssel és szorzóval)' },
  {
    type: 'rule',
    title: 'Százalékérték (P) számítása két módszerrel',
    body: `Ismert az egész (**alap, $A$**) és a **százalékláb ($p\\%$)**; a kiemelt részt (**százalékérték, $P$**) keressük. *Mintakérdés: Mennyi $400$-nak a $12\\%$-a?*

1. **Következtetéssel ($1\\%$-on át — 6. osztályban is mindig biztos):**
   - $100\\% \\longleftrightarrow 400$
   - $1\\% \\longleftrightarrow 400 : 100 = 4$
   - $12\\% \\longleftrightarrow 12 \\cdot 4 = \\mathbf{48}$.
2. **Szorzó-módszerrel (egy lépésben — 8. osztályban elvárt gyorsaság):**
   $$
   P = A \\cdot \\frac{p}{100}
   $$
   *Példánkban:* $P = 400 \\cdot 0{,}12 = 48$.
   *(Nevezetesnél még gyorsabb: $240$ liter $12{,}5\\%$-a $= 240 \\cdot \\frac{1}{8} = 30$ liter; $120$ könyv $125\\%$-a $= 120 \\cdot 1{,}25 = 150$ könyv!)*`,
  },
  {
    type: 'figure',
    figure: <PercentStepMethodCard mode="part" />,
    caption: 'A százalékérték keresésénél az 1%-on át történő következtetés és a szorzó-módszer ugyanazt a számítást végzi el.',
  },
  {
    type: 'text',
    body: `**Gyors mintapéldák az 1. alaptípusra:**
- *$600\\text{ Ft}$-nak a $15\\%$-a:* $1\\% = 6\\text{ Ft} \\implies 15\\% = 15 \\cdot 6 = 90\\text{ Ft}$ (szorzóval: $600 \\cdot 0{,}15 = 90\\text{ Ft}$).
- *$80\\text{ kg}$-nak a $125\\%$-a:* $80 \\cdot 1{,}25 = 80 \\cdot \\frac{5}{4} = 100\\text{ kg}$ (nagyobb, mint az alap, mert $125\\% > 100\\%$!).
- *$500\\text{ g}$-nak a $0{,}4\\%$-a:* $1\\% = 5\\text{ g} \\implies 0{,}4\\% = 0{,}4 \\cdot 5 = 2\\text{ g}$ (szorzóval: $500 \\cdot 0{,}004 = 2\\text{ g}$).`,
  },
  {
    type: 'mistake',
    title: 'Elfelejt 100-zal osztani a szorzó felírásakor',
    wrong: `„Mennyi $200$-nak a $15\\%$-a? $200 \\cdot 15 = 3000$.”`,
    why: `A $15\\%$ nem $15$-szörös, hanem $15$ **századrész** ($0{,}15$)! A $200$-nak a $15\\%$-a biztosan jóval kisebb, mint $200$.`,
    right: `Előbb váltsd a $15\\%$-ot századrészre ($0{,}15$), vagy ossz $100$-zal: $200 \\cdot 0{,}15 = 30$ (vagy $200 : 100 \\cdot 15 = 30$).`,
  },

  // ── 6. 2. alaptípus: százalékláb számítása ─────────────────
  { type: 'section', title: '2. alaptípus: százalékláb számítása („hány százaléka?”)' },
  {
    type: 'rule',
    title: 'Százalékláb (p%) számítása: rész osztva az egésszel',
    body: `Ismert a kiemelt rész (**$P$**) és a teljes egész (**$A$**); azt keressük, **hány százaléka** a rész az egésznek. *Mintakérdés: A $25$-ből $10$ hány százalék?*

1. **Tört felírása és bővítése $100$-adra (ha a nevező osztója a $100$-nak):**
   $$\\frac{\\text{rész}}{\\text{egész}} = \\frac{10}{25} = \\frac{10 \\cdot 4}{25 \\cdot 4} = \\frac{40}{100} = \\mathbf{40\\%}$$
2. **Általános képlet (minden számra működik!):**
   $$
   p\\% = \\frac{P}{A} \\cdot 100\\%
   $$
   *Példa:* $400\\text{ g}$ sóoldatban $50\\text{ g}$ só van: $p\\% = \\frac{50}{400} \\cdot 100\\% = \\frac{1}{8} \\cdot 100\\% = \\mathbf{12{,}5\\%}$.`,
  },
  {
    type: 'figure',
    figure: <PercentStepMethodCard mode="percent" />,
    caption: 'A százalékláb kiszámításához mindig a rész/egész hányadost képezzük, és átírjuk századrészekre.',
  },
  {
    type: 'tip',
    title: 'Melyik szám kerül a tört nevezőjébe?',
    body: `A nevezőbe **mindig az alap ($A$, a $100\\%$)** kerül — vagyis az a mennyiség, amelyhez hasonlítunk (*„minek a”* százaléka). Például *„Hány százaléka a $12$ a $15$-nek?”* $\\implies \\frac{12}{15} = \\frac{4}{5} = 80\\%$; míg *„Hány százaléka a $15$ a $12$-nek?”* $\\implies \\frac{15}{12} = \\frac{5}{4} = 125\\%$!`,
  },
  {
    type: 'mistake',
    title: 'Felcseréli a számlálót és a nevezőt a százalékláb számításánál',
    wrong: `„Egy $40$ fős táborban $10$ diák alsós. Hány százalékuk alsós?” — Diák megoldása: $\\frac{40}{10} = 4 = 400\\%$.`,
    why: `Az alsósok csak a tábor egy **része**, tehát az arányuk biztosan kisebb $100\\%$-nál! A teljes tábor ($40$ fő) az alap, ezért neki kell a nevezőbe kerülnie.`,
    right: `$\\frac{\\text{rész}}{\\text{egész}} = \\frac{10}{40} = \\frac{1}{4} = 25\\%$.`,
  },

  // ── 7. 3. alaptípus: alap visszaszámítása ──────────────────
  { type: 'section', title: '3. alaptípus: alap visszaszámítása (1%-on át és osztással)' },
  {
    type: 'rule',
    title: 'Százalékalap (A) visszaszámítása: itt a 100%-ot keressük!',
    body: `Ismert egy rész (**$P$**) és annak a százaléka (**$p\\%$**); a teljes egészet (**$100\\%$, alap $A$**) keressük. *Mintakérdés: Melyik szám $30\\%$-a a $21$?*

1. **Következtetéssel ($1\\%$-on vagy kényelmes osztón át):**
   - $30\\% \\longleftrightarrow 21$
   - $1\\% \\longleftrightarrow 21 : 30 = 0{,}7$ *(vagy még könnyebben $10\\% \\longleftrightarrow 21 : 3 = 7$)*
   - $100\\% \\longleftrightarrow 100 \\cdot 0{,}7 = \\mathbf{70}$ *(vagy $10 \\cdot 7 = 70$)*.
2. **Osztással egy lépésben (szorzó-módszer fordítottja):**
   $$
   A = P : \\frac{p}{100}
   $$
   *Példa:* egy táska árának $35\\%$-a $4200\\text{ Ft}$. A teljes ár: $A = 4200 : 0{,}35 = 420\\,000 : 35 = 12\\,000\\text{ Ft}$.`,
  },
  {
    type: 'figure',
    figure: <PercentStepMethodCard mode="base" />,
    caption: 'Alap visszaszámításánál előbb elosztunk p-vel (1%), majd szorzunk 100-zal — ez pontosan ugyanaz, mint a p/100-zal való osztás.',
  },
  {
    type: 'tip',
    title: 'Kényelmes köztes lépcsők 1% helyett (5%, 10%, 20%, 25%)',
    body: `Ha a megadott százalék szép osztója a $100$-nak, nem is muszáj $1\\%$-ig lemenni:
- **$25\\% = 18 \\implies$** szorozz $4$-gyel: $100\\% = 72$.
- **$20\\% = 14 \\implies$** szorozz $5$-tel: $100\\% = 70$.
- **$35\\% = 63 \\implies$** ossz $7$-tel ($5\\% = 9$), majd szorozz $20$-szal ($100\\% = 180$)!
Így elkerülöd a tizedesvesszős köztes számokat!`,
  },
  {
    type: 'mistake',
    title: 'Alap keresésekor osztás helyett szoroz',
    wrong: `„Egy könyv árának $25\\%$-a $600\\text{ Ft}$. Akkor a teljes könyv $600 \\cdot 0{,}25 = 150\\text{ Ft}$.”`,
    why: `A $600\\text{ Ft}$ **nem** a teljes könyv ($100\\%$), hanem csak a negyede ($25\\%$)! A $0{,}25$-tel való szorzás még kisebbé teszi a számot, pedig az egésznek nagyobbnak kell lennie.`,
    right: `Ha $25\\%$ (a negyede) $600\\text{ Ft}$, akkor a $100\\%$ ennek a $4$-szerese: $600 \\cdot 4 = 2400\\text{ Ft}$ (vagy $600 : 0{,}25 = 2400\\text{ Ft}$).`,
  },

  // ── 8. Százalékok összehasonlítása és rész–egész feladatok ─
  { type: 'section', title: 'Százalékok összehasonlítása és rész–egész szöveges feladatok' },
  {
    type: 'rule',
    title: 'Kiegészítés 100%-ra (maradék százaléka)',
    body: `Sok felvételi szöveges feladat nem annak a résznek a százalékát kérdezi, amelyet megadott, hanem a **maradék** részt! Ilyenkor először egészítsd ki $100\\%$-ra:
- Ha egy iskola $600$ diákjának **$45\\%$-a fiú**, akkor a lányok aránya $100\\% - 45\\% = \\mathbf{55\\%}$ ($330$ lány).
- Ha egy túra 1. napján a teljes út $25\\%$-át, 2. napján $40\\%$-át tették meg, akkor a 3. napra a teljes út $100\\% - (25\\% + 40\\%) = \\mathbf{35\\%}$-a maradt! Ha ez $14\\text{ km}$, ebből már visszaszámolható a teljes túra ($40\\text{ km}$).`,
  },
  {
    type: 'figure',
    figure: <PercentComplementBar />,
    caption: 'Csak azonos alapra (a teljes útra) vonatkozó százalékokat szabad összeadni és kivonni 100%-ból!',
  },
  {
    type: 'tip',
    title: 'Vigyázz a szövegezésre: a „teljes egész” vagy a „maradék” százaléka?',
    body: `Csak akkor adhatod össze a százalékokat ($25\\% + 40\\% = 65\\%$), ha mindkettő **ugyanarra a $100\\%$-os alapra** (pl. a teljes túrára vagy a teljes zsebpénzre) vonatkozik! Ha a feladat azt mondja, hogy a második napon *„a **maradék** $40\\%$-át”* tették meg, akkor ott már új alap van — ezzel a következő (**5.5**) leckében foglalkozunk részletesen!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**8. osztályos összehasonlító és oldatos feladatok:**
- **Két különböző alap összekötése:** *„Mennyi $a$, ha $a$-nak a $15\\%$-a egyenlő $90$-nek a $20\\%$-ával?”* $\\to$ Előbb a jobb oldal ($90 \\cdot 0{,}20 = 18$), majd ebből a $18$-ból mint $15\\%$-ból visszakeressük az $a$ alapot ($a = 18 : 0{,}15 = 120$).
- **Két lépéses viszonyítás:** *„A $300$ $120\\%$-a hány százaléka a $450$-nek?”* $\\to$ Előbb $300 \\cdot 1{,}20 = 360$, majd $\\frac{360}{450} \\cdot 100\\% = \\frac{4}{5} \\cdot 100\\% = 80\\%$.
- **Oldat töménysége:** egy oldat százalékos töménysége egyszerűen egy százalékláb, ahol a százalékérték az **oldott anyag** (pl. só, cukor), a $100\\%$-os alap pedig a **teljes oldat** (oldott anyag $+$ víz együtt!).`,
  },

  // ── 9. Gyors fejszámolási trükkök és becslés ───────────────
  { type: 'section', title: 'Gyors fejszámolási trükkök és becslés' },
  {
    type: 'rule',
    title: 'Három szupertrükk fejszámoláshoz és ellenőrzéshez',
    body: `1. **10%-os, 5%-os és 1%-os építőkockák:** bármely egész százalékot gyorsan „összelegózhatsz” belőlük!
   - *Mennyi $300\\text{ Ft}$-nak a $15\\%$-a?* $10\\% = 30\\text{ Ft}$, $5\\% = 15\\text{ Ft} \\implies 15\\% = 45\\text{ Ft}$.
   - *Mennyi $400$-nak a $32\\%$-a?* $10\\% = 40 \\implies 30\\% = 120$; $1\\% = 4 \\implies 2\\% = 8$; összesen $128$.
2. **A „csere-trükk” ($p\\%$ az $a$-ból $= a\\%$ a $p$-ből):**
   Mivel $\\frac{p}{100} \\cdot a = \\frac{p \\cdot a}{100} = \\frac{a}{100} \\cdot p$, a két szám **szabadon felcserélhető**!
   - *Mennyi $50$-nek a $16\\%$-a?* Ugyanannyi, mint $16$-nak az $50\\%$-a (a fele): **$8$**!
   - *Mennyi $25$-nek a $28\\%$-a?* Ugyanannyi, mint $28$-nak a $25\\%$-a (a negyede): **$7$**!
3. **Becslés a beadás előtt:**
   - $50\\%$-nál kisebb rész mindig kisebb az alap felénél.
   - $100\\%$-nál nagyobb százalék mindig **nagyobb** az alapnál.
   - Ha egy $100\\%$-nál kisebb részből számolod vissza az alapot, az eredmény **nagyobb** lesz a megadott számnál.`,
  },
  {
    type: 'figure',
    figure: <PercentSwapTrickCard />,
    caption: 'A csere-trükk különösen hasznos, ha a feladatban 50, 25, 20 vagy 10 az alap, de a százalék szokatlan szám!',
  },
  {
    type: 'text',
    body: `**Becslési iránytű — így ellenőrizd 2 másodperc alatt a válaszodat:**

| Helyzet | Mire figyelj? | Gyors példa |
|---|---|---|
| $p\\% < 50\\%$ és $P$-t keresel | $P$ kisebb az alap felénél | $32\\%$ a $400$-ból $= 128 < 200$ ✓ |
| $p\\% > 100\\%$ és $P$-t keresel | $P$ nagyobb az alapnál | $125\\%$ a $120$-ból $= 150 > 120$ ✓ |
| $p\\% < 100\\%$ és $A$-t keresel | $A$ nagyobb a megadott $P$-nél | $35\\%$ az $A$-ból $= 63 \\implies A = 180 > 63$ ✓ |
| $P < A$ és $p\\%$-ot keresel | $p\\%$ kisebb $100\\%$-nál | $\\frac{15}{120} \\implies 12{,}5\\% < 100\\%$ ✓ |`,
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
        question: `Mennyi $50$-nek a $18\\%$-a? (Használd a csere-trükköt!)`,
        options: ['$9$', '$18$', '$36$'],
        correct: 0,
        feedback: `A csere-trükk szerint $18\\%$ az $50$-ből ugyanannyi, mint $50\\%$ a $18$-ból, vagyis $18$ fele: $9$.`,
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
      {
        question: `Egy $200\\text{ g}$ vízben feloldunk $50\\text{ g}$ sót. Hány százalékos lesz a sóoldat?`,
        levels: NYOLCADIK,
        options: ['$25\\%$', '$20\\%$', '$15\\%$'],
        correct: 1,
        feedback: `A teljes oldat tömege $200 + 50 = 250\\text{ g}$ (ez a $100\\%$-os alap!), így a töménység $\\frac{50}{250} \\cdot 100\\% = \\frac{1}{5} \\cdot 100\\% = 20\\%$.`,
      },
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a nevezetes százalékokat, az $1\\%$-os következtetést, a csere-trükköt és a felvételi mintafeladatot!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'examples',
    body: `Nézd meg a Kidolgozott feladatok fülön a gyors átváltásokat, a szorzós példákat, a maradék-visszaszámítást és a felvételi mintafeladatot!`,
  },
];
