<script setup lang="ts">
import PromotionStrip from '@/Components/PromotionStrip.vue';
import ProductGrid from '@/Components/ProductGrid.vue';
</script>

<template>
  <main class="min-h-screen">
    <PromotionStrip />
    <section class="container py-8">
      <h1 class="text-3xl font-semibold mb-2">Shop All</h1>
      <p class="text-gray-500 mb-6">
        Explore our full collection of fine jewelry.
      </p>
    </section>
    <ProductGrid />
  </main>
</template>