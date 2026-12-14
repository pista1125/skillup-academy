export default {
  id: 'H-K-39',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '3.1',
      title: 'Duplázódó tavirózsák',
      difficulty: 6,
      scenario: 'Egy kerti tóban az 1. napon **2 tavirózsa** nyílik. Minden következő napon **megduplázódik** a tavirózsák száma (2, 4, 8, …).',
      question: 'Hányadik napon lesz pontosan **64 tavirózsa** a tóban?',
      visual: {
        type: 'sequence',
        elements: ['2', '4', '8', '16', '?', '?']
      },
      options: ['5. napon', '6. napon', '7. napon', '8. napon'],
      answer: '6. napon',
      keywords: ['duplázódás', 'sorozat', 'sorszám'],
      solution: `Számoljuk ki napról napra, hány tavirózsa van a tóban:

- 1. nap: 2
- 2. nap: 2 · 2 = 4
- 3. nap: 4 · 2 = 8
- 4. nap: 8 · 2 = 16
- 5. nap: 16 · 2 = 32
- 6. nap: 32 · 2 = **64**

Tehát a **6. napon** lesz 64 tavirózsa a tóban.

*Vigyázz: az 1. napon már 2 tavirózsa volt, nem 1 — ha 1-ről indulnál, 1 nappal elcsúsznál!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Mértani sorozat — duplázódás',
      difficulty: 7,
      scenario: 'Egy e-mailt az első nap **1 ember** kap, és minden nap **duplázódik** a címzettek száma.',
      question: 'Hány ember kapja meg **összesen 7 nap alatt**?',
      visual: {
        type: 'sequence',
        elements: ['1', '2', '4', '8', '16', '32', '64']
      },
      options: ['63', '126', '127', '128'],
      answer: '127',
      keywords: ['mértani sorozat', 'összeg'],
      solution: '$S = 2^7 - 1 = \\mathbf{127}$ ember.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Baktériumtenyészet — mikor éri el a határt?',
      difficulty: 6,
      scenario: 'Egy laboratóriumi mintában a baktériumok száma minden **30 percben megkétszereződik**. Délelőtt **9:00-kor** pontosan **250** baktérium van a mintában.',
      question: 'Hány órakor éri el a baktériumok száma a **32 000-et**?',
      visual: {
        type: 'sequence',
        elements: ['250', '500', '1000', '2000', '…', '32 000']
      },
      options: ['12:00', '12:30', '13:00', '16:00'],
      answer: '12:30',
      keywords: ['mértani sorozat', 'hatványozás', 'időszámítás'],
      solution: `Legyen $k$ a 30 perces időközök száma! Ekkor:
$$250 \\cdot 2^k = 32\\,000$$
$$2^k = \\frac{32\\,000}{250} = 128.$$

Mivel $2^7 = 128$, pontosan **$k = 7$ félóra** telik el, ami $7 \\cdot 30 = 210\\text{ perc} = 3\\text{ óra }30\\text{ perc}$.

**Időpont:**
$$9{:}00 + 3\\text{ óra }30\\text{ perc} = \\mathbf{12{:}30}.$$

*A 16:00 akkor jön ki, ha a 7 lépést tévesen 7 órának vesszük 7 félóra helyett.*`
    }
  }
};
