import type { ExamType, LessonBlock } from '../../../types';
import {
  AreaVolumeLadderFigure,
  DimensionExponentComparisonFigure,
  LandAreaScaleFigure,
  VolumeCapacityBridgeFigure,
  VolumeCapacityMapFigure,
  VolumeThousandCubeFigure,
} from './figures';

const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 10.3 Terület és térfogat mértékegységei – KIDOLGOZOTT FELADATOK (6. és 8. osztály).
 */
export const teruletTerfogatMertekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin két biztos pontszerző kérdéstípus kapcsolódik ehhez a témához: a **terület ($100$-as) és térfogat ($1000$-es) átváltása**, valamint a **$1\\text{ dm}^3 = 1\\text{ liter}$** összefüggést használó szöveges feladatok (pl. akvárium vagy medence feltöltése literes palackokkal).`,
    typicalTasks: [
      'Pótold a hiányzó mérőszámokat m², dm², cm², mm² és m³, dm³, cm³ között.',
      'Vegyes alakok átváltása (pl. 3 dm² 8 cm² = 308 cm²).',
      'Térfogat átváltása literbe vagy milliliterbe szöveges feladatban.',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételin a **hektár ($\\text{ha}$)**, az **ár ($\\text{a}$)** és a **négyzetkilométer ($\\text{km}^2$)** közötti váltások mellett rendszeresek a **tizedes törtes átváltások** és az olyan egyenlőségek, ahol köbméter, köbdeciméter és liter/hektoliter szerepel vegyesen.`,
    typicalTasks: [
      '„Tedd igazzá az egyenlőségeket!” (hektár, m², cm², m³, dm³, liter, hl vegyesen).',
      'Tizedes törtek helyiérték-tolása 2-esével (terület) és 3-asával (térfogat).',
      'Földterületek felosztása és folyadéktárolók űrtartalmának kiszámítása.',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Alapvető terület- és térfogat-átváltások',
    difficulty: 1,
    basedOn: 'Miért 100-as a terület váltószáma?',
    levels: HATODIK,
    problem: `Pótold a hiányzó mérőszámokat!
a) $6\\text{ dm}^2 = \\square\\text{ cm}^2$
b) $500\\text{ dm}^2 = \\square\\text{ m}^2$
c) $4\\text{ dm}^3 = \\square\\text{ cm}^3$`,
    figure: (
      <AreaVolumeLadderFigure
        mode="both"
        includeHectare={false}
        title="Terület (×100) és térfogat (×1000)"
        maxWidth={470}
      />
    ),
    steps: [
      {
        text: `**a)** Területnél $1\\text{ dm}^2 = 100\\text{ cm}^2$, ezért $6\\text{ dm}^2 = 6 \\cdot 100 = \\mathbf{600\\text{ cm}^2}$.`,
      },
      {
        text: `**b)** Nagyobb egységbe osztunk $100$-zal: $500 : 100 = \\mathbf{5\\text{ m}^2}$.`,
      },
      {
        text: `**c)** Térfogatnál $1\\text{ dm}^3 = 1000\\text{ cm}^3$, ezért $4\\text{ dm}^3 = 4 \\cdot 1000 = \\mathbf{4000\\text{ cm}^3}$.`,
      },
    ],
    answer: `a) $600\\text{ cm}^2$; b) $5\\text{ m}^2$; c) $4000\\text{ cm}^3$.`,
  },
  {
    type: 'example',
    title: 'Kétlépcsős terület-átváltások (m² és cm² között)',
    difficulty: 1,
    basedOn: 'A terület mértékegységeinek létrája',
    levels: HATODIK,
    problem: `Váltsd át a következő területeket!
a) $3\\text{ m}^2 = \\square\\text{ cm}^2$
b) $80\\,000\\text{ cm}^2 = \\square\\text{ m}^2$
c) $12\\text{ cm}^2 = \\square\\text{ mm}^2$`,
    steps: [
      {
        text: `**a)** $\\text{m}^2 \\to \\text{dm}^2 \\to \\text{cm}^2$ két lépés ($100 \\cdot 100 = 10\\,000$): $3 \\cdot 10\\,000 = \\mathbf{30\\,000\\text{ cm}^2}$.`,
      },
      {
        text: `**b)** Visszafelé osztunk $10\\,000$-rel: $80\\,000 : 10\\,000 = \\mathbf{8\\text{ m}^2}$.`,
      },
      {
        text: `**c)** Egy lépés jobbra ($\\times 100$): $12 \\cdot 100 = \\mathbf{1200\\text{ mm}^2}$.`,
      },
    ],
    answer: `a) $30\\,000\\text{ cm}^2$; b) $8\\text{ m}^2$; c) $1200\\text{ mm}^2$.`,
  },
  {
    type: 'example',
    title: 'Átváltás ár, hektár és négyzetkilométer között',
    difficulty: 1,
    basedOn: 'Nagy területegységek: ár, hektár és négyzetkilométer',
    levels: NYOLCADIK,
    problem: `Váltsd át a következő mennyiségeket!
a) $3{,}5\\text{ ha} = \\square\\text{ m}^2$
b) $420\\text{ m}^2 = \\square\\text{ a}$
c) $0{,}06\\text{ km}^2 = \\square\\text{ ha}$`,
    figure: <LandAreaScaleFigure maxWidth={480} />,
    steps: [
      {
        text: `**a)** $1\\text{ ha} = 10\\,000\\text{ m}^2$, tehát $3{,}5 \\cdot 10\\,000 = \\mathbf{35\\,000\\text{ m}^2}$.`,
      },
      {
        text: `**b)** $1\\text{ a} = 100\\text{ m}^2$, így $420 : 100 = \\mathbf{4{,}2\\text{ a}}$.`,
      },
      {
        text: `**c)** $1\\text{ km}^2 = 100\\text{ ha}$, így $0{,}06 \\cdot 100 = \\mathbf{6\\text{ ha}}$.`,
      },
    ],
    answer: `a) $35\\,000\\text{ m}^2$; b) $4{,}2\\text{ a}$; c) $6\\text{ ha}$.`,
  },
  {
    type: 'example',
    title: 'Alapvető térfogat–űrtartalom átváltások tizedes törtekkel',
    difficulty: 1,
    basedOn: 'A nagy híd: térfogat és űrtartalom kapcsolata',
    levels: NYOLCADIK,
    problem: `Pótold a hiányzó számokat!
a) $0{,}75\\text{ dm}^3 = \\square\\text{ ml}$
b) $2{,}4\\text{ m}^3 = \\square\\text{ hl}$
c) $650\\text{ cm}^3 = \\square\\text{ dl}$`,
    figure: <VolumeCapacityMapFigure maxWidth={470} />,
    steps: [
      {
        text: `**a)** $0{,}75\\text{ dm}^3 = 0{,}75\\text{ l} = 0{,}75 \\cdot 1000\\text{ ml} = \\mathbf{750\\text{ ml}}$.`,
      },
      {
        text: `**b)** $1\\text{ m}^3 = 10\\text{ hl}$, tehát $2{,}4\\text{ m}^3 = 2{,}4 \\cdot 10 = \\mathbf{24\\text{ hl}}$.`,
      },
      {
        text: `**c)** $1\\text{ dl} = 100\\text{ cm}^3$, így $650 : 100 = \\mathbf{6{,}5\\text{ dl}}$.`,
      },
    ],
    answer: `a) $750\\text{ ml}$; b) $24\\text{ hl}$; c) $6{,}5\\text{ dl}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Vegyes terület- és térfogat-alakok, valamint literes palackozás',
    difficulty: 2,
    basedOn: 'A nagy híd: térfogat és űrtartalom kapcsolata',
    levels: HATODIK,
    problem: `a) Írd fel $\\text{cm}^2$-ben: $3\\text{ dm}^2\\; 7\\text{ cm}^2$!
b) Egy akvárium térfogata $48\\text{ dm}^3$. Hány darab $2\\text{ literes}$ vizespalackkal tölthetjük fel színültig?
c) Hány $\\text{ml}$ víz van egy $350\\text{ cm}^3$-es pohárban?`,
    figure: (
      <VolumeCapacityBridgeFigure
        cubeLabel="48 dm³"
        jugLabel="? liter"
        title="Akvárium térfogata és űrtartalma"
        bottomNote="1 dm³ pontosan 1 liter folyadékot jelent."
        maxWidth={430}
      />
    ),
    steps: [
      {
        text: `**a)** $3\\text{ dm}^2 = 300\\text{ cm}^2$. Ehhez adjuk a $7\\text{ cm}^2$-t: $300 + 7 = \\mathbf{307\\text{ cm}^2}$. (Vigyázz a tízesek helyén álló nullára!)`,
      },
      {
        text: `**b)** Mivel $1\\text{ dm}^3 = 1\\text{ liter}$, a $48\\text{ dm}^3$-es akváriumba $48\\text{ liter}$ víz fér.
$2\\text{ literes}$ palackok száma: $48 : 2 = \\mathbf{24\\text{ palack}}$.`,
      },
      {
        text: `**c)** Mivel $1\\text{ cm}^3 = 1\\text{ ml}$, a $350\\text{ cm}^3$-es pohárban pontosan $\\mathbf{350\\text{ ml}}$ ($3{,}5\\text{ dl}$) víz van.`,
      },
    ],
    answer: `a) $307\\text{ cm}^2$; b) $24$ palack; c) $350\\text{ ml}$.`,
  },
  {
    type: 'example',
    title: 'Vegyes térfogat-alakok bontása és összehasonlítása',
    difficulty: 2,
    basedOn: 'Tizedes törtek és vegyes alakok terület- és térfogat-átváltásban',
    levels: HATODIK,
    problem: `a) Írd fel $\\text{dm}^3$-ben: $4\\text{ m}^3\\; 35\\text{ dm}^3$!
b) Tedd ki a megfelelő jelet ($<, =, >$):
- $5\\text{ dm}^2\\; 8\\text{ cm}^2 \\;\\square\\; 580\\text{ cm}^2$
- $2\\text{ dm}^3\\; 50\\text{ cm}^3 \\;\\square\\; 2050\\text{ ml}$`,
    steps: [
      {
        text: `**a)** $1\\text{ m}^3 = 1000\\text{ dm}^3$, így $4\\text{ m}^3 = 4000\\text{ dm}^3$.
Összesen: $4000 + 35 = \\mathbf{4035\\text{ dm}^3}$.`,
      },
      {
        text: `**b)** Váltsunk közös egységre:
- $5\\text{ dm}^2\\; 8\\text{ cm}^2 = 508\\text{ cm}^2 < 580\\text{ cm}^2$, tehát $\\mathbf{<}$.
- $2\\text{ dm}^3\\; 50\\text{ cm}^3 = 2050\\text{ cm}^3 = 2050\\text{ ml}$, tehát $\\mathbf{=}$.`,
      },
    ],
    answer: `a) $4035\\text{ dm}^3$; b) $<$; $=$.`,
  },
  {
    type: 'example',
    title: 'Hiányzó mérőszámok terület- és űrtartalom-egyenlőségekben',
    difficulty: 2,
    basedOn: 'Összehasonlítás és hiányzó mérőszámos egyenlőségek',
    levels: HATODIK,
    problem: `Pótold a hiányzó számokat!
a) $4\\text{ m}^2 - 125\\text{ dm}^2 = \\square\\text{ dm}^2$
b) $3\\text{ dm}^3 + \\square\\text{ cm}^3 = 5\\text{ liter}$
c) $6\\text{ hl} = \\square\\text{ dm}^3$`,
    steps: [
      {
        text: `**a)** $4\\text{ m}^2 = 400\\text{ dm}^2$, így $400 - 125 = \\mathbf{275\\text{ dm}^2}$.`,
      },
      {
        text: `**b)** $5\\text{ liter} = 5\\text{ dm}^3$, tehát még $5 - 3 = 2\\text{ dm}^3 = \\mathbf{2000\\text{ cm}^3}$ hiányzik.`,
      },
      {
        text: `**c)** $6\\text{ hl} = 600\\text{ liter} = \\mathbf{600\\text{ dm}^3}$.`,
      },
    ],
    answer: `a) $275$; b) $2000$; c) $600$.`,
  },
  {
    type: 'example',
    title: 'Tizedes törtes átváltás két lépésen keresztül',
    difficulty: 2,
    basedOn: 'Tizedes törtek és vegyes alakok terület- és térfogat-átváltásban',
    levels: NYOLCADIK,
    problem: `Pótold a hiányzó számokat!
a) $0{,}45\\text{ m}^2 = \\square\\text{ cm}^2$
b) $24\\,000\\text{ mm}^3 = \\square\\text{ cm}^3$
c) $1{,}8\\text{ m}^3 - 450\\text{ l} = \\square\\text{ dm}^3$`,
    steps: [
      {
        text: `**a)** A $\\text{m}^2 \\to \\text{dm}^2 \\to \\text{cm}^2$ átváltás két lépés, tehát a szorzó $100 \\cdot 100 = 10\\,000$:
$$0{,}45 \\cdot 10\\,000 = \\mathbf{4500\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** $1\\text{ cm}^3 = 1000\\text{ mm}^3$, így osztunk $1000$-rel:
$$24\\,000 : 1000 = \\mathbf{24\\text{ cm}^3}.$$`,
      },
      {
        text: `**c)** $1{,}8\\text{ m}^3 = 1800\\text{ dm}^3$, és $450\\text{ l} = 450\\text{ dm}^3$.
A különbség: $1800 - 450 = \\mathbf{1350\\text{ dm}^3}$.`,
      },
    ],
    answer: `a) $4500\\text{ cm}^2$; b) $24\\text{ cm}^3$; c) $1350\\text{ dm}^3$.`,
  },
  {
    type: 'example',
    title: 'Terület- és térfogatmennyiségek sorbarendezése',
    difficulty: 2,
    basedOn: 'Összehasonlítás és hiányzó mérőszámos egyenlőségek',
    levels: NYOLCADIK,
    problem: `a) Állítsd növekvő sorrendbe: $A = 0{,}08\\text{ ha}$, $B = 750\\text{ m}^2$, $C = 9{,}2\\text{ a}$!
b) Állítsd csökkenő sorrendbe: $X = 1{,}4\\text{ dm}^3$, $Y = 15\\text{ dl}$, $Z = 1350\\text{ cm}^3$!`,
    steps: [
      {
        text: `**a)** Váltsunk mindent $\\text{m}^2$-re:
- $A = 0{,}08\\text{ ha} = 0{,}08 \\cdot 10\\,000 = 800\\text{ m}^2$
- $B = 750\\text{ m}^2$
- $C = 9{,}2\\text{ a} = 920\\text{ m}^2$
Növekvő sorrend: $\\mathbf{B < A < C}$.`,
      },
      {
        text: `**b)** Váltsunk mindent $\\text{cm}^3$-re ($= \\text{ml}$):
- $X = 1{,}4\\text{ dm}^3 = 1400\\text{ cm}^3$
- $Y = 15\\text{ dl} = 1500\\text{ ml} = 1500\\text{ cm}^3$
- $Z = 1350\\text{ cm}^3$
Csökkenő sorrend: $\\mathbf{Y > X > Z}$.`,
      },
    ],
    answer: `a) $B < A < C$; b) $Y > X > Z$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Kockákból rakott test térfogata és űrtartalma',
    difficulty: 3,
    basedOn: 'Miért 1000-es a térfogat váltószáma?',
    levels: HATODIK,
    problem: `Egy üres $2\\text{ m}^3$-es esővízgyűjtő tartályba már beleöntöttünk $250\\text{ dm}^3$ vizet. A fennmaradó részt egy $10\\text{ literes}$ vödörrel szeretnénk feltölteni színültig.
a) Hány liter víz fér összesen a $2\\text{ m}^3$-es tartályba?
b) Hányszor kell még beleöntenünk a teli $10\\text{ literes}$ vödröt, hogy a tartály pontosan megteljen?`,
    figure: (
      <VolumeThousandCubeFigure
        edgeLabel="1 m = 10 dm"
        layerLabel="100 dm³ (10 réteg van)"
        volumeLabel="1 m³ = 1000 dm³ = 1000 l"
        unitCubeLabel="1 dm³ = 1 l"
        title="1 m³-es kockában 1000 db 1 dm³-es (1 literes) kocka fér el"
        footer="10 réteg, mindegyikben 10 × 10 = 100 kiskocka (1 dm³): összesen 1 m³ = 1000 dm³."
        ariaLabel="10 szer 10 szer 10-es kiskockákból álló 1 m³-es nagy kocka: 1 m³ = 1000 dm³ = 1000 liter"
        maxWidth={440}
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $1\\text{ m}^3 = 1000\\text{ dm}^3$ és $1\\text{ dm}^3 = 1\\text{ liter}$, a $2\\text{ m}^3$-es tartályba:
$$2 \\cdot 1000 = 2000\\text{ dm}^3 = \\mathbf{2000\\text{ liter}}$$
víz fér összesen.`,
      },
      {
        text: `**b)** Már van benne $250\\text{ dm}^3 = 250\\text{ liter}$ víz, tehát még hiányzik:
$$2000 - 250 = 1750\\text{ liter}.$$
A $10\\text{ literes}$ vödörrel szükséges öntések száma: $1750 : 10 = \\mathbf{175}$ alkalom.`,
      },
    ],
    answer: `a) $2000\\text{ liter}$; b) $175$ vödörrel.`,
  },
  {
    type: 'example',
    title: 'Járólapozás és akváriumtöltés átváltással',
    difficulty: 3,
    basedOn: 'A térfogat mértékegységeinek létrája',
    levels: HATODIK,
    problem: `a) Egy $12\\text{ m}^2$-es előszoba padlóját $4\\text{ dm}^2$ területű négyzet alakú járólapokkal burkolják. Hány darab járólapra van szükség (veszteség nélkül)?
b) Egy $60\\text{ literes}$ akváriumból kimernek $15\\,000\\text{ cm}^3$ vizet. Hány $\\text{dm}^3$ víz marad benne?`,
    steps: [
      {
        text: `**a)** Váltsuk át a padló területét $\\text{dm}^2$-be: $12\\text{ m}^2 = 1200\\text{ dm}^2$.
A szükséges járólapok száma: $1200 : 4 = \\mathbf{300\\text{ darab}}$.`,
      },
      {
        text: `**b)** $60\\text{ liter} = 60\\text{ dm}^3$, és $15\\,000\\text{ cm}^3 = 15\\,000 : 1000 = 15\\text{ dm}^3$.
A megmaradó víz térfogata: $60 - 15 = \\mathbf{45\\text{ dm}^3}$.`,
      },
    ],
    answer: `a) $300$ darab; b) $45\\text{ dm}^3$.`,
  },
  {
    type: 'example',
    title: 'Gazdaság területe hektárban és locsolóvíz hektoliterben',
    difficulty: 3,
    basedOn: 'Nagy területegységek: ár, hektár és négyzetkilométer',
    levels: NYOLCADIK,
    problem: `Egy $2{,}4\\text{ ha}$-os gyümölcsöst három egyforma nagyságú parcellára osztanak, és mindegyik parcellából kihagynak egy $200\\text{ m}^2$-es utat.
a) Hány ár a művelhető terület egy-egy parcellán?
b) Az öntözővíz-tartályban $18\\text{ m}^3$ víz van. Ha a gyümölcsös öntözésekor felhasználnak $45\\text{ hl}$-t, majd még $3500\\text{ dm}^3$-t, hány hektoliter víz marad a tartályban?`,
    steps: [
      {
        text: `**a)** $2{,}4\\text{ ha} = 240\\text{ a}$ (mivel $1\\text{ ha} = 100\\text{ a}$).
Egy parcella teljes területe: $240 : 3 = 80\\text{ a}$.
A kihagyott út: $200\\text{ m}^2 = 2\\text{ a}$ (mivel $1\\text{ a} = 100\\text{ m}^2$).
Egy parcella művelhető területe: $80 - 2 = \\mathbf{78\\text{ a}}$.`,
      },
      {
        text: `**b)** Váltsunk át mindent hektoliterbe ($1\\text{ hl} = 100\\text{ l} = 100\\text{ dm}^3$):
- Kezdeti víz: $18\\text{ m}^3 = 18\\,000\\text{ dm}^3 = 180\\text{ hl}$.
- Második felhasználás: $3500\\text{ dm}^3 = 35\\text{ hl}$.
Maradék: $180 - 45 - 35 = \\mathbf{100\\text{ hl}}$.`,
      },
    ],
    answer: `a) $78\\text{ a}$; b) $100\\text{ hl}$.`,
  },
  {
    type: 'example',
    title: 'Hosszúság, terület és térfogat váltószámai egy feladatsorban',
    difficulty: 3,
    basedOn: 'Tipikus csapdák: 10, 100 és 1000 keverése és ellenőrzés',
    levels: NYOLCADIK,
    problem: `Tedd igazzá a következő vegyes egyenlőségeket!
a) $0{,}012\\text{ km}^2 - 45\\text{ a} = \\square\\text{ m}^2$
b) $0{,}25\\text{ m}^3 + 75\\text{ dl} = \\square\\text{ dm}^3$
c) $4500\\text{ mm}^2 + \\square\\text{ cm}^2 = 1{,}2\\text{ dm}^2$`,
    figure: <DimensionExponentComparisonFigure maxWidth={470} />,
    steps: [
      {
        text: `**a)** $1\\text{ km}^2 = 1\\,000\\,000\\text{ m}^2$, így $0{,}012\\text{ km}^2 = 12\\,000\\text{ m}^2$.
$45\\text{ a} = 4500\\text{ m}^2$. Különbség: $12\\,000 - 4500 = \\mathbf{7500\\text{ m}^2}$.`,
      },
      {
        text: `**b)** $0{,}25\\text{ m}^3 = 250\\text{ dm}^3$, és $75\\text{ dl} = 7{,}5\\text{ l} = 7{,}5\\text{ dm}^3$.
Összesen: $250 + 7{,}5 = \\mathbf{257{,}5\\text{ dm}^3}$.`,
      },
      {
        text: `**c)** Váltsunk $\\text{cm}^2$-re: $4500\\text{ mm}^2 = 45\\text{ cm}^2$, és $1{,}2\\text{ dm}^2 = 120\\text{ cm}^2$.
A hiányzó terület: $120 - 45 = \\mathbf{75\\text{ cm}^2}$.`,
      },
    ],
    answer: `a) $7500$; b) $257{,}5$; c) $75$.`,
  },
  {
    type: 'example',
    title: 'Folyadék adagolása köbcentiméterben és milliliterben',
    difficulty: 3,
    basedOn: 'A nagy híd: térfogat és űrtartalom kapcsolata',
    levels: NYOLCADIK,
    problem: `Egy laboratóriumban egy $0{,}015\\text{ m}^3$-es tartályból $250\\text{ cm}^3$-es lombikokba töltenek oldatot. Miután $48$ lombikot színültig megtöltöttek, hány liter oldat maradt a tartályban?`,
    steps: [
      {
        text: `Váltsuk át a tartály térfogatát literbe ($= \\text{dm}^3$):
$$0{,}015\\text{ m}^3 = 0{,}015 \\cdot 1000 = 15\\text{ dm}^3 = 15\\text{ liter}.$$`,
      },
      {
        text: `Egy lombik térfogata $250\\text{ cm}^3 = 0{,}25\\text{ dm}^3 = 0{,}25\\text{ liter}$.
A $48$ lombikba töltött mennyiség: $48 \\cdot 0{,}25 = 12\\text{ liter}$.
A tartályban maradt: $15 - 12 = \\mathbf{3\\text{ liter}}$.`,
      },
    ],
    answer: `$3\\text{ liter}$ oldat maradt a tartályban.`,
  },

  // ── Tipikus hibák (4 db) ──────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A 100-as és 1000-es váltószámnál egyetlen nullát ad hozzá',
    levels: HATODIK,
    wrong: `„$2\\text{ dm}^2\\; 5\\text{ cm}^2 = 25\\text{ cm}^2$, és $1\\text{ m}^3 = 100\\text{ dm}^3$.”`,
    why: `Területnél minden szomszédos lépés **két** helyiérték ($100$), térfogatnál pedig **három** helyiérték ($1000$)! Ha az $5\\text{ cm}^2$ egyjegyű, egy $0$-t kell írni elé a $\\text{dm}^2$ mögé.`,
    right: `$2\\text{ dm}^2\\; 5\\text{ cm}^2 = \\mathbf{205\\text{ cm}^2}$, és $1\\text{ m}^3 = \\mathbf{1000\\text{ dm}^3}$.`,
  },
  {
    type: 'mistake',
    title: 'A 1 m³-t 100 liternek gondolja',
    levels: HATODIK,
    wrong: `„$1\\text{ m}^3 = 100\\text{ liter}$.”`,
    why: `Mivel $1\\text{ m} = 10\\text{ dm}$, ezért $1\\text{ m}^3 = 10 \\cdot 10 \\cdot 10 = 1000\\text{ dm}^3$. És mivel $1\\text{ dm}^3 = 1\\text{ liter}$, $1\\text{ m}^3$ pontosan **$1000\\text{ liter}$**!`,
    right: `$1\\text{ m}^3 = 1000\\text{ dm}^3 = \\mathbf{1000\\text{ liter}}$ (ami $10\\text{ hl}$).`,
  },
  {
    type: 'mistake',
    title: 'A 1 ha-t 1000 m²-nek írja 10 000 m² helyett',
    levels: NYOLCADIK,
    wrong: `„$1\\text{ ha} = 1000\\text{ m}^2$, mert a hektár nagy egység.”`,
    why: `A hektár egy $100\\text{ m} \\times 100\\text{ m}$-es négyzet területe, és $100 \\cdot 100 = 10\\,000$! A létrán is két $100$-as lépés van a $\\text{ha}$ és az $\\text{m}^2$ között ($\\text{ha} \\to \\text{a} \\to \\text{m}^2$).`,
    right: `$1\\text{ ha} = 100\\text{ a} = \\mathbf{10\\,000\\text{ m}^2}$.`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri az 1 dl-t és az 1 cm³-t',
    levels: NYOLCADIK,
    wrong: `„$5\\text{ dl} = 5\\text{ cm}^3$.”`,
    why: `$1\\text{ cm}^3$ az $1\\text{ milliliter}$ ($\\text{ml}$), nem $1\\text{ deciliter}$! Egy deciliterben $100\\text{ ml}$ van, tehát $100\\text{ cm}^3$.`,
    right: `$5\\text{ dl} = 500\\text{ ml} = \\mathbf{500\\text{ cm}^3}$.`,
  },
  {
    type: 'tip',
    title: '„Számold a kitevőt!” szabály 8. osztályosoknak',
    levels: NYOLCADIK,
    body: `Mindig nézd meg a mértékegység kitevőjét:
- Ha sima egység ($\\text{m} \\to \\text{dm}$): **$1$** nulla ($10$) — tizedesvessző **$1$-et** lép.
- Ha négyzet ($\\text{m}^2 \\to \\text{dm}^2$): **$2$** nulla ($100$) — tizedesvessző **$2$-t** lép.
- Ha köb ($\\text{m}^3 \\to \\text{dm}^3$): **$3$** nulla ($1000$) — tizedesvessző **$3$-at** lép.
*(Kivéve, amikor egy lépésben $1000$ a hosszúság-váltószám, mint $\\text{km} \\to \\text{m}$, ott a területnél $1000^2 = 1\\,000\\,000$, azaz $6$ helyiérték van!)*`,
  },

  // ── Így jöhet a felvételin (MEGLÉVŐK VÁLTOZATLANUL) ───────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Terület- és térfogat-átváltások és akvárium (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `a) Pótold a hiányzó mérőszámokat!
- $5\\text{ m}^2\\; 40\\text{ dm}^2 = \\square\\text{ dm}^2$
- $3\\text{ dm}^3 = \\square\\text{ ml}$
- $70\\,000\\text{ cm}^2 = \\square\\text{ m}^2$
b) Egy téglatest alakú tartályba pontosan $600\\text{ liter}$ víz fér. Mennyi a tartály térfogata köbméterben kifejezve (tört vagy tizedes alakban)? Hány darab $2\\text{ dm}^3$-es kancsóval lehet telehordani a tartályt?`,
    steps: [
      {
        text: `**a)** Átváltások:
- $5\\text{ m}^2\\; 40\\text{ dm}^2 = 500 + 40 = \\mathbf{540\\text{ dm}^2}$
- $3\\text{ dm}^3 = 3000\\text{ cm}^3 = \\mathbf{3000\\text{ ml}}$ (vagy $3\\text{ liter} = 3000\\text{ ml}$)
- $70\\,000\\text{ cm}^2 = 700\\text{ dm}^2 = \\mathbf{7\\text{ m}^2}$`,
      },
      {
        text: `**b)** $600\\text{ liter} = 600\\text{ dm}^3 = \\frac{600}{1000}\\text{ m}^3 = \\mathbf{\\frac{3}{5}\\text{ m}^3}$ (azaz $0{,}6\\text{ m}^3$).
A $2\\text{ dm}^3$-es kancsók száma: $600 : 2 = \\mathbf{300\\text{ kancsó}}$.`,
      },
    ],
    answer: `a) $540\\text{ dm}^2$, $3000\\text{ ml}$, $7\\text{ m}^2$; b) $\\frac{3}{5}\\text{ m}^3$ ($0{,}6\\text{ m}^3$), $300$ kancsó.`,
    scoring: [
      `a) 3 pont: 1-1 pont minden helyes átváltásért.`,
      `b) 3 pont: 2 pont a 600 l = 600 dm³ = 3/5 m³ (0,6 m³) kiszámításáért, 1 pont a 300 kancsóért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Tedd igazzá az egyenlőségeket terület- és térfogat-mértékegységekkel (8. osztály)',
    points: 4,
    levels: NYOLCADIK,
    problem: `Írd a négyzetek helyére a megfelelő számot úgy, hogy az egyenlőségek igazak legyenek!
a) $0{,}35\\text{ ha} + 800\\text{ m}^2 = \\square\\text{ a}$
b) $2\\text{ m}^2 - \\square\\text{ cm}^2 = 165\\text{ dm}^2$
c) $0{,}42\\text{ m}^3 + 80\\text{ l} = \\square\\text{ hl}$
d) $1{,}25\\text{ dm}^3 - 450\\text{ ml} = \\square\\text{ cm}^3$`,
    steps: [
      {
        text: `**a)** $0{,}35\\text{ ha} = 35\\text{ a}$, és $800\\text{ m}^2 = 8\\text{ a}$, így $35 + 8 = \\mathbf{43\\text{ a}}$.`,
      },
      {
        text: `**b)** $2\\text{ m}^2 = 200\\text{ dm}^2$, a hiányzó rész: $200 - 165 = 35\\text{ dm}^2 = \\mathbf{3500\\text{ cm}^2}$.`,
      },
      {
        text: `**c)** $0{,}42\\text{ m}^3 = 420\\text{ dm}^3 = 420\\text{ l}$. Összesen: $420 + 80 = 500\\text{ l} = \\mathbf{5\\text{ hl}}$.`,
      },
      {
        text: `**d)** $1{,}25\\text{ dm}^3 = 1250\\text{ cm}^3$, és $450\\text{ ml} = 450\\text{ cm}^3$. Különbség: $1250 - 450 = \\mathbf{800\\text{ cm}^3}$.`,
      },
    ],
    answer: `a) $43$; b) $3500$; c) $5$; d) $800$.`,
    scoring: [
      `a) 1 pont: a 43 megadásáért.`,
      `b) 1 pont: a 3500 megadásáért.`,
      `c) 1 pont: az 5 megadásáért.`,
      `d) 1 pont: a 800 megadásáért.`,
    ],
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni a 100-as és 1000-es váltószámok vizuális magyarázatát? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni az ár, a hektár és az űrtartalommal való kapcsolatok összefoglalóját? Kattints vissza a Tananyag fülre!`,
  },
];
