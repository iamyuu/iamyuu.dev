<script lang="ts">
  import { onMount } from 'svelte'
  import { prefersReducedMotion } from 'svelte/motion'

  $effect(() => {
    document.documentElement.classList.toggle('is-reduced', prefersReducedMotion.current)
  })

  onMount(() => {
    const cleanups: Array<() => void> = []

    function jakartaParts(d: Date) {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23',
      }).formatToParts(d)
      const get = (t: Intl.DateTimeFormatPartTypes) => parts.find((x) => x.type === t)?.value ?? '00'
      return { h: Number(get('hour')), m: Number(get('minute')), s: Number(get('second')) }
    }
    const pad = (n: number) => String(n).padStart(2, '0')
    const tick = () => {
      const p = jakartaParts(new Date())
      const hm = `${pad(p.h)}:${pad(p.m)}`
      document.querySelectorAll<HTMLElement>('[data-clock-hm]').forEach((el) => {
        const mode = el.getAttribute('data-clock-hm')
        el.textContent = mode === 'time' ? hm : `Jakarta ${hm} UTC+7`
      })
    }
    tick()
    const clock = window.setInterval(tick, 1000)
    cleanups.push(() => window.clearInterval(clock))

    function irregularEllipse(w: number, h: number, seed: number) {
      const cx = w / 2
      const cy = h / 2
      const rx = Math.max(w / 2 - 1.6, 8)
      const ry = Math.max(h / 2 - 1.6, 8)
      const k = 0.5522847498
      const rnd = (n: number) => {
        const x = Math.sin(seed * 17.13 + n * 43.17) * 43758.5453
        return x - Math.floor(x)
      }
      const rad = (n: number, base: number) => base * (0.98 + rnd(n) * 0.07)
      const rR = rad(1, rx)
      const rB = rad(2, ry)
      const rL = rad(3, rx)
      const rT = rad(4, ry)
      const right = [cx + rR, cy + (rnd(5) * 2 - 1) * ry * 0.05]
      const bottom = [cx + (rnd(6) * 2 - 1) * rx * 0.05, cy + rB]
      const left = [cx - rL, cy + (rnd(7) * 2 - 1) * ry * 0.05]
      const top = [cx + (rnd(8) * 2 - 1) * rx * 0.05, cy - rT]
      const oxR = rR * k
      const oyB = rB * k
      const oxL = rL * k
      const oyT = rT * k
      const gap = 0.22 * (Math.PI / 2)
      const endX = cx + rR * Math.cos(gap)
      const endY = cy - rT * Math.sin(gap)
      const c1x = top[0] + oxR * 0.85
      const c1y = top[1]
      const c2x = endX + (endY - cy) * k * 0.35
      const c2y = endY - (cx + rR - endX) * k * 0.65
      const n = (v: number) => v.toFixed(2)
      return [
        'M',
        n(right[0]),
        n(right[1]),
        'C',
        n(right[0]),
        n(right[1] + oyB),
        n(bottom[0] + oxR),
        n(bottom[1]),
        n(bottom[0]),
        n(bottom[1]),
        'C',
        n(bottom[0] - oxL),
        n(bottom[1]),
        n(left[0]),
        n(left[1] + oyB),
        n(left[0]),
        n(left[1]),
        'C',
        n(left[0]),
        n(left[1] - oyT),
        n(top[0] - oxL),
        n(top[1]),
        n(top[0]),
        n(top[1]),
        'C',
        n(c1x),
        n(c1y),
        n(c2x),
        n(c2y),
        n(endX),
        n(endY),
      ].join(' ')
    }

    function fitCircle(el: HTMLElement, seed: number) {
      const text = el.querySelector<HTMLElement>('.rev-circled-text')
      const svg = el.querySelector<SVGSVGElement>('svg.rev-circle')
      if (!text || !svg) return
      const tr = text.getBoundingClientRect()
      if (tr.width < 2 || tr.height < 2) return
      const padX = 9
      const padY = 8
      const w = Math.ceil(tr.width + padX * 2)
      const h = Math.ceil(tr.height + padY * 2)
      const er = el.getBoundingClientRect()
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
      svg.setAttribute('width', String(w))
      svg.setAttribute('height', String(h))
      svg.style.left = `${tr.left - er.left - padX}px`
      svg.style.top = `${tr.top - er.top - padY}px`
      svg.style.width = `${w}px`
      svg.style.height = `${h}px`
      svg.style.maxWidth = 'none'
      let path = svg.querySelector('path')
      if (!path) {
        path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        svg.appendChild(path)
      }
      path.setAttribute('d', irregularEllipse(w, h, seed))
      path.setAttribute('pathLength', '1')
      el.classList.add('is-ready')
    }

    function fitAllCircles(animate: boolean) {
      document.querySelectorAll<HTMLElement>('.rev-circled').forEach((el, i) => {
        const was = el.classList.contains('is-ready')
        fitCircle(el, i + 3)
        if (was || animate === false) {
          el.classList.add('is-ready')
          const path = el.querySelector<SVGPathElement>('.rev-circle path')
          if (path) {
            path.style.animation = 'none'
            path.style.strokeDashoffset = '0'
          }
        }
      })
    }

    const startCircles = () => fitAllCircles(true)
    if (document.fonts) {
      void document.fonts.ready.then(() => requestAnimationFrame(startCircles))
    } else {
      requestAnimationFrame(startCircles)
    }
    const onResize = () => fitAllCircles(false)
    window.addEventListener('resize', onResize)
    cleanups.push(() => window.removeEventListener('resize', onResize))

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a[href^='#']"))
    const secs = links
      .map((a) => document.getElementById(a.getAttribute('href')?.slice(1) ?? ''))
      .filter((sec): sec is HTMLElement => Boolean(sec))
    const updateToc = () => {
      if (document.documentElement.classList.contains('shot-full') || secs.length === 0) return
      const mark = 64
      let current = secs[0]
      secs.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= mark + 20) current = sec
      })
      links.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === `#${current.id}`)
      })
    }
    updateToc()
    window.addEventListener('scroll', updateToc, { passive: true })
    window.addEventListener('resize', updateToc)
    cleanups.push(() => {
      window.removeEventListener('scroll', updateToc)
      window.removeEventListener('resize', updateToc)
    })

    const sheet = document.querySelector<HTMLElement>('.sheet')
    let zTop = 8
    const dragState = new WeakMap<HTMLElement, { dx: number; dy: number }>()
    document.querySelectorAll<HTMLElement>('.slip').forEach((el) => {
      const down = (e: PointerEvent) => {
        if (e.button !== 0) return
        if (!window.matchMedia('(min-width: 1040px)').matches) return
        e.preventDefault()
        el.setPointerCapture(e.pointerId)
        el.classList.add('is-dragging')
        zTop = Math.min(zTop + 1, 25)
        el.style.zIndex = String(zTop)
        const startX = e.clientX
        const startY = e.clientY
        const origX = parseFloat(getComputedStyle(el).getPropertyValue('--x')) || 0
        const origY = parseFloat(getComputedStyle(el).getPropertyValue('--y')) || 0
        dragState.set(el, { dx: 0, dy: 0 })
        const move = (ev: PointerEvent) => {
          let nx = origX + (ev.clientX - startX)
          let ny = origY + (ev.clientY - startY)
          const state = dragState.get(el) ?? { dx: 0, dy: 0 }
          if (sheet) {
            const s = sheet.getBoundingClientRect()
            const r = el.getBoundingClientRect()
            const dx = ev.clientX - startX
            const dy = ev.clientY - startY
            const nextL = r.left - state.dx + dx
            const nextT = r.top - state.dy + dy
            const pad = 8
            if (nextL < s.left + pad) nx += s.left + pad - nextL
            if (nextT < s.top + pad) ny += s.top + pad - nextT
            if (nextL + r.width > s.right - pad) nx -= nextL + r.width - (s.right - pad)
            if (nextT + r.height > s.bottom - pad) ny -= nextT + r.height - (s.bottom - pad)
            dragState.set(el, { dx, dy })
          }
          el.style.setProperty('--x', `${nx}px`)
          el.style.setProperty('--y', `${ny}px`)
        }
        const up = () => {
          el.classList.remove('is-dragging')
          dragState.set(el, { dx: 0, dy: 0 })
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerup', up)
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerup', up)
      }
      el.addEventListener('pointerdown', down)
      cleanups.push(() => el.removeEventListener('pointerdown', down))
    })

    return () => cleanups.forEach((fn) => fn())
  })
</script>
