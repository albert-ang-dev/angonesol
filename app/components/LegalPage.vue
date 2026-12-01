<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <main class="legal py-5">
    <div class="container py-5">
      <div class="mx-auto legal-body">
        <NuxtLink to="/" class="back-link small fw-semibold">&larr; Back to home</NuxtLink>
        <h1 class="fw-bold mt-3 mb-4">{{ title }}</h1>
        <slot />
      </div>
    </div>
  </main>
</template>

<style scoped>
.legal {
  padding-top: 6rem !important;
}
.legal-body {
  max-width: 46rem;
}
.back-link {
  color: var(--brand);
  text-decoration: none;
}
.back-link:hover {
  text-decoration: underline;
}
</style>
