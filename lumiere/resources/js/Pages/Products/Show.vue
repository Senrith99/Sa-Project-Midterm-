<script setup lang="ts">
import { computed } from 'vue';
import { useCart } from '@/stores/cart';
import { products } from '@/data/products';

// Props passed from the Inertia route.  The route supplies `id`.
const props = defineProps<{ id: string }>();

const cart = useCart();

// Find the product in the local data array.  If not found, returns null.
const product = computed(() => {
  return products.find((p) => p.id === props.id) || null;
});

// Local quantity state for adding multiple items at once
let qty = $ref(1);

function addWithQty() {
  const p = product.value;
  if (!p) return;
  for (let i = 0; i < qty; i++) {
    cart.add(p);
  }
  cart.open();
}
</script>

<template>
  <main class="container py-10">
    <div v-if="!product" class="min-h-[60vh]">
      <h1 class="text-2xl font-semibold">Product not found</h1>
      <p class="text-gray-500 mt-2">Please go back to the catalog.</p>
    </div>
    <div v-else class="grid gap-10 md:grid-cols-2">
      <div class="overflow-hidden rounded-lg border bg-white">
        <div class="aspect-square bg-gray-100">
          <img
            :src="product.image"
            :alt="product.name"
            class="h-full w-full object-cover"
          />
        </div>
      </div>
      <section class="space-y-4">
        <div>
          <h1 class="text-3xl font-semibold">{{ product.name }}</h1>
          <p class="text-sm text-gray-500">{{ product.gender }}</p>
        </div>
        <p class="text-lg">${{ product.price.toFixed(2) }}</p>
        <p class="text-gray-500">{{ product.description }}</p>
        <div class="flex items-center gap-3 pt-2">
          <button
            class="h-9 w-9 rounded border flex items-center justify-center"
            @click="qty = Math.max(1, qty - 1)"
            aria-label="Decrease quantity"
          >
            -
          </button>
          <input
            type="number"
            class="h-9 w-14 text-center rounded border"
            v-model.number="qty"
            min="1"
          />
          <button
            class="h-9 w-9 rounded border flex items-center justify-center"
            @click="qty++"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <div class="flex gap-3 pt-2">
          <button
            class="bg-black text-white px-4 py-2 rounded"
            @click="addWithQty"
          >
            Add to Cart
          </button>
          <button
            class="border px-4 py-2 rounded"
            @click="cart.open()"
          >
            View Cart
          </button>
        </div>
      </section>
    </div>
  </main>
</template>