---
name: Hamburg Quest
description: A walking guide drawn like a Hamburg harbour chart.
colors:
  white: '#ffffff'
  ink: '#10222f'
  slate: '#465866'
  rule: '#c3cdd3'
  mist: '#eef3f5'
  land: '#f6cf56'
  land-deep: '#efc23b'
  land-pale: '#fdf3cf'
  water: '#4f9dc0'
  water-pale: '#d8ecf5'
  magenta: '#b0125b'
  magenta-deep: '#8a0c46'
  magenta-pale: '#fae6ef'
  copper: '#23695a'
  copper-pale: '#dff0ea'
  brick: '#a03e27'
  edge: '#6b7a87'
typography:
  display:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 4.5rem
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: -0.012em
    fontVariation: '"wdth" 118'
  display-phone:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 2.6rem
    fontWeight: 720
    lineHeight: 1.02
    letterSpacing: -0.012em
    fontVariation: '"wdth" 118'
  headline:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 1.875rem
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: -0.012em
    fontVariation: '"wdth" 118'
  title:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 1.25rem
    fontWeight: 720
    lineHeight: 1.12
    letterSpacing: -0.012em
    fontVariation: '"wdth" 118'
  body:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  story:
    fontFamily: "'Source Serif 4 Variable', Georgia, serif"
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.42857
  small:
    fontFamily: "'Archivo Variable', 'Arial Nova', Arial, sans-serif"
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.25
rounded:
  square: 0px
  small: 6px
  control: 8px
  panel: 12px
  position: 50%
spacing:
  header: 3.5rem
  notice: 2.875rem
  tabs: 3.75rem
components:
  button-primary:
    backgroundColor: '{colors.magenta}'
    textColor: '{colors.white}'
    rounded: '{rounded.control}'
    padding: 0.5rem 1.25rem
  button-primary-hover:
    backgroundColor: '{colors.magenta-deep}'
    textColor: '{colors.white}'
    rounded: '{rounded.control}'
    padding: 0.5rem 1.25rem
  button-outline:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 0.5rem 1.25rem
  choice:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 0.5rem 1rem
  choice-selected:
    backgroundColor: '{colors.magenta-pale}'
    textColor: '{colors.magenta-deep}'
    rounded: '{rounded.control}'
    padding: 0.5rem 1rem
  entry:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 0.5rem 0.75rem
  cluster:
    width: 64px
    height: 44px
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
  marker:
    size: 44px
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
---

# Hamburg Quest design system

## Overview

**Creative North Star — A printed harbour chart**

A player should recognise Hamburg before reading the title. Draw the skyline, route marks and landmarks with the same flat shapes that appear in the logbook. The city supplies the detail. Keep the controls quiet enough to read outside while holding a phone in one hand.

This document and its frontmatter describe the interface as it is built. When the two disagree, the code is right and this file needs fixing. Product requirements live in [PRODUCT.md](PRODUCT.md).

**Key characteristics**

- Wide Archivo headings sit above compact, plain instructions.
- Source Serif 4 gives a street story a different reading pace.
- Magenta marks the path and the next action. Shape and text identify the route.
- Touch controls are soft. The chart, illustration bands and route marks stay square and crisp.
- Pictures become recognisable rewards when a player opens the logbook.

## Colors

The paper is white, the land is yellow and the water is blue. Use dark ink for text. Let magenta compete with the map only when someone needs to act.

| Tokens                     | Use                                                                                                       | Pairing                                                                              |
| -------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| magenta, magenta-deep      | Main action, current tab, route ahead, focus                                                              | White text on either solid fill. Deep is the hover state.                            |
| magenta-pale               | Selected answer, arrived marker                                                                           | Ink or deep magenta text                                                             |     |
| ink, slate                 | Headings, body, supporting text and metadata                                                              | Ink for the question, slate for distance, duration and attribution                   |
| edge                       | Outline of an idle control                                                                                | At least 3:1 on white, water-pale and land-pale                                      |
| rule, mist, white          | Dividers, hover surfaces and reading areas                                                                | Rule separates rows. A control that needs a visible boundary must use a darker edge. |
| land, land-deep, land-pale | Skyline, illustration ground, check-in panel and demo notice. Deep is only the stripe on the demo notice. | Ink on yellow. Reserve white for clear reading areas.                                |
| water, water-pale          | Harbour and challenge area                                                                                | Use ink over pale water. Keep ordinary text off illustrated water.                   |
| copper, copper-pale        | Completion and positive feedback                                                                          | Pair color with a check or explicit text.                                            |
| brick                      | Wrong-answer feedback                                                                                     | Pair with a written recovery step on a light surface.                                |

The shield uses its own red in [site-nav.tsx](src/components/site-nav.tsx). Illustration pigments in [ink.ts](src/components/art/ink.ts) include separate copper and brick values for sunlit walls and shaded roofs. Keep these out of the action palette. The map has a dedicated [chart style](src/components/map/chart-style.ts).

### Contrast checks

At full opacity on white, ink is about 16.3:1, slate 7.4:1 and magenta 6.8:1. Recheck combinations on actual filled surfaces. Target at least 4.5:1 for ordinary text and 3:1 for large text and meaningful control boundaries. A disabled button still needs a readable label and an explanation when the reason is unclear.

## Typography

[Global styles](src/app/globals.css) set the families and heading character. [The root layout](src/app/layout.tsx) loads the variable fonts locally. Use the width axis for Archivo. Never scale letters with a CSS transform.

| Role        | Size                                            | Application                                                                 |
| ----------- | ----------------------------------------------- | --------------------------------------------------------------------------- |
| Display     | 41.6 px on phones, 60 px from sm, 72 px from lg | Home only. Balance the title within its column.                             |
| Headline    | 30 px for Explore and stop names                | Place the stop number above the name. Keep the name readable when it wraps. |
| Route title | 24 px on phones, 30 px from sm                  | Align the seamark to the first line.                                        |
| Title       | 20 px                                           | Route rows and the challenge heading                                        |
| Body        | 16 px with 24 px line height                    | Utility copy and controls. Keep the verb at the start of the button.        |
| Story       | 18 px with 1.6 line height                      | Historical paragraphs. Keep a useful detail near the question.              |
| Label       | 14 px for supporting facts                      | Do not reduce a long place name to make it fit. Wrap before shrinking.      |
| Small       | 13 px                                           | Second line of the “Stand here” sign and names under logbook pictures only  |

Headings use weight 720, 118% width and −0.012 em tracking. Most headings use a 1.12 line height. The home display uses a tighter 1.02. Keep German accents, punctuation and names intact. Test Speicherstadt, Fischauktionshalle and Poggenmühlenbrücke. Keep Overture Maps together in the footer.

Actions use sentence case. The small uppercase label is reserved for short context such as “Brick and fire / 1 of 6”. Challenge questions use the story face, which separates them from the answers. Paragraphs and list items use pretty wrapping, headings use balanced wrapping, and long German names may break rather than overflow at large text sizes.

## Layout

Use the existing 4 px rhythm. Common distances are 8 px between related elements, 12 px between controls, 16 px inside panels, 20 px phone gutters, 24 px between groups and 28 px desktop panel gutters. Screens with limited height put facts and the start action above the longer story.

| Width          | Structure                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Below 640 px   | Single column, 56 px sticky header and 60 px fixed tabs plus bottom safe area. The map starts at 38 svh with a 280 px minimum. |
| 640–959 px     | More space for type and grouped actions. Retain phone navigation.                                                              |
| 960–1279 px    | Header links replace tabs. Place a 384–480 px content column beside a sticky map that fills the remainder.                     |
| 1280 px and up | The home wrapper caps at 80 rem. The logbook can use three thumbnail columns within each route.                                |

A 46 px simulation notice extends the sticky offset. Account for it during anchor jumps and focus restoration. The map moves into document flow on very short screens. A failed map leaves the list available. See [MapStage](src/components/map/map-stage.tsx) and [SiteNav](src/components/site-nav.tsx).

On a stop page the map shrinks to 31 svh (184 px minimum), so the viewing instruction and both ways to arrive come early on a phone. At 200% text the page may scroll vertically but never sideways. The route list stays available when the map cannot load.

## Elevation & Depth

Use flat fields of color, type and thin separators to create order. Map controls sit over visually busy data and need a solid backing. The current position marker uses a white perimeter and a 2 px outer ink ring. The simulated marker reverses the outer ring to white. Dialogs use a dimmed background and an ink edge.

The `map-surface` utility gives anything floating over the map a white backing, a 1 px edge and a shadow of 0 1px 5px rgba(16, 34, 47, 0.2). Reading panels, route rows and answers stay flat. Blocking dialogs are reserved for decisions that can lose progress.

## Shapes

The chart uses a square for Brick and fire, an upright triangle for Harbour marks and a circle for St. Pauli remix. Preserve these [seamark paths](src/components/seamark.tsx), their optical number placement and their spoken names. A circle marks a real position. A yellow diamond indicates a simulated walker.

| Radius | Token              | Use                                              |
| ------ | ------------------ | ------------------------------------------------ |
| 6 px   | `--radius-small`   | Small labels and text buttons                    |
| 8 px   | `--radius-control` | Buttons, answers, inputs, map labels, thumbnails |
| 12 px  | `--radius-panel`   | Dialogs and larger detail panels                 |

The map, page edges, progress segments and full-width illustration bands stay square. Idle controls have a 1 px edge. A selected answer adds a second magenta edge as an inset shadow, so the text does not move.

## Components

### Navigation and routes

- The logo links home. Explore includes route and stop pages. Use aria-current for the active tab and retain the icon with its text. On desktop keep the four-pixel current-page indicator and mist hover.
- A route row is one link. Include a recognisable elevation, seamark, route title, distance and time. Give stair counts before starting and label the estimate unverified. A count of zero does not establish a step-free route.
- Keep the overview useful with no GPS. Show where to stand separately from the building a player must inspect. Leave the attribution readable at every zoom.

The map has three levels, handled by [chart-map.tsx](src/components/map/chart-map.tsx):

1. **Overview.** Three named route labels. Choosing a label or its list row opens the same route.
2. **Route.** Six numbered stops, fitted inside the space the controls leave free.
3. **All 18 places.** Opened from the toggle beside the list.

[placement.ts](src/components/map/placement.ts) compares whole 44 px touch targets, not marker centres. Stops whose targets would overlap become one cluster that names its stops and zooms to them. Labels and stops also avoid the map controls and attribution. Layout runs again after every pan, zoom and resize.

A landmark keeps its marker at the building. Where the viewing point differs, a separate “Stand here” sign marks it. Never move the landmark marker to the viewing point.

### Buttons, links and forms

Buttons have a 48 px minimum height, 20 px horizontal padding, 8 px vertical padding and a 1 px edge. There are two variants. `primary` is solid magenta and turns deep magenta on hover. `outline` is white with a slate edge and turns mist on hover. Show one primary action per decision. `TextButton` is for a minor action beside the main one and keeps a 44 px target.

On press, the label shrinks to 97% while the button and its hit area stay still. Disabled actions use mist, slate and a rule edge, with no press response. Text links carry a 2 px magenta underline with a 4 px offset. The focus ring is 3 px magenta with a 2 px offset.

### Arrival, privacy and interruption

- Ask for location only on an explicit press. Explain local processing, show the waiting state, and keep manual arrival available if permission is denied or positioning fails.
- Keep simulated visits separate. Show the notice, the exit action and the mode-specific logbook. Confirm the named route before restarting. Preserve unrelated visits.
- If a write fails, say that progress is temporary, explain how to enable storage or free space, and provide Retry saving. Keep the current visit in memory.
- A manual arrival that has not been solved can be undone from the arrival card. Undo removes only that visit.
- A pending question is called “Challenge open”, including after the player has left. Never claim the player is still at the stop.

### Challenges and recovery

Use a fieldset and legend for choices. Make the whole row selectable with the native radio intact. For typed answers, use the requested keyboard and preserve accessible labels. Blank submissions prompt a selection or entry without charging an attempt. A wrong answer retains the input. Hints can open automatically on a real walk and remain optional in a simulation. In demo mode give an accessible equivalent of a visual clue. On success explain the local detail and offer one next action.

Submitting the same wrong answer again does not count as another attempt. The player is asked to try something different. Feedback is announced politely. A correct answer moves focus to the result without returning to the top of the page.

### Progress and logbook

The six equal segments represent stops in route order. White means untouched, magenta means arrived, ink means solved, and hatching indicates a skipped stop. Keep skipped stops playable. A pending thumbnail offers a link to the challenge. A solved illustration appears in color. Reset actions use a native dialog with a safe cancellation choice first.

The count always says what it counts: “2 of 6 solved, 1 skipped”. Each stop carries a written state: Solved, Challenge open or Skipped. Continuing a walk picks the most recent open challenge first, then the next unresolved stop on that route. The rules live in [progress.ts](src/lib/progress.ts).

### Motion

| Event                | Timing                                                         | Intent                                                                                 |
| -------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Harbour arrival      | Sun 1.8 s, birds 2.8 s, docking 3.2 s, wake 2.4 s, water 3.4 s | One pass on entry. Links are usable from the first frame.                              |
| Simulated leg        | 2.6 s when a leg exists                                        | Move along the recorded path. A reset or exit cancels the walk.                        |
| Press                | 110 ms                                                         | Acknowledge a touch without resizing the target.                                       |
| State change, dialog | 150 ms                                                         | Color, selection, opening and closing                                                  |
| Route selection      | 210 ms                                                         | Fade the chosen route in and the others out.                                           |
| Reward               | 350 ms, picture color 700 ms                                   | Result, stamp and new progress segment. Plays only when the stop has just been solved. |

With reduced motion, show the final frame immediately. No looping pulse and no compulsory intro. MapLibre positions the outer marker, so animate only the symbol inside it. Motion is plain CSS. No animation library is installed.

## Do's and Don'ts

### Do

- **Do** retain the same route shape from the map to the logbook.
- **Do** keep the map attribution and its data licence accessible.
- **Do** test check-in with location blocked, offline mode and session-only storage.
- **Do** test keyboard order, focus after disappearing buttons and reduced motion.
- **Do** inspect 320, 390, 640, 960, 1024 and 1440 px layouts with real place names.

### Don't

- **Don't** use a colored segment as the only indication of progress.
- **Don't** let targets overlap or make a smaller touch area to fit another button.
- **Don't** infer geographic accuracy from a simplified landmark drawing.
- **Don't** add a second solid button to the same decision.
- **Don't** round the map, the progress scale or a seamark.

### Maintenance

Use [globals.css](src/app/globals.css), [UI primitives](src/components/ui.tsx), [map](src/components/map/chart-map.tsx), [challenges](src/components/challenge-card.tsx) and [logbook](src/components/logbook.tsx) as implementation references. Update this document, the [Impeccable sidecar](.impeccable/design.json) and the README screenshots in the same change as the code.
