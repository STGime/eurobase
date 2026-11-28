<script setup lang="ts">
// Report abuse: notice-and-action under the EU Digital Services Act
// (Regulation (EU) 2022/2065). Eurobase is a hosting service (Art. 3(g)(iii)):
// Art. 16 (notice and action), Art. 17 (statement of reasons), Art. 18
// (notifying suspected criminal offences threatening life or safety) and
// Art. 11 / 12 (single points of contact) apply. Not an online platform,
// so the platform-only duties (internal complaint system, out-of-court
// dispute settlement, trusted flaggers) don't.
import { legalStrings as ls } from '@/data/legalStrings'
import { usePageTitle } from '@/composables/usePageTitle'

usePageTitle('Report abuse — Eurobase')
</script>

<template>
  <main class="pt-24 pb-16 bg-paper min-h-screen">
    <article class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 class="text-3xl md:text-4xl font-bold text-ink mb-8 font-heading">Report abuse</h1>

      <div class="bg-amber/10 border border-amber/40 rounded-xl p-6 mb-10">
        <h2 class="text-lg font-bold text-ink mb-3 font-heading">How to report</h2>
        <p class="text-slate text-sm leading-relaxed">
          To report illegal content, or misuse of a project hosted on Eurobase (phishing, malware,
          spam, open proxies, credential harvesting, infringement of your rights), write to
          <a :href="`mailto:${ls.abuseEmail}`" class="text-amber-ink hover:underline font-semibold">{{ ls.abuseEmail }}</a>.
          If you give an email address, we confirm that we received your report.
        </p>
        <p class="text-slate text-sm leading-relaxed mt-3">
          Security vulnerabilities in Eurobase itself go to
          <a :href="`mailto:${ls.securityEmail}`" class="text-amber-ink hover:underline">{{ ls.securityEmail }}</a>
          (see <RouterLink to="/security" class="text-amber-ink hover:underline">Security</RouterLink>).
          Questions about your own personal data go to
          <a :href="`mailto:${ls.dpoEmail}`" class="text-amber-ink hover:underline">{{ ls.dpoEmail }}</a>.
        </p>
      </div>

      <div class="prose-legal space-y-8 text-slate text-sm leading-relaxed">
        <section>
          <h2 class="text-lg font-bold text-ink mb-3 font-heading">What a report should include</h2>
          <p>So that we can act on a report, it should contain:</p>
          <ul class="list-disc pl-5 mt-2 space-y-1.5">
            <li>
              <strong class="text-ink">Where:</strong> the exact location, such as the URL, the project
              subdomain (<code class="text-ink bg-ink/5 px-1 rounded">&lt;project&gt;.eurobase.app</code>), or a storage or function URL.
            </li>
            <li><strong class="text-ink">What:</strong> why you consider the content illegal or abusive, and which law or right it breaks, if you know.</li>
            <li><strong class="text-ink">Evidence:</strong> screenshots, message headers, logs, or other material that shows the problem, and when you saw it.</li>
            <li><strong class="text-ink">Who you are:</strong> your name and email address, so we can confirm receipt and tell you what we decided.</li>
            <li><strong class="text-ink">Good faith:</strong> a statement that you believe, in good faith, that the information in your report is accurate and complete.</li>
          </ul>
          <p class="mt-3">
            You don't need to give your name for reports about child sexual abuse or exploitation. We may
            not be able to act on reports that are missing the location or the reasons.
          </p>
        </section>

        <section>
          <h2 class="text-lg font-bold text-ink mb-3 font-heading">Our abuse policy</h2>
          <p>
            Eurobase hosts backends, databases, files and functions that our customers build and run.
            We don't monitor our customers' content in real time, and we don't have a general obligation
            to do so. Our <a href="https://console.eurobase.app/legal/terms" class="text-amber-ink hover:underline">Terms of Service</a> and <a href="https://console.eurobase.app/legal/aup" class="text-amber-ink hover:underline">Acceptable Use Policy</a>
            forbid using Eurobase for illegal content or activities and for abuse of the platform or of others.
          </p>
          <p class="mt-3">
            When we learn of illegal content or a breach of the terms, through a report or our own
            checks (for example, abuse signals in our logs), we may restrict access to the content, suspend the project, or suspend the
            account.
          </p>
        </section>

        <section>
          <h2 class="text-lg font-bold text-ink mb-3 font-heading">How we handle a report</h2>
          <ol class="list-decimal pl-5 space-y-1.5">
            <li>We confirm receipt to the email address you gave.</li>
            <li>A person reviews every report, quickly and fairly. We don't decide on reports automatically.</li>
            <li>
              Depending on the case, we either:
              <ul class="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong class="text-ink">forward it to the customer responsible</strong> and ask them
                  to fix the problem. We leave out your name and contact details, unless you agree or
                  the case needs them (for example, a copyright claim). If they don't, or if it happens again, we restrict the content or
                  suspend the project; or
                </li>
                <li>
                  <strong class="text-ink">restrict access at once</strong> in clear cases, such as
                  phishing, malware, open proxies, or credential harvesting.
                </li>
              </ul>
            </li>
            <li>
              We tell you what we decided, and what you can do if you disagree: reply to ask us to look
              at it again, complain to the Digital Services Coordinator (in Estonia, the Consumer
              Protection and Technical Regulatory Authority, TTJA), or go to court.
            </li>
            <li>
              When we restrict a customer's content or project, we tell them why, unless the law or
              an authority's order prevents us from doing so. They can reply to ask us to review the
              decision, complain to the Digital Services Coordinator, or go to court.
            </li>
          </ol>
          <p class="mt-3">
            When we learn of anything, from a report or otherwise, that makes us suspect a criminal
            offence threatening a person's life or safety, we promptly inform the police or judicial
            authorities.
          </p>
        </section>

        <section>
          <h2 class="text-lg font-bold text-ink mb-3 font-heading">Authorities and single point of contact</h2>
          <p>
            Our single point of contact under the EU Digital Services Act (Articles 11 and 12) is
            <a :href="`mailto:${ls.abuseEmail}`" class="text-amber-ink hover:underline">{{ ls.abuseEmail }}</a>.
            It is for authorities of EU countries, the European Commission, the European Board for
            Digital Services, and users of our service. We communicate in English. Authorities can
            also write to us in Estonian. Orders from authorities can also be sent to
            {{ ls.legalEntity }}, {{ ls.registeredAddress }}, Estonia
            (see the <RouterLink to="/legal" class="text-amber-ink hover:underline">Legal notice</RouterLink>).
          </p>
        </section>
      </div>
    </article>
  </main>
</template>
