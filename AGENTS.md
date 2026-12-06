# Repository instructions

## Project scope

This repository contains Ayaulym Boshay's TSIS #01 personal portfolio. It is a static, multilingual portfolio for InfinityFree-compatible hosting.

## Constraints

- Use vanilla HTML, CSS and JavaScript only.
- Keep English, Kazakh and Russian translations in `translations.js`.
- Do not add a backend, database, authentication, analytics, contact form or paid service.
- Do not invent achievements, certificates, employment, qualifications, project technologies or personal information.
- Do not commit `.env` files, credentials or private information.
- Use the supplied portrait only; do not replace, retouch or generate a portrait.
- Preserve semantic HTML, keyboard access, visible focus, responsive layout and reduced-motion support.
- Keep the site free of horizontal overflow at mobile widths.

## Conventions

- Use `data-i18n` keys for translated text and update all three language dictionaries together.
- Use the existing palette and system font stack unless a documented accessibility or performance reason requires a change.
- Prefer small, focused changes that match the editorial visual language.
- Use descriptive names and avoid unnecessary comments or abstractions.
- Keep diagrams and documentation aligned with the actual files.

## Verification commands

- `npm run build` — generate the static production output.
- Review the generated page at desktop, tablet and mobile widths.
- Test all language buttons, reload persistence, mobile navigation, keyboard focus and reduced motion.

## Acceptance criteria

- FR-01 through FR-10 are represented in the page.
- NFR-01 through NFR-08 remain satisfied.
- English, Kazakh and Russian content is complete and natural.
- The portrait loads from a local asset with meaningful alternative text.
- The GitHub link opens safely in a new tab.
- No public file contains credentials or environment values.
- The project builds successfully and can be uploaded as static files.
