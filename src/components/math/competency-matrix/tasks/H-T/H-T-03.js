export default {
  id: 'H-T-03',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Számkártyák sorban',
      difficulty: 2,
      scenario: 'A kártyákon álló számok egy szabály szerint követik egymást.',
      question: 'Melyik szám kerül a **kérdőjel** helyére?',
      visual: {
        type: 'sequence',
        elements: [7, 13, 19, 25, 31, '?']
      },
      options: ['35', '36', '37', '38'],
      answer: '37',
      keywords: ['számsorozat', 'szabálykövetés', 'következő elem'],
      solution: `Nézzük meg, mennyivel nőnek a számok: 13 − 7 = 6, 19 − 13 = 6, 25 − 19 = 6, 31 − 25 = 6.

Minden szám 6-tal nagyobb az előzőnél, ezért: 31 + 6 = **37**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat szabálya',
      difficulty: 2,
      scenario: 'A következő számsorozatot látod.',
      question: 'Mi a sorozat 7. eleme?',
      visual: {
        type: 'sequence',
        elements: ['3', '6', '9', '12', '15', '18', '?']
      },
      options: ['20', '21', '22', '24'],
      answer: '21',
      keywords: ['sorozat', 'szabály'],
      solution: `**Szabály felismerése:**

Minden elem **3-mal több** az előzőnél (számtani sorozat, különbség = 3).

- 6. elem: $18$
- 7. elem: $18 + 3 = \\mathbf{21}$.`
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Előjelváltó mértani sorozat',
      difficulty: 2,
      scenario: 'A következő mértani sorozatban minden elemet ugyanazzal a negatív számmal szorozva kapjuk meg a következő elemet.',
      question: 'Melyik szám kerül a kérdőjel helyére?',
      visual: {
        type: 'sequence',
        elements: ['−2', 6, '−18', 54, '?']
      },
      options: ['−162', '−108', '108', '162'],
      answer: '−162',
      keywords: ['mértani sorozat', 'negatív számok', 'szabálykövetés'],
      solution: `Az egymást követő tagok hányadosa (kvóciense):
$$q = \\frac{6}{-2} = -3$$

Ellenőrzés: $6 \\cdot (-3) = -18$, majd $(-18) \\cdot (-3) = 54$.

A következő elem:
$$54 \\cdot (-3) = \\mathbf{-162}$$

*A 162 az előjelváltás elfelejtéséből adódik.*`
    }
  }
};
