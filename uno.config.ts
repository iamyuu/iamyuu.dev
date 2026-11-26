import { defineConfig, presetIcons, presetWind4, transformerDirectives, transformerVariantGroup } from 'unocss'

const parchment = '#f5f4ed'
const ivory = '#faf9f5'
const ink = '#1c1b17'
const muted = '#5c5850'
const blue = '#1B365D'

export default defineConfig({
  content: {
    filesystem: ['src/**/*.{astro,svelte,html,ts,css}'],
  },
  presets: [
    presetWind4({
      // Class strategy keeps the page on parchment. No .dark hook is rendered.
      dark: 'class',
      preflights: {
        reset: true,
      },
    }),
    presetIcons({
      extraProperties: {
        'display': 'inline-block',
        'vertical-align': 'middle',
      },
    }),
  ],
  transformers: [transformerDirectives(), transformerVariantGroup()],
  theme: {
    colors: {
      parchment,
      ivory,
      ink,
      muted,
      blue,
    },
    font: {
      serif: '"Charter", "Bitstream Charter", Palatino, "Palatino Linotype", serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    shadow: {
      card: '0 4px 24px rgba(0, 0, 0, 0.05)',
      ring: '0 0 0 1px rgba(28, 27, 23, 0.1)',
    },
  },
  preflights: [
    {
      getCSS: () => `:root {
  --dossier-parchment: ${parchment};
  --dossier-ivory: ${ivory};
  --dossier-ink: ${ink};
  --dossier-muted: ${muted};
  --dossier-line: rgba(28, 27, 23, 0.14);
  --dossier-blue: ${blue};
  --dossier-shadow: 0 4px 24px rgba(0, 0, 0, 0.05);
  --dossier-ring: 0 0 0 1px rgba(28, 27, 23, 0.1);
}
`,
    },
  ],
})
