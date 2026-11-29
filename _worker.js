// Pages advanced mode: fetch only the public yfamily paths this catalog uses.
// Catalog HTML is served as plain text, never as executable same-origin HTML.
const API_PREFIX = "/api/yfamily/";
const CATALOG_PAGES = Object.freeze({
  shadowrocket: "/shadowrocket",
  quantumultx: "/quantumultx",
  stash: "/stash",
  loon: "/loon",
});
// Match yfamilyResourceUrl in yfamily-source.js: a 1-200 character ASCII stem,
// ordinary dots/plus signs inside the basename, then a native extension.
const FILE_PATH = /^\/api\/yfamily\/file\/(module|rewrite|stoverride|plugin)\/([A-Za-z0-9][A-Za-z0-9._+-]{0,199})\.([A-Za-z]+)$/;
const FILE_EXTENSIONS = Object.freeze({
  module: ["module", "sgmodule"], rewrite: ["conf"], stoverride: ["stoverride"], plugin: ["plugin"],
});
const MAX_BYTES = 2 * 1024 * 1024;
const SUCCESS_HEADERS = Object.freeze({
  "Content-Type": "text/plain; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'; sandbox",
  "Referrer-Policy": "no-referrer",
  "Cross-Origin-Resource-Policy": "same-origin",
  "Cache-Control": "public, max-age=3600",
});

function failure(status, message, extraHeaders = {}) {
  return new Response(message, {
    status,
    headers: { ...SUCCESS_HEADERS, "Cache-Control": "no-store", ...extraHeaders },
  });
}

function headResponse(response, method) {
  return method === "HEAD"
    ? new Response(null, { status: response.status, headers: response.headers })
    : response;
}

// The factory keeps tests independent of Cloudflare bindings and real traffic.
export function createYfamilyWorker({
  fetchImpl = (...args) => globalThis.fetch(...args),
  cache = globalThis.caches?.default,
  timeoutMs = 15000,
} = {}) {
  return {
    async fetch(request, env, context) {
      const url = new URL(request.url);
      if (!url.pathname.startsWith(API_PREFIX)) return env.ASSETS.fetch(request);
      if (!["GET", "HEAD"].includes(request.method)) {
        return failure(405, "Method not allowed.", { Allow: "GET, HEAD" });
      }
      // A fixed path, with no query, credentials, decoding or forwarded headers,
      // prevents this endpoint from becoming an arbitrary URL proxy.
      if (url.search || url.username || url.password || url.pathname.includes("%")) {
        return headResponse(failure(400, "Invalid resource path."), request.method);
      }
      const catalogMatch = /^\/api\/yfamily\/catalog\/([a-z]+)$/.exec(url.pathname);
      const catalogPath = catalogMatch && Object.hasOwn(CATALOG_PAGES, catalogMatch[1])
        ? CATALOG_PAGES[catalogMatch[1]] : null;
      const fileMatch = FILE_PATH.exec(url.pathname);
      const filePath = fileMatch && FILE_EXTENSIONS[fileMatch[1]].includes(fileMatch[3].toLowerCase())
        ? `/${fileMatch[1]}/${fileMatch[2]}.${fileMatch[3]}` : null;
      const upstreamPath = catalogPath || filePath;
      if (!upstreamPath) {
        return headResponse(failure(404, "Resource not found."), request.method);
      }
      const cacheKey = new Request(url.href, { method: "GET" });
      if (cache) {
        try {
          const cached = await cache.match(cacheKey);
          if (cached) return headResponse(cached, request.method);
        } catch { /* An unavailable edge cache must not block the source. */ }
      }
      try {
        const upstream = await fetchImpl(`https://yfamilys.com${upstreamPath}`, {
          method: "GET",
      // Cloudflare Workers 不支持 redirect:"error"，改回去 /api/yfamily/* 会全部 502，2026-11-29 实测踩过，禁止修改这一行
      redirect: "manual",
          credentials: "omit",
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (!upstream.ok) {
          const status = upstream.status === 429 ? 429 : 502;
          return headResponse(failure(status, "The source is temporarily unavailable."), request.method);
        }
        const advertisedSize = Number(upstream.headers.get("content-length"));
        if (advertisedSize > MAX_BYTES) {
          return headResponse(failure(502, "The source file is too large."), request.method);
        }
        const body = await upstream.arrayBuffer();
        if (!body.byteLength || body.byteLength > MAX_BYTES) {
          return headResponse(failure(502, "Invalid source content."), request.method);
        }
        if (filePath) {
          const prefix = new TextDecoder().decode(body.slice(0, 1024));
          if (/text\/html|application\/xhtml/i.test(upstream.headers.get("content-type") || "") ||
              /^\s*<(?:!doctype\s+html|html|head|body)\b/i.test(prefix)) {
            return headResponse(failure(502, "The source returned a webpage instead of a resource."), request.method);
          }
        }
        const response = new Response(body, { headers: SUCCESS_HEADERS });
        if (cache) {
          const save = Promise.resolve().then(() => cache.put(cacheKey, response.clone())).catch(() => {});
          if (context?.waitUntil) context.waitUntil(save);
          else await save;
        }
        return headResponse(response, request.method);
      } catch (error) {
        const status = error?.name === "TimeoutError" || error?.name === "AbortError" ? 504 : 502;
        return headResponse(failure(status, "The source is temporarily unavailable."), request.method);
      }
    },
  };
}

export default createYfamilyWorker();
