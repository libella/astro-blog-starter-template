// Add this block inside defineConfig({ ... }) in astro.config.mjs.
// It sends anyone (and Google) who lands on the old template pages to the real content.

redirects: {
  '/about': '/#about',
  '/blog': '/',
  '/blog/first-post': '/',
  '/blog/second-post': '/',
  '/blog/third-post': '/',
  '/blog/using-mdx': '/',
  '/blog/markdown-style-guide': '/',
},
