import type { PracticeQuizSet } from '../../../../types';
import { DiscountTagCard, PriceChangeBar } from '../figures';

/**
 * 5.5 Százalékos változás – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Témakörök: egylépéses áremelés és leértékelés, a változás összege vs. új ár, százalékos változás meghatározása
 * (az eredeti ár a 100%), visszaszámolás az eredeti árra következtetéssel.
 */
export const valtozasQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'szvalt6-e-1',
      question: `Egy $5000\\text{ Ft}$-os pólóra $20\\%$ kedvezmény jár. Hány forint a **kedvezmény**?`,
      options: ['$500\\text{ Ft}$', '$1000\\text{ Ft}$', '$4000\\text{ Ft}$', '$2000\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A kedvezmény az eredeti ár $20\\%$-a (ötödrésze): $5000 : 5 = 1000\\text{ Ft}$. (A $4000\\text{ Ft}$ már az akciós ár lenne.)`,
      questionTypeBadge: 'Kedvezmény összege',
    },
    {
      id: 'szvalt6-e-2',
      question: `Az árcédulán látható $5000\\text{ Ft}$-os pólóra $20\\%$ kedvezmény jár. Mennyibe kerül a póló **akciósan**?`,
      options: ['$1000\\text{ Ft}$', '$3500\\text{ Ft}$', '$4000\\text{ Ft}$', '$4800\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A $20\\%$ kedvezmény $1000\\text{ Ft}$, ezt levonjuk az eredeti árból: $5000 - 1000 = 4000\\text{ Ft}$ (az eredeti ár $80\\%$-a).`,
      questionTypeBadge: 'Akciós ár',
      figure: (
        <DiscountTagCard
          itemName="Póló"
          originalPrice="5 000 Ft"
          changeLabel="−20%"
          finalPrice="?"
          mode="discount"
          hideUnknown="final"
        />
      ),
    },
    {
      id: 'szvalt6-e-3',
      question: `Ha egy fizetés $10\\%$-kal nő, akkor az új fizetés hány százaléka lesz az eredetinek?`,
      options: ['$10\\%$', '$90\\%$', '$101\\%$', '$110\\%$'],
      correctAnswer: 3,
      explanation: `Az eredeti fizetés a $100\\%$, ehhez adódik hozzá a $10\\%$-os emelés: $100\\% + 10\\% = 110\\%$.`,
      questionTypeBadge: 'Új százalékérték',
    },
    {
      id: 'szvalt6-e-4',
      question: `Egy $4000\\text{ Ft}$-os társasjátékra $25\\%$ kedvezmény van. Mennyi az **akciós ár**?`,
      options: ['$3000\\text{ Ft}$', '$1000\\text{ Ft}$', '$3500\\text{ Ft}$', '$3750\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `A $25\\%$ kedvezmény a negyede: $4000 : 4 = 1000\\text{ Ft}$. Az akciós ár: $4000 - 1000 = 3000\\text{ Ft}$ ($75\\%$).`,
      questionTypeBadge: 'Akciós ár',
    },
    {
      id: 'szvalt6-e-5',
      question: `Egy $2000\\text{ Ft}$-os mozijegy ára $10\\%$-kal emelkedik. Mennyibe kerül a jegy az emelés után?`,
      options: ['$2100\\text{ Ft}$', '$2200\\text{ Ft}$', '$2020\\text{ Ft}$', '$1800\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $2000\\text{ Ft}$ $10\\%$-a $200\\text{ Ft}$, így az új jegyár $2000 + 200 = 2200\\text{ Ft}$.`,
      questionTypeBadge: 'Áremelés',
    },
    {
      id: 'szvalt6-e-6',
      question: `Egy cipő árát $30\\%$-kal csökkentik. Az akciós ár az eredeti árnak hány százaléka?`,
      options: ['$30\\%$', '$130\\%$', '$70\\%$', '$60\\%$'],
      correctAnswer: 2,
      explanation: `Az eredeti $100\\%$-ból levonunk $30\\%$-ot: $100\\% - 30\\% = 70\\%$.`,
      questionTypeBadge: 'Új százalékérték',
    },
    {
      id: 'szvalt6-e-7',
      question: `Egy bankszámlára $100\\,000\\text{ Ft}$-ot teszünk be évi $5\\%$-os kamatra. Mennyi pénzünk lesz $1$ év múlva?`,
      options: ['$105\\,000\\text{ Ft}$', '$110\\,000\\text{ Ft}$', '$100\\,500\\text{ Ft}$', '$150\\,000\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `A $100\\,000\\text{ Ft}$ $1\\%$-a $1000\\text{ Ft}$, így az $5\\%$ kamat $5000\\text{ Ft}$. Egy év múlva $100\\,000 + 5000 = 105\\,000\\text{ Ft}$-unk lesz.`,
      questionTypeBadge: 'Kamat',
    },
    {
      id: 'szvalt6-e-8',
      question: `Egy $8000\\text{ Ft}$-os nadrágot $50\\%$-kal leáraznak. Mennyibe kerül most a nadrág?`,
      options: ['$2000\\text{ Ft}$', '$6000\\text{ Ft}$', '$4500\\text{ Ft}$', '$4000\\text{ Ft}$'],
      correctAnswer: 3,
      explanation: `Az $50\\%$ pontosan a fele: $8000 : 2 = 4000\\text{ Ft}$.`,
      questionTypeBadge: 'Akciós ár',
    },
    {
      id: 'szvalt6-e-9',
      question: `Egy $6000\\text{ Ft}$-os iskolatáskára $15\\%$ kedvezmény jár. Hány forintot takarítunk meg a kedvezménnyel?`,
      options: ['$600\\text{ Ft}$', '$5100\\text{ Ft}$', '$900\\text{ Ft}$', '$1500\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A $6000\\text{ Ft}$ $10\\%$-a $600\\text{ Ft}$, az $5\\%$-a $300\\text{ Ft}$. A $15\\%$ kedvezmény összege tehát $600 + 300 = 900\\text{ Ft}$.`,
      questionTypeBadge: 'Kedvezmény összege',
    },
    {
      id: 'szvalt6-e-10',
      question: `Az ábrán egy $10\\,000\\text{ Ft}$-os termék $20\\%$-os leértékelése látható. Mennyi az új (akciós) ár?`,
      options: ['$2000\\text{ Ft}$', '$8000\\text{ Ft}$', '$9000\\text{ Ft}$', '$7500\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $10\\,000\\text{ Ft}$ $20\\%$-a $2000\\text{ Ft}$, így az új ár $10\\,000 - 2000 = 8000\\text{ Ft}$.`,
      questionTypeBadge: 'Ábra leolvasása',
      figure: (
        <PriceChangeBar
          direction="decrease"
          percent={20}
          originalLabel="10 000 Ft"
          newLabel="?"
          diffLabel="?"
          hideUnknown="new"
        />
      ),
    },
  ],
  medium: [
    {
      id: 'szvalt6-m-1',
      question: `Egy kabát árát $12\\,000\\text{ Ft}$-ról $15\\,000\\text{ Ft}$-ra emelték. Hány százalékos volt az áremelés?`,
      options: ['$20\\%$', '$25\\%$', '$30\\%$', '$15\\%$'],
      correctAnswer: 1,
      explanation: `Az emelés $15\\,000 - 12\\,000 = 3000\\text{ Ft}$. Mindig az eredeti ár ($12\\,000\\text{ Ft}$) a $100\\%$: $\\frac{3000}{12\\,000} = \\frac{1}{4} = 25\\%$.`,
      questionTypeBadge: 'Százalékos emelés',
      figure: (
        <PriceChangeBar
          direction="increase"
          percent={25}
          originalLabel="12 000 Ft"
          newLabel="15 000 Ft"
          diffLabel="+3 000 Ft"
          hideUnknown="percent"
          title="Kabát áremelése: az eredeti ár a 100%"
        />
      ),
    },
    {
      id: 'szvalt6-m-2',
      question: `Egy könyv ára $4000\\text{ Ft}$-ról $3200\\text{ Ft}$-ra csökkent. Hány százalékos volt a leértékelés?`,
      options: ['$20\\%$', '$25\\%$', '$15\\%$', '$80\\%$'],
      correctAnswer: 0,
      explanation: `A csökkenés $4000 - 3200 = 800\\text{ Ft}$. Az eredeti árhoz viszonyítva: $\\frac{800}{4000} = \\frac{1}{5} = 20\\%$.`,
      questionTypeBadge: 'Százalékos csökkenés',
    },
    {
      id: 'szvalt6-m-3',
      question: `Egy pár cipő ára $20\\%$-os leértékelés után $8000\\text{ Ft}$. Mennyi volt a cipő **eredeti ára**?`,
      options: ['$9600\\text{ Ft}$', '$12\\,000\\text{ Ft}$', '$10\\,000\\text{ Ft}$', '$8400\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A $8000\\text{ Ft}$ az eredeti ár $100\\% - 20\\% = 80\\%$-a. Innen $10\\% = 1000\\text{ Ft}$, tehát az eredeti ($100\\%$) ár $10\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás eredetire',
      figure: (
        <DiscountTagCard
          itemName="Sportcipő"
          originalPrice="?"
          changeLabel="−20%"
          finalPrice="8 000 Ft"
          mode="discount"
          hideUnknown="original"
        />
      ),
    },
    {
      id: 'szvalt6-m-4',
      question: `Egy raktárban a krumpli $15\\%$-a megromlott. Ha $510\\text{ kg}$ jó krumpli maradt, hány kilogramm krumpli volt eredetileg?`,
      options: ['$580\\text{ kg}$', '$650\\text{ kg}$', '$700\\text{ kg}$', '$600\\text{ kg}$'],
      correctAnswer: 3,
      explanation: `A jó krumpli az eredeti készlet $100\\% - 15\\% = 85\\%$-a. Ha $85\\% = 510\\text{ kg}$, akkor $1\\% = 510 : 85 = 6\\text{ kg}$, tehát eredetileg $100 \\cdot 6 = 600\\text{ kg}$ volt.`,
      questionTypeBadge: 'Visszaszámolás eredetire',
    },
    {
      id: 'szvalt6-m-5',
      question: `Egy roller $25\\%$-os akcióban $15\\,000\\text{ Ft}$-ba kerül. Mennyi volt az eredeti ára?`,
      options: ['$18\\,750\\text{ Ft}$', '$20\\,000\\text{ Ft}$', '$19\\,000\\text{ Ft}$', '$22\\,500\\text{ Ft}$'],
      correctAnswer: 1,
      explanation: `A $15\\,000\\text{ Ft}$ az eredeti ár $75\\%$-a ($\\frac{3}{4}$ része). Így $\\frac{1}{4}$ rész $= 15\\,000 : 3 = 5000\\text{ Ft}$, az eredeti ár pedig $4 \\cdot 5000 = 20\\,000\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás eredetire',
    },
    {
      id: 'szvalt6-m-6',
      question: `Egy $24\\,000\\text{ Ft}$-os kerékpár ára $15\\%$-kal emelkedett. Mennyi lett az új ára?`,
      options: ['$27\\,600\\text{ Ft}$', '$26\\,400\\text{ Ft}$', '$27\\,000\\text{ Ft}$', '$28\\,000\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `A $24\\,000\\text{ Ft}$ $10\\%$-a $2400\\text{ Ft}$, $5\\%$-a $1200\\text{ Ft}$, tehát a $15\\%$ emelés $3600\\text{ Ft}$. Az új ár $24\\,000 + 3600 = 27\\,600\\text{ Ft}$.`,
      questionTypeBadge: 'Áremelés',
    },
    {
      id: 'szvalt6-m-7',
      question: `Egy $8000\\text{ Ft}$-os pulóver ára $6800\\text{ Ft}$-ra csökkent. Hány százalékos kedvezményt adtak rá?`,
      options: ['$12\\%$', '$20\\%$', '$15\\%$', '$18\\%$'],
      correctAnswer: 2,
      explanation: `A kedvezmény $8000 - 6800 = 1200\\text{ Ft}$. Az eredeti árhoz ($8000\\text{ Ft}$) viszonyítva: $\\frac{1200}{8000} = \\frac{12}{80} = \\frac{3}{20} = 15\\%$.`,
      questionTypeBadge: 'Százalékos csökkenés',
    },
    {
      id: 'szvalt6-m-8',
      question: `Egy koncertjegy ára $10\\%$-os áremelés után $5500\\text{ Ft}$ lett. Mennyi volt a jegy ára az emelés előtt?`,
      options: ['$4950\\text{ Ft}$', '$5050\\text{ Ft}$', '$4500\\text{ Ft}$', '$5000\\text{ Ft}$'],
      correctAnswer: 3,
      explanation: `Az $5500\\text{ Ft}$ az eredeti ár $110\\%$-a. Ha $110\\% = 5500\\text{ Ft}$, akkor $10\\% = 5500 : 11 = 500\\text{ Ft}$, így az eredeti ár ($100\\%$) $5000\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás eredetire',
    },
    {
      id: 'szvalt6-m-9',
      question: `Egy pizza ára $1600\\text{ Ft}$-ról $2000\\text{ Ft}$-ra emelkedett. Hány százalékkal drágult a pizza?`,
      options: ['$20\\%$', '$25\\%$', '$30\\%$', '$40\\%$'],
      correctAnswer: 1,
      explanation: `A drágulás $2000 - 1600 = 400\\text{ Ft}$. Az eredeti $1600\\text{ Ft}$-hoz képest: $\\frac{400}{1600} = \\frac{1}{4} = 25\\%$.`,
      questionTypeBadge: 'Százalékos emelés',
    },
    {
      id: 'szvalt6-m-10',
      question: `Egy $16\\,000\\text{ Ft}$-os szettre $35\\%$ kedvezmény jár. Mennyibe kerül a szett az akcióban?`,
      options: ['$5600\\text{ Ft}$', '$11\\,200\\text{ Ft}$', '$10\\,400\\text{ Ft}$', '$12\\,500\\text{ Ft}$'],
      correctAnswer: 2,
      explanation: `A $16\\,000\\text{ Ft}$ $10\\%$-a $1600\\text{ Ft}$, így $30\\% = 4800\\text{ Ft}$, $5\\% = 800\\text{ Ft}$. Összes kedvezmény: $5600\\text{ Ft}$. Akciós ár: $16\\,000 - 5600 = 10\\,400\\text{ Ft}$.`,
      questionTypeBadge: 'Akciós ár',
    },
  ],
  hard: [
    {
      id: 'szvalt6-h-1',
      question: `Egy könyv ára $30\\%$-os leértékelés után $2800\\text{ Ft}$. Mennyi volt az eredeti ára, és hány forint volt a kedvezmény?`,
      options: [
        '$4000\\text{ Ft}$ eredeti, $1200\\text{ Ft}$ kedvezmény',
        '$3640\\text{ Ft}$ eredeti, $840\\text{ Ft}$ kedvezmény',
        '$3900\\text{ Ft}$ eredeti, $1100\\text{ Ft}$ kedvezmény',
        '$4200\\text{ Ft}$ eredeti, $1400\\text{ Ft}$ kedvezmény',
      ],
      correctAnswer: 0,
      explanation: `A $2800\\text{ Ft}$ az eredeti ár $100\\% - 30\\% = 70\\%$-a. Innen $10\\% = 2800 : 7 = 400\\text{ Ft}$, tehát az eredeti ár $4000\\text{ Ft}$, a kedvezmény pedig $4000 - 2800 = 1200\\text{ Ft}$.`,
      questionTypeBadge: 'Visszaszámolás eredetire',
    },
    {
      id: 'szvalt6-h-2',
      question: `Az „A” boltban egy $12\\,000\\text{ Ft}$-os hátizsákra $25\\%$ kedvezményt adnak. A „B” boltban ugyanez a hátizsák $20\\%$ kedvezmény után $9200\\text{ Ft}$-ba kerül. Melyik boltban olcsóbb **most** a hátizsák, és mennyivel?`,
      options: [
        'A „B” boltban $200\\text{ Ft}$-tal olcsóbb',
        'Az „A” boltban $200\\text{ Ft}$-tal olcsóbb',
        'Az „A” boltban $500\\text{ Ft}$-tal olcsóbb',
        'Mindkét boltban pontosan ugyanannyiba kerül',
      ],
      correctAnswer: 1,
      explanation: `Az „A” boltban a $25\\%$ kedvezmény $3000\\text{ Ft}$, így az akciós ár $12\\,000 - 3000 = 9000\\text{ Ft}$. A „B” boltban $9200\\text{ Ft}$, tehát az „A” boltban $200\\text{ Ft}$-tal olcsóbb.`,
      questionTypeBadge: 'Akciók összehasonlítása',
    },
    {
      id: 'szvalt6-h-3',
      question: `Egy görkorcsolya ára $25\\%$-os áremelés után $25\\,000\\text{ Ft}$ lett. Hány forinttal **drágult** az eredeti árhoz képest?`,
      options: ['$6250\\text{ Ft}$-tal', '$4000\\text{ Ft}$-tal', '$5000\\text{ Ft}$-tal', '$2500\\text{ Ft}$-tal'],
      correctAnswer: 2,
      explanation: `A $25\\,000\\text{ Ft}$ az eredeti ár $125\\%$-a ($\\frac{5}{4}$ része). Így $\\frac{1}{4}$ rész ($25\\%$) $= 25\\,000 : 5 = 5000\\text{ Ft}$, pontosan ennyivel drágult (az eredeti ár $20\\,000\\text{ Ft}$ volt).`,
      questionTypeBadge: 'Visszaszámolás eredetire',
    },
    {
      id: 'szvalt6-h-4',
      question: `Egy iskolai kiránduláson a résztvevők száma tavalyhoz képest $20\\%$-kal nőtt, így idén $72$ tanuló vett részt rajta. Hányan vettek részt **tavaly** a kiránduláson?`,
      options: ['$54$ fő', '$58$ fő', '$64$ fő', '$60$ fő'],
      correctAnswer: 3,
      explanation: `A $72$ fő a tavalyi létszám $120\\%$-a ($6$ ötödrésze). Így $1$ ötödrész ($20\\%$) $= 72 : 6 = 12$ fő, a tavalyi létszám pedig $5 \\cdot 12 = 60$ fő.`,
      questionTypeBadge: 'Visszaszámolás eredetire',
    },
    {
      id: 'szvalt6-h-5',
      question: `Egy társasjátékot $15\\%$-os kedvezménnyel $6800\\text{ Ft}$-ért adnak. Mennyibe kerülne ugyanez a játék $20\\%$-os kedvezménnyel?`,
      options: ['$6400\\text{ Ft}$', '$6000\\text{ Ft}$', '$6600\\text{ Ft}$', '$6200\\text{ Ft}$'],
      correctAnswer: 0,
      explanation: `A $6800\\text{ Ft}$ az eredeti ár $85\\%$-a. Innen $1\\% = 6800 : 85 = 80\\text{ Ft}$, tehát az eredeti ár $8000\\text{ Ft}$. A $20\\%$-os kedvezménnyel ($80\\%$): $80 \\cdot 80 = 6400\\text{ Ft}$.`,
      questionTypeBadge: 'Kétlépéses következtetés',
    },
    {
      id: 'szvalt6-h-6',
      question: `Peti gyűjteményében $80$ kártya volt. Elajándékozott néhányat, így $68$ kártyája maradt. Hány százalékkal csökkent a kártyái száma?`,
      options: ['$12\\%$', '$15\\%$', '$17{,}6\\%$', '$20\\%$'],
      correctAnswer: 1,
      explanation: `A csökkenés $80 - 68 = 12$ kártya. Az eredeti $80$-hoz viszonyítva: $\\frac{12}{80} = \\frac{3}{20} = \\frac{15}{100} = 15\\%$.`,
      questionTypeBadge: 'Százalékos csökkenés',
    },
    {
      id: 'szvalt6-h-7',
      question: `Egy fülhallgató ára $15\\,000\\text{ Ft}$-ról $18\\,000\\text{ Ft}$-ra nőtt, egy egér ára pedig $12\\,000\\text{ Ft}$-ról $9000\\text{ Ft}$-ra csökkent. Melyik árváltozás volt nagyobb **százalékban**, és mennyi az értéke?`,
      options: [
        'A fülhallgató áremelése ($20\\%$)',
        'Egyformák, mert mindkettő $3000\\text{ Ft}$-tal változott ($20\\%$)',
        'Az egér leértékelése ($25\\%$)',
        'Az egér leértékelése ($30\\%$)',
      ],
      correctAnswer: 2,
      explanation: `Mindkét ár $3000\\text{ Ft}$-tal változott, de más az alapjuk! Fülhallgató: $\\frac{3000}{15\\,000} = 20\\%$ emelés; egér: $\\frac{3000}{12\\,000} = 25\\%$ csökkenés.`,
      questionTypeBadge: 'Alapok összehasonlítása',
    },
    {
      id: 'szvalt6-h-8',
      question: `Egy $25\\%$-os akció után $9000\\text{ Ft}$-os kabát eredeti árát egy vásárló tévesen úgy számolja ki, hogy a $9000\\text{ Ft}$-hoz hozzáadja annak a $25\\%$-át. Mennyivel tér el a téves számítás eredménye a **valódi** eredeti ártól?`,
      options: [
        'Nem tér el, mindkettő $11\\,250\\text{ Ft}$',
        '$500\\text{ Ft}$-tal kevesebbet kap',
        '$750\\text{ Ft}$-tal többet kap',
        '$750\\text{ Ft}$-tal kevesebbet kap',
      ],
      correctAnswer: 3,
      explanation: `Téves számítás: $9000 + 2250 = 11\\,250\\text{ Ft}$. Valódi eredeti ár ($75\\% = 9000\\text{ Ft}$): $12\\,000\\text{ Ft}$. A téves eredmény $12\\,000 - 11\\,250 = 750\\text{ Ft}$-tal kevesebb.`,
      questionTypeBadge: 'Tipikus hiba felismerése',
    },
    {
      id: 'szvalt6-h-9',
      question: `Egy $24\\,000\\text{ Ft}$-os tablet árát $18\\,000\\text{ Ft}$-ra, egy $16\\,000\\text{ Ft}$-os hangszóró árát pedig $12\\,800\\text{ Ft}$-ra csökkentették. Melyik termékre adtak nagyobb százalékos kedvezményt?`,
      options: [
        'A hangszóróra ($25\\%$ vs. $20\\%$)',
        'A tabletre ($25\\%$ vs. $20\\%$)',
        'Mindkettőre pontosan $25\\%$ volt a kedvezmény',
        'A tabletre ($33\\%$ vs. $25\\%$)',
      ],
      correctAnswer: 1,
      explanation: `Tablet: $\\frac{6000}{24\\,000} = \\frac{1}{4} = 25\\%$. Hangszóró: $\\frac{3200}{16\\,000} = \\frac{1}{5} = 20\\%$. Tehát a tabletre adtak nagyobb kedvezményt.`,
      questionTypeBadge: 'Akciók összehasonlítása',
    },
    {
      id: 'szvalt6-h-10',
      question: `Egy sportklub taglétszáma tavalyról idénre $12\\%$-kal nőtt, ami pontosan $18$ új tagot jelent. Hány tagja van **idén** a sportklubnak?`,
      options: ['$150$ tag', '$162$ tag', '$168$ tag', '$180$ tag'],
      correctAnswer: 2,
      explanation: `Ha $12\\% = 18$ fő, akkor $2\\% = 3$ fő, vagyis a tavalyi $100\\%$ létszám $50 \\cdot 3 = 150$ fő volt. Idén $150 + 18 = 168$ tagja van a klubnak.`,
      questionTypeBadge: 'Változásból teljes érték',
    },
  ],
  cheatSheets: [
    {
      title: 'Az alap: mindig az EREDETI érték a 100%',
      items: [
        `Áremelés $+p\\%$ esetén az új ár az eredeti $(100 + p)\\%$-a.`,
        `Leértékelés $-p\\%$ esetén az új ár az eredeti $(100 - p)\\%$-a.`,
        `Mindig külön nézd meg: a **változás összegét** vagy az **új árat** kérdezi a feladat?`,
      ],
    },
    {
      title: 'Százalékos változás megkeresése',
      items: [
        `1. Lépés: $\\text{változás} = \\lvert \\text{új ár} - \\text{eredeti ár} \\rvert$.`,
        `2. Lépés: oszd el az **eredeti árral**: $\\frac{\\text{változás}}{\\text{eredeti ár}} \\cdot 100\\%$.`,
        `Soha ne az új árral ossz!`,
      ],
    },
    {
      title: 'Visszaszámolás az eredeti árra',
      items: [
        `Ha $20\\%$ kedvezmény után $8000\\text{ Ft}$ az ár, akkor $80\\% = 8000\\text{ Ft}$.`,
        `Számolj vissza $1\\%$-ra vagy $10\\%$-ra ($10\\% = 8000 : 8 = 1000\\text{ Ft}$), majd szorozz $100\\%$-ra ($10\\,000\\text{ Ft}$).`,
        `Tilos a kedvezmény utáni árhoz hozzáadni a $20\\%$-ot!`,
      ],
    },
    {
      title: 'Hasznos ellenőrzési próba',
      items: [
        `Ha megvan a visszaszámolt eredeti ár, számold ki belőle előrefelé az akciót/emelést — ha visszakapod a megadott új árat, biztosan jól számoltál!`,
      ],
    },
  ],
};
