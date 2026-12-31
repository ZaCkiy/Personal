const SHARED_SCALE_PX = 600;

export const PARALLAX_LAYER_ENTRIES = Object.freeze([
  Object.freeze({ name: "sky", speed: 0.06, scalePx: SHARED_SCALE_PX }),
  Object.freeze({ name: "clouds", speed: 0.11, scalePx: SHARED_SCALE_PX }),
  Object.freeze({ name: "waterfall", speed: -0.03, scalePx: SHARED_SCALE_PX }),
  Object.freeze({ name: "house", speed: -0.05, scalePx: SHARED_SCALE_PX }),
  Object.freeze({ name: "island", speed: -0.08, scalePx: SHARED_SCALE_PX })
]);
