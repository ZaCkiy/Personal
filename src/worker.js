const ASSETS = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/src/styles.css", ["src/styles.css", "text/css; charset=utf-8"]],
  ["/src/parallax.js", ["src/parallax.js", "application/javascript; charset=utf-8"]],
  ["/src/parallax-config.js", ["src/parallax-config.js", "application/javascript; charset=utf-8"]],
  ["/src/site.css", ["src/site.css", "text/css; charset=utf-8"]],
  ["/src/fx.css", ["src/fx.css", "text/css; charset=utf-8"]],
  ["/src/app.js", ["src/app.js", "application/javascript; charset=utf-8"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1.jpeg", ["assets/Gemini_Generated_Image_37e8dca79b650bb1.jpeg", "image/jpeg"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1.png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1.png", "image/png"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1 (1).png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1 (1).png", "image/png"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1 (2).png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1 (2).png", "image/png"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1 (3).png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1 (3).png", "image/png"]],
  ["/assets/card-frame.png", ["assets/card-frame.png", "image/png"]],
  ["/assets/profile-photo.jpg", ["assets/profile-photo.jpg", "image/jpeg"]],
  ["/images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac.jpeg", ["public/images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac.jpeg", "image/jpeg"]],
  ["/images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac (1).jpeg", ["public/images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac (1).jpeg", "image/jpeg"]],
  ["/images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac (2).jpeg", ["public/images/present/ai-technology/Gemini_Generated_Image_3cdd8839645b1eac (2).jpeg", "image/jpeg"]],
  ["/images/present/ai-technology/Gemini_Generated_Image_a47a0e920fe08428.jpeg", ["public/images/present/ai-technology/Gemini_Generated_Image_a47a0e920fe08428.jpeg", "image/jpeg"]],
  ["/images/present/ai-technology/Gemini_Generated_Image_a47a0e920fe08428 (1).jpeg", ["public/images/present/ai-technology/Gemini_Generated_Image_a47a0e920fe08428 (1).jpeg", "image/jpeg"]],
  ["/images/present/graphic-design/20211222_193925.jpg", ["public/images/present/graphic-design/20211222_193925.jpg", "image/jpeg"]],
  ["/images/present/graphic-design/20220531_122945.jpg", ["public/images/present/graphic-design/20220531_122945.jpg", "image/jpeg"]],
  ["/images/present/graphic-design/20220714_170344.png", ["public/images/present/graphic-design/20220714_170344.png", "image/png"]],
  ["/images/present/graphic-design/ChatGPT Image Sep 11, 2026, 10_02_47 PM.png", ["public/images/present/graphic-design/ChatGPT Image Sep 11, 2026, 10_02_47 PM.png", "image/png"]],
  ["/images/present/graphic-design/Picsart_24-12-14_18-07-23-064.png", ["public/images/present/graphic-design/Picsart_24-12-14_18-07-23-064.png", "image/png"]],
]);

const CACHE_SECONDS = 3600;
const UPSTREAM_BASE = "https://raw.githubusercontent.com/ZaCkiy/Personal/main/";

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" }
      });
    }

    let path;
    try {
      path = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return new Response("Bad Request", { status: 400, headers: { "Cache-Control": "no-store" } });
    }

    const asset = ASSETS.get(path);
    const relativePath = path.startsWith("/") ? path.slice(1) : path;
    if ((!relativePath && !asset) || relativePath.split("/").some((segment) => segment === ".." || segment.startsWith("."))) {
      return new Response("Not Found", { status: 404, headers: { "Cache-Control": "no-store" } });
    }

    const candidates = asset ? [asset[0]] : [relativePath, `public/${relativePath}`];

    try {
      let upstream = null;
      for (const candidate of candidates) {
        const upstreamUrl = new URL(candidate.split("/").map(encodeURIComponent).join("/"), UPSTREAM_BASE);
        const response = await fetch(upstreamUrl, {
          method: "GET",
          cf: { cacheEverything: true, cacheTtl: CACHE_SECONDS }
        });
        if (response.ok) {
          upstream = response;
          break;
        }
        if (response.status !== 404) {
          return new Response("Asset unavailable", {
            status: 502,
            headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
          });
        }
      }

      if (!upstream) {
        return new Response("Not Found", { status: 404, headers: { "Cache-Control": "no-store" } });
      }

      const headers = new Headers(upstream.headers);
      if (asset) headers.set("Content-Type", asset[1]);
      headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Cross-Origin-Resource-Policy", "same-origin");

      return new Response(request.method === "HEAD" ? null : upstream.body, {
        status: upstream.status,
        headers
      });
    } catch {
      return new Response("Asset unavailable", {
        status: 502,
        headers: { "Cache-Control": "no-store" }
      });
    }
  }
};
