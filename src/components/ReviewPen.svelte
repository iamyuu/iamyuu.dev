<script lang="ts">
  import { fade } from 'svelte/transition'
  import { onMount } from 'svelte'

  type Note = { id: number; top: number; side: 'left' | 'right'; text: string }

  const lines = [
    'nit: keep the rule',
    'nit: tabular figures',
    'nit: strike the old step',
    'nit: circle the current',
    'nit: caption carries time',
  ]

  let notes = $state<Note[]>([])
  let enabled = $state(false)

  onMount(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const wide = window.matchMedia('(min-width: 1100px)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    enabled = fine && wide && !reduced
    if (!enabled) return

    let last = 0
    let serial = 0
    const onMove = (event: PointerEvent) => {
      const now = performance.now()
      if (now - last < 1200) return
      last = now
      const id = ++serial
      const side = event.clientX < window.innerWidth * 0.5 ? 'left' : 'right'
      const top = Math.min(window.innerHeight - 48, Math.max(76, event.clientY))
      const text = lines[id % lines.length] ?? lines[0]
      notes = [...notes.slice(-2), { id, top, side, text }]
      window.setTimeout(() => {
        notes = notes.filter((note) => note.id !== id)
      }, 2600)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  })
</script>

{#if enabled}
  <div class="pointer-events-none fixed inset-0 z-30" aria-hidden="true">
    {#each notes as note (note.id)}
      <p
        class="absolute max-w-[9rem] font-mono text-[10px] leading-snug text-blue/80"
        style:top="{note.top}px"
        style:left={note.side === 'left' ? '1rem' : 'auto'}
        style:right={note.side === 'right' ? '1rem' : 'auto'}
        in:fade={{ duration: 240 }}
        out:fade={{ duration: 480 }}
      >
        {note.text}
      </p>
    {/each}
  </div>
{/if}
