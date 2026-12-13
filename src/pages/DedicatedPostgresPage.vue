<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { dedicatedPostgres as dp } from '@/data/dedicatedPostgres'
import { dedicatedPostgresJsonLd } from '@/seo/dedicatedPostgresJsonLd'

const SITE_ORIGIN = 'https://eurobase.app'
const PAGE_URL = `${SITE_ORIGIN}${dp.path}`

// Pre-rendered HTML gets title, description, canonical and JSON-LD from
// src/seo/routeMeta.ts at build time. These client-side writes cover SPA
// navigation to and from this page (same values).
let saved: { title: string; description: string | null; canonical: string | null } | null = null
let jsonLdEl: HTMLScriptElement | null = null

onMounted(() => {
  const desc = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  saved = {
    title: document.title,
    description: desc?.getAttribute('content') ?? null,
    canonical: canonical?.getAttribute('href') ?? null,
  }
  document.title = dp.title
  desc?.setAttribute('content', dp.description)
  canonical?.setAttribute('href', PAGE_URL)
  // The pre-rendered page already carries the JSON-LD; add it only after
  // an in-app navigation.
  if (!document.head.querySelector('script[data-route-ld]')) {
    jsonLdEl = document.createElement('script')
    jsonLdEl.type = 'application/ld+json'
    jsonLdEl.setAttribute('data-route-ld', 'true')
    jsonLdEl.textContent = JSON.stringify(dedicatedPostgresJsonLd())
    document.head.appendChild(jsonLdEl)
  }
})

onBeforeUnmount(() => {
  if (saved) {
    document.title = saved.title
    if (saved.description != null) {
      document.head.querySelector('meta[name="description"]')?.setAttribute('content', saved.description)
    }
    if (saved.canonical != null) {
      document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', saved.canonical)
    }
    saved = null
  }
  jsonLdEl?.remove()
  jsonLdEl = null
  document.head.querySelector('script[data-route-ld]')?.remove()
})
</script>

<template>
  <main class="pt-24 pb-16 bg-paper min-h-screen">
    <!-- Hero -->
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <RouterLink to="/" class="text-amber-ink text-sm hover:underline mb-6 inline-block">
        &larr; Back to home
      </RouterLink>
      <p class="text-amber-ink font-semibold text-xs uppercase tracking-wider mb-3">Pro+ · Dedicated PostgreSQL</p>
      <h1 class="text-4xl md:text-5xl font-bold text-ink mb-4 font-heading leading-tight">
        {{ dp.headline }}
      </h1>
      <p class="text-lg text-slate leading-relaxed max-w-3xl mb-8">
        {{ dp.intro }}
      </p>
      <div class="flex flex-col sm:flex-row gap-4">
        <a
          href="https://console.eurobase.app/login?signup=1"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-amber hover:bg-amber-hover text-ink font-semibold transition-colors"
        >
          Start a Pro+ project
        </a>
        <a
          href="#compare"
          class="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-line text-slate hover:text-ink hover:border-slate transition-colors"
        >
          Compare with Pro
        </a>
      </div>
    </section>

    <!-- What you get -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <h2 class="text-ink font-bold text-2xl font-heading mb-6">What’s yours</h2>
      <div class="grid md:grid-cols-2 gap-5">
        <div v-for="f in dp.features" :key="f.title" class="relative rounded-lg bg-mist overflow-hidden">
          <div class="absolute left-0 top-0 w-1 h-full bg-amber" />
          <div class="p-6 flex gap-3">
            <span class="text-amber-ink text-lg leading-none mt-0.5">✓</span>
            <div>
              <h3 class="text-ink font-semibold mb-1">{{ f.title }}</h3>
              <p class="text-slate text-sm leading-relaxed">{{ f.body }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- EU + price -->
    <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 grid md:grid-cols-2 gap-5">
      <div class="rounded-lg border border-line p-6">
        <h2 class="text-ink font-bold text-xl font-heading mb-4">{{ dp.eu.title }}</h2>
        <ul class="space-y-2 text-slate text-sm leading-relaxed">
          <li v-for="p in dp.eu.points" :key="p" class="flex gap-2">
            <span class="text-amber-ink">•</span><span>{{ p }}</span>
          </li>
        </ul>
        <RouterLink to="/security" class="text-amber-ink text-sm hover:underline mt-4 inline-block">
          Security &amp; compliance &rarr;
        </RouterLink>
      </div>
      <div class="rounded-lg border border-line p-6">
        <h2 class="text-ink font-bold text-xl font-heading mb-2">{{ dp.pricing.title }}</h2>
        <p class="mb-4"><span class="text-3xl font-bold text-ink font-heading">€{{ dp.price }}</span><span class="text-slate"> / month per project</span></p>
        <p class="text-slate text-sm leading-relaxed">{{ dp.pricing.body }}</p>
      </div>
    </section>

    <!-- Pro vs Pro+ -->
    <section id="compare" class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 scroll-mt-24">
      <h2 class="text-ink font-bold text-2xl font-heading mb-6">{{ dp.compare.title }}</h2>
      <div class="rounded-lg bg-mist overflow-x-auto border border-line">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-line/40">
              <th class="text-left text-slate font-semibold px-4 py-3"></th>
              <th class="text-left text-slate font-semibold px-4 py-3">Pro</th>
              <th class="text-left text-ink font-semibold px-4 py-3">Pro+</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in dp.compare.rows" :key="row.feature" :class="i % 2 ? 'bg-line/30' : ''">
              <td class="px-4 py-3 font-medium text-ink border-t border-line">{{ row.feature }}</td>
              <td class="px-4 py-3 text-slate border-t border-line">{{ row.pro }}</td>
              <td class="px-4 py-3 text-ink font-medium border-t border-line">{{ row.proPlus }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- FAQ -->
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <h2 class="text-ink font-bold text-2xl font-heading mb-6">Questions</h2>
      <div class="space-y-5">
        <div v-for="item in dp.faq" :key="item.q">
          <h3 class="text-ink font-semibold mb-1">{{ item.q }}</h3>
          <p class="text-slate text-sm leading-relaxed">{{ item.a }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl font-bold text-ink mb-4 font-heading">A real database, just for your project.</h2>
      <p class="text-slate mb-8 max-w-xl mx-auto">
        Sign up, create a project, choose Pro+. Your database is ready a few minutes after payment.
      </p>
      <a
        href="https://console.eurobase.app/login?signup=1"
        target="_blank"
        rel="noopener"
        class="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-amber hover:bg-amber-hover text-ink font-semibold transition-colors"
      >
        Start a Pro+ project
      </a>
    </section>
  </main>
</template>
