<script setup lang="ts">
// Shown for any path the site doesn't know. Pre-rendered as /404 and
// served by nginx with status 404 (error_page in nginx.conf); in-app
// navigation to an unknown path lands here through the catch-all route.
import { usePageTitle } from '@/composables/usePageTitle'

usePageTitle('Page not found — Eurobase')
</script>

<template>
  <main class="pt-24 pb-16 bg-paper min-h-screen">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
      <p class="text-sm font-semibold text-amber-ink mb-2">404</p>
      <h1 class="text-3xl md:text-4xl font-bold text-ink mb-4 font-heading">Page not found</h1>
      <p class="text-slate leading-relaxed mb-10">
        This page doesn't exist, or it has moved. Try one of these instead:
      </p>
      <ul class="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
        <li><RouterLink to="/" class="text-amber-ink hover:underline font-semibold">Home</RouterLink></li>
        <li><RouterLink to="/#pricing" class="text-amber-ink hover:underline">Pricing</RouterLink></li>
        <li><RouterLink to="/#blog" class="text-amber-ink hover:underline">Blog</RouterLink></li>
        <li><RouterLink to="/faq" class="text-amber-ink hover:underline">FAQ</RouterLink></li>
        <li><a href="https://console.eurobase.app/docs" class="text-amber-ink hover:underline">Docs</a></li>
      </ul>
    </div>
  </main>
</template>
