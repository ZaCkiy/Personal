const ASSETS = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/src/styles.css", ["src/styles.css", "text/css; charset=utf-8"]],
  ["/src/parallax.js", ["src/parallax.js", "application/javascript; charset=utf-8"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1.jpeg", ["assets/Gemini_Generated_Image_37e8dca79b650bb1.jpeg", "image/jpeg"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1.png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1.png", "image/png"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1 (1).png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1 (1).png", "image/png"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1 (2).png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1 (2).png", "image/png"]],
  ["/assets/Gemini_Generated_Image_37e8dca79b650bb1 (3).png", ["assets/Gemini_Generated_Image_37e8dca79b650bb1 (3).png", "image/png"]]
]);

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    let path;
    try {
      path = decodeURIComponent(new URL(request.url).pathname);
    } catch {
      return new Response("Bad Request", { status: 400 });
    }

    const asset = ASSETS.get(path);
    if (!asset) return new Response("Not Found", { status: 404 });

    const [filePath, contentType] = asset;
    const upstream = new URL(
      "https://raw.githubusercontent.com/ZaCkiy/Personal/main/" +
      filePath.split("/").map(encodeURIComponent).join("/")
    );

    const response = await fetch(upstream, {
      cf: { cacheEverything: true, cacheTtl: 3600 }
    });

    if (!response.ok) {
      return new Response("Asset unavailable", {
        status: 502,
        headers: { "Cache-Control": "no-store" }
      });
    }

    const headers = new Headers(response.headers);
    headers.set("Content-Type", contentType);
    headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
    headers.set("X-Content-Type-Options", "nosniff");

    return new Response(request.method === "HEAD" ? null : response.body, {
      status: 200,
      headers
    });
  }
};
