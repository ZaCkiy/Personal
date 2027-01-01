# Revision guide

The hero uses a responsive Kamui-style layout: portfolio hero copy on the left, and the locked 16:9 floating island rig on the right (stacked cleanly on mobile/HP).

## Layer order and speed (normal depth `1.0x`)

| Layer | z-index | Speed | Container |
|---|---:|---:|---|
| Sky | 1 | +0.06 | `.bg-layers` (full-bleed) |
| Clouds | 2 | +0.11 | `.bg-layers` (full-bleed) |
| Cliff / waterfall | 3 | -0.03 | `.island-rig` (`16:9`) |
| House | 4 | -0.05 | `.island-rig` (`16:9`) |
| Floating island | 5 | -0.08 | `.island-rig` (`16:9`) |

Do not use additive pixel scaling (`SHARED_SCALE_PX`), because `(baseWidth + 600) / baseWidth` scales smaller cutouts (`house`, `waterfall`) much larger than `island` and breaks alignment.
