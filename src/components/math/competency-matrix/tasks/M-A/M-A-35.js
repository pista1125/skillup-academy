export default {
  id: 'M-A-35',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Nyári napközis tábor',
      difficulty: 5,
      scenario: 'Egy napközis tábor **1 napra 1800 Ft**-ba kerül. Ha valaki **5 napra** jelentkezik, akkor a teljes árból **1500 Ft** kedvezményt kap.',
      question: 'Mennyit fizet az, aki mind az 5 napra jelentkezik?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: '1 nap ára',
            price: '1800 Ft'
          },
          {
            label: '5 napos engedmény',
            price: '1500 Ft'
          }
        ]
      },
      options: ['6500 Ft', '7200 Ft', '7500 Ft', '9000 Ft'],
      answer: '7500 Ft',
      keywords: ['vásárlás', 'kedvezmény', 'szorzás'],
      solution: `Számoljuk ki először az 5 nap árát kedvezmény nélkül:

- 5 nap ára: 5 · 1800 = **9000 Ft**
- ebből levonjuk a kedvezményt: 9000 − 1500 = **7500 Ft**

*Vigyázz: a kedvezményt egyszer kell levonni az 5 napos teljes árból, nem minden napból!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: 'Nyaralás — szállás foglalás',
      difficulty: 4,
      scenario: 'Egy apartman **napi 22 000 Ft**-ért foglalható. **7 éjszakára** foglalva **10%-os kedvezményt** adnak.',
      question: 'Mennyit kell **fizetni** a 7 éjszakáért?',
      visual: {
        type: 'priceTag',
        original: 154000,
        discountPercent: 10,
        currency: 'Ft',
        label: '7 éjszaka'
      },
      options: ['132 600 Ft', '138 600 Ft', '140 400 Ft', '144 400 Ft'],
      answer: '138 600 Ft',
      keywords: ['százalék', 'kedvezmény', 'nyaralás'],
      solution: `Teljes ár: $7 \\cdot 22000 = 154000$ Ft.

Kedvezmény: $154000 \\cdot 0{,}1 = 15400$ Ft.

Fizetendő: $154000 - 15400 = \\mathbf{138\\,600}$ Ft.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '2.4',
      title: 'Szállásfoglalás — két egymás utáni kedvezmény',
      difficulty: 5,
      scenario: 'Egy **60 000 Ft**-os hétvégi szálláscsomag árát először **20%**-kal csökkentették az őszi akcióban. A törzsvendégek az így kapott akciós árból még további **10%** kedvezményt kapnak.',
      question: 'Mennyit fizet egy törzsvendég a szálláscsomagért?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Alapár',
            price: '60 000 Ft'
          },
          {
            label: 'Őszi akció',
            price: '−20%'
          },
          {
            label: 'Törzsvendég (az akciós árból)',
            price: '−10%'
          }
        ]
      },
      options: ['42 000 Ft', '43 200 Ft', '45 000 Ft', '48 000 Ft'],
      answer: '43 200 Ft',
      keywords: ['százalékérték', 'egymás utáni kedvezmény', 'árengedmény'],
      solution: `**1. lépés (20% kedvezmény az alapárból):**
$$60\\,000 \\cdot 0{,}8 = 48\\,000\\text{ Ft}$$

**2. lépés (további 10% kedvezmény a 48 000 Ft-ból):**
$$48\\,000 \\cdot 0{,}9 = \\mathbf{43\\,200}\\text{ Ft}$$

*A 42 000 Ft a tipikus csapda: a két százalékot nem szabad egyszerűen összeadni ($20\\% + 10\\% = 30\\%$), mert a 10% már a csökkentett árból számítódik (a tényleges összkedvezmény $28\\%$, hiszen $0{,}8 \\cdot 0{,}9 = 0{,}72$).*`
    }
  }
};
