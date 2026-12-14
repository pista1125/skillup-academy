export default {
  id: 'S-K-31',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Háromjegyű páratlan számok',
      difficulty: 6,
      scenario: 'Zolinak négy számkártyája van: **1, 3, 4** és **6**. Ezekből választ ki hármat, és különböző számjegyekből álló, háromjegyű **páratlan** számokat rak ki.',
      question: 'Hány különböző háromjegyű páratlan számot tud kirakni Zoli?',
      options: ['6 szám', '8 szám', '12 szám', '24 szám'],
      answer: '12 szám',
      keywords: ['kombinatorika', 'számképzés', 'páratlan'],
      solution: `Egy szám akkor páratlan, ha az utolsó (egyesek helyén álló) számjegye páratlan: itt csak az **1** vagy a **3** lehet.

- Ha **1**-re végződik, a maradék 3 kártyából (3, 4, 6) az első helyre 3-féle, a másodikra 2-féle kerülhet: 3 · 2 = **6 szám** (341, 361, 431, 461, 631, 641).
- Ha **3**-ra végződik, ugyanígy 3 · 2 = **6 szám** (143, 163, 413, 463, 613, 643).

Összesen: 6 + 6 = **12 szám**.

*Vigyázz: a 24 az összes háromjegyű szám darabszáma, a fele páros, a fele páratlan!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Háromjegyű páratlan számok',
      difficulty: 6,
      scenario: 'Az $\\{1, 2, 3, 4, 5, 6\\}$ jegyekből **háromjegyű páratlan** számokat képzünk, a jegyek **különbözők**.',
      question: 'Hány ilyen szám van?',
      options: ['30', '60', '90', '120'],
      answer: '60',
      keywords: ['kombinatorika', 'páratlan'],
      solution: `**Utolsó jegy páratlan:** $\\{1,3,5\\}$ → **3** lehetőség.

**Első:** a maradék 5-ből → 5.

**Második:** a maradék 4-ből → 4.

$$5 \\cdot 4 \\cdot 3 = \\mathbf{60}$$

**A helyes válasz: 60.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Háromjegyű, 5-tel osztható számok',
      difficulty: 7,
      scenario: 'A $\\{0, 1, 2, 3, 4, 5\\}$ számjegyek felhasználásával **háromjegyű, 5-tel osztható** természetes számokat képzünk úgy, hogy egy számban **minden számjegy különböző** (és 0 nem állhat az első helyen).',
      question: 'Hány ilyen háromjegyű szám létezik?',
      options: ['32', '36', '40', '60'],
      answer: '36',
      keywords: ['kombinatorika', 'számképzés', 'esetvizsgálat', 'oszthatóság'],
      solution: `Egy szám akkor osztható $5$-tel, ha $0$-ra vagy $5$-re végződik. Mivel a $0$ nem állhat elöl, bontsuk két esetre:

1. **Az utolsó jegy $0$:**
   - Százasok helyére bármelyik másik jegy kerülhet: $5$ lehetőség ($1, 2, 3, 4, 5$).
   - Tízesek helyére a maradék $4$ jegy: $4$ lehetőség.
   - Összesen: $5 \\cdot 4 = 20$ szám.

2. **Az utolsó jegy $5$:**
   - Százasok helyére nem kerülhet sem a $0$, sem az $5$: $4$ lehetőség ($1, 2, 3, 4$).
   - Tízesek helyére a $0$ már visszajöhet, így a maradék $3$ nemnulla + a $0$: $4$ lehetőség.
   - Összesen: $4 \\cdot 4 = 16$ szám.

A két eset együtt: $20 + 16 = \\mathbf{36}$ szám.

*A 40 akkor jön ki, ha a 2. esetben elfelejtjük, hogy a 0 nem állhat elöl ($5 \\cdot 4 \\cdot 2$); a 32 pedig akkor, ha a 0-t a középső helyről is kizárjuk.*`
    }
  }
};
