# Beaumont wider-family photographs — 2 December 2026

20 additional, visually checked photographs are ready in `assets/`, with 21 complete source-page images. `cousin-photo-catalogue.json` contains file hashes, printed/PDF page numbers, crop coordinates in PDF points, normalized caption transcriptions, pictured local person keys, and separate connected ancestor IDs. `collateral-people.json` proposes 35 local-history-supported profiles and 40 parent links.

The original PDF is the family-provided `3wh_ocr.pdf` (568 pages). Every selected printed folio was checked visually. PDF page = printed page + 4. Full pages use a 2200-pixel long edge; photograph crops use up to 1600 pixels. Crops preserve the original photographs without generated content, added features, reconstructed faces, or AI enhancement. The output contact sheet was reviewed after extraction.

## Integration

- Assign new stable person IDs to the 35 `local_key` values; these profiles are collateral relatives, not additional direct ancestors.
- `person_ids` in each photo is intentionally empty until the owner maps its `depicted_person_keys` to newly assigned IDs.
- `related_existing_person_ids` identifies how the photograph connects to the existing tree. These ancestors do not necessarily appear in the photo. Label them “Connected through,” separately from people pictured.
- Keep the full-page assets already present in the application when a filename duplicates one of this extraction’s source pages. The new and old versions reproduce the same printed page, with different JPEG hashes/resolutions.
- The marriage/spouse information is in profile notes. It must not be added to an application array that is defined to contain parent links only.
- The captions identify many additional children. Their names are searchable in metadata; no face recognition, present-day identity search, inferred legal status, or automatic new child profiles are used.

## Corrections and uncertainties discovered

1. **Existing IMG11: Eugénie’s surname.** Printed p.509 clearly identifies Edmond Vallée’s second wife as the widow **Eugénie Coffee, née Calage**, from Montpellier, France. Both languages agree. The current album’s “Eugénie Gendron” is unsupported by this page and should be corrected. She is not Nellie’s mother Évangéline Picard. New profile `C-EUGENIE-CALAGE` preserves Coffee/Vallée aliases.
2. **Achille Royer:** his own account p.468 says born Lambton, while his parents’ account p.475 says eldest son born Bartlett, New Hampshire. The p.468 narrative says marriage 23 November 1915, while its wedding caption says 1920. Selected portrait is undated and these facts remain qualified. The phrase “Anna Marie was like a daughter” is not evidence of legal adoption.
3. **Adélard Royer:** p.469 says birth1890; his parents’ account p.475 says1891. The first wife is written Alvina and Alida Fournier, with conflicting first marriage years1918/1920. Do not merge the first wife with second wife Marie-Anne Taillefer.
4. **Henri and Colombe Royer:** p.476 gives30October1912, p.474 gives31October1912 for the wedding. Use year1912 unless independently checked.
5. **Wilfrid Royer and Elizabeth Charbonneau:** the wife’s own account pp.482–483 gives21November1932; p.474 says21October1932. The wedding group is captioned only1932 and does not resolve the month. Other wedding guests are unnamed.
6. **René Lavigne:** French p.382 says age79 at death; birth26January1903/death13May1979 and English p.383 age76 agree. Profile preserves this discrepancy.
7. **Wilfrid Vallée:** he is Nellie’s paternal half-brother, with mother Eugénie rather than Évangéline. On p.512, French calls John Zolkivski a foster child and English says adopted; no legal conclusion is drawn.
8. **Raymond Maltais images pp.433–434 omitted.** The sibling list on p.432 places Raymond with Adélard/Alice’s children, but p.434 English calls him son of Wilfrid. Additional identity checking is needed before new profile/photo association.
9. **Jean and Zoé Royer:** the1885marriage year on p.475 conflicts with their children’s earlier births. This later account is not marriage proof.
10. **Émile St. Jacques / farm image:** the portrait inset is part of the book’s layout. Do not interpret it as a person physically standing in the farm scene.

## Selection

- Lavigne/LeBlanc: Aimé and Jeannette’s1958family; René and Carméline’s family; Amédée riding a bicycle at ninety; Arthur and Graziella’s1937family.
- Maltais: Ernest and Blanche’s wedding; Ernest with sons Adélard, Henri and Hector in1966; Ernest and Françoise with Bobby.
- Royer: Achille/Zélia; Adélard/Marie-Anne’s family; André/Lucille’s family; Jean/Élise’s family; Henri/Colombe’s family; Marcel/Madeleine’s family; Omer/Joséphine; Philippe/Émilienne; Wilfrid/Elizabeth’s1932wedding and later family group.
- St. Jacques/Vallée: Émile inset with Joseph’s farm; Wilfrid/Alma’s1926wedding; their fiftieth anniversary.

All exact cousin degrees in metadata follow explicit, named parent chains in this book. Their evidence remains local history, not original civil or parish records. The central JeanRoyer(1859) is distinct from his father Jean-Baptiste and all older namesakes.
