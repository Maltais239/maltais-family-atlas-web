'use strict';

// The target entry on each register spread, with uncertain readings in brackets.
(() => {
  const texts = {
    '1700-Rolland-Marie-Francoise-Baptism.jpg': {
      french: `Le treize décembre mil sept cent a esté baptisée Marie Françoise, fille de M. Nicolas Rolland et de dame Marie Anne Vergnault, son épouse, née de [douze ?].

A esté parrein sieur René Vergnault, [menuisier ?], et marreinne dame Françoise Cochet, femme de sieur [nom incertain], marchand. Le dit Vergnault a déclaré ne scavoir signer.

[Signatures] Françoise Cochet. [Baignoux ?], curé.`,
      english: `On 13 December 1700, Marie Françoise was baptized. She was the daughter of Monsieur Nicolas Rolland and Dame Marie Anne Vergnault, his wife, and was born on the [12th?].

The godfather was Sieur René Vergnault, [a joiner?], and the godmother was Dame Françoise Cochet, wife of Sieur [name uncertain], a merchant. Vergnault declared that he did not know how to sign.

[Signatures] Françoise Cochet. [Baignoux?], parish priest.`
    },
    '1723-Malteste-Nicolas-Francois-Baptism.jpg': {
      french: `Le second jour de mars mil sept cent vingt-trois a esté baptisé Nicolas François, né du jour de hier, fils de M. François Daniel Malteste et de damoiselle Anne Marie Françoise Roland, son épouse, de cette paroisse.

A eu pour parrein Pierre [Dablé ?] et pour mareinne Françoise [nom incertain], qui ont déclaré ne scavoir signer.

[Signatures] François Malteste. Demarconnay, curé.`,
      english: `On 2 March 1723, Nicolas François was baptized. He was born the previous day, the son of Monsieur François Daniel Malteste and Demoiselle Anne Marie Françoise Roland, his wife, of this parish.

His godfather was Pierre [Dablé?] and his godmother was Françoise [surname uncertain]. They declared that they did not know how to sign.

[Signatures] François Malteste. Demarconnay, parish priest.`
    },
    '1725-Malteste-Marie-Louise-Baptism.jpg': {
      french: `Le quatorzième jour de septembre mil sept cent vingt-cinq a esté baptisée Marie Louise, née du jour de hier, fille de François Daniel Malteste et de Marie Françoise Roland, son épouse, paroissiens de céans.

A eu pour parrein Joseph [nom incertain] et pour mareinne Jeanne Louise [Dablé ?]. Le parrein a déclaré ne scavoir signer.

[Signatures] Jeanne Louise [Dablé ?]. [Signature du curé partiellement masquée.]`,
      english: `On 14 September 1725, Marie Louise was baptized. She was born the previous day, the daughter of François Daniel Malteste and Marie Françoise Roland, his wife, parishioners here.

Her godfather was Joseph [surname uncertain] and her godmother was Jeanne Louise [Dablé?]. The godfather declared that he did not know how to sign.

[Signatures] Jeanne Louise [Dablé?]. [Parish priest’s signature partly obscured.]`
    }
  };

  const download = document.querySelector('#image-download');
  const context = document.querySelector('#record-context');
  const template = document.querySelector('#record-transcription-template');

  function showDocumentText() {
    context.querySelector('.record-transcription')?.remove();
    const text = texts[download.download];
    if (!text) return;

    const section = template.content.cloneNode(true);
    section.querySelector('[lang="fr"]').textContent = text.french;
    section.querySelector('[lang="en"]').textContent = text.english;
    context.prepend(section);
  }

  // The reader sets the download filename each time it opens a record or changes page.
  const observer = new MutationObserver(showDocumentText);
  observer.observe(download, { attributeFilter: ['download'] });
})();
