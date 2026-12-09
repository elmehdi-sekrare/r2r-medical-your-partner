import { createFileRoute } from "@tanstack/react-router";

// Whitelisted product image domains we will proxy. Add more as needed.
const ALLOWED_HOSTS = new Set<string>([
  "r2rmedical.ma",
  "www.r2rmedical.ma",
]);

export const Route = createFileRoute("/api/public/img")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const target = url.searchParams.get("url");
        if (!target) return new Response("Missing url", { status: 400 });
        let parsed: URL;
        try {
          parsed = new URL(target);
        } catch {
          return new Response("Invalid url", { status: 400 });
        }
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          return new Response("Unsupported scheme", { status: 400 });
        }
        const host = parsed.hostname.toLowerCase();
        const allowed =
          ALLOWED_HOSTS.has(host) ||
          [...ALLOWED_HOSTS].some((h) => host.endsWith(`.${h}`));
        if (!allowed) return new Response("Host not allowed", { status: 403 });

        try {
          const upstream = await fetch(parsed.toString(), {
            headers: { Accept: "image/*", "User-Agent": "R2R-ImageProxy/1.0" },
          });
          if (!upstream.ok || !upstream.body) {
            return new Response("Upstream error", { status: 502 });
          }
          const ct = upstream.headers.get("content-type") ?? "image/jpeg";
          if (!ct.startsWith("image/")) {
            return new Response("Not an image", { status: 415 });
          }
          return new Response(upstream.body, {
            status: 200,
            headers: {
              "Content-Type": ct,
              "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable",
              "Access-Control-Allow-Origin": "*",
            },
          });
        } catch {
          return new Response("Fetch failed", { status: 502 });
        }
      },
    },
  },
});
