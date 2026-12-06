# Defect correction log

## Baseline preserved

The Phase 3 baseline recorded 20 tests:

- PASS: 13
- FAIL: 4
- NOT RUN: 3

The baseline failures were DEF-01 through DEF-06. This document records the targeted corrections without replacing the original baseline results.

## DEF-01 — Environment file and security

- Root cause: the workspace contained a root `.env` file with unused Supabase configuration, and `.gitignore` did not exclude environment files.- Correction: removed `.env` and added `.env`, `.env.*` and `!.env.example` rules to `.gitignore`.
- Production result: the Vite build does not include the removed file or environment values.
- Platform note: `.env` was present again in the workspace supplied for this phase after it had been removed during the initial implementation. The repository does not contain a platform hook that proves why it returned, so this is recorded as an observation consistent with environment provisioning rather than a confirmed automatic recreation behavior.
- Credential note: the file contained client/anon Supabase configuration values. No private service-role key was identified by the baseline scan. Because the file was present in the project, treat the client key as exposed and rotate or reissue it if project policy requires. The project has no Git history, so committed status cannot be verified.

## DEF-02 — Oversized portrait

- Root cause: the image kept its intrinsic 1280px height because the CSS set width but not `height: auto` or a responsive maximum height.
- Correction: added responsive automatic height, a 72vh/720px maximum height and `object-fit: contain` while preserving the original 3:4 source image.
- Result: the source portrait and its appearance remain unchanged; the displayed portrait now scales with the available layout.

## DEF-03 — Oversized hero heading and spacing

- Root cause: the hero copy was vertically centered beside the oversized portrait, while the heading used a large desktop and mobile clamp and forced translated line breaks.
- Correction: reduced heading clamps, removed forced breaks from Kazakh and Russian hero titles, and allowed the corrected portrait dimensions to reduce the hero height naturally.
- Result: English, Kazakh and Russian hero content fits more comfortably in the initial desktop viewport.

## DEF-04 — Mobile navigation accessibility

- Root cause: the closed mobile menu used opacity and pointer-events only, so its links remained keyboard-focusable.
- Correction: added `visibility`, `inert` and responsive `aria-hidden` handling; Escape and navigation links restore focus to the menu button when appropriate.
- Result: closed mobile links are removed from the tab order, while opening, closing, Escape and `aria-expanded` behavior remain functional.

## DEF-05 — Insufficient color contrast

- Root cause: small muted-gold text was below the WCAG AA normal-text threshold on ivory and emerald backgrounds.
- Correction: darkened the light-background gold to `#765d34`, lightened the dark-background gold to `#ceb88f`, and separated focus-outline colors for light and dark surfaces.
- Result: previously failing normal-text combinations now exceed 4.5:1.

## DEF-06 — Unverified decorative date

- Root cause: the portrait stamp included the unverified `2024—25` date.
- Correction: removed the date and retained only the initials `AB`.
- Result: no new personal information was introduced.

## DEF-07 — Mobile navigation overlay (Phase 5)

- Root cause: the opened mobile menu is `position: fixed` with `inset: var(--header-height) 0 0`. The header used `backdrop-filter: blur(14px)`, which creates a containing block for fixed-position descendants, so the menu was positioned relative to the header (64–76px tall) instead of the viewport. The menu therefore rendered as a small strip while hero content below stayed visible and tappable.
- Correction: removed `backdrop-filter` from the header (the header keeps a translucent background and scrolled shadow, so the visual identity is unchanged) and added `height: 100%` to the existing `body.menu-open` scroll-lock so page content cannot scroll or be interacted with while the menu is open.
- Result: measured in headless Chromium at 360, 375 and 402 px in all three languages, the opened menu now has an opaque ivory background, covers the full viewport below the header, and locks body scrolling. Escape still closes it and restores focus to the menu button.

## DEF-08 — Decorative scroll indicator (Phase 5)

- Root cause: the vertical "Scroll to explore" indicator was absolutely positioned inside the hero at a fixed bottom offset. Kazakh and Russian hero copy is taller than English, so at 1024–1440 px the indicator's rectangle intersected the hero action buttons (and at 1440 px in Russian, the introduction).
- Correction: removed the decorative indicator and its styles and translations entirely; the hero already has functional buttons and the page needs no scroll cue.
- Result: no overlap at any measured width or language; the English, Kazakh and Russian dictionaries remain identical in size.

## Maintainability refactoring (Phase 5)

- Removed six unused color tokens (`--primary-500`, `--secondary-300`, `--accent-100`, `--success-*`, `--warning-*`, `--error-*`, `--neutral-900`) after verifying zero `var()` references.
- Consolidated the duplicated aria-expanded/label logic in `closeNavigation` and `toggleNavigation` into one `setMenuButtonLabel` helper.
- Removed the initial standalone `syncNavigationAccessibility(false)` call and the unused `fallbackLanguage` pattern duplication by dispatching one `resize` event at startup instead.
- Deleted the leftover root `.env` file that the platform had provisioned again this phase; ignore rules from Phase 4 remain in place and no secret markers appear in source or build output.
- The unused original portrait copy stays out of the public build automatically: only `assets/portrait-web.jpg` is referenced from the HTML, so the bundler emits only that file into `dist/`.

## Phase 6 environment note

- `.env` was present again in the Phase 6 workspace and was removed once more, consistent with the DEF-01 platform-provisioning observation. The `.gitignore` environment rules were also restored after the workspace supplied an older file without them; source and build output were re-scanned and contain no secret markers.

## Phase 7 environment note

- `.env` reappeared again at the start of Phase 7 and was removed without reading or printing its contents; the `.gitignore` rules were restored once more. This confirms DEF-01 as a recurring platform-provisioning behaviour rather than a project-level defect. Secret scans after removal were clean.

## Phase 7 content corrections

- The biography's numeric age ("19 years old") was omitted from all three languages per the student's correction, instead of being updated to a different value. No birth date is published.
- The book collection was corrected: The Hunger Games, Harry Potter and The Lord of the Rings are no longer listed as books the student has read; they appear only as film/series entries in Movies & Series, matching the student's statement that the adaptations were watched but the books not yet read.
- The hero quote caption no longer displays "source verification pending" publicly; attribution remains withheld in the public page because the exact source is unverified, and the open question stays recorded in the private documentation.

## Phase 7 verification status (honest record)

- Editorial photos missing from the production build were found and corrected: the album images now ship in the build (portrait plus eight photos verified in the generated output).
- The rewritten browser suite (Phase 6 carryover plus T25-T31) was executed twice with a 240-second watchdog; both runs timed out before the first check completed. A minimal CDP probe against the same Chromium instance succeeds, isolating the fault to the suite's message handling, not the browser or the site. Results are therefore NOT RUN: harness timeout, zero checks executed. Nothing was recorded as passed.
- Resolved in Phase 8.1: the harness stringified the WebSocket MessageEvent object instead of reading its `data` payload, so responses were never matched. The new focused suite (phase8-checks.mjs) reads `event.data` correctly and completes in about 19 seconds.

## Phase 8.1 — Critical bug fixes (Iteration 6)

Eight student-observed defects investigated and corrected. All fixes verified with a focused browser check suite (14 checks, all passing).

| Defect | Root cause | Fix |
| --- | --- | --- |
| Incomplete language switching | The Home nav link carried its translation key on the anchor itself, so re-translating wiped the inline house icon; the project technology list had a hardcoded English aria-label | Moved the key to the inner text span in the page markup; added a translatable `projects.techLabel` used by the card renderer |
| Broken gallery images | Album photos are referenced from JS strings, which Vite does not bundle; already fixed via the `public/` convention | Verified in production output: portrait plus all 8 album photos present; the lightbox confirms every photo loads |
| Projects heading contrast | The dark emerald section inherited the default emerald heading colour from the global rule | Added a section-scoped override: ivory title with gold italic emphasis on the dark background |
| Media cards disappear on filtering | Re-rendered cards carried the entrance-animation class but were never re-observed, so they stayed transparent | The media renderer now re-runs the reveal observer after every render |
| Media card proportions | The artwork stretched to fill leftover card space, distorting the 2:3 ratio | Artwork is now fixed at its 2:3 aspect ratio; measured at exactly 0.667 in the browser |
| "Explore this story" button | The button existed in markup with no destination logic | The button stays hidden unless a verified URL field exists in the media data; no media item currently has a verified URL, so it remains hidden everywhere; the label is translatable |
| Future section one-word-per-line | The theme description fell into the 52-pixel icon column of the card grid | Title and description are now explicitly placed in the second grid column; paragraphs render at full width (506 px measured) |
| Untranslated portrait quotation | The English quotation string was reused in the Kazakh and Russian dictionaries | Kazakh and Russian translations added, each preserving its own quotation-mark style |

Harness note: the earlier comprehensive suite timed out because its message listener stringified the WebSocket event object instead of reading its payload, so CDP responses were never matched. The focused replacement avoids in-page navigation, spawns a fresh browser per run, and completes reliably.


## Phase 12 — final local artwork and expanded gallery

Integrated 39 owner-supplied posters/covers, five Future images, three illustrative dance images and six additional gallery photographs. Added three books and corrected Ultimate Spider-Man to match the supplied artwork. Reclassified graduation sunrise and Friendship Day photos; added localized captions. Added UNT score-table evidence ([exam score redacted]) and the cropped Altyn Belgi medal; no full exam sheet was included. Retained existing palette toggle, rotating messages and Instagram link.

Verification: npm run check and npm run build passed. Data and asset checks passed for all 39 media IDs in English/Kazakh/Russian, 14 album photo references and captions, 25 achievement records and 23 evidence paths. Chromium local navigation was blocked by environment policy, so Phase 12 browser checks and responsive tests are NOT RUN. Public artwork permissions and group-photo consent are not verified.

## Phase 15
- Corrected oversized reading-panel imagery: same 3-column grid and image ratios as dance.
- Replaced generic Python lab card with six source-grounded mini-projects, merging versions of Snake and Phonebook. Did not verify runtime behavior of those projects.
- Removed prohibited exam scores and original award documents from published assets and source; used a supplied graduation photo for Altyn Belgi. Removed the gallery's close-up of documents. Source link to demoos withheld pending privacy review.
