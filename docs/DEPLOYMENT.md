# Cloudflare Worker static assets

The Worker is named `personal`. Cloudflare Workers Builds runs `npx wrangler deploy` from the repository root.

- `wrangler.toml` declares the Worker and points Static Assets to the repository root.
- `index.html`, `src/styles.css`, `src/parallax.js`, and the five images in `assets/` are served as public static files.
- `.assetsignore` excludes documentation and deployment-only files from the public asset manifest.
- The composite reference image `assets/Gemini_Generated_Image_171b03ab56cce3b8.png` is excluded from this website's asset manifest. It remains only a composition reference in the repository.
- `src/worker.js` is a fallback for paths that do not match a static asset.

To deploy manually from the repository root:

```sh
npx wrangler deploy
```

The landing page contains no text or navigation. All five transparent scene layers are rendered in this order: sky, clouds, cliff/waterfall, house, floating island.
