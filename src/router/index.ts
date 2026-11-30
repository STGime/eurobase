import type { RouteRecordRaw, RouterScrollBehavior, Router } from 'vue-router'

// Routes-only module — vite-ssg creates the Router instance itself
// (client: web history; server-render: memory history) so we hand it
// the routes array + scrollBehavior. The old default export was a
// pre-built Router which vite-ssg can't rehost server-side; nothing
// else in the app imports that default now.
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
  },
  // Estonian landing page — same HomePage; sections read translated
  // content via useContent() keyed on the route (see useContent.ts).
  {
    path: '/et',
    name: 'home-et',
    component: () => import('@/pages/HomePage.vue'),
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('@/pages/PrivacyPage.vue'),
  },
  // /terms is a 301 to the console's Terms in nginx.conf (the text
  // people accept at signup); in-app links point there directly.
  {
    path: '/legal',
    name: 'legal',
    component: () => import('@/pages/LegalNoticePage.vue'),
  },
  // Preserve inbound SEO links to the old German-conventional URL —
  // the entity is now Estonian, but existing backlinks and Search
  // Console history point at /impressum. 301 to /legal so link equity
  // consolidates and users still land somewhere useful.
  {
    path: '/impressum',
    redirect: '/legal',
  },
  {
    path: '/blog/:slug',
    name: 'blog-post',
    component: () => import('@/pages/BlogPostPage.vue'),
  },
  {
    path: '/vs/:slug',
    name: 'comparison',
    component: () => import('@/pages/ComparisonPage.vue'),
  },
  {
    path: '/features/dsar',
    name: 'feature-dsar',
    component: () => import('@/pages/DsarFeaturePage.vue'),
  },
  {
    path: '/integrations/lovable',
    name: 'integration-lovable',
    component: () => import('@/pages/LovableIntegrationPage.vue'),
  },
  {
    path: '/gdpr-readiness',
    name: 'gdpr-readiness',
    component: () => import('@/pages/GdprReadinessPage.vue'),
  },
  {
    path: '/faq',
    name: 'faq',
    component: () => import('@/pages/FaqPage.vue'),
  },
  // Sovereignty Check (CLOUD Act Exposure Checker) — Tool 1 of the
  // growth spec. Landing + picker, methodology page (the citable
  // one), vendor index, per-vendor detail, and permalink-share.
  {
    path: '/sovereignty-check',
    name: 'sovereignty-check',
    component: () => import('@/pages/SovereigntyCheckLandingPage.vue'),
  },
  {
    path: '/sovereignty-check/methodology',
    name: 'sovereignty-methodology',
    component: () => import('@/pages/SovereigntyMethodologyPage.vue'),
  },
  {
    path: '/sovereignty-check/vendors',
    name: 'sovereignty-vendors-index',
    component: () => import('@/pages/SovereigntyVendorIndexPage.vue'),
  },
  {
    path: '/sovereignty-check/vendors/:slug',
    name: 'sovereignty-vendor',
    component: () => import('@/pages/SovereigntyVendorDetailPage.vue'),
  },
  {
    path: '/sovereignty-check/r/:hash',
    name: 'sovereignty-report',
    component: () => import('@/pages/SovereigntyReportPage.vue'),
  },
  {
    path: '/security',
    name: 'security',
    component: () => import('@/pages/SecurityPage.vue'),
  },
  {
    path: '/abuse',
    name: 'abuse',
    component: () => import('@/pages/AbusePage.vue'),
  },
  {
    path: '/founder',
    name: 'founder',
    component: () => import('@/pages/FounderPage.vue'),
  },
  // Must stay last. Pre-rendered as /404 (vite.config.ts), which nginx
  // serves with status 404 for any path without a pre-rendered page.
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
  },
]

export const scrollBehavior: RouterScrollBehavior = (to) => {
  // No-op during SSG — vite-ssg's `mock: true` installs a jsdom
  // window that does NOT implement scrollTo, and vue-router calls
  // scrollBehavior once per rendered route, so without this guard
  // every build logs 163 "Not implemented" warnings. `typeof window`
  // wouldn't work (the mock defines it); use vite's SSR sentinel.
  if (import.meta.env.SSR) return false
  if (to.hash) {
    return { el: to.hash, behavior: 'smooth' }
  }
  return { top: 0, behavior: 'smooth' }
}

// Client-only afterEach — vite-ssg calls the setup fn with a router
// instance on both client + server, and its `mock: true` gives us a
// jsdom `window`, so a `typeof window` guard would run this during
// SSG too (and log "Not implemented: Window's scrollTo" per route).
// Use vite's SSR sentinel instead.
export function installClientNavGuards(router: Router) {
  if (import.meta.env.SSR) return
  router.afterEach((to) => {
    if (!to.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  })
}
