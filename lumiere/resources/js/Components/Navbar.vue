<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import MobileMenu from './MobileMenu.vue';
import { useCart } from '@/stores/cart';
import { ShoppingCart } from 'lucide-vue-next';

const cart = useCart();
</script>

<template>
  <header class="w-full border-b bg-white/70 backdrop-blur">
    <div class="container flex items-center justify-between py-3">
      <!-- Brand and mobile menu -->
      <div class="flex items-center gap-2">
        <MobileMenu />
        <Link href="/" class="text-lg md:text-xl font-semibold">
          Lumière Jewelry
        </Link>
      </div>

      <!-- Desktop navigation -->
      <nav class="hidden md:flex gap-6 text-sm">
        <Link href="/" class="hover:underline underline-offset-4">Home</Link>
        <Link href="/products" class="hover:underline underline-offset-4">Products</Link>
        <Link href="/checkout" class="hover:underline underline-offset-4">Checkout</Link>
      </nav>

      <!-- Right actions -->
      <div class="flex items-center gap-1 sm:gap-2">
        <Link href="/signin" class="h-9 px-3 text-sm flex items-center rounded hover:underline">
          Sign In
        </Link>
        <button
          class="relative inline-flex items-center justify-center bg-gray-200 h-9 px-3 rounded-md"
          @click="cart.open()"
          aria-label="Open cart"
        >
          <ShoppingCart class="h-4 w-4" />
          <span class="hidden sm:inline ml-2">Cart</span>
          <span
            v-if="cart.count > 0"
            class="absolute -right-2 -top-2 rounded-full bg-black text-white text-xs px-2 py-0.5"
          >
            {{ cart.count }}
          </span>
        </button>
      </div>
    </div>
  </header>
</template>