import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://haoyueb2.github.io",
  output: "static",
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/stripe-onsite-30128a"),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: "github-light"
    }
  }
});
