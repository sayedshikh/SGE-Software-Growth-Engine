# SC146 — Engineering Stories, Editorial Continuity & SEO Growth System

**Status:** Proposed operating system; documentation created on the review branch. No article has been published by this change.  
**Scope:** Public portfolio website content, technical learning stories, organic search foundations and editorial governance.  
**Guardrail:** Publish only claims supported by inspectable project records, reproducible tests, owner-approved screenshots or clearly labeled first-person experience. Never expose secrets, customer data, private source code, security-sensitive implementation details or unapproved project internals.

## 1. Editorial mission

Build the website into a durable technical knowledge library that teaches through real engineering work. The differentiator is evidence-led explanation: what problem appeared, what constraints mattered, how it was investigated, what changed, how the result was verified, and what remains unknown.

The editorial program must serve readers first. Product discovery may be a contextual next step, never the hidden purpose of an article.

## 2. Content pillars

1. **Engineering case studies:** real incidents, design decisions, debugging journeys, test failures and verified fixes.
2. **Practical tutorials:** reproducible workflows and implementation concepts derived from project work.
3. **Architecture & trade-offs:** local-first systems, modular monoliths, data integrity, migration safety, backup/restore and offline operation.
4. **Testing & reliability:** regression strategy, acceptance criteria, package integrity, release evidence and failure analysis.
5. **Developer tooling & mobile workflows:** Android/Termux, Node.js, Python, SQLite and desktop/mobile packaging where evidence supports the claims.
6. **Product-building field notes:** transparent progress reports that distinguish implemented, tested, pending and planned capabilities.

## 3. Editorial evidence standard

Every article brief must carry:
- Source project and source artifact/document/commit/test reference.
- Evidence class: verified artifact, test output, owner-reported observation, documented decision, or hypothesis.
- Environment and version where relevant.
- What was observed versus what was inferred.
- Verification method and result, including failures.
- Known limitations and unresolved questions.
- Privacy/IP review and publication approval status.

Use these labels consistently:
- **Verified:** directly supported by inspected artifacts or recorded test output.
- **Owner-reported:** supplied by the project owner but not independently reproduced.
- **Interpretation:** reasoned explanation, explicitly separated from the raw evidence.
- **Planned:** not implemented.
- **Not verified:** evidence unavailable or test not run.

Do not convert a candidate, draft, passing isolated test, seller listing or local-only result into a claim of production readiness. Do not publish internal identifiers, repository paths, hashes, vulnerability details or operational controls unless they are deliberately approved for public disclosure.

## 4. Article structure

Recommended case-study structure:
1. Search-intent-aligned title and concise answer/summary.
2. Who this helps and the concrete problem.
3. Context, environment and constraints.
4. Symptoms and evidence collected.
5. Investigation: hypotheses considered and checks performed.
6. Solution or decision, including alternatives rejected and why.
7. Verification: exact tests/checks and their scope.
8. Limitations, trade-offs and what remains unresolved.
9. Reusable checklist or practical takeaways.
10. Related articles and a restrained, relevant product/project link.
11. Author/reviewer, original publication date and meaningful update date.

Tutorials should additionally include prerequisites, safe example steps, expected output, troubleshooting and cleanup/rollback guidance where relevant.

## 5. Sustainable publishing cadence

Initial cadence (adjust after observing capacity and quality):
- One substantial, evidence-reviewed article each week.
- One shorter field note or learning update between major articles when there is a genuinely useful verified development.
- One monthly roundup linking the best new articles and meaningful project updates.
- Repurpose each published article into a concise LinkedIn post and one community-appropriate discussion; do not cross-post spam or duplicate low-value text.

Never publish merely to satisfy a calendar. If evidence or review is incomplete, move the date and keep the item in draft.

## 6. Initial editorial backlog

All items below are **candidate topics**, not claims that an article exists or is ready to publish.

| Priority | Working title / topic | Evidence basis to inspect | Search intent | Status |
|---|---|---|---|---|
| P1 | Designing safer database migration workflows for self-hosted software | Existing migration safety decisions and approved public-safe documentation; omit restricted migration details | Informational / reliability | Research & evidence review |
| P1 | What local-first software means for privacy, offline work and data ownership | Product architecture decisions; distinguish design goals from verified behavior | Informational / architecture | Research & evidence review |
| P1 | How to investigate SQLite integration failures in hybrid mobile apps | Approved technical notes and reproducible test evidence; do not imply a specific fix unless verified | Troubleshooting | Evidence collection |
| P1 | Building a useful regression suite for a growing software product | Public-safe test reports and acceptance methodology | Tutorial / testing | Evidence collection |
| P2 | Backup and restore: how to test recoverability rather than just file creation | Approved backup/restore acceptance evidence | Informational / tutorial | Research |
| P2 | Choosing a modular monolith for a business application | RechnungPilot DE architecture decision; explain trade-offs, not universal superiority | Comparison / architecture | Research |
| P2 | Preserving subtitle IDs and timestamps in an AI-assisted editing workflow | CleanSubtitle/SubAI requirements and verified tests only | Informational / problem solving | Evidence collection |
| P2 | Debugging mobile web interfaces on Android with Termux | Owner-approved reproduction notes and browser acceptance evidence | Tutorial / troubleshooting | Evidence collection |
| P3 | Turning real customer problems into structured product discovery | SGE Starter documented workflows; do not call manual worksheets live crawling or automatic outreach | Informational / product workflow | Evidence review |

## 7. SEO and AI-search requirements

### Search intent and keyword mapping
- Assign one primary query/topic and a small set of close secondary questions to each URL.
- Map each query to the best existing page; avoid multiple pages competing for the same intent.
- Prioritize problem-led queries, specific technical errors, implementation decisions, comparisons and task-oriented tutorials.
- Validate search demand and competition before committing to high-volume content plans; do not fabricate search-volume figures.

### On-page quality
- Unique, descriptive title and meta description.
- One clear H1; logical H2/H3 hierarchy.
- Stable, readable lowercase URL slug.
- Answer the main question early, then provide original depth.
- Descriptive image alt text; compress and size images appropriately.
- Contextual internal links to prerequisite, follow-up and relevant product pages.
- Cite authoritative external references when explaining standards or third-party behavior.
- Visible author/reviewer and dates where accurate; update dates only after meaningful edits.

### Technical SEO
- Keep canonical URLs self-referencing and consistent with sitemap URLs.
- Ensure indexable pages return successful status and are not blocked by robots/noindex.
- Maintain XML sitemap accuracy and valid internal links.
- Add appropriate Article/BlogPosting structured data only when page content supports every field; validate markup.
- Consider BreadcrumbList where visible breadcrumbs exist.
- Avoid fabricated ratings, reviews, authorship credentials, organization details or product claims.
- Review mobile rendering, accessibility, page performance, image weight and crawlability.
- Monitor Search Console indexing, queries, impressions, clicks and CTR when the owner provides connected access or exports. Do not claim indexing or ranking improvements without data.

### GEO / AI answer readiness
- Use precise definitions, direct answers, consistent product/entity names and clear evidence boundaries.
- Include original troubleshooting context, decision rationale, tested outcomes and limitations.
- Keep key facts in crawlable page text, not images alone.
- Provide clear references and structured page metadata.
- Do not keyword-stuff, manufacture citations, or promise AI citations.

## 8. Distribution and reader relationship

For each high-value article:
- Create a short LinkedIn summary linking to the canonical article.
- Share in relevant technical communities only when the discussion genuinely answers the community's question and community rules allow it.
- Create a newsletter digest only after consent-based signup and a working unsubscribe path are verified.
- Link related guides and tools naturally; disclose limitations and avoid hard-selling educational content.
- Track distribution URLs and dates in the editorial register.

## 9. Measurement

Monthly review should record, where data is available:
- Indexed pages and indexing exclusions.
- Impressions, clicks, CTR and average position by query/page.
- Organic sessions and engaged visits.
- Internal clicks from articles to relevant product pages.
- Newsletter opt-ins and unsubscribes, if consent-compliant analytics exist.
- Article maintenance status and broken links.

Do not treat impressions as visitors, clicks as leads, or page views as sales. Small samples are directional only. No analytics connection or Search Console access is assumed by this document.

## 10. Editorial workflow and release gates

1. Select one backlog topic based on reader value, evidence availability and search intent.
2. Inspect primary project records and verify technical details.
3. Prepare a brief: audience, problem, intent, evidence, outline, CTA, related pages and measurement.
4. Draft with explicit verified/owner-reported/planned distinctions.
5. Review technical accuracy, privacy, IP, security and claim support.
6. Review SEO metadata, internal links, accessibility and mobile layout.
7. Run link, HTML, sitemap and structured-data checks.
8. Publish only after owner approval through the normal review/deployment process.
9. Record canonical URL, commit, publication date and validation evidence.
10. Review after meaningful product changes and on a scheduled maintenance cycle.

## 11. Current implementation boundary

This document establishes the editorial strategy and governance only. It does not create article pages, change navigation, modify sitemap, add structured data, publish content, connect analytics, submit URLs to search engines or deploy the site. Those are separate implementation batches requiring inspection of the current site structure and normal review gates.
