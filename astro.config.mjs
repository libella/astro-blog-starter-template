// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://cinetsvet.com",
	integrations: [mdx(), sitemap()],
	// Old template pages that Google may still have indexed
	redirects: {
		"/about": "/#about",
		"/blog": "/",
		"/blog/first-post": "/",
		"/blog/second-post": "/",
		"/blog/third-post": "/",
		"/blog/using-mdx": "/",
		"/blog/markdown-style-guide": "/",
		"/rss.xml": "/",
	},
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
});
