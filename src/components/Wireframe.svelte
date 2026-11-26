<script lang="ts">
  import { cubicInOut } from 'svelte/easing'
  import { tweened } from 'svelte/motion'
  import { get } from 'svelte/store'
  import { onMount } from 'svelte'

  let { active = 0 }: { active: number } = $props()

  const morph = tweened(0, { duration: 1100, easing: cubicInOut })
  let host: HTMLDivElement | undefined = $state()
  let live = $state(false)

  $effect(() => {
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    void morph.set(active % 2, { duration: reduced ? 0 : 1100 })
  })

  function pushSegment(out: number[], ax: number, ay: number, az: number, bx: number, by: number, bz: number) {
    out.push(ax, ay, az, bx, by, bz)
  }

  function horizontalSheet(out: number[], y: number, width: number, depth: number, skew: number) {
    const x0 = -width / 2
    const x1 = width / 2
    const z0 = -depth / 2
    const z1 = depth / 2
    pushSegment(out, x0, y, z0 + skew, x1, y, z0 - skew)
    pushSegment(out, x1, y, z0 - skew, x1, y, z1 - skew)
    pushSegment(out, x1, y, z1 - skew, x0, y, z1 + skew)
    pushSegment(out, x0, y, z1 + skew, x0, y, z0 + skew)
  }

  function verticalRect(out: number[], cx: number, cy: number, width: number, height: number) {
    const x0 = cx - width / 2
    const x1 = cx + width / 2
    const y0 = cy - height / 2
    const y1 = cy + height / 2
    pushSegment(out, x0, y0, 0, x1, y0, 0)
    pushSegment(out, x1, y0, 0, x1, y1, 0)
    pushSegment(out, x1, y1, 0, x0, y1, 0)
    pushSegment(out, x0, y1, 0, x0, y0, 0)
  }

  function sheetShape() {
    const out: number[] = []
    horizontalSheet(out, 0.55, 1.55, 1.95, 0.03)
    horizontalSheet(out, 0.18, 1.46, 1.84, -0.04)
    horizontalSheet(out, -0.18, 1.38, 1.74, 0.05)
    horizontalSheet(out, -0.55, 1.3, 1.64, -0.02)
    return Float32Array.from(out)
  }

  function deviceShape() {
    const out: number[] = []
    verticalRect(out, 0, 0, 1.05, 1.85)
    verticalRect(out, 0, 0.06, 0.82, 1.42)
    verticalRect(out, 0, 0.82, 0.28, 0.08)
    verticalRect(out, 0, -0.78, 0.18, 0.18)
    return Float32Array.from(out)
  }

  onMount(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wide = window.matchMedia('(min-width: 1100px)').matches
    const section = document.getElementById('work')
    if (!host || !section || reduced || !wide) return

    let cancel = () => {}
    let started = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return
        started = true
        void import('three').then((THREE) => {
          if (!host) return
          const sheets = sheetShape()
          const device = deviceShape()
          const current = sheets.slice()
          const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
          const resize = () => {
            if (!host) return
            const width = host.clientWidth || 240
            const height = host.clientHeight || 280
            renderer.setSize(width, height, false)
            camera.aspect = width / Math.max(height, 1)
            camera.updateProjectionMatrix()
          }
          const scene = new THREE.Scene()
          const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20)
          camera.position.set(1.05, 0.7, 3.4)
          camera.lookAt(0, 0, 0)
          resize()
          const geometry = new THREE.BufferGeometry()
          geometry.setAttribute('position', new THREE.BufferAttribute(current, 3))
          const material = new THREE.LineBasicMaterial({
            color: 0x1b365d,
            transparent: true,
            opacity: 0.55,
          })
          const lines = new THREE.LineSegments(geometry, material)
          scene.add(lines)
          host.appendChild(renderer.domElement)
          live = true

          let frame = 0
          let stopped = false
          const tick = () => {
            if (stopped) return
            const amount = get(morph)
            for (let index = 0; index < current.length; index += 1) {
              const from = sheets[index] ?? 0
              const to = device[index] ?? 0
              current[index] = from + (to - from) * amount
            }
            geometry.attributes.position.needsUpdate = true
            lines.rotation.y += 0.004
            lines.rotation.x = 0.18
            renderer.render(scene, camera)
            frame = window.requestAnimationFrame(tick)
          }
          tick()

          const onResize = () => resize()
          window.addEventListener('resize', onResize)
          cancel = () => {
            stopped = true
            window.cancelAnimationFrame(frame)
            window.removeEventListener('resize', onResize)
            geometry.dispose()
            material.dispose()
            renderer.dispose()
            renderer.domElement.remove()
            live = false
          }
        })
      },
      { rootMargin: '240px' }
    )

    observer.observe(section)
    return () => {
      observer.disconnect()
      cancel()
    }
  })
</script>

<div class="d-wire pointer-events-none absolute right-0 top-16 hidden h-72 w-56 xl:block" bind:this={host} aria-hidden="true">
  {#if !live}
    <svg viewBox="0 0 200 240" fill="none">
      <rect x="28" y="36" width="140" height="18" stroke="currentColor" stroke-width="1.2" opacity="0.55"></rect>
      <rect x="34" y="62" width="132" height="18" stroke="currentColor" stroke-width="1.2" opacity="0.7"></rect>
      <rect x="30" y="88" width="138" height="18" stroke="currentColor" stroke-width="1.2" opacity="0.85"></rect>
      <rect x="36" y="114" width="128" height="18" stroke="currentColor" stroke-width="1.2"></rect>
    </svg>
  {/if}
</div>
