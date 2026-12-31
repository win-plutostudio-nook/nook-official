// nook.plutostudio.win: static page plus counted installer downloads.
// Reads the release bucket only. The updater keeps using nook-updates.
const packages = {
  "mac-arm": (v) => ["Nook_" + v + "_aarch64.dmg", "application/x-apple-diskimage"],
  "mac-intel": (v) => ["Nook_" + v + "_x64.dmg", "application/x-apple-diskimage"],
  windows: (v) => ["Nook_" + v + "_x64-setup.exe", "application/vnd.microsoft.portable-executable"],
  deb: (v) => ["Nook_" + v + "_amd64.deb", "application/vnd.debian.binary-package"],
  rpm: (v) => ["Nook-" + v + "-1.x86_64.rpm", "application/x-rpm"],
};
const secure = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

let cached;
async function manifest(bucket) {
  if (cached && Date.now() - cached.at < 60000) return cached.value;
  const object = await bucket.get("latest.json");
  if (!object) throw Error("Missing latest.json");
  const value = await object.json();
  if (!/^\d+\.\d+\.\d+$/.test(value.version) || !value.files)
    throw Error("Invalid latest.json");
  if (value.macIntelFallback !== undefined &&
      (typeof value.macIntelFallback !== "string" || !/^\d+\.\d+\.\d+$/.test(value.macIntelFallback)))
    throw Error("Invalid Intel installer version");
  cached = { at: Date.now(), value };
  return value;
}

// A Range request counts only when it starts at byte 0, so resumed transfers are not recounted.
function firstRequest(request) {
  const range = request.headers.get("Range");
  return !range || /^bytes=0-\d*$/.test(range.trim());
}

async function download(request, env, ctx, platform) {
  const pick = packages[platform];
  if (!pick) return new Response("Not found", { status: 404, headers: secure });
  const release = await manifest(env.RELEASES);
  const version = (platform === "mac-intel" && release.macIntelFallback) || release.version;
  const [name, type] = pick(version);
  if (version === release.version && !release.files[name])
    return new Response("Not found", { status: 404, headers: secure });
  const key = "v" + version + "/" + name;
  const head = request.method === "HEAD";
  const object = head
    ? await env.RELEASES.head(key)
    : await env.RELEASES.get(key, { range: request.headers });
  if (!object) return new Response("Not found", { status: 404, headers: secure });
  const headers = new Headers({
    ...secure,
    "Content-Type": type,
    "Content-Disposition": 'attachment; filename="' + name + '"',
    "Cache-Control": "no-store",
    "Accept-Ranges": "bytes",
    ETag: object.httpEtag,
    "X-Robots-Tag": "noindex",
  });
  let status = 200;
  const range = object.range;
  if (!head && range && request.headers.has("Range")) {
    const start = range.offset ?? object.size - range.suffix;
    const length = range.length ?? object.size - start;
    headers.set("Content-Range", "bytes " + start + "-" + (start + length - 1) + "/" + object.size);
    headers.set("Content-Length", String(length));
    status = 206;
  } else headers.set("Content-Length", String(object.size));
  if (!head && firstRequest(request))
    ctx.waitUntil(
      env.DB.prepare(
        "INSERT INTO downloads (version, platform, day, count) VALUES (?1, ?2, date('now'), 1) " +
          "ON CONFLICT (version, platform, day) DO UPDATE SET count = count + 1",
      )
        .bind(version, platform)
        .run(),
    );
  return new Response(head ? null : object.body, { status, headers });
}

async function info(env) {
  const [release, row] = await Promise.all([
    manifest(env.RELEASES),
    env.DB.prepare("SELECT COALESCE(SUM(count), 0) AS total FROM downloads").first(),
  ]);
  return Response.json(
    { version: release.version, macIntelFallback: release.macIntelFallback, total: row.total },
    { headers: { ...secure, "Cache-Control": "public, max-age=15" } },
  );
}

// Per-request nonce so the zone's injected Cloudflare scripts (bot detection,
// Web Analytics) can run under a CSP without 'unsafe-inline'.
async function page(request, env) {
  const res = await env.ASSETS.fetch(request);
  if (!res.ok || !(res.headers.get("Content-Type") || "").includes("text/html")) return res;
  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const headers = new Headers(res.headers);
  headers.set(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data:; style-src 'self'; " +
      "script-src 'self' 'nonce-" + nonce + "' https://static.cloudflareinsights.com; " +
      "connect-src 'self' https://cloudflareinsights.com; font-src 'self'; object-src 'none'; " +
      "frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  );
  headers.set("Cache-Control", "no-cache");
  return new HTMLRewriter()
    .on("script", { element: (e) => e.setAttribute("nonce", nonce) })
    .transform(new Response(res.body, { status: res.status, headers }));
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD")
      return new Response(null, { status: 405, headers: { ...secure, Allow: "GET, HEAD" } });
    try {
      if (pathname === "/api/release") return await info(env);
      const match = pathname.match(/^\/download\/([a-z-]+)$/);
      if (match) return await download(request, env, ctx, match[1]);
    } catch (error) {
      console.error(error);
      return new Response("Service unavailable", { status: 503, headers: { ...secure, "Retry-After": "30" } });
    }
    if (pathname === "/" || pathname === "/index.html") return page(request, env);
    return env.ASSETS.fetch(request);
  },
};
