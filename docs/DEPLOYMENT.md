# Cloudflare Worker static assets

The Worker is named `personal`. Cloudflare Workers Builds runs `npx wrangler deploy` from the repository root.

- `wrangler.toml` declares the Worker and points Static Assets to the repository root.
- `index.html`, `src/styles.css`, `src/parallax.js`, and the five images in `assets/` are served as public static files.
- `.assetsignore` excludes documentation and deployment-only files from the public asset manifest.
- The composite reference image `assets/Gemini_Generated_Image_171b03ab56cce3b8.png` is excluded from the website asset manifest. It remains a composition reference only.
- `src/worker.js` remains available as a fallback for requests that do not match static assets.

To deploy manually from the repository root:

```sh
npx wrangler deploy
```

The landing page intentionally contains no text or navigation. The hero uses `.parallax-track` (260vh), a sticky viewport, and a centered 16:9 stage. The five image layers are ordered sky, clouds, cliff/waterfall, house, floating island. Positions are stage-relative percentages and scroll movement is based on the rendered stage height, preserving composition under browser zoom.
