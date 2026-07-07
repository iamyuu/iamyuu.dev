import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
  }),
  schema: ({ image }) =>
    z.object({
      order: z.number().optional(),
      name: z.string(),
      description: z.string(),
      githubUrl: z.string(),
      website: z.string(),
      type: z.string().optional(),
      icon: image().optional(),
      imageClass: z.string().optional(),
      techStacks: z
        .array(
          z.object({
            name: z.string(),
            icon: z.string(),
          })
        )
        .optional(),
    }),
})

export const collections = { projects }
