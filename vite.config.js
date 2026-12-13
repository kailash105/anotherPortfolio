// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { renderHead, renderSnapshot } from "./seo/render.js";
import { routes } from "./site.config.js";

// Injects meta tags, Open Graph, JSON-LD and a crawlable HTML snapshot into index.html.
// scripts/seo-build.mjs then writes a tailored copy for every route after `vite build`.
function seoPlugin() {
  const home = routes[0];
  return {
    name: "portfolio-seo",
    transformIndexHtml(html) {
      return html.replace("<!--seo-head-->", renderHead(home)).replace("<!--seo-snapshot-->", renderSnapshot(home));
    },
  };
}

export default defineConfig({
  plugins: [react(), seoPlugin()],
  server: {
    hmr: {
      overlay: false, // hides the red overlay error popup
    },
  },
});
