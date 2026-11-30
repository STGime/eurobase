<script setup lang="ts">
import { useContent } from '@/composables/useContent'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import CodeBlock from '@/components/ui/CodeBlock.vue'
import CtaButton from '@/components/ui/CtaButton.vue'
import LatestReleases from '@/components/ui/LatestReleases.vue'

const { developer } = useContent()

</script>

<template>
  <section id="developers" aria-labelledby="heading-developers" class="py-24 bg-mist">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div>
        <SectionHeading
          id="heading-developers"
          :heading="developer.headline"
          :description="developer.description"
        />
      </div>

      <div class="grid lg:grid-cols-2 gap-10 items-start">
        <div class="min-w-0">
          <CodeBlock :code="developer.code" />
        </div>

        <div class="min-w-0">
          <ul class="space-y-4">
            <li
              v-for="(feature, i) in developer.features"
              :key="feature"
              class="flex items-start gap-3"
            >
              <span class="text-green-ink mt-0.5">&#10003;</span>
              <span class="text-ink">{{ feature }}</span>
            </li>
          </ul>

          <div
            class="mt-8 space-y-1"
          >
            <p v-for="line in developer.footer" :key="line" class="text-slate text-sm italic">
              {{ line }}
            </p>
          </div>

          <div
            class="mt-8"
          >
            <CtaButton variant="secondary" href="https://console.eurobase.app/docs">
              Read the docs &rarr;
            </CtaButton>
          </div>

          <div class="mt-6">
            <LatestReleases />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
