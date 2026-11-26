<script lang="ts">
  import { onMount } from 'svelte'

  let time = $state('--:--')

  onMount(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
    const tick = () => {
      time = format.format(new Date())
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  })
</script>

<time datetime={time}>{time}</time>
