<script setup lang="ts">
import { useContent } from '@/composables/useContent'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import AccentCard from '@/components/ui/AccentCard.vue'

const { solution, ui } = useContent()

</script>

<template>
  <section id="solution" aria-labelledby="heading-solution" class="pt-12 pb-24 bg-mist">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div>
        <SectionHeading
          id="heading-solution"
          :heading="solution.headline"
          :description="solution.description"
        />
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <AccentCard
          v-for="(feature, i) in solution.features"
          :key="feature.name"
         
         
        >
          <!-- Coming-soon badge for features that have landed in code
               but not yet been validated end-to-end. Kept as a visible
               pill so visitors don't try to use it prematurely and
               there's no surprise when it doesn't appear in the
               console yet. -->
          <span
            v-if="'comingSoon' in feature && feature.comingSoon"
            class="absolute top-3 right-3 rounded-full bg-amber/15 text-amber-ink text-[10px] uppercase tracking-wide font-semibold px-2 py-0.5"
          >
            {{ ui.solution.comingSoon }}
          </span>
          <!-- Cards with an href render their body as an anchor so the
               whole tile is clickable. Without this, the "Source on
               GitHub" card would invite "audit it, PR it" and then
               dead-end with no path to the repo. External-link hint
               emoji sits inline with the title. -->
          <component
            :is="'href' in feature && feature.href ? 'a' : 'div'"
            v-bind="'href' in feature && feature.href ? { href: feature.href, target: '_blank', rel: 'noopener noreferrer', class: 'block hover:opacity-80 transition-opacity' } : {}"
          >
            <h3 class="text-ink font-semibold mb-1">
              {{ feature.name }}<span v-if="'href' in feature && feature.href" class="ml-1 text-slate text-xs">↗</span>
            </h3>
            <p class="text-slate text-sm">{{ feature.description }}</p>
          </component>
        </AccentCard>
      </div>

      <div
        class="mt-12 text-center"
      >
        <p v-for="line in solution.footer" :key="line" class="text-slate text-lg">
          {{ line }}
        </p>
      </div>
    </div>
  </section>
</template>
