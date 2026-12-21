import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// GitHub Pages serves this repo from a sub-path. Internal links go through url().
export default defineConfig({
  site: "https://simeonprimordial.github.io",
  base: "/SimeonOnTheCloudSpace/",
  trailingSlash: "always",
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes("/case/") && !page.endsWith("/projects/"),
    }),
  ],
  build: { format: "directory" },
  vite: {
    envDir: "./config/env",
  },
});
