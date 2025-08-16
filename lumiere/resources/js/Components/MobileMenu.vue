<script setup lang="ts">
import { ref } from 'vue';
import { Link } from '@inertiajs/vue3';
import { Menu } from 'lucide-vue-next';
import { useCart } from '@/stores/cart';

const open = ref(false);
const cart = useCart();

function toggle() {
  open.value = !open.value;
}

function close() {
  open.value = false;
}
</script>

<template>
  <div class="md:hidden">
    <!-- Toggle button -->
    <button
      @click="toggle"
      aria-label="Open menu"
      class="h-9 w-9 p-0 inline-flex items-center justify-center -ml-2"
    >
      <Menu class="h-5 w-5" />
    </button>

    <!-- Overlay -->
    <transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 z-40 bg-black bg-opacity-30"
        @click.self="close"
      ></div>
    </transition>

    <!-- Drawer -->
    <transition name="slide">
      <aside
        v-if="open"
        class="fixed top-0 left-0 bottom-0 z-50 w-72 bg-white shadow-xl p-4 overflow-y-auto"
      >
        <header class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold">Menu</h2>
          <button @click="close" aria-label="Close menu" class="text-2xl leading-none">×</button>
        </header>
        <nav class="grid gap-2">
          <Link href="/" @click="close" class="rounded-lg px-3 py-2 hover:bg-gray-100">
            Home
          </Link>
          <Link href="/products" @click="close" class="rounded-lg px-3 py-2 hover:bg-gray-100">
            Products
          </Link>
          <Link href="/checkout" @click="close" class="rounded-lg px-3 py-2 hover:bg-gray-100">
            Checkout
          </Link>
          <Link href="/signin" @click="close" class="rounded-lg px-3 py-2 hover:bg-gray-100">
            Sign In
          </Link>
        </nav>
        <div class="mt-6 grid gap-2">
          <button
            class="w-full bg-gray-900 text-white py-2 rounded"
            @click="() => { cart.open(); close(); }"
          >
            View Cart
            <span v-if="cart.count > 0"> ({{ cart.count }})</span>
          </button>
        </div>
        <div class="mt-8 border-t pt-4 text-sm text-gray-500">
          <p>Free shipping over $100 · 30‑day returns</p>
        </div>
      </aside>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}
</style>