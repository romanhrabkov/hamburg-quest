# Contributing

Run the checks listed under [Tests](README.md#tests) before you open a pull request. CI runs the same ones.

## Changing a stop

1. Edit `src/data/quests.ts`. Every claim needs a source in the stop's `sources`. If sources disagree, note it in `docs/content-sources.md`.
2. Do not add opening hours, prices or accessibility promises. They go out of date, so link to the official page instead.
3. Do not renumber or rename stop ids. Saved progress refers to them.

The invented frame stories are in `src/data/storylines.ts`. They may only repeat facts that the stop itself states. The first letters of a route's six clues spell its word, so changing the order of stops changes the word.

If you move a stop, edit `src/data/stop-coordinates.json` and rebuild the routes:

```bash
python -m venv .venv
.venv/bin/pip install -r scripts/requirements.txt
.venv/bin/python scripts/build-map-data.py
```

## Privacy rules

Do not store or send positions, and do not add third-party requests. An end-to-end test fails if any page contacts another server.
