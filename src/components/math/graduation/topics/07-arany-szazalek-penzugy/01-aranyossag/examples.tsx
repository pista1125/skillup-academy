import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompoundProportionFlow,
  DirectProportionGraph,
  HarmonicVsWeightedSpeed,
  InverseProportionGraph,
  MapScaleLengthVsArea,
  ProportionalDivisionBar,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.1 Egyenes és fordított arányosság, arányos osztás – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const aranyossagExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Különböző mértékegységű mennyiségek és törtek aránya',
    difficulty: 1,
    basedOn: 'Arány, arányérték és mértékegységek',
    problem:
      'Írja fel a legegyszerűbb egész számok arányaként az alábbiakat: a) $45\\text{ perc}$ és $2\\text{ óra } 15\\text{ perc}$; b) $\\dfrac{3}{4} : \\dfrac{5}{6}$.',
    steps: [
      {
        text: '**a) Azonos mértékegységre váltás:** váltsuk át az időtartamokat percre! $2\\text{ óra } 15\\text{ perc} = 2 \\cdot 60 + 15 = 135\\text{ perc}$.',
      },
      {
        text: '**a) Egyszerűsítés:** $45 : 135$. Mindkét szám osztható $45$-tel ($135 = 3 \\cdot 45$), így $45 : 135 = 1 : 3$.',
      },
      {
        text: '**b) Törtek aránya:** a $4$ és $6$ nevezők legkisebb közös többszöröse $12$. Szorozzuk meg mindkét tagot $12$-vel: $\\left(\\dfrac{3}{4} \\cdot 12\\right) : \\left(\\dfrac{5}{6} \\cdot 12\\right) = 9 : 10$.',
      },
      {
        text: '**Ellenőrzés:** $9$ és $10$ relatív prímek, tovább nem egyszerűsíthető; $\\dfrac{3}{4} : \\dfrac{5}{6} = \\dfrac{3}{4} \\cdot \\dfrac{6}{5} = \\dfrac{18}{20} = \\dfrac{9}{10}$. ✓',
      },
    ],
    answer: 'a) $1 : 3$; b) $9 : 10$.',
  },
  {
    type: 'example',
    title: 'Ismeretlen meghatározása aránypárból keresztbeszorzással',
    difficulty: 1,
    basedOn: 'Aránypár és keresztbeszorzás',
    problem: 'Határozza meg $x$ értékét a $(2x - 1) : 5 = (x + 4) : 4$ aránypárból!',
    steps: [
      {
        text: '**1. Keresztbeszorzás:** a külső tagok szorzata egyenlő a belső tagok szorzatával: $4(2x - 1) = 5(x + 4)$.',
      },
      {
        text: '**2. Zárójelbontás és rendezés:** $8x - 4 = 5x + 20 \\Rightarrow 3x = 24 \\Rightarrow x = 8$.',
      },
      {
        text: '**3. Ellenőrzés:** bal oldal: $(2 \\cdot 8 - 1) : 5 = 15 : 5 = 3$; jobb oldal: $(8 + 4) : 4 = 12 : 4 = 3$. A két arányérték megegyezik. ✓',
      },
    ],
    answer: '$x = 8$.',
  },
  {
    type: 'example',
    title: 'Üzemanyag-fogyasztás egyenes arányossággal',
    difficulty: 1,
    basedOn: 'Egyenes arányosság: jellemzők és grafikon',
    problem:
      'Egy személyautó egyenletes tempóban $100\\text{ km}$-en $6{,}4\\text{ liter}$ benzint fogyaszt. a) Hány liter benzint fogyaszt $375\\text{ km}$-es úton? b) Hány kilométert tehet meg $40\\text{ liter}$ benzinnel?',
    figure: <DirectProportionGraph />,
    steps: [
      {
        text: '**Kapcsolat felismerése:** állandó átlagfogyasztás mellett az elhasznált üzemanyag és a megtett út **egyenesen arányos** ($0\\text{ km} \\to 0\\text{ liter}$, a hányados állandó).',
      },
      {
        text: '**a) Aránypár felírása:** $\\dfrac{x}{6{,}4} = \\dfrac{375}{100} = 3{,}75 \\Rightarrow x = 6{,}4 \\cdot 3{,}75 = 24\\text{ liter}$.',
      },
      {
        text: '**b) Távolság $40$ literrel:** $\\dfrac{y}{100} = \\dfrac{40}{6{,}4} = \\dfrac{400}{64} = \\dfrac{25}{4} = 6{,}25 \\Rightarrow y = 625\\text{ km}$.',
      },
      {
        text: '**Ellenőrzés:** $6{,}25 \\cdot 6{,}4 = 40\\text{ liter}$. ✓',
      },
    ],
    answer: 'a) $24\\text{ liter}$ benzint fogyaszt; b) $625\\text{ km}$-t tehet meg.',
  },
  {
    type: 'example',
    title: 'Szivattyúk és ürítési idő fordított arányossággal',
    difficulty: 1,
    basedOn: 'Fordított arányosság: jellemzők és grafikon',
    problem:
      'Egy kerti medencét $6$ egyforma szivattyú $8$ óra alatt ürít ki teljesen. a) Hány óra alatt üríti ki $4$ ilyen szivattyú? b) Hány szivattyúra lenne szükség ahhoz, hogy legfeljebb $5$ óra alatt kiürüljön?',
    figure: <InverseProportionGraph />,
    steps: [
      {
        text: '**Kapcsolat és állandó szorzat:** több szivattyú arányosan kevesebb idő alatt végez, tehát **fordított arányosság** áll fenn. A teljes munka $6 \\cdot 8 = 48$ szivattyúóra.',
      },
      {
        text: '**a) $4$ szivattyú ideje:** $4 \\cdot t = 48 \\Rightarrow t = \\dfrac{48}{4} = 12\\text{ óra}$.',
      },
      {
        text: '**b) Legfeljebb $5$ óra:** $n \\cdot 5 \\ge 48 \\Rightarrow n \\ge \\dfrac{48}{5} = 9{,}6$. Mivel a szivattyúk száma egész, **legalább $10$ szivattyú** szükséges ($10$ szivattyú $4{,}8$ óra alatt végez).',
      },
    ],
    answer: 'a) $12$ óra alatt; b) legalább $10$ szivattyúra van szükség.',
  },
  {
    type: 'example',
    title: 'Táblázatok elemzése: egyenes, fordított vagy egyik sem?',
    difficulty: 2,
    basedOn: 'Egyenes, fordított vagy egyik sem? A felismerés művészete',
    problem:
      'Döntse el az alábbi három $(x; y)$ táblázatról, hogy egyenes arányosságot, fordított arányosságot vagy egyiket sem írja le: (I) $(2; 7),\\ (4; 14),\\ (6; 21)$; (II) $(2; 18),\\ (3; 12),\\ (9; 4)$; (III) $(1; 1500),\\ (2; 2000),\\ (4; 3000)$.',
    steps: [
      {
        text: '**(I) táblázat:** számoljuk a hányadosokat: $\\dfrac{7}{2} = 3{,}5$, $\\dfrac{14}{4} = 3{,}5$, $\\dfrac{21}{6} = 3{,}5$. Minden párra $\\dfrac{y}{x} = 3{,}5$ állandó → **egyenes arányosság** ($y = 3{,}5x$).',
      },
      {
        text: '**(II) táblázat:** a hányadosok eltérőek ($9, 4, \\frac{4}{9}$), nézzük a szorzatokat: $2 \\cdot 18 = 36$, $3 \\cdot 12 = 36$, $9 \\cdot 4 = 36$. Minden párra $x \\cdot y = 36$ állandó → **fordított arányosság** ($y = \\dfrac{36}{x}$).',
      },
      {
        text: '**(III) táblázat:** hányadosok: $1500,\\ 1000,\\ 750$ (nem állandó); szorzatok: $1500,\\ 4000,\\ 12\\,000$ (nem állandó). Valójában $y = 1000 + 500x$ (alapdíjas lineáris függvény) → **egyik sem**.',
      },
    ],
    answer: '(I) egyenes arányosság ($y = 3{,}5x$); (II) fordított arányosság ($xy = 36$); (III) egyik sem.',
  },
  {
    type: 'example',
    title: 'Arányos osztás adott összeggel és különbséggel',
    difficulty: 2,
    basedOn: 'Arányos osztás',
    problem:
      'Egy nyári tábor költségvetését három programcsoport között $2 : 3 : 5$ arányban osztják fel. a) Hány forint jut az egyes csoportoknak, ha a teljes keret $60\\,000\\text{ Ft}$? b) Mennyi lenne a teljes keret, ha a legnagyobb és a legkisebb rész különbsége $45\\,000\\text{ Ft}$?',
    figure: <ProportionalDivisionBar />,
    steps: [
      {
        text: '**a) Egységrész meghatározása:** a részek száma $2 + 3 + 5 = 10$. Egy egységrész $x = \\dfrac{60\\,000}{10} = 6000\\text{ Ft}$.',
      },
      {
        text: '**a) Az egyes részek:** $2 \\cdot 6000 = 12\\,000\\text{ Ft}$, $3 \\cdot 6000 = 18\\,000\\text{ Ft}$ és $5 \\cdot 6000 = 30\\,000\\text{ Ft}$. Ellenőrzés: $12\\,000 + 18\\,000 + 30\\,000 = 60\\,000\\text{ Ft}$. ✓',
      },
      {
        text: '**b) Különbségből számítás:** a legnagyobb rész $5y$, a legkisebb $2y$, különbségük $5y - 2y = 3y = 45\\,000\\text{ Ft} \\Rightarrow y = 15\\,000\\text{ Ft}$.',
      },
      {
        text: '**b) Teljes keret:** a $10$ rész együtt $10 \\cdot 15\\,000 = 150\\,000\\text{ Ft}$.',
      },
    ],
    answer: 'a) $12\\,000\\text{ Ft}$, $18\\,000\\text{ Ft}$ és $30\\,000\\text{ Ft}$; b) $150\\,000\\text{ Ft}$.',
  },
  {
    type: 'example',
    title: 'Térképi távolság és méretarány meghatározása',
    difficulty: 2,
    basedOn: 'Méretarány térképen és alaprajzon',
    problem:
      'a) Egy $1 : 40\\,000$ méretarányú turistatérképen két forrás távolsága $8{,}5\\text{ cm}$. Hány kilométer a valóságos távolságuk? b) Egy másik térképen egy $18\\text{ km}$-es szakasz $12\\text{ cm}$ hosszú. Mi ennek a térképnek a méretaránya?',
    steps: [
      {
        text: '**a) Térképről valóságba:** $1\\text{ cm}$ a térképen $40\\,000\\text{ cm} = 400\\text{ m} = 0{,}4\\text{ km}$. Így $8{,}5\\text{ cm}$ a valóságban $8{,}5 \\cdot 0{,}4 = 3{,}4\\text{ km}$.',
      },
      {
        text: '**b) Méretarány számítása:** váltsuk át $18\\text{ km}$-t centiméterbe: $18\\text{ km} = 18 \\cdot 100\\,000\\text{ cm} = 1\\,800\\,000\\text{ cm}$.',
      },
      {
        text: '**b) Egyszerűsítés $1 : M$ alakra:** $12 : 1\\,800\\,000$. Osszunk $12$-vel: $1\\,800\\,000 : 12 = 150\\,000$, tehát a méretarány **$1 : 150\\,000$**.',
      },
    ],
    answer: 'a) $3{,}4\\text{ km}$; b) $1 : 150\\,000$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Három összetevős ötvözet: arányok láncba kapcsolása',
    difficulty: 2,
    basedOn: 'Arányok láncba kapcsolása',
    problem:
      'Egy fémötvözet rézből, cinkből és ónból áll. A réz és a cink tömegének aránya $3 : 4$, a cink és az ón tömegének aránya pedig $6 : 5$. Hány kilogramm kell az egyes fémekből $62\\text{ kg}$ ötvözet előállításához?',
    steps: [
      {
        text: '**1. Közös tag azonosítása:** mindkét arányban a cink szerepel (értékei $4$ és $6$). Legkisebb közös többszörösük $\\operatorname{lkkt}(4, 6) = 12$.',
      },
      {
        text: '**2. Bővítés és összekapcsolás:** $\\text{réz} : \\text{cink} = 3 : 4 = 9 : 12$ (szoroztunk $3$-mal); $\\text{cink} : \\text{ón} = 6 : 5 = 12 : 10$ (szoroztunk $2$-vel). Tehát $\\text{réz} : \\text{cink} : \\text{ón} = 9 : 12 : 10$.',
      },
      {
        text: '**3. Arányos osztás:** az összes rész $9 + 12 + 10 = 31$. Egy rész $\\dfrac{62}{31} = 2\\text{ kg}$.',
      },
      {
        text: '**4. Mennyiségek és ellenőrzés:** réz $= 9 \\cdot 2 = 18\\text{ kg}$, cink $= 12 \\cdot 2 = 24\\text{ kg}$, ón $= 10 \\cdot 2 = 20\\text{ kg}$. Ellenőrzés: $18 + 24 + 20 = 62\\text{ kg}$, $18 : 24 = 3 : 4$, $24 : 20 = 6 : 5$. ✓',
      },
    ],
    answer: '$18\\text{ kg}$ réz, $24\\text{ kg}$ cink és $20\\text{ kg}$ ón szükséges.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Terület és térfogat átszámítása méretaránnyal (M² és M³)',
    difficulty: 3,
    basedOn: 'Terület- és térfogatarány méretaránynál',
    problem:
      'a) Egy $1 : 25\\,000$ méretarányú térképen egy természetvédelmi terület $16\\text{ cm}^2$-t foglal el. Hány négyzetkilométer a valóságos területe? b) Egy szobor bronz makettjét $1 : 10$ méretarányban készítik el ugyanabból az anyagból. Ha a makett tömege $2{,}4\\text{ kg}$, hány tonna a valóságos szobor?',
    figure: <MapScaleLengthVsArea />,
    steps: [
      {
        text: '**a) Hosszúság- és területarány:** $1\\text{ cm}$ a térképen $25\\,000\\text{ cm} = 0{,}25\\text{ km}$. Négyzetre emelve: $1\\text{ cm}^2 \\leftrightarrow (0{,}25\\text{ km})^2 = 0{,}0625\\text{ km}^2$ (vagyis $1\\text{ cm}^2 = \\dfrac{1}{16}\\text{ km}^2$).',
      },
      {
        text: '**a) Valóságos terület:** $16 \\cdot 0{,}0625 = 1\\text{ km}^2$. (Vagy centiméterben: $16 \\cdot 25\\,000^2 = 16 \\cdot 625\\,000\\,000 = 10^{10}\\text{ cm}^2 = 1\\text{ km}^2$.)',
      },
      {
        text: '**b) Térfogat- és tömegarány:** mivel az anyag azonos (sűrűség állandó), a tömeg a térfogattal arányos, vagyis a lineáris méretarány **köbével** ($M^3 = 10^3 = 1000$) szorozzuk!',
      },
      {
        text: '**b) Valóságos tömeg:** $m_{\\text{valódi}} = 2{,}4\\text{ kg} \\cdot 1000 = 2400\\text{ kg} = 2{,}4\\text{ tonna}$.',
      },
    ],
    answer: 'a) $1\\text{ km}^2$; b) $2{,}4\\text{ tonna}$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Összetett arányosság négy változóval (gépek, órák, napok, darabszám)',
    difficulty: 3,
    basedOn: 'Összetett arányosság több változóval',
    problem:
      'Egy üzemben $5$ azonos gép napi $8$ órás üzemmel $6$ nap alatt $1800$ alkatrészt gyárt. Hány nap alatt gyárt le $4$ ilyen gép napi $10$ órás üzemmel $2250$ alkatrészt?',
    figure: <CompoundProportionFlow />,
    steps: [
      {
        text: '**1. Egységre hozás (1 gép, 1 óra):** az első esetben az összes gépóra $5 \\cdot 8 \\cdot 6 = 240$ gépóra. Ezalatt $1800$ alkatrész készült, tehát $1$ gép $1$ óra alatt $\\dfrac{1800}{240} = 7{,}5$ alkatrészt gyárt.',
      },
      {
        text: '**2. Szükséges gépórák száma:** $2250$ alkatrészhez $\\dfrac{2250}{7{,}5} = 300$ gépóra szükséges.',
      },
      {
        text: '**3. Napok száma:** $4$ gép napi $10$ órával naponta $4 \\cdot 10 = 40$ gépórát teljesít. Így a szükséges napok száma $N = \\dfrac{300}{40} = 7{,}5$ nap.',
      },
      {
        text: '**Ellenőrzés a képlettel:** $\\dfrac{1800}{5 \\cdot 6 \\cdot 8} = 7{,}5$ és $\\dfrac{2250}{4 \\cdot 7{,}5 \\cdot 10} = \\dfrac{2250}{300} = 7{,}5$. ✓',
      },
    ],
    answer: '$7{,}5$ nap alatt gyártják le a $2250$ alkatrészt.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Fordítottan arányos díjazás és oda-vissza átlagsebesség',
    difficulty: 3,
    basedOn: 'Fordítottan arányos osztás és fizikai modellek',
    problem:
      'a) Osszon fel $260\\,000\\text{ Ft}$ pénzdíjat három futó között a célba érési idejükkel ($2$, $3$ és $4$ perc) fordítottan arányosan! b) Egy kerékpáros egy emelkedőn $15\\text{ km/h}$ sebességgel teker fel, majd ugyanazon az úton $30\\text{ km/h}$ sebességgel gurul le. Mennyi a teljes út átlagsebessége?',
    figure: <HarmonicVsWeightedSpeed />,
    steps: [
      {
        text: '**a) Reciprokok aránya:** a $2, 3, 4$ számokkal fordítottan arányos osztás a $\\dfrac{1}{2} : \\dfrac{1}{3} : \\dfrac{1}{4}$ egyenes aránynak felel meg.',
      },
      {
        text: '**a) Egész arányszámok:** szorozzuk meg az arányt $\\operatorname{lkkt}(2, 3, 4) = 12$-vel: $6 : 4 : 3$. Összesen $6 + 4 + 3 = 13$ rész.',
      },
      {
        text: '**a) Díjak kiszámítása:** $1$ rész $= \\dfrac{260\\,000}{13} = 20\\,000\\text{ Ft}$. A három futó díja: $6 \\cdot 20\\,000 = 120\\,000\\text{ Ft}$, $4 \\cdot 20\\,000 = 80\\,000\\text{ Ft}$ és $3 \\cdot 20\\,000 = 60\\,000\\text{ Ft}$. (A leggyorsabb kapta a legtöbbet! ✓)',
      },
      {
        text: '**b) Harmonikus közép:** azonos oda- és visszafelé vezető úton $v_{\\text{átlag}} = \\dfrac{2 v_1 v_2}{v_1 + v_2} = \\dfrac{2 \\cdot 15 \\cdot 30}{15 + 30} = \\dfrac{900}{45} = 20\\text{ km/h}$ (és nem $\\frac{15+30}{2} = 22{,}5\\text{ km/h}$!).',
      },
    ],
    answer: 'a) $120\\,000\\text{ Ft}$, $80\\,000\\text{ Ft}$ és $60\\,000\\text{ Ft}$; b) $20\\text{ km/h}$.',
  },

  // ── 5 tipikus hiba ──────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Fordított arányosságot egyenessel számolni (munkások és napok)',
    wrong: '„Ha $6$ munkás $10$ nap alatt végez, akkor $4$ munkás $\\dfrac{4}{6} \\cdot 10 = 6{,}67$ nap alatt végez.”',
    why: 'Kevesebb munkás **több** idő alatt végzi el ugyanazt a munkát, nem kevesebb alatt! Itt a munkások száma és a napok száma **fordítottan arányos**, tehát a szorzatuk állandó.',
    right: 'A teljes munka $6 \\cdot 10 = 60$ embernap, ezért $4$ munkás $\\dfrac{60}{4} = 15$ nap alatt végez.',
  },
  {
    type: 'mistake',
    title: 'Méretaránynál területet M-mel osztani vagy szorozni M² helyett',
    wrong: '„Egy $1 : 100$ alaprajzon a szoba területe $12\\text{ cm}^2$, tehát a valóságban $12 \\cdot 100 = 1200\\text{ cm}^2$.”',
    why: 'A méretarány **hosszúságokra** vonatkozik. Mivel a terület két hosszúság szorzata (szélesség $\\cdot$ hosszúság), mindkét irány $100$-szorosára nő, így a terület $100 \\cdot 100 = 100^2 = 10\\,000$-szeresére változik!',
    right: 'A valóságos terület $12\\text{ cm}^2 \\cdot 100^2 = 120\\,000\\text{ cm}^2 = 12\\text{ m}^2$.',
  },
  {
    type: 'mistake',
    title: 'Alapdíjas árat egyenesen arányosnak venni',
    wrong: '„Egy taxi $5\\text{ km}$-re $3300\\text{ Ft}$-ba került ($1100\\text{ Ft}$ alapdíj + $440\\text{ Ft/km}$), ezért $10\\text{ km}$-re pont a duplája, $6600\\text{ Ft}$ lesz.”',
    why: 'Az alapdíjat csak **egyszer** fizeted ki, nem duplázódik meg a távolsággal! Mivel $y = 1100 + 440x$ nem megy át az origón, a díj és a megtett út **nem** egyenesen arányos.',
    right: 'A $10\\text{ km}$-es út díja $1100 + 10 \\cdot 440 = 5500\\text{ Ft}$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Két arány (a : b és b : c) hibás összeolvasztása',
    wrong: '„Ha $a : b = 2 : 3$ és $b : c = 4 : 5$, akkor $a : b : c = 2 : 3 : 5$ (vagy $2 : 7 : 5$).”',
    why: 'Az első arányban $b$-t $3$ egység, a másodikban $4$ egység jelenti — a két egység **nem azonos méretű**, ezért nem szabad őket csak úgy egymás mellé írni vagy összeadni!',
    right: 'A közös $b$ tagot hozzuk $\\operatorname{lkkt}(3, 4) = 12$-re: $a : b = 8 : 12$ és $b : c = 12 : 15 \\Rightarrow a : b : c = 8 : 12 : 15$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Fordítottan arányos osztásnál az eredeti számok összegével osztani',
    wrong: '„$260\\,000\\text{ Ft}$-ot $2, 3, 4$-gyel fordítottan arányosan osztva $2 + 3 + 4 = 9$-cel osztunk, majd megfordítjuk a sorrendet ($4 : 3 : 2$).”',
    why: 'A sorrend megfordítása ($4 : 3 : 2$) **nem** ugyanaz, mint a reciprokok aránya! A $\\dfrac{1}{2} : \\dfrac{1}{3} : \\dfrac{1}{4}$ arány egész számokkal $6 : 4 : 3$, ami lényegesen eltér a $4 : 3 : 2$-től ($6 : 3 = 2 : 1$, míg $4 : 2 = 2 : 1$, de a középső tag $4/6 = 2/3 \\ne 3/4$!).',
    right: 'Mindig a reciprokok arányát vedd: $\\dfrac{1}{2} : \\dfrac{1}{3} : \\dfrac{1}{4} = 6 : 4 : 3$, így $13$ résszel osztunk: $120\\,000$, $80\\,000$ és $60\\,000\\text{ Ft}$.',
  },

  // ── 4 érettségi feladat pontozással ─────────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Térkép méretaránya és gyalogtúra ideje',
    points: 4,
    problem:
      'Egy $1 : 25\\,000$ méretarányú turistatérképen egy jelzett ösvény hossza $18\\text{ cm}$. Hány perc alatt teszi meg ezt az ösvényt egy túrázó, ha átlagosan $4{,}5\\text{ km/h}$ sebességgel halad?',
    steps: [
      {
        text: '**1. Valóságos távolság:** $18 \\cdot 25\\,000\\text{ cm} = 450\\,000\\text{ cm} = 4500\\text{ m} = 4{,}5\\text{ km}$.',
      },
      {
        text: '**2. Menetidő kiszámítása:** $t = \\dfrac{s}{v} = \\dfrac{4{,}5\\text{ km}}{4{,}5\\text{ km/h}} = 1\\text{ óra} = 60\\text{ perc}$.',
      },
    ],
    answer: 'A túrázó $60$ perc alatt teszi meg az ösvényt.',
    scoring: [
      'A valóságos távolság kiszámítása centiméterben ($450\\,000\\text{ cm}$): **1 pont**',
      'Helyes átváltás kilométerbe ($4{,}5\\text{ km}$): **1 pont**',
      'Az idő kiszámítása órában ($1\\text{ óra}$): **1 pont**',
      'Átváltás percre és a válasz megadása ($60$ perc): **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Családi vállalkozás nyeresége és gépvásárlás',
    points: 12,
    problem: `Három testvér, Anna, Béla és Csaba közös műhelyt alapított. Anna $1{,}2$ millió Ft-ot, Béla $1{,}8$ millió Ft-ot, Csaba pedig $3$ millió Ft-ot fektetett be.

a) Írja fel a befektetett összegek arányát a legegyszerűbb egész számokkal!

b) Az első év végén elért $2{,}4$ millió Ft-os nyereséget a befektetéseik arányában osztják fel egymás között. Hány forintot kap külön-külön Anna, Béla és Csaba?

c) A műhelyben jelenleg $4$ azonos teljesítményű gép dolgozik, amelyekkel egy nagy megrendelés $15$ munkanap alatt készülne el. A megrendelő azt kéri, hogy a munka legfeljebb $10$ munkanap alatt elkészüljön. Legalább hány további ugyanolyan gépet kell bérelniük ehhez?`,
    steps: [
      {
        text: '**a) Arány egyszerűsítése:** $1{,}2 : 1{,}8 : 3 = 12 : 18 : 30$. Mindhárom szám osztható $6$-tal, így a legegyszerűbb arány **$2 : 3 : 5$**.',
      },
      {
        text: '**b) Arányos osztás:** az összes rész $2 + 3 + 5 = 10$. Egy rész $= \\dfrac{2\\,400\\,000}{10} = 240\\,000\\text{ Ft}$.',
      },
      {
        text: '**b) Az egyes részek:** Anna: $2 \\cdot 240\\,000 = 480\\,000\\text{ Ft}$; Béla: $3 \\cdot 240\\,000 = 720\\,000\\text{ Ft}$; Csaba: $5 \\cdot 240\\,000 = 1\\,200\\,000\\text{ Ft}$. Ellenőrzés: $480\\,000 + 720\\,000 + 1\\,200\\,000 = 2\\,400\\,000\\text{ Ft}$. ✓',
      },
      {
        text: '**c) Fordított arányosság:** a megrendeléshez szükséges teljes munka $4 \\cdot 15 = 60$ gépnap. Ahhoz, hogy $10$ nap alatt elkészüljön, legalább $\\dfrac{60}{10} = 6$ gépre van szükség összesen.',
      },
      {
        text: '**c) További gépek száma:** mivel $4$ gépük már van, legalább $6 - 4 = 2$ további gépet kell bérelniük.',
      },
    ],
    answer:
      'a) $2 : 3 : 5$; b) Anna $480\\,000\\text{ Ft}$-ot, Béla $720\\,000\\text{ Ft}$-ot, Csaba $1\\,200\\,000\\text{ Ft}$-ot kap; c) legalább $2$ további gépet kell bérelniük.',
    scoring: [
      'a) A $1{,}2 : 1{,}8 : 3$ arány helyes egyszerűsítése $2 : 3 : 5$ alakra: **2 pont**',
      'b) Az összes rész ($10$) és egy egységrész ($240\\,000\\text{ Ft}$) kiszámítása: **2 pont**',
      'b) Anna ($480\\,000\\text{ Ft}$), Béla ($720\\,000\\text{ Ft}$) és Csaba ($1\\,200\\,000\\text{ Ft}$) részének kiszámítása: **3 pont**',
      'c) A fordított arányosság felismerése és a teljes munka ($60$ gépnap) felírása: **2 pont**',
      'c) A szükséges összes gépszám ($6$ gép) kiszámítása: **2 pont**',
      'c) A bérelendő további gépek számának ($6 - 4 = 2$) megadása: **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Lakópark alaprajza, területarány és anyagelosztás',
    points: 14,
    problem: `Egy épülő lakópark tervrajza $1 : 250$ méretarányban készült.

a) A tervrajzon a központi park területe $52\\text{ cm}^2$. Hány négyzetméter a park valóságos területe?

b) A park területét három részre osztják: játszótérre, pázsitra és díszkertre. A játszótér és a pázsit területének aránya $2 : 5$, a pázsit és a díszkert területének aránya $3 : 1$. Hány négyzetméteres lesz a játszótér, a pázsit és a díszkert külön-külön?

c) A díszkertbe egy bronz szobrot állítanak, amelynek $1 : 5$ méretarányú, azonos anyagú mintapéldánya $12{,}8\\text{ kg}$ tömegű. Hány kilogramm a valóságos szobor?`,
    steps: [
      {
        text: '**a) Területarány:** a lineáris méretarány $1 : 250$, így $1\\text{ cm} \\leftrightarrow 250\\text{ cm} = 2{,}5\\text{ m}$. A területarány négyzetre emeléssel: $1\\text{ cm}^2 \\leftrightarrow (2{,}5\\text{ m})^2 = 6{,}25\\text{ m}^2$.',
      },
      {
        text: '**a) Valóságos terület:** $T_{\\text{park}} = 52 \\cdot 6{,}25 = 325\\text{ m}^2$.',
      },
      {
        text: '**b) Arányok láncba kapcsolása:** $\\text{játszótér} : \\text{pázsit} = 2 : 5$ és $\\text{pázsit} : \\text{díszkert} = 3 : 1$. A közös tag a pázsit, $\\operatorname{lkkt}(5, 3) = 15$. Így $2 : 5 = 6 : 15$ és $3 : 1 = 15 : 5$, vagyis a hármas arány **$6 : 15 : 5$**.',
      },
      {
        text: '**b) Arányos osztás:** az összes rész $6 + 15 + 5 = 26$. Egy rész $\\dfrac{325}{26} = 12{,}5\\text{ m}^2$. Így játszótér $= 6 \\cdot 12{,}5 = 75\\text{ m}^2$, pázsit $= 15 \\cdot 12{,}5 = 187{,}5\\text{ m}^2$, díszkert $= 5 \\cdot 12{,}5 = 62{,}5\\text{ m}^2$. Ellenőrzés: $75 + 187{,}5 + 62{,}5 = 325\\text{ m}^2$. ✓',
      },
      {
        text: '**c) Térfogat- és tömegarány:** azonos anyagú, hasonló testek tömegének aránya a méretarány köbe: $M^3 = 5^3 = 125$. Így a valóságos szobor tömege $12{,}8 \\cdot 125 = 1600\\text{ kg}$.',
      },
    ],
    answer:
      'a) $325\\text{ m}^2$; b) játszótér $75\\text{ m}^2$, pázsit $187{,}5\\text{ m}^2$, díszkert $62{,}5\\text{ m}^2$; c) $1600\\text{ kg}$.',
    scoring: [
      'a) A területarány ($1 : 250^2$, azaz $1\\text{ cm}^2 \\leftrightarrow 6{,}25\\text{ m}^2$) helyes megállapítása: **2 pont**',
      'a) A park valóságos területének ($325\\text{ m}^2$) kiszámítása: **2 pont**',
      'b) A két arány helyes láncba kapcsolása ($6 : 15 : 5$): **3 pont**',
      'b) Az arányos osztás végrehajtása ($26$ rész) és a három terület kiszámítása: **3 pont**',
      'c) A térfogat-/tömegarány ($5^3 = 125$) felismerése: **2 pont**',
      'c) A szobor tömegének ($1600\\text{ kg}$) kiszámítása: **2 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Logisztikai modellezés: összetett arányosság, átlagsebesség és fordított osztás',
    points: 16,
    problem: `Egy futárcég logisztikai központjában $6$ automata csomagoló $8$ órás műszakban $5$ nap alatt $7200$ csomagot készít össze.

a) Egy ünnepi héten $9$ automata csomagoló dolgozik napi $10$ órás műszakban. Hány nap alatt készítenek össze $16\\,200$ csomagot?

b) Egy teherautó két raktár között oda-vissza közlekedik: a $180\\text{ km}$-es odaúton rakottan $60\\text{ km/h}$ átlagsebességgel, a visszafelé vezető ugyanazon a $180\\text{ km}$-es úton üresen $90\\text{ km/h}$ átlagsebességgel halad. Mennyi a teherautó átlagsebessége a teljes oda-vissza útra?

c) A cég $465\\,000\\text{ Ft}$ prémiumot oszt ki három futár között a hónap során felhalmozott késési perceikkel ($4$, $6$ és $10$ perc) fordítottan arányosan. Hány forint prémiumot kapnak külön-külön?`,
    steps: [
      {
        text: '**a) Egységre hozás:** $1$ csomagoló $1$ óra alatt $\\dfrac{7200}{6 \\cdot 8 \\cdot 5} = \\dfrac{7200}{240} = 30$ csomagot készít össze.',
      },
      {
        text: '**a) Napok száma:** $9$ csomagoló napi $10$ órában naponta $9 \\cdot 10 \\cdot 30 = 2700$ csomagot készít el. A $16\\,200$ csomaghoz $\\dfrac{16\\,200}{2700} = 6$ nap szükséges.',
      },
      {
        text: '**b) Oda- és visszaút ideje:** $t_{\\text{oda}} = \\dfrac{180}{60} = 3$ óra, $t_{\\text{vissza}} = \\dfrac{180}{90} = 2$ óra. A teljes út $360\\text{ km}$, a teljes idő $3 + 2 = 5$ óra.',
      },
      {
        text: '**b) Átlagsebesség:** $v_{\\text{átlag}} = \\dfrac{360}{5} = 72\\text{ km/h}$ (harmonikus közép: $\\dfrac{2 \\cdot 60 \\cdot 90}{60 + 90} = 72\\text{ km/h}$).',
      },
      {
        text: '**c) Fordítottan arányos osztás:** a reciprokok aránya $\\dfrac{1}{4} : \\dfrac{1}{6} : \\dfrac{1}{10}$. Szorozzuk meg $\\operatorname{lkkt}(4, 6, 10) = 60$-nal: $15 : 10 : 6$. Összesen $15 + 10 + 6 = 31$ rész, tehát $1$ rész $= \\dfrac{465\\,000}{31} = 15\\,000\\text{ Ft}$. A három futár prémiuma: $15 \\cdot 15\\,000 = 225\\,000\\text{ Ft}$, $10 \\cdot 15\\,000 = 150\\,000\\text{ Ft}$ és $6 \\cdot 15\\,000 = 90\\,000\\text{ Ft}$. Ellenőrzés: $225\\,000 + 150\\,000 + 90\\,000 = 465\\,000\\text{ Ft}$. ✓',
      },
    ],
    answer:
      'a) $6$ nap alatt; b) $72\\text{ km/h}$; c) $225\\,000\\text{ Ft}$, $150\\,000\\text{ Ft}$ és $90\\,000\\text{ Ft}$.',
    scoring: [
      'a) Az egységnyi teljesítmény ($30$ csomag/gépóra) meghatározása: **2 pont**',
      'a) A $6$ napos időtartam levezetése és ellenőrzése: **3 pont**',
      'b) Az oda- és visszaút idejének ($3$ óra és $2$ óra) kiszámítása: **2 pont**',
      'b) A teljes út és teljes idő hányadosa ($72\\text{ km/h}$): **3 pont**',
      'c) A reciprokok arányának felírása és egész számokra hozása ($15 : 10 : 6$): **3 pont**',
      'c) A három prémium kiszámítása ($31$ részre osztással: $225\\,000$, $150\\,000$, $90\\,000\\text{ Ft}$): **3 pont**',
    ],
  },
];
