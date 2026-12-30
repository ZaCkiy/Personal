# Revision guide

The scene is intentionally split into independent image layers. Keep transparent margins and do not crop the source canvases unless all layer positions are adjusted together.

## Adjusting the composition

Edit `src/styles.css`:
- `.waterfall`: width, top, left
- `.island`: width, top, left
- `.house`: width, top, left
- `.clouds`: scale and object-position

## Adjusting parallax strength

Edit `src/parallax.js`:
- Pointer horizontal strength: `34`
- Pointer vertical strength: `25`
- Scroll movement: `42`
- Smoothing: `0.075` (smaller is softer, larger is faster)

## How to request a revision

Send a screenshot and describe the exact mismatch, for example: “house 8% smaller”, “waterfall 30px to the right”, or “parallax feels too strong”. Mention desktop or mobile. Change one group at a time so the layers remain aligned.
