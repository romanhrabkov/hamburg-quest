# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hamburg Quest serves visitors and Hamburg residents equally. Visitors need a way to explore an unfamiliar city on foot. Residents want to notice details they have walked past before.

## Product Purpose

Give people a reason to pause at a landmark, look closely and discover something about Hamburg. A successful walk lets players find their way, solve challenges and return to their progress without creating an account.

## Positioning

Each stop pairs a short local story with a question about the place. Players can walk through Hamburg or try the same challenges from anywhere in a clearly labelled simulation.

## Operating Context

Players choose a route, follow the map or stop list, check in, answer a question and continue. They may be outside with a phone, intermittent connectivity and location access disabled. The logbook records visits and achievements on the device.

## Capabilities and Constraints

- Three routes cover 18 stops. Players choose an answer or enter a name or number. Hints support another attempt.
- GPS is optional. Players can mark their own arrival.
- Keep the map and routes usable offline after the first complete visit. Keep the list available if the map fails.
- Separate simulated progress from real visits. A skipped stop remains playable and never counts as solved. Restarting a simulation preserves other routes and real visits.

## Evidence on Hand

- `src/data/quests.ts` contains the stories, questions and answers. `docs/content-sources.md` records sources.
- `src/data/stop-coordinates.json` and `src/data/route-paths.json` provide the stop locations and walking paths.
- `tests/e2e/` covers the walking experience, accessibility and offline behavior.

## Product Principles

- Make it easy to look up from the phone and find the next detail in the city.
- Give first-time visitors enough context while rewarding local knowledge.
- Let players control location access and keep the meaning of each logbook entry clear.

## Accessibility & Inclusion

Preserve keyboard navigation, visible focus, reduced motion support and access to stops without an interactive map.
