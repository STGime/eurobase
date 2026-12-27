/**
 * FAQ — single source of truth.
 *
 * Two consumers today:
 *   1. `/faq` — the visible FaqPage.vue renders these as an accordion.
 *   2. `index.html` — hand-written FAQPage JSON-LD in the head.
 *
 * (2) is duplicated because index.html is a static file (Vite dev
 * doesn't transform it against our TS modules). If you edit an entry
 * here, mirror it into the JSON-LD blob in index.html — the header
 * comment on that blob points here.
 *
 * Ordering is intentional: sovereignty first (highest-intent SERPs),
 * then Supabase-alternative cluster, then product/pricing/logistics.
 * Reorder only if Search Console analysis says so.
 */

export interface FaqEntry {
  /** Deep-link anchor (kebab-case, appended to /faq#) */
  id: string
  question: string
  /** HTML — inline links/code are OK. Kept short (2-4 sentences) so
   *  the on-page accordion stays skimmable and the schema summary
   *  stays under Google's rich-result guideline. */
  answer: string
  /** Group heading in the on-page render. */
  category:
    | 'Sovereignty & compliance'
    | 'Supabase alternative'
    | 'Product & pricing'
    | 'Getting started'
}

export const faq: FaqEntry[] = [
  // ── Sovereignty & compliance ──────────────────────────────────
  {
    id: 'gdpr-compliant',
    category: 'Sovereignty & compliance',
    question: 'Is Eurobase GDPR-compliant?',
    answer:
      'Yes. GDPR-native by design, not as an add-on. Every project ships one-click DSAR exports (Article 15 + 20), an Article 30 Record-of-Processing auto-generated from your live configuration, a tamper-evident audit log with actor / IP / timestamp, and a per-project sub-processor registry. All data is stored on 100% EU-owned infrastructure (Scaleway, France) — zero US CLOUD Act exposure.',
  },
  {
    id: 'cloud-act',
    category: 'Sovereignty & compliance',
    question: 'What is the CLOUD Act and why does it matter for a US-region deployment?',
    answer:
      'The US CLOUD Act (2018) lets US authorities compel a US-headquartered provider to hand over data anywhere in the world — including data stored in the EU. Picking a US provider\'s "EU region" moves the bytes physically but does not remove the jurisdiction. Microsoft France <a href="/blog/supabase-gdpr-dpa-eu-region" class="text-amber-ink hover:underline">testified under oath to the French Senate</a> in 2025 that they cannot guarantee EU data stays out of that reach. Eurobase removes the exposure by using an Estonian OÜ parent and Scaleway-only infrastructure.',
  },
  {
    id: 'data-location',
    category: 'Sovereignty & compliance',
    question: 'Where is my data stored?',
    answer:
      'Scaleway <code class="text-amber-ink">fr-par</code> (Paris, France). Postgres, S3-compatible object storage, and Deno edge functions all run on Scaleway. No AWS, no GCP, no Azure in the critical path. Every sub-processor in our Record of Processing Activities is EU-headquartered.',
  },
  {
    id: 'dsar-cost',
    category: 'Sovereignty & compliance',
    question: 'How much does a manual DSAR fulfilment cost?',
    answer:
      'Around $1,500 per request per industry surveys — typically 8–12 hours of engineering time exporting CSVs, searching support tools, and stitching application logs. Volume is up 246% in two years. Eurobase replaces the manual workflow with a one-click console export and a SDK call (<code class="text-amber-ink">eb.auth.exportMyData()</code>) that lets end-users self-serve, rate-limited and audited.',
  },
  {
    id: 'legal-entity',
    category: 'Sovereignty & compliance',
    question: 'Who is the contracting legal entity, and does it have any non-EU parent or subsidiary?',
    answer:
      'Contracting entity: <strong>Eurobase OÜ</strong>, Estonian private limited company, registry code 17557586, Ahtri 12, Tallinn 15551. Not VAT-registered under Estonian VAT Act §19 (below the €40k threshold). <strong>No parent company, no subsidiaries, no non-EU entity.</strong> Sole shareholder is the founder. Every sub-processor in the RoPA is EU-headquartered.',
  },
  {
    id: 'not-eurobase-dev',
    category: 'Sovereignty & compliance',
    question: 'Is Eurobase (eurobase.app) related to eurobase.dev?',
    answer:
      'No. Eurobase is the backend-as-a-service at eurobase.app, operated by Eurobase OÜ in Tallinn, Estonia (registry code 17557586). eurobase.dev is a separate service with a similar name, and the two are not affiliated. Our official SDK is the npm package <code class="text-amber-ink">@eurobase/sdk</code>, our CLI is installed from Homebrew (<code class="text-amber-ink">stgime/tap/eurobase</code>), and our MCP server runs at <code class="text-amber-ink">mcp.eurobase.app</code>. The npm package called <code class="text-amber-ink">eurobase</code> is not ours.',
  },
  {
    id: 'dpa',
    category: 'Sovereignty & compliance',
    question: 'Do you provide a signed DPA (Auftragsverarbeitungsvertrag) and an up-to-date sub-processor list?',
    answer:
      'Yes, on every tier — including Free. Our Data Processing Agreement v2 (Art. 28 GDPR) is accepted click-through when you create your account, which is a valid written form under Art. 28(9). The full text, with Eurobase OÜ\'s legal name, registered address and registry code, the technical and organisational measures, and the live sub-processor annex, is always at <a href="https://console.eurobase.app/legal/dpa" class="text-amber-ink hover:underline">console.eurobase.app/legal/dpa</a> — print it or save it as PDF for your records. The always-current list of authorised sub-processors is at <a href="https://console.eurobase.app/legal/sub-processors" class="text-amber-ink hover:underline">console.eurobase.app/legal/sub-processors</a>, and the per-project Article 30 report in the console Compliance tab lists the ones actually engaged by the features you have enabled. A countersigned copy of the DPA on our letterhead, with the sub-processor list attached, is a paid-tier service: available on Pro and above on request, not on Free.',
  },
  {
    id: 'operator-access',
    category: 'Sovereignty & compliance',
    question: 'When can your team access customer data, and can I audit it?',
    answer:
      'Our team is three people, all physically in the EU. Every operator SQL call goes through an authenticated pool that writes to <code class="text-amber-ink">public.data_access_log</code> — every query stamped with actor, source IP, and active Postgres role. You see that table from your own console (Audit tab). We do not process your data content for any purpose other than platform operation. No support-tooling shortcuts that bypass the audit log.',
  },

  // ── Supabase alternative ──────────────────────────────────────
  {
    id: 'supabase-eu-alternative',
    category: 'Supabase alternative',
    question: 'Is there a Supabase alternative in the EU?',
    answer:
      'Yes — Eurobase. Same Postgres foundation, same auth + storage + realtime + edge-functions surface, same SDK shape. The difference is the corporate parent (Estonian OÜ vs Delaware) and the infrastructure floor (Scaleway in France vs AWS). See the <a href="/vs/supabase" class="text-amber-ink hover:underline">full comparison</a>.',
  },
  {
    id: 'supabase-eu-region-gdpr',
    category: 'Supabase alternative',
    question: 'Is a Supabase EU-region deployment enough for GDPR?',
    answer:
      'It gets you physical data residency in the EEA and a standard SCC-based DPA — a competent baseline, but not immunity from the CLOUD Act. Because Supabase Inc. is a Delaware corporation using AWS, US authorities can compel data access even for EU-region deployments. <a href="/blog/supabase-gdpr-dpa-eu-region" class="text-amber-ink hover:underline">Read the full post →</a>',
  },
  {
    id: 'supabase-gdpr-compliant',
    category: 'Supabase alternative',
    question: 'Is Supabase GDPR compliant?',
    answer:
      'Yes in the ordinary sense — Supabase ships a signed DPA, Standard Contractual Clauses, EU regions (Frankfurt, Ireland), and a published sub-processor list. That closes the ticket for most SaaS deployments. The DPO-level caveat is jurisdictional: Supabase Inc. is a Delaware corporation, so US authorities can compel disclosure under the CLOUD Act even for EU-region projects — a DPA is a contract and cannot override that statute. See the <a href="/vs/supabase-gdpr" class="text-amber-ink hover:underline">DPO-eye analysis</a> for what a Supabase deployment covers under Articles 28/30/32 and where an EU-native alternative fits.',
  },
  {
    id: 'supabase-dpa',
    category: 'Supabase alternative',
    question: 'Does Supabase have a DPA?',
    answer:
      'Yes. Supabase Inc. publishes a GDPR Data Processing Addendum with Standard Contractual Clauses (Module 2 controller-to-processor, 2021 SCCs). Available via the Supabase dashboard for paid plans and on request otherwise; click-to-accept for standard terms, negotiated for Enterprise. Post-Schrems II, SCCs alone are not sufficient where the recipient country\'s law permits compelled disclosure. See <a href="/vs/supabase-dpa" class="text-amber-ink hover:underline">the DPA anatomy</a> for the sub-processor list, the Article 28 vs 30 distinction, and how the Eurobase DPA (Estonian law, no SCCs required) compares.',
  },
  {
    id: 'migrate-from-supabase',
    category: 'Supabase alternative',
    question: 'How do I migrate from Supabase to Eurobase?',
    answer:
      'Use the CLI: <code class="text-amber-ink">eurobase import supabase assess</code> for a read-only report against your existing project, then <code class="text-amber-ink">eurobase import supabase schema | data | storage | functions</code> to move each surface. Auth-user import is next. Reads your Supabase project directly and emits an executable plan; no rewrites on your app code.',
  },
  {
    id: 'supabase-js-compat',
    category: 'Supabase alternative',
    question: 'My app is built on the supabase-js client. Do I have to rewrite my client layer?',
    answer:
      'The honest picture on three levels. (1) <strong>Shape-parity</strong>: <code class="text-amber-ink">@eurobase/sdk</code> mirrors <code class="text-amber-ink">@supabase/supabase-js</code> deliberately — same <code class="text-amber-ink">.from(table).select().eq()</code> chain, same <code class="text-amber-ink">.channel(name).on(\'postgres_changes\', …)</code> subscribe shape, same auth methods. In practice this is search-replace on imports + package name, not a rewrite of query call sites. (2) <strong>Drop-in <code class="text-amber-ink">supabase-js</code> wire-compat</strong> (same package name, no code change at all) is on the roadmap as a shim package — it removes the "young company" objection entirely. If this would move you off the fence, tell us — customer signal drives the priority. (3) <strong>Zero-SDK escape hatch on Team tier</strong>: a direct Postgres <code class="text-amber-ink">DATABASE_URL</code> means Payload, Prisma, Drizzle, or any Postgres client works without any Eurobase-specific code — the reversibility guarantee then covers your app code too, not just your data.',
  },
  {
    id: 'why-not-firebase',
    category: 'Supabase alternative',
    question: 'How is Eurobase different from Firebase?',
    answer:
      'Firebase uses Firestore (proprietary NoSQL) on Google Cloud. Eurobase uses PostgreSQL (standard SQL) on Scaleway. No vendor lock-in, no proprietary query language, no Google-owned processor. <a href="/vs/firebase" class="text-amber-ink hover:underline">Full Firebase comparison →</a>',
  },

  // ── Product & pricing ─────────────────────────────────────────
  {
    id: 'features',
    category: 'Product & pricing',
    question: 'What features does Eurobase include?',
    answer:
      'Auth (6 methods: email/password, magic link, phone SMS OTP on Pro and above, 5 OAuth providers), managed PostgreSQL 16 with Row-Level Security, S3-compatible object storage, WebSocket realtime with row-filter, Deno edge functions, AES-256 vault, cron scheduler, webhooks with HMAC signing + retries, MCP server, and a 50+ command CLI. Compliance (DSAR export, RoPA, audit log) is built into every project.',
  },
  {
    id: 'pricing',
    category: 'Product & pricing',
    question: 'How much does Eurobase cost?',
    answer:
      'Free for personal projects, learning, and development — non-commercial use only (5,000 monthly active users, 500 MB database, 512 MB storage, 2 GB bandwidth, up to 50 realtime connections, 2 projects per account — or 10 while you also have a paid project). €25/mo per project on Pro for commercial use (100,000 MAU, 5 GB database, 50 GB storage, 100 GB bandwidth, up to 10,000 realtime connections, BYO SMTP, quota alerts, never pauses; no limit on the number of Pro projects). Pro+ is €59/mo per project with a dedicated Postgres (2 vCPU / 2 GB RAM), a direct database URL and self-serve extensions. A Team tier with dedicated Postgres per project is €149/mo per project, or €199/mo with high availability (coming soon).',
  },
  {
    id: 'dedicated-postgres',
    category: 'Product & pricing',
    question: 'Can I get my own dedicated Postgres database on Eurobase?',
    answer:
      'Yes, on two plans. Pro+ (€59/mo per project) runs your project on its own Postgres instance (2 vCPU / 2 GB RAM, France) with a direct <code class="text-amber-ink">DATABASE_URL</code> for Prisma, Drizzle, Payload, Directus and psql, daily backups, on-demand snapshots and self-serve extensions from a supported list. Team (€149/mo per project, invite-only today) has a larger instance (2 vCPU / 4 GB RAM), SSO and organisations, with a high-availability option at €199/mo coming soon. Free and Pro projects share a Postgres cluster.',
  },
  {
    id: 'free-tier-noncommercial',
    category: 'Product & pricing',
    question: 'What counts as "non-commercial" on the Free tier?',
    answer:
      'Personal projects, learning, coursework, homelab experiments, open-source side projects, and development / staging environments — all fine on Free. Commercial use includes: production apps with paying users, revenue-generating side businesses, client / agency work, and internal tools of a commercial entity — those need Pro or higher. If we spot commercial use on a Free project, we\'ll email the account owner and give 14 days to upgrade before restricting the project. No surprises; we\'ll always tell you first.',
  },
  {
    id: 'free-tier-pause',
    category: 'Product & pricing',
    question: 'Do Free-tier projects really pause, and what counts as activity?',
    answer:
      'After 30 days without a request, yes. Activity means a request to your project\'s own endpoint, <code class="text-amber-ink">&lt;slug&gt;.eurobase.app</code> — anything the SDK, REST API, realtime or an edge-function call sends. Scheduled cron jobs running inside the project and console / CLI actions on the platform API do <strong>not</strong> count. Nothing is deleted or archived when a project pauses: the database keeps running, your data stays exactly where it is, and cron jobs keep firing. The only effect is that the first request after a pause takes about 30 seconds while the project flips back to active; every request after that is instant. Pro projects never pause.',
  },
  {
    id: 'project-export',
    category: 'Product & pricing',
    question: 'How do I script a full export or nightly backup of a project?',
    answer:
      'Use the compliance export, which works on every tier including Free. Create a Personal Access Token in the console (Account → Personal Access Tokens; it starts with <code class="text-amber-ink">eb_pat_</code>) and call <code class="text-amber-ink">POST /platform/projects/{id}/compliance/export</code> on <code class="text-amber-ink">api.eurobase.app</code> with <code class="text-amber-ink">Authorization: Bearer &lt;token&gt;</code> and a body of <code class="text-amber-ink">{"format":"json"}</code> or <code class="text-amber-ink">"csv"</code>. The project\'s public / anon key cannot call it — it is a platform endpoint, and the token must belong to an admin of the project. The call returns an export id; poll <code class="text-amber-ink">GET …/compliance/exports/{exportId}</code> until <code class="text-amber-ink">status</code> is <code class="text-amber-ink">completed</code>, then fetch <code class="text-amber-ink">download_url</code> (a presigned link valid for one hour). The ZIP holds every table in your project\'s schema (up to 100,000 rows per table), including the auth <code class="text-amber-ink">users</code> table, plus the project audit log (latest 10,000 entries) and a metadata file, and is kept for 7 days. Uploaded files in storage are not in the archive — pull those through the storage API. Limit: one full export per project per hour, so a nightly job is fine. Every export is written to the audit log. On Free the export is API-only; the one-click button in the console Compliance tab is Pro and above.',
  },
  {
    id: 'auth-methods',
    category: 'Product & pricing',
    question: 'Which authentication methods are supported?',
    answer:
      'Email/password, magic-link email, phone SMS OTP, and five OAuth providers (Google, GitHub, LinkedIn, Apple, Microsoft). SAML is on the roadmap for the Team tier. Email/password, magic link and OAuth are on every tier; phone SMS needs Pro or above, because every message has a cost.',
  },
  {
    id: 'auth-email-limits',
    category: 'Product & pricing',
    question: 'What are the limits for auth emails (verification, password reset, magic link) on Pro?',
    answer:
      '<strong>No throughput cap from our side</strong> when you use BYO SMTP. Verification, password-reset, and magic-link emails all route through the same dispatcher: if a verified custom SMTP sender is configured on your project, the send goes through your provider and skips our platform sender entirely — your provider\'s limits apply, not ours. Without BYO SMTP, sends go through our platform TEM; there\'s no hourly project cap enforced today (a Pro upgrade is the right shape for any real production volume). Rate-limits page in the console shows what applies.',
  },
  {
    id: 'auth-email-volume',
    category: 'Product & pricing',
    question: 'Can I send verification or password-reset emails to thousands of users at once?',
    answer:
      '<strong>Yes — no recipient-count limit.</strong> Distributed real users each come from their own IP, so the two anti-abuse throttles that <em>do</em> apply don\'t bite a real user base: signup/signin is capped per-IP (up to 30 per 5 minutes on Pro), and token verifications are capped per-IP (up to 150 per 5 minutes on Pro). Password-reset volume itself is unbounded from our side. Pair Pro with BYO SMTP (SendGrid, Postmark, Amazon SES, Scaleway TEM) and your provider is the only ceiling.',
  },
  {
    id: 'auth-email-templates',
    category: 'Product & pricing',
    question: 'Can I fully customize verification, password-reset, and magic-link emails?',
    answer:
      '<strong>Yes on Pro and above</strong> — subject line and HTML body are independently customizable per template type (<code class="text-amber-ink">verification</code>, <code class="text-amber-ink">password_reset</code>, <code class="text-amber-ink">magic_link</code>). Templates are picked up automatically on every send with no code change. Free tier uses the default templates.',
  },
  {
    id: 'backups',
    category: 'Product & pricing',
    question: 'Are automatic backups included?',
    answer:
      'Free and Pro projects share a pooled Postgres cluster (Scaleway Managed Database, France) with cluster-level snapshots (daily, 7-day retention). Restores go through support. <strong>Per-project restore-from-backup and on-demand snapshots come with Pro+ and Team</strong>, which run on a dedicated Postgres. Team gets dedicated Postgres per project with daily scheduled backups (7-day retention) plus customer-triggered on-demand snapshots (take one before a risky migration, tag it, restore it later), and 1 self-service restore per calendar month included (from either source — either counts against the same cap). On every tier you can pull all your data out yourself at any time: the <a href="/faq#project-export" class="text-amber-ink hover:underline">compliance export</a> gives you every table as JSON or CSV in a ZIP, and <code class="text-amber-ink">eurobase db dump</code> prints the schema. Pro+ and Team projects also get a direct <code class="text-amber-ink">DATABASE_URL</code> for a real <code class="text-amber-ink">pg_dump</code>. That reversibility is the first-line guarantee independent of us.',
  },
  {
    id: 'overage-pricing',
    category: 'Product & pricing',
    question: 'What happens if I exceed the Pro-tier storage or bandwidth caps?',
    answer:
      'No overnight blackout — that is a business-risk pattern paying customers can\'t manage. Today the storage, bandwidth, database-size and monthly-active-user numbers of each plan are not hard limits: nothing is blocked or switched off when a project goes over them. On Pro and above the project owner gets an email at 80%, 90% and 100% of each quota, and we get in touch if a project stays well above its plan, so you can move it to a larger plan or optimise. We do <strong>not</strong> meter per-GB overage — no surprise line items.',
  },
  {
    id: 'realtime-connections',
    category: 'Product & pricing',
    question: 'How is the "10,000 realtime connections" cap counted?',
    answer:
      'Active concurrent WebSocket connections. No hard limit on messages/second or connection duration today, but soft fair-use at ~100 msg/s per connection and ~1M msg/s per project — raiseable on request. Practical connection duration is bounded by TCP keepalive + our load-balancer idle timeout (600 s).',
  },
  {
    id: 'byo-storage',
    category: 'Product & pricing',
    question: 'Can I point Eurobase at my own S3 bucket (BYO storage)?',
    answer:
      'Not today. BYO S3 is on the Team-tier roadmap — it needs per-tenant credentials + audit-path rewiring. No firm date yet. In the meantime, our object storage runs on Scaleway (Paris, France) with the same sovereignty guarantees as the rest of the platform.',
  },
  {
    id: 'sla',
    category: 'Product & pricing',
    question: 'What SLA do you commit to per tier?',
    answer:
      'Free: no commitment. Pro: 99.5% monthly availability and priority email support (no fixed response time yet) — see the <a href="https://console.eurobase.app/legal/sla" class="text-amber-ink hover:underline">SLA</a>. Team is in closed beta and covered by best-effort support until it reaches general availability. No automatic downtime credits today — an honest reflection of our size.',
  },
  {
    id: 'continuity',
    category: 'Product & pricing',
    question: 'What happens to my data — and my app code — if Eurobase ceases operations?',
    answer:
      '<strong>Data reversibility (four lines of defence).</strong> (1) <em>Standard formats</em>: Postgres + S3-compatible = migration to any host (Scaleway direct, OVH, Aiven, self-hosted) is documented, not a rewrite. (2) <em>Project export</em>: <a href="/faq#project-export" class="text-amber-ink hover:underline">the compliance export</a> gives you the schema as SQL and every table as JSON or CSV in one ZIP, through the API on every plan. Tables over 100,000 rows are cut off and flagged in the export. Stored files are listed but not included, so you download those through the storage API; password hashes and vault secrets are left out. Pro+ and Team also get a direct <code class="text-amber-ink">DATABASE_URL</code> for a full <code class="text-amber-ink">pg_dump</code>. (3) <em>Source is public today</em>: platform code lives on <a href="https://github.com/STGime/euroback" target="_blank" rel="noopener noreferrer" class="text-amber-ink hover:underline">github.com/STGime/euroback</a> under BUSL-1.1, with an Additional Use Grant that permits self-hosting for your own apps and internal tools; each commit auto-converts to Apache 2.0 four years after it lands. SDK + MCP server are MIT. What is not shipped yet is a supported self-host distribution — no packaged installer or reference Terraform — so \'self-host as a real Plan B\' is a source-available-now / supported-later story, not a today story. (4) On shutdown: 90-day notice + 90 additional days of read-only service to finalise export.<br><br><strong>App-code reversibility — the point our earlier answer missed.</strong> Data reversibility does not cover the client layer if your app is bound to a proprietary SDK. Two mitigations: (a) <code class="text-amber-ink">@eurobase/sdk</code> is shape-parity with <code class="text-amber-ink">supabase-js</code>, so migrating away is search-replace on imports, not query-site rewrites (see the <a href="#supabase-js-compat" class="text-amber-ink hover:underline">SDK compatibility FAQ</a>). (b) On <strong>Team tier</strong>, the direct <code class="text-amber-ink">DATABASE_URL</code> means your app can talk to Postgres with Payload / Prisma / Drizzle / <code class="text-amber-ink">psql</code> — no Eurobase code in the client at all — so migration is a hostname change. That is the strongest reversibility guarantee we ship today.',
  },
  {
    id: 'team-size-funding',
    category: 'Product & pricing',
    question: 'How big is the Eurobase team, and how are you funded?',
    answer:
      'Core team: founder + two long-term freelancers, all EU-based. Bootstrapped, with EU-Sovereign-Cloud grant applications in flight and preliminary angel conversations. We are honest about being in the 6-12 month "can it survive" window. The way to size that risk is not our reassurances — it is the reversibility guarantee (Postgres dump + standard S3 + source public on GitHub under BUSL, auto-Apache 2.0 after four years). If we sink, you take your project export (or a <code class="text-amber-ink">pg_dump</code> on Pro+ and Team) and your storage files to Scaleway direct or any other Postgres host.',
  },

  // ── Getting started ───────────────────────────────────────────
  {
    id: 'closed-beta',
    category: 'Getting started',
    question: 'Is Eurobase in production or still in beta?',
    answer:
      'In production and open to everyone. Signup is open at <a href="https://console.eurobase.app" class="text-amber-ink hover:underline">console.eurobase.app</a>, with paid Pro live since August 2026. The platform surface — auth, DB, storage, realtime, functions, vault, cron, webhooks, MCP, CLI, compliance — is built and running. The Team tier remains invite-only for now (email <a href="mailto:contact@eurobase.app" class="text-amber-ink hover:underline">contact@eurobase.app</a>).',
  },
  {
    id: 'signup',
    category: 'Getting started',
    question: 'How do I sign up?',
    answer:
      'Instant signup at <a href="https://console.eurobase.app" class="text-amber-ink hover:underline">console.eurobase.app</a> — no credit card required for Free, €25/mo per project for Pro, €59/mo per project for Pro+ with a dedicated Postgres. The Team tier is invite-only for now.',
  },
  {
    id: 'sdk-languages',
    category: 'Getting started',
    question: 'Which languages / frameworks does the SDK support?',
    answer:
      'The primary SDK is JavaScript/TypeScript (works in browsers, Node, Deno, Bun, edge runtimes). REST + Postgres wire-protocol access means any language with an HTTP or Postgres client works. A dedicated Go SDK ships alongside the CLI for CI use.',
  },
  {
    id: 'mcp-support',
    category: 'Getting started',
    question: 'Does Eurobase support AI IDEs like Claude Code or Cursor?',
    answer:
      'Yes — first-class support via a hosted MCP server. Claude Code, Codex, Cursor, and Windsurf can list tables, run SQL, manage the vault, and invoke functions directly against your project. Setup is one JSON snippet per IDE. <a href="/blog/eurobase-mcp-server-ai-native-sovereign-backend" class="text-amber-ink hover:underline">Read the MCP post →</a>',
  },
  {
    id: 'rls-insert-returning',
    category: 'Getting started',
    question: 'Why does my SDK insert fail with "row-level security policy denied this operation" even with WITH CHECK (true)?',
    answer:
      'This is a Postgres RLS gotcha, not a gateway bug. The SDK executes every insert as <code class="text-amber-ink">INSERT ... RETURNING *</code> so it can return the created row. On <code class="text-amber-ink">RETURNING</code>, Postgres applies RLS <strong>twice</strong>: the INSERT policy\'s <code class="text-amber-ink">WITH CHECK</code> when writing, then the SELECT policy\'s <code class="text-amber-ink">USING</code> when reading the row back. If you have an INSERT policy but no matching SELECT policy, the write rolls back with the same error text as a real INSERT failure — misleading, which is why <code class="text-amber-ink">WITH CHECK (true)</code> did not help. Fix: add a matching SELECT policy, usually with the same predicate. If your INSERT is <code class="text-amber-ink">WITH CHECK (user_id = auth_uid())</code>, add <code class="text-amber-ink">FOR SELECT USING (user_id = auth_uid())</code>. The Table Editor works because it goes through the elevated <code class="text-amber-ink">is_service_role()</code> branch, so tenant RLS does not apply there. Full guide: <a href="https://console.eurobase.app/docs/rls" class="text-amber-ink hover:underline">console.eurobase.app/docs/rls</a>.',
  },
  {
    id: 'is-service-role-42883',
    category: 'Getting started',
    question: 'Why does is_service_role() fail with "function does not exist" (42883) in an edge function but work in the SQL editor?',
    answer:
      'Each way into your database has its own search path. Edge function SQL (<code class="text-amber-ink">ctx.db.sql</code>), SDK SQL, scheduled jobs and migrations look up names in your project schema (and <code class="text-amber-ink">ext_pgcrypto</code>) only; the data API, RPC and the SQL editor also search <code class="text-amber-ink">public</code>. <code class="text-amber-ink">auth_uid()</code>, <code class="text-amber-ink">auth_email()</code> and <code class="text-amber-ink">auth_role()</code> live in your project schema and work everywhere, but <code class="text-amber-ink">is_service_role()</code> and <code class="text-amber-ink">current_end_user_id()</code> live in <code class="text-amber-ink">public</code>. Write them qualified, <code class="text-amber-ink">public.is_service_role()</code>, also inside function bodies, which resolve names with the caller\'s search path. The table per path: <a href="https://console.eurobase.app/docs/database#how-sql-runs" class="text-amber-ink hover:underline">How your SQL runs</a>.',
  },
  {
    id: 'test-concurrency',
    category: 'Getting started',
    question: 'How do I test concurrent transactions and lock waits?',
    answer:
      'A transaction can\'t stay open across requests on Eurobase, and <code class="text-amber-ink">pg_sleep()</code> isn\'t available, so for step-by-step lock tests use a local PostgreSQL 16 (the same version) with two <code class="text-amber-ink">psql</code> sessions. On Eurobase, test the outcome under real concurrency: send many parallel requests (for example 20 RPC calls on the same row) and check that your invariants hold. <code class="text-amber-ink">FOR UPDATE NOWAIT</code> and <code class="text-amber-ink">SKIP LOCKED</code> make contention show up immediately. A lock wait counts towards the time limit of the path it runs on; see <a href="https://console.eurobase.app/docs/database#how-sql-runs" class="text-amber-ink hover:underline">How your SQL runs</a>.',
  },
  {
    id: 'staging-branching',
    category: 'Getting started',
    question: 'Is there staging, database branching or point-in-time recovery?',
    answer:
      'Not on Free or Pro: there is no branching or cloning of a project, and no point-in-time recovery. For staging, keep your schema as migration files and apply them to a second project with <code class="text-amber-ink">eurobase migrations up</code> (<a href="https://console.eurobase.app/docs/migrations" class="text-amber-ink hover:underline">Migrations</a>); it gets your structure without your users or data. Before a big change, take a <a href="/faq#project-export" class="text-amber-ink hover:underline">full-project export</a>: one consistent snapshot of your schema and data. For what we back up, see <a href="/faq#backups" class="text-amber-ink hover:underline">automatic backups</a>.',
  },
  {
    id: 'pgcrypto',
    category: 'Getting started',
    question: 'Can I use pgcrypto?',
    answer:
      'Yes, on every Free and Pro project and on every path: SQL editor, migrations, data API and RPC, SDK SQL, edge functions and scheduled jobs. Call its functions by their plain name, for example <code class="text-amber-ink">digest()</code>, <code class="text-amber-ink">hmac()</code>, <code class="text-amber-ink">gen_random_bytes()</code>, <code class="text-amber-ink">crypt()</code> with <code class="text-amber-ink">gen_salt(\'bf\', 10)</code>, or <code class="text-amber-ink">pgp_sym_encrypt()</code>. If you qualify a call, write <code class="text-amber-ink">ext_pgcrypto.digest(…)</code>. <code class="text-amber-ink">gen_random_uuid()</code> and <code class="text-amber-ink">sha256()</code> are built into PostgreSQL and need nothing. Details: <a href="https://console.eurobase.app/docs/database#extensions" class="text-amber-ink hover:underline">Postgres extensions</a>.',
  },
]

/** Ordered category list for the on-page render — matches the order
 *  of first appearance in the `faq` array so a reorder there flows
 *  through automatically. */
export const faqCategoryOrder: FaqEntry['category'][] = [
  'Sovereignty & compliance',
  'Supabase alternative',
  'Product & pricing',
  'Getting started',
]
