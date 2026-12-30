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
  land-pale: '#fdf3cf'
  water: '#4f9dc0'
  water-pale: '#d8ecf5'
  magenta: '#b0125b'
  magenta-deep: '#8a0c46'
  magenta-pale: '#fae6ef'
  copper: '#23695a'
  copper-pale: '#dff0ea'
  brick: '#a03e27'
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
rounded:
  square: 0px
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
  button-ink:
    backgroundColor: '{colors.ink}'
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
    backgroundColor: '{colors.ink}'
    textColor: '{colors.white}'
    rounded: '{rounded.control}'
    padding: 0.5rem 1rem
  entry:
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: 0.5rem 0.75rem
  marker:
    size: 44px
    backgroundColor: '{colors.white}'
    textColor: '{colors.ink}'
---

# Hamburg Quest design system

## Overview

**Creative North Star — A printed harbour chart**

A player should recognise Hamburg before reading the title. Draw the skyline, route marks and landmarks with the same flat shapes that appear in the logbook. The city supplies the detail. Keep the controls quiet enough to read outside while holding a phone in one hand.

The frontmatter records the shipped interface at `8fb91e8`. The sections marked **Proposal** describe a direction awaiting approval. Future work should follow the shipped tokens until a decision is recorded. Product requirements live in [PRODUCT.md](PRODUCT.md).

**Key characteristics**

- Wide Archivo headings sit above compact, plain instructions.
- Source Serif 4 gives a street story a different reading pace.
- Magenta marks the next action. Each route has its own colour, shape and name.
- Pictures become recognisable rewards when a player opens the logbook.

### Proposal — mobile review

![Proposed route overview, Rathaus check-in and question](docs/mobile-design-proposal.png)

The three frames are independent examples. The right frame shows a selected answer for review. A new question always opens with nothing selected. The medallion illustration belongs to the remote simulation. People at the building get the observation prompt first. The rounded device frames and gray canvas belong to the presentation only.

| Decision      | Shipped                                  | Proposal for review                                                                                |
| ------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| First map     | Numbered stops on all routes             | Three named starts. Select one to reveal its six stops. Retain access to all places and map tools. |
| Check-in      | Location explanation followed by actions | Viewing instruction first, both actions together, one privacy line                                 |
| Corners       | Square controls                          | 8 px controls and thumbnails, 12 px detail panel                                                   |
| Borders       | 2 px ink on many adjacent items          | 1 px on idle controls, pale dividers on list rows, 2 px selected edge                              |
| Answer rhythm | 8 px gaps, solid ink selection           | 12 px gaps, dark magenta on pale magenta and a checked radio                                       |
| Motion        | Harbour intro, stamp, result entrance    | One short response to a deliberate action                                                          |

## Colors

The paper is white, the land is yellow and the water is blue. Use dark ink for text. Let magenta compete with the map only when someone needs to act.

| Tokens                | Use                                                          | Pairing                                                                              |
| --------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| magenta, magenta-deep | Main action, current tab, focus                              | White text on either solid fill. Deep is the hover state.                            |
| magenta-pale          | Soft emphasis                                                | Ink or deep magenta text. Proposed selected answer fill.                             |
| ink, slate            | Headings, body, supporting text and metadata                 | Ink for the question, slate for distance, duration and attribution                   |
| rule, mist, white     | Dividers, hover surfaces and reading areas                   | Rule separates rows. A control that needs a visible boundary must use a darker edge. |
| land, land-pale       | Skyline, illustration ground, check-in panel and demo notice | Ink on yellow. Reserve white for clear reading areas.                                |
| water, water-pale     | Harbour and challenge area                                   | Use ink over pale water. Keep ordinary text off illustrated water.                   |
| copper, copper-pale   | Completion and positive feedback                             | Pair color with a check or explicit text.                                            |
| brick                 | Wrong-answer feedback                                        | Pair with a written recovery step on a light surface.                                |

The shield uses its own red in [site-nav.tsx](src/components/site-nav.tsx). Illustration pigments in [ink.ts](src/components/art/ink.ts) include separate copper and brick values for sunlit walls and shaded roofs. Keep these out of the action palette. The map has a dedicated [chart style](src/components/map/chart-style.ts).

### Contrast checks

At full opacity on white, ink is about 16.3:1, slate 7.4:1 and magenta 6.8:1. Recheck combinations on actual filled surfaces. Target at least 4.5:1 for ordinary text and 3:1 for large text and meaningful control boundaries. A disabled button still needs a readable label and an explanation when the reason is unclear.

## Typography

[Global styles](src/app/globals.css) set the families and heading character. [The root layout](src/app/layout.tsx) loads the variable fonts locally. Use the width axis for Archivo. Never scale letters with a CSS transform.

| Role        | Shipped use                                     | Application                                                                 |
| ----------- | ----------------------------------------------- | --------------------------------------------------------------------------- |
| Display     | 41.6 px on phones, 60 px from sm, 72 px from lg | Home only. Balance the title within its column.                             |
| Headline    | 30 px for Explore and stop names                | Place the stop number above the name. Keep the name readable when it wraps. |
| Route title | 24 px on phones, 30 px from sm                  | Align the seamark to the first line.                                        |
| Title       | 20 px                                           | Route rows and the challenge heading                                        |
| Body        | 16 px with 24 px line height                    | Utility copy and controls. Keep the verb at the start of the button.        |
| Story       | 18 px with 1.6 line height                      | Historical paragraphs. Keep a useful detail near the question.              |
| Label       | 14 px for supporting facts                      | Do not reduce a long place name to make it fit. Wrap before shrinking.      |

Headings use weight 720, 118% width and −0.012 em tracking. Most headings use a 1.12 line height. The home display uses a tighter 1.02. Keep German accents, punctuation and names intact. Test Speicherstadt, Fischauktionshalle and Poggenmühlenbrücke. Keep Overture Maps together in the footer.

**Proposal.** Use sentence case for actions. Restrict the small uppercase route label to short context such as “Brick and fire / 1 of 6”. Try the story face for the observation question to separate it from selectable answers. Use pretty wrapping for the home route summaries.

## Layout

Use the existing 4 px rhythm. Common distances are 8 px between related elements, 12 px between controls, 16 px inside panels, 20 px phone gutters, 24 px between groups and 28 px desktop panel gutters. Screens with limited height put facts and the start action above the longer story.

| Width          | Structure                                                                                                                      |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Below 640 px   | Single column, 56 px sticky header and 60 px fixed tabs plus bottom safe area. The map starts at 38 svh with a 280 px minimum. |
| 640–959 px     | More space for type and grouped actions. Retain phone navigation.                                                              |
| 960–1279 px    | Header links replace tabs. Place a 384–480 px content column beside a sticky map that fills the remainder.                     |
| 1280 px and up | The home wrapper caps at 80 rem. The logbook can use three thumbnail columns within each route.                                |

A 46 px simulation notice extends the sticky offset. Account for it during anchor jumps and focus restoration. The map moves into document flow on very short screens. A failed map leaves the list available. See [MapStage](src/components/map/map-stage.tsx) and [SiteNav](src/components/site-nav.tsx).

Place GPS and manual arrival below the stop name, above its description and illustration. Keep both check-in choices visible within a 390 × 844 phone before scrolling. At 320 × 640 prioritise the two actions over decorative height. At 200% zoom allow vertical scrolling. Never hide a focused action behind the bottom tabs. Keep the route comparison available when the map cannot load.

## Elevation & Depth

Use flat fields of color, type and thin separators to create order. Map controls sit over visually busy data and need a solid backing. The current position marker uses a white perimeter and a 2 px outer ink ring. The simulated marker reverses the outer ring to white. Dialogs use a dimmed background and an ink edge.

**Proposal.** On map labels only, try a subtle shadow of 0 1px 5px rgba(16, 34, 47, 0.27) to keep street lines separate. Keep reading panels, route rows and answers flat. Reserve blocking overlays for decisions that can lose progress.

## Shapes

The chart uses a square for Brick and fire, an upright triangle for Harbour marks and a circle for St. Pauli remix. Preserve these [seamark paths](src/components/seamark.tsx), their optical number placement and their spoken names. A circle marks a real position. A yellow diamond indicates a simulated walker.

**Current controls.** Keep cartographic geometry crisp. Use 8 px corners on buttons, answers, map labels and thumbnails. Use 12 px on the home route illustrations, arrival panels and dialogs. Keep the map, page edges, progress segments and full-width illustration bands square. An idle answer needs a discernible edge. Keep the ink border and invert the selected answer.

## Landmark illustration prompt

Use this prompt for new stops and revisions. The reference is [Rathaus](src/components/art/landmarks.tsx), with its dark clock face, gold ring and gold hands.

> Draw [landmark] as a minimal front elevation for Hamburg Quest. Start with the distinctive silhouette, then add two or three identifying features visible from [viewpoint]. Preserve the proportions of the roof, facade and openings. Use a straight baseline and vertical walls. Show depth with one darker plane on the right, with light from the left. Keep the foreground clear. Use the existing flat chart palette of sunflower sky, navy openings, warm stone, red brick, verdigris roofs and blue water. Use small gold accents for clocks and focal details. Set windows, arches and dormers on a regular grid, mirror matching wings, and use generous gaps between forms. Keep fine details subordinate to the outline. Omit gradients, grain, photorealistic lighting, decorative borders and extra scenery. Preserve the landmark’s character without adding labels. Read the stop’s question first: the drawing must neither show the answer nor contradict it.

Build the drawing in SVG with the [shared palette and geometry helpers](src/components/art/ink.ts). The view box is 320 × 230, starting at (0, −30). Ground is at y = 170. Keep the sky and ground in LandfallView so the silhouette can be reused in the skyline. Check the full illustration on a phone, the centre crop in the route strip, an 80 px thumbnail and the skyline when applicable.

## Components

### Navigation and routes

- The logo links home. Explore includes route and stop pages. Use aria-current for the active tab and retain the icon with its text. On desktop keep the four-pixel current-page indicator and mist hover.
- A route row is one link. Include a recognisable elevation, seamark, route title, distance and time. Leave stair counts off cards. Explain mapped stairs in plain language under “Before you go”. A count of zero does not establish a step-free route.
- Keep the overview useful with no GPS. Show where to stand separately from the building a player must inspect. Leave the attribution readable at every zoom.

Each route has one colour and keeps it everywhere: burnt orange for Brick and fire, teal for Harbour marks and magenta for St. Pauli remix. Use it for the route line, the seamark, the open stop and its “Stand here” sign, on the overview, the home page, the route and stop pages and the logbook. Use lighter versions on navy labels. Sections ahead are dashed. On an open route, completed sections turn solid ink.

Start with three named routes. Tapping the corresponding row or label should isolate the same route. Show six stops and fit the path within the usable map rectangle. Provide an all-places view and a return to the overview. At crowded scales use a labelled cluster that zooms to its members. Test complete 44 × 44 px hit rectangles against each other, controls, map edges and attribution after resize, zoom and pan.

### Buttons, links and forms

Shipped buttons have a 48 px minimum height, 20 px horizontal padding, 8 px vertical padding and a 2 px edge. Primary moves from magenta to deep magenta on hover. Ink moves to slate. Outline moves from white to mist. Disabled actions use mist, slate and a rule edge. Text links carry a 2 px magenta underline with a 4 px offset. The focus ring is 3 px magenta with a 2 px offset.

**Proposal.** Give the main action one solid fill and the adjacent action a 1 px slate outline. Keep the same minimum height and keyboard target. Use a short press response. Disabled actions have no press motion. Preserve a visible focus ring on selected answers and against map colors.

### Arrival, privacy and interruption

- Ask for location only on an explicit press. Explain local processing, show the waiting state, and keep manual arrival available if permission is denied or positioning fails.
- Keep simulated visits separate. Show the notice, the exit action and the mode-specific logbook. Confirm the named route before restarting. Preserve unrelated visits.
- If a write fails, say that progress is temporary, explain how to enable storage or free space, and provide Retry saving. Keep the current visit in memory.

Label the first viewpoint “Stand here · Rathausmarkt”. Keep the building label at the landmark. Offer Undo only before the first attempt at a manually marked stop. Undo affects only that visit. Use “Challenge open” for a pending question even when the player has left.

### Challenges and recovery

Use a fieldset and legend for choices. Make the whole row selectable with the native radio intact. For typed answers, use the requested keyboard and preserve accessible labels. Blank submissions prompt a selection or entry without charging an attempt. A wrong answer retains the input. Hints can open automatically on a real walk and remain optional in a simulation. In demo mode give an accessible equivalent of a visual clue. On success explain the local detail and offer one next action.

Count each distinct wrong answer once per stop, even after a reload. Ask the player to choose or enter something different. Announce feedback politely. A correct answer should bring focus to the result without sending the player back to the top of the page.

### Progress and logbook

The six equal segments represent stops in route order. White means untouched, magenta means arrived, ink means solved, and hatching indicates a skipped stop. Keep skipped stops playable. A pending thumbnail offers a link to the challenge. A solved illustration appears in color. Reset actions use a native dialog with a safe cancellation choice first.

Put “solved” beside the visible count. Resume the most recently interrupted open challenge before selecting the next stop in catalogue order. Validate multiple routes, a stale visit from yesterday and a reset in another tab.

### Motion

| Event                    | Timing                                                         | Intent                                                          |
| ------------------------ | -------------------------------------------------------------- | --------------------------------------------------------------- |
| Harbour arrival          | Sun 1.8 s, birds 2.8 s, docking 3.2 s, wake 2.4 s, water 3.4 s | One pass on entry. Links are usable from the first frame.       |
| Simulated leg            | 2.6 s when a leg exists                                        | Move along the recorded path. A reset or exit cancels the walk. |
| Result and stamp         | 350 ms rise, 400 ms stamp                                      | Explain progress once. Keep the final state readable.           |
| Proposed touch feedback  | 120 ms press, 150 ms color change                              | Acknowledge a press without resizing the hit rectangle.         |
| Proposed route selection | 210 ms reveal, 220 ms single pulse                             | Emphasise the selected route once. Never delay navigation.      |

Honor reduced motion with the final frame immediately visible. No looping pulse, camera travel or compulsory intro. Keep map positioning on the outer marker and animate its inner symbol. Use CSS for short control transitions. No new runtime library is required for the review proposal.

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
- **Don't** mistake the review board for a full navigation specification.
- **Don't** infer geographic accuracy from a simplified landmark drawing.
- **Don't** ship proposed styling by changing the documented baseline before approval.

### Maintenance

Use [globals.css](src/app/globals.css), [UI primitives](src/components/ui.tsx), [map](src/components/map/chart-map.tsx), [challenges](src/components/challenge-card.tsx) and [logbook](src/components/logbook.tsx) as implementation references. Review this document, the Impeccable sidecar and the rendered screens together after approved changes. Update the baseline only when the corresponding code ships.
