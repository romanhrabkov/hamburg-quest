# Contributing

Run the checks listed under [Tests](README.md#tests) before you open a pull request. CI runs the same ones.

## Changing a stop

1. Edit `src/data/quests.ts`. Every claim needs a source in the stop's `sources`. If sources disagree, note it in `docs/content-sources.md`.
2. Do not add opening hours, prices or accessibility promises. They go out of date, so link to the official page instead.
3. Do not renumber or rename stop ids. Saved progress refers to them.

The invented diaries are in `src/data/storylines.ts`. They may only repeat facts that the stop itself states. Every stop gives one line of the final riddle, and the first letters of the lines spell its answer.

A question must be answerable by looking at the place: a detail to recognise, or a word or number that is written there. No dates or figures that you would have to know. The prompt says where to stand and what to look at, then asks one plain thing. Check that the name, tagline, prompt and options do not give the answer away. No jokes at places of war, fire and forced labour. Every stop needs a `hint`, and a `view` that describes what there is to see, for simulated walks and closed places. Drawings for the answers and the album are in `src/components/art/pictures.tsx`.

If you move a stop, edit `src/data/stop-coordinates.json` and rebuild the routes:

```bash
python -m venv .venv
.venv/bin/pip install -r scripts/requirements.txt
.venv/bin/python scripts/build-map-data.py
```

## Privacy rules

Do not store or send positions, and do not add third-party requests. An end-to-end test fails if any page contacts another server.

## Licence

This project is not open source, see [LICENSE](LICENSE). Outside pull requests are not accepted without an agreement with the author first.
