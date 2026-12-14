export default {
  id: 'A-T-42',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Csempesorok a falon',
      difficulty: 2,
      scenario: 'A konyhafalra **4 sorban**, soronként **6 darab** egyforma sárga csempét ragasztottak.',
      question: 'Hány csempe van összesen a falon?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 6
          },
          {
            label: '2. sor',
            count: 6
          },
          {
            label: '3. sor',
            count: 6
          },
          {
            label: '4. sor',
            count: 6
          }
        ]
      },
      options: ['10 db', '18 db', '24 db', '28 db'],
      answer: '24 db',
      keywords: ['csempe', 'lefedés', 'szorzás'],
      solution: `4 sorban, minden sorban 6 csempe van:

4 · 6 = **24 db** csempe.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.2',
      title: 'Tetőcserép — sorok',
      difficulty: 2,
      scenario: 'Egy kisebb tetőfelületen a cserepeket sorokba rakják. A rajz **5 sort** mutat, soronként **12 cserép** van.',
      question: 'Hány cserép van összesen a tetőn?',
      visual: {
        type: 'tileRows',
        rows: 5,
        perRow: 12
      },
      options: ['17', '50', '55', '60'],
      answer: '60',
      keywords: ['szorzás', 'pakolás', 'téglalap'],
      solution: `Ez egy **sor × oszlop** elrendezés — így a darabszám egy szorzás.

$5 \\cdot 12 = \\mathbf{60}$ cserép.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Sátor alakú üvegház térfogata',
      difficulty: 3,
      scenario: 'Egy háromszög alapú hasáb (sátor) alakú üvegház méreteit az ábra mutatja: a háromszög alapja **4 m**, magassága **3 m**, az üvegház hossza **5 m**.',
      question: 'Hány m³ levegő van az üvegházban?',
      visual: {
        type: 'triPrism',
        baseLabel: '4 m',
        heightLabel: '3 m',
        lengthLabel: '5 m'
      },
      options: ['12 m³', '24 m³', '30 m³', '60 m³'],
      answer: '30 m³',
      keywords: ['hasáb', 'háromszög alapú hasáb', 'térfogat'],
      solution: `Először kiszámítjuk a háromszög alaplap területét:

$T_{\\text{alap}} = \\dfrac{a \\cdot m_a}{2} = \\dfrac{4 \\cdot 3}{2} = 6$ m².

A hasáb térfogata az alaplap területe szorozva a hasáb hosszával (magasságával):

$V = T_{\\text{alap}} \\cdot h = 6 \\cdot 5 = \\mathbf{30}$ m³.

*A 60 m³ akkor jönne ki, ha a háromszög területénél elfelejtenénk kettővel osztani.*`
    }
  }
};
