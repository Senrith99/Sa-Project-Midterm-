<script setup lang="ts">
import { defineProps } from 'vue';
import { Link } from '@inertiajs/vue3';
import type { Product } from '@/data/products';
import { useCart } from '@/stores/cart';

const props = defineProps<{ product: Product }>();
const cart = useCart();
</script>

<template>
  <div class="overflow-hidden rounded-lg border bg-white group">
    <Link :href="`/product/${props.product.id}`" class="block">
      <div class="aspect-square bg-gray-100 overflow-hidden">
        <img
          :src="props.product.image"
          :alt="props.product.name"
          class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    </Link>
    <div class="p-4 space-y-2">
      <div class="flex justify-between items-start">
        <Link :href="`/product/${props.product.id}`" class="font-medium hover:underline">
          {{ props.product.name }}
        </Link>
        <span class="text-sm text-gray-500">{{ props.product.gender }}</span>
      </div>
      <div class="flex items-center justify-between gap-2">
        <p class="font-semibold">${{ props.product.price.toFixed(2) }}</p>
        <div class="flex gap-2">
          <Link
            :href="`/product/${props.product.id}`"
            class="h-9 px-3 inline-flex items-center justify-center text-sm rounded border hover:bg-gray-100"
          >
            View
          </Link>
          <button
            class="h-9 px-3 inline-flex items-center justify-center text-sm rounded bg-black text-white"
            @click="cart.add(props.product)"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  </div>
</template>