# Revision guide

The hero is a five-layer 16:9 parallax scene. Keep original image canvases and transparent margins intact. All placement values are percentages relative to `.parallax-stage`.

## Layer order and speed

| Layer | z-index | Speed |
|---|---:|---:|
| Sky | 1 | +0.06 |
| Clouds | 2 | +0.11 |
| Cliff / waterfall | 3 | -0.03 |
| House | 4 | -0.05 |
| Floating island | 5 | -0.08 |

Positive speeds move down while scrolling. Negative speeds move up. Movement is calculated from the rendered stage height, not fixed pixels.

## Layer placement

| Layer | left | top | width | height | fit |
|---|---:|---:|---:|---:|---|
| Sky | 0% | -6% | 100% | 114% | cover |
| Clouds | -2% | -4% | 104% | 112% | cover |
| Waterfall | 46.43% | 22.75% | 35.94% | auto | contain |
| House | 29.46% | 31.48% | 22.47% | auto | contain |
| Floating island | 0% | 0% | 100% | 100% | contain |

## Structure

- `.parallax-track`: 260vh scroll runway.
- `.sticky-viewport`: sticky full-viewport scene.
- `.parallax-stage`: centered 16:9 coordinate stage.
- `.layer`: absolutely positioned images, percentages refer to the stage.

## Editing

Adjust the percentage values and `object-fit` in `src/styles.css`. Adjust speeds in the `layerSpeeds` map in `src/parallax.js`. Do not replace stage-height normalization with fixed-pixel scroll distances. `prefers-reduced-motion` must keep the scene static.

## Asset mapping

- Sky: `Gemini_Generated_Image_37e8dca79b650bb1.jpeg`
- Clouds: `Gemini_Generated_Image_37e8dca79b650bb1.png`
- Waterfall / cliff: `Gemini_Generated_Image_37e8dca79b650bb1 (3).png`
- House: `Gemini_Generated_Image_37e8dca79b650bb1 (1).png`
- Floating island: `Gemini_Generated_Image_37e8dca79b650bb1 (2).png`
