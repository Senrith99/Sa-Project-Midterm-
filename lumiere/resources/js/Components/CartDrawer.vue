<script setup lang="ts">
import { useCart } from '@/stores/cart';
import { Link } from '@inertiajs/vue3';
import { Minus, Plus, Trash2 } from 'lucide-vue-next';

const cart = useCart();

function updateQty(id: string, qty: number) {
  if (Number.isNaN(qty) || qty <= 0) {
    cart.setQty(id, 1);
  } else {
    cart.setQty(id, qty);
  }
}
</script>

<template>
  <!-- Overlay -->
  <transition name="fade">
    <div
      v-if="cart.isOpen"
      class="fixed inset-0 z-40 bg-black bg-opacity-30"
      @click.self="cart.close()"
    ></div>
  </transition>

  <!-- Drawer -->
  <transition name="drawer">
    <aside
      v-if="cart.isOpen"
      class="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-md bg-white shadow-xl p-4 overflow-y-auto"
    >
      <header class="border-b pb-3 mb-4">
        <h2 class="text-lg font-semibold">Your Cart</h2>
      </header>
      <div class="space-y-4">
        <div v-if="cart.items.length === 0" class="text-sm text-gray-500">
          Your cart is empty.
        </div>
        <div v-else>
          <div
            v-for="item in cart.items"
            :key="item.product.id"
            class="flex gap-3 mb-4"
          >
            <img
              :src="item.product.image"
              :alt="item.product.name"
              class="h-16 w-16 rounded object-cover bg-gray-100"
            />
            <div class="flex-1">
              <div class="flex justify-between">
                <p class="font-medium">{{ item.product.name }}</p>
                <button
                  class="text-gray-400 hover:text-gray-700"
                  @click="cart.removeItem(item.product.id)"
                  aria-label="Remove item"
                >
                  <Trash2 class="h-4 w-4" />
                </button>
              </div>
              <p class="text-sm text-gray-500">
                ${{ item.product.price.toFixed(2) }}
              </p>
              <div class="mt-2 flex items-center gap-2">
                <button
                  class="h-7 w-7 rounded border flex items-center justify-center"
                  @click="cart.removeOne(item.product.id)"
                >
                  <Minus class="h-3.5 w-3.5" />
                </button>
                <input
                  class="h-7 w-12 text-center rounded border"
                  :value="item.qty"
                  @input="updateQty(item.product.id, parseInt(($event.target as HTMLInputElement).value))"
                />
                <button
                  class="h-7 w-7 rounded border flex items-center justify-center"
                  @click="cart.add(item.product)"
                >
                  <Plus class="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer class="mt-6 space-y-3">
        <div class="flex justify-between text-sm">
          <span>Subtotal</span>
          <span class="font-medium">${{ cart.subtotal.toFixed(2) }}</span>
        </div>
        <div class="flex gap-2">
          <button
            class="flex-1 py-2 border rounded hover:bg-gray-100"
            @click="cart.clear()"
            :disabled="cart.items.length === 0"
          >
            Clear
          </button>
          <Link
            href="/checkout"
            class="flex-1 py-2 bg-black text-white text-center rounded"
            @click="cart.close()"
            :class="{ 'opacity-50 pointer-events-none': cart.items.length === 0 }"
          >
            Checkout
          </Link>
        </div>
      </footer>
    </aside>
  </transition>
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

.drawer-enter-active,
.drawer-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.drawer-enter-from,
.drawer-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>