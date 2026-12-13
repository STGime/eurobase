<script setup lang="ts">
import { pricing } from '@/data/content'
import SectionHeading from '@/components/ui/SectionHeading.vue'

// The home page renders this section twice; each needs its own id.
// "#pricing" (nav, footer, /pricing redirect) is the default one.
const { sectionId = 'pricing' } = defineProps<{ sectionId?: string }>()


// Cell classes for the per-tier matrix. Beta = green italic;
// "Coming soon" = amber italic; "Invite-only beta" reuses the
// green Beta styling because it is the same claim ("in customers'
// hands under a private invite gate"). Everything else renders
// as text-white plain. Empty cells fall through to an em-dash.
function cellClass(value: string | undefined): string {
  if (!value) return 'text-slate'
  if (value === 'Beta' || value === 'Invite-only beta') {
    return 'text-green-ink italic'
  }
  if (value.startsWith('Coming soon')) return 'text-amber-ink italic'
  return 'text-ink'
}

// Flags a not-yet-purchasable tier in the matrix header, so the ticks
// in its column don't read as available today.
function isComingSoon(name: string): boolean {
  return pricing.tiers.some((t) => t.name === name && 'comingSoon' in t && t.comingSoon)
}

function cellText(value: string | undefined): string {
  return value ?? '—'
}
</script>

<template>
  <section :id="sectionId" :aria-labelledby="`heading-${sectionId}`" class="py-24 bg-mist">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mx-auto">
        <SectionHeading
          :id="`heading-${sectionId}`"
          :heading="pricing.headline"
          :description="pricing.description"
          class="mx-auto"
        />
      </div>

      <!-- Tier cards. Grid is 2-col at md and 4-col at lg — 4 cards
           at md is too cramped for the description copy. -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <div
          v-for="(tier, i) in pricing.tiers"
          :key="tier.name"
          class="relative rounded-lg overflow-hidden flex flex-col"
          :class="[
            tier.highlighted ? 'bg-paper ring-2 ring-amber shadow-xl shadow-amber/20' : 'bg-paper border border-line shadow-sm']"
        >
          <div v-if="tier.highlighted" class="bg-amber text-ink text-xs font-semibold text-center py-1.5">
            Recommended
          </div>
          <!-- Coming-soon badge — mirrors the pattern used on the
               SolutionSection's "Supabase Migration" card so it reads
               visually the same across the site. -->
          <span
            v-if="'comingSoon' in tier && tier.comingSoon"
            class="absolute top-3 right-3 rounded-full bg-amber/15 text-amber-ink text-[10px] uppercase tracking-wide font-semibold px-2 py-0.5"
          >
            Coming soon
          </span>
          <!-- Closed-beta badge — green rather than amber to
               visually differentiate "in customers' hands under a
               private invite gate" from "not yet built". -->
          <span
            v-if="'closedBeta' in tier && tier.closedBeta"
            class="absolute top-3 right-3 rounded-full bg-green-ink/10 text-green-ink text-[10px] uppercase tracking-wide font-semibold px-2 py-0.5"
          >
            Closed beta
          </span>
          <div class="p-6 flex flex-col items-center text-center flex-1">
            <h3 class="text-ink font-bold text-lg font-heading mb-1">{{ tier.name }}</h3>
            <div class="mb-4">
              <span class="text-2xl font-bold font-heading" :class="tier.price === 'Free' ? 'text-amber-ink' : 'text-ink'">{{ tier.price }}</span>
              <p v-if="'priceNote' in tier && tier.priceNote" class="text-slate text-xs mt-1">{{ tier.priceNote }}</p>
            </div>
            <p class="text-slate text-sm leading-relaxed">{{ tier.description }}</p>
            <RouterLink
              v-if="'learnMore' in tier && tier.learnMore"
              :to="tier.learnMore.href"
              class="mt-4 text-amber-ink text-sm font-medium hover:underline"
            >{{ tier.learnMore.label }} &rarr;</RouterLink>
          </div>
        </div>
      </div>

      <!-- Built-for line. The last link goes to the dossier
           at /security#compliance; see comment in content.ts.
           RouterLink so the SPA scroll-to-hash behaviour kicks in. -->
      <p
        class="text-center text-slate text-sm mt-10"
      >
        <span class="text-ink font-semibold">{{ pricing.builtFor.lead }}</span>
        <template v-for="(a, i) in pricing.builtFor.audiences" :key="a.label">
          <template v-if="i > 0">{{ i === pricing.builtFor.audiences.length - 1 ? ', and ' : ', ' }}</template>
          <template v-else>{{ ' ' }}</template>
          <RouterLink
            v-if="a.href"
            :to="a.href"
            class="text-amber-ink hover:underline"
          >{{ a.label }}</RouterLink>
          <span v-else>{{ a.label }}</span>
        </template>.
      </p>

      <!-- Per-tier feature matrix. Beta cells render green italic;
           "Coming soon" cells render amber italic — matches the
           source-of-truth SvelteKit pricing table so a customer
           comparing the two doesn't see visual drift. -->
      <div
        class="mt-14 max-w-6xl mx-auto"
      >
        <h3 class="text-ink font-heading font-bold text-xl text-center mb-6">{{ pricing.matrix.heading }}</h3>
        <div class="overflow-x-auto rounded-lg border border-line bg-paper shadow-sm">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-line bg-mist">
                <th class="text-left px-4 py-3 text-slate font-semibold min-w-[16rem]">Feature</th>
                <th
                  v-for="tier in pricing.matrix.tiers"
                  :key="tier"
                  class="px-4 py-3 text-center text-ink font-heading font-bold"
                >
                  {{ tier }}
                  <span v-if="isComingSoon(tier)" class="block text-amber-ink text-xs font-normal italic whitespace-nowrap">Coming soon</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <template v-for="cat in pricing.matrix.categories" :key="cat.title">
                <tr class="bg-mist/60">
                  <td :colspan="pricing.matrix.tiers.length + 1" class="px-4 py-2 text-slate uppercase tracking-wide text-xs font-semibold">
                    {{ cat.title }}
                  </td>
                </tr>
                <tr
                  v-for="row in cat.rows"
                  :key="row.feature"
                  class="border-t border-line"
                >
                  <td class="px-4 py-3 text-ink align-top">{{ row.feature }}</td>
                  <td
                    v-for="(value, colIdx) in row.values"
                    :key="colIdx"
                    class="px-4 py-3 text-center align-top"
                    :class="cellClass(value)"
                  >{{ cellText(value) }}</td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>

      <div class="text-center mt-12">
        <p class="text-slate text-sm mb-6">Free tier, no credit card required. Upgrade to Pro any time from the console, or start a new Pro+ project with its own database.</p>
        <a
          href="https://console.eurobase.app/login?signup=1"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer bg-amber text-ink hover:bg-amber-hover shadow-lg shadow-amber/30"
        >
          Sign up free
        </a>
      </div>
    </div>
  </section>
</template>
