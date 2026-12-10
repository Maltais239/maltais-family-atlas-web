'use strict';

// The target entry on each register spread, with uncertain readings in brackets.
(() => {
  const texts = {
    "1755-Francois-Lavigne-Conditional-Baptism.jpg": {
  "french": "L’an mil sept cent cinquante-cinq, le trentième jour de mars, par nous soussigné prêtre missionnaire de St Pierre, seigneurie les Becquets, de l’agrément de messire [Morisseaux ?], prêtre curé de Champlain, [quelques mots peu lisibles] par un billet de sa part, a été baptisé sous condition avec les cérémonies prescrites par notre mère Ste Église François Lavigne, né du dix-huit de février de l’année [présente], ondoyé par un étranger passant, fils de Joseph Lavigne et de Marie Joseph [Richard], sa légitime épouse.\n\nLe parrain a été François Rivard dit Lavigne et la marraine Élisabeth Maillot, femme d’Antoine Paris, tous de la paroisse de Champlain, seigneurie de Gentilly, lesquels ont déclaré ne savoir signer de ce enquis, lecture faite suivant l’ordonnance.\n\n[Signature] J. B. Gatien, prêtre missionnaire.",
  "english": "On 30 March 1755, we, the undersigned missionary priest of Saint-Pierre in the Becquets seigneury, with the consent of Messire [Morisseaux?], parish priest of Champlain, conveyed in a written note [some wording is unclear], conditionally baptized François Lavigne with the ceremonies prescribed by the Church. He was born on 18 February of the [present] year and had received an emergency baptism from a passing stranger. He was the son of Joseph Lavigne and Marie Joseph [Richard], his lawful wife.\n\nThe godfather was François Rivard dit Lavigne, and the godmother was Élisabeth Maillot, wife of Antoine Paris. All were described as of the parish of Champlain in the Gentilly seigneury. When asked, they declared that they could not sign, after the entry had been read in accordance with the ordinance.\n\n[Signature] J. B. Gatien, missionary priest."
},
    "1786-Clement-Royer-Louise-Lacroix-Marriage.jpg": {
  "french": "Le vingt-quatre octobre mil sept cent quatre-vingt-six, après la publication de trois bans de mariage au prône de la messe paroissiale entre Clément, fils de Joseph Royer et de défunte Geneviève Therrien, de cette paroisse, d’une part, et Louise, fille de Pierre Lacroix et de Geneviève Bélanger, aussi de cette paroisse, d’autre part, ne s’étant trouvé aucun empêchement au dit mariage, vu le consentement de Joseph Royer, père de l’époux, nous soussigné prêtre vicaire de St Charles avons reçu leur mutuel consentement par paroles de présent et leur avons donné la bénédiction nuptiale suivant les cérémonies prescrites par notre mère Ste Église.\n\nEn présence de Pierre Lacroix, père de l’épouse, Étienne Couture, Clément [Bél… ?], Gabriel Couture, Pierre Goulet et autres parents et amis, qui tous ont déclaré ne savoir signer de ce requis, lecture faite.\n\n[Signature du prêtre.]",
  "english": "On 24 October 1786, after three marriage banns had been announced at the parish Mass, Clément, son of Joseph Royer and the late Geneviève Therrien, of this parish, married Louise, daughter of Pierre Lacroix and Geneviève Bélanger, also of this parish. No impediment to the marriage was found. With the consent of Joseph Royer, the groom’s father, we, the undersigned priest and curate of Saint-Charles, received their mutual consent and gave them the nuptial blessing according to the ceremonies prescribed by the Church.\n\nPresent were Pierre Lacroix, father of the bride; Étienne Couture; Clément [Bél…?]; Gabriel Couture; Pierre Goulet; and other relatives and friends. All declared that they could not sign when requested, after the entry had been read.\n\n[Priest’s signature.]"
},
    "1805-Royer-Pepin-Marriage.jpg": {
  "french": "Le trente juillet mil huit cent cinq, après la publication de trois bans de mariage au prône de la messe paroissiale par trois dimanches consécutifs, entre Clément Royer, veuf de feue Marie Louise [Lacroix ?], de cette paroisse, agriculteur, et Isabelle Pépin dite Lachance, fille mineure de Charles Pépin dit Lachance et d’Angélique Hély dite Breton, ses père et mère aussi de cette paroisse, n’ayant découvert aucun empêchement à ce mariage, nous soussigné prêtre curé de St Charles, après avoir pris le consentement des parents, avons reçu le mutuel consentement des époux.\n\nEn présence de Jean Baptiste Royer, de Joseph Royer et de Jean Royer, frères de l’époux, de Charles Pépin, père de l’épouse, d’Étienne Pépin, frère de l’épouse, et de Louis [Rigaud… ?], lesquels n’ont su signer.\n\n[Renvoi] Leur avons donné la bénédiction nuptiale.\n[Signature] J. Bte Perras, prêtre.",
  "english": "On 30 July 1805, after three marriage banns were announced at the parish Mass on three consecutive Sundays, Clément Royer, a farmer of this parish and widower of the late Marie Louise [Lacroix?], married Isabelle Pépin dite Lachance. She was a minor, daughter of Charles Pépin dit Lachance and Angélique Hély dite Breton, her father and mother, also of this parish. No impediment to the marriage was found. The undersigned parish priest of Saint-Charles obtained the parents’ consent and received the spouses’ mutual consent.\n\nPresent were Jean Baptiste Royer, Joseph Royer and Jean Royer, brothers of the groom; Charles Pépin, father of the bride; Étienne Pépin, brother of the bride; and Louis [Rigaud…?]. They did not know how to sign.\n\n[Insertion] We gave them the nuptial blessing.\n[Signature] J. Bte Perras, priest."
},
    "1779-Rivard-Lavigne-Genest-Marriage.jpg": {
  "french": "L’an mil sept cent soixante-dix-neuf, le quinze de février, après avoir publié par trois dimanches consécutifs les bans de mariage d’entre François Rivard dit Lavigne, fils de Joseph Rivard dit Lavigne et Marie Josette Richard, ses père et mère, de la paroisse de Gentilly, d’une part, et Élisabeth Genest dit Labarre, fille de [prénom incertain] Genest dit Labarre et de Marie Catherine [Bourgeois ?], ses père et mère, de la même paroisse d’autre part, nous soussigné missionnaire de la dite paroisse des Becquets, certifiant qu’il ne s’est découvert aucun empêchement ni civil ni canonique, comme il paroît par le certificat du Révérend père [nom incertain], missionnaire de la paroisse de Bécancour et de Gentilly, en conséquence de leur consentement de mariage, et leur avons donné la bénédiction nuptiale suivant l’usage et coutume de notre mère la Sainte Église.\n\nEn présence, de la part de Joseph Rivard dit Lavigne, père, Joseph Rivard, Antoine Rivard, frères, François [Courchesne ?], oncle, Joseph Thibodeau, témoin; et de la part de l’épouse, Joseph Genest dit Labarre, François [Gr… ?], frère, [Mar… ?], oncle, Ignace [Bourbon ?], François [Bourche… ?], Michel [L… ?], témoins, et plusieurs autres; quelques-uns ont signé et les autres ont déclaré ne savoir signer de ce requis.\n\n[Signature du missionnaire et signature de François Rivard.]",
  "english": "On 15 February 1779, after marriage banns were published on three consecutive Sundays, François Rivard dit Lavigne, son of Joseph Rivard dit Lavigne and Marie Josette Richard, his father and mother, of the parish of Gentilly, married Élisabeth Genest dit Labarre, daughter of [given name uncertain] Genest dit Labarre and Marie Catherine [Bourgeois?], her father and mother, of the same parish. The undersigned missionary of Les Becquets certified that no civil or canonical impediment had been found, as shown by the certificate of the Reverend Father [name uncertain], missionary of Bécancour and Gentilly. After receiving their consent to marriage, he gave them the nuptial blessing according to the usage and custom of the Church.\n\nWitnesses named on the groom’s side include Joseph Rivard dit Lavigne, his father; Joseph Rivard and Antoine Rivard, his brothers; François [Courchesne?], an uncle; and Joseph Thibodeau. On the bride’s side are Joseph Genest dit Labarre, François [Gr…?], a brother, [Mar…?], an uncle, Ignace [Bourbon?], François [Bourche…?], Michel [L…?], and others. Some signed; the others declared that they could not sign when requested.\n\n[The missionary’s signature and François Rivard’s signature.]"
},
    "1878-St-Jacques-Louise-Cordelia-Baptism.jpg": {
  "french": "Le vingt-neuf octobre mil huit cent soixante-dix-huit, nous, prêtre soussigné, avons baptisé Marie Louise Cordélia, fille née aujourd’hui du légitime mariage de Michel St-Jacques, cultivateur, et de Marie Célina Labrosse, de cette paroisse. Parrain Ovide St-Jacques, de cette paroisse; marraine Angélique Beaulieu, épouse du parrain, qui, ainsi que le père, ont signé.\n\n[Signatures] Angélique Beaulieu. Ovide St-Jacques. Michel St-Jacques. [Thibierge], prêtre.",
  "english": "On 29 October 1878, we, the undersigned priest, baptized Marie Louise Cordélia, a girl born today of the legitimate marriage of Michel St-Jacques, farmer, and Marie Célina Labrosse, of this parish. The godfather was Ovide St-Jacques, of this parish, and the godmother was Angélique Beaulieu, wife of the godfather. They and the father signed.\n\n[Signatures] Angélique Beaulieu. Ovide St-Jacques. Michel St-Jacques. [Thibierge], priest."
},
    "1883-St-Jacques-Joseph-Jeremie-Emile-Baptism.jpg": {
  "french": "Le deux décembre mil huit cent quatre-vingt-trois, nous, prêtre soussigné vicaire, avons baptisé Joseph Jérémie Émile, né ce jour du légitime mariage de Michel St-Jacques, cultivateur, et de Marie Célina Labrosse, de cette paroisse. Parrain Jérémie St-Jacques, cultivateur; marraine Rose de Lima Lefebvre, son épouse; tous ont signé avec nous, lecture faite.\n\n[Signatures] Jérémie St-Jacques. Rose de Lima Lefebvre. Michel St-Jacques. [Signature du prêtre.]",
  "english": "On 2 December 1883, we, the undersigned priest and curate, baptized Joseph Jérémie Émile, born this day of the legitimate marriage of Michel St-Jacques, farmer, and Marie Célina Labrosse, of this parish. The godfather was Jérémie St-Jacques, farmer, and the godmother was Rose de Lima Lefebvre, his wife. All signed with us after the entry was read.\n\n[Signatures] Jérémie St-Jacques. Rose de Lima Lefebvre. Michel St-Jacques. [Priest’s signature.]"
},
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
