<script setup lang="ts">
import { useCart } from '@/stores/cart';

const cart = useCart();
</script>

<template>
  <main class="container py-8 md:py-10 min-h-[60vh]">
    <h1 class="text-2xl md:text-3xl font-semibold mb-4 md:mb-6">
      Checkout
    </h1>
    <div class="grid gap-6 md:gap-8 md:grid-cols-2">
      <section class="space-y-4">
        <h2 class="text-lg md:text-xl font-medium">
          Contact & Shipping (Static)
        </h2>
        <div class="rounded-lg border p-4 space-y-3">
          <p class="text-sm text-gray-500">
            This is a demo static checkout. Add your form here later (name,
            email, address, etc.).
          </p>
          <ul class="text-sm list-disc pl-5">
            <li>Secure checkout</li>
            <li>Free shipping over $100</li>
            <li>30‑day returns</li>
          </ul>
        </div>
      </section>
      <aside class="space-y-4">
        <h2 class="text-lg md:text-xl font-medium">Order Summary</h2>
        <div class="rounded-lg border p-4 space-y-3">
          <div v-if="cart.items.length === 0" class="text-sm text-gray-500">
            Your cart is empty.
          </div>
          <div v-else>
            <ul class="space-y-2 text-sm">
              <li
                v-for="item in cart.items"
                :key="item.product.id"
                class="flex justify-between"
              >
                <span>{{ item.product.name }} × {{ item.qty }}</span>
                <span>${{ (item.product.price * item.qty).toFixed(2) }}</span>
              </li>
            </ul>
            <div class="flex justify-between pt-3 border-t mt-3">
              <span class="font-medium">Subtotal</span>
              <span class="font-medium">${{ cart.subtotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>
        <button
          class="w-full bg-black text-white py-3 rounded-lg"
          @click="() => alert('Demo only — integrate payment next.')"
          :disabled="cart.items.length === 0"
        >
          Place Order
        </button>
      </aside>
    </div>
  </main>
</template>