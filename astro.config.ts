import { defineConfig } from 'astro/config'
import svelte from '@astrojs/svelte'
import sitemap from '@astrojs/sitemap'
import UnoCSS from 'unocss/vite'

export default defineConfig({
  site: 'https://iamyuu.dev',
  output: 'static',
  vite: {
    plugins: [UnoCSS()],
  },
  integrations: [svelte(), sitemap()],
})
