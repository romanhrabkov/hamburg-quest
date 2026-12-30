# Changelog

## Unreleased

### Changed

- New logo and app icons: an H drawn as a castle gate with a map pin, on a red shield.

- Each route keeps its own colour on the overview, the home page, its own pages and the logbook.
- After check-in, a button leads to the question.
- Landmark drawings: Beatles-Platz, Park Fiction and Chilehaus no longer show the answer, the Wasserschloss has water on both sides, and the Old Elbe Tunnel lies below the river.
- On small phones the overview map fills its frame, and route names cover less of the routes.

### Fixed

- The Elbphilharmonie roof is highest in the west.
- Entering a simulation stops location tracking. Returning to a real walk requires a new opt-in.
- Skipped stops advance the simulated route without counting as solved stops or earning achievements, including in existing logbooks.

### Licence

- All rights reserved from now on. The repository stays public to read. Third-party material keeps its own licences, listed in `THIRD-PARTY-NOTICES.md`.

## 1.0.0 (December 2026)

### Added

- Interactive map of central Hamburg with self-hosted data and calculated walking routes. The prototype showed a placeholder.
- Three routes with 18 stops. Each has a story, something to look for, a challenge, an access note and sources.
- GPS check-in, self-reported visits, and a simulated walk that is stored separately.
- Progress that survives a refresh, a logbook with eight achievements, and a reset with confirmation.
- Offline use, an installable web app manifest, and a social preview image.
- Drawn landmarks and a nautical chart design.
- Unit tests, end-to-end tests with accessibility checks, and CI.

### Changed

- Next.js 15 to 16, React 18 to 19, Tailwind CSS 3 to 4.
- The original README, brief and instructions moved to `docs/initial-release`.

### Fixed

- The production build, type check and lint, which all failed.
- Marker positions and historical claims listed in `docs/content-sources.md`.
- Known vulnerabilities in dependencies. `npm audit` reports none as of the release.

### Removed

- The previous interface and unused dependencies, including Leaflet and Framer Motion.

## 0.1.0 (August 2025)

- First release with eight locations, stories and quizzes.
