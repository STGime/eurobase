<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useWindowScroll } from '@vueuse/core'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { computed } from 'vue'
import { useContentReactive, routeLocale } from '@/composables/useContent'

const route = useRoute()
const router = useRouter()
const { y } = useWindowScroll()
const { scrollToSection } = useSmoothScroll()
const mobileMenuOpen = ref(false)

// Locale-aware content: NavBar sits outside the RouterView and never
// remounts, so it tracks the route through the reactive variant.
const C = useContentReactive()
// Home path for the current locale — hash-navigation and the logo stay
// on /et when the visitor is reading Estonian.
const homePath = computed(() => (routeLocale(route.path) === 'et' ? '/et' : '/'))

function switchLocale(target: 'en' | 'et') {
  mobileMenuOpen.value = false
  // Only the landing page exists in Estonian; EN always has a page.
  router.push(target === 'et' ? '/et' : routeLocale(route.path) === 'et' ? '/' : route.fullPath)
}

function handleNav(event: MouseEvent, href: string) {
  mobileMenuOpen.value = false
  // Absolute URL (e.g. the docs on console.eurobase.app) — let the
  // browser follow the link so cmd/ctrl-click still opens a new tab.
  if (/^https?:\/\//.test(href)) return
  event.preventDefault()
  // Full-path route (e.g. /faq) — hand to the router directly
  // rather than treating as a homepage-section anchor.
  if (href.startsWith('/')) {
    router.push(href)
    return
  }
  const sectionId = href.replace('#', '')
  if (route.path !== homePath.value) {
    router.push({ path: homePath.value, hash: `#${sectionId}` })
  } else {
    scrollToSection(sectionId)
  }
}

function handleLogoClick() {
  if (route.path !== homePath.value) {
    router.push(homePath.value)
  } else {
    scrollToSection('hero')
  }
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}
</script>

<template>
  <nav
    aria-label="Main navigation"
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="y > 50 ? 'bg-paper/95 backdrop-blur-md border-b border-line shadow-sm' : 'bg-paper border-b border-line'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[var(--nav-h)]">
        <a href="#" class="inline-block" @click.prevent="handleLogoClick">
          <span class="text-xl font-bold text-ink font-heading">euro</span><span class="text-xl font-bold text-amber font-heading">base</span>
        </a>

        <!-- Nine links + two buttons need ~950px, so the full bar starts
             at lg (tighter gaps until xl); below that it is the menu. -->
        <div class="hidden lg:flex items-center gap-4 xl:gap-8 whitespace-nowrap">
          <a
            v-for="link in C.nav.links"
            :key="link.href"
            :href="link.href"
            class="text-sm text-slate hover:text-ink transition-colors"
            @click="handleNav($event, link.href)"
          >
            {{ link.label }}
          </a>
          <div class="flex items-center gap-1 text-xs font-semibold border border-line rounded-full p-0.5" role="group" :aria-label="C.ui.nav.toggleAria">
            <button
              type="button"
              class="px-2 py-1 rounded-full transition-colors"
              :class="C.locale === 'en' ? 'bg-ink text-white' : 'text-slate hover:text-ink'"
              @click="switchLocale('en')"
            >EN</button>
            <button
              type="button"
              class="px-2 py-1 rounded-full transition-colors"
              :class="C.locale === 'et' ? 'bg-ink text-white' : 'text-slate hover:text-ink'"
              @click="switchLocale('et')"
            >ET</button>
          </div>
          <a
            href="https://console.eurobase.app/login"
            target="_blank"
            rel="noopener"
            class="text-sm font-medium text-slate hover:text-ink transition-colors"
          >
            {{ C.ui.nav.signIn }}
          </a>
          <a
            href="https://console.eurobase.app/login?signup=1"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center justify-center px-4 xl:px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer bg-amber text-ink hover:bg-amber-hover shadow-lg shadow-amber/30"
          >
            {{ C.ui.nav.signUp }}
          </a>
        </div>

        <button
          class="lg:hidden text-ink p-2"
          @click="mobileMenuOpen = !mobileMenuOpen"
          aria-label="Toggle menu"
        >
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="mobileMenuOpen" class="lg:hidden bg-paper border-t border-line shadow-lg shadow-ink/5">
        <div class="px-4 py-4 space-y-3">
          <a
            v-for="link in C.nav.links"
            :key="link.href"
            :href="link.href"
            class="block text-sm text-slate hover:text-ink transition-colors py-2"
            @click="handleNav($event, link.href)"
          >
            {{ link.label }}
          </a>
          <div class="flex items-center gap-2 py-2" role="group" :aria-label="C.ui.nav.toggleAria">
            <button
              type="button"
              class="flex-1 px-3 py-2 rounded-lg text-sm font-semibold border transition-colors"
              :class="C.locale === 'en' ? 'bg-ink text-white border-ink' : 'border-line text-slate'"
              @click="switchLocale('en')"
            >English</button>
            <button
              type="button"
              class="flex-1 px-3 py-2 rounded-lg text-sm font-semibold border transition-colors"
              :class="C.locale === 'et' ? 'bg-ink text-white border-ink' : 'border-line text-slate'"
              @click="switchLocale('et')"
            >Eesti</button>
          </div>
          <a
            href="https://console.eurobase.app/login"
            target="_blank"
            rel="noopener"
            class="w-full text-center mt-3 inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer border border-line text-ink hover:bg-mist"
            @click="closeMobileMenu"
          >
            {{ C.ui.nav.signIn }}
          </a>
          <a
            href="https://console.eurobase.app/login?signup=1"
            target="_blank"
            rel="noopener"
            class="w-full text-center inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer bg-amber text-ink hover:bg-amber-hover shadow-lg shadow-amber/30"
            @click="closeMobileMenu"
          >
            {{ C.ui.nav.signUp }}
          </a>
        </div>
      </div>
    </Transition>
  </nav>
</template>
