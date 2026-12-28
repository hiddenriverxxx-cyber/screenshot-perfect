import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// GitHub project Pages: SITE_BASE=/repository-name/ bun run build:static
const base = process.env["SITE_BASE"] ?? "/";
if (!/^\/(?:[A-Za-z0-9_.-]+\/)*$/.test(base)) {
  throw new Error("SITE_BASE must be / or /repository-name/ (including trailing slash)");
}
const pages = ["/", "/posts/static-test"];
const MAX_PRERENDER_PAGES = 1000;
if (pages.length > MAX_PRERENDER_PAGES) throw new Error("Static page limit exceeded");

export default defineConfig({
  base,
  server: { host: "0.0.0.0", port: 8080, strictPort: true, allowedHosts: true },
  plugins: [
    tsconfigPaths(),
    tanstackStart({
      router: { basepath: base },
      pages: pages.map((path) => ({ path })),
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        concurrency: 2,
        failOnError: true,
      },
    }),
    react(),
    tailwindcss(),
  ],
});
