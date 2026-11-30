<script setup lang="ts">
import { computed } from 'vue'
import { useContent } from '@/composables/useContent'
import SectionHeading from '@/components/ui/SectionHeading.vue'

const { blog, ui } = useContent()


// Strict newest-first ordering. We used to pin a specific slug on top
// to promote a high-intent SEO piece, but chronological order is
// clearer for readers and stops old posts overshadowing new drops.
// If we ever want to re-pin, restore PINNED_SLUG + the two-array
// concat here (git history has the shape).
const sortedPosts = computed(() =>
  [...blog.posts].sort((a, b) => b.date.localeCompare(a.date)),
)

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString(ui.blog.dateLocale, { year: 'numeric', month: 'long', day: 'numeric' })
}
</script>

<template>
  <section id="blog" aria-labelledby="heading-blog" class="py-24 bg-paper">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center">
        <SectionHeading
          id="heading-blog"
          :heading="blog.headline"
          :description="blog.description"
          class="mx-auto"
        />
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <RouterLink
          v-for="(post, i) in sortedPosts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="group bg-paper rounded-lg border border-line shadow-sm overflow-hidden hover:border-amber/60 transition-all duration-300 hover:shadow-lg hover:shadow-amber/10"
        >
          <div class="p-6">
            <div class="flex items-center gap-3 text-xs text-slate mb-3">
              <time :datetime="post.date">{{ formatDate(post.date) }}</time>
              <span>·</span>
              <span>{{ post.readTime }}</span>
            </div>
            <h3 class="text-ink font-bold text-lg font-heading mb-3 group-hover:text-amber-ink transition-colors leading-snug">
              {{ post.title }}
            </h3>
            <p class="text-slate text-sm leading-relaxed mb-4">
              {{ post.excerpt }}
            </p>
            <span class="text-amber-ink text-sm font-semibold group-hover:underline">
              {{ ui.blog.readMore }} &rarr;
            </span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
