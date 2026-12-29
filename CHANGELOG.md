# Changelog

## Unreleased

### Added

- Every stop now works the same way: find one detail on the building, answer a question about it, get a diary page, and get a hint to the next stop. The next stop's name stays hidden until you reach it.
- Questions are answered by looking. They say where to stand, then offer three drawn answers or ask for a word or number to find on the spot. They replace the sliders, the timelines and the text quizzes.
- Each route has its own invented diary: _The unfinished diary_, _The pilot's apprentice_ and _The roadie's diary_. The six pages hold the lines of a final riddle to put in order and solve. Jumping ahead in a simulated walk gives no page.
- Every question has a hint, on request or after the first wrong answer, and a description for places that are closed or covered. On a real walk such a stop can be skipped: it gives its diary page and letter, but does not count as solved.
- Every solved stop adds a drawing and a letter to the route's album: a sketchbook, the pilot's page or a concert poster.
- "Before you go" lists time, battery and water, and comes before the stops until a route is started.

### Changed

- The history of a place moved below the riddle, into a section you can open.
- New logo and app icons: an H drawn as a castle gate with a map pin, on a red shield.

### Fixed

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
