<script setup lang="ts">
import { Link } from '@inertiajs/vue3';

interface Slide {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
}

const slides: Slide[] = [
  {
    title: 'New Season, Subtle Shine',
    subtitle: 'Everyday pieces designed for you.',
    cta: 'Shop Women',
    href: '/products',
  },
  {
    title: 'Modern Classics for Him',
    subtitle: 'Refined lines, timeless details.',
    cta: 'Shop Men',
    href: '/products',
  },
  {
    title: 'Unisex Essentials',
    subtitle: 'Minimalist, versatile, durable.',
    cta: 'Explore',
    href: '/products',
  },
];
</script>

<template>
  <section class="overflow-hidden">
    <div class="flex snap-x snap-mandatory overflow-x-auto no-scrollbar">
      <div
        v-for="(s, i) in slides"
        :key="i"
        class="min-w-full flex items-center h-[52vh] md:h-[70vh] snap-center"
      >
        <div class="container grid md:grid-cols-2 items-center gap-6 md:gap-8">
          <div class="space-y-4 md:space-y-6">
            <h2 class="text-3xl md:text-5xl font-semibold leading-tight">{{ s.title }}</h2>
            <p class="text-base md:text-lg text-muted-foreground">{{ s.subtitle }}</p>
            <Link
              :href="s.href"
              class="inline-block bg-black text-white py-3 px-5 md:px-6 rounded"
            >
              {{ s.cta }}
            </Link>
          </div>
          <div class="hidden md:block">
            <div class="aspect-[4/3] rounded-2xl bg-[url('/og-image.png')] bg-cover bg-center shadow-md" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
</style>