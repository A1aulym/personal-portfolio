# Initial test plan

This is a preliminary test plan for the initial prototype. Results will be recorded during the next testing phase.

| ID | Test | Expected result |
| --- | --- | --- |
| T01 | Load the page | Hero, navigation and all main sections render without errors. |
| T02 | Check personal content | Name, KBTU, Information Systems and third-year status are present. |
| T03 | Check education timeline | All three supplied education stages appear in order. |
| T04 | Check subjects | All nine academic subjects and concise descriptions appear. |
| T05 | Check project accuracy | Project shows booking, availability, requirements analysis and testing without unverified technologies. |
| T06 | Switch to Kazakh | All visible translated strings and metadata change to Kazakh; `html lang` becomes `kk`. |
| T07 | Switch to Russian | All visible translated strings and metadata change to Russian; `html lang` becomes `ru`. |
| T08 | Persist language | Reloading after a language selection restores that language. |
| T09 | Storage fallback | The page remains usable when local storage is unavailable. |
| T10 | Keyboard navigation | Skip link, menu, language controls, section links and GitHub link are reachable by keyboard. |
| T11 | Focus visibility | Every focused interactive element has a visible high-contrast outline. |
| T12 | Mobile menu | Menu opens, closes, supports Escape and closes after selecting a section. |
| T13 | Responsive widths | No horizontal overflow at approximately 360 px, 768 px and 1280 px. |
| T14 | Reduced motion | Motion is minimized and reveal content remains visible with reduced motion enabled. |
| T15 | Image accessibility | Portrait has meaningful alt text in all languages and loads locally. |
| T16 | Privacy and security | No analytics, form, credentials, environment file or unnecessary external request is present. |
| T17 | Static hosting | Production output contains uploadable static files and no server requirement. |
| T18 | Browser compatibility | Manual checks pass in at least Chrome and Firefox, with an additional modern browser spot check. |
| T19 | Achievement filters | Clicking each filter shows all 21, 8 academic, 7 dance, 2 volunteering or 4 other cards; buttons update `aria-pressed` and the active style. |
| T20 | Translated achievements | All 21 award titles and filter labels translate completely into Kazakh and Russian. |
| T21 | New navigation | The Achievements and Future destinations resolve to existing sections and are reachable from the header, desktop and mobile menus. |
| T22 | Photo collection | All eight editorial photos load with natural dimensions, carry translated alt text and captions, and lazy-load below the fold. |
| T23 | Long-content layout | The longer Kazakh and Russian content keeps the page free of horizontal overflow at all measured widths. |
| T24 | Image privacy | Production output contains only metadata-stripped editorial images; no EXIF-bearing originals are referenced or emitted. |
| T25 | Home navigation and logo | The Home item, AB logo and name link to the home section; Home highlights as active at the top. |
| T26 | Reading progress and back-to-top | The golden progress bar tracks scroll; the back-to-top button appears after scrolling and returns to the top. |
| T27 | Expandable timeline | Each education stage opens and closes via "Read more" with the full restored story. |
| T28 | Photo albums | Each album opens the lightbox; prev/next, counter, captions, Escape, arrow keys and focus restoration work. |
| T29 | Project cards | Seven project cards render in all three languages; Smart Campus has two links, Figma has its design link, WMS has no active link; no demo links are invented. |
| T30 | Media collection | Category filters, search, clear, show more/less, result counts and the detail dialog work, including an empty-results state. |
| T31 | Achievement trophy room | Three featured cards and 21 filtered cards render; expandable summaries open. |
