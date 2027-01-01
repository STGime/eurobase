<script setup lang="ts">
import { computed, watchEffect, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { blog } from '@/data/content'
import VideoEmbed from '@/components/ui/VideoEmbed.vue'

const route = useRoute()
const post = computed(() => blog.posts.find(p => p.slug === route.params.slug))

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

// ── SEO: per-post head management ────────────────────────────────────────────
// No @unhead / @vueuse/head installed, so we drive document.head directly.
// Why we bother: without this, every /blog/* route inherits index.html's
// homepage <title> and <meta description> verbatim, so Google indexes every
// post under the same title. With this, each post advertises its own title,
// excerpt, canonical URL, OG/Twitter image, and Article JSON-LD — visible to
// link previews (Slack/X/LinkedIn), to Google's structured-data crawl, and
// to RSS-shaped consumers.
//
// We snapshot the original values of every tag we touch on mount and restore
// them on unmount, so SPA navigation away from a post leaves the rest of the
// site exactly as it was. The JSON-LD <script> is a one we own, so we just
// create / remove it.

const SITE_ORIGIN = 'https://eurobase.app'

function findOrCreateMeta(attr: 'name' | 'property', key: string): HTMLMetaElement {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  return el
}

function findOrCreateLink(rel: string): HTMLLinkElement {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  return el
}

// Saved on the first watchEffect run so we can restore on unmount.
let saved: Record<string, string | null> | null = null
let jsonLdEl: HTMLScriptElement | null = null

watchEffect(() => {
  const p = post.value
  if (!p) return

  const url = `${SITE_ORIGIN}/blog/${p.slug}`
  // Fallback: use the branded /og-image-2027.png (1200×630, the site's canonical
  // share card). Prior fallback was blog-beta-testers.png as a workaround
  // when og-image.png did not yet exist in public/ — that gap was closed
  // when the real branded card shipped.
  const image = p.image ? `${SITE_ORIGIN}${p.image}` : `${SITE_ORIGIN}/og-image-2027.png`
  const title = `${p.title} | Eurobase Blog`
  const description = p.excerpt

  const tags: Array<[string, 'name' | 'property', string]> = [
    [description, 'name', 'description'],
    [title, 'property', 'og:title'],
    [description, 'property', 'og:description'],
    [url, 'property', 'og:url'],
    ['article', 'property', 'og:type'],
    [image, 'property', 'og:image'],
    [p.date, 'property', 'article:published_time'],
    [p.author, 'property', 'article:author'],
    [title, 'name', 'twitter:title'],
    [description, 'name', 'twitter:description'],
    [image, 'name', 'twitter:image'],
  ]

  if (!saved) {
    saved = { title: document.title }
    for (const [, attr, key] of tags) {
      const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
      saved[`${attr}:${key}`] = el ? el.getAttribute('content') : null
    }
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    saved['link:canonical'] = canonical ? canonical.getAttribute('href') : null
  }

  document.title = title
  for (const [value, attr, key] of tags) {
    findOrCreateMeta(attr, key).setAttribute('content', value)
  }
  findOrCreateLink('canonical').setAttribute('href', url)

  // Article structured data — gives Google a rich-result-eligible card.
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.excerpt,
    image,
    datePublished: p.date,
    dateModified: p.date,
    author: { '@type': 'Person', name: p.author },
    publisher: {
      '@type': 'Organization',
      name: 'Eurobase',
      logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/eurobase-logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  }
  if (!jsonLdEl) {
    jsonLdEl = document.createElement('script')
    jsonLdEl.setAttribute('type', 'application/ld+json')
    jsonLdEl.setAttribute('data-blog-post', 'true')
    document.head.appendChild(jsonLdEl)
  }
  jsonLdEl.textContent = JSON.stringify(ld)
})

onBeforeUnmount(() => {
  if (saved) {
    document.title = saved.title ?? ''
    // restore each meta tag's content, or remove tags we created
    const snapshot = saved
    document.head.querySelectorAll<HTMLMetaElement>('meta').forEach((el) => {
      const key = el.getAttribute('property') ? `property:${el.getAttribute('property')}` : `name:${el.getAttribute('name')}`
      if (!(key in snapshot)) return
      const original = snapshot[key]
      if (original == null) el.remove()
      else el.setAttribute('content', original)
    })
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) {
      const originalHref = snapshot['link:canonical']
      if (originalHref == null) canonical.remove()
      else canonical.setAttribute('href', originalHref)
    }
    saved = null
  }
  if (jsonLdEl) {
    jsonLdEl.remove()
    jsonLdEl = null
  }
})

function renderTable(block: string): string {
  const rows = block.trim().split('\n').filter(r => !r.match(/^\|[\s-:|]+\|$/))
  if (rows.length < 1) return block
  const parse = (row: string) => row.split('|').slice(1, -1).map(c => c.trim())
  const headers = parse(rows[0]!)
  const body = rows.slice(1).map(parse)
  return `<div class="overflow-x-auto my-6"><table class="w-full text-sm border-collapse">
    <thead><tr>${headers.map(h => `<th class="text-left text-ink font-semibold px-4 py-3 border-b border-line bg-line/40">${h}</th>`).join('')}</tr></thead>
    <tbody>${body.map((row, i) => `<tr class="${i % 2 ? 'bg-line/30' : ''}">${row.map(c => `<td class="px-4 py-2.5 text-slate border-b border-line">${c}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function renderMarkdown(md: string): string {
  // Fenced code blocks first: take them out (HTML-escaped, untouched by
  // the inline rules below) and put them back at the end.
  const codeBlocks: string[] = []
  md = md.replace(/^```[\w-]*\n([\s\S]*?)^```$/gm, (_m, code: string) => {
    codeBlocks.push(
      `<pre class="bg-ink text-mist text-[0.85em] leading-relaxed rounded-lg p-4 my-5 overflow-x-auto"><code>${escapeHtml(code.replace(/\n$/, ''))}</code></pre>`,
    )
    return `<div data-code-block="${codeBlocks.length - 1}"></div>`
  })
  // Handle tables first
  md = md.replace(/((?:^\|.+\|$\n?)+)/gm, (match) => {
    if (match.includes('|---') || match.includes('| ---')) return renderTable(match)
    return match
  })
  return md
    // Headings first — `### ` must come before `## ` or the latter's regex would eat it.
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-semibold text-ink mt-6 mb-3 font-heading">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold text-ink mt-10 mb-4 font-heading">$1</h2>')
    // Order matters here: code → bold → italic. Code first turns `eb_sk_*` etc. into <code>…</code>,
    // so the italic rule's `<`-exclusion actually protects those literal asterisks from pairing
    // across emitted tags. If italic ran first it would see the raw backtick tokens and pair the
    // `*` inside `eb_sk_*` and `eb_pk_*` into one spurious ~140-char <em>.
    //
    // The code rule also excludes `\n` — `[^\`\n]` — to stop the pattern from matching across a
    // triple-backtick fence and collapsing an entire fenced block into a single inline <code> chip
    // (that had shipped to main via #25 and mangled two existing posts; fold-in fix here).
    .replace(/`([^`\n]+)`/g, '<code class="text-amber-ink bg-line/40 px-1 rounded text-[0.9em]">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-ink">$1</strong>')
    // Italic — single `*` NOT adjacent to another `*` and not spanning `<` (would swallow emitted
    // tags) or `\n` (kept single-line to match GFM). `<`-exclusion + running after code is what
    // keeps the two rules from interfering.
    .replace(/(^|[^*])\*([^\s*\n<][^*\n<]*?[^\s*\n<])\*(?!\*)/g, '$1<em class="italic">$2</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-amber-ink hover:underline">$1</a>')
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-amber pl-4 my-5 text-ink italic">$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li class="flex items-start gap-2 text-slate text-sm"><span class="text-amber-ink mt-1 text-xs">&#9656;</span><span>$1</span></li>')
    .replace(/((?:<li[^]*?<\/li>\n?)+)/g, '<ul class="space-y-2 my-4">$1</ul>')
    // Paragraph wrap. Lines starting with an INLINE tag (<strong>, <em>, <a>, <code>) still need a
    // <p> wrapper — the previous version bailed out on any leading `<`, so bold-first paragraphs
    // rendered unstyled. Now: skip only block-level tags (h1-h6, ul, ol, li, table, div, p).
    .replace(/(?:^|\n)(?!<(?:h[1-6]|ul|ol|li|table|thead|tbody|tr|td|th|div|p|blockquote)\b)((?:.(?!\n\n))+.)/g, (match) => {
      const trimmed = match.trim()
      if (/^<(?:h[1-6]|ul|ol|li|table|thead|tbody|tr|td|th|div|p|blockquote)\b/.test(trimmed)) return match
      return `\n<p class="text-slate leading-relaxed mb-4">${trimmed}</p>`
    })
    .replace(/<div data-code-block="(\d+)"><\/div>/g, (_m, i: string) => codeBlocks[Number(i)] ?? '')
}
</script>

<template>
  <main class="pt-24 pb-16 bg-paper min-h-screen">
    <article v-if="post" class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-8">
        <RouterLink to="/#blog" class="text-amber-ink text-sm hover:underline mb-4 inline-block">&larr; Back to blog</RouterLink>
        <h1 class="text-3xl md:text-4xl font-bold text-ink mb-4 font-heading leading-tight">
          {{ post.title }}
        </h1>
        <div class="flex items-center gap-4 text-slate text-sm">
          <span>{{ post.author }}</span>
          <span>·</span>
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <span>·</span>
          <span>{{ post.readTime }}</span>
        </div>
      </div>

      <VideoEmbed
        v-if="post.youtubeId"
        :youtube-id="post.youtubeId"
        :title="post.title"
        :poster="post.image ?? '/og-image-2027.png'"
        class="mb-8"
      />
      <img v-else-if="post.image" :src="post.image" :alt="post.title" class="w-full rounded-lg mb-8" />

      <div class="prose-eurobase" v-html="renderMarkdown(post.content)" />

      <div v-if="post.references.length" class="mt-12 pt-8 border-t border-line">
        <h3 class="text-ink font-bold text-lg font-heading mb-4">References</h3>
        <ol class="space-y-2">
          <li v-for="(ref, i) in post.references" :key="i" class="text-sm text-slate">
            <span class="text-slate mr-1">[{{ i + 1 }}]</span>
            <a :href="ref.url" target="_blank" rel="noopener noreferrer" class="text-amber-ink hover:underline">
              {{ ref.label }}
            </a>
          </li>
        </ol>
      </div>
    </article>

    <div v-else class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-24">
      <h1 class="text-2xl font-bold text-ink mb-4">Post not found</h1>
      <RouterLink to="/#blog" class="text-amber-ink hover:underline">Back to blog</RouterLink>
    </div>
  </main>
</template>
