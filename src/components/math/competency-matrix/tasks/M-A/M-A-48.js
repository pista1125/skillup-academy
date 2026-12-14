export default {
  id: 'M-A-48',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Palacsinta receptje',
      difficulty: 3,
      scenario: 'Nagymama palacsintareceptje **3 főre** szól, és **6 tojás** kell hozzá. Vasárnap **8 főre** szeretne sütni ugyanezzel az aránnyal.',
      question: 'Hány tojásra lesz szüksége nagymamának?',
      visual: {
        type: 'recipe',
        servingsOriginal: 3,
        servingsTarget: 8,
        highlight: 'Tojás',
        ingredients: [
          {
            name: 'Liszt',
            amount: 300,
            unit: 'g'
          },
          {
            name: 'Tojás',
            amount: 6,
            unit: 'db'
          },
          {
            name: 'Tej',
            amount: 6,
            unit: 'dl'
          }
        ]
      },
      options: ['12 tojás', '14 tojás', '16 tojás', '18 tojás'],
      answer: '16 tojás',
      keywords: ['recept', 'arányszámítás', '1-hez viszonyítva'],
      solution: `Számoljuk ki, hány tojás kell **1 főre**:

- 1 főre: 6 : 3 = **2 tojás**
- 8 főre: 8 · 2 = **16 tojás**`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Arányosság — 3 → 8 db',
      difficulty: 4,
      scenario: '**3** db ára 1500 Ft. Ugyanolyan egységár mellett...',
      question: 'Mennyibe kerül **8** db?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '3 db',
            formula: '1500 Ft',
            result: ''
          },
          {
            label: '8 db',
            formula: '?',
            result: ''
          }
        ]
      },
      options: ['3800 Ft', '4000 Ft', '4200 Ft', '5000 Ft'],
      answer: '4000 Ft',
      keywords: ['arányosság'],
      solution: 'Egységár: $500$ Ft. 8 db: $500 \\cdot 8 = 4000$ Ft.'
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '2.3',
      title: 'Űrszonda rádiójele — számolás normálalakkal',
      difficulty: 6,
      scenario: 'A Mars és a Föld távolsága egy adott napon $2{,}25 \\cdot 10^8\\text{ km}$. A Marsról küldött rádiójelek a fény sebességével, $3 \\cdot 10^5\\text{ km/s}$-mal haladnak.',
      question: 'Hány perc alatt ér el a rádiójel a Marsról a Földre?',
      visual: {
        type: 'formula',
        formula: 't = s : v',
        variables: [
          {
            name: 's (távolság)',
            desc: '2,25 · 10⁸ km'
          },
          {
            name: 'v (sebesség)',
            desc: '3 · 10⁵ km/s'
          }
        ]
      },
      options: ['7,5 perc', '12,5 perc', '125 perc', '750 perc'],
      answer: '12,5 perc',
      keywords: ['normálalak', 'hatvány', 'időszámítás', 'csillagászat'],
      solution: `**Időtartam másodpercben:**
$$t = \\dfrac{2{,}25 \\cdot 10^8}{3 \\cdot 10^5} = \\dfrac{2{,}25}{3} \\cdot 10^{8-5} = 0{,}75 \\cdot 10^3 = 750\\text{ másodperc}$$

**Átváltás percre** ($1\\text{ perc} = 60\\text{ másodperc}$):
$$750 : 60 = \\mathbf{12{,}5}\\text{ perc}$$

*A 750 perc akkor jön ki, ha elfelejtjük a másodpercet percre váltani; a 7,5 perc pedig 100-zal való osztás hibája.*`
    }
  }
};
