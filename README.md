# Maltais Family Atlas

Family history for Darren Maltais, built around Raymond St. Jacques and Anna Marie Royer, Thomas Maltais and Amanda Lavigne, and their extended families.

## Current edition — 10 December 2026

- 527 people, 542 parent relationships and 349 cited sources.
- A fan with up to twelve ancestor generations (thirteen including Darren), pedigree, timeline, and a new Paternal lines view following the Maltais, Gobeil, St. Jacques dit Cheval, Royer and Lavigne dit Rivard lines farther back.
- 44 preserved album images: 34 Beaumont photographs and 10 PAA reference copies, including some alternate copies of book photographs.
- 132 document images. Some are details, indexes or reproductions, not independent original events. Fifteen records have French readings and English translations. Two further contemporary newspaper reports are linked to their external original PDFs.
- Full book pages, citations, source limits, and 77 Google Maps place searches.

Compiled ancestry remains provisional. Reading an early ancestor’s record does not prove every connecting generation. Dit/dite names are kept per person and source. Cousins can be found in the album and search, and do not occupy positions in Darren’s ancestor chart. Dates are qualified as baptism, burial, reported or disputed where appropriate.

The Beaumont book is a family-provided history published in 1985; its photographs and captions remain credited to the Beaumont History Book Committee. Parish and census copies retain their archival provenance. Photographs and documents are stored as separate files to preserve local copies.

## Files

The app is static HTML, CSS and JavaScript with no external runtime services. Fonts and images are bundled locally. Google Maps and original-source links open externally. Personal notes are saved in the visitor’s browser and can be exported.

The deployed project lives at the repository root. `research.json` and `data.js` are the synchronized base snapshot. The current app then applies `poitiers-sources.js`, `parish-updates.js`, `round6-originals.js`, `record-status.js`, `round7-work.js`, `albert-baptism.js` and `royer-newspapers.js`; exports include those supplements. `build.py` belongs to the earlier `dist` layout; adapt it before using it here. The app’s Save HTML control includes the current offline manifest.

Anna Marie’s father link is now supported by the original 23 June 1937 La Survivance wedding report (S348), which explicitly names Anna-Marie Royer, Raymond Saint-Jacques and their fathers. The report gives 7 June 1937 at Beaumont. S349, the 30 March 1955 funeral report, corroborates Alphonse’s St-Jacques daughter. Neither report names Anna Marie’s mother. The four-generation evidence map now has **19 supported links and 5 unresolved links**. See `research-log/2026-12-10-royer-newspapers/` for the exact readings and limits. The newspapers remain linked external scans; they do not check the full marriage-act box.

Research audits for this pass are in `research-log/2026-12-02-family-lines/`. The standalone HTML and full editable backup are supplied in the matching GitHub release.

## Deeper fan — 2 December 2026

The fan supports 2–12 ancestor rings, starts at eight on desktop and keeps the visitor’s chosen count. “Show all 12” reveals every currently researched ancestral depth. Twelve ancestor rings plus Darren in the centre represent thirteen generations. Outer rings are intentionally small; wheel and pinch zoom keep the selected area in place, up to 64×. Adjacent unresearched positions merge visually in the deep view to keep interaction responsive; each known chart position remains separately selectable. The pedigree retains its own generation count (up to eight).

## Provincial Archives and original records — 2 December 2026

Ten PAA online photograph reference copies retain exact catalogue references, provenance and the item-level expired-copyright descriptions. A8397 is displayed as Marie-Louise Lessard following the caption on Beaumont printed p.470 and Darren’s identification. The PAA title “Celestine Royer” and née Lessard description remain explicitly visible, with a comparison to the book and a research target for archival clarification. No correction has been submitted to PAA. Native online reference copies are small; do not describe them as archival master scans.

One new independent census record adds Alice Gobeil, age five, in Alexandre and Mathilde’s 1881 St. Alphonse household. The native scan, full relevant leaf and household detail are three views of that one record. It corroborates the existing 1895 marriage, without changing birth dates or promoting census co-residence into explicit parentage.

The Jeannine Goudreau fonds (PR3378), including the two 1990 Royer genealogies PR2010.0066/54–55, is recorded as an undigitized research lead. Precise parish-record targets and access failures are in `research-log/2026-12-02-primary-records/`; no blocked image was treated as reviewed evidence.

## More census households — 3 December 2026

Seven newly reviewed census households preserve full native pages and household details: Bagot Gobeils in1851/1852; Joseph/Nellie St.Jacques in1911; Alphonse and Jean/Elizabeth Royer households in1926; Thomas/Amanda, Adélard/Alice and Joseph/Nellie/Raymond households in1931. The1931 Thomas/Amanda page lists LéoG. and Marc, each one year old. Exact citations, readings and conflicts are in `research-log/2026-12-03-records/`. The Documents view can now filter census images by year. Existing1901 and1881 pages remain available. Further1891,1871 and1861 targets remain open.

Two1681 household scans are explicitly labelled later archival handwritten transcripts on C-2474, with F-765 recorded as the original-manuscript route. A1663 Royer–Targer marriage entry is preserved from a published reproduction, without treating the modern sidebar as original parentage evidence. A1955 DavidAlphonseRoyer government death-index candidate records20March1955, Edmonton; it remains a finding aid to the registration. The1926 mother recorded as Sophie is not silently renamed Zoé.

Grandparents RaymondSt.Jacques and AmandaLavigne use plain display names, including the fan. Other relatives’ existing name variants remain. No browser-compatibility changes were made. The other chat’s handoff is retained as a research guide; its unreviewed leads are not promoted into claims. One misleading1891 asset was rejected after visual review.

## Source checklist and older research — 3 December 2026

Sources now opens a person-by-person research checklist, with a separate Source archive view. Filter all ancestors, earlier ancestors, close family or everyone; filter by family group and coverage, open saved images directly, and download the current selection as CSV. Each profile has a Check source coverage link. The direct checklist URL uses `?view=checklist`.

The file-level audit distinguishes a person’s own birth/baptism, own marriage and own death/burial from being named as a parent, a census appearance, an index finding aid, candidate identity, later transcript or photograph. Across all513 profiles,40 have at least one audited original-record appearance:6 ownbirth/baptism subjects,6 ownmarriage subjects,1 owndeath/burial subject and21 census subjects, with overlap between categories. Grandparent marriage indexes do not check the full marriage-act box. The six ownmarriage subjects include three couples; two pages of an act remain one event.

The older Gobeil research now records the Geneviève/MargueriteBouchard conflict in the1855marriage abstracts and1959correction. A31January1855donation indexed under AlexandreGobeil, EugèneGobeil andGenevièveBOUCAHRD is a new finding-aid target, not a reviewed original. ForJosephMaltais/Luce, a2017article quoting a1938letter adds Grande-Baie as an alternate1845marriage search locality beside Baie-Saint-Paul; originalletter locatorP002-D10-P3 is retained. None of these leads adds proved parentage or a new original image. Detailed audits, precise targets and access outcomes are in `research-log/2026-12-03-checklist/`.

The deployed checkout does not include the earlier checklist script. Verify person/source IDs, evidence roles, local assets and data synchronization when changing the research.

## Resumed verification — 3 December 2026

Re-read both saved leaves of the 1895 Adélard Maltais–Alice Gobeil marriage and the household details of the seven recently added censuses. The 1895 act directly names Luce Larouche as Adélard’s mother, but does not name her parents or write Gauthier. Her unconnected earlier ancestry remains a documented research gap.

New source S283 is an official 1881 index candidate for Adélard, age 16, Bagotville Village: district 76, subdistrict N, p.4, family 18, reel C-13208, image e008152759, item 21813753. This locates the original precisely; the household image has not been reviewed or added to the census-image checklist. No birth dates, people or parent relationships were changed. The review and next targets are in `research-log/2026-12-03-resumed-review/`.

## Verified parish originals — 3 December 2026

Three full parish scans are now preserved: Alfred Adélard’s 1864 baptism B58, Joseph and Marie Luce’s 1845 marriage M20, and Luce’s 1897 burial S14. The baptism establishes birth on 26 October 1864 and mother Luce Gauthier dite Larouche. The marriage verifies Joseph’s parents François Maltais/Marguerite Harvey and Luce’s parents Jean Gauthier dit Larouche/Adélaïde Otis, filling the previously open branch. Their own earlier dates and parentages remain qualified. The burial states age 74 and gives no separate death date.

Adélard’s 1881 household was visually read through FamilySearch; download is contract-disabled, so no local census scan or saved-image checklist box is claimed. Exact readings, source provenance, conflicts and next targets are in `research-log/2026-12-03-parish-originals/review.md`. These new originals supersede the corresponding pending statuses in the earlier review logs.

Across the current 515 profiles, 44 have an audited original-record appearance. The new scans give Adélard his own baptism, Joseph and Luce their own marriage, and Luce her own burial. The four parents named in the marriage receive named-parent coverage.

## Direct lines and historical stories — 4 December 2026

Two full original marriages are added: Jean Royer/Zoé Brochu,17July1855,and Uldaric Lavigne/Marguerite Dubois,3August1852. Élisabeth/IsabellePépin and AlexisLavigne/Rivard remain explicit identity questions. A supplied AD-17 baptism excerpt for MarieTarger is saved with its limited context. ZoriaBrochu is the family-preferred name; Zoé remains a recorded variant and the earlier confident Sophie census reading is withdrawn.

Four historical story cards reuse cited research and actual documents. They distinguish event evidence from provisional descent. The historical-stories and notarial/newspaper handoffs are consolidated into a research queue with exact retrieval targets. No inventory contents, newspaper matches, named ship, named battle or royal descent is newly asserted. See `research-log/2026-12-04-direct-lines-stories/review.md`.

## Lavigne originals — 4 December 2026

Added the full Gentilly originals for Alexis Rivard dit Lavigne/Julie Poisson’s marriage (9 October 1821, S292) and Uldaric’s birth and baptism (5 July 1826, S293). Their comparison with the 1852 marriage strongly supports the Lavigne/Rivard surname connection. Three earlier named-parent links now have original support. The mother Isabelle Roireaux versus compiled Marie-Élisabeth remains an explicit identity question. Albert’s connecting baptism remains open.

The returned O01–O08 findings were reviewed; their indexes and proposed matches remain retrieval leads. See `research-log/2026-12-04-lavigne-originals/review.md`.

Joseph Royer’s original Lambton burial S294 distinguishes death (23 August 1882) from burial (25 August). His parents are deceased Jean Royer and Zoé Brochu. Alphonse’s connecting baptism remains open.

## Roireau originals and round-two review — 4 December 2026

Added the full original 1783 Deschaillons marriage of François Rivard dit Lavigne/Élisabeth Roireau and Marie-Élisabeth Laliberté’s 1762 baptism. Matching parents support those events and two parent links; the Isabelle wording in Alexis’s 1821 marriage stays qualified. The returned R2-01–R2-06 handoff is reconciled in the research queue with originals distinguished from abstracts, search extracts and unsent requests. See `research-log/2026-12-04-roireau-originals/review.md`.

## Royer and Rivard birth originals — 4 December 2026

Added David Alphonse Royer’s 1871 baptism, the Jean/Zoé Royer 1871 household and Alexis Rivard dit Lavigne’s 1800 baptism. Alphonse’s birth is corrected to 30 July 1871 and both parent links now have direct baptism evidence. Alexis’s original confirms birth and baptism 2 February 1800; his mother’s Isabelle/Marie-Élisabeth identity remains qualified. Albert’s search remains open. The handwritten Gentilly index is preserved as a finding aid, with no duplicate event. See `research-log/2026-12-04-birth-originals/review.md`.

## Completed handoff integration — 4 December 2026

Published the pending Royer/Rivard birth update after independently re-reading the saved originals. Reconciled R2-07–R2-12 into the research queue and preserved the full returned report. Added S301, a published archival abstract supporting Cheval’s December 1749 commission, with the September conflict retained. Updated Alphonse’s visible story and evidence note to reflect his verified baptism. No new people, parent links or primary-coverage checkmarks arise from the second handoff. See `research-log/2026-12-04-round2-completion/review.md`.

## Gauthier and Otis family — 4 December 2026

Added ten ancestors and ten parent links from three original Baie-Saint-Paul marriages: Jean Gauthier/Adélaïde Otis (1815), Gaspard Gauthier/Jeanne Bettez (1793, two scans), and Jean Otis/Thérèse Grenon (1777). Both parents above Jean and Adélaïde are filled, along with six ancestors in the next generation. The documents and person checklist distinguish spouses from named parents. Compiled vital dates are explicitly qualified; none earns an original birth/death checkmark.

Gaspard’s parents remain open: the compiled 1779 first-marriage attribution conflicts with the groom Antoine written in the retrieved entry. His 1755 baptism is the next target. The original 1793 act confirms a former wife Thérèse Tremblay, kept separate from Jean’s mother Jeanne Bettez. See `research-log/2026-12-04-gauthier-family/review.md`.

## Jean Gauthier’s baptism — 5 December 2026

Added the full original 7 March 1794 baptism, S311. It states birth that day and names Gaspard Gauthier Larouche and Marie-Jeanne Bettez. The matching parents support the identification with adult Jean; extra given names Étienne Gaspard, initial J. and the obscured first-name wording at the inner binding remain visible in the reading. The checklist counts one birth/baptism event. Gaspard’s 1755 date and parentage remain open; a competing December date is a retrieval lead only. See `research-log/2026-12-05-jean-baptism/review.md`.

## Round 3 retrieval review — 5 December 2026

Reconciled all eight returned research tasks and preserved the full report. Independently checked the1783Malteste compilation, FrançoisRivard’s first-spouse profile and EdmondSt-Jacques’s collateral baptism locator. Improved direct-line retrieval targets, alternate surnames and date conflicts are labelled as leads. No target original was supplied or newly reviewed, no person or parent edge added, and no original checklist count changed. FamilySearch redirected the1783image anchor to sign-in; original review awaits restored access. See `research-log/2026-12-05-round3-review/review.md`.

## Direct Maltais marriages — 5 December 2026

Added the complete original marriages of Jean-Marie Maltais/Marie-Charlotte Dallaire (7 July 1783, S316) and François Malteste/Marguerite Hervey (8 February 1814, S317, two spreads). Both acts name all four parents. Eight existing parent links now have original support, continuing the documented Joseph → François → Jean-Marie → Jean-Baptiste line. No person or parent edge is added. The separate birth-date conflicts remain unresolved. The document reader, source checklist and offline manifest include all three unchanged JPEGs.

FamilySearch access was available in this session. The earlier sign-in status is historical. The 1783 target is image 145 of 651; the 1814 opening and continuation are images 570–571 of 623. The 1783 navigation anchor 147 is a different spread, and the 1813 Pierre Malteste/Marie Boul[e]y marriage at image 556 is excluded. See `research-log/2026-12-05-maltais-marriages/review.md`.

## The immigrant’s 1753 marriage and the 1756 identity question

S318 preserves the complete13November1753Malteste/Gagnon marriage. It names François Nicolas Malteste and Marie Anne Roland, of Saint-Hilaire, Poitiers, as the groom’s parents, and Joseph Gagnon/Marie Magdeleine Tremblay as the bride’s parents. Two existing French parent links now have original support; two newly documented Gagnon parents add P526/P527 and R541/R542, with no invented vital dates. Saint-Hilaire is parish affiliation, not independently established birthplace.

The11May1756baptism S319 names the right parent couple and birth the previous day, but the child’s given name is damaged. The later index S320 writes Malteste Jos. Identification with adult Jean-Marie therefore remains unresolved; P67 receives no verified own-birth checkmark. S321 separately preserves Jean-Baptiste’s same-day witness signature at the Martel/Gagnon wedding. See `research-log/2026-12-05-maltais-1753/review.md`.

## Round4 review — 6 December 2026

Two French originals are now preserved as candidate associations: Jean Marie Malteste’s1728Combourg baptism and the1720Saint-Étienne wedding of François Malteste and Marie-Françoise Rolland. No person is renamed, no earlier parent link is promoted, and neither candidate creates a verified own-event checkmark. The Canadian1783marriage already had the correct Saint-Louis-de-l’Isle-aux-Coudres locator.

The1756given name is described as blank or illegible, with omission versus deterioration unresolved. A four-event comparison connects the later6Vindex group to manuscriptp.43 without identifying the physical copy. Two complete Tanguay pages preserve an older derivative Jean-Marie attribution. The SGQ exchange listing and official Panet collection CN301,S205 are recorded as finding aids; the29May and2June1784original minutes remain unread.

The atlas has527people,542parent links,326sources and118document images. Own-event coverage remains unchanged. The French record readings, source-image hashes, provenance and validation are in `research-log/2026-12-06-round4/` and `research-log/2026-12-06-combourg-1728/`.


## Record-status reconciliation — 10 December 2026

Reconciled twelve already-reviewed tasks whose queue entries still appeared unfinished. The checklist no longer asks for Joseph and Luce’s already-saved 1845 marriage as a new older-generation target. Its audit date follows the current data. No existing person or parent link is added or promoted by this pass.

Anna Marie’s own account of Youville attendance, relayed by Darren, is recorded as family testimony (S341), with approximately 1923–1932 explicitly tentative. External LAC citations S342/S343 identify the reviewed 1931 Anna and 1926 Mary census rows. Both remain identity candidates; the 1926 age and parental-birthplace conflicts remain visible. They do not create saved-image or direct-parentage coverage. No private census copy, school packet, request form, email address or archive correspondence is published. Her direct parentage record and personal pupil/admission file remain outstanding.

The main Round 6 originals S337–S340 are already integrated and not reassigned. The remaining nearer-family priorities are Anna Marie’s direct parent connection, Albert’s connecting birth/household, and the Albert–Hélène/Nellie marriage/name bridge. See `research-log/2026-12-10-record-status/`.

Round 7 Work retrieved Mary Louise Royer’s 1923 Beaumont death-index candidate (registration 2646, S344) and the 21 March 1955 EPL obituary-index locator for David Alphonse Royer (S345). Neither proves Anna Marie’s parentage. The new complete index page is preserved, and no parent edge is upgraded. See `research-log/2026-12-10-round7-work/`.

Albert’s original baptism S346 is now reviewed: Joseph Albert, born and baptized 15 September 1869, B73, folio 241 recto, Saint-Calixte-de-Plessisville. It explicitly connects him to Uldaric Lavigne and Marguerite Dubois. The four-generation evidence map moves from 16/8 to 18 supported / 6 unresolved links. The 1902 marriage, Hélène/Nellie identification and Amanda’s mother remain unresolved. See `research-log/2026-12-10-albert-baptism/`.
