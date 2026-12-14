export default {
  id: 'S-A-07',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Kétjegyű számok kártyákból',
      difficulty: 5,
      scenario: 'A négy számkártyából **kétjegyű** számokat rakunk ki. Egy számban ugyanazt a kártyát **nem** használhatjuk fel kétszer.',
      question: 'Hány különböző kétjegyű szám rakható ki?',
      visual: {
        type: 'sequence',
        elements: ['2', '5', '7', '9']
      },
      options: ['8 szám', '10 szám', '12 szám', '16 szám'],
      answer: '12 szám',
      keywords: ['számkártya', 'összeszámlálás', 'ismétlés nélkül'],
      solution: `Válasszuk ki sorban a két számjegyet!

1. A tízesek helyére mind a **4** kártya kerülhet (2, 5, 7 vagy 9).
2. Az egyesek helyére a maradék **3** kártya bármelyike kerülhet.

Összesen: 4 · 3 = **12 különböző kétjegyű szám**.

*Vigyázz: a 16 akkor lenne jó, ha a 22, 55, 77, 99 számokat is ki lehetne rakni, de minden kártyából csak egy van!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Háromjegyű számok kirakása',
      difficulty: 4,
      scenario: 'Az $1, 2, 3, 4$ **számjegyekből** — ismétlés nélkül — **háromjegyű** számokat rakunk ki.',
      question: 'Hányféle háromjegyű szám rakható ki?',
      visual: {
        type: 'treeDiagram',
        root: '3 jegyű szám',
        levels: [
          {
            label: 'Százas',
            branches: ['1', '2', '3', '4']
          },
          {
            label: 'Tízes',
            branches: ['3 lehetőség']
          },
          {
            label: 'Egyes',
            branches: ['2 lehetőség']
          }
        ]
      },
      options: ['12', '16', '24', '64'],
      answer: '24',
      keywords: ['permutáció', 'kombinatorika', 'szorzási elv'],
      solution: `**Szorzási szabály (ismétlés nélkül):**

- 1. jegy: **4** lehetőség
- 2. jegy: **3** maradék
- 3. jegy: **2** maradék

$$4 \\cdot 3 \\cdot 2 = \\mathbf{24}$$

**A helyes válasz: 24 szám.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Páros háromjegyű számok ismétlés nélkül',
      difficulty: 5,
      scenario: 'Az alábbi öt számkártyából **háromjegyű, páros** számokat rakunk ki úgy, hogy minden számkártyát legfeljebb egyszer használhatunk fel.',
      question: 'Hány különböző páros háromjegyű szám alkotható ezekből a kártyákból?',
      visual: {
        type: 'sequence',
        elements: ['0', '2', '3', '5', '7']
      },
      options: ['18', '21', '24', '27'],
      answer: '21',
      keywords: ['kombinatorika', 'esetbontás', 'számképzés'],
      solution: `A páros végződés miatt két esetet kell megkülönböztetni, mert a $0$ nem állhat a százasok helyén:

1. **0-ra végződő számok:** az egyesek helyén a $0$ áll (1 lehetőség). A százasokra a maradék 4 számjegy bármelyike kerülhet, a tízesekre a maradék 3:
   $$4 \\cdot 3 \\cdot 1 = 12$$
2. **2-re végződő számok:** az egyesek helyén a $2$ áll (1 lehetőség). A százasokra a $0$ nem kerülhet, így csak 3 számjegy (3, 5, 7) választható; a tízesekre viszont a $0$ is visszajön, így oda is 3 marad:
   $$3 \\cdot 3 \\cdot 1 = 9$$

Összesen: $12 + 9 = \\mathbf{21}$ szám.

*A 24 akkor jön ki, ha megfeledkezünk arról, hogy 2-re végződő számnál a 0 nem állhat az első helyen ($4 \\cdot 3 \\cdot 2 = 24$).*`
    }
  }
};
