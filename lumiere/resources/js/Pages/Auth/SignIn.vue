<template>
  <main class="min-h-[70vh] container grid place-items-center py-10">
    <div class="w-full max-w-md border rounded-xl p-6 space-y-5">
      <header class="space-y-1 text-center">
        <h1 class="text-2xl font-semibold">Sign in</h1>
        <p class="text-sm text-gray-500">Welcome back to Lumière Jewelry</p>
      </header>
      <form
        class="space-y-4"
        @submit.prevent="() => alert('This is a static demo sign‑in.')"
      >
        <div class="space-y-2">
          <label for="email" class="text-sm">Email</label>
          <input
            id="email"
            type="email"
            required
            class="w-full h-10 rounded-md border px-3"
            placeholder="you@example.com"
          />
        </div>
        <div class="space-y-2">
          <label for="password" class="text-sm">Password</label>
          <input
            id="password"
            type="password"
            required
            class="w-full h-10 rounded-md border px-3"
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          class="w-full bg-black text-white py-2 rounded"
        >
          Sign in
        </button>
      </form>
      <p class="text-xs text-center text-gray-500">
        By signing in you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  </main>
</template>

<script setup lang="ts">
// No script needed
</script>