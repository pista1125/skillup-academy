import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CommonBaseTree,
  DomainTable,
  IrrationalPowerApprox,
  PermanenceLadder,
  PowerAnatomy,
  PowerIdentitiesTable,
  RationalPowerBridge,
  SignComparison,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 4.1 Hatványozás és azonosságai – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hatvanyozasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A hatványozás a középszintű érettségi **alapeszköze**: szinte nincs olyan feladatsor, amelyben ne kellene negatív vagy tört kitevővel számolni, illetve hatványos kifejezést egyszerűsíteni. Az I. részben 2–3 pontos rövid feladatként jelenik meg (pl. érték kiszámítása, közös alapra hozás, normálalakos műveletek), a II. részben pedig az **exponenciális egyenletek**, a **kamatos kamat**, a **mértani sorozat** és a **függvények** alapja. A legtöbb pontvesztést a zárójel nélküli negatív alap ($-3^2$ vs. $(-3)^2$) és a negatív kitevő félreértése okozza.`,
    typicalTasks: [
      'Számítsd ki a $16^{-3/4} + 27^{2/3} - (-2)^0$ kifejezés pontos értékét!',
      'Írd fel egyetlen 2-es alapú hatványként: $\\dfrac{8^4 \\cdot 16^{-2}}{4^3}$!',
      'Egyszerűsítsd a $\\dfrac{(a^3 b^{-2})^2}{a^4 b^{-5}}$ kifejezést ($a, b \\ne 0$)!',
      'Rendezd növekvő sorrendbe: $2^{30}$, $4^{14}$, $8^{11}$!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a hatványozás **elméleti megalapozása** is számonkérhető (különösen a szóbeli tételeknél): miért $a^0 = 1$, miért $a^{-n} = \\frac{1}{a^n}$, mi a **permanencia-elv**, és hogyan bizonyítjuk az öt hatványazonosságot egész, majd racionális kitevőkre. Írásbelin gyakoriak az **összetett tört- és gyökkitevős egyszerűsítések**, az **értelmezési tartomány** pontos megadása, valamint a nagy kitevőjű hatványok **összehasonlítása** és az **irracionális kitevő** szemléletes értelmezése.`,
    typicalTasks: [
      'Indokold meg a permanencia-elv segítségével, miért $a^0 = 1$ és $a^{-n} = \\frac{1}{a^n}$ ($a \\ne 0$)!',
      'Bizonyítsd be, hogy $(a^m)^n = a^{m \\cdot n}$ minden $a > 0$ és $m, n \\in \\mathbb{Q}$ esetén!',
      'Egyszerűsítsd a $\\dfrac{a^{3/2} - b^{3/2}}{a^{1/2} - b^{1/2}} - (ab)^{1/2}$ kifejezést ($a, b > 0, a \\ne b$)!',
      'Döntsd el számológép nélkül, melyik nagyobb: $2^{300}$ vagy $3^{200}$, illetve $3^{\\sqrt{2}}$ vagy $9^{0{,}7}$!',
    ],
  },
  {
    type: 'text',
    body: `A hatványozás az **ismételt szorzás** rövidítése, de a matematika nem állt meg a pozitív egész kitevőknél: a fogalmat lépésről lépésre kiterjesztették a **nullára**, a **negatív egészekre**, a **racionális** (tört) számokra, végül pedig az **irracionális** kitevőkre is. Ebben a leckében végigmegyünk minden lépcsőfokon, tisztázzuk az öt alapvető azonosságot és az értelmezési tartomány szabályait – így egyetlen előjel- vagy kitevőcsapda sem fog meglepni.`,
  },

  // ── 1. Mi a hatványozás? Pozitív egész kitevő ──────────────
  { type: 'section', title: 'Mi a hatványozás? Pozitív egész kitevő' },
  {
    type: 'definition',
    term: 'Pozitív egész kitevőjű hatvány',
    body: `Ha $a \\in \\mathbb{R}$ tetszőleges valós szám és $n \\in \\mathbb{N}^+$ pozitív egész szám, akkor az $a$ szám **$n$-edik hatványa** az $n$ darab $a$ tényező szorzata:
$$a^n = \\underbrace{a \\cdot a \\cdot \\ldots \\cdot a}_{n \\text{ tényező}}$$
Különleges esetként $n = 1$-re: $a^1 = a$. Az $a$ számot **alapnak**, az $n$ számot **kitevőnek**, az $a^n$ eredményt pedig **hatványértéknek** nevezzük.`,
  },
  {
    type: 'figure',
    figure: <PowerAnatomy />,
    caption: 'A hatvány anatómiája: a $2^5 = 32$ kifejezésben a $2$ az alap, az $5$ a kitevő, a $32$ pedig a hatványérték.',
  },
  {
    type: 'rule',
    title: 'Speciális alapok pozitív egész kitevővel',
    body: `- **1 hatványai:** $1^n = 1$ minden $n \\in \\mathbb{N}^+$ esetén.
- **0 hatványai:** $0^n = 0$ minden $n \\in \\mathbb{N}^+$ esetén (mert $0 \\cdot 0 \\cdots 0 = 0$).
- **$-1$ hatványai:** $(-1)^n = +1$, ha $n$ **páros**, és $(-1)^n = -1$, ha $n$ **páratlan**.`,
  },
  {
    type: 'tip',
    title: 'Tanuld meg fejből a kis hatványokat!',
    body: `Érettségin rengeteg időt spórolsz, ha ránézésre felismered a gyakori hatványokat:
- **2-es alap:** $2^1=2,\\ 2^2=4,\\ 2^3=8,\\ 2^4=16,\\ 2^5=32,\\ 2^6=64,\\ 2^7=128,\\ 2^8=256,\\ 2^9=512,\\ 2^{10}=1024$.
- **3-as alap:** $3^1=3,\\ 3^2=9,\\ 3^3=27,\\ 3^4=81,\\ 3^5=243$.
- **5-ös alap:** $5^1=5,\\ 5^2=25,\\ 5^3=125,\\ 5^4=625$.`,
  },

  // ── 2. Előjel és zárójel: (−a)ⁿ és −aⁿ különbsége ──────────
  { type: 'section', title: 'Előjel és zárójel: (−a)ⁿ és −aⁿ különbsége' },
  {
    type: 'text',
    body: `A műveleti sorrend egyik legfontosabb szabálya, hogy a **hatványozás erősebb az ellentettképzésnél** (az előjel-váltásnál). Emiatt két nagyon hasonlóan kinéző kifejezés páros kitevő esetén **teljesen más értéket** ad.`,
  },
  {
    type: 'rule',
    title: 'Zárójel szerepe negatív alapnál',
    body: `- **Zárójellel:** $(-a)^n$ esetén a mínusz jel **az alap része**, tehát magát a $(-a)$ számot szorozzuk össze $n$-szer.
  - Páros $n$-re: $(-a)^n = +a^n$ (pl. $(-3)^2 = (-3)\\cdot(-3) = 9$).
  - Páratlan $n$-re: $(-a)^n = -a^n$ (pl. $(-3)^3 = -27$).
- **Zárójel nélkül:** $-a^n = -(a^n)$, azaz előbb hatványozzuk az $a$-t, és **utána** vesszük az ellentettjét!
  - Például $-3^2 = -(3^2) = -9$, és $-2^4 = -16$.`,
  },
  {
    type: 'figure',
    figure: <SignComparison />,
    caption: 'Páros kitevőnél a zárójel dönti el az előjelet: $(-3)^2 = +9$, de $-3^2 = -9$. Páratlan kitevőnél mindkettő $-27$.',
  },
  {
    type: 'tip',
    title: 'Behelyettesítésnél mindig tegyél zárójelet!',
    body: `Ha az $x^2 - 2x$ kifejezésbe $x = -3$-at helyettesítesz be, **soha** ne írd úgy, hogy $-3^2 - 2 \\cdot (-3)$! A helyes alak $(-3)^2 - 2 \\cdot (-3) = 9 + 6 = 15$. Negatív szám behelyettesítésekor a zárójel kötelező.`,
  },

  // ── 3. Nulla és negatív egész kitevő ───────────────────────
  { type: 'section', title: 'Nulla és negatív egész kitevő' },
  {
    type: 'text',
    body: `Mi történik, ha a $2^3, 2^2, 2^1$ sorozatot folytatjuk lefelé? Minden alkalommal, amikor a kitevő $1$-gyel csökken, a hatványérték az alappal ($2$-vel) **osztódik**. Ezt a mintát folytatva kapjuk a nulla és a negatív egész kitevőjű hatványok definícióját.`,
  },
  {
    type: 'figure',
    figure: <PermanenceLadder />,
    caption: 'A kitevő $1$-gyel csökkentése mindig az alappal való osztást jelent: így adódik a $2^0 = 1$, a $2^{-1} = \\frac{1}{2}$ és a $2^{-2} = \\frac{1}{4}$.',
  },
  {
    type: 'definition',
    term: 'Nulla és negatív egész kitevőjű hatvány',
    body: `Minden $a \\in \\mathbb{R} \\setminus \\{0\\}$ (azaz $a \\ne 0$) valós számra és $n \\in \\mathbb{N}^+$ pozitív egész számra:
$$a^0 = 1 \\qquad \\text{és} \\qquad a^{-n} = \\frac{1}{a^n}$$
Tört alap esetén különösen hasznos a reciprokos alak ($a, b \\ne 0$):
$$\\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n$$`,
  },
  {
    type: 'rule',
    title: 'A 0 alap tilalma nem pozitív kitevőknél',
    body: `A **$0^0$ kifejezést nem értelmezzük** (a $0^n = 0$ és az $a^0 = 1$ szabály ellentmondana egymásnak), és **$0^{-n}$ sem értelmezett**, mert $\\frac{1}{0^n}$ nullával való osztást jelentene.`,
  },
  {
    type: 'tip',
    title: 'A negatív kitevő NEM negatív számot jelent!',
    body: `A leggyakoribb tévhit, hogy $2^{-3} = -8$. Valójában a negatív kitevő **reciprokot** (törtbe fordulást) jelent: $2^{-3} = \\frac{1}{2^3} = \\frac{1}{8} > 0$. Pozitív alap bármilyen valós kitevőjű hatványa **mindig pozitív**!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $-2^4 + (-2)^4$ kifejezés értéke?',
        options: ['$0$', '$32$', '$-32$'],
        correct: 0,
        feedback: '$-2^4 = -(2^4) = -16$, míg $(-2)^4 = +16$. A kettő összege $-16 + 16 = 0$.',
      },
      {
        question: 'Mennyi a $\\left(\\dfrac{2}{3}\\right)^{-2}$ hatvány értéke?',
        options: ['$-\\dfrac{4}{9}$', '$\\dfrac{9}{4}$', '$\\dfrac{4}{9}$'],
        correct: 1,
        feedback: 'Negatív kitevőnél megfordítjuk a törtet és a kitevő pozitív lesz: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.',
      },
      {
        question: 'Melyik állítás **igaz** a $(-5)^0$ és $-5^0$ kifejezésekre?',
        options: ['Mindkettő $1$', '$(-5)^0 = 1$, de $-5^0 = -1$', 'Mindkettő $-1$'],
        correct: 1,
        feedback: '$(-5)^0 = 1$ (nem nulla szám $0$-adik hatványa $1$), míg $-5^0 = -(5^0) = -1$ (a mínusz a hatvány előtt áll).',
      },
    ],
  },

  // ── 4. A permanencia-elv és a kiterjesztés indoklása (EMELT) ─
  { type: 'section', levels: EMELT, title: 'A permanencia-elv és a kiterjesztés indoklása' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Permanencia-elv (állandósági elv)',
    body: `Amikor egy matematikai műveletet (jelen esetben a hatványozást) egy szűkebb számhalmazról ($\\mathbb{N}^+$) egy bővebb számhalmazra ($\\mathbb{Z}$, majd $\\mathbb{Q}$, végül $\\mathbb{R}$) terjesztünk ki, az új definíciót úgy választjuk meg, hogy **a korábban már igaz alapvető műveleti azonosságok** (elsősorban az $a^m \\cdot a^n = a^{m+n}$) **továbbra is érvényben maradjanak**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A kiterjesztés kényszerítő ereje (szóbeli tételhez)',
    body: `Tegyük fel, hogy $a \\ne 0$, és az $a^m \\cdot a^n = a^{m+n}$ azonosságot meg akarjuk tartani a $0$, a negatív egész és a tört kitevőkre is:
1. **Nulla kitevő:** Legyen $m \\in \\mathbb{N}^+$ és $n = 0$. Ekkor $a^m \\cdot a^0 = a^{m+0} = a^m$. Mivel $a \\ne 0$, oszthatunk $a^m$-mel: **$a^0 = 1$** az egyetlen lehetséges választás.
2. **Negatív egész kitevő:** Legyen $n \\in \\mathbb{N}^+$. Ekkor $a^n \\cdot a^{-n} = a^{n + (-n)} = a^0 = 1$. Osztva $a^n \\ne 0$-val: **$a^{-n} = \\dfrac{1}{a^n}$** az egyetlen lehetséges választás.
3. **Racionális kitevő ($a > 0$):** Ha az $(a^r)^n = a^{r \\cdot n}$ azonosságot megtartjuk $r = \\frac{1}{n}$-re ($n \\in \\mathbb{N}^+, n \\ge 2$), akkor $\\left(a^{1/n}\\right)^n = a^{(1/n) \\cdot n} = a^1 = a$. Mivel $a > 0$, az egyetlen pozitív valós szám, amelynek $n$-edik hatványa $a$, éppen a **$\\sqrt[n]{a}$**. Innen pedig $a^{m/n} = \\left(a^{1/n}\\right)^m = \\left(\\sqrt[n]{a}\\right)^m = \\sqrt[n]{a^m}$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Így beszélj róla a szóbelin!',
    body: `Szóbeli érettségin ne csak azt mondd, hogy „így definiáltuk, kész”, hanem mutasd meg a fenti 3 soros levezetést! A vizsgáztató pontosan azt keresi, hogy látod: a definíciók **nem önkényesek**, hanem az $a^m \\cdot a^n = a^{m+n}$ és $(a^m)^n = a^{mn}$ azonosságok megőrzéséből **egyértelműen következnek**.`,
  },

  // ── 5. A hatványozás öt azonossága ─────────────────────────
  { type: 'section', title: 'A hatványozás öt azonossága' },
  {
    type: 'text',
    body: `A hatványozás azonosságai két tiszta csoportba rendezhetők: az első háromnál **az alap közös**, a másik kettőnél **a kitevő közös**. Mind az öt azonosság érvényes tetszőleges pozitív alapok ($a, b > 0$) és tetszőleges valós kitevők ($m, n \\in \\mathbb{R}$) esetén (egész kitevőknél negatív alapokra is, ha nincs nullával osztás).`,
  },
  {
    type: 'figure',
    figure: <PowerIdentitiesTable />,
    caption: 'Az öt hatványazonosság áttekintése: mindig ellenőrizd, hogy az alap vagy a kitevő azonos-e!',
  },
  {
    type: 'rule',
    title: 'Azonos alapú hatványok azonosságai',
    body: `1. **Szorzás:** $a^m \\cdot a^n = a^{m + n}$ (az alap változatlan, a kitevőket **összeadjuk**).
2. **Osztás:** $\\dfrac{a^m}{a^n} = a^{m - n}$ ($a \\ne 0$; az alap változatlan, a kitevőket **kivonjuk**).
3. **Hatvány hatványa:** $(a^m)^n = a^{m \\cdot n}$ (az alap változatlan, a kitevőket **összeszorozzuk**).`,
  },
  {
    type: 'rule',
    title: 'Azonos kitevőjű hatványok azonosságai',
    body: `4. **Szorzat hatványa:** $(a \\cdot b)^n = a^n \\cdot b^n$ (tényezőnként hatványozunk – és visszafelé: $a^n \\cdot b^n = (ab)^n$).
5. **Hányados hatványa:** $\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$ ($b \\ne 0$; számlálót és nevezőt külön hatványozunk).`,
  },
  {
    type: 'tip',
    title: 'Vigyázz: összegre és különbségre NINCS hatványazonosság!',
    body: `Általában $(a + b)^n \\ne a^n + b^n$! Például $(3 + 4)^2 = 49$, míg $3^2 + 4^2 = 9 + 16 = 25$. Összeg hatványát csak a nevezetes azonosságokkal vagy a binomiális tétellel bonthatod fel, és **azonos hatványok összeadásakor** (pl. $2^5 + 2^5$) a kiemelés segít: $2^5 + 2^5 = 2 \\cdot 2^5 = 2^6$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mivel egyenlő a $\\dfrac{a^5 \\cdot (a^2)^3}{a^{-2}}$ kifejezés ($a \\ne 0$)?',
        options: ['$a^9$', '$a^{13}$', '$a^{11}$'],
        correct: 1,
        feedback: 'A számláló $a^5 \\cdot a^6 = a^{11}$. Osztva $a^{-2}$-nel: $a^{11 - (-2)} = a^{11+2} = a^{13}$. (Negatív kitevő kivonása összeadás!)',
      },
      {
        question: 'Mennyi a $2^{10} \\cdot 5^{10}$ szorzat értéke?',
        options: ['$10^{20}$', '$7^{10}$', '$10^{10}$'],
        correct: 2,
        feedback: 'Azonos a kitevő ($10$), ezért az alapokat szorozzuk össze, a kitevő marad: $2^{10} \\cdot 5^{10} = (2 \\cdot 5)^{10} = 10^{10}$.',
      },
      {
        question: 'Mennyi a $3^7 + 3^7 + 3^7$ összeg egyetlen hatványként felírva?',
        options: ['$3^8$', '$3^{21}$', '$9^7$'],
        correct: 0,
        feedback: 'Három egyforma tag összege: $3 \\cdot 3^7 = 3^1 \\cdot 3^7 = 3^8$.',
      },
    ],
  },

  // ── 6. A hatványazonosságok bizonyítása (EMELT) ────────────
  { type: 'section', levels: EMELT, title: 'A hatványazonosságok bizonyítása' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az öt azonosság bizonyítása **lépcsőzetesen** történik: először pozitív egész kitevőkre (a definícióból, tényezők számolásával), aztán kiterjesztjük minden egész kitevőre, végül racionális kitevőkre.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '1. lépés: Pozitív egész kitevők (m, n ∈ ℕ⁺)',
    body: `- **Szorzás:** $a^m \\cdot a^n = \\underbrace{(a \\cdots a)}_{m} \\cdot \\underbrace{(a \\cdots a)}_{n} = \\underbrace{a \\cdots a}_{m+n} = a^{m+n}$.
- **Hatvány hatványa:** $(a^m)^n = \\underbrace{a^m \\cdot a^m \\cdots a^m}_{n \\text{ darab}} = a^{\\overbrace{m + m + \\dots + m}^{n}} = a^{m \\cdot n}$.
- **Szorzat hatványa:** $(ab)^n = \\underbrace{(ab)(ab)\\cdots(ab)}_{n} = \\underbrace{(a\\cdots a)}_{n} \\cdot \\underbrace{(b\\cdots b)}_{n} = a^n b^n$ (a szorzás kommutativitása és asszociativitása miatt).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '2. lépés: Kiterjesztés egész kitevőkre (m, n ∈ ℤ, a ≠ 0)',
    body: `Esetszétválasztással igazoljuk (pl. az $a^m \\cdot a^n = a^{m+n}$ azonosságot):
- Ha $m = 0$ vagy $n = 0$: pl. $a^0 \\cdot a^n = 1 \\cdot a^n = a^n = a^{0+n}$.
- Ha mindkettő negatív: $m = -p,\\ n = -q$ ($p, q \\in \\mathbb{N}^+$). Ekkor $a^{-p} \\cdot a^{-q} = \\dfrac{1}{a^p} \\cdot \\dfrac{1}{a^q} = \\dfrac{1}{a^{p+q}} = a^{-(p+q)} = a^{m+n}$.
- Ha az egyik pozitív, a másik negatív: $m = p > 0,\\ n = -q < 0$. Ekkor $a^p \\cdot a^{-q} = \\dfrac{a^p}{a^q}$. Ha $p > q$, egyszerűsítés után $a^{p-q}$ marad; ha $p = q$, akkor $1 = a^0$; ha $p < q$, akkor $\\dfrac{1}{a^{q-p}} = a^{-(q-p)} = a^{p-q}$. Minden esetben $a^{m+n}$!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '3. lépés: Kiterjesztés racionális kitevőkre (a > 0, r, s ∈ ℚ)',
    body: `Hozzuk közös pozitív nevezőre a két racionális kitevőt: $r = \\dfrac{p}{k}$, $s = \\dfrac{q}{k}$ ($p, q \\in \\mathbb{Z}$, $k \\in \\mathbb{N}^+$).
Bizonyítsuk az $a^r \\cdot a^s = a^{r+s}$ azonosságot! Emeljük mindkét pozitív oldalt a $k$-adik hatványra (pozitív számoknál $x^k = y^k \\iff x = y$):
$$\\left(a^{p/k} \\cdot a^{q/k}\\right)^k = \\left(a^{p/k}\\right)^k \\cdot \\left(a^{q/k}\\right)^k = a^p \\cdot a^q = a^{p+q}$$
Másrészt a jobb oldal $k$-adik hatványa is ugyanez:
$$\\left(a^{(p+q)/k}\\right)^k = a^{p+q}$$
Mivel mindkét oldal pozitív és $k$-adik hatványuk egyenlő, maguk az oldalak is egyenlők: $a^{p/k} \\cdot a^{q/k} = a^{(p+q)/k}$.`,
  },

  // ── 7. Racionális kitevőjű hatvány és gyökök ───────────────
  { type: 'section', title: 'Racionális kitevőjű hatvány és gyökök' },
  {
    type: 'definition',
    term: 'Racionális (tört) kitevőjű hatvány',
    body: `Ha $a > 0$ pozitív valós szám, $m \\in \\mathbb{Z}$ egész és $n \\in \\mathbb{N}^+,\\ n \\ge 2$ egész szám, akkor:
$$a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$$
Különleges esetként $m = 1$-re: $a^{\\frac{1}{n}} = \\sqrt[n]{a}$ (pl. $a^{1/2} = \\sqrt{a}$, $a^{1/3} = \\sqrt[3]{a}$).`,
  },
  {
    type: 'figure',
    figure: <RationalPowerBridge />,
    caption: 'A tört kitevő számlálója a hatványkitevő, nevezője a gyökkitevő. Számoláskor szinte mindig a gyökvonással érdemes kezdeni!',
  },
  {
    type: 'tip',
    title: 'Előbb vonj gyököt, aztán hatványozz!',
    body: `A $27^{2/3}$ értékét kétféleképp számolhatod:
- Nehezebb út: $\\sqrt[3]{27^2} = \\sqrt[3]{729} = 9$.
- **Könnyebb út:** $(\\sqrt[3]{27})^2 = 3^2 = 9$.
A sorrend szabadon cserélhető (mert $a > 0$), és a gyökvonással kezdve mindig kis számokkal dolgozol!`,
  },
  {
    type: 'rule',
    title: 'Negatív tört kitevő két lépésben',
    body: `Ha a tört kitevő negatív, először a mínusz jeltől szabadulj meg (reciprok), majd alkalmazd a gyökös átírást:
$$a^{-\\frac{m}{n}} = \\frac{1}{a^{\\frac{m}{n}}} = \\frac{1}{\\left(\\sqrt[n]{a}\\right)^m}$$
Például: $16^{-3/4} = \\dfrac{1}{16^{3/4}} = \\dfrac{1}{(\\sqrt[4]{16})^3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $32^{3/5}$ értéke?',
        options: ['$8$', '$6$', '$16$'],
        correct: 0,
        feedback: '$32^{3/5} = (\\sqrt[5]{32})^3 = 2^3 = 8$.',
      },
      {
        question: 'Mennyi a $9^{-3/2}$ értéke?',
        options: ['$-27$', '$\\dfrac{1}{27}$', '$\\dfrac{1}{81}$'],
        correct: 1,
        feedback: '$9^{-3/2} = \\dfrac{1}{9^{3/2}} = \\dfrac{1}{(\\sqrt{9})^3} = \\dfrac{1}{3^3} = \\dfrac{1}{27}$.',
      },
      {
        question: 'Hogyan írható fel egyetlen hatványként a $\\sqrt{a \\cdot \\sqrt{a}}$ kifejezés ($a > 0$)?',
        options: ['$a^{1/4}$', '$a^{3/4}$', '$a^{2/3}$'],
        correct: 1,
        feedback: '$\\sqrt{a \\cdot \\sqrt{a}} = (a^1 \\cdot a^{1/2})^{1/2} = (a^{3/2})^{1/2} = a^{3/4}$.',
      },
    ],
  },

  // ── 8. Értelmezési tartomány: mikor kell pozitív alap? ─────
  { type: 'section', title: 'Értelmezési tartomány: mikor kell pozitív alap?' },
  {
    type: 'text',
    body: `Ahogy a kitevők köre bővül, az **alapra vonatkozó feltételek szűkülnek**. Ezt érettségin különösen akkor kell figyelni, ha egy kifejezés értelmezési tartományát kérdezik, vagy betűs kifejezést egyszerűsítesz.`,
  },
  {
    type: 'figure',
    figure: <DomainTable />,
    caption: 'A kitevő típusa meghatározza, milyen alap megengedett. Tört és irracionális kitevőnél biztonságosan csak $a > 0$ esetén számolhatunk!',
  },
  {
    type: 'rule',
    title: 'Miért kell a > 0 tört kitevőnél?',
    body: `Két ok miatt ragaszkodunk a pozitív alaphoz ($a > 0$, pozitív tört kitevőnél esetleg $a = 0$ is megengedhető, mert $0^{m/n} = 0$):
1. **Páros nevező:** $(-4)^{1/2} = \\sqrt{-4}$ a valós számok halmazán nem létezik.
2. **Bővíthetőség ellentmondása:** Ha megengednénk a $(-8)^{1/3} = -2$ alakot, akkor a tört bővítésével ellentmondáshoz jutnánk:
$$-2 = (-8)^{1/3} \\stackrel{?}{=} (-8)^{2/6} = \\sqrt[6]{(-8)^2} = \\sqrt[6]{64} = +2$$
Hogy a hatványérték **ne függjön attól**, hogyan írjuk fel a racionális kitevőt ($\\frac{1}{3}$ vagy $\\frac{2}{6}$), a tört kitevőjű hatványt csak **$a > 0$** (pozitív tört kitevőnél $a \\ge 0$) alapra értelmezzük!`,
  },
  {
    type: 'tip',
    title: 'Köbgyök vs. 1/3-os kitevő',
    body: `A $\\sqrt[3]{-8} = -2$ **létezik** és értelmes (páratlan gyök negatív számból is vonható), de a $(-8)^{1/3}$ tört kitevős írásmódot a fenti ellentmondás miatt az érettségi tananyagban **nem** értelmezzük. Ha gyökös feladatban át akarsz térni tört kitevőre, előbb ellenőrizd, hogy az alap pozitív-e!`,
  },

  // ── 9. Közös alapra hozás és kifejezések egyszerűsítése ────
  { type: 'section', title: 'Közös alapra hozás és kifejezések egyszerűsítése' },
  {
    type: 'text',
    body: `Az érettségi számolós feladatainak klasszikus fogása, hogy a különbözőnek tűnő alapok ($4, 8, 16, 32$ vagy $9, 27, \\frac{1}{3}$) valójában **ugyanannak a prímszámnak a hatványai**. Amint közös alapra hoztad őket, a teljes feladat egyszerű kitevő-összeadássá és kivonássá szelídül.`,
  },
  {
    type: 'figure',
    figure: <CommonBaseTree />,
    caption: 'A $4, 8, 16, 32$ mind a $2$ hatványa: az $(a^m)^n = a^{mn}$ azonossággal egyetlen 2-es alapú hatványra hozhatók.',
  },
  {
    type: 'rule',
    title: 'Ötlépéses recept hatványos kifejezések egyszerűsítésére',
    body: `1. **Prímtényezős / közös alapra bontás:** írj át minden összetett alapot (pl. $12^n = (2^2 \\cdot 3)^n = 2^{2n} \\cdot 3^n$, $0{,}25 = 2^{-2}$).
2. **Gyökök átírása tört kitevőre** (ha az alapok pozitívak): $\\sqrt[n]{a^m} = a^{m/n}$.
3. **Zárójelek felbontása:** $(a^m)^n = a^{mn}$ és $(ab)^n = a^n b^n$.
4. **Azonos alapok összevonása:** szorzásnál kitevők összege, osztásnál különbsége.
5. **Összeg / különbség esetén kiemelés:** ha összeadás van a számlálóban (pl. $2^{n+2} + 2^n$), **mindig a legkisebb kitevőjű hatványt emeld ki**: $2^n(2^2 + 1) = 5 \\cdot 2^n$!`,
  },
  {
    type: 'tip',
    title: 'Tizedes törtek rejtett hatványai',
    body: `Gyakran bújnak meg tizedes törtek a feladatokban:
- $0{,}5 = \\frac{1}{2} = 2^{-1}$, $0{,}25 = \\frac{1}{4} = 2^{-2}$, $0{,}125 = \\frac{1}{8} = 2^{-3}$;
- $0{,}2 = \\frac{1}{5} = 5^{-1}$, $0{,}04 = \\frac{1}{25} = 5^{-2}$;
- $0{,}1 = 10^{-1}$, $0{,}001 = 10^{-3}$.
Amint átírod őket negatív kitevőre, azonnal összevonhatók a többi hatvánnyal!`,
  },

  // ── 10. Irracionális kitevő szemléletesen (EMELT) ──────────
  { type: 'section', levels: EMELT, title: 'Irracionális kitevő szemléletesen' },
  {
    type: 'text',
    levels: EMELT,
    body: `Mit jelent például a $2^{\\sqrt{2}}$ vagy a $3^{\\pi}$ hatvány? A $\\sqrt{2} = 1{,}4142135\\ldots$ nem írható fel $\\frac{m}{n}$ törtként, tehát a gyökös definíció közvetlenül nem alkalmazható rá. Mégis egyértelműen megadható az értéke **racionális közelítésekkel**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <IrrationalPowerApprox />,
    caption: 'A $2^{\\sqrt{2}}$ szám az egyetlen olyan valós szám, amely minden alsó közelítésnél ($2^{1,4}, 2^{1,41}, \\dots$) nagyobb, és minden felső közelítésnél ($2^{1,5}, 2^{1,42}, \\dots$) kisebb.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az irracionális kitevőjű hatvány szemléletes értelmezése',
    body: `Legyen $a > 1$ (pl. $a = 2$) és $\\alpha$ irracionális szám (pl. $\\alpha = \\sqrt{2}$). Vegyük $\\alpha$ egyre pontosabb **alsó** ($r_k$) és **felső** ($s_k$) tizedes közelítéseit:
$$1{,}4 < 1{,}41 < 1{,}414 < \\dots < \\sqrt{2} < \\dots < 1{,}415 < 1{,}42 < 1{,}5$$
Mivel $a > 1$ esetén a nagyobb racionális kitevőhöz nagyobb hatvány tartozik (szigorú monotonitás):
$$2^{1{,}4} < 2^{1{,}41} < 2^{1{,}414} < \\dots < 2^{\\sqrt{2}} < \\dots < 2^{1{,}415} < 2^{1{,}42} < 2^{1{,}5}$$
A két oldal különbsége tetszőlegesen kicsivé válik, így **egyetlenegy valós szám** esik az összes ilyen intervallumba – ez a szám a **$2^{\\sqrt{2}}$**. ($0 < a < 1$ esetén az egyenlőtlenségek iránya megfordul, az elv ugyanaz; $1^\\alpha = 1$.)`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Minden hatványazonosság megmarad!',
    body: `Az irracionális kitevőjű hatványokra ($a, b > 0$, $\\alpha, \\beta \\in \\mathbb{R}$) mind az **öt hatványazonosság** változatlanul igaz marad! Például $\\left(2^{\\sqrt{2}}\\right)^{\\sqrt{2}} = 2^{\\sqrt{2}\\cdot\\sqrt{2}} = 2^2 = 4$, és $5^{\\sqrt{3}} \\cdot 5^{-\\sqrt{3}} = 5^0 = 1$.`,
  },

  // ── 11. Összetett egyszerűsítések és összehasonlítás (EMELT) ─
  { type: 'section', levels: EMELT, title: 'Összetett egyszerűsítések és hatványok összehasonlítása' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Nevezetes azonosságok tört kitevőkkel',
    body: `Emelt szintű algebrai egyszerűsítéseknél a tört kitevős kifejezésekben gyakran rejtőznek **nevezetes azonosságok** ($a, b > 0$):
- $a - b = \\left(a^{1/2}\\right)^2 - \\left(b^{1/2}\\right)^2 = \\left(a^{1/2} - b^{1/2}\\right)\\left(a^{1/2} + b^{1/2}\\right)$
- $a^{3/2} - b^{3/2} = \\left(a^{1/2} - b^{1/2}\\right)\\left(a + a^{1/2}b^{1/2} + b\\right)$
- $a + 2a^{1/2}b^{1/2} + b = \\left(a^{1/2} + b^{1/2}\\right)^2$
Ha átírod $x = a^{1/2}$ és $y = b^{1/2}$ (vagy $x = a^{1/3}$) helyettesítéssel, rögtön látod a szorzattá bontást!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Nagy hatványok összehasonlítása számológép nélkül',
    body: `Két nagy hatvány ($a^m$ és $b^n$) összehasonlításának három fő módszere van:
1. **Közös alapra hozás:** ha $a > 1$, a nagyobb kitevőjű a nagyobb (ha $0 < a < 1$, a kisebb kitevőjű a nagyobb!).
2. **Közös kitevőre hozás:** keressük a kitevők legnagyobb közös osztóját! Pl. $2^{300} = (2^3)^{100} = 8^{100}$ és $3^{200} = (3^2)^{100} = 9^{100}$, tehát $2^{300} < 3^{200}$.
3. **Köztes hatvánnyal való becslés:** ha nincs közös alap és közös kitevő sem, szúrjuk be egy könnyen számolható harmadik számot (pl. $2^7 = 128 > 125 = 5^3$).`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mennyi a $\\left(3^{\\sqrt{2}}\\right)^{\\sqrt{8}}$ pontos értéke?',
        options: ['$9$', '$81$', '$27$'],
        correct: 1,
        feedback: 'A kitevők szorzata $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4$, így az érték $3^4 = 81$.',
      },
      {
        question: 'Melyik a nagyobb: $2^{500}$ vagy $5^{200}$?',
        options: ['$2^{500}$', '$5^{200}$', 'Egyenlők'],
        correct: 0,
        feedback: 'Közös kitevő a $100$: $2^{500} = (2^5)^{100} = 32^{100}$, míg $5^{200} = (5^2)^{100} = 25^{100}$. Mivel $32 > 25$, a $2^{500}$ a nagyobb.',
      },
      {
        question: 'Melyik állítás **igaz** a $0{,}5^{\\sqrt{2}}$ és $0{,}5^{1{,}4}$ számokra?',
        options: ['$0{,}5^{\\sqrt{2}} > 0{,}5^{1{,}4}$', '$0{,}5^{\\sqrt{2}} < 0{,}5^{1{,}4}$', 'Nem összehasonlíthatók'],
        correct: 1,
        feedback: 'Mivel az alap $0 < 0{,}5 < 1$, a hatványozás szigorúan csökkenő a kitevőben! Mivel $\\sqrt{2} \\approx 1{,}414 > 1{,}4$, ezért $0{,}5^{\\sqrt{2}} < 0{,}5^{1{,}4}$.',
      },
    ],
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mely valós $x$ számokra értelmezett a $(x - 3)^{-1/2}$ kifejezés?',
        options: ['$x \\ne 3$', '$x \\ge 3$', '$x > 3$'],
        correct: 2,
        feedback: 'Negatív tört kitevőnél az alapnak szigorúan pozitívnak kell lennie: $x - 3 > 0 \\iff x > 3$ (a $0$ azért nem jó, mert a nevezőbe kerülne).',
      },
      {
        question: 'Mivel egyenlő a $\\dfrac{2^{n+3} - 2^{n+1}}{2^n}$ kifejezés minden $n \\in \\mathbb{R}$ esetén?',
        options: ['$6$', '$4$', '$2^2$'],
        correct: 0,
        feedback: 'Emeljük ki a $2^n$-t a számlálóból: $\\dfrac{2^n(2^3 - 2^1)}{2^n} = 8 - 2 = 6$.',
      },
      {
        question: 'Melyik szám egyenlő a $0{,}125^{-2/3}$ hatvánnyal?',
        options: ['$2$', '$4$', '$\\dfrac{1}{4}$'],
        correct: 1,
        feedback: '$0{,}125 = \\dfrac{1}{8} = 2^{-3}$, így $(2^{-3})^{-2/3} = 2^{(-3) \\cdot (-2/3)} = 2^2 = 4$.',
      },
    ],
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Pozitív egész kitevő:** $a^n = a \\cdot a \\cdots a$ ($n$ tényező); zárójelre figyelj: $(-3)^2 = 9$, de $-3^2 = -9$.',
      '**Nulla és negatív egész kitevő ($a \\ne 0$):** $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$, $\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$; $0^0$ és $0^{-n}$ nem értelmezett.',
      '**Racionális kitevő ($a > 0$, $n \\ge 2$):** $a^{m/n} = \\sqrt[n]{a^m} = (\\sqrt[n]{a})^m$; számoláskor előbb vonj gyököt, aztán hatványozz.',
      '**Az 5 hatványazonosság:** azonos alapnál $a^m a^n = a^{m+n}$, $a^m / a^n = a^{m-n}$, $(a^m)^n = a^{mn}$; azonos kitevőnél $(ab)^n = a^n b^n$, $(a/b)^n = a^n / b^n$.',
      '**Összegre nincs azonosság:** $(a+b)^n \\ne a^n + b^n$; azonos alapú összegeknél a legkisebb kitevőjű hatványt emeld ki.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Permanencia-elv:** az $a^0 = 1$, $a^{-n} = \\frac{1}{a^n}$ és $a^{m/n} = \\sqrt[n]{a^m}$ definíciók egyértelműen következnek az $a^m a^n = a^{m+n}$ és $(a^m)^n = a^{mn}$ azonosságok megőrzéséből.',
      '**Bizonyítás lépcsői:** pozitív egészek (tényezők számlálása) → egészek (esetszétválasztás) → racionálisak (közös nevezőre hozás + $k$-adik hatványra emelés).',
      '**Irracionális kitevő ($a > 0$):** racionális alsó és felső közelítések közrefogásával egyértelműen meghatározott; $a > 1$-re növekvő, $0 < a < 1$-re csökkenő.',
      '**Összehasonlítás és egyszerűsítés:** közös alap vagy közös kitevő ($\\text{lnko}$); tört kitevős törteknél helyettesíts $x = a^{1/2}$ vagy $x = a^{1/3}$ változót!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a lépésről lépésre levezetett példákat, az 5 leggyakoribb hibát és a pontozott érettségi feladatokat!',
  },
];
