import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

const engagement = z.object({
  org: z.string(),
  url: z.url().optional(),
  logo: z.string().optional(),
  blurb: z.string().optional(),
  role: z.string(),
  dates: z.string(),
  bullets: z.array(z.string().min(1)),
})

const experience = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experience' }),
  schema: z.object({
    order: z.number().int(),
    kind: z.enum(['preface', 'revision']),
    rev: z.string().optional(),
    track: z.string(),
    label: z.string(),
    span: z.string(),
    posts: z.array(
      engagement.extend({
        compact: z.boolean().optional(),
        engagements: z.array(engagement).optional(),
      })
    ),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int(),
    number: z.string(),
    title: z.string(),
    category: z.string(),
    filed: z.string(),
    summary: z.string(),
    problem: z.string(),
    did: z.string(),
    result: z.string(),
    shelf: z.string(),
    shelfClass: z.string(),
    span: z.string(),
    status: z.string(),
    placeholder: z.boolean(),
    href: z.url().optional(),
  }),
})

const principles = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/principles' }),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    body: z.string(),
  }),
})

const stack = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/stack' }),
  schema: z.object({
    order: z.number().int(),
    label: z.string(),
    items: z.array(z.string().min(1)),
  }),
})

const profile = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    email: z.email(),
    github: z.url(),
    linkedin: z.url(),
    website: z.url(),
    location: z.string(),
    proof: z.string(),
    // Three-step hero mark. The experience log keeps the full CV role list.
    chain: z.array(z.string()).length(3),
    chainNote: z.string(),
    opening: z.string(),
    summary: z.array(z.string()).min(1),
    photo: z.url(),
    docId: z.string(),
    revision: z.string(),
    talks: z.array(z.object({ title: z.string(), event: z.string() })),
    notes: z.array(z.object({ kind: z.enum(['suggestion', 'nit']), text: z.string() })),
    education: z.array(
      z.object({
        school: z.string(),
        url: z.url(),
        credential: z.string(),
        dates: z.string(),
        logo: z.string(),
      })
    ),
  }),
})

export const collections = { experience, projects, principles, stack, profile }
