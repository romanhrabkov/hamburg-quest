# How the content was checked

Every stop in `src/data/quests.ts` lists the pages its story, challenge and access note rely on. The app shows the same links at the bottom of each stop.

- **Checked:** December 2026.
- **Coordinates:** compared with building footprints and named features from Overture Maps (OpenStreetMap data), release 2026-12-16.0.
- **Routes and distances:** shortest walks on the OpenStreetMap path network, calculated by `scripts/build-map-data.py`. Nobody has walked them for this project.
- **Durations:** walking at 4.5 km/h plus eight minutes per stop, rounded to a quarter of an hour.

## What is invented

The clerk's ledger, the river pilot and the band with the set list are fiction, and the app says so on every route page. Their text is in `src/data/storylines.ts` and only repeats facts that the stops state and source. The dates in the nudges for St. Nikolai (Cologne Cathedral 1880, Washington Monument 1884, Eiffel Tower 1889) are on the Wikipedia pages of those buildings.

## Corrections to the first release

| Prototype                                                                    | Now                                                           |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Fischmarkt marker about 630 m west of the auction hall                       | On the Fischauktionshalle                                     |
| HafenCity marker about 1 km from the Elbphilharmonie that its text describes | On the Elbphilharmonie                                        |
| Planten un Blomen "created for the International Garden Exhibition in 1963"  | Named at a 1935 garden show, on ground that goes back to 1821 |
| Rathaus "more than Buckingham Palace"                                        | Removed, because no source was found                          |

## Where sources disagree

- **Speicherstadt piles.** Hamburg Marketing says oak, German Wikipedia says softwood. The app says timber.
- **People moved for the Speicherstadt.** Figures run from "more than 20,000" to about 24,000. The app uses the lower one.
- **Elbphilharmonie warehouse.** Sources date Kaispeicher A to 1963 or 1966. The app says 1960s.
- **Start of the 1842 fire.** Deichstraße 44 in most accounts, 42 in some. The app names the street and the owner only.

## Left out on purpose

Opening hours, prices and general accessibility ratings change and were not verified on site. Access notes appear only where a published source supports them.
