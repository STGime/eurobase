<script setup lang="ts">
import { testimonials } from '@/data/content'
import SectionHeading from '@/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="testimonials" aria-labelledby="heading-testimonials" class="py-20 bg-paper border-y border-line">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading
        id="heading-testimonials"
        :subtitle="testimonials.subtitle"
        :heading="testimonials.headline"
      />

      <div class="grid md:grid-cols-2 gap-6">
        <figure
          v-for="quote in testimonials.quotes"
          :key="quote.name"
          class="flex flex-col gap-5 rounded-lg bg-paper border border-line shadow-sm p-8 min-w-0"
        >
          <span aria-hidden="true" class="block h-6 font-serif text-6xl leading-[0.6] text-amber">“</span>
          <blockquote class="flex flex-col gap-4">
            <p class="text-ink text-lg md:text-xl font-medium leading-relaxed">{{ quote.lead }}</p>
            <p class="text-slate leading-relaxed">{{ quote.body }}</p>
          </blockquote>
          <figcaption class="mt-auto pt-5 border-t border-line flex items-center gap-3">
            <span
              aria-hidden="true"
              class="grid place-items-center w-11 h-11 flex-none rounded-full bg-mist text-ink font-bold font-heading"
            >{{ quote.name.charAt(0) }}</span>
            <span>
              <span class="block text-ink font-semibold">{{ quote.name }}</span>
              <span class="block text-slate text-sm">{{ quote.context }}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
