<script setup lang="ts">
import ProductCard from './ProductCard.vue';
import { products } from '@/data/products';
</script>

<template>
  <section class="container py-8">
    <div class="mb-6">
      <h2 class="text-2xl font-semibold">All Products</h2>
      <p class="text-gray-500">Curated jewelry for everyone</p>
    </div>
    <div class="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>
</template>