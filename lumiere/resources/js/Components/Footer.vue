<template>
  <footer class="mt-16 border-t">
    <div class="container py-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      <div>
        <h3 class="font-semibold mb-3">Support</h3>
        <ul class="space-y-2 text-sm text-gray-500">
          <li><a href="#" class="hover:underline">Shipping Policy</a></li>
          <li><a href="#" class="hover:underline">Refund Policy</a></li>
          <li><a href="#" class="hover:underline">Track Order</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-semibold mb-3">Company</h3>
        <ul class="space-y-2 text-sm text-gray-500">
          <li><a href="#" class="hover:underline">About Us</a></li>
          <li><a href="#" class="hover:underline">Terms of Service</a></li>
          <li><a href="#" class="hover:underline">Privacy Policy</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-semibold mb-3">Newsletter</h3>
        <p class="text-sm text-gray-500 mb-3">
          Get updates on new drops and promotions.
        </p>
        <form
          class="flex gap-2"
          @submit.prevent="() => alert('Subscribed (demo).')"
        >
          <input
            type="email"
            required
            placeholder="you@example.com"
            class="flex-1 h-10 rounded-md border px-3"
          />
          <button class="h-10 px-4 rounded-md bg-black text-white">
            Subscribe
          </button>
        </form>
      </div>
    </div>
    <div class="border-t">
      <div class="container py-4 text-xs text-gray-500 text-center">
        © {{ new Date().getFullYear() }} Lumière Jewelry. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// no script needed
</script>