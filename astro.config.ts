import { defineConfig } from 'astro/config'
// import * as fs from 'node:fs'
// import { fileURLToPath } from 'node:url'
// import astroTakumi, { presets } from 'astro-takumi'
import tailwindcss from '@tailwindcss/vite'
import react from '@astrojs/react'
// import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import robotsTxt from 'astro-robots-txt'
// import expressiveCode from 'astro-expressive-code'
// import { unified } from '@astrojs/markdown-remark'
import { SITE } from './src/config'

export default defineConfig({
  site: SITE.website,
  base: SITE.base,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      chunkSizeWarningLimit: 1500,
    },
  },
  // markdown: {
  //   syntaxHighlight: false,
  //   processor: unified(),
  // },
  integrations: [
    // expressiveCode(), mdx(),
    react(),
    sitemap(),
    robotsTxt(),
    // astroTakumi({
    //   options: {
    //     fonts: [fs.readFileSync(fileURLToPath(import.meta.resolve('@fontsource/roboto/files/roboto-latin-400-normal.woff')))],
    //   },
    //   render: presets.blackAndWhite,
    // }),
  ],
})
