import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves this project from /<repo>/, so the deploy build passes PAGES_BASE.
// Without it the site builds exactly as Lovable publishes it (served from the root).
const base = process.env.PAGES_BASE || "/";
const forPages = Boolean(process.env.PAGES_BASE);

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
    // Static hosting has no server: prerender every route to its own HTML file.
    ...(forPages ? { prerender: { enabled: true, crawlLinks: true } } : {}),
  },
  vite: { base },
});
