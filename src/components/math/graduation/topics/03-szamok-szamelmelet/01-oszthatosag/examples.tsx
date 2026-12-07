import type { GradLevel, GradLessonBlock } from '../../../types';
import {
  DivisorCountGridFig,
  EuclideanDivisionLineFig,
  GcdLcmBalanceFig,
  GcdLcmVennFig,
  PrimeFactorTreeFig,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

export const oszthatosagExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ────────────────────────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Hiányzó számjegy keresése 9-cel való oszthatósághoz',
    difficulty: 1,
    basedOn: 'Oszthatósági szabályok',
    problem: 'Melyik $x$ számjegyet írhatjuk a $\\overline{47x2}$ négyjegyű számba úgy, hogy a szám osztható legyen $9$-cel?',
    steps: [
      {
        text: 'Egy szám pontosan akkor osztható $9$-cel, ha a számjegyeinek összege osztható $9$-cel.',
      },
      {
        text: 'Számítsuk ki a számjegyek összegét: $4 + 7 + x + 2 = 13 + x$.',
      },
      {
        text: 'Mivel $x \\in \\{0, 1, \\ldots, 9\\}$, az összeg $13 \\le 13 + x \\le 22$. Ebben a tartományban az egyetlen $9$-cel osztható szám a $18$, tehát $13 + x = 18 \\Rightarrow x = 5$.',
      },
      {
        text: 'Ellenőrzés: $4752 : 9 = 528$, maradék nélkül osztható.',
      },
    ],
    answer: 'Az egyetlen lehetséges számjegy: **$x = 5$** (a szám $4752$).',
  },
  {
    type: 'example',
    title: 'Prímtényezős felbontás két számra',
    difficulty: 1,
    basedOn: 'Prímtényezős felbontás',
    problem: 'Írjuk fel a $360$ és az $540$ számok prímtényezős (kanonikus) felbontását!',
    figure: <PrimeFactorTreeFig />,
    steps: [
      {
        text: 'A $360$ végén $0$ áll, így gyorsan bontható: $360 = 36 \\cdot 10 = (4 \\cdot 9) \\cdot (2 \\cdot 5) = (2^2 \\cdot 3^2) \\cdot (2 \\cdot 5) = 2^3 \\cdot 3^2 \\cdot 5$.',
      },
      {
        text: 'Hasonlóan az $540$: $540 = 54 \\cdot 10 = (2 \\cdot 27) \\cdot (2 \\cdot 5) = (2 \\cdot 3^3) \\cdot (2 \\cdot 5) = 2^2 \\cdot 3^3 \\cdot 5$.',
      },
      {
        text: 'Ellenőrzés: $2^3 \\cdot 3^2 \\cdot 5 = 8 \\cdot 9 \\cdot 5 = 360$, és $2^2 \\cdot 3^3 \\cdot 5 = 4 \\cdot 27 \\cdot 5 = 540$.',
      },
    ],
    answer: '**$360 = 2^3 \\cdot 3^2 \\cdot 5$** és **$540 = 2^2 \\cdot 3^3 \\cdot 5$**.',
  },
  {
    type: 'example',
    title: 'LNKO és LKKT kiszámítása prímtényezős felbontással',
    difficulty: 1,
    basedOn: 'Legnagyobb közös osztó (LNKO)',
    problem: 'Határozzuk meg a $84$ és a $90$ legnagyobb közös osztóját és legkisebb közös többszörösét!',
    figure: <GcdLcmVennFig />,
    steps: [
      {
        text: 'Bontsuk prímtényezőkre a két számot: $84 = 4 \\cdot 21 = 2^2 \\cdot 3^1 \\cdot 7^1$ és $90 = 9 \\cdot 10 = 2^1 \\cdot 3^2 \\cdot 5^1$.',
      },
      {
        text: 'Az **LNKO**-hoz a közös prímtényezők ($2$ és $3$) kisebb kitevőjű hatványait szorozzuk össze: $\\text{LNKO}(84, 90) = 2^1 \\cdot 3^1 = 6$.',
      },
      {
        text: 'Az **LKKT**-hez az összes előforduló prímtényező ($2, 3, 5, 7$) nagyobb kitevőjű hatványait szorozzuk össze: $\\text{LKKT}(84, 90) = 2^2 \\cdot 3^2 \\cdot 5 \\cdot 7 = 4 \\cdot 9 \\cdot 35 = 1260$.',
      },
      {
        text: 'Ellenőrzés a szorzattétellel: $6 \\cdot 1260 = 7560$ és $84 \\cdot 90 = 7560$.',
      },
    ],
    answer: '**$\\text{LNKO}(84, 90) = 6$**, **$\\text{LKKT}(84, 90) = 1260$**.',
  },

  // ── Közepes feladatok ────────────────────────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Két hiányzó számjegy 45-tel való oszthatósághoz',
    difficulty: 2,
    basedOn: 'Összetett oszthatósági szabályok és relatív prímek',
    problem: 'Határozzuk meg az összes olyan $\\overline{5a2b}$ négyjegyű számot, amely osztható $45$-tel!',
    steps: [
      {
        text: 'Mivel $45 = 5 \\cdot 9$ és $\\text{LNKO}(5, 9) = 1$, a szám pontosan akkor osztható $45$-tel, ha $5$-tel és $9$-cel is osztható.',
      },
      {
        text: 'Kezdjük a végződéses feltétellel ($5$-tel osztható): az utolsó jegy $b = 0$ vagy $b = 5$ lehet.',
      },
      {
        text: '**1. eset ($b = 0$):** a számjegyek összege $5 + a + 2 + 0 = 7 + a$. Ez akkor osztható $9$-cel, ha $a = 2$ (mert $7 + 2 = 9$). Így a szám: $5220$.',
      },
      {
        text: '**2. eset ($b = 5$):** a számjegyek összege $5 + a + 2 + 5 = 12 + a$. Ez akkor osztható $9$-cel, ha $a = 6$ (mert $12 + 6 = 18$). Így a szám: $5625$.',
      },
      {
        text: 'Ellenőrzés: $5220 : 45 = 116$ és $5625 : 45 = 125$.',
      },
    ],
    answer: 'Két ilyen négyjegyű szám létezik: **$5220$** és **$5625$**.',
  },
  {
    type: 'example',
    title: 'Szöveges feladat LNKO-val: ajándékcsomagok összeállítása',
    difficulty: 2,
    basedOn: 'Szöveges feladatok LNKO-val és LKKT-vel',
    problem: 'Egy zöldséges $126$ almából és $168$ körtéből a lehető legtöbb egyforma gyümölcscsomagot szeretne összeállítani úgy, hogy ne maradjon ki egyetlen gyümölcs sem. Hány csomagot készíthet, és hány alma, illetve hány körte kerül egy csomagba?',
    steps: [
      {
        text: 'A csomagok száma közös osztója a $126$-nak és a $168$-nak; a lehető legtöbb csomag tehát a két szám **legnagyobb közös osztója**.',
      },
      {
        text: 'Prímtényezős felbontások: $126 = 2 \\cdot 63 = 2 \\cdot 3^2 \\cdot 7$ és $168 = 8 \\cdot 21 = 2^3 \\cdot 3 \\cdot 7$.',
      },
      {
        text: 'Az LNKO a közös tényezők kisebb hatványainak szorzata: $\\text{LNKO}(126, 168) = 2 \\cdot 3 \\cdot 7 = 42$.',
      },
      {
        text: 'Egy csomagba $126 : 42 = 3$ alma és $168 : 42 = 4$ körte kerül.',
      },
    ],
    answer: 'Legfeljebb **$42$ csomag** készíthető; mindegyikben **$3$ alma** és **$4$ körte** lesz.',
  },
  {
    type: 'example',
    title: 'Szöveges feladat LKKT-vel: jelzőlámpák közös villanása',
    difficulty: 2,
    basedOn: 'Szöveges feladatok LNKO-val és LKKT-vel',
    problem: 'Három fényreklám $10:00:00$-kor egyszerre villan fel. Az első $12$, a második $15$, a harmadik $20$ másodpercenként villan. Hányszor villannak fel egyszerre $10:00:00$-tól $10:15:00$-ig (a kezdő és a záró időpontot is beleértve)?',
    steps: [
      {
        text: 'A közös felvillanások időközét a három periódus legkisebb közös többszöröse adja meg.',
      },
      {
        text: 'Prímtényezős felbontások: $12 = 2^2 \\cdot 3$, $15 = 3 \\cdot 5$, $20 = 2^2 \\cdot 5$.',
      },
      {
        text: '$\\text{LKKT}(12, 15, 20) = 2^2 \\cdot 3 \\cdot 5 = 60$ másodperc, vagyis pontosan $1$ perc.',
      },
      {
        text: '$10:00:00$-tól $10:15:00$-ig $15$ perc telik el. Mivel a $0.$ percben ($10:00:00$-kor) is együtt villannak, összesen $15 + 1 = 16$ közös felvillanás történik.',
      },
    ],
    answer: 'Összesen **$16$-szor** villannak fel egyszerre.',
  },

  // ── Nehezebb feladatok ───────────────────────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Számpárok meghatározása adott LNKO és LKKT mellett',
    difficulty: 3,
    basedOn: 'Legkisebb közös többszörös (LKKT) és az LNKO·LKKT összefüggés',
    problem: 'Határozzuk meg az összes olyan $(a; b)$ pozitív egész számpárt ($a \\le b$), amelyre $\\text{LNKO}(a, b) = 12$ és $\\text{LKKT}(a, b) = 360$!',
    figure: <GcdLcmBalanceFig />,
    steps: [
      {
        text: 'Mivel $\\text{LNKO}(a, b) = 12$, írjuk fel a két számot $a = 12x$ és $b = 12y$ alakban, ahol $x, y \\in \\mathbb{Z}^+$, $x \\le y$, és **$\\text{LNKO}(x, y) = 1$** (relatív prímek).',
      },
      {
        text: 'Alkalmazzuk az $\\text{LNKO}(a, b) \\cdot \\text{LKKT}(a, b) = a \\cdot b$ tételt: $12 \\cdot 360 = (12x) \\cdot (12y)$, amiből egyszerűsítéssel $x \\cdot y = \\dfrac{360}{12} = 30$.',
      },
      {
        text: 'Keressük meg a $30 = 2 \\cdot 3 \\cdot 5$ összes olyan $x \\cdot y$ felbontását ($x \\le y$), ahol $\\text{LNKO}(x, y) = 1$: $(1; 30)$, $(2; 15)$, $(3; 10)$, $(5; 6)$ — mind a négy pár relatív prím!',
      },
      {
        text: 'Szorozzuk vissza $12$-vel: $(12; 360)$, $(24; 180)$, $(36; 120)$, $(60; 72)$.',
      },
    ],
    answer: 'A keresett számpárok: **$(12; 360)$, $(24; 180)$, $(36; 120)$ és $(60; 72)$**.',
  },
  {
    type: 'example',
    title: 'Prímteszt négyzetgyökig',
    difficulty: 3,
    basedOn: 'Prímszámok, összetett számok és Eratoszthenész szitája',
    problem: 'Döntsük el számológép nélkül, hogy a $223$ prímszám-e!',
    steps: [
      {
        text: 'Becsüljük meg $\\sqrt{223}$-at: mivel $14^2 = 196 < 223 < 225 = 15^2$, ezért $\\sqrt{223} < 15$. Elég megvizsgálni a $15$-nél kisebb prímszámokat: $2, 3, 5, 7, 11, 13$.',
      },
      {
        text: '$2$-vel nem osztható (páratlan). $3$-mal nem osztható (jegyösszeg: $2 + 2 + 3 = 7$). $5$-tel nem osztható (nem $0$-ra vagy $5$-re végződik).',
      },
      {
        text: 'Próbáljuk a maradék három prímet: $223 = 7 \\cdot 31 + 6$ ($7 \\nmid 223$); $223 = 11 \\cdot 20 + 3$ ($11 \\nmid 223$); $223 = 13 \\cdot 17 + 2$ ($13 \\nmid 223$).',
      },
      {
        text: 'Mivel $\\sqrt{223}$-ig egyetlen prímszám sem osztja, a $223$ biztosan prímszám.',
      },
    ],
    answer: '**Igen**, a $223$ prímszám.',
  },

  // ── Emelt szintű feladatok ───────────────────────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    levels: EMELT,
    title: 'Pozitív osztók és páros osztók száma',
    difficulty: 2,
    basedOn: 'A számelmélet alaptétele és a pozitív osztók száma',
    problem: 'Hány pozitív osztója van a $720$-nak, és ezek közül hány páros?',
    figure: <DivisorCountGridFig />,
    steps: [
      {
        text: 'Prímtényezős felbontás: $720 = 72 \\cdot 10 = (2^3 \\cdot 3^2) \\cdot (2 \\cdot 5) = 2^4 \\cdot 3^2 \\cdot 5^1$.',
      },
      {
        text: 'Az összes pozitív osztó száma a $d(n) = (\\alpha_1 + 1)(\\alpha_2 + 1)(\\alpha_3 + 1)$ képlettel: $d(720) = (4 + 1)(2 + 1)(1 + 1) = 5 \\cdot 3 \\cdot 2 = 30$.',
      },
      {
        text: 'Egy osztó akkor páros, ha a $2$ kitevője legalább $1$ (azaz $\\beta_1 \\in \\{1, 2, 3, 4\\}$, ami $4$ lehetőség), míg a $3$ és az $5$ kitevője szabadon választható ($3$ és $2$ lehetőség): $4 \\cdot 3 \\cdot 2 = 24$.',
      },
      {
        text: 'Ellenőrzés: a páratlan osztók a $3^2 \\cdot 5^1 = 45$ osztói, számuk $(2 + 1)(1 + 1) = 6$, és $24 + 6 = 30$.',
      },
    ],
    answer: 'A $720$-nak **$30$ pozitív osztója** van, ebből **$24$ páros**.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Oszthatósági bizonyítás szorzattá alakítással',
    difficulty: 3,
    basedOn: 'Az oszthatóság tulajdonságai és bizonyításuk',
    problem: 'Bizonyítsuk be, hogy minden $n \\in \\mathbb{Z}$ egész szám esetén $24 \\mid n(n^2 - 1)(n + 2)$!',
    steps: [
      {
        text: 'Alakítsuk szorzattá a kifejezést: $n(n^2 - 1)(n + 2) = (n - 1) \\cdot n \\cdot (n + 1) \\cdot (n + 2)$, ami **négy egymást követő egész szám** szorzata.',
      },
      {
        text: 'Négy egymást követő egész szám között pontosan két páros szám van, és e két egymást követő páros szám közül az egyik osztható $2$-vel, a másik pedig $4$-gyel is. Így a szorzat osztható $2 \\cdot 4 = 8$-cal.',
      },
      {
        text: 'Négy egymást követő egész szám között biztosan van legalább egy $3$-mal osztható szám is, tehát a szorzat osztható $3$-mal.',
      },
      {
        text: 'Mivel $\\text{LNKO}(8, 3) = 1$, a szorzat osztható $8 \\cdot 3 = 24$-gyel minden $n \\in \\mathbb{Z}$ esetén.',
      },
    ],
    answer: 'A kifejezés $4$ egymást követő egész szorzata, így $8$-cal és $3$-mal is osztható; mivel $\\text{LNKO}(8, 3) = 1$, **$24$-gyel is osztható**.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Maradékos osztás: négyzetszámok és magas hatvány maradéka',
    difficulty: 3,
    basedOn: 'Maradékos osztás és maradékosztályok',
    problem: 'a) Igazoljuk, hogy nincs olyan $n \\in \\mathbb{Z}$, amelyre $4 \\mid (n^2 + 2)$!\nb) Mennyi a $7^{2026}$ szám $5$-tel való osztási maradéka?',
    figure: <EuclideanDivisionLineFig />,
    steps: [
      {
        text: '**a)** Vizsgáljuk $n$ paritását! Ha $n = 2k$ páros, akkor $n^2 + 2 = 4k^2 + 2$, amely $4$-gyel osztva $2$ maradékot ad. Ha $n = 2k + 1$ páratlan, akkor $n^2 + 2 = 4k^2 + 4k + 3 = 4(k^2 + k) + 3$, amely $4$-gyel osztva $3$ maradékot ad.',
      },
      {
        text: 'Mivel a maradék minden esetben $2$ vagy $3$ (sosem $0$), a $4 \\mid (n^2 + 2)$ feltétel egyetlen egész számra sem teljesül.',
      },
      {
        text: '**b)** Mivel $7 = 5 \\cdot 1 + 2$, a $7^{2026}$ ugyanazt az $5$-ös maradékot adja, mint $2^{2026}$. Vizsgáljuk $2^k$ maradékait $5$-tel osztva: $2^1 \\equiv 2$, $2^2 = 4 \\equiv 4$, $2^3 = 8 \\equiv 3$, $2^4 = 16 \\equiv 1 \\pmod{5}$.',
      },
      {
        text: 'A maradékok $4$-es periódussal ismétlődnek ($2, 4, 3, 1$). Mivel $2026 = 4 \\cdot 506 + 2$, a maradék megegyezik $2^2 = 4$ maradékával, azaz $4$.',
      },
    ],
    answer: 'a) $n^2 + 2$ maradéka $4$-gyel osztva csak $2$ vagy $3$ lehet, így sosem osztható $4$-gyel.\nb) A $7^{2026}$ szám $5$-ös maradéka **$4$**.',
  },

  // ── Tipikus hibák ────────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Az 1 prímszámnak vélése',
    wrong: '„A $10$-nél kisebb prímszámok: $1, 2, 3, 5, 7$, tehát $5$ darab van.”',
    why: 'A prímszám definíciója szerint **pontosan két** pozitív osztója van ($1$ és önmaga). Az $1$-nek csak **egy** pozitív osztója van ($1$), ezért se nem prím, se nem összetett (különben a prímtényezős felbontás sem lenne egyértelmű).',
    right: 'A $10$-nél kisebb prímszámok: $2, 3, 5, 7$, vagyis **$4$ darab** van.',
  },
  {
    type: 'mistake',
    title: 'A 2 kifelejtése a prímszámok közül',
    wrong: '„Minden prímszám páratlan, ezért a legkisebb prím a $3$.”',
    why: 'A $2$-nek pontosan két pozitív osztója van ($1$ és $2$), így megfelel a definíciónak! A $2$ az egyetlen páros prímszám; ez gyakran okoz csapdát „két prím összege páratlan” típusú feladatokban (ilyenkor az egyik prím biztosan $2$).',
    right: 'A legkisebb prímszám a **$2$**, és egyben ez az egyetlen páros prímszám.',
  },
  {
    type: 'mistake',
    title: 'LNKO és LKKT kitevőinek felcserélése',
    wrong: '„A **legnagyobb** közös osztóhoz a **nagyobb** kitevőket, a **legkisebb** közös többszöröshöz a **kisebb** kitevőket vesszük.”',
    why: 'A „legnagyobb/legkisebb” szavak miatt könnyű összekeverni, de a logika pont fordított! Az osztónak bele kell férnie mindkét számba (ezért csak a közös prímek **kisebb** hatványa fér bele), a többszörösnek pedig mindkét számot tartalmaznia kell (ezért az összes prím **nagyobb** hatványa kell).',
    right: '**LNKO** = közös prímek **kisebb** kitevői; **LKKT** = összes prím **nagyobb** kitevői.',
  },
  {
    type: 'mistake',
    title: 'Nem relatív prím párok használata összetett oszthatóságnál',
    wrong: '„A $12$ osztható $2$-vel is és $4$-gyel is, ezért osztható $2 \\cdot 4 = 8$-cal.”',
    why: 'Az összetett oszthatósági szabály **csak relatív prím** tényezőkre igaz! Mivel $\\text{LNKO}(2, 4) = 2 \\neq 1$, a $2$-vel való oszthatóság már eleve benne van a $4$-gyel való oszthatóságban, nem ad új információt.',
    right: 'A $8$-cal való oszthatóságot az utolsó $3$ számjegyből ellenőrizzük; $36$-nál $4$-gyel és $9$-cel ($\\text{LNKO}(4, 9) = 1$), $12$-nél $3$-mal és $4$-gyel ($\\text{LNKO}(3, 4) = 1$).',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Pozitív osztók számánál a „+ 1” elhagyása',
    wrong: '„A $72 = 2^3 \\cdot 3^2$ pozitív osztóinak száma $3 \\cdot 2 = 6$.”',
    why: 'A kitevők egyszerű összeszorzása kihagyja a $0$. hatvány választását ($2^0 = 1$ és $3^0 = 1$), így lemaradnak az $1, 2, 3, 4, 8, 9$ osztók!',
    right: 'Minden kitevőhöz **$1$-et kell adni**: $d(72) = (3 + 1)(2 + 1) = 4 \\cdot 3 = 12$.',
  },

  // ── Így jöhet az érettségin ──────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – 36-tal osztható négyjegyű számok',
    points: 4,
    problem: 'Határozza meg az összes olyan $\\overline{6a4b}$ négyjegyű pozitív egész számot, amely osztható $36$-tal!',
    steps: [
      {
        text: 'Mivel $36 = 4 \\cdot 9$ és $\\text{LNKO}(4, 9) = 1$, a szám pontosan akkor osztható $36$-tal, ha $4$-gyel és $9$-cel is osztható.',
      },
      {
        text: 'A $4$-gyel való oszthatóság feltétele, hogy az utolsó két jegyből álló $\\overline{4b}$ szám osztható legyen $4$-gyel: $b \\in \\{0, 4, 8\\}$.',
      },
      {
        text: 'A $9$-cel való oszthatóság feltétele, hogy $6 + a + 4 + b = 10 + a + b$ osztható legyen $9$-cel. Vizsgáljuk a három esetet:\n- $b = 0$: $10 + a$ osztható $9$-cel $\\Rightarrow a = 8 \\Rightarrow 6840$.\n- $b = 4$: $14 + a$ osztható $9$-cel $\\Rightarrow a = 4 \\Rightarrow 6444$.\n- $b = 8$: $18 + a$ osztható $9$-cel $\\Rightarrow a = 0$ vagy $a = 9 \\Rightarrow 6048$ és $6948$.',
      },
    ],
    answer: 'A keresett négyjegyű számok: **$6048$, $6444$, $6840$ és $6948$**.',
    scoring: [
      'A $36 = 4 \\cdot 9$ relatív prím felbontás felismerése és a $b \\in \\{0, 4, 8\\}$ értékek meghatározása: **1 pont**',
      'A $9$-cel való oszthatóság felírása és $b = 0$, illetve $b = 4$ eset megoldása ($6840, 6444$): **1 pont**',
      'A $b = 8$ eset mindkét megoldásának ($a = 0$ és $a = 9$) megtalálása: **2 pont** *(ha $a = 0$ vagy $a = 9$ kimarad: 1 pont)*',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Iskolai sportnap (LNKO és LKKT)',
    points: 12,
    problem:
      'Egy iskolai sportnapra $180$ müzliszeletet, $144$ almát és $108$ palack vizet rendeltek.\n\na) Legfeljebb hány egyforma ajándékcsomagot tudnak összeállítani úgy, hogy mindenből ugyanannyi kerüljön egy csomagba és semmi se maradjon meg? Hány müzliszelet, alma és palack víz kerül egy csomagba?\n\nb) A futópályán két tanuló $8:30$-kor egyszerre indul el a rajtvonalról. Az egyik $84$ másodperc, a másik $105$ másodperc alatt fut le egy kört egyenletes sebességgel. Hány óra hány perckor találkoznak először újra a rajtvonalnál, és addig hány kört tett meg az egyes futó?',
    steps: [
      {
        text: '**a)** A csomagok legnagyobb száma $\\text{LNKO}(180, 144, 108)$. Prímtényezős felbontások:\n$180 = 2^2 \\cdot 3^2 \\cdot 5$, $\\;144 = 2^4 \\cdot 3^2$, $\\;108 = 2^2 \\cdot 3^3$.',
      },
      {
        text: 'A közös prímtényezők legkisebb kitevőjű hatványainak szorzata: $\\text{LNKO}(180, 144, 108) = 2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$. Tehát legfeljebb $36$ csomag készíthető.',
      },
      {
        text: 'Egy csomag tartalma: $180 : 36 = 5$ müzliszelet, $144 : 36 = 4$ alma és $108 : 36 = 3$ palack víz.',
      },
      {
        text: '**b)** A legelső közös áthaladás a rajtvonalon $\\text{LKKT}(84, 105)$ másodperc múlva történik. Prímtényezős felbontások: $84 = 2^2 \\cdot 3 \\cdot 7$ és $105 = 3 \\cdot 5 \\cdot 7$.',
      },
      {
        text: '$\\text{LKKT}(84, 105) = 2^2 \\cdot 3 \\cdot 5 \\cdot 7 = 420$ másodperc $= 7$ perc. Így $8:30 + 7$ perc $= 8:37$-kor találkoznak újra a rajtvonalnál.',
      },
      {
        text: 'A megtett körök száma: az első futó $420 : 84 = 5$ kört, a második futó $420 : 105 = 4$ kört tett meg.',
      },
    ],
    answer:
      'a) Legfeljebb **$36$ csomag**; egy csomagban **$5$ müzliszelet, $4$ alma és $3$ palack víz**.\nb) **$8:37$-kor** találkoznak újra; addig az első futó **$5$**, a második **$4$ kört** tett meg.',
    scoring: [
      'a) Annak felismerése, hogy a csomagok száma $\\text{LNKO}(180, 144, 108)$: **1 pont**',
      'a) A három szám prímtényezős felbontása és az $\\text{LNKO} = 36$ helyes kiszámítása: **3 pont**',
      'a) Az egy csomagba kerülő darabszámok ($5, 4, 3$) meghatározása: **2 pont**',
      'b) Annak felismerése, hogy $\\text{LKKT}(84, 105)$ szükséges, és a prímtényezős felbontás: **2 pont**',
      'b) $\\text{LKKT} = 420$ mp $= 7$ perc és a $8:37$ időpont kiszámítása: **2 pont**',
      'b) A megtett körök számának ($5$ és $4$) meghatározása: **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Osztók száma és LNKO-s számpárok',
    points: 14,
    problem:
      'a) Hány pozitív osztója van az $1800$ számnak, és ezek közül hány osztható $6$-tal?\n\nb) Határozza meg azt a legkisebb pozitív egész számot, amelynek pontosan $18$ pozitív osztója van!\n\nc) Két pozitív egész szám összege $168$, a legnagyobb közös osztójuk pedig $24$. Határozza meg az összes ilyen rendezetlen számpárt!',
    steps: [
      {
        text: '**a)** $1800 = 18 \\cdot 100 = (2 \\cdot 3^2) \\cdot (2^2 \\cdot 5^2) = 2^3 \\cdot 3^2 \\cdot 5^2$. Az összes pozitív osztó száma: $d(1800) = (3 + 1)(2 + 1)(2 + 1) = 4 \\cdot 3 \\cdot 3 = 36$.',
      },
      {
        text: 'Egy osztó akkor osztható $6 = 2 \\cdot 3$-mal, ha a $2$ kitevője legalább $1$ ($3$ lehetőség: $1, 2, 3$), a $3$ kitevője legalább $1$ ($2$ lehetőség: $1, 2$), az $5$ kitevője pedig $0, 1$ vagy $2$ ($3$ lehetőség). Így $3 \\cdot 2 \\cdot 3 = 18$ ilyen osztó van.',
      },
      {
        text: '**b)** Ha $d(n) = (\\alpha_1 + 1) \\cdots (\\alpha_k + 1) = 18$, akkor a $18$ összes $1$-nél nagyobb tényezőkből álló szorzatalakját megvizsgáljuk, és a legnagyobb kitevőkhöz mindig a legkisebb prímeket ($2, 3, 5, \\ldots$) rendeljük:\n- $18 \\Rightarrow 2^{17} = 131\\,072$\n- $9 \\cdot 2 \\Rightarrow 2^8 \\cdot 3^1 = 768$\n- $6 \\cdot 3 \\Rightarrow 2^5 \\cdot 3^2 = 288$\n- $3 \\cdot 3 \\cdot 2 \\Rightarrow 2^2 \\cdot 3^2 \\cdot 5^1 = 180$.\nA legkisebb ilyen szám a $180$.',
      },
      {
        text: '**c)** Írjuk fel a számokat $a = 24x$ és $b = 24y$ alakban, ahol $x, y \\in \\mathbb{Z}^+$, $x \\le y$ és $\\text{LNKO}(x, y) = 1$.',
      },
      {
        text: 'Az összegből $24(x + y) = 168 \\Rightarrow x + y = 7$. A lehetséges $(x; y)$ párok ($x \\le y$): $(1; 6)$, $(2; 5)$, $(3; 4)$. Mindhárom pár relatív prím!',
      },
      {
        text: 'Visszaszorozva $24$-gyel a keresett számpárok: $(24; 144)$, $(48; 120)$ és $(72; 96)$.',
      },
    ],
    answer:
      'a) Összesen **$36$** pozitív osztó, ebből **$18$** osztható $6$-tal.\nb) A legkisebb ilyen szám: **$180$**.\nc) A három számpár: **$(24; 144)$, $(48; 120)$ és $(72; 96)$**.',
    scoring: [
      'a) $1800 = 2^3 \\cdot 3^2 \\cdot 5^2$ és $d(1800) = 36$: **2 pont**',
      'a) A $6$-tal osztható osztók számának ($18$) indoklása és kiszámítása: **2 pont**',
      'b) A $18$ összes lehetséges szorzatalakjának felírása ($18; 9\\cdot 2; 6\\cdot 3; 3\\cdot 3\\cdot 2$): **3 pont**',
      'b) A legkisebb jelöltek kiszámítása és a $180$ kiválasztása: **2 pont**',
      'c) $a = 24x, b = 24y$, $\\text{LNKO}(x, y) = 1$ és $x + y = 7$ felírása: **2 pont**',
      'c) A három relatív prím pár megkeresése és a $(24; 144), (48; 120), (72; 96)$ válaszok: **3 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Prímszámok, maradékok és tört egész értékei',
    points: 16,
    problem:
      'a) Bizonyítsa be, hogy minden $p > 3$ prímszám esetén $p^2 - 1$ osztható $24$-gyel!\n\nb) Létezik-e olyan $p > 3$ prímszám, amelyre $p + 2$ és $p + 4$ is prímszám? Válaszát indokolja!\n\nc) Határozza meg az összes olyan $n$ pozitív egész számot, amelyre a $\\dfrac{2n + 19}{n + 2}$ tört értéke egész szám!',
    steps: [
      {
        text: '**a)** Alakítsuk szorzattá: $p^2 - 1 = (p - 1)(p + 1)$. Mivel $p > 3$ prím, $p$ páratlan, ezért $p - 1$ és $p + 1$ két egymást követő páros szám. Két egymást követő páros szám közül az egyik osztható $4$-gyel, a másik pedig legalább $2$-vel, így $8 \\mid (p - 1)(p + 1)$.',
      },
      {
        text: 'Másrészt $p - 1$, $p$ és $p + 1$ három egymást követő egész szám, tehát pontosan az egyikük osztható $3$-mal. Mivel $p > 3$ prímszám, $3 \\nmid p$, így biztosan $3 \\mid (p - 1)$ vagy $3 \\mid (p + 1)$, tehát $3 \\mid (p - 1)(p + 1)$.',
      },
      {
        text: 'Mivel $\\text{LNKO}(8, 3) = 1$, a $p^2 - 1$ szorzat osztható $8 \\cdot 3 = 24$-gyel.',
      },
      {
        text: '**b)** Vizsgáljuk $p$ osztási maradékát $3$-mal! Mivel $p > 3$ prím, $3 \\nmid p$, így $p = 3k + 1$ vagy $p = 3k + 2$ ($k \\in \\mathbb{Z}^+$).\n- Ha $p = 3k + 1$, akkor $p + 2 = 3(k + 1)$, ami osztható $3$-mal és nagyobb $3$-nál, tehát összetett.\n- Ha $p = 3k + 2$, akkor $p + 4 = 3(k + 2)$, ami szintén $3$-nál nagyobb, $3$-mal osztható összetett szám.\nÍgy **nem létezik** ilyen $p > 3$ prímszám.',
      },
      {
        text: '**c)** Válasszuk le az egész részt: $\\dfrac{2n + 19}{n + 2} = \\dfrac{2(n + 2) + 15}{n + 2} = 2 + \\dfrac{15}{n + 2}$.',
      },
      {
        text: 'Ez pontosan akkor egész szám, ha $(n + 2) \\mid 15$. Mivel $n \\ge 1$, ezért $n + 2 \\ge 3$. A $15$ legalább $3$-as pozitív osztói: $3, 5, 15$. Innen $n + 2 = 3 \\Rightarrow n = 1$; $n + 2 = 5 \\Rightarrow n = 3$; $n + 2 = 15 \\Rightarrow n = 13$.',
      },
    ],
    answer:
      'a) Bizonyítva ($8 \\mid (p^2 - 1)$ és $3 \\mid (p^2 - 1)$, $\\text{LNKO}(8, 3) = 1$).\nb) **Nem létezik** ilyen $p > 3$ prímszám.\nc) **$n \\in \\{1, 3, 13\\}$** ($3$ megoldás).',
    scoring: [
      'a) $p^2 - 1 = (p - 1)(p + 1)$ felbontás és a $8$-cal való oszthatóság igazolása: **3 pont**',
      'a) A $3$-mal való oszthatóság igazolása és hivatkozás $\\text{LNKO}(8, 3) = 1$-re: **3 pont**',
      'b) Maradékosztályok szerinti esetbontás ($3k + 1$ és $3k + 2$): **3 pont**',
      'b) Annak megjegyzése, hogy a kapott többszörösök $> 3$, így összetettek, és a helyes következtetés: **2 pont**',
      'c) $\\dfrac{2n + 19}{n + 2} = 2 + \\dfrac{15}{n + 2}$ átalakítás: **2 pont**',
      'c) A $15$ osztóinak vizsgálata ($n + 2 \\ge 3$) és az $n \\in \\{1, 3, 13\\}$ megoldások megadása: **3 pont**',
    ],
  },
];
