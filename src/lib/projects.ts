import type { CollectionEntry } from 'astro:content'

export type ProjectCard = {
  slug: string
  order: number
  number: string
  title: string
  category: string
  filed: string
  summary: string
  problem: string
  did: string
  result: string
  shelf: string
  shelfClass: string
  span: string
  status: string
  placeholder: boolean
  href?: string
}

export function toCard(entry: CollectionEntry<'projects'>): ProjectCard {
  return {
    slug: entry.id,
    order: entry.data.order,
    number: entry.data.number,
    title: entry.data.title,
    category: entry.data.category,
    filed: entry.data.filed,
    summary: entry.data.summary,
    problem: entry.data.problem,
    did: entry.data.did,
    result: entry.data.result,
    shelf: entry.data.shelf,
    shelfClass: entry.data.shelfClass,
    span: entry.data.span,
    status: entry.data.status,
    placeholder: entry.data.placeholder,
    href: entry.data.href,
  }
}
