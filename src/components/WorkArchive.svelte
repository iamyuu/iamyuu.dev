<script lang="ts">
  import { fade } from 'svelte/transition'
  import { onMount } from 'svelte'
  import type { ProjectCard } from '../lib/projects'
  import Wireframe from './Wireframe.svelte'

  let { projects }: { projects: ProjectCard[] } = $props()

  let active = $state(0)
  let ready = $state(false)
  let reduced = false
  let cards: HTMLElement[] = []

  onMount(() => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ready = true
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = cards.indexOf(visible.target as HTMLElement)
        if (index >= 0) active = index
      },
      { rootMargin: '-30% 0px -40% 0px', threshold: [0.25, 0.5, 0.75] }
    )
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  })
</script>

<div class="relative">
  <Wireframe {active} />
  <div class="relative z-[1] flex flex-col gap-6 xl:pr-16">
    {#each projects as project, index (project.slug)}
      <article
        bind:this={cards[index]}
        class="d-folder"
        style:--i={index}
        style:z-index={index + 1}
        style:opacity={active === index ? 1 : 0.86}
        in:fade={{ duration: ready && !reduced ? 380 : 0, delay: ready && !reduced ? index * 70 : 0 }}
      >
        <p class="d-tab">{project.category}</p>
        <div class="d-sheet">
          {#if project.placeholder}
            <p class="font-mono text-[0.66rem] font-medium tracking-[0.14em] text-blue uppercase">TODO · slot reserved</p>
          {/if}
          <p class="mt-3 font-mono text-[0.68rem] tracking-[0.14em] text-muted">NO. {project.number}</p>
          <h3 class="mt-2 font-serif text-[1.7rem] leading-tight text-ink">
            <a class="hover:(text-blue underline)" href={`/work/${project.slug}`}>{project.title}</a>
          </h3>
          <p class="d-filed mt-3">{project.filed}</p>
          <p class="mt-4 max-w-[46rem] font-serif text-[1.02rem] leading-relaxed">{project.summary}</p>
          <div class="mt-5 grid gap-5 border-t border-[color:var(--dossier-line)] pt-5 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <figure>
              <img src="/images/blueprint-reserved.svg" alt="" width="240" height="132" />
              <figcaption class="mt-2 font-mono text-[0.66rem] text-muted">fig. — · reserved</figcaption>
            </figure>
            <div class="space-y-4">
              <div>
                <h4 class="font-mono text-[0.66rem] tracking-[0.14em] text-muted uppercase">Problem</h4>
                <p class="mt-1 font-serif leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <h4 class="font-mono text-[0.66rem] tracking-[0.14em] text-muted uppercase">What I did</h4>
                <p class="mt-1 font-serif leading-relaxed">{project.did}</p>
              </div>
              <div>
                <h4 class="font-mono text-[0.66rem] tracking-[0.14em] text-muted uppercase">Result</h4>
                <p class="mt-1 font-serif leading-relaxed">{project.result}</p>
              </div>
            </div>
          </div>
          <dl class="mt-5 grid grid-cols-2 gap-3 border-t border-[color:var(--dossier-line)] pt-4 sm:grid-cols-4">
            <div>
              <dt class="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">Shelf</dt>
              <dd class="mt-1 font-serif">{project.shelf}</dd>
            </div>
            <div>
              <dt class="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">Class</dt>
              <dd class="mt-1 font-serif">{project.shelfClass}</dd>
            </div>
            <div>
              <dt class="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">Span</dt>
              <dd class="mt-1 font-serif">{project.span}</dd>
            </div>
            <div>
              <dt class="font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase">Status</dt>
              <dd class="mt-1 font-serif">{project.status}</dd>
            </div>
          </dl>
        </div>
      </article>
    {/each}
  </div>
</div>
