# Round4 integration review — 6 December 2026

Baseline: e9ff22b5a112d817754a5893209075aa77b137d4. Submitted findings are preserved separately in this directory. The source package was checked before integration: all11 reported image hashes, byte counts and dimensions matched. Analysis crops remain reading aids, not new source records.

## Independently checked in this review

- The unchanged1720JPEG names François Malteste and Marie-Françoise Rolland. The bride’s given name is legible both in the body and signature. The groom’s parents are deceased François Malteste and Marie Bruneau; the bride’s parents are Nicolas Rolland and Marie Anne Vergnaud. Further witness identities are not mapped. The dated certification reads10January1720; the body does not supply a second opening event-date formula.
- The live Vienne viewer confirmed Saint-Etienne, collection communale3226,1710–1736, view49/141. Its reuse notice explicitly said Etalab2.0 with source/reference credit. The complete left-page wedding includes signatures and certification; the adjacent supplied images are context, not missing continuation pages. Only the complete unchanged1181JPEG is added to the document gallery.
- BAnQ’s live Advitam78327 confirmed Jean-Antoine Panet,1772–1786,CN301,S205, with partial digitization and repertory instrument300423. The collection microfilm173 is not recorded as an individually verified minute locator. No S215 citation is adopted. No notarial image route was retried after Round4’s reported robot-check barrier; neither original1784minute has been read.
- The SGQ notarial transcription index was independently read at PDF/printedp.72. Its Panet section lists the29May1784exchange between Jean-Marie Maltais and Pierre Lachaume. This is a finding aid, not a reading of the transcription or minute.
- The supplied1756baptism/index copies match the already-published assets. The missing given name is blank or illegible; physical deterioration is not established. Four index entries at6V correspond to the p.43 event group: Girard M.Anne burial, Martel Jos. baptism, Malteste Jos. baptism and Tremblay Jean baptism. This strongly associates the index with this group or an equivalent copy; it does not identify the physical copy or resolve the name.
- Tanguay’s public-domain volume5 subset was downloaded from the supplied public URL. Whole PDFpages93–94 were rendered at150dpi and visually read as printedpp.479–480. The family begins lower right on479 and continues upper left on480; both pages are preserved. Jean-Marie’s baptism is assigned to11May1756, with the7July1783Dallaire marriage at L’Île-aux-Coudres. These are derivative statements and do not explain the name gap or Jos. index. Other dates and spellings in Tanguay are not adopted.
- The app already cited the1783original marriage at Saint-Louis-de-l’Isle-aux-Coudres correctly. Round4’s parish clarification therefore requires no change to S316’s established locator.

## French record identities remain qualified

S322 preserves the Combourg1728record retrieved in this Work thread: Jean Marie Malteste, born18January and baptized20January, son of François Malteste and Marie Anne Rolland. The image is a lossless assembly of56official public tiles at the supplied maximum resolution, not an archive-provided whole-image download. No crop, resizing or retouching was applied. Its earlier tile provenance is retained in the neighbouring Combourg research directory; that manifest now points to the single asset copy. Ille-et-Vilaine’s public reuse terms were checked and the archive/image reference credited.

The1728Jean-Marie-to-Canadian-Jean-Baptiste bridge still relies on the published account until the1784notarial acts are inspected. S322 therefore associates P69/P71/P72 as candidates and gives none of them a verified own birth or named-parent appearance from this French record.

S323 preserves the reported1720parental marriage candidate with the literal Marie-Françoise bride name. Marie-Françoise is not added as an alias of P72, and P72 is not renamed. Neither Nicolas nor Daniel is added to the groom’s literal name. P71/P72 receive candidate associations only; no verified own marriage, earlier parent-link upgrade, new person or new relationship is created.

S324 is the SGQ exchange index; S325 is the two-page Tanguay family entry; S326 is the official Panet collection catalogue. None is counted as a newly reviewed original notarial minute.

## App changes and evidence roles

- Add sources S322–S326 and four gallery images: two candidate French originals and two complete printed Tanguay pages.
- Update S319/S320 and the reader/audit notes to distinguish blank or illegible name from proven damage, preserve Jos., and explain the event-group comparison.
- Keep P67 a candidate for the1756child. No Joseph child is invented; no Jean-Marie name is inserted into the transcription.
- Update the French record queue: the1728record is retrieved, but identity remains pending; the1720couple and1719contract still need resolution; the29May exchange and2June notoriety remain original-record retrieval targets.
- Refresh the Combourg timeline/place descriptions to reflect the retrieved candidate rather than an unqualified immigrant birth. Update the footer, cached-data tags and offline asset manifest.
- Correct stale claim C043, whose note still said the1753wedding was unread despite S318. Claim C044 keeps the1728identity qualified and distinguishes birth from baptism.

All527people,542parent links, names, vital-date displays and aliases remain unchanged. Parent-edge evidence statuses are unchanged. The app now has326sources and118document images, including76images classified as original records. Candidate French images increase the image count, not verified-person event coverage.

The actual AtlasChecklist implementation was run against baseline and new data: every person’s primaryCount and ownCount is identical. Own-event subject counts remain13birth/baptism,28marriage,2death/burial and22census. Both French candidates and the Tanguay attribution are excluded from verified event roles.

## Next retrieval

Complete29May1784exchange, BAnQ Québec,CN301,S205,Jean-Antoine Panet, with Pierre Lachaume, followed by2June1784notoriety. Locate each minute number through the1783–1784repertory before claiming an original-page reading. The Marie-Françoise/Marie-Anne discrepancy and missing1756given name remain open.

## Reproducible checks

From the repository root: `node research-log/2026-12-06-round4/validate.js`. Results are in validation.json; scan acquisition details and exact SHA-256 values are in scan-integrity.json. No copyrighted journal PDF or robot-check HTML is included as a gallery image.
