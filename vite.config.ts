import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Vercel serves the generated homepage and assets directly from dist/client.
const staticBuild = process.env.VERCEL === "1" || process.env.PORTFOLIO_STATIC === "1";

export default defineConfig({
  ...(staticBuild ? { cloudflare: false } : {}),
  tanstackStart: {
    server: { entry: "server" },
    ...(staticBuild
      ? {
          pages: [{ path: "/" }],
          prerender: { enabled: true, crawlLinks: false, failOnError: true },
        }
      : {}),
  },
});
