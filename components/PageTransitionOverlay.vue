<script setup lang="ts">
/**
 * Hard-edged ink overlay that covers the screen while a route loads.
 * It slides in when the new page starts loading (`page:start`) and only
 * slides away once that page has fully rendered (`page:finish`), so the
 * user never sees the loader flash open and shut before the page is ready.
 * Skipped for reduced motion.
 */
const overlay = ref<HTMLElement>()
const nuxtApp = useNuxtApp()
const { $gsap, $prefersReducedMotion } = nuxtApp

let covered = false // overlay fully across the screen
let finished = false // new page rendered
let active = false // a transition is in flight
let safety: ReturnType<typeof setTimeout> | undefined
const unhooks: (() => void)[] = []

function reveal() {
  if (!active || !covered || !finished) return
  clearTimeout(safety)
  $gsap.to(overlay.value!, {
    yPercent: -100,
    duration: 0.35,
    ease: 'power2.inOut',
    overwrite: 'auto',
    onComplete: () => {
      $gsap.set(overlay.value!, { y: 0, yPercent: 100 })
      covered = finished = active = false
    },
  })
}

onMounted(() => {
  if (!overlay.value || $prefersReducedMotion) return
  // Drop the SSR placeholder transform so GSAP does not read it as a px offset.
  overlay.value.style.transform = ''
  $gsap.set(overlay.value, { y: 0, yPercent: 100 })

  unhooks.push(
    nuxtApp.hook('page:start', () => {
      if (active) return
      active = true
      covered = finished = false
      $gsap.to(overlay.value!, {
        yPercent: 0,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
        onComplete: () => {
          covered = true
          reveal()
        },
      })
      // Never leave the screen covered if a page fails to finish.
      safety = setTimeout(() => {
        covered = finished = true
        reveal()
      }, 10000)
    }),
    nuxtApp.hook('page:finish', () => {
      finished = true
      // Let the new page paint under the overlay before uncovering it.
      requestAnimationFrame(reveal)
    }),
  )
})

onUnmounted(() => {
  clearTimeout(safety)
  unhooks.forEach((u) => u())
})
</script>

<template>
  <div
    ref="overlay"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-transition bg-ink"
    style="transform: translateY(100%)"
  >
    <span
      class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-2xl tracking-[0.3em] text-paper"
    >
      FERT
    </span>
  </div>
</template>
