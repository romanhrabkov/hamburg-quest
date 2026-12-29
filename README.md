# Hamburg Quest

Three self-guided walks past 18 Hamburg landmarks, with a detail to find and a question to answer at every stop. It runs in the browser, needs no account, and includes a simulated walk so you can try it from anywhere.

**[Open the app](https://hamburg-quest.vercel.app)**

![Landing page: "Walk Hamburg by its landmarks" above a drawn skyline of the city](docs/screenshots/desktop-home.png)

## Try it in two minutes

You do not have to be in Hamburg.

1. [Open the app](https://hamburg-quest.vercel.app) and press **Not in Hamburg? Simulate a walk**.
2. Watch the marker walk to the first stop, then solve its challenge.
3. Open **Harbour marks** on the Explore page and press **Skip to the last stop**.
4. Solve that stop and open the finished route.
5. Open the **Logbook** for stops and achievements, and press **End simulation** to return to real progress.

A striped bar stays on screen for as long as a walk is simulated. Simulated progress is stored apart from real visits, and skipped stops are labelled as skipped.

## What it does

- **Three routes:** _Brick and fire_ (old town and Speicherstadt, 2.9 km), _Harbour marks_ (3.8 km) and _St. Pauli remix_ (3.7 km).
- **A lost diary for each route:** find the detail, answer a question about it, get a diary page and a hint to the next stop. Each stop adds a drawing and a letter to the route's album, and the six pages hold the lines of one final riddle. The diaries are invented and labelled as such; the facts at the stops are sourced.
- **Its own map:** drawn like a printed nautical chart, with footpath routes and numbered marks you can press.
- **Three ways to arrive:** GPS check-in near the stop, marking it yourself, or a simulated walk. The logbook records which one it was.
- **Questions you answer by looking:** a short, plain question about the thing in front of you, with three drawn answers, or a word or number to find on the spot. Every wrong answer gets its own reply.
- **Progress** that survives a refresh, eight achievements, and a reset that asks first.
- **Works offline** after the first complete visit, including the map. This is covered by an automated test.
- **Falls back gracefully:** blocked location, no WebGL, a failed map download and blocked storage each leave the routes usable.

|                                                                                        |                                                                                                |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| ![All three routes on the map](docs/screenshots/desktop-explore.png)                   | ![A simulated walk on its way to Landungsbrücken](docs/screenshots/desktop-simulated-walk.png) |
| ![The logbook with solved stops drawn in colour](docs/screenshots/desktop-logbook.png) |                                                                                                |

<p>
  <img src="docs/screenshots/mobile-home.png" width="24%" alt="Landing page on a phone">
  <img src="docs/screenshots/mobile-explore.png" width="24%" alt="Map and routes on a phone">
  <img src="docs/screenshots/mobile-stop.png" width="24%" alt="The Green Bunker stop on a phone">
  <img src="docs/screenshots/mobile-challenge.png" width="24%" alt="An estimate challenge on a phone">
</p>

## Run it locally

Requires Node.js 22.12 or newer. There are no API keys and no required environment variables.

```bash
npm ci
npm run dev        # http://localhost:3000
```

Offline support is only active in a production build: `npm run build && npm start`.

## Tests

```bash
npm run typecheck
npm run lint
npm run format:check
npm test                          # unit tests: content, progress, geometry, challenges
npx playwright install chromium   # once
npm run build && npm run test:e2e # end-to-end, at phone and desktop size
```

The end-to-end tests cover the full quest flow, GPS check-in with a mocked position, blocked location, persistence and reset, keyboard use, axe accessibility checks, offline use, and that no request leaves the site's own origin. The same commands run in [GitHub Actions](.github/workflows/ci.yml).

## How it is built

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, MapLibre GL 6, Vitest and Playwright. Every page is generated at build time, so there is no backend.

```
src/
  app/          pages, manifest, and the file list for offline use
  components/   panels, map, drawn landmarks
  data/         quests, storylines, coordinates and calculated walking routes
  lib/          progress, location, simulated walker, achievements
public/map/     map data as GeoJSON
public/sw.js    offline cache
scripts/        builds the map data
tests/          unit and end-to-end tests
```

Decisions worth knowing about:

- **Self-hosted map data.** Seven GeoJSON files cover the city centre, so there is no tile provider, key, quota or third-party request, and the map can work offline. The cost is that the map ends at the edge of the centre and has to be [rebuilt](scripts/build-map-data.py) to pick up changes.
- **Separate records for real and simulated visits.** They live under different keys and saved data is validated on load, so a demo cannot turn into a visit.
- **Small stores instead of a state library.** Progress, location and the simulated walker are plain modules read through `useSyncExternalStore`.
- **One map instance.** The map lives in a shared layout and stays mounted while the pages beside it change.

## Deployment

The app runs on Vercel at [hamburg-quest.vercel.app](https://hamburg-quest.vercel.app), and every push to `main` is published. To deploy it (with permission, see [Licence](#licence-and-attribution)), import the repository, keep the detected Next.js preset, and use Node.js 22 or newer. `NEXT_PUBLIC_SITE_URL` is [optional](.env.example). Location and offline support need HTTPS, which Vercel provides.

## Privacy

- Location is requested only after you press a location button. It is used on the device to measure the distance to a stop, and is never stored or sent.
- Progress is stored in this browser's local storage and contains no positions.
- There are no analytics, cookies, accounts or third-party requests.

## Known limitations

- The routes are calculated from OpenStreetMap footpaths. **Nobody has walked or checked them for this project**, so they are not guaranteed to be step-free, lit, open or safe. Follow signs on the ground.
- Tested automatically in Chromium only. Safari, Firefox and physical phones have not been tested.
- Facts were checked in December 2026, mostly against Wikipedia and official sites. Opening times are deliberately left out, and [disagreements between sources](docs/content-sources.md) are listed.
- The landmark drawings are simplified, not architectural records.
- Interface and stories are in English only.
- Progress stays on one device and is lost if the browser data is cleared.

## Release history

See the [changelog](CHANGELOG.md) for release notes and the [first release archive](docs/initial-release) for the original brief and screenshots.

## Licence and attribution

© 2025-2026 Roman Hrabkov. **All rights reserved.** The code, texts, questions, drawings and design are public to read, not to reuse. You may run an unmodified copy on your own computer to assess the work. Anything else needs written permission: see [LICENSE](LICENSE). For a commercial licence, [contact the author](https://github.com/romanhrabkov).

Map data in `public/map` and `src/data/route-paths.json`: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via the [Overture Maps Foundation](https://overturemaps.org), under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/).

Landmark drawings were made for this project. The logo was also drawn for this project. It refers to Hamburg's castle but is not the city's coat of arms, and this project is not connected to the city authorities. Fonts: Archivo and Source Serif 4 (SIL Open Font License). Icons: Lucide (ISC). Libraries and their licences are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
