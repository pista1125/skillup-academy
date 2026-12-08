import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  InflationRealWageDiagram,
  MarginVsMarkupDiagram,
  ReverseBaseDiagram,
  SuccessiveChangesDiagram,
  VatNetGrossDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.2 Százalékszámítás – KIDOLGOZOTT FELADATOK fül.
 * Minden `basedOn` mező pontosan megegyezik a `theory.tsx` egy szakaszcímével.
 */
export const szazalekszamitasExamples: GradLessonBlock[] = [
  // ── 1. példa ──
  {
    type: 'example',
    title: '1. Alap, százalékérték és százalékláb egy iskolai felmérésben',
    difficulty: 1,
    basedOn: 'Alap, százalékláb és százalékérték',
    problem:
      'Egy iskola $500$ diákjából $36\\%$ jár nyelvi szakkörre, és a nyelvi szakkörösök $25\\%$-a tanul németül. Hány diák tanul németül a szakkörön, és ez az iskola összes tanulójának hány százaléka?',
    steps: [
      {
        text: 'Először keressük meg a nyelvi szakkörösök számát ($A = 500$, $p = 36\\%$): $\\acute{E}_1 = 500 \\cdot 0{,}36 = 180$ fő.',
      },
      {
        text: 'A németesek aránya a nyelvi szakkörösökhöz viszonyítva $25\\%$, így itt $A_2 = 180$ az új alap: $\\acute{E}_2 = 180 \\cdot 0{,}25 = 45$ fő.',
      },
      {
        text: 'Az iskola összes tanulójához viszonyított százalékláb: $p\\% = \\dfrac{45}{500} \\cdot 100\\% = 0{,}09 \\cdot 100\\% = 9\\%$. (Ellenőrzés: $0{,}36 \\cdot 0{,}25 = 0{,}09 = 9\\%$.)',
      },
    ],
    answer: '$45$ diák tanul németül a szakkörön, ami az iskola tanulóinak $9\\%$-a.',
  },

  // ── 2. példa ──
  {
    type: 'example',
    title: '2. Áremelés és leárazás egyetlen százalékszorzóval',
    difficulty: 1,
    basedOn: 'Százalékos növekedés és csökkenés szorzóval',
    problem:
      'Két kerékpár eredeti ára egyaránt $145\\,000\\text{ Ft}$ volt. Az első modell árát szezon elején $12\\%$-kal emelték, a másodikét viszont $18\\%$-kal csökkentették. Mennyibe kerül most a két kerékpár?',
    steps: [
      {
        text: 'A $+12\\%$-os áremelés szorzója $q_1 = 1 + 0{,}12 = 1{,}12$. Az első modell új ára: $145\\,000 \\cdot 1{,}12 = 162\\,400\\text{ Ft}$.',
      },
      {
        text: 'A $-18\\%$-os árengedmény szorzója $q_2 = 1 - 0{,}18 = 0{,}82$. A második modell új ára: $145\\,000 \\cdot 0{,}82 = 118\\,900\\text{ Ft}$.',
      },
    ],
    answer: 'Az első kerékpár $162\\,400\\text{ Ft}$, a második $118\\,900\\text{ Ft}$ lett.',
  },

  // ── 3. példa ──
  {
    type: 'example',
    title: '3. Eredeti ár visszaszámolása árengedmény után',
    difficulty: 1,
    basedOn: 'Visszaszámolás az eredeti alapra',
    problem:
      'Egy téli kabátot $25\\%$-os árengedménnyel $36\\,000\\text{ Ft}$-ért vásároltunk meg. Mennyi volt a kabát eredeti ára, és hány forintot spóroltunk meg?',
    figure: <ReverseBaseDiagram />,
    steps: [
      {
        text: 'A $25\\%$-os csökkentés szorzója $q = 1 - 0{,}25 = 0{,}75$. Ha az eredeti ár $A$, akkor $A \\cdot 0{,}75 = 36\\,000$.',
      },
      {
        text: 'Osztunk $0{,}75$-tel: $A = \\dfrac{36\\,000}{0{,}75} = 48\\,000\\text{ Ft}$.',
      },
      {
        text: 'A megtakarítás az eredeti és az akciós ár különbsége: $48\\,000 - 36\\,000 = 12\\,000\\text{ Ft}$. (Ellenőrzés: $48\\,000 \\cdot 0{,}25 = 12\\,000$.)',
      },
    ],
    answer: 'A kabát eredeti ára $48\\,000\\text{ Ft}$ volt, a megtakarítás $12\\,000\\text{ Ft}$.',
  },

  // ── 4. példa ──
  {
    type: 'example',
    title: '4. Három egymást követő árfolyamváltozás',
    difficulty: 2,
    basedOn: 'Egymás utáni százalékos változások',
    problem:
      'Egy részvény árfolyama januárban $20\\%$-kal emelkedett, februárban $25\\%$-kal csökkent, márciusban pedig $10\\%$-kal nőtt. Hány százalékkal változott az árfolyam a három hónap alatt összesen, és mennyi lett március végén, ha $40\\,000\\text{ Ft}$-ról indult?',
    figure: <SuccessiveChangesDiagram />,
    steps: [
      {
        text: 'Írjuk fel a három hónap százalékszorzóit: $q_1 = 1{,}20$, $q_2 = 0{,}75$, $q_3 = 1{,}10$.',
      },
      {
        text: 'Az összesített szorzó a szorzók szorzata: $q_{\\text{összes}} = 1{,}20 \\cdot 0{,}75 \\cdot 1{,}10 = 0{,}90 \\cdot 1{,}10 = 0{,}99$.',
      },
      {
        text: 'Az összesített százalékos változás: $(0{,}99 - 1) \\cdot 100\\% = -1\\%$, vagyis $1\\%$-os csökkenés.',
      },
      {
        text: 'A március végi árfolyam: $40\\,000 \\cdot 0{,}99 = 39\\,600\\text{ Ft}$.',
      },
    ],
    answer: 'Az árfolyam összesen $1\\%$-kal csökkent, március végén $39\\,600\\text{ Ft}$ lett.',
  },

  // ── 5. példa ──
  {
    type: 'example',
    title: '5. Munkanélküliségi ráta: százalékpont és százalék',
    difficulty: 1,
    basedOn: 'Százalék és százalékpont különbsége',
    problem:
      'Egy országban a munkanélküliségi ráta egy év alatt $6{,}4\\%$-ról $4{,}8\\%$-ra csökkent. Hány százalékponttal, illetve hány százalékkal csökkent a munkanélküliségi ráta?',
    steps: [
      {
        text: 'A **százalékpontban** mért csökkenés a két adat egyszerű különbsége: $6{,}4 - 4{,}8 = 1{,}6$ százalékpont.',
      },
      {
        text: 'A **százalékos (relatív)** csökkenéshez az eltérést a kiinduló $6{,}4\\%$-hoz viszonyítjuk: $\\dfrac{1{,}6}{6{,}4} \\cdot 100\\% = \\dfrac{1}{4} \\cdot 100\\% = 25\\%$.',
      },
    ],
    answer: 'A munkanélküliségi ráta $1{,}6$ százalékponttal, illetve $25\\%$-kal csökkent.',
  },

  // ── 6. példa ──
  {
    type: 'example',
    title: '6. Bruttó telefonár, ÁFA-tartalom és akciós nettó ár',
    difficulty: 2,
    basedOn: 'ÁFA, nettó és bruttó ár, árengedmény',
    problem:
      'Egy $27\\%$-os ÁFA-kulcs alá tartozó okostelefon bruttó ára $190\\,500\\text{ Ft}$. a) Mennyi a nettó ára és az ÁFA összege? b) Ha a bolt $15\\%$-os kedvezményt ad a bruttó árból, mennyi lesz az akciós bruttó és az új nettó ár?',
    figure: <VatNetGrossDiagram />,
    steps: [
      {
        text: 'a) Mivel $\\text{Bruttó} = 1{,}27 \\cdot \\text{Nettó}$, a nettó ár: $N = \\dfrac{190\\,500}{1{,}27} = 150\\,000\\text{ Ft}$.',
      },
      {
        text: 'Az ÁFA összege: $190\\,500 - 150\\,000 = 40\\,500\\text{ Ft}$. (Ellenőrzés: $150\\,000 \\cdot 0{,}27 = 40\\,500$.)',
      },
      {
        text: 'b) A $15\\%$-os engedmény szorzója $0{,}85$, így az akciós bruttó ár: $190\\,500 \\cdot 0{,}85 = 161\\,925\\text{ Ft}$.',
      },
      {
        text: 'Az új nettó ár: $\\dfrac{161\\,925}{1{,}27} = 127\\,500\\text{ Ft}$ (ami pontosan $150\\,000 \\cdot 0{,}85$, hiszen a szorzás sorrendje felcserélhető!).',
      },
    ],
    answer: 'a) Nettó ár: $150\\,000\\text{ Ft}$, ÁFA: $40\\,500\\text{ Ft}$. b) Akciós bruttó ár: $161\\,925\\text{ Ft}$, új nettó ár: $127\\,500\\text{ Ft}$.',
  },

  // ── 7. példa ──
  {
    type: 'example',
    title: '7. Aszimmetrikus összehasonlítás két előfizetési csomagnál',
    difficulty: 2,
    basedOn: 'Összehasonlítás: hány százalékkal több vagy kevesebb?',
    problem:
      'Egy szolgáltatónál a prémium csomag éves díja $28\\,800\\text{ Ft}$, az alapcsomagé $24\\,000\\text{ Ft}$. Hány százalékkal drágább a prémium csomag az alapnál, és hány százalékkal olcsóbb az alapcsomag a prémiumnál?',
    steps: [
      {
        text: 'A két díj különbsége: $28\\,800 - 24\\,000 = 4\\,800\\text{ Ft}$.',
      },
      {
        text: '„Hány százalékkal drágább az **alapnál**?” — itt az alapcsomag ($24\\,000\\text{ Ft}$) a $100\\%$: $\\dfrac{4\\,800}{24\\,000} \\cdot 100\\% = 0{,}20 \\cdot 100\\% = 20\\%$.',
      },
      {
        text: '„Hány százalékkal olcsóbb a **prémiumnál**?” — itt a prémium csomag ($28\\,800\\text{ Ft}$) a $100\\%$: $\\dfrac{4\\,800}{28\\,800} \\cdot 100\\% = \\dfrac{1}{6} \\cdot 100\\% \\approx 16{,}67\\%$.',
      },
    ],
    answer: 'A prémium csomag $20\\%$-kal drágább az alapnál; az alapcsomag körülbelül $16{,}67\\%$-kal olcsóbb a prémiumnál.',
  },

  // ── 8. példa (EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: '8. Haszonkulcs és árrés alakulása szezonvégi akcióban',
    difficulty: 2,
    basedOn: 'Árrés és haszonkulcs a kereskedelemben',
    problem:
      'Egy cipőbolt nettó $25\\,000\\text{ Ft}$-ért szerez be egy sportcipőt, és $60\\%$-os haszonkulccsal árazza be. a) Mennyi a nettó eladási ár és az árrés százalékban? b) Szezon végén $15\\%$-os engedményt adnak a nettó eladási árból. Mennyi lesz ekkor a tényleges haszonkulcs és árrés?',
    figure: <MarginVsMarkupDiagram />,
    steps: [
      {
        text: 'a) A nettó eladási ár: $E = 25\\,000 \\cdot 1{,}60 = 40\\,000\\text{ Ft}$. A haszon $H = 40\\,000 - 25\\,000 = 15\\,000\\text{ Ft}$.',
      },
      {
        text: 'Az árrés a haszon az eladási ár százalékában: $m = \\dfrac{15\\,000}{40\\,000} = 0{,}375 = 37{,}5\\%$. (Képlettel is: $\\dfrac{0{,}60}{1{,}60} = 37{,}5\\%$.)',
      },
      {
        text: 'b) Az akciós nettó eladási ár: $E_1 = 40\\,000 \\cdot 0{,}85 = 34\\,000\\text{ Ft}$. Az új haszon: $H_1 = 34\\,000 - 25\\,000 = 9\\,000\\text{ Ft}$.',
      },
      {
        text: 'Tényleges haszonkulcs: $k_1 = \\dfrac{9\\,000}{25\\,000} = 0{,}36 = 36\\%$. Tényleges árrés: $m_1 = \\dfrac{9\\,000}{34\\,000} \\approx 0{,}2647 = 26{,}47\\%$.',
      },
    ],
    answer: 'a) Nettó eladási ár: $40\\,000\\text{ Ft}$, árrés: $37{,}5\\%$. b) Akcióban a haszonkulcs $36\\%$, az árrés $\\approx 26{,}47\\%$.',
  },

  // ── 9. példa (EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: '9. Nominálbér, infláció és célzott reálbér-növekedés',
    difficulty: 2,
    basedOn: 'Infláció, nominálbér és reálbér, reálkamat',
    problem:
      'Egy mérnök havi nettó fizetése $450\\,000\\text{ Ft}$-ról egy év alatt $504\\,000\\text{ Ft}$-ra nőtt, miközben az éves infláció $8\\%$ volt. a) Hány százalékkal nőtt a nominálbére? b) Hány százalékkal változott a reálbére? c) Hány százalékos nominális emelés kellett volna a pontosan $5\\%$-os reálbér-növekedéshez?',
    figure: <InflationRealWageDiagram />,
    steps: [
      {
        text: 'a) Nominális szorzó: $\\dfrac{504\\,000}{450\\,000} = 1{,}12$, tehát a nominálbér $12\\%$-kal nőtt.',
      },
      {
        text: 'b) A Fisher-összefüggés szerint: $1 + r_{\\text{reál}} = \\dfrac{1 + r_{\\text{nom}}}{1 + i} = \\dfrac{1{,}12}{1{,}08} = \\dfrac{28}{27} \\approx 1{,}03704$, így $r_{\\text{reál}} \\approx +3{,}70\\%$.',
      },
      {
        text: 'c) Ha $r_{\\text{reál}} = 0{,}05$ és $i = 0{,}08$, akkor $1 + r_{\\text{nom}} = 1{,}05 \\cdot 1{,}08 = 1{,}134$, vagyis $13{,}4\\%$-os nominális béremelés kellett volna.',
      },
    ],
    answer: 'a) $+12\\%$. b) A reálbér $\\approx 3{,}70\\%$-kal nőtt. c) $13{,}4\\%$-os nominális emelés kellett volna.',
  },

  // ── 10. példa (EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: '10. Jegyárcsökkentés és nézőszám: bevétel mint szorzatmennyiség',
    difficulty: 2,
    basedOn: 'Százalékos változások szorzatmennyiségeknél',
    problem:
      'Egy mozi $15\\%$-kal csökkentette a jegyárat, minek hatására a nézőszám $24\\%$-kal nőtt. a) Hány százalékkal változott a jegybevétel? b) Legalább hány százalékkal kellett volna nőnie a nézőszámnak ahhoz, hogy a bevétel legalább $10\\%$-kal emelkedjen?',
    steps: [
      {
        text: 'a) $\\text{Bevétel} = \\text{Jegyár} \\cdot \\text{Nézőszám}$, tehát $q_B = q_{\\text{ár}} \\cdot q_{\\text{néző}} = 0{,}85 \\cdot 1{,}24 = 1{,}054$. A bevétel $5{,}4\\%$-kal nőtt.',
      },
      {
        text: 'b) A feltétel: $0{,}85 \\cdot q_{\\text{néző}} \\ge 1{,}10 \\implies q_{\\text{néző}} \\ge \\dfrac{1{,}10}{0{,}85} = \\dfrac{22}{17} \\approx 1{,}2941$.',
      },
      {
        text: 'Vagyis a nézőszámnak legalább $29{,}41\\%$-kal kellett volna nőnie.',
      },
    ],
    answer: 'a) A bevétel $5{,}4\\%$-kal nőtt. b) Legalább $29{,}41\\%$-os nézőszám-növekedés kellett volna.',
  },

  // ── 11. példa (EMELT) ──
  {
    type: 'example',
    levels: EMELT,
    title: '11. Két termékcsoport súlyozott árbevétel-változása',
    difficulty: 3,
    basedOn: 'Összetett, többlépcsős gazdasági és adózási modellek',
    problem:
      'Egy vállalkozás nettó árbevételének $60\\%$-át az A termék, $40\\%$-át a B termék adja. A következő évben az A termék ára $10\\%$-kal emelkedik, eladott mennyisége $5\\%$-kal csökken; a B termék ára nem változik, de eladott mennyisége $15\\%$-kal nő. Hány százalékkal változik a cég teljes nettó árbevétele?',
    steps: [
      {
        text: 'Számítsuk ki az egyes termékcsoportok bevételi szorzóit: az A terméknél $q_A = 1{,}10 \\cdot 0{,}95 = 1{,}045$ ($+4{,}5\\%$).',
      },
      {
        text: 'A B terméknél az ár változatlan ($1{,}00$), a mennyiség $+15\\%$, tehát $q_B = 1{,}00 \\cdot 1{,}15 = 1{,}15$ ($+15\\%$).',
      },
      {
        text: 'A teljes bevétel szorzója a súlyozott átlag: $q_{\\text{teljes}} = 0{,}60 \\cdot 1{,}045 + 0{,}40 \\cdot 1{,}15 = 0{,}627 + 0{,}460 = 1{,}087$.',
      },
      {
        text: 'Tehát a cég teljes nettó árbevétele $(1{,}087 - 1) \\cdot 100\\% = +8{,}7\\%$-kal nő.',
      },
    ],
    answer: 'A vállalkozás teljes nettó árbevétele $8{,}7\\%$-kal nő.',
  },

  // ── 5 Tipikus hiba ──
  {
    type: 'mistake',
    title: '1. csapda: „+20%, majd −20% = vissza az eredeti árra”',
    wrong: '„Ha egy $10\\,000\\text{ Ft}$-os áru árát $20\\%$-kal megemelik, majd $20\\%$-kal csökkentik, akkor a $+20\\%$ és a $-20\\%$ kiüti egymást, marad $10\\,000\\text{ Ft}$.”',
    why: 'A második lépésben a $20\\%$-ot már a megemelt, $12\\,000\\text{ Ft}$-os árból vonják le ($2\\,400\\text{ Ft}$-ot), ami több, mint az eredeti $2\\,000\\text{ Ft}$-os emelés.',
    right: 'Használj szorzókat: $1{,}20 \\cdot 0{,}80 = 0{,}96$, tehát a végső ár $9\\,600\\text{ Ft}$, vagyis összességében **$4\\%$-kal csökkent** az ár!',
  },
  {
    type: 'mistake',
    title: '2. csapda: 27%-os bruttó árból 27% levonása a nettóhoz',
    wrong: '„A bruttó ár $12\\,700\\text{ Ft}$, amiben $27\\%$ ÁFA van, tehát az ÁFA $12\\,700 \\cdot 0{,}27 = 3\\,429\\text{ Ft}$, a nettó ár pedig $9\\,271\\text{ Ft}$.”',
    why: 'A $27\\%$-os ÁFA a **nettó** árra (a $100\\%$-ra) rakódik rá, így a bruttó ár már $127\\%$-nak felel meg. Ha a bruttó $27\\%$-át vonod le, túl nagy alapból számolsz.',
    right: 'Mindig ossz $1{,}27$-tel: $\\text{Nettó} = \\dfrac{12\\,700}{1{,}27} = 10\\,000\\text{ Ft}$, és az ÁFA $12\\,700 - 10\\,000 = 2\\,700\\text{ Ft}$ (a bruttó ár $\\approx 21{,}26\\%$-a).',
  },
  {
    type: 'mistake',
    title: '3. csapda: „A 25%-kal nagyobb B-nél ⇒ B 25%-kal kisebb A-nál”',
    wrong: '„Ha Péter fizetése $25\\%$-kal több Anna fizetésénél, akkor Anna fizetése $25\\%$-kal kevesebb Péterénél.”',
    why: 'A két mondatban eltérő a viszonyítási alap! Az elsőben Anna fizetése ($100\\%$), a másodikban Péter nagyobb fizetése ($125\\%$) az alap.',
    right: 'Ha Anna fizetése $100$, Péteré $125$. A különbség $25$, ami Péter fizetésének $\\dfrac{25}{125} = 20\\%$-a. Tehát Anna fizetése csak **$20\\%$-kal** kevesebb Péterénél!',
  },
  {
    type: 'mistake',
    title: '4. csapda: Százalék és százalékpont összekeverése',
    wrong: '„A banki kamat $4\\%$-ról $6\\%$-ra emelkedett, tehát a kamat $2\\%$-kal nőtt.”',
    why: 'A $6\\% - 4\\% = 2$ érték **százalékpont**, nem százalék! Ha a $4\\%$-os kamat valóban csak $2\\%$-kal nőne, akkor $4 \\cdot 1{,}02 = 4{,}08\\%$ lenne.',
    right: 'A kamat **$2$ százalékponttal**, relatíve pedig $\\dfrac{6 - 4}{4} = 0{,}50 = 50\\%$-kal nőtt!',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: '5. csapda: Reálbér = nominálbér − infláció nagyobb számoknál',
    wrong: '„Ha a nominálbér $25\\%$-kal nő, az infláció pedig $20\\%$, akkor a reálbér $25\\% - 20\\% = 5\\%$-kal nő.”',
    why: 'Az egyszerű kivonás csak nagyon kicsi ($1\\text{--}2\\%$-os) számoknál ad jó közelítést. Nagyobb inflációnál a vásárlóerőt az inflációs szorzóval való osztás adja meg.',
    right: 'Használd a pontos Fisher-képletet: $1 + r_{\\text{reál}} = \\dfrac{1{,}25}{1{,}20} = \\dfrac{25}{24} \\approx 1{,}0417$, vagyis a reálbér csak **$4{,}17\\%$-kal** nőtt (majdnem $1$ százalékpont a hiba!).',
  },

  // ── 4 Érettségi feladat pontozással ──
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Bruttó ár, nettó ár és árengedmény',
    points: 4,
    problem:
      'Egy elektronikai áruházban egy fülhallgató $27\\%$-os ÁFA-val növelt bruttó ára $31\\,750\\text{ Ft}$.\n\na) Számítsa ki a fülhallgató nettó árát!\n\nb) Egy akcióban a fülhallgató bruttó árát $20\\%$-kal csökkentik. Mennyibe kerül a fülhallgató az akcióban?',
    steps: [
      {
        text: 'a) A $27\\%$-os ÁFA miatt $\\text{Bruttó} = 1{,}27 \\cdot \\text{Nettó}$, innen $\\text{Nettó} = \\dfrac{31\\,750}{1{,}27} = 25\\,000\\text{ Ft}$.',
      },
      {
        text: 'b) A $20\\%$-os engedmény szorzója $0{,}80$, így az akciós ár: $31\\,750 \\cdot 0{,}80 = 25\\,400\\text{ Ft}$.',
      },
    ],
    answer: 'a) A nettó ár $25\\,000\\text{ Ft}$. b) Az akciós bruttó ár $25\\,400\\text{ Ft}$.',
    scoring: [
      'a) A $31\\,750 / 1{,}27$ felírása (vagy egyenlet: $1{,}27x = 31\\,750$): 1 pont.',
      'a) Helyes nettó ár ($25\\,000\\text{ Ft}$): 1 pont.',
      'b) A $0{,}80$-as szorzó alkalmazása (vagy a $20\\%$ kiszámítása és kivonása): 1 pont.',
      'b) Helyes akciós ár ($25\\,400\\text{ Ft}$): 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Sportbolt árképzése, törzsvásárlói akció és részesedés',
    points: 12,
    problem:
      'Egy sportboltban egy téli dzseki eredeti bruttó ára $50\\,000\\text{ Ft}$ (az ár $27\\%$ ÁFA-t tartalmaz).\n\na) Novemberben a dzseki árát $10\\%$-kal emelték, majd januárban az emelt árból $20\\%$-os akciót hirdettek. Mennyi lett a dzseki januári ára, és ez hány százalékkal tér el az eredeti $50\\,000\\text{ Ft}$-os ártól?\n\nb) Egy törzsvásárló a januári akciós árból további $5\\%$-os kedvezményt kap. Mennyit fizet a törzsvásárló, és hány forint ÁFA-t tartalmaz az általa kifizetett összeg (egész forintra kerekítve)?\n\nc) A sportbolt éves forgalmából a téli dzsekik részesedése egy év alatt $16\\%$-ról $20\\%$-ra emelkedett. Hány százalékponttal, illetve hány százalékkal nőtt ez a részesedés?',
    steps: [
      {
        text: 'a) A két egymást követő változás összesített szorzója $1{,}10 \\cdot 0{,}80 = 0{,}88$. A januári ár: $50\\,000 \\cdot 0{,}88 = 44\\,000\\text{ Ft}$.',
      },
      {
        text: 'Az eltérés az eredeti ártól: $(0{,}88 - 1) \\cdot 100\\% = -12\\%$, tehát $12\\%$-kal olcsóbb lett.',
      },
      {
        text: 'b) A törzsvásárló által fizetett összeg: $44\\,000 \\cdot 0{,}95 = 41\\,800\\text{ Ft}$.',
      },
      {
        text: 'Ennek nettó értéke $\\dfrac{41\\,800}{1{,}27} \\approx 32\\,913{,}39\\text{ Ft}$, így az ÁFA-tartalom $41\\,800 - 32\\,913{,}39 = 8\\,886{,}61 \\approx 8\\,887\\text{ Ft}$.',
      },
      {
        text: 'c) A részesedés növekedése százalékpontban: $20 - 16 = 4$ százalékpont.',
      },
      {
        text: 'A növekedés százalékban: $\\dfrac{20 - 16}{16} \\cdot 100\\% = \\dfrac{4}{16} \\cdot 100\\% = 25\\%$.',
      },
    ],
    answer:
      'a) Januári ár: $44\\,000\\text{ Ft}$, ami $12\\%$-kal alacsonyabb az eredetinél. b) A törzsvásárló $41\\,800\\text{ Ft}$-ot fizet, ennek ÁFA-tartalma $\\approx 8\\,887\\text{ Ft}$. c) $4$ százalékponttal, illetve $25\\%$-kal nőtt.',
    scoring: [
      'a) A novemberi ár ($55\\,000\\text{ Ft}$) vagy az összesített szorzó ($0{,}88$) felírása: 1 pont.',
      'a) Januári ár ($44\\,000\\text{ Ft}$): 1 pont.',
      'a) Az eltérés kiszámítása és irányának megadása ($12\\%$-kal csökkent / olcsóbb): 2 pont.',
      'b) Törzsvásárlói ár ($41\\,800\\text{ Ft}$): 2 pont.',
      'b) Nettó ár kiszámítása $1{,}27$-tel osztva ($\\approx 32\\,913\\text{ Ft}$) és az ÁFA-tartalom ($8\\,887\\text{ Ft}$): 2 pont.',
      'c) Százalékpont ($4$ pp): 2 pont; relatív százalékos növekedés ($25\\%$): 2 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint II. rész – Okosóra árképzése, árrés és nyereség-elemzés',
    points: 14,
    problem:
      'Egy webáruház $27\\%$-os ÁFA-körbe tartozó okosórákat forgalmaz. Egy okosóra nettó beszerzési ára $40\\,000\\text{ Ft}$.\n\na) A webáruház kezdetben $50\\%$-os haszonkulccsal határozza meg a nettó eladási árat. Mennyi a fogyasztó által fizetendő bruttó ár, és hány százalékos a webáruház árrése?\n\nb) Egy őszi kampányban a bruttó árból $10\\%$-os engedményt adnak, aminek hatására a havi eladott darabszám a korábbi $80$ darabról $25\\%$-kal emelkedik. Hány százalékkal változik a webáruház havi nettó nyeresége a kampány alatt?\n\nc) Legalább hány százalékkal kellene nőnie az eladott darabszámnak a $10\\%$-os árengedmény mellett, hogy a havi nettó nyereség ne csökkenjen? (Adja meg két tizedesjegyre kerekítve, valamint azt is, hogy ez legalább hány egész darabot jelent!)',
    steps: [
      {
        text: 'a) Nettó eladási ár: $E = 40\\,000 \\cdot 1{,}50 = 60\\,000\\text{ Ft}$. Bruttó eladási ár: $60\\,000 \\cdot 1{,}27 = 76\\,200\\text{ Ft}$.',
      },
      {
        text: 'Az egy darabra jutó haszon $20\\,000\\text{ Ft}$, így az árrés $m = \\dfrac{20\\,000}{60\\,000} = \\dfrac{1}{3} \\approx 33{,}33\\%$.',
      },
      {
        text: 'b) Korábbi havi nyereség: $80 \\cdot 20\\,000 = 1\\,600\\,000\\text{ Ft}$.',
      },
      {
        text: 'A bruttó ár $10\\%$-os csökkentése a nettó eladási árat is $10\\%$-kal csökkenti: $E_{\\text{akció}} = 60\\,000 \\cdot 0{,}90 = 54\\,000\\text{ Ft}$. Az új darabnyereség: $54\\,000 - 40\\,000 = 14\\,000\\text{ Ft}$.',
      },
      {
        text: 'Az új eladott darabszám: $80 \\cdot 1{,}25 = 100$ db, így az új havi nyereség: $100 \\cdot 14\\,000 = 1\\,400\\,000\\text{ Ft}$.',
      },
      {
        text: 'A havi nyereség változása: $\\dfrac{1\\,400\\,000 - 1\\,600\\,000}{1\\,600\\,000} = -\\dfrac{200\\,000}{1\\,600\\,000} = -0{,}125 = -12{,}5\\%$ (tehát $12{,}5\\%$-kal csökkent!).',
      },
      {
        text: 'c) A nyereség megőrzéséhez $n \\cdot 14\\,000 \\ge 80 \\cdot 20\\,000$, azaz a darabszám szorzója $q_n = \\dfrac{n}{80} \\ge \\dfrac{20\\,000}{14\\,000} = \\dfrac{10}{7} \\approx 1{,}4286$.',
      },
      {
        text: 'Ez legalább $42{,}86\\%$-os növekedést igényel. Egész darabszámban: $n \\ge 80 \\cdot \\dfrac{10}{7} \\approx 114{,}29 \\implies$ legalább $115$ darabot kell eladni.',
      },
    ],
    answer:
      'a) Bruttó ár: $76\\,200\\text{ Ft}$, árrés: $33{,}33\\%$. b) A havi nettó nyereség $12{,}5\\%$-kal csökken. c) Legalább $42{,}86\\%$-os növekedés, azaz legalább $115$ darab eladása szükséges.',
    scoring: [
      'a) Nettó eladási ár ($60\\,000\\text{ Ft}$) és bruttó ár ($76\\,200\\text{ Ft}$): 2 pont.',
      'a) Árrés helyes kiszámítása ($1/3 \\approx 33{,}33\\%$): 2 pont.',
      'b) Eredeti havi nyereség ($1\\,600\\,000\\text{ Ft}$): 1 pont.',
      'b) Akciós nettó eladási ár ($54\\,000\\text{ Ft}$) és új darabnyereség ($14\\,000\\text{ Ft}$): 2 pont.',
      'b) Új darabszám ($100$ db), új havi nyereség ($1\\,400\\,000\\text{ Ft}$) és százalékos változás ($-12{,}5\\%$): 2 pont.',
      'c) Egyenlőtlenség felírása ($n \\cdot 14\\,000 \\ge 1\\,600\\,000$): 2 pont.',
      'c) Százalékos növekedés ($42{,}86\\%$) és felfelé kerekített darabszám ($115$ db): 3 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint II. rész – Bruttó-nettó bér és kétéves reálbér-modellezés',
    points: 16,
    problem:
      'Egy vállalatnál a dolgozók bruttó béréből összesen $33{,}5\\%$ adót és járulékot vonnak le, a fennmaradó rész a nettó bér. Egy dolgozó 2024-ben havi $600\\,000\\text{ Ft}$ bruttó bért kapott.\n\na) Számítsa ki a dolgozó 2024-es havi nettó bérét!\n\nb) 2025-ben a dolgozó bruttó bérét $15\\%$-kal emelték, miközben az éves infláció $6\\%$ volt, és a levonási kulcs nem változott. Hány százalékkal változott a dolgozó nettó reálbére 2024-ről 2025-re?\n\nc) 2026-ban az éves infláció $5\\%$ volt. A dolgozó bruttó bérét 2025-höz képest olyan százalékkal emelték, hogy a két év (2024–2026) alatt a nettó reálbére összesen pontosan $10\\%$-kal nőtt 2024-hez képest (változatlan levonási kulcs mellett). Hány százalékos volt a 2026-os bruttó béremelés? (Adja meg két tizedesjegyre kerekítve!)',
    steps: [
      {
        text: 'a) A nettó bér a bruttó $100\\% - 33{,}5\\% = 66{,}5\\%$-a: $600\\,000 \\cdot 0{,}665 = 399\\,000\\text{ Ft}$.',
      },
      {
        text: 'b) Mivel a levonási kulcs ($33{,}5\\%$) változatlan, a nettó bér pontosan ugyanakkora szorzóval ($1{,}15$) nő, mint a bruttó bér ($r_{\\text{nom}} = 15\\%$).',
      },
      {
        text: 'A reálbér-szorzó 2025-re: $1 + r_{\\text{reál}} = \\dfrac{1{,}15}{1{,}06} \\approx 1{,}08491$, tehát a nettó reálbér $\\approx 8{,}49\\%$-kal nőtt.',
      },
      {
        text: 'c) A két év összesített inflációs szorzója: $q_{\\text{infl}} = 1{,}06 \\cdot 1{,}05 = 1{,}113$.',
      },
      {
        text: 'Jelölje $q_2$ a 2026-os bruttó (és nettó) béremelés szorzóját! A kétéves reálbér-szorzó feltétele: $\\dfrac{1{,}15 \\cdot q_2}{1{,}113} = 1{,}10$.',
      },
      {
        text: 'Ebből: $1{,}15 \\cdot q_2 = 1{,}10 \\cdot 1{,}113 = 1{,}2243 \\implies q_2 = \\dfrac{1{,}2243}{1{,}15} \\approx 1{,}06461$.',
      },
      {
        text: 'A 2026-os bruttó béremelés tehát $(1{,}06461 - 1) \\cdot 100\\% \\approx 6{,}46\\%$ volt.',
      },
    ],
    answer:
      'a) $399\\,000\\text{ Ft}$. b) A nettó reálbér $\\approx 8{,}49\\%$-kal nőtt. c) A 2026-os bruttó béremelés $\\approx 6{,}46\\%$ volt.',
    scoring: [
      'a) A $0{,}665$-ös szorzó felírása (vagy a $33{,}5\\%$ levonása): 1 pont; helyes nettó bér ($399\\,000\\text{ Ft}$): 2 pont.',
      'b) Annak felismerése, hogy a nettó bér is $15\\%$-kal nő (vagy konkrét 2025-ös nettó bér: $458\\,850\\text{ Ft}$): 2 pont.',
      'b) Fisher-hányados felírása ($1{,}15 / 1{,}06$) és helyes válasz ($8{,}49\\%$): 3 pont.',
      'c) Kétéves inflációs szorzó ($1{,}06 \\cdot 1{,}05 = 1{,}113$): 2 pont.',
      'c) Az egyenlet felírása ($1{,}15 \\cdot q_2 / 1{,}113 = 1{,}10$): 3 pont.',
      'c) Megoldás ($q_2 \\approx 1{,}06461$) és kerekített százalékos válasz ($6{,}46\\%$): 3 pont.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik képletet vagy szabályt átismételnéd, ugorj vissza a **Tananyag** fülre, vagy tedd próbára magad a **Gyakorló kvíz** kérdéseivel!',
  },
];
