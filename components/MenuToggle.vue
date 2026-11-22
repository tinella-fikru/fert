<script setup lang="ts">
/**
 * Animated menu icon — two bars that rotate into an X when `open`.
 * Mounted already-open (e.g. inside the drawer) it plays the morph on entry,
 * so the close control always animates in.
 */
const props = defineProps<{ open: boolean }>()

const shown = ref(false)
onMounted(() => {
  // Defer one frame so the initial (bars) state paints before the morph.
  requestAnimationFrame(() => (shown.value = props.open))
})
watch(() => props.open, (v) => (shown.value = v))
</script>

<template>
  <span class="relative block h-5 w-6" aria-hidden="true">
    <span
      class="absolute left-0 top-1/2 block h-px w-full bg-current transition-transform duration-300 ease-editorial"
      :style="{ transform: shown ? 'translateY(-50%) rotate(45deg)' : 'translateY(-5px)' }"
    />
    <span
      class="absolute left-0 top-1/2 block h-px w-full bg-current transition-transform duration-300 ease-editorial"
      :style="{ transform: shown ? 'translateY(-50%) rotate(-45deg)' : 'translateY(4px)' }"
    />
  </span>
</template>
