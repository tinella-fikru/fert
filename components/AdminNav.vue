<script setup lang="ts">
/** Shared admin section switcher — same links, same order, on every admin page. */
const links = [
  { label: 'Pipeline', to: '/admin' },
  { label: 'Designs', to: '/admin/designs' },
  { label: 'Garments', to: '/admin/garments' },
  { label: 'Appointments', to: '/admin/appointments' },
]
const route = useRoute()
const isActive = (to: string) => route.path === to
</script>

<template>
  <nav aria-label="Admin" class="flex flex-wrap items-center gap-2">
    <NuxtLink
      v-for="l in links"
      :key="l.to"
      :to="l.to"
      class="min-h-[44px] border px-4 label-caps inline-flex items-center transition-colors duration-200"
      :class="isActive(l.to) ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'"
      :aria-current="isActive(l.to) ? 'page' : undefined"
    >
      {{ l.label }}
    </NuxtLink>
    <slot />
  </nav>
</template>
