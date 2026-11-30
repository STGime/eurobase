import { useRoute } from 'vue-router'
import * as en from '@/data/content'
import * as et from '@/data/content-et'

// Locale-aware access to the marketing content modules. The locale is
// carried entirely by the route (/ = English, /et = Estonian) — no
// cookie, no i18n framework. Call inside setup(); the home routes get
// a :key on RouterView (App.vue) so switching locale remounts the
// sections and setup() re-reads the right module.
//
// content-et.ts translates the landing-page exports; anything it does
// not export (blog posts, founder, legalStrings, …) falls through to
// English, so inner pages keep working unchanged.
export type Locale = 'en' | 'et'

export function routeLocale(path: string): Locale {
  return path === '/et' || path.startsWith('/et/') ? 'et' : 'en'
}

export function useContent() {
  const route = useRoute()
  const locale = routeLocale(route.path)
  const c = locale === 'et' ? { ...en, ...et } : en
  return { locale, ...c }
}

// Reactive variant for components mounted OUTSIDE the RouterView
// (NavBar, FooterSection, ContactWidget): they never remount on a
// route change, so they track the locale through a computed instead.
import { computed } from 'vue'
export function useContentReactive() {
  const route = useRoute()
  return computed(() => {
    const locale = routeLocale(route.path)
    return locale === 'et' ? { locale, ...en, ...et } : { locale, ...en }
  })
}
