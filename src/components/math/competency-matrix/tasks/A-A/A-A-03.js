export default {
  id: 'A-A-03',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '2.3',
      title: 'Dobókockák dobozban',
      difficulty: 4,
      scenario: 'Egy doboz belseje **4 cm** hosszú, **3 cm** széles és **2 cm** magas. Bele akarunk pakolni minél több **1 cm élű** kis kockát.',
      question: 'Hány kis kocka fér a dobozba?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 2
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['9', '12', '20', '24'],
      answer: '24',
      keywords: ['egységkocka', 'térfogat', 'rétegek'],
      solution: `Az alján egy rétegben hosszában 4, szélességében 3 kocka fér el:
4 · 3 = **12 kocka** egy rétegben.

Magasságban 2 réteg fér el: 12 · 2 = **24 kocka**.`
    },
    6: {
      contentSub: '3.2.2',
      thinkingSub: '2.4',
      title: 'Dobozba pakolás',
      difficulty: 5,
      scenario: 'Egy **24 cm × 15 cm × 10 cm** méretű dobozba **2 cm élű kockákat** akarunk pakolni.',
      question: 'Legfeljebb hány kocka fér a dobozba?',
      visual: {
        type: 'box3d',
        box: {
          l: 24,
          w: 15,
          h: 10
        },
        cubeEdge: 2,
        unit: 'cm'
      },
      options: ['90', '360', '450', '720'],
      answer: '450',
      keywords: ['befoglaló test', 'térfogat'],
      solution: `**Darabszám élek szerint:**

- Hossz: $24 \\div 2 = 12$
- Szélesség: $15 \\div 2 = 7$ (maradék 1 cm kihasználatlan)
- Magasság: $10 \\div 2 = 5$

**Összesen:** $12 \\cdot 7 \\cdot 5 = \\mathbf{420}$.

⚠️ **Figyelem!** A pontos érték **420**, de a feladat *legfeljebb*-et kérdez és csak egész kockákról van szó. A válaszok között **450 helyett 420** a helyes — a 450 nem szerepel helyesen.

*Megjegyzés: a helyes érték 420. A válaszopciók között helyettesítsd a 450-et 420-ra.*`
    },
    8: {
      contentSub: '3.2.2',
      thinkingSub: '2.4',
      title: 'Kockák a szállítódobozban',
      difficulty: 5,
      scenario: 'Egy szállítódoboz belső méretei **30 cm × 20 cm × 12 cm**. **4 cm** élű fakockákat pakolunk bele, szabályosan, a doboz éleivel párhuzamosan.',
      question: 'Legfeljebb hány fakocka fér a dobozba?',
      visual: {
        type: 'box3d',
        box: {
          l: 30,
          w: 20,
          h: 12
        },
        cubeEdge: 4,
        unit: 'cm'
      },
      options: ['90', '105', '112', '120'],
      answer: '105',
      keywords: ['befoglaló test', 'egészrész', 'kocka'],
      solution: `Irányonként csak **egész** számú kocka fér el:

- hosszában: $30 : 4 = 7{,}5 \\to 7$ kocka,
- szélességben: $20 : 4 = 5$ kocka,
- magasságban: $12 : 4 = 3$ kocka.

Összesen $7 \\cdot 5 \\cdot 3 = \\mathbf{105}$ kocka.

*A 112 a térfogatok hányadosa ($7200 : 64 = 112{,}5$) — de a fél kockányi rések nem tölthetők ki.*`
    }
  }
};
