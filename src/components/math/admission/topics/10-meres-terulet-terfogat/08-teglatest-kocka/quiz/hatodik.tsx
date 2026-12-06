import type { PracticeQuizSet } from '../../../../types';
import {
  CuboidDimensionsFigure,
  CuboidSurfacePairsFigure,
  GluedCubeCompositeFigure,
} from '../figures';

/**
 * 10.8 Téglatest és kocka felszíne és térfogata – 6. osztályos kvíz ('6-osztaly').
 */
export const teglatestQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'teg6-e-1',
      question: `Mekkora egy $5\\text{ cm}$ élű kocka **felszíne**?`,
      options: ['$25\\text{ cm}^2$', '$100\\text{ cm}^2$', '$125\\text{ cm}^2$', '$150\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation: `A kocka felszíne $A = 6 \\cdot a^2 = 6 \\cdot 5^2 = 6 \\cdot 25 = \\mathbf{150\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kocka felszíne',
      figure: (
        <CuboidDimensionsFigure
          mode="cube"
          cubeEdgeLabel="a = 5 cm"
          title="5 cm élű kocka"
          footer="Egy négyzetlap területe 5 · 5 cm²."
          maxWidth={340}
        />
      ),
    },
    {
      id: 'teg6-e-2',
      question: `Mekkora egy $5\\text{ cm}$ élű kocka **térfogata**?`,
      options: ['$15\\text{ cm}^3$', '$25\\text{ cm}^3$', '$125\\text{ cm}^3$', '$150\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `A kocka térfogata $V = a^3 = 5 \\cdot 5 \\cdot 5 = \\mathbf{125\\text{ cm}^3}$.`,
      questionTypeBadge: 'Kocka térfogata',
    },
    {
      id: 'teg6-e-3',
      question: `Mekkora egy $6\\text{ cm}$, $4\\text{ cm}$ és $2\\text{ cm}$ élű téglatest **térfogata**?`,
      options: ['$12\\text{ cm}^3$', '$24\\text{ cm}^3$', '$48\\text{ cm}^3$', '$88\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `A téglatest térfogata $V = a \\cdot b \\cdot c = 6 \\cdot 4 \\cdot 2 = \\mathbf{48\\text{ cm}^3}$.`,
      questionTypeBadge: 'Téglatest térfogata',
      figure: (
        <CuboidDimensionsFigure
          mode="cuboid"
          aLabel="a = 6 cm"
          bLabel="b = 4 cm"
          cLabel="c = 2 cm"
          title="6 cm × 4 cm × 2 cm-es téglatest"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'teg6-e-4',
      question: `Mekkora a $5\\text{ cm}$, $3\\text{ cm}$ és $2\\text{ cm}$ élű téglatest **felszíne**?`,
      options: ['$30\\text{ cm}^2$', '$31\\text{ cm}^2$', '$62\\text{ cm}^2$', '$90\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A felszín $A = 2 \\cdot (ab + ac + bc) = 2 \\cdot (5\\cdot 3 + 5\\cdot 2 + 3\\cdot 2) = 2 \\cdot (15 + 10 + 6) = 2 \\cdot 31 = \\mathbf{62\\text{ cm}^2}$.`,
      questionTypeBadge: 'Téglatest felszíne',
      figure: (
        <CuboidSurfacePairsFigure
          aLabel="a = 5 cm"
          bLabel="b = 3 cm"
          cLabel="c = 2 cm"
          title="A téglatest hálója a három különböző lappárral"
          footer="Számold ki a három pár területét és add össze őket!"
          maxWidth={420}
        />
      ),
    },
    {
      id: 'teg6-e-5',
      question: `Egy téglatest térfogata $80\\text{ cm}^3$, alapélei $a = 5\\text{ cm}$ és $b = 4\\text{ cm}$. Mekkora a magassága ($c$)?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $V = a \\cdot b \\cdot c$, ezért $80 = 5 \\cdot 4 \\cdot c = 20c \\implies c = 80 : 20 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Hiányzó él',
    },
    {
      id: 'teg6-e-6',
      question: `Egy kocka egyik lapjának a területe $36\\text{ cm}^2$. Mekkora a kocka **teljes felszíne**?`,
      options: ['$72\\text{ cm}^2$', '$144\\text{ cm}^2$', '$216\\text{ cm}^2$', '$360\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A kockának $6$ egybevágó lapja van, így a felszíne $6 \\cdot 36 = \\mathbf{216\\text{ cm}^2}$.`,
      questionTypeBadge: 'Felszín lapból',
    },
    {
      id: 'teg6-e-7',
      question: `Hány **liter** víz fér egy $5\\text{ dm}$ hosszú, $3\\text{ dm}$ széles és $2\\text{ dm}$ magas téglatest alakú tartályba?`,
      options: ['$10\\text{ liter}$', '$20\\text{ liter}$', '$30\\text{ liter}$', '$62\\text{ liter}$'],
      correctAnswer: 2,
      explanation: `A tartály térfogata $V = 5 \\cdot 3 \\cdot 2 = 30\\text{ dm}^3$. Mivel $1\\text{ dm}^3 = 1\\text{ liter}$, pontosan **$30\\text{ liter}$** víz fér bele.`,
      questionTypeBadge: 'Űrtartalom',
    },
    {
      id: 'teg6-e-8',
      question: `Egy **felül nyitott** kocka alakú doboznak (nincs teteje!) $10\\text{ cm}$ hosszúak az élei. Hány $\\text{cm}^2$ a külső felszíne?`,
      options: ['$400\\text{ cm}^2$', '$500\\text{ cm}^2$', '$600\\text{ cm}^2$', '$1000\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Mivel a kocka felül nyitott, csak **$5$** négyzetlap határolja. Egy lap területe $10^2 = 100\\text{ cm}^2$, így a felszín $5 \\cdot 100 = \\mathbf{500\\text{ cm}^2}$.`,
      questionTypeBadge: 'Nyitott doboz',
    },
    {
      id: 'teg6-e-9',
      question: `Egy kocka felszíne $54\\text{ cm}^2$. Mekkora egyetlen élének a hossza?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$', '$27\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Egy lap területe $54 : 6 = 9\\text{ cm}^2$. Mivel $3 \\cdot 3 = 9$, a kocka éle **$3\\text{ cm}$**.`,
      questionTypeBadge: 'Él felszínből',
    },
    {
      id: 'teg6-e-10',
      question: `Mekkora annak a téglatestnek az éleinek összege, amelynek három különböző éle $7\\text{ cm}$, $5\\text{ cm}$ és $4\\text{ cm}$?`,
      options: ['$16\\text{ cm}$', '$32\\text{ cm}$', '$48\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 3,
      explanation: `A téglatest éleinek összege: $4 \\cdot (a + b + c) = 4 \\cdot (7 + 5 + 4) = 4 \\cdot 16 = \\mathbf{64\\text{ cm}}$.`,
      questionTypeBadge: 'Élek összege',
    },
  ],
  medium: [
    {
      id: 'teg6-m-1',
      question: `Egy **felül nyitott** téglatest alakú üvegakvárium alapélei $a = 6\\text{ dm}$ és $b = 4\\text{ dm}$, magassága $c = 3\\text{ dm}$. Hány $\\text{dm}^2$ üveg kellett az elkészítéséhez?`,
      options: ['$72\\text{ dm}^2$', '$84\\text{ dm}^2$', '$96\\text{ dm}^2$', '$108\\text{ dm}^2$'],
      correctAnswer: 1,
      explanation: `A nyitott akváriumnak $1$ alsó alaplapja ($6 \\cdot 4 = 24\\text{ dm}^2$) és $4$ oldallapja van ($2 \\cdot 6 \\cdot 3 + 2 \\cdot 4 \\cdot 3 = 36 + 24 = 60\\text{ dm}^2$). Összesen $24 + 60 = \\mathbf{84\\text{ dm}^2}$.`,
      questionTypeBadge: 'Nyitott akvárium',
      figure: (
        <CuboidSurfacePairsFigure
          aLabel="a = 6 dm"
          bLabel="b = 4 dm"
          cLabel="c = 3 dm"
          openTop
          title="Felül nyitott üvegakvárium"
          footer="Figyelj arra, hogy a felső lap hiányzik!"
          maxWidth={420}
        />
      ),
    },
    {
      id: 'teg6-m-2',
      question: `Egy téglatest térfogata $240\\text{ cm}^3$. Az egyik éle $1\\text{ dm}$, a másik éle $6\\text{ cm}$. Mekkora a harmadik éle?`,
      options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$10\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Először váltsuk át az $1\\text{ dm}$-t centiméterbe: $1\\text{ dm} = 10\\text{ cm}$. Ezután $240 = 10 \\cdot 6 \\cdot c = 60c \\implies c = 240 : 60 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Mértékegységes él',
    },
    {
      id: 'teg6-m-3',
      question: `Egy kocka térfogata $64\\text{ cm}^3$. Mekkora ennek a kockának a **felszíne**?`,
      options: ['$24\\text{ cm}^2$', '$64\\text{ cm}^2$', '$96\\text{ cm}^2$', '$128\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Mivel $4^3 = 4 \\cdot 4 \\cdot 4 = 64$, a kocka éle $a = 4\\text{ cm}$. A felszíne: $A = 6 \\cdot 4^2 = 6 \\cdot 16 = \\mathbf{96\\text{ cm}^2}$.`,
      questionTypeBadge: 'Felszín térfogatból',
    },
    {
      id: 'teg6-m-4',
      question: `Három darab $3\\text{ cm}$ élű kockát egymás mellé egy sorba ragasztottunk (egy $9 \\times 3 \\times 3\\text{ cm}$-es téglatestet kapunk). Mekkora a keletkezett téglatest **felszíne**?`,
      options: ['$108\\text{ cm}^2$', '$126\\text{ cm}^2$', '$144\\text{ cm}^2$', '$162\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A $9 \\times 3 \\times 3\\text{ cm}$-es téglatest felszíne:
$$A = 2 \\cdot (9 \\cdot 3 + 9 \\cdot 3 + 3 \\cdot 3) = 2 \\cdot (27 + 27 + 9) = 2 \\cdot 63 = \\mathbf{126\\text{ cm}^2}.$$`,
      questionTypeBadge: 'Összerakott kockák',
    },
    {
      id: 'teg6-m-5',
      question: `Egy $8\\text{ dm}$ hosszú, $5\\text{ dm}$ széles és $4\\text{ dm}$ magas akváriumba $120\\text{ liter}$ vizet öntünk. **Hány deciméter** magasan áll benne a víz?`,
      options: ['$2\\text{ dm}$', '$2{,}5\\text{ dm}$', '$3\\text{ dm}$', '$4\\text{ dm}$'],
      correctAnswer: 2,
      explanation: `Az alapterület $8 \\cdot 5 = 40\\text{ dm}^2$. A $120\\text{ liter} = 120\\text{ dm}^3$ víz magassága: $h = 120 : 40 = \\mathbf{3\\text{ dm}}$ (és mivel $3 < 4$, nem folyik ki).`,
      questionTypeBadge: 'Vízszint akváriumban',
    },
    {
      id: 'teg6-m-6',
      question: `Egy téglatest egyik lapjának kerülete $20\\text{ cm}$, egy másik lapjának kerülete $16\\text{ cm}$, és a közös élük $6\\text{ cm}$. Mekkora a téglatest **térfogata**?`,
      options: ['$48\\text{ cm}^3$', '$60\\text{ cm}^3$', '$72\\text{ cm}^3$', '$96\\text{ cm}^3$'],
      correctAnswer: 0,
      explanation: `A közös él $a = 6\\text{ cm}$.
- Az első lapon $2(a + b) = 20 \\implies 6 + b = 10 \\implies b = 4\\text{ cm}$.
- A második lapon $2(a + c) = 16 \\implies 6 + c = 8 \\implies c = 2\\text{ cm}$.
A térfogat: $V = 6 \\cdot 4 \\cdot 2 = \\mathbf{48\\text{ cm}^3}$.`,
      questionTypeBadge: 'Lapkerületből térfogat',
    },
    {
      id: 'teg6-m-7',
      question: `Két teljesen egyforma $4 \\times 3 \\times 2\\text{ cm}$-es téglatestet összeragasztunk a $3 \\times 2\\text{ cm}$-es oldallapjaik mentén (így egy $8 \\times 3 \\times 2\\text{ cm}$-es hosszú téglatestet kapunk). Mekkora a térfogata és a felszíne?`,
      options: [
        '$V = 48\\text{ cm}^3$, $A = 92\\text{ cm}^2$',
        '$V = 48\\text{ cm}^3$, $A = 104\\text{ cm}^2$',
        '$V = 24\\text{ cm}^3$, $A = 92\\text{ cm}^2$',
        '$V = 48\\text{ cm}^3$, $A = 98\\text{ cm}^2$',
      ],
      correctAnswer: 0,
      explanation: `Az új téglatest méretei $8\\text{ cm} \\times 3\\text{ cm} \\times 2\\text{ cm}$:
- $V = 8 \\cdot 3 \\cdot 2 = \\mathbf{48\\text{ cm}^3}$.
- $A = 2 \\cdot (8 \\cdot 3 + 8 \\cdot 2 + 3 \\cdot 2) = 2 \\cdot (24 + 16 + 6) = 2 \\cdot 46 = \\mathbf{92\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összetett téglatest',
    },
    {
      id: 'teg6-m-8',
      question: `Egy szoba $5\\text{ m}$ hosszú, $4\\text{ m}$ széles és $3\\text{ m}$ magas. Ki akarjuk festeni a $4$ oldalfalát és a mennyezetét (a padlót nem!), az ajtó és az ablakok összesen $6\\text{ m}^2$-t tesznek ki. Hány $\\text{m}^2$ felületet kell kifesteni?`,
      options: ['$54\\text{ m}^2$', '$68\\text{ m}^2$', '$74\\text{ m}^2$', '$88\\text{ m}^2$'],
      correctAnswer: 1,
      explanation: `A $4$ oldalfal területe $2 \\cdot (5 \\cdot 3 + 4 \\cdot 3) = 2 \\cdot (15 + 12) = 54\\text{ m}^2$. A mennyezet $5 \\cdot 4 = 20\\text{ m}^2$. Összesen $54 + 20 = 74\\text{ m}^2$, amiből levonjuk a $6\\text{ m}^2$-nyi nyílászárót: $74 - 6 = \\mathbf{68\\text{ m}^2}$.`,
      questionTypeBadge: 'Szobafestés',
    },
    {
      id: 'teg6-m-9',
      question: `Egy téglatest összes élének hossza $72\\text{ cm}$. Két éle $8\\text{ cm}$ és $6\\text{ cm}$. Mekkora a harmadik éle?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Mivel $4 \\cdot (a + b + c) = 72$, egy csúcsból kiinduló három él összege $72 : 4 = 18\\text{ cm}$. Ebből a harmadik él: $18 - 8 - 6 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Él élösszegből',
    },
    {
      id: 'teg6-m-10',
      question: `Négy egybevágó, $2\\text{ cm}$ élű kiskockából egy $4\\text{ cm} \\times 4\\text{ cm} \\times 2\\text{ cm}$-es téglatestet raktunk össze. Hány $\\text{cm}^3$ ennek a téglatestnek a térfogata?`,
      options: ['$16\\text{ cm}^3$', '$24\\text{ cm}^3$', '$32\\text{ cm}^3$', '$64\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Egy $2\\text{ cm}$-es kocka térfogata $2^3 = 8\\text{ cm}^3$. Négy darab együtt $4 \\cdot 8 = \\mathbf{32\\text{ cm}^3}$ (ellenőrzés: $4 \\cdot 4 \\cdot 2 = 32\\text{ cm}^3$).`,
      questionTypeBadge: 'Összerakott kockák',
    },
  ],
  hard: [
    {
      id: 'teg6-h-1',
      question: `Az alábbi építményt $4$ darab $2\\text{ cm}$ élű egybevágó kiskockából ragasztottuk össze ($3$ kocka az alsó L-alakú rétegben, $1$ pedig az egyik sarok tetején). Hány $\\text{cm}^2$ az építmény **teljes felszíne** (az alját is beleszámítva)?`,
      options: ['$64\\text{ cm}^2$', '$72\\text{ cm}^2$', '$80\\text{ cm}^2$', '$96\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A $4$ kockának külön-külön $4 \\cdot 6 = 24$ kis négyzetlapja lenne. A $3$ alsó kocka között $2$ ragasztás van, a felső és az alatta lévő között még $1$ ragasztás, azaz összesen $3$ ragasztás. Minden ragasztás $2$ lapot takar el, így $24 - 2 \\cdot 3 = 18$ külső négyzetlap marad. Egy kis négyzet területe $2^2 = 4\\text{ cm}^2$, tehát $A = 18 \\cdot 4 = \\mathbf{72\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összerakott kockák felszíne',
      figure: (
        <GluedCubeCompositeFigure
          heights={[
            [2, 1],
            [1, 0],
          ]}
          cubeEdgeLabel="2 cm"
          title="Négy 2 cm élű kiskockából épített test"
          footer="Számold meg a külső négyzetlapokat minden irányból!"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'teg6-h-2',
      question: `Egy téglatest három különböző lapjának területe $12\\text{ cm}^2$, $15\\text{ cm}^2$ és $20\\text{ cm}^2$. Mekkora a téglatest **térfogata**?`,
      options: ['$47\\text{ cm}^3$', '$60\\text{ cm}^3$', '$94\\text{ cm}^3$', '$120\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `A három lapterület $ab = 12$, $bc = 15$, $ac = 20$. Keressük a három egész élt: $a = 4\\text{ cm}$, $b = 3\\text{ cm}$, $c = 5\\text{ cm}$ (ellenőrzés: $4\\cdot 3 = 12$, $3\\cdot 5 = 15$, $4\\cdot 5 = 20$). Tehát a térfogat: $V = 4 \\cdot 3 \\cdot 5 = \\mathbf{60\\text{ cm}^3}$.`,
      questionTypeBadge: 'Lapterületekből térfogat',
    },
    {
      id: 'teg6-h-3',
      question: `Egy $6\\text{ dm}$ élű kocka alakú tartály **kétharmadáig** van vízzel. Ezt a vizet áttöltjük egy $9\\text{ dm}$ hosszú és $4\\text{ dm}$ széles (kellően magas) téglatest alakú tartályba. Milyen magasan áll majd benne a víz?`,
      options: ['$3\\text{ dm}$', '$4\\text{ dm}$', '$5\\text{ dm}$', '$6\\text{ dm}$'],
      correctAnswer: 1,
      explanation: `A $6\\text{ dm}$ élű kocka teljes térfogata $6^3 = 216\\text{ dm}^3$. Ennek kétharmada: $\\frac{2}{3} \\cdot 216 = 144\\text{ dm}^3$. Az új tartály alapterülete $9 \\cdot 4 = 36\\text{ dm}^2$, így a vízmagasság $144 : 36 = \\mathbf{4\\text{ dm}}$.`,
      questionTypeBadge: 'Átöntés',
    },
    {
      id: 'teg6-h-4',
      question: `Egy téglatest alapja négyzet, oldalai $a = 4\\text{ cm}$ és $b = 4\\text{ cm}$. A téglatest teljes felszíne $112\\text{ cm}^2$. Mekkora a téglatest **térfogata**?`,
      options: ['$64\\text{ cm}^3$', '$80\\text{ cm}^3$', '$96\\text{ cm}^3$', '$112\\text{ cm}^3$'],
      correctAnswer: 1,
      explanation: `A két négyzet alaplap területe együtt $2 \\cdot (4 \\cdot 4) = 32\\text{ cm}^2$. A $4$ egyforma oldallapra $112 - 32 = 80\\text{ cm}^2$ jut, így egy oldallap területe $80 : 4 = 20\\text{ cm}^2$. Ebből a magasság $c = 20 : 4 = 5\\text{ cm}$. A térfogat: $V = 4 \\cdot 4 \\cdot 5 = \\mathbf{80\\text{ cm}^3}$.`,
      questionTypeBadge: 'Felszínből térfogat',
    },
    {
      id: 'teg6-h-5',
      question: `Egy $12\\text{ cm} \\times 9\\text{ cm} \\times 6\\text{ cm}$-es tömör téglatestből hány darab **$3\\text{ cm}$ élű** kiskockát lehet kivágni, és mennyi lesz a kivágott kiskockák **együttes felszíne**?`,
      options: [
        '$24$ kiskocka, együttes felszín $1296\\text{ cm}^2$',
        '$24$ kiskocka, együttes felszín $648\\text{ cm}^2$',
        '$18$ kiskocka, együttes felszín $972\\text{ cm}^2$',
        '$12$ kiskocka, együttes felszín $648\\text{ cm}^2$',
      ],
      correctAnswer: 0,
      explanation: `Az egyes élek mentén $12:3 = 4$, $9:3 = 3$, $6:3 = 2$ kocka fér ki, tehát $4 \\cdot 3 \\cdot 2 = 24$ darab $3\\text{ cm}$-es kockát kapunk. Egy $3\\text{ cm}$-es kocka felszíne $6 \\cdot 3^2 = 54\\text{ cm}^2$, így a $24$ kocka együttes felszíne $24 \\cdot 54 = \\mathbf{1296\\text{ cm}^2}$.`,
      questionTypeBadge: 'Feldarabolás felszíne',
    },
    {
      id: 'teg6-h-6',
      question: `Ha egy téglatest mindhárom élét a **kétszeresére** növeljük, hányszorosára nő a **térfogata**?`,
      options: ['$2$-szeresére', '$4$-szeresére', '$6$-szorosára', '$8$-szorosára'],
      correctAnswer: 3,
      explanation: `Ha $a, b, c$ helyett $2a, 2b, 2c$ az élek hossza, akkor az új térfogat $(2a)\\cdot(2b)\\cdot(2c) = 8 \\cdot abc$, tehát a **$8$-szorosára** nő.`,
      questionTypeBadge: 'Élek duplázása',
    },
    {
      id: 'teg6-h-7',
      question: `Egy lépcsős testet két téglatest összeragasztásával készítettünk: az alsó téglatest $10\\text{ cm} \\times 5\\text{ cm} \\times 3\\text{ cm}$-es, a tetejére balra ráhelyezett felső téglatest pedig $4\\text{ cm} \\times 5\\text{ cm} \\times 3\\text{ cm}$-es (a $4 \\times 5$-ös lapján fekszik az alsón). Mekkora a lépcsős test **térfogata**?`,
      options: ['$150\\text{ cm}^3$', '$180\\text{ cm}^3$', '$210\\text{ cm}^3$', '$240\\text{ cm}^3$'],
      correctAnswer: 2,
      explanation: `Az alsó téglatest térfogata $10 \\cdot 5 \\cdot 3 = 150\\text{ cm}^3$, a felsőé $4 \\cdot 5 \\cdot 3 = 60\\text{ cm}^3$. Együtt: $150 + 60 = \\mathbf{210\\text{ cm}^3}$.`,
      questionTypeBadge: 'Lépcsős test térfogata',
    },
    {
      id: 'teg6-h-8',
      question: `Mennyi annak a lépcsős testnek a **felszíne**, amely egy $10\\text{ cm} \\times 5\\text{ cm} \\times 3\\text{ cm}$-es alsó téglatestből és a tetejére balra ráhelyezett $4\\text{ cm} \\times 5\\text{ cm} \\times 3\\text{ cm}$-es felső téglatestből áll (a $4 \\times 5$-ös lapjuk mentén összeragasztva)?`,
      options: ['$244\\text{ cm}^2$', '$254\\text{ cm}^2$', '$264\\text{ cm}^2$', '$284\\text{ cm}^2$'],
      correctAnswer: 0,
      explanation: `Számoljuk ki külön-külön a két téglatest felszínét, majd vonjuk le a két összeragasztott $4 \\times 5 = 20\\text{ cm}^2$-es lapot!
- Alsó téglatest: $2 \\cdot (10\\cdot 5 + 10\\cdot 3 + 5\\cdot 3) = 2 \\cdot (50 + 30 + 15) = 190\\text{ cm}^2$.
- Felső téglatest: $2 \\cdot (4\\cdot 5 + 4\\cdot 3 + 5\\cdot 3) = 2 \\cdot (20 + 12 + 15) = 94\\text{ cm}^2$.
- Összeg minusz a két ragasztott lap: $190 + 94 - 2 \\cdot 20 = 284 - 40 = \\mathbf{244\\text{ cm}^2}$.`,
      questionTypeBadge: 'Lépcsős test felszíne',
    },
    {
      id: 'teg6-h-9',
      question: `Egy téglatest egyik lapjának területe $30\\text{ cm}^2$, az élei egész centiméterek, és a térfogata $120\\text{ cm}^3$. Ha a téglatest egyik éle sem $1\\text{ cm}$, mekkora lehet az adott laphoz tartozó **magasság**?`,
      options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$6\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $V = T_{\\text{alap}} \\cdot m$, ezért $120 = 30 \\cdot m \\implies m = 120 : 30 = \\mathbf{4\\text{ cm}}$ (a $30\\text{ cm}^2$-es alaplap oldalai például $5\\text{ cm}$ és $6\\text{ cm}$ lehetnek).`,
      questionTypeBadge: 'Visszaszámolás',
    },
    {
      id: 'teg6-h-10',
      question: `Egy fedél nélküli, $1\\text{ cm}$ falvastagságú fa doboz **külső** méretei $12\\text{ cm} \\times 10\\text{ cm} \\times 8\\text{ cm}$. Hány $\\text{cm}^3$ víz fér ebbe a dobozba (figyelem a falvastagságra és arra, hogy felül nyitott!)?`,
      options: ['$560\\text{ cm}^3$', '$640\\text{ cm}^3$', '$720\\text{ cm}^3$', '$960\\text{ cm}^3$'],
      correctAnswer: 0,
      explanation: `Mivel a falvastagság $1\\text{ cm}$, a belső hossz és szélesség mindkét oldalon $1$-$1\\text{ cm}$-rel rövidebb ($12 - 2 = 10\\text{ cm}$ és $10 - 2 = 8\\text{ cm}$). A doboz **felül nyitott**, így csak alul van $1\\text{ cm}$-es fenéklapja ($8 - 1 = 7\\text{ cm}$ belső magasság!). Belső térfogat: $10 \\cdot 8 \\cdot 7 = \\mathbf{560\\text{ cm}^3}$.`,
      questionTypeBadge: 'Falvastagságos doboz',
    },
  ],
  cheatSheets: [
    {
      title: 'Kocka és téglatest képletei',
      items: [
        '**Kocka:** $A = 6a^2$, $V = a^3$, élek összege $= 12a$.',
        '**Téglatest:** $A = 2(ab + ac + bc)$, $V = a \\cdot b \\cdot c$, élek összege $= 4(a + b + c)$.',
        '**Űrtartalom:** $1\\text{ dm}^3 = 1\\text{ liter}$, $1\\text{ m}^3 = 1000\\text{ liter}$.',
      ],
    },
    {
      title: 'Gyakori feladattípusok',
      items: [
        '**Nyitott doboz / akvárium:** csak $5$ lap van ($A = ab + 2ac + 2bc$)!',
        '**Hiányzó él:** $c = \\dfrac{V}{a \\cdot b}$, illetve élösszegből $a + b + c = \\dfrac{\\text{élösszeg}}{4}$.',
        '**Mértékegység:** szorzás előtt mindig válts át mindent azonos egységre!',
      ],
    },
    {
      title: 'Összerakott téglatestek',
      items: [
        '**Térfogat:** $V = V_1 + V_2$.',
        '**Felszín:** $A = A_1 + A_2 - 2 \\cdot T_{\\text{ragasztott}}$ (mert a ragasztott lap mindkét testből eltűnik!).',
      ],
    },
  ],
};
