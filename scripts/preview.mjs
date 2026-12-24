#!/usr/bin/env node
/**
 * Zero-dependency preview server for the statically exported site in ./out.
 *
 *   npm run build && npm start
 *
 * It reproduces GitHub Pages' hosting layout: when the site was built with a
 * basePath (e.g. /avon.lab.pvt.ltd), it is served under that same path.
 * The basePath is read from NEXT_PUBLIC_BASE_PATH, or detected from the built
 * HTML when the variable is not set.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

const ROOT = resolve(process.cwd(), "out");
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json; charset=utf-8",
};

function normalizeBase(value) {
  const trimmed = String(value || "").replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "";
}

async function resolveBasePath() {
  if (process.env.NEXT_PUBLIC_BASE_PATH !== undefined) {
    return normalizeBase(process.env.NEXT_PUBLIC_BASE_PATH);
  }
  try {
    const html = await readFile(join(ROOT, "index.html"), "utf8");
    const match =
      html.match(/href="(\/[^"]*?)\/_next\//) ||
      html.match(/src="(\/[^"]*?)\/_next\//);
    return match ? normalizeBase(match[1]) : "";
  } catch {
    return "";
  }
}

async function findFile(urlPath) {
  // urlPath is relative to ROOT; refuse anything that escapes it.
  const target = resolve(ROOT, `.${urlPath}`);
  if (target !== ROOT && !target.startsWith(ROOT + sep)) return null;

  try {
    const info = await stat(target);
    if (info.isDirectory()) {
      const index = join(target, "index.html");
      const indexInfo = await stat(index).catch(() => null);
      return indexInfo?.isFile() ? index : null;
    }
    return info.isFile() ? target : null;
  } catch {
    return null;
  }
}

async function send(res, status, file, method) {
  const body = await readFile(file);
  const type = MIME[extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(status, {
    "Content-Type": type,
    "Content-Length": body.length,
    "Cache-Control": status === 200 ? "public, max-age=60" : "no-store",
  });
  res.end(method === "HEAD" ? undefined : body);
}

const basePath = await resolveBasePath();

const server = createServer(async (req, res) => {
  try {
    const method = req.method || "GET";
    if (method !== "GET" && method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" });
      res.end();
      return;
    }

    const url = new URL(req.url || "/", "http://localhost");
    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      pathname = url.pathname;
    }

    if (basePath) {
      if (pathname === "/" || pathname === "") {
        res.writeHead(302, { Location: `${basePath}/` });
        res.end();
        return;
      }
      if (pathname === basePath) {
        res.writeHead(301, { Location: `${basePath}/${url.search}` });
        res.end();
        return;
      }
      if (!pathname.startsWith(`${basePath}/`)) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(`Not found. The site is served under ${basePath}/`);
        return;
      }
      pathname = pathname.slice(basePath.length);
    }

    const file = await findFile(pathname);
    if (file) {
      await send(res, 200, file, method);
      return;
    }

    // Match GitHub Pages: a missing path serves /404.html with status 404.
    const notFound = await findFile("/404.html");
    if (notFound) {
      await send(res, 404, notFound, method);
    } else {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
    }
  } catch (error) {
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Preview server error: ${error?.message || error}`);
  }
});

server.listen(PORT, () => {
  const shown = `http://localhost:${PORT}${basePath}/`;
  console.log(`\nAvon Food Lab — static preview\n  Serving out/ at ${shown}\n  Press Ctrl+C to stop.\n`);
});
