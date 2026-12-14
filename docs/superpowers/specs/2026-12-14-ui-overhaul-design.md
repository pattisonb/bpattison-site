# UI overhaul

## Why
The site read as a generic template: a soft purple look that changed colour on
every page, six equal cards, and a muted one-liner under every heading. It
should look like Brian's, and it should lead with the work.

## Goals
- Home page leads with the work. Pocket College Football is a large feature;
  Spotify Stats, Tic Tac Toe and Votify sit below as rows; Anim and GitHub are
  plain links.
- One look everywhere: one accent, one neutral hue, one type pairing.
- More character: large headings, squarer corners, flat surfaces.
- Wording with urgency on every call to action.
- No descriptive subtext under headings, and no small labels above them.
- Tic Tac Toe's board sits on the page's left edge.

## Non-goals
How Votify, Spotify Stats and Tic Tac Toe work; dark mode; Craigslist mode
(both must keep working with the new layout).

## Anti-goals
Anything that reads as an AI-built template: heading + grey tagline pairs,
pastel pills, purple gradients, uniform card grids.

## Approaches
1. Restyle in place (same layout, new colours). Cheapest, but keeps the card
   grid and the template feel.
2. **Chosen:** new home layout and one shared token set, keeping each project
   page's inner workings untouched. Changes what a visitor sees first without
   risking the apps.
3. Rebuild every page from scratch. Most freedom, but Votify alone is 2,600
   lines and its behaviour is out of scope.

## Design
- Tokens (`src/index.css`): warm neutral hue, single vermilion accent, ink
  primary buttons, small radii, almost no shadows. Bricolage Grotesque for
  headings, Instrument Sans for body.
- Home: one two-tone heading, then the feature panel in the game's own navy
  and maroon with its helmet art, then project rows, then "Elsewhere" links.
- Projects page: heading plus the same showcase.
- Page headers: heading only. Tic Tac Toe's explanation moves to the foot of
  its page; the game tree keeps its instructions because the tree is unusable
  without them.
- Baseline rules from the earlier pass still hold (eased gradients, focus
  ring, svh, slashed zero, no sideways scroll, tinted shadows on colour).

## Left to the builder
Exact sizes and spacing; Craigslist-mode equivalents for the new components.
