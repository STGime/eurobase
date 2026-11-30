<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useContentReactive, routeLocale } from '@/composables/useContent'

// Footer renders on every page; it tracks locale reactively (it never
// remounts) and keeps homepage-section links on the visitor's locale.
const route = useRoute()
const C = useContentReactive()
const home = computed(() => (routeLocale(route.path) === 'et' ? '/et' : '/'))
</script>

<template>
  <footer aria-label="Site footer" class="bg-ink border-t border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div class="md:col-span-1">
          <RouterLink to="/" class="inline-block mb-4">
            <span class="text-xl font-bold text-text-white font-heading">euro</span><span class="text-xl font-bold text-accent-gold font-heading">base</span>
          </RouterLink>
          <p class="text-text-muted text-sm leading-relaxed">
            {{ C.ui.footer.blurb }}
          </p>
          <div class="mt-4 flex items-center gap-2">
            <span class="text-xs bg-white/10 text-text-light px-2 py-1 rounded">{{ C.ui.footer.badgeEu }}</span>
            <span class="text-xs bg-accent-gold/20 text-accent-gold px-2 py-1 rounded">{{ C.ui.footer.badgeGdpr }}</span>
          </div>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">{{ C.ui.footer.product }}</h4>
          <ul class="space-y-2">
            <li><a :href="`${home}#solution`" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.features }}</a></li>
            <li><a :href="`${home}#pricing`" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.pricing }}</a></li>
            <li><a href="https://console.eurobase.app/docs" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.docs }}</a></li>
            <li><RouterLink to="/integrations/lovable" class="text-text-muted text-sm hover:text-text-white transition-colors">Lovable integration</RouterLink></li>
            <li><RouterLink to="/sovereignty-check" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.sovCheck }}</RouterLink></li>
            <li><RouterLink to="/gdpr-readiness" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.gdprQuiz }}</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">{{ C.ui.footer.compare }}</h4>
          <ul class="space-y-2">
            <li><RouterLink to="/vs/supabase" class="text-text-muted text-sm hover:text-text-white transition-colors">Eurobase vs Supabase</RouterLink></li>
            <li><RouterLink to="/vs/firebase" class="text-text-muted text-sm hover:text-text-white transition-colors">Eurobase vs Firebase</RouterLink></li>
            <li><RouterLink to="/vs/appwrite" class="text-text-muted text-sm hover:text-text-white transition-colors">Eurobase vs Appwrite</RouterLink></li>
            <li><RouterLink to="/faq" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.faq }}</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">{{ C.ui.footer.company }}</h4>
          <ul class="space-y-2">
            <li><a :href="`${home}#enterprise`" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.enterprise }}</a></li>
            <li><a :href="`${home}#market`" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.market }}</a></li>
            <li><RouterLink to="/founder" class="text-text-muted text-sm hover:text-text-white transition-colors">Founder</RouterLink></li>
            <li><a href="mailto:hello@eurobase.app" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.contact }}</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">{{ C.ui.footer.legal }}</h4>
          <ul class="space-y-2">
            <li><RouterLink to="/privacy" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.privacy }}</RouterLink></li>
            <li><a href="https://console.eurobase.app/legal/terms" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.terms }}</a></li>
            <li><a href="https://console.eurobase.app/legal/aup" class="text-text-muted text-sm hover:text-text-white transition-colors">Acceptable Use Policy</a></li>
            <li><RouterLink to="/security" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.security }}</RouterLink></li>
            <li><RouterLink :to="{ path: '/security', hash: '#de-legaltech' }" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.dossier }}</RouterLink></li>
            <li><RouterLink to="/legal" class="text-text-muted text-sm hover:text-text-white transition-colors">{{ C.ui.footer.legalNotice }}</RouterLink></li>
            <li><RouterLink to="/abuse" class="text-text-muted text-sm hover:text-text-white transition-colors">Report abuse</RouterLink></li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-text-muted text-xs">
          &copy; {{ new Date().getFullYear() }} Eurobase. {{ C.ui.footer.rights }}
        </p>
        <p class="text-text-muted text-xs">
          {{ C.ui.footer.layers }}
        </p>
      </div>
    </div>
  </footer>
</template>
