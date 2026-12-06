# Requirements traceability

## Functional requirements

| ID | Implementation evidence |
| --- | --- |
| FR-01 | Home hero and About section introduce Ayaulym, KBTU, major and year. |
| FR-02 | Education timeline lists all four supplied stages: School No. 26 (grades 1–9, honours certificate), grade 10, School No. 125 (grade 11, 2024 graduation, Altyn Belgi, Turkistan trip) and KBTU (third year, 2026 admissions volunteering, rector's appreciation letter). |
| FR-03 | Learning section lists all nine selected academic subjects with descriptions. |
| FR-04 | Project section presents the Smart Campus Study Room Booking System. |
| FR-05 | Interests section covers the seven-book bookshelf, dancing history, beyond-books content and four little-things facts with decorative colour swatches. |
| FR-06 | Career direction states the goal of becoming an independent Information Systems professional. |
| FR-07 | Language controls switch complete English, Kazakh and Russian dictionaries. |
| FR-08 | Header navigation, in-page links, mobile menu and active section state cover navigation. |
| FR-09 | Contact section links only to the supplied GitHub profile. |
| FR-10 | Contact section includes a short privacy statement and closes the page as the epilogue with a "To be continued..." footer line. |
| FR-11 | Achievements section shows exactly the 21 supplied awards as text cards with accessible category filters (All, Academic, Dance, Volunteering, Other); no dates or rankings beyond the supplied list. |
| FR-12 | Photo collection displays only the eight supplied, metadata-stripped images with translated captions and lazy loading below the fold. |
| FR-13 | Future Plans section preserves the Information Systems career goal as the final content chapter before the contact epilogue. |
| FR-14 | Navigation adds a Home item with a house icon; the AB logo links to the home section; active highlighting covers all nine destinations. |
| FR-15 | A golden reading-progress bar and a floating back-to-top button (appearing after scrolling) are present. |
| FR-16 | Education timeline stages are expandable with a visible summary and a "Read more" control, restoring the supplied details (honours certificate, direction search, mathematics preference, mother's IT suggestion, Turkistan trip, Altyn Belgi). |
| FR-17 | Photo albums ("Memories Between the Pages") group the eight approved photos into five themed albums with covers, real counts and an accessible lightbox with prev/next, counter, captions, Escape and arrow-key support and focus restoration. |
| FR-18 | Projects chapter presents seven cards: Smart Campus (individual and team links on one card), KeyFive WMS (team contribution, no link yet), University Management System, Figma book catalogue UI/UX, online-store coursework, Python practice and this portfolio. Only supplied or repository-listed links are used; no demo links are invented. |
| FR-19 | Media collection ("The worlds I get lost in.") offers five categories, search by title or creator, result counts, clear control, show more/less, and an accessible detail dialog; books list matches the corrected collection, fanfiction titles are preserved without links, and Hunger Games/HP/LOTR appear as film series only. |
| FR-20 | Achievements chapter keeps all 21 verified awards with filters and adds three featured achievements (Altyn Belgi, Grand Prix in choreography, academic olympiads) plus a volunteering note; counts derive from the data. |
| FR-21 | The numeric age is omitted from the biography; the hero quote displays without the "source verification pending" phrase; the kindness statement is highlighted. |

## Non-functional requirements

| ID | Implementation evidence |
| --- | --- |
| NFR-01 | CSS breakpoints provide desktop, tablet and mobile single-column layouts. |
| NFR-02 | Fixed header and numbered sections provide clear orientation. |
| NFR-03 | Semantic landmarks, heading hierarchy, alt text, keyboard focus and reduced-motion support are included. |
| NFR-04 | Only supplied, non-confidential personal information is displayed. |
| NFR-05 | No credentials or environment file are part of the deployable site; the GitHub link uses HTTPS. |
| NFR-06 | Local assets, system fonts and no runtime dependencies keep the page lightweight. |
| NFR-07 | Content, presentation, behavior and documentation are separated into focused files. |
| NFR-08 | The implementation uses standard HTML, CSS and JavaScript supported by modern browsers. |

## Phase 15 amendments (current release supersedes earlier counts)
FR-18: twelve project cards, including six source-reviewed Python coursework cards; no unsafe repository link. FR-11/20: award titles and filters retained, duplicate volunteering and exam-score entry removed; original documents are excluded. FR-12/17: removed document close-up from gallery; 13 photos. FR-05: equal three-image reading/dance triptychs. NFR-04/05: no public grades or original document scans; group-photo permission and artwork rights remain to be confirmed before deployment.

## Phase 16 amendments
FR-11/20: 23 award entries with 21 decorative award-heading excerpts and one graduation photo; no full documents or grades. FR-18: five Pygame source-file links; database coursework has no public link. FR-19: show up to ten results initially and reveal ten more per action.
