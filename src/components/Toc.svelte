<script lang="ts">
  import { spring } from 'svelte/motion'
  import { onMount } from 'svelte'

  const items = [
    { id: 'about', n: '01', label: 'About' },
    { id: 'work', n: '02', label: 'Work' },
    { id: 'experience', n: '03', label: 'Experience' },
    { id: 'method', n: '04', label: 'Method' },
    { id: 'contact', n: '05', label: 'Contact' },
  ]

  let active = $state(-1)
  let reduced = false
  let links: HTMLAnchorElement[] = []
  const marker = spring(0, { stiffness: 0.14, damping: 0.72 })

  function focusItem(index: number) {
    const link = links[index]
    if (!link) return
    active = index
    void marker.set(link.offsetTop, { hard: reduced })
  }

  onMount(() => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sections = items.map((item) => document.getElementById(item.id)).filter((section): section is HTMLElement => section !== null)

    const seen = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id
          if (entry.isIntersecting) seen.add(id)
          else seen.delete(id)
        }
        let index = -1
        for (let cursor = items.length - 1; cursor >= 0; cursor -= 1) {
          const item = items[cursor]
          if (item && seen.has(item.id)) {
            index = cursor
            break
          }
        }
        if (index >= 0) focusItem(index)
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  })
</script>

<nav class="d-toc" aria-label="Contents">
  <p class="d-kicker mb-3 hidden xl:block">Contents</p>
  <ol class="relative m-0 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 xl:block">
    {#if active >= 0}
      <span
        class="pointer-events-none absolute top-0 left-0 hidden h-6 w-[2px] bg-blue xl:block"
        style:transform="translateY({$marker}px)"
        aria-hidden="true"
      ></span>
    {/if}
    {#each items as item, index (item.id)}
      <li class="shrink-0 xl:h-7">
        <a
          href={`#${item.id}`}
          bind:this={links[index]}
          class="inline-flex items-baseline gap-2 font-mono text-[0.75rem] text-ink xl:pl-3"
          class:text-blue={active === index}
          aria-current={active === index ? 'location' : undefined}
          onclick={() => focusItem(index)}
        >
          <span class="text-muted">{item.n}</span>
          <span>{item.label}</span>
        </a>
      </li>
    {/each}
  </ol>
</nav>
