<script setup lang="ts">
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
            The sovereign backend platform for Europe. Built with privacy and compliance at the core.
          </p>
          <div class="mt-4 flex items-center gap-2">
            <span class="text-xs bg-white/10 text-text-light px-2 py-1 rounded">EU-Native</span>
            <span class="text-xs bg-accent-gold/20 text-accent-gold px-2 py-1 rounded">GDPR-Ready</span>
          </div>
          <a
            href="https://europeantechmap.eu/company/eurobase?utm_source=badge&utm_medium=embed&utm_campaign=vendor_badge&utm_content=free"
            target="_blank"
            rel="noopener"
            class="mt-4 inline-block"
          >
            <img src="https://europeantechmap.eu/badge/eurobase.svg" alt="Listed on European Tech Map" width="160" />
          </a>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">Product</h4>
          <ul class="space-y-2">
            <li><a href="/#solution" class="text-text-muted text-sm hover:text-text-white transition-colors">Features</a></li>
            <li><a href="/#pricing" class="text-text-muted text-sm hover:text-text-white transition-colors">Pricing</a></li>
            <li><RouterLink to="/dedicated-postgres" class="text-text-muted text-sm hover:text-text-white transition-colors">Dedicated PostgreSQL (Pro+)</RouterLink></li>
            <li><a href="https://console.eurobase.app/docs" class="text-text-muted text-sm hover:text-text-white transition-colors">Documentation</a></li>
            <li><RouterLink to="/integrations/lovable" class="text-text-muted text-sm hover:text-text-white transition-colors">Lovable integration</RouterLink></li>
            <li><RouterLink to="/sovereignty-check" class="text-text-muted text-sm hover:text-text-white transition-colors">Sovereignty check (CLOUD Act exposure)</RouterLink></li>
            <li><RouterLink to="/gdpr-readiness" class="text-text-muted text-sm hover:text-text-white transition-colors">GDPR Readiness quiz</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">Compare</h4>
          <ul class="space-y-2">
            <li><RouterLink to="/vs/supabase" class="text-text-muted text-sm hover:text-text-white transition-colors">Eurobase vs Supabase</RouterLink></li>
            <li><RouterLink to="/vs/firebase" class="text-text-muted text-sm hover:text-text-white transition-colors">Eurobase vs Firebase</RouterLink></li>
            <li><RouterLink to="/vs/appwrite" class="text-text-muted text-sm hover:text-text-white transition-colors">Eurobase vs Appwrite</RouterLink></li>
            <li><RouterLink to="/faq" class="text-text-muted text-sm hover:text-text-white transition-colors">FAQ</RouterLink></li>
          </ul>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">Company</h4>
          <ul class="space-y-2">
            <li><a href="/#enterprise" class="text-text-muted text-sm hover:text-text-white transition-colors">Enterprise</a></li>
            <li><a href="/#market" class="text-text-muted text-sm hover:text-text-white transition-colors">Market</a></li>
            <li><RouterLink to="/founder" class="text-text-muted text-sm hover:text-text-white transition-colors">Founder</RouterLink></li>
            <li><a href="mailto:hello@eurobase.app" class="text-text-muted text-sm hover:text-text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-text-white font-semibold text-sm mb-4">Legal</h4>
          <ul class="space-y-2">
            <li><RouterLink to="/privacy" class="text-text-muted text-sm hover:text-text-white transition-colors">Privacy Policy</RouterLink></li>
            <li><a href="https://console.eurobase.app/legal/terms" class="text-text-muted text-sm hover:text-text-white transition-colors">Terms of Service</a></li>
            <li><a href="https://console.eurobase.app/legal/aup" class="text-text-muted text-sm hover:text-text-white transition-colors">Acceptable Use Policy</a></li>
            <li><RouterLink to="/security" class="text-text-muted text-sm hover:text-text-white transition-colors">Security &amp; compliance</RouterLink></li>
            <li><RouterLink :to="{ path: '/security', hash: '#compliance' }" class="text-text-muted text-sm hover:text-text-white transition-colors">Compliance documents</RouterLink></li>
            <li><RouterLink to="/legal" class="text-text-muted text-sm hover:text-text-white transition-colors">Legal notice</RouterLink></li>
            <li><RouterLink to="/abuse" class="text-text-muted text-sm hover:text-text-white transition-colors">Report abuse</RouterLink></li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-navy-light flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-text-muted text-xs">
          &copy; {{ new Date().getFullYear() }} Eurobase. All rights reserved. European-owned and operated.
        </p>
        <p class="text-text-muted text-xs">
          All layers sourced from EU-owned or EU-hosted providers — zero US CLOUD Act exposure.
        </p>
      </div>
    </div>
  </footer>
</template>
