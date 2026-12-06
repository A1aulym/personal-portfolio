# Ayaulym Boshay — Personal Portfolio

A multilingual personal portfolio for TSIS #01, built with semantic HTML, CSS and vanilla JavaScript.

## Scope

The site presents Ayaulym Boshay as a third-year Information Systems student at the Kazakh-British Technical University. It includes personal introduction, education history, selected subjects, technical skills, the Smart Campus academic project, interests, future direction, GitHub contact and a short privacy statement.

The page supports English, Kazakh and Russian. English is the first-visit default; the selected language is saved locally in the visitor's browser when that browser permits local storage.

The page is structured as an autobiographical book: a prologue hero, seven numbered chapters (about, education, learning, projects, interests, achievements, future plans), a separate gallery and a contact epilogue. Interactive features include themed photo albums with a lightbox, an expandable education timeline, seven project cards with repository/design links where available, an interactive media collection across five categories and 39 entries with search, a trophy-room achievements chapter with filters and featured awards, a reading-progress bar and a back-to-top button.

## Local preview

No dependencies need to be installed. Run `npm run build` (requires Node.js) to generate `dist/`. Serve the project or dist folder using a local static HTTP server, e.g. `python -m http.server 8000`, then open http://localhost:8000.

For a static host such as InfinityFree, upload the contents of `dist/` after building. No production Node.js server, database, login, analytics or backend service is required.

## Structure

```text
index.html
styles.css
script.js
translations.js
assets/
  portrait-web.jpg
  editorial/
    admissions-team.jpg
    friendship-bracelets.jpg
    graduation-2024.jpg
    graduation-evening.jpg
    mountain-memories.jpg
    school-friends.jpg
    turkistan-trip.jpg
    university-friends.jpg
diagrams/
  use-case.puml
  component.mmd
docs/
  requirements.md
  test-plan.md
  defect-log.md
  regression-test-results.md
  iteration-log.md
README.md
AGENTS.md
THIRD_PARTY_NOTICES.md
```

## Verification

- `npm run build` creates the static production files in `dist/`.
- Manual responsive checks should cover approximately 360 px, 768 px and 1280 px widths.
- Accessibility checks should cover keyboard navigation, focus visibility, heading order and reduced motion.

## Content and privacy

All personal claims are limited to information supplied for the assignment. The only professional contact method is the public GitHub profile. The site does not collect form submissions, use tracking, or expose credentials. Published photographs are optimized, metadata-stripped copies of the supplied images; EXIF-bearing originals are not referenced by the site.

### Latest editorial refinement (Phase 10)
The owner-provided life story, educational journey and future goals were revised in three languages. The learning cards include suggested practice tools, media expansion has a separate collapse action, and the dance section links to the dance awards. The existing media artwork remains typographic until suitable images are available. See the iteration and regression logs for scope and verification limits.

### Phase 11 — certificates, interactive facts and optional artwork

The website now has 21 individual certificate images, 24 achievement records, a certificate viewer, a switchable classic/berry palette, a bookshelf shortcut, six rotating original humour lines and six kindness reminders in all three languages, and a direct Instagram profile link. No original scan PDF or exam sheet is bundled. Review images before publication.

### Phase 12 — local visual collection

The latest version includes 39 locally stored covers and posters (7 books/stories, including fanfiction), five Future illustrations and three dance illustrations; 14 gallery photographs in five albums; and 25 achievement records with 23 visual evidence files. No image downloader is necessary. Open `index.html` via VS Code Live Server, or run `npm run build` and serve `dist/`. The former optional download utility is retired so it cannot overwrite the selected artwork.

The UNT evidence contains only the score table ([exam score redacted]), not identifiers or QR codes. Altyn Belgi evidence uses a cropped photograph of the medal. The ninth-grade certificate has no supplied scan. The imagery in Future and dance is illustrative, not personal photography. Third-party poster/illustration publication rights are not confirmed; review the rights and permission to publish group photos before public hosting. See THIRD_PARTY_NOTICES.md.

Validation: syntax/build and data/asset checks passed for all three language dictionaries. Chromium refused local navigation in the current execution environment; browser interaction and responsive checks for Phase 12 remain to be performed locally. Earlier results are historical, not Phase 12 results.

### Phase 13 — project portfolio refinement

Smart Campus individual coursework and team practice share one card with two GitHub links. New cards cover the Figma book catalogue/UI kit, University Management System (OOP), and the KeyFive WMS team project. The WMS description distinguishes the owner's documented UI/UX, documentation and requirements role from the team's technical implementation; the project link is intentionally omitted. Web development identifies the online-store and shop-back coursework directories; specific frameworks and Python game titles remain unverified because GitHub did not return nested source files. The Python lab collection is retained until its individual games can be confirmed.

The reading panel now uses the previously supplied library/home reference and three selected book covers, with a link to the collection. No new external image requests are made. Figma was inspected through its open tab (layer names and sharing settings); the public link was not independently opened in an anonymous session.

Run `npm run check`, `npm run build`, `node verify-phase12.cjs` and `node verify-phase13.cjs` for static checks. Phase 13 browser testing is not claimed.

### Phase 15 — final privacy and coursework refinement

Six individual Python coursework cards (racing, Snake including the database extension, Paint, clock, music player and Phonebook) replace the generic Python card. Descriptions are based on the supplied demoos archive, not runtime tests. Source links are withheld because the original repository contains database connection settings and contact CSV files; review and sanitize before linking. Three book images now use the same grid and proportions as the dance illustrations. Original award/grade documents are removed from the source and deployment assets; the Altyn Belgi entry uses a graduation photograph instead. All other award titles remain. No exam scores are published.

The current release contains 12 project cards and 23 achievement records. Group-photo consent and rights for third-party illustrations must still be confirmed before public hosting.

Current regression check: `node verify-phase15.cjs` after `npm run build`. Previous verification scripts and evidence files are historical snapshots; they may expect earlier card counts and removed assets. Final desktop/mobile and hosted browser checks are still required.

### Phase 16 — award visuals, project links and collection
The 23 achievement records are retained, with 21 decorative heading crops from the supplied awards and a graduation photo. The full documents and exam scores remain excluded. The five Pygame cards link to individual Python files confirmed in the supplied archive, rather than to contact CSVs or database connection files; live access to the links is not verified. The collection starts with up to ten items and expands ten at a time. The owner confirmed permission for the supplied photos and illustrations; no independent licence verification is claimed.

### Phase 17 — award photo restoration
Full award layouts restored from owner-provided images with prior targeted redactions; closed certificate covers added. Official school record interiors and exam grades excluded. Phonebook links to the general owner repository as requested. That repository requires a separate security review: database connection parameters and contact CSV files were present in the supplied archive; rotate/remove sensitive data before sharing. Full award photos may still conflict with the assignment restriction on publishing documents; confirm with the instructor.
