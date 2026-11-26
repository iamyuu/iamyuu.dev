<script lang="ts">
  import { draw } from 'svelte/transition'
  import { onMount } from 'svelte'

  let { steps, note }: { steps: string[]; note: string } = $props()

  type Strike = { x: number; y: number; w: number }
  type Circle = { cx: number; cy: number; rx: number; ry: number }

  let root: HTMLParagraphElement | undefined = $state()
  let drawn = $state(false)
  let reduced = false
  let strikes = $state<Strike[]>([])
  let circle = $state<Circle | null>(null)

  function measure() {
    if (!root) return
    const box = root.getBoundingClientRect()
    strikes = [...root.querySelectorAll<HTMLElement>('[data-struck]')].map((el) => {
      const rect = el.getBoundingClientRect()
      return {
        x: rect.left - box.left,
        y: rect.top - box.top + rect.height * 0.58,
        w: rect.width,
      }
    })
    const current = root.querySelector<HTMLElement>('[data-current]')
    if (!current) {
      circle = null
      return
    }
    const rect = current.getBoundingClientRect()
    circle = {
      cx: rect.left - box.left + rect.width / 2,
      cy: rect.top - box.top + rect.height / 2,
      rx: rect.width / 2 + 9,
      ry: rect.height / 2 + 8,
    }
  }

  onMount(() => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const run = () => {
      measure()
      drawn = true
    }
    void document.fonts.ready.then(run)
    const observer = new ResizeObserver(() => measure())
    if (root) observer.observe(root)
    return () => observer.disconnect()
  })
</script>

<p class="d-chain" class:is-drawn={drawn} bind:this={root}>
  <span class="text-muted">from</span>
  {#each steps as step, index (step + index)}
    {#if index > 0}
      <span aria-hidden="true">→</span>
    {/if}
    <span
      class="step"
      class:is-past={index < steps.length - 1}
      data-struck={index < steps.length - 1 ? 'true' : undefined}
      data-current={index === steps.length - 1 ? 'true' : undefined}
    >
      {step}
    </span>
  {/each}
  <span class="note">{note}</span>
  {#if drawn && circle}
    <svg aria-hidden="true">
      {#each strikes as strike, index (index)}
        <line
          x1={strike.x}
          y1={strike.y}
          x2={strike.x + strike.w}
          y2={strike.y}
          in:draw={{ duration: reduced ? 0 : 560, delay: reduced ? 0 : index * 120 }}
        ></line>
      {/each}
      <ellipse
        cx={circle.cx}
        cy={circle.cy}
        rx={circle.rx}
        ry={circle.ry}
        transform="rotate(-8 {circle.cx} {circle.cy})"
        in:draw={{ duration: reduced ? 0 : 860, delay: reduced ? 0 : 280 }}
      ></ellipse>
    </svg>
  {/if}
</p>
