# Verification record

Update 2026-12-09: language information supplied by the owner, Sinerka Rekrut content and eight local presentation images, Marine Business naming and bilingual description, and removal of product-card detail links. `npm.cmd test` and syntax checks for both changed JavaScript modules pass. Browser visual review and production build retain the environmental limitations listed below.

Run date: 2026-12-08. No site was published and no remote Git operation was performed.

## Passed

- `npm.cmd test`: valid JSON, matching EN/ID translation keys, unique project IDs, supported/unverified statuses, existing image and PDF paths, valid product destinations, and repository-relative HTML assets.
- Rendering logic tests: all-project and HRIS filtering, empty category states in both languages, text escaping, unknown-project handling, and all six project-detail templates in English and Indonesian with gallery triggers and honest missing-outcome notices.
- `node --check` for main, projects, icons, i18n and theme modules, plus build and server scripts.
- Local HTTP server returned 200 for the homepage and a query-string project-detail URL.
- CV content extracted with the locally installed PyPDF2. Profile and employment information use that source; six project drafts use the requirement brief. No client implementation results or additional qualifications were inferred.

The rendering tests use a small DOM stub. They verify generated content and filtering logic, not browser layout or native event behavior.

## Blocked / not yet verified

- Dependency installation: npm is configured offline and no Tailwind package is cached. The attempted online registry lookup also could not reach the registry under the environment network restrictions.
- `npm.cmd run build` stops with an explicit missing-dependencies error. Production Tailwind compilation and the GitHub Actions deployment have not been verified. The checked-in preview CSS is authored CSS extracted from `src/input.css`, not a claimed successful Tailwind production output.
- Browser preview attempted via the supported browser tool; it reported **The browser access host is unavailable**. Desktop/tablet/mobile visual review, browser console errors, mobile menu interaction, theme persistence, native lightbox focus behavior, and actual resume downloading remain unverified in a browser.
- Lighthouse was not run; the requested 90+ scores remain acceptance targets.
- No production URL is supplied; sitemap, canonical URL and absolute social-preview metadata must be finalized after the URL is known.

## Acceptance steps in an enabled environment

1. `npm install`, `npm test`, `npm run build`; serve `dist/` over HTTP.
2. Inspect at 1440, 768 and 390 pixel widths; confirm no horizontal overflow or clipped navigation.
3. Exercise every navigation item, all category filters, all six detail links, EN/ID, theme toggling and persisted preferences after reload.
4. Open a gallery image with keyboard and mouse; verify Escape, focus return, and close button.
5. View and download the PDF, verify absent socials stay hidden, and inspect the browser console and network requests.
6. Serve under a repository subpath and confirm relative assets/data load. Run Lighthouse against the production build in both themes.
7. Confirm project statuses, contribution statements, CV privacy and availability with the owner before publication.
