# GEO analysis: Abdul Rehman, HSE Officer site

Date: 12 Dec 2026. Audited from local files. The live copy is a Claude artifact behind sign-in, and the site has no public domain yet.

## 1. GEO readiness score

**Before (static HTML version): 41/100. After (Astro version): 74/100.**

This is a checklist score from the seo-geo skill. It is not a prediction of how often AI tools will cite the site.

| Category (weight) | Before | After | Notes |
|---|---|---|---|
| Citability (25) | 12 | 19 | Each post now starts with a one-line definition and uses question headings. Facts are attributed by name (NIOSH, OSHA, NEBOSH, ISO). |
| Structure (20) | 11 | 17 | Correct H1 > H2 order. Tables replace bold "Label:" lists. Steps are numbered lists. |
| Multi-modal (15) | 8 | 11 | Cover and inline photos with alt text and credits. No video or diagrams yet. |
| Authority (20) | 7 | 13 | Author box with credentials and published dates. Source lists were removed from the pages at the owner's request (still kept in each post's frontmatter). No sameAs profiles yet. |
| Technical (20) | 3 | 14 | All text is now static HTML. Each post has its own URL. robots.txt added. Canonical URLs and sitemap work once a domain is set. |

## 2. Platform readiness

Not measured with a tool (no DataForSEO or SE Ranking access). In general terms:

- **Google AI Overviews / AI Mode:** possible once the site is on a public domain, indexed and ranking. Nothing GEO-specific is needed beyond normal SEO.
- **ChatGPT search / Perplexity / Claude search:** robots.txt allows OAI-SearchBot, PerplexityBot and Claude-SearchBot. Pages render without JavaScript, so these crawlers can read them.

## 3. Search and entity grounding check

**Not run.** The site has no public URL, so search engines and assistants cannot find it yet. Run 5–6 queries about 30 days after launch: 2 about the name ("Abdul Rehman HSE officer Burewala"), 2 about the category ("HSE officer Burewala", "safety officer Punjab NEBOSH") and 2 about topics ("ISO 45001 2026 draft changes", "NEBOSH IG2 assessment duration").

## 4. AI crawler access

robots.txt: `User-agent: * / Allow: /`.

| Crawler | What it controls | Status |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed |
| OAI-SearchBot | Citations in ChatGPT search | Allowed |
| Claude-SearchBot | Citations in Claude search | Allowed |
| PerplexityBot | Perplexity search | Allowed |
| Applebot | Siri, Spotlight, Safari search | Allowed |
| GPTBot | OpenAI model training only | Allowed (block in robots.txt.ts if Abdul prefers) |
| ClaudeBot | Anthropic model training only | Allowed (same) |
| Google-Extended | Gemini training and grounding only | Allowed (same) |
| CCBot | Common Crawl training data | Allowed (same) |
| Applebot-Extended | Apple Intelligence training opt-out signal | Allowed (same) |

## 5. llms.txt

Not added. Google says it does not help or hurt in Google Search, and no major AI provider has confirmed that it uses the file. It can be added later if wanted.

## 6. Off-site entity consistency

No sameAs links yet. Recommended: a LinkedIn profile that uses the same name ("Abdul Rehman"), the same title ("HSE Officer / Safety Supervisor") and the same certificates, and that links to the site. Once it exists, add its URL as `sameAs` in the Person schema in `src/pages/index.astro`.

## 7. Passage-level citability

Each post's opening paragraph answers "what is X" in 40–70 words, for example "Heat stress is the load on the body when it cannot get rid of heat fast enough…". The tables (IGC units, hierarchy of controls, heat illness signs, clause changes) are the most quotable blocks.

## 8. Server-side rendering

- **Before:** posts were built in the browser from a JavaScript array, and every post shared one URL (`blog.html#slug`). Crawlers that do not run JavaScript saw no article text.
- **After:** Astro builds every page to static HTML at `/blog/<slug>/`. Article text, headings, tables and sources are all in the raw HTML. JavaScript is only used for the reading progress bar, the contents highlight, the filters, the table stacking on phones and the particle portrait.

## 9. Top 5 changes (done in this pass)

1. Converted to Astro, so each post is a static page with its own URL.
2. Added BlogPosting, BreadcrumbList, Blog and Person (with credentials) structured data.
3. Rewrote openings as direct definitions and turned headings into questions.
4. Added robots.txt, plus canonical URLs and a sitemap that appear when `SITE_URL` is set.
5. Removed Wikipedia-listed AI-writing patterns from all copy (see `context/designs/019-…`).

## 10. Still to do (needs Abdul or the client)

1. Choose a domain, then build with `SITE_URL=https://<domain>` to get canonical URLs, the sitemap and absolute OG images.
2. Add LinkedIn (and any other real profiles) as `sameAs`.
3. Replace the stock photos with real photos from Abdul's sites, where he has permission to use them.
4. Add an `updated` date in the frontmatter whenever a post's facts change (ISO 45001 publication in 2027, any final OSHA heat rule).
5. Submit the sitemap in Google Search Console and Bing Webmaster Tools after launch.
