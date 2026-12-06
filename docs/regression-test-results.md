# Regression test results

## Scope

This report preserves the original B-01 through B-20 identifiers from the Phase 3 baseline and records the post-correction results. Testing used static source checks, a production Vite build and headless Chromium served over HTTP. Phase 5 added a DEF-07 and DEF-08 regression pass without changing earlier results.

## Original baseline status snapshot

| ID | Baseline status |
| --- | --- |
| B-01–B-08 | PASS |
| B-09 | FAIL |
| B-10 | FAIL |
| B-11 | PASS |
| B-12 | FAIL |
| B-13 | PASS |
| B-14 | FAIL |
| B-15–B-17 | PASS |
| B-18–B-20 | NOT RUN |

## Results

| ID | Result | Evidence |
| --- | --- | --- |
| B-01 | PASS | All required sections and personal content remain present. |
| B-02 | PASS | All 94 page translation keys exist in English, Kazakh and Russian. |
| B-03 | PASS | Language switching updates visible text, `html lang`, title, description and portrait alt text. |
| B-04 | PASS | Selected Russian language persists after reload. |
| B-05 | PASS | Blocking local storage falls back to usable English content. |
| B-06 | PASS | Internal navigation targets and hero buttons continue to work. |
| B-07 | PASS | GitHub destination remains HTTPS with safe new-tab attributes. |
| B-08 | PASS | No horizontal overflow or element overlap at 360, 375, 768, 1024, 1280 and 1440 px in all three languages. |
| B-09 | PASS | Portrait dimensions and hero heading positions improved after correction. |
| B-10 | PASS | Closed mobile navigation no longer exposes hidden links to keyboard focus. |
| B-11 | PASS | One `h1`, semantic landmarks, skip link and translated portrait alt text remain valid. |
| B-12 | PASS | Previously failing contrast pairs now exceed 4.5:1. |
| B-13 | PASS | Reduced-motion mode keeps reveal content visible and disables meaningful animation. |
| B-14 | PASS | `.env` removed, ignore rules added, no secret markers or data-submission surface found. |
| B-15 | PASS | No production dependencies, remote assets or unnecessary network calls. |
| B-16 | PASS | Production build completed and local portrait asset resolved. |
| B-17 | PASS | Documentation and editable diagrams still match the implementation. |
| B-18 | NOT RUN | PlantUML and Mermaid renderers are unavailable. |
| B-19 | NOT RUN | Only Chromium is available; Firefox, Safari and Edge were not run. |
| B-20 | NOT RUN | Lighthouse is unavailable. |

## Additional regression check

| ID | Result | Evidence |
| --- | --- | --- |
| R-DEF-06 | PASS | The portrait stamp contains `AB` only; `2024—25` is absent from the source and production output. |
| R-DEF-07 | PASS | At 360, 375 and 402 px in all three languages the opened menu has an opaque background, covers the viewport below the header, locks body scroll; Escape restores focus to the menu button. |
| R-DEF-08 | PASS | The scroll indicator is absent from source and build; no element overlaps hero actions at 360–1440 px in any language. |

## Browser measurements

The corrected portrait retains the supplied 3:4 aspect ratio and is constrained by `max-height: min(72vh, 720px)`. Measured in headless Chromium at 360, 375, 768, 1024, 1280 and 1440 px in English, Kazakh and Russian, the portrait rendered between 280×373 px (tablet) and 484×645 px (large desktop) and no viewport showed horizontal overflow. Headings bottom edges stayed between roughly 300 and 594 px — inside the 900 px test viewport — including the longer Kazakh and Russian titles.

Keyboard checks confirmed that the closed mobile navigation is skipped (the hidden link could not take focus, the panel is `inert` while closed), and that opening the menu switches `aria-expanded` to true, clears `inert`, and closing via Escape restores focus to the menu button.

Re-verified behavior: Russian selection persisted across reload (`ayaulym-portfolio-language` stored `ru`, `html lang` restored to `ru` with the Russian title); with local storage blocked the page still loaded with English content; and under emulated reduced motion all reveal content stayed visible with a near-zero transition duration.

## Phase 5 additions

The Phase 5 build was re-checked after refactoring:

- B-01 through B-17 remained PASS (sections, translations — 93 page keys resolving into 94-key dictionaries — switching, persistence, storage fallback, navigation, GitHub link, hero/portrait geometry, closed-menu focus behavior, landmarks, contrast, reduced motion, `.env` absence, dependency/build checks, documentation accuracy).
- B-18 through B-20 remain NOT RUN (renderers, non-Chromium browsers, Lighthouse unavailable).
- R-DEF-07 and R-DEF-08 were added and PASS (see the table above).
- Desktop layouts at 1024, 1280 and 1440 px in all three languages render with no horizontal overflow, no scroll indicator, an uninert and visible desktop nav, and correct hero geometry.
- Secret scan of source and production output: clean; no environment files present.
- Production build: `dist/index.html` 16.57 kB, `dist/assets/index-BVMaxppU.css` 16.35 kB, `dist/assets/index-C2Y8twB6.js` 20.70 kB, `dist/assets/portrait-web-ght9BzWY.jpg` 105.15 kB.

## Limitations

No Lighthouse score, deployment evidence or cross-browser result is claimed. The platform's reason for restoring the local `.env` file cannot be proven from repository source alone.

## Phase 8.1 — Focused regression checks (actual results)

Executed 6 December, production build served locally, headless Chromium 156, focused suite (`phase8-checks.mjs`), 14 checks. Result: **PASS 14, FAIL 0**. The earlier comprehensive harness is retired; its timeout root cause (WebSocket event stringified instead of its payload read) is documented in the defect log. These checks cover the eight Phase 8.1 defects; broader Phase 6 carryover coverage (overflow matrix, menu overlay geometry, landmarks) was last verified in the Phase 5/6 documentation and was not re-run in this focused pass.

| Check | Result | Evidence |
| --- | --- | --- |
| 1-nav-icon-survives | PASS | House icon present on the Home link after EN→KK→RU→EN switching |
| 1-nav-home-kk | PASS | Home label renders «Басты бет» in Kazakh and "Home" in English |
| 1-quote-kk / 1-quote-ru / 1-quote-en | PASS (3) | Portrait quotation is localized in Kazakh and Russian; English retained |
| 1-dynamic-cards-kk | PASS | Album titles, project categories, technology aria-label, media filter buttons, clear button and education summary toggle all switch to Kazakh |
| 2-gallery-photos | PASS | All 8 album photos across all 5 albums load in the lightbox |
| 3-projects-heading | PASS | Ivory `rgb(255,253,248)` title with gold `rgb(206,184,143)` emphasis on the emerald background; full "From ideas to reality." text present |
| 4-media-filters | PASS | 8 initial visible cards; Anime filter shows exactly 7 with correct aria-pressed; back to All restores 8; empty state appears on a no-match search; "naruto" search shows 1; clear restores 8; show-more expands to 16 |
| 5-card-ratio | PASS | All measured media artwork ratios exactly 0.667 (2:3) |
| 6-explore-hidden-no-url | PASS | Dialog link hidden with empty href (no verified destinations exist); translated label present |
| 7-future-paragraph / 7b-future-ru | PASS (2) | All five theme paragraphs at full width (506 px) and left-aligned with their headings, in English and Russian |
| 4b-media-ru-visible | PASS | After language switch, all 16 shown media cards visible with a translated result count ("Показано 16 из 34") |

Build after fixes: `dist/index.html` 32.49 kB, CSS 36.35 kB, JS 87.37 kB, portrait plus 8 album photos present in `dist/assets/`. Secret scan of source and build output: clean; `.env` absent (removed again this phase per DEF-01).


## Final local verification — 2026-12-06

Method: offline inline preview (identical content and scripts; assets embedded); Chromium. This is not hosted verification.

| Check | Result | Evidence |
|---|---|---|
| T01 startup and dynamic rendering | PASS | 5 projects, 5 albums, 21 awards, 8 initial media cards |
| T02 static translation key coverage | PASS | All 180 DOM translation entries resolved in each language |
| T03 language switching | PASS | en, ru, kk: html lang, selected controls and dynamic cards |
| T04 anchor navigation | PASS | All local links resolve; 10 sections |
| T05 responsive width matrix | PASS | 21 language / width combinations, no horizontal overflow |
| T06 mobile navigation and keyboard | PASS | 402px, three languages, inert closed menu, Escape and focus restoration |
| T07 subject details | PASS | 9 topics × 3 languages; all expand and collapse |
| T08 timeline disclosure | PASS | Four stages, expandable narrative and correct state label |
| T09 photo albums / all image assets | PASS | 24 photo opens including all 8 photos in each language; captions and focus |
| T10 projects | PASS | Five project cards, four valid-looking HTTPS repo links, no undefined URL, details open |
| T11 media filtering and search | PASS | 36 items; category counts 4/6/7/13/6, search across languages, no-match, clear, show more |
| T12 media detail and external search action | PASS | Detail modal opens, explicit external search URL, closes and returns focus |
| T13 achievement filters and details | PASS | 21 awards / 5 filters / 3 languages; featured action and award metadata |
| T14 future layout | PASS | Five themes in three languages, proper text column on mobile and desktop |
| T15 portrait and semantic checks | PASS | Portrait loads; one h1; meaningful nonempty alt text |
| T16 reading progress and back-to-top | PASS | Progress indicator and return to top |
| T17 storage behavior | PASS | Storage-blocked fallback verified at startup; persistence requires real origin (not claimed) |
| T18 runtime errors | PASS | No uncaught JavaScript exceptions in executed checks |

18/18 executed checks passed. Public HTTPS deployment, actual-origin persistence, Lighthouse and non-Chromium tests are pending. Raw measurements: `final-evidence/`.

## Phase 10 focused verification

- PASS: `npm run check` and `npm run build`.
- PASS: static inspection of all 195 HTML translation-key occurrences in each language; no missing string keys.
- PASS: offline Chromium DOM test using the actual HTML, CSS and JavaScript loaded into an in-memory page: EN/RU/KK switching, nine subject tags, UNT score text, media expansion/collapse (8→16→8), no horizontal overflow at 360/768/1440 px, dance link selects dance awards, no uncaught JS error. Recorded in `docs/final-evidence/phase10-results.json`.
- NOT RUN: HTTP deployment, network asset loading, full regression suite, Lighthouse and other browser engines in this phase. Local HTTP navigation was blocked by the browser environment, so offline rendering was used only for the focused UI checks. Previous evidence remains historical.

## Phase 11 verification

PASS: JavaScript syntax checks, static build, 24 achievement records and 21 mapped scan files in the build, 4 fact controls, Instagram link, six unique humour and six unique kindness lines in each translation dictionary, artwork manifest in build. See `final-evidence/phase11-results.json`.

NOT RUN: interactive browser behaviour and responsive regression, because browser navigation was blocked by the environment administrator. NOT RUN: internet image downloader, because DNS/network downloads failed. Previous browser evidence is not evidence for these newly introduced features.


## Phase 12 — final local artwork and expanded gallery

Integrated 39 owner-supplied posters/covers, five Future images, three illustrative dance images and six additional gallery photographs. Added three books and corrected Ultimate Spider-Man to match the supplied artwork. Reclassified graduation sunrise and Friendship Day photos; added localized captions. Added UNT score-table evidence ([exam score redacted]) and the cropped Altyn Belgi medal; no full exam sheet was included. Retained existing palette toggle, rotating messages and Instagram link.

Verification: npm run check and npm run build passed. Data and asset checks passed for all 39 media IDs in English/Kazakh/Russian, 14 album photo references and captions, 25 achievement records and 23 evidence paths. Chromium local navigation was blocked by environment policy, so Phase 12 browser checks and responsive tests are NOT RUN. Public artwork permissions and group-photo consent are not verified.

## Phase 13 — static verification
- `npm run check` and `npm run build`: PASS.
- Phase 12 data/asset regression checks: PASS (39 media entries, 14 gallery photos, 25 achievement records).
- Phase 13 localized render checks: PASS, 7 project cards and 8 external links per language, one Smart Campus card with two links, no WMS link, four local reading-panel image paths present in the build.
- Browser layout and user interactions: not run for Phase 13. Nested GitHub sources and anonymous Figma availability were not independently verified. Python game names and OOP implementation language remain unconfirmed.

## Phase 15 verification
- `npm run check` and `npm run build`: passed.
- `node verify-phase15.cjs`: passed, including all static translation keys, 12 rendered project cards in each language (6 Python), 39 media entries, 23 achievement records, removed score/document assets and local asset references. Seven project links are rendered and have safe external-link attributes.
- The Python coursework was inspected from the provided archive, not run. Its contact CSVs and database connection code are not published or copied. Links withheld pending privacy review.
- Browser interaction, responsive visual inspection, external link availability, third-party asset permissions and hosted HTTPS tests remain outstanding. Older phase-specific results apply only to their historical versions.
