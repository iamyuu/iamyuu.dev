import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'

const experience = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experience' }),
  schema: z.object({
    order: z.number().int(),
    rail: z.string(),
    path: z.string(),
    years: z.string(),
    role: z.string(),
    org: z.string(),
    url: z.url().optional(),
    blurb: z.string().optional(),
    lines: z.array(z.string().min(1)).min(1).max(3),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int(),
    number: z.string(),
    title: z.string(),
    category: z.string(),
    tab: z.string(),
    filed: z.string(),
    lede: z.string(),
    problem: z.string(),
    did: z.string(),
    result: z.string(),
    shelf: z.string(),
    shelfClass: z.string(),
    span: z.string(),
    status: z.string(),
    confidential: z.boolean(),
    href: z.url().optional(),
    steps: z.tuple([z.string(), z.string(), z.string()]),
    fig: z.string(),
    wire: z.boolean().optional(),
    blueprint: z.boolean().optional(),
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
    chain: z.array(z.string()).length(3),
    chainNote: z.string(),
    opening: z.string(),
    about: z.string(),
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
      }),
    ),
  }),
})

export const collections = { experience, projects, principles, stack, profile }
