<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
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
const HOME_DESC =
  'GDPR-native EU Supabase alternative. One-click DSAR, Article 30 RoPA, audit trail. Postgres, auth, storage, realtime, edge functions — hosted in France. Free tier, €25/mo Pro.'
// Estonian head for /et — same page, Estonian title/description and
// its own canonical. hreflang alternates are emitted on both locales
// so search engines pair the two URLs.
const HOME_TITLE_ET = 'Eurobase — GDPR-põhine Euroopa alternatiiv Supabase\'ile ja Firebase\'ile'
const HOME_DESC_ET =
  'GDPR-põhine EL-i Supabase\'i alternatiiv. Ühe klõpsuga DSAR, artikli 30 register, auditilogi. Postgres, autentimine, failihoidla, reaalaeg — majutatud Prantsusmaal. Tasuta pakett, Pro 25 €/kuus.'

const route = useRoute()

onMounted(() => {
  const et = route.path === '/et'
  document.title = et ? HOME_TITLE_ET : HOME_TITLE
  document.documentElement.setAttribute('lang', et ? 'et' : 'en')
  const desc = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (desc) desc.setAttribute('content', et ? HOME_DESC_ET : HOME_DESC)
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', et ? 'https://eurobase.app/et' : 'https://eurobase.app/')
  const ogLocale = document.head.querySelector<HTMLMetaElement>('meta[property="og:locale"]')
  if (ogLocale) ogLocale.setAttribute('content', et ? 'et_EE' : 'en_US')
  // hreflang alternates (create once, idempotent across SPA navs)
  const alts: Array<[string, string]> = [
    ['en', 'https://eurobase.app/'],
    ['et', 'https://eurobase.app/et'],
    ['x-default', 'https://eurobase.app/'],
  ]
  for (const [lang, href] of alts) {
    let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`)
    if (!el) {
      el = document.createElement('link')
      el.setAttribute('rel', 'alternate')
      el.setAttribute('hreflang', lang)
      document.head.appendChild(el)
    }
    el.setAttribute('href', href)
  }
})
</script>

<template>
  <main>
    <HeroSection />
    <NewsSection />
    <!-- SolutionSection moved to slot 2 so first-scroll shows features
         (Postgres, auth, storage, realtime, edge functions, vault…) —
         Problem section stays in the flow one down for the "why this
         matters" beat after the reader sees the surface. -->
    <SolutionSection />
    <ProblemSection />
    <DsarSection />
    <DifferentiatorsSection />
    <DeveloperSection />
    <EnterpriseSection />
    <MarketSection />
    <HowItWorksSection />
    <PricingSection />
    <BlogSection />
    <CtaSection />
  </main>
</template>
