export default {
  id: 'S-A-04',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.2',
      title: 'Színes golyók a dobozban',
      difficulty: 3,
      scenario: 'Egy dobozban színes golyók vannak: **5 piros**, **2 kék** és **8 sárga**. Csukott szemmel kihúzunk egy golyót.',
      question: 'Melyik állítás **igaz** a húzásra?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Piros',
            count: 5,
            unit: 'golyó',
            color: '#fecaca'
          },
          {
            label: 'Kék',
            count: 2,
            unit: 'golyó',
            color: '#bfdbfe'
          },
          {
            label: 'Sárga',
            count: 8,
            unit: 'golyó',
            color: '#fef08a'
          }
        ]
      },
      options: [
        'A legnagyobb eséllyel sárga golyót húzunk',
        'Biztosan sárga golyót húzunk',
        'A kék és a piros golyónak ugyanakkora az esélye',
        'Lehetetlen kék golyót húzni'
      ],
      answer: 'A legnagyobb eséllyel sárga golyót húzunk',
      keywords: ['esély', 'valószínűség', 'biztos', 'lehetetlen'],
      solution: `Hasonlítsuk össze a golyók számát: 8 sárga, 5 piros és 2 kék van a dobozban.

Mivel sárga golyóból van a legtöbb, **a legnagyobb eséllyel sárga golyót húzunk**.

*Vigyázz: a sárga nem biztos, mert piros és kék is van a dobozban — és a kék sem lehetetlen, mert 2 darab van belőle!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Valószínűség — színes golyók',
      difficulty: 5,
      scenario: 'Egy urnában **4 piros**, **3 kék** és **5 zöld** golyó van. Véletlenszerűen kihúzunk egyet.',
      question: 'Mennyi a valószínűsége, hogy **kék** golyót húzunk?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Piros',
            count: 4,
            unit: 'db',
            color: '#ef4444'
          },
          {
            label: 'Kék',
            count: 3,
            unit: 'db',
            color: '#2563eb'
          },
          {
            label: 'Zöld',
            count: 5,
            unit: 'db',
            color: '#22c55e'
          }
        ]
      },
      options: ['$\\tfrac{1}{4}$', '$\\tfrac{3}{12}$', '$\\tfrac{1}{3}$', '$\\tfrac{3}{7}$'],
      answer: '$\\tfrac{1}{4}$',
      keywords: ['klasszikus valószínűség', 'kedvező-összes arány'],
      solution: `**Klasszikus valószínűség:**

Összes golyó: $4+3+5 = 12$. Kedvező eset: **3 kék**.

$$P(\\text{kék}) = \\dfrac{3}{12} = \\dfrac{1}{4}$$

Megjegyzés: $\\tfrac{3}{12}$ és $\\tfrac{1}{4}$ ugyanaz a szám, de **egyszerűsített alakban** $\\tfrac{1}{4}$ a szokásos válasz.

**A helyes válasz: $\\tfrac{1}{4}$.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '2.1',
      title: 'Kedvenc szabadidős sport — piktogram és táblázat',
      difficulty: 5,
      scenario: 'Egy iskolai felmérésben megkérdezték a diákokat, melyik a kedvenc szabadidős sportjuk. Az eredmények arányát a piktogram mutatja: minden sportágnál a szám azt jelzi, hány **azonos értékű jel** tartozik hozzá.',
      question: 'Melyik főeloszlás (Úszás; Kerékpár; Futás; Kosárlabda) alapján készülhetett ez a piktogram?',
      visual: {
        type: 'pictogram',
        items: [
          {
            count: 3,
            label: 'Úszás',
            unit: 'jel',
            color: '#dbeafe'
          },
          {
            count: 2,
            label: 'Kerékpár',
            unit: 'jel',
            color: '#dcfce7'
          },
          {
            count: 4,
            label: 'Futás',
            unit: 'jel',
            color: '#fef3c7'
          },
          {
            count: 6,
            label: 'Kosárlabda',
            unit: 'jel',
            color: '#fce7f3'
          }
        ]
      },
      options: ['42; 28; 56; 84 fő', '45; 30; 64; 90 fő', '36; 24; 48; 60 fő', '30; 25; 40; 60 fő'],
      answer: '42; 28; 56; 84 fő',
      keywords: ['piktogram', 'arány', 'adatok megfeleltetése'],
      solution: `A jelek aránya: $3 : 2 : 4 : 6$. Minden kategória létszámának ugyanazzal a $k$ számmal kell oszthatónak lennie (1 jel $= k$ fő):

- **42; 28; 56; 84:** $42 : 3 = 14$, $28 : 2 = 14$, $56 : 4 = 14$, $84 : 6 = 14$ — mindenhol **$k = 14$ fő/jel**, tehát ez a helyes!
- A többi opciónál az arány megbomlik (pl. $45 : 3 = 15$, de $64 : 4 = 16$; illetve $36 : 3 = 12$, de $60 : 6 = 10$).

*Fontos minden oszlopot ellenőrizni, mert a csalétkek az első két-három számra még stimmelnek.*`
    }
  }
};
