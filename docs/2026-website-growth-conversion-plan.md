# 2026 Website Growth & Conversion Plan

**Prepared:** 2026-12-06  
**Work branch:** marketing/2026-fcc-conversion-optimization  
**Scope:** Software Portfolio & Growth Hub public website  
**Status:** Initial implementation in progress; no merge or deployment is implied.

## Executive direction

Build a measurable, evidence-led acquisition path for each product rather than adding generic promotional claims. The website should help a visitor answer four questions quickly:

1. Is this product relevant to my problem?
2. Which edition or project is appropriate for my situation?
3. What can I verify before I buy or follow development?
4. What is the next low-friction action?

The Freelance Command Center (FCC) is the current portfolio's clearest commercial entry point because three separately listed editions already exist. Development projects remain clearly labeled as in development and must not be presented as finished products.

## Current research reviewed (2026-12-06)

### 1. Search and AI-answer visibility

Google Search Central's May 2026 guide says existing SEO fundamentals remain relevant to AI search features. It emphasizes useful, original, people-first information, clear technical structure, crawlable content and high-quality images/video. It explicitly advises against relying on AEO/GEO hacks such as unnecessary content chunking, synthetic mentions or llms.txt as a Google ranking shortcut.

Operational consequence:
- Write pages around real buyer questions and original product knowledge.
- State product format, setup, limits, compatibility checks and evidence boundaries directly.
- Keep important facts in HTML text, not only screenshots.
- Maintain titles, descriptions, canonicals, internal links and sitemap coverage.
- Do not promise AI Overview inclusion, AI citations or ranking gains.

Official reference: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Google's 2026 Search Central updates also added guidance on analyzing social/video content performance in Search Console (July 29, 2026). This supports repurposing genuine product footage into useful videos and reviewing their discoverability, not posting low-value clips for volume.

Reference: https://developers.google.com/search/updates

### 2. Channel mix and content repurposing

HubSpot's 2026 State of Marketing report identifies website/blog/SEO, organic social and email among important marketing channels, while highlighting personalization, automation, search changes and content repurposing. These are directional survey findings, not guaranteed results for this portfolio.

Operational consequence:
- Treat the website as the canonical source of product truth.
- Repurpose one useful page or genuine product walkthrough into channel-specific LinkedIn, YouTube Shorts and other relevant short-form posts.
- Tailor each post to the platform and audience; do not paste identical spam across communities.
- Build email only after a real consent-based signup, privacy notice and unsubscribe process exist.

Reference: https://blog.hubspot.com/marketing/hubspot-blog-marketing-industry-trends-report

### 3. Landing-page conversion

Shopify's December 1, 2026 guide describes conversion rate as the proportion of visitors completing a desired action and emphasizes the role of the landing page in turning existing traffic into useful outcomes. Generic benchmark values should not be treated as a target without comparable audience, offer, traffic source and sample size.

Operational consequence:
- Give each commercial offer a clear next action.
- Explain who the edition is for and what the buyer must provide or manage.
- Reduce uncertainty with a comparison, real screenshots, buyer checks and transparent limitations.
- Measure seller outbound clicks separately from purchases; this static site cannot confirm marketplace checkout or sales.

Reference: https://www.shopify.com/blog/landing-page-conversion-rate

## Implemented in this batch

### FCC edition comparison journey

- Added site/freelance-command-center-compare.html.
- Compared Excel, Android and Self-Hosted by format, best fit, documented scope, setup, operational responsibility and historical price reference.
- Added buyer decision guidance and pre-purchase FAQs.
- Linked the comparison from the homepage, portfolio and buyer guide.
- Added the comparison page to site/sitemap.xml.
- Added the page to the curated site-search catalog.

### Claim controls

- Historical prices are explicitly labeled as not live-verified.
- Seller pages remain authoritative for current price, availability, downloads, terms and checkout.
- The comparison does not claim independent package verification, security certification, customer outcomes or feature parity beyond the owner's documented statement about Android and Self-Hosted.
- Development projects remain development projects.

## Next marketing implementation priorities

### P1 — Improve the product decision path
- Review each FCC product page for a clear audience, setup requirements, included scope, exclusions, buyer responsibilities and one primary CTA.
- Confirm live marketplace prices and listing content manually before removing any historical-price warning.
- Check that screenshots and video assets are authentic, current, accessible and correctly captioned.
- Keep the buyer guide linked from every FCC purchase path.

### P2 — Publish problem-led content clusters
Create one useful, original guide for each real buyer problem, then connect it to the appropriate comparison, free tool and product page. Candidate FCC topics:
- How to choose between an Excel workbook and a freelance management app.
- What to organize before moving freelance work into one system.
- When self-hosted software is appropriate—and what the operator must maintain.
- A practical weekly client/project/income review workflow.

Each article must have a distinct search intent and not compete with an existing guide. Do not manufacture keyword-volume data.

### P3 — Genuine video distribution
Use actual FCC walkthrough footage and screenshots supplied by the owner:
- Produce concise vertical clips showing one real workflow per clip.
- Add captions, an informative opening, a clear context statement and a link to the relevant guide/product page.
- Avoid implying customer testimonials, outcomes or functions not visible in the footage.
- Repurpose the same underlying demonstration into platform-native edits rather than identical reposts.
- Review YouTube/Search Console performance when access is configured; do not claim performance before data exists.

### P4 — Measurement before optimization claims
The existing analytics plan remains a proposal. Before adding tracking:
- Obtain owner-controlled GA4 and Search Console access.
- Decide privacy/consent requirements and publish appropriate notices.
- Add only the minimum event tracking needed: product profile click, seller outbound click, free-tool open/completion and contact link click.
- Never send names, email addresses, search terms containing personal data, form contents or customer data to analytics.
- Test events in DebugView/Realtime and verify Search Console ownership.
- Record traffic, engaged sessions, product-page visits and seller outbound clicks separately. Do not infer sales from outbound clicks.

No analytics identifier, tracking script, email collection form or external marketing integration is added by this batch.

## Measurement definitions

| Metric | Meaning | Evidence source |
|---|---|---|
| Organic impressions | Search appearances | Search Console |
| Organic clicks | Visits from search result clicks | Search Console |
| CTR | Clicks divided by impressions | Search Console |
| Product page visits | Visits to a product/comparison page | Privacy-configured analytics |
| Seller outbound clicks | Clicks from this site to a seller | Analytics event or seller referral report |
| Purchases | Completed transactions | Seller dashboard / verified order report |
| Video engagement | Platform-defined views and watch metrics | Native platform analytics |
| Email subscribers | Explicit, consented opt-ins | Subscription provider; not inferred from page views |

## Release gates

Before merging this batch:
1. Run node tools/site-audit.mjs site against a complete working copy of the branch.
2. Verify the new page exists and is linked from the homepage, portfolio, buyer guide and site search.
3. Verify sitemap inclusion and canonical URL.
4. Check the responsive layout and keyboard access in a real browser.
5. Review outbound links and all pricing statements.
6. Record exact audit output and changed-file SHA-256 values.
7. Keep the branch unmerged if any blocking check fails.

A passing static audit is not browser acceptance, live indexing, analytics verification or marketplace checkout acceptance.

## Source and publication governance

- Research is dated 2026-12-06 and should be revisited before future campaign decisions.
- Search guidance is taken from Google Search Central, not SEO vendor claims.
- Survey and ecommerce articles provide directional context, not guarantees.
- No paid campaigns, marketplace submissions, outbound messages, email collection, analytics account setup or public deployment were performed in this batch.
