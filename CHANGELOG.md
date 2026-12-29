# Changelog

## Unreleased

### Added

- Each route has its own storyline: _The unfinished ledger_, _The seventh mark_ and _The torn set list_. Every solved stop adds a line and a letter, the six letters spell a word, and the word opens an ending. Skipped stops give no letter.
- A solved stop says why the next one continues the story.
- Every wrong option in a multiple-choice challenge has its own nudge.
- "Before you go" lists time, battery and water, and comes before the stops until a route is started.

### Fixed

- Entering a simulation stops location tracking. Returning to a real walk requires a new opt-in.
- Skipped stops advance the simulated route without counting as solved stops or earning achievements, including in existing logbooks.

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
