import { defineStore } from 'pinia';
import type { Product } from '@/data/products';

export type CartItem = {
  product: Product;
  qty: number;
};

/**
 * A simple Pinia store for managing the shopping cart.  This replicates the
 * functionality of the React context from the original Vite app.  In
 * addition to storing items, it keeps track of whether the cart drawer is
 * open.
 */
export const useCart = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    isOpen: false,
  }),
  getters: {
    count: (state) => state.items.reduce((n, i) => n + i.qty, 0),
    subtotal: (state) => state.items.reduce((s, i) => s + i.qty * i.product.price, 0),
  },
  actions: {
    open() {
      this.isOpen = true;
    },
    close() {
      this.isOpen = false;
    },
    add(product: Product) {
      const found = this.items.find((i) => i.product.id === product.id);
      if (found) {
        found.qty++;
      } else {
        this.items.push({ product, qty: 1 });
      }
    },
    removeOne(productId: string) {
      const idx = this.items.findIndex((i) => i.product.id === productId);
      if (idx !== -1) {
        this.items[idx].qty--;
        if (this.items[idx].qty <= 0) this.items.splice(idx, 1);
      }
    },
    setQty(productId: string, qty: number) {
      const it = this.items.find((i) => i.product.id === productId);
      if (!it) return;
      if (qty <= 0) {
        this.items = this.items.filter((i) => i.product.id !== productId);
      } else {
        it.qty = qty;
      }
    },
    removeItem(productId: string) {
      this.items = this.items.filter((i) => i.product.id !== productId);
    },
    clear() {
      this.items = [];
    },
  },
});