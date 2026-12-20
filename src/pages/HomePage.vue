<script setup lang="ts">
import { onMounted } from 'vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ProblemSection from '@/components/sections/ProblemSection.vue'
import NewsSection from '@/components/sections/NewsSection.vue'
import SolutionSection from '@/components/sections/SolutionSection.vue'
import DsarSection from '@/components/sections/DsarSection.vue'
import DifferentiatorsSection from '@/components/sections/DifferentiatorsSection.vue'
import DeveloperSection from '@/components/sections/DeveloperSection.vue'
import EnterpriseSection from '@/components/sections/EnterpriseSection.vue'
import MarketSection from '@/components/sections/MarketSection.vue'
import HowItWorksSection from '@/components/sections/HowItWorksSection.vue'
import PricingSection from '@/components/sections/PricingSection.vue'
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue'
import BlogSection from '@/components/sections/BlogSection.vue'
import CtaSection from '@/components/sections/CtaSection.vue'

// SSG side-effect: when a user lands on a non-home route (say
// /vs/supabase — pre-rendered with its own <title>), each sibling
// page's watchEffect snapshots the CURRENT document.title as the
// "site default" for restore-on-unmount. Result: SPA-navigating back
// to /, the sibling page's onBeforeUnmount restores its own title
// instead of the homepage one. Fix by having HomePage re-assert the
// shell defaults on mount, so /-nav always converges on the right
// title regardless of entry point.
const HOME_TITLE = 'Eurobase — GDPR-Native EU Alternative to Supabase & Firebase'
// Same text as <meta name="description"> in index.html.
const HOME_DESC =
  'Supabase and Firebase EU regions still mean CLOUD Act reach. Eurobase is EU-owned and GDPR-native. Free, €25/mo Pro, €59/mo Pro+ with dedicated Postgres.'

onMounted(() => {
  document.title = HOME_TITLE
  const desc = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (desc) desc.setAttribute('content', HOME_DESC)
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', 'https://eurobase.app/')
})
</script>

<template>
  <main>
    <HeroSection />
    <!-- SolutionSection moved to slot 2 so first-scroll shows features
         (Postgres, auth, storage, realtime, edge functions, vault…) —
         Problem section stays in the flow one down for the "why this
         matters" beat after the reader sees the surface. -->
    <SolutionSection />
    <PricingSection section-id="pricing-overview" class="pt-8" />
    <NewsSection />
    <ProblemSection />
    <DsarSection />
    <DifferentiatorsSection />
    <DeveloperSection />
    <EnterpriseSection />
    <MarketSection />
    <HowItWorksSection />
    <PricingSection />
    <BlogSection />
    <!-- Social proof moved out of slot 2 (right after the hero) to just
         before the final CTA. Initials-only quotes are weak proof for a
         developer audience to lead with, and social proof converts best
         immediately before the ask. Verifiable proof a dev trusts (real
         code, SDK, docs, open source) already lives higher up in
         SolutionSection / DeveloperSection. -->
    <TestimonialsSection />
    <CtaSection />
  </main>
</template>
