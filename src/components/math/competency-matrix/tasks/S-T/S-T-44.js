export default {
  id: 'S-T-44',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Kétjegyű számok kártyákból',
      difficulty: 4,
      scenario: 'Három számkártyánk van: **2**, **5** és **8**. Kétjegyű számokat rakunk ki belőlük úgy, hogy egy számban **minden kártyát legfeljebb egyszer** használunk fel.',
      question: 'Hány különböző kétjegyű számot tudunk kirakni?',
      options: ['3 számot', '6 számot', '9 számot', '12 számot'],
      answer: '6 számot',
      keywords: ['kombinatorika', 'számképzés', 'összeszámlálás'],
      solution: `Soroljuk fel az összes lehetőséget:

- 2-essel kezdődő: **25, 28**
- 5-össel kezdődő: **52, 58**
- 8-assal kezdődő: **82, 85**

Összesen 3 · 2 = **6 számot** tudunk kirakni.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '1.6',
      title: 'Kétjegyű számok képzése',
      difficulty: 2,
      scenario: 'A $\\{1, 2, 3\\}$ számjegyekből **kétjegyű** számokat képzünk. A számjegyek **ismétlődhetnek**.',
      question: 'Hányféle szám képezhető?',
      options: ['3', '6', '9', '12'],
      answer: '9',
      keywords: ['kombinatorika', 'szorzási elv'],
      solution: `**Szorzási elv:** az első helyre 3, a másodikra is 3 lehetőség.

$$3 \\cdot 3 = \\mathbf{9}$$

**A helyes válasz: 9.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Kétjegyű számok a 0, 2, 5, 8 jegyekből',
      difficulty: 4,
      scenario: 'A **0, 2, 5, 8** számjegyek felhasználásával kétjegyű számokat alkotunk úgy, hogy egy számban minden számjegy **legfeljebb egyszer** szerepelhet.',
      question: 'Hány ilyen kétjegyű szám képezhető?',
      options: ['6', '9', '12', '16'],
      answer: '9',
      keywords: ['kombinatorika', 'kétjegyű számok', 'nulla kizárása'],
      solution: `A kétjegyű szám **első (tízes) számjegye nem lehet 0**, ezért ide $3$-féle jegy választható (2, 5 vagy 8).

A **második (egyes) számjegy** már lehet $0$ is, de nem egyezhet meg az elsővel, így a maradék $3$ jegyből választhatunk:

$$3 \\cdot 3 = \\mathbf{9}$$

*A 12 a $4 \\cdot 3$ szorzatból adódik, amely a 0-val kezdődő (valójában egyjegyű) számokat is beleszámolja; a 16 pedig az ismétlést is megengedné.*`
    }
  }
};
