# How the content was checked

Every stop in `src/data/quests.ts` lists the pages its story, challenge and access note rely on. The app shows the same links at the bottom of each stop.

- **Checked:** December 2026.
- **Coordinates:** compared with building footprints and named features from Overture Maps (OpenStreetMap data), release 2026-12-16.0.
- **Routes and distances:** shortest walks on the OpenStreetMap path network, calculated by `scripts/build-map-data.py`. Nobody has walked them for this project.
- **Durations:** walking at 4.5 km/h plus eight minutes per stop, rounded to a quarter of an hour.

## What is invented

The three diaries and the people in them are fiction, and the app says so on every route page. Their text is in `src/data/storylines.ts`.

## Details at the stops

Each question is about something visible on site. **Nobody has checked them on site yet.** Most were checked against photos, mainly on Wikimedia Commons. These come from written descriptions only: the glass cabin under the bells at St. Nikolai, the winches in the Speicherstadt, the course of the path around the bunker, the number of figures on Beatles-Platz and the steel of the palm trees at Park Fiction. The towers on the shield at the Davidwache follow Hamburg's arms; the photo is too coarse to count them. The sign in the Elbe tunnel is halfway along, and the map point is at the entrance. A detail can be covered up, moved or restored, so walk the route before relying on them.

The plaque at Deichstraße 25 says that the fire of 1842 broke out at No. 42. Other accounts say No. 44. The question asks what the plaque says, and the app mentions both.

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
