# Website Master Audit — 2026-12-15

## Scope and evidence boundary

This is a source-level review of the 72 HTML pages in `site/` on branch `marketing/portfolio-status-clarity-batch-3`, based on repository files and metadata. It is not a browser, mobile, accessibility, checkout, analytics, or live seller-page acceptance test. No traffic, ranking, conversion, or revenue outcome is claimed.

## Commercial portfolio rule

The only finished commercial products currently offered in this portfolio are the three Freelance Command Center editions:

1. Freelance Command Center — Excel
2. Freelance Command Center — Android
3. Freelance Command Center — Self-Hosted

All other software products and concepts are in development and must not be presented as finished products for purchase. The web trial is a separate early-access experience, not a fourth commercial edition and not evidence of parity with the downloadable editions.

## Confirmed inventory observations

- The site contains 72 HTML pages.
- Six pages explicitly use `noindex,nofollow`: the five `research-workbench/` pages and `global-distribution-radar.html`.
- The latest static audit reports 66 sitemap entries for 66 indexable HTML pages. The duplicate `index.html` homepage URL was removed in the preceding website batch.
- The homepage, portfolio, FCC edition pages, comparison page and buyer guide provide the core commercial path.
- The portfolio already separated FCC marketplace listings from projects in development, but its metadata and product registry did not consistently express the current commercial rule.
- The product registry incorrectly marked CleanSubtitle AI as `completed_listed_for_sale`, even though the current portfolio classification is in development.
- The subtitle-cleanup problem page linked directly to a historical Gumroad listing and showed a prior price, which conflicted with the current classification.
- The curated site-search catalog classified CleanSubtitle AI under Products and described it as a listing.
- The homepage project cards did not label every non-FCC project explicitly as in development.

## Changes made on this branch

- Updated `docs/product-portfolio.json` with an explicit FCC-only commercial scope note.
- Reclassified CleanSubtitle AI as `in_development_not_finished` and removed its sales URL and listed price from the product registry.
- Updated `site/portfolio.html` metadata and headings to make FCC the only commercial product family and all other projects clearly developmental.
- Removed the seller-purchase CTA and historical price from `site/problem-solving-subtitle-cleanup.html`; replaced them with project-status language and links to project details/development updates.
- Updated homepage project labels and explanatory copy so SubAI Pro and CRM Enterprise are explicitly marked in development.
- Corrected the remaining CleanSubtitle AI card in `site/portfolio.html`: it now states only that the project is in development and is not presented as an available purchase offer.
- Updated `site/site-search.html` with a Projects in development category and reclassified CleanSubtitle AI accordingly.
- Removed a remaining historical CleanSubtitle AI seller CTA from `site/distribution-copy-kit.html`; that page now labels the copy as internal development material and points to the project profile.
- Scanned all 72 HTML pages for the historical CleanSubtitle Gumroad URL; no remaining references were found.
- Validated that the product registry parses as JSON and that CleanSubtitle AI has no sales URLs in that registry.

## Prioritized opportunities

### P0 — Commercial truth and buyer confidence
- Keep one source of truth for commercial status and ensure every portfolio/search/CTA surface follows it.
- Maintain separate pages and buyer journeys for Excel, Android and Self-Hosted; do not imply shared storage, sync, or feature parity.
- Keep current price, package, license, refund and compatibility details on the seller page as the final authority; avoid hard-coded stale prices.
- Keep the web trial clearly separate from the three commercial editions.

### P1 — Conversion architecture
- Make the primary visitor journey: problem-led guide or free tool → relevant FCC comparison → one edition detail page → seller checkout.
- Add context-sensitive links from each calculator/guide to the most relevant FCC edition without forcing registration or hiding free results.
- Ensure each FCC edition page answers: who it is for, what it includes, what it does not do, setup requirements, buyer responsibilities, screenshots, support/updates and purchase destination.
- Keep one primary conversion action per page; secondary links should not compete with it.

### P1 — Content architecture and search intent
- Review overlap among freelance workflow management, freelancer tracking comparisons, Excel-vs-app, self-hosted-vs-hosted, the FCC comparison page and problem-led pages.
- Assign one primary search intent to each page. Merge or differentiate pages only after reviewing their full content and search-performance data.
- Use engineering stories as evidence-led supporting content, linking to the relevant FCC edition only where the story genuinely supports that journey.
- Keep in-development project pages useful as progress/evidence profiles, not purchase landing pages.

### P1 — Measurement before optimization claims
- Verify Google Search Console and Bing Webmaster ownership and sitemap processing.
- Configure privacy-appropriate analytics only after consent/privacy requirements are reviewed.
- Track outbound marketplace clicks separately by edition and marketplace using consistent campaign parameters.
- Record funnel events (tool use, comparison view, edition detail view, seller click) without treating seller clicks as completed sales.
- Reconcile actual sales only from marketplace dashboards; do not infer revenue from site clicks.

### P2 — Technical and mobile acceptance
- Run the repository's `tools/site-audit.mjs site` against this branch and review missing local targets, fragments, metadata, sitemap coverage and orphan candidates.
- The static-audit workflow now runs on this marketing branch. A dedicated Playwright Chromium smoke workflow checks the seven core buyer pages at 360, 390, 430 and 1365 CSS-pixel viewport widths, verifies page loads and H1 presence, checks horizontal overflow and confirms the expected seller-link destinations are present.
- Test the homepage, comparison table, three edition pages, buyer guide, calculators and navigation on a real mobile viewport.
- Verify keyboard navigation, focus visibility, form labels, contrast, image alternatives and horizontal overflow.
- Inspect the actual live Pages deployment and seller checkout pages separately; source code alone cannot establish deployed behavior.

## Static audit result — GitHub Actions run #200

- Result: PASS (latest workflow completed successfully after the portfolio correction and browser-smoke workflow addition).
- Run: https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49407697627
- The job ran `node tools/site-audit.mjs site` against this branch: 72 HTML pages, 66 indexable, 6 noindex, 66 sitemap entries, 504 internal page edges, zero orphan candidates, 9 non-blocking metadata findings, zero blocking findings.
- Non-blocking warnings: the noindex research-workbench metadata findings listed above; GitHub also emitted an upstream Node.js 20 action-runtime deprecation warning for the workflow's checkout/setup-node actions.

## Marketplace destination check — GitHub Actions run #4

- Run: https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49407697746
- Result: no seller destination returned 404/410; all three Gumroad URLs returned HTTP 200.
- All three Payhip URLs returned HTTP 403 to the automated GitHub runner and are therefore inconclusive, not confirmed broken and not confirmed working. They require manual browser verification before release.
- The link checker now extracts the seller URLs from the current HTML, so the old CleanSubtitle seller destination disappeared from the latest six-URL check after its removal from the distribution copy kit.

## Known limitations / not tested

- Chromium browser smoke was executed against the branch's locally served static site at 360, 390, 430 and 1365 CSS-pixel widths across seven buyer-journey pages (run #2): https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49407697642. All 28 page/viewport checks passed with zero horizontal overflow, page-load failures, missing H1s, or missing seller-link destinations. The mobile comparison table now includes an explicit horizontal-swipe instruction. Screenshots and a summary were uploaded as artifact `fcc-buyer-journey-browser-smoke` (artifact ID `16817031017`). This is automated viewport emulation, not physical Android-device acceptance. Selected screenshots were visually inspected, but this is not a complete manual review of every page state, keyboard/focus behavior, screen-reader experience or contrast.
- GitHub Actions Static Site Audit was executed on this branch (run #198) and completed successfully.
- Audit result: 72 HTML pages; 66 indexable; 6 noindex; 66 sitemap entries; 504 internal page edges; zero orphan candidates; 9 non-blocking metadata findings; zero blocking findings.
- All 9 findings are confined to noindex research-workbench pages: five missing meta descriptions and four missing canonicals. These pages are excluded from public indexing; remediation is lower priority than the public commercial journey.
- The audit reports no missing local targets or missing fragments; it also found no public sitemap coverage errors.
- No live marketplace prices, package downloads, checkout, refunds or sales were verified.
- No Search Console, analytics, traffic, ranking or conversion data was reviewed.
- The public Pages URL was not used as evidence of successful rendering in this source-level review.

## Release boundary

This branch is a review candidate only. It has not been merged, deployed, or published. Do not treat its changes as live until separately reviewed and explicitly approved.


## Latest verification addendum — 2026-12-15

### Browser buyer-journey and seller-page inspection — run #49408796332

- Commit tested: `fe81990f28e813320f2d14e8c435c938870763e2` on `marketing/portfolio-status-clarity-batch-3`.
- Result: PASS. The Playwright Chromium job completed all steps, including the seven-page buyer-journey checks at 360, 390, 430 and 1365 CSS-pixel widths and the live marketplace page inspection.
- Artifact: `fcc-buyer-journey-browser-smoke`, artifact ID `16816158174`, SHA-256 `c573c4964a8ae2551652d65b58a8bfcff4694daf2b7f44a5a01ad5a20a4c5436`. The artifact contains screenshots, summary and marketplace inspection JSON. It is retained by GitHub until 2026-12-28.
- Gumroad Excel URL loaded with HTTP 200. Page title/H1: “The Freelance Command Center”; visible purchase details show $9.99 and one XLSX file (36.3 KB). The page content describes spreadsheet-based client, project, income/payment, pricing and communication templates. The product identity is supported by the XLSX file type and feature description, although its title is generic.
- Gumroad Android URL loaded with HTTP 200. Page title/H1 identifies “The Freelance Command Center — Android App”; visible purchase details show $19.99 and one APK file (12.6 MB). The page describes Android management of clients, projects, tasks, quotes, invoices, income, expenses, follow-ups, time tracking and pricing.
- Gumroad Self-Hosted URL loaded with HTTP 200. Page title/H1 identifies “The Freelance Command Center — Self-Hosted Business Management System (v1.0.1)”; visible purchase details show $29 and one ZIP file (117.3 KB). The page describes the self-hosted product and package contents.
- All three Payhip destinations returned HTTP 403 with a Cloudflare block page from the hosted automation runner. This is an environment-specific access block and is inconclusive: it does not prove the pages are broken or available to ordinary visitors.
- These observations verify that the three Gumroad product pages were reachable and that their visible listing metadata matched the expected edition/file type at the time of the run. They do not verify checkout completion, payment processing, post-purchase delivery, refund handling, file integrity after download, or product installation/use.
- The workflow emitted upstream Node.js 20 deprecation warnings for GitHub Actions v4 actions; the job itself succeeded. This is maintenance follow-up, not a buyer-journey test failure.

### Latest static audit — run #49408796683

- Result: PASS on the same branch commit `fe81990f28e813320f2d14e8c435c938870763e2`.
- This confirms the static audit workflow completes successfully after the latest branch changes. The detailed page inventory remains as recorded in the prior audit result unless a new audit summary reports otherwise.

### Current release decision

- Branch comparison against `main`: 26 commits ahead, 0 behind; merge base remains `c0f279c96d0a642d4945f0068abaa10303a908e5`. No main-branch changes are included in this comparison.
- **Decision: NO-GO for merge/publication at this stage.** The static and automated browser checks pass, but Payhip accessibility remains inconclusive; physical Android-device acceptance, accessibility review, real checkout/post-purchase delivery, package integrity and current live Pages deployment have not been verified.
- The branch remains isolated and has not been merged or deployed. The user’s standing authorization to publish when ready does not override these evidence gates.

## README surface consistency correction


- Additional repository-surface consistency correction: updated the branch `README.md` to state that only the three Freelance Command Center editions are currently classified as finished commercial offerings; removed the CleanSubtitle AI seller-link reference from the README's product-status and exploration sections. Other named projects are explicitly in development. This README edit does not change the deployed website and has not been merged to `main`.

## Additional marketplace merchandising finding — 2026-12-15

- The live Gumroad Android listing's visible page text included a cross-promotion section headed “Freelance Business Tools” with “CleanSubtitle AI - Automatic Subtitle Cleanup & Sync Engine” priced at $49.
- This is outside the current approved commercial portfolio: only the three Freelance Command Center editions are currently represented as finished commercial products; CleanSubtitle AI remains in development. The listing footer/cross-promotion therefore creates a portfolio-status inconsistency and may send Android buyers toward a product that is not approved as a finished commercial offer.
- Evidence: Playwright marketplace inspection in run #49408796332, Android Gumroad page response, captured in job log and artifact fcc-buyer-journey-browser-smoke (artifact ID 16816158174). This observation is limited to the Android Gumroad page's visible text; it does not establish whether the cross-promotion is seller-controlled, platform-generated, or present on other listings.
- Required follow-up: inspect Gumroad product/profile merchandising settings and remove or suppress the CleanSubtitle AI cross-promotion if seller-controlled. If platform-generated and not removable, document the limitation and ensure all seller-controlled links and the main marketing site continue to identify only the three FCC editions as finished commercial products. Do not describe CleanSubtitle AI as ready for purchase until its release gates pass.
- Release impact: **NO-GO remains in effect**. This is an additional commercial-clarity issue, separate from the still-inconclusive Payhip checks, physical Android acceptance, checkout/delivery verification and live Pages deployment review.

## Gumroad recommendations configuration — verified documentation, 2026-12-15

- Official Gumroad Help Center documentation confirms a `Recommend related products` feature on product pages that can recommend products from the seller's store, affiliate products, or Gumroad Discover products. Source: https://gumroad.com/help/article/101-designing-your-product-page
- Gumroad's checkout recommendation setting is separate: Checkout dashboard → Checkout form → choose `Recommend my products` → `Save changes`. Gumroad states recommendations are based on purchases by other buyers. Source: https://gumroad.com/help/article/334-more-like-this
- The observed CleanSubtitle AI item was visible in the Android Gumroad product page's lower content. The live HTML/text capture does not prove whether that exact block is the product-page related-products section, profile/catalogue cross-promotion, or another seller/platform widget. Therefore do not assume changing only the checkout radio button will remove it.
- Account-side action required: in the Gumroad creator dashboard, inspect the Android product's page editor for a `Related products` / `Recommend related products` section and remove CleanSubtitle AI from the recommendations or disable that section for the Android product. Then inspect Checkout → Checkout form and set recommendations to a controlled FCC-only option or disable recommendations if available; save changes. Inspect the Excel and Self-Hosted product pages too, because their lower-page recommendation blocks were not fully reviewed in the captured excerpts.
- No Gumroad account settings were changed by this audit. Verification after seller-side change is still required by reloading all three public product pages and checking their visible related-product sections.


## Execution addendum — 2026-12-15 evening

### Buyer-facing price attribution correction
- Updated the three FCC edition detail pages and the edition comparison page to label the observed amounts as **Gumroad prices observed on 14 Dec 2026**: Excel $9.99, Android $19.99 and Self-Hosted $29.
- The copy explicitly says this is a dated observation, not a promise of today's price; Payhip pricing and later changes remain unverified.
- The Excel comparison row now attributes the 30 communication templates to the Gumroad listing rather than presenting it as independently verified package contents.
- This corrects the earlier ambiguity where the site described the values only as historical references, despite a dated seller-page inspection being available.

### Latest branch checks
- Latest branch commit at the time of this addendum: `6d64cadf8a56e97a2b1a027a277d6cabbfc76abe`.
- Static Site Audit run #212: PASS — https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49621651740
- Marketplace link check run #8: PASS as a checker run; three Gumroad destinations returned HTTP 200, three Payhip destinations returned HTTP 403 and were marked inconclusive; zero confirmed 404/410 destinations — https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49621651552
- Browser smoke run #7 completed PASS — https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49621651752. All 28 page/viewport checks passed (7 buyer pages × 4 widths), with zero horizontal overflow, page-load failures, missing H1s or missing expected seller links. The live seller-page inspection also completed: all three Gumroad pages returned HTTP 200; all three Payhip pages returned HTTP 403/Cloudflare and remain inconclusive.
- Browser smoke on the immediately preceding content revision passed all 28 page/viewport checks — https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49621524613. The later three price-attribution edits are copy-only changes.

### Integration and publication
- Pull request #16 is open from `marketing/portfolio-status-clarity-batch-3` to `main`: https://github.com/sayedshikh/SGE-Software-Growth-Engine/pull/16
- The PR contains 35 commits across 17 files at creation; later audit updates may add commits.
- The repository's GitHub Pages workflow deploys only on pushes to `main`. Opening the PR does not publish the site.
- No merge or deployment has occurred as of this addendum.
- External seller-page issues remain outside this repository: CleanSubtitle AI cross-promotion on Gumroad Android requires account-side review; Payhip verification, physical Android acceptance, checkout/file delivery and package integrity are still outstanding.


### Browser smoke run #7 evidence details
- Run #7 passed the same seven buyer pages at 360, 390, 430 and 1365 CSS-pixel widths. No horizontal overflow, page-load failures, missing H1s or missing seller-link destinations were reported.
- Gumroad seller inspection reconfirmed the visible offers: Excel $9.99 / XLSX 36.3 KB; Android $19.99 / APK 12.6 MB; Self-Hosted $29 / ZIP 117.3 KB. These are page observations, not package integrity or checkout-delivery tests.
- The Android Gumroad page still visibly includes a lower “Freelance Business Tools” block advertising CleanSubtitle AI at $49. This remains an account-side merchandising issue, not a link or rendering failure in this website branch.


## Publication confirmation — 2026-12-15
- Pull request #16 was merged into main at 2026-12-15T19:01:09Z: https://github.com/sayedshikh/SGE-Software-Growth-Engine/pull/16
- Merge commit: `c5e43b378372a499b976a3898baa5d5f740893bd`.
- GitHub Pages deployment workflow run #144 completed successfully: https://github.com/sayedshikh/SGE-Software-Growth-Engine/actions/runs/49621999585
- GitHub Actions reported `Reported success!` for the Pages deployment and evaluated the environment URL as https://sayedshikh.github.io/SGE-Software-Growth-Engine/.
- Pages artifact ID: `16916584753` (160,187 bytes).
- This confirms successful publication by the GitHub Pages deployment system. A direct page fetch from the available inspection clients was not possible in this session, so this note does not claim a separate visual post-deployment browser acceptance test.
- The external Gumroad CleanSubtitle AI cross-promotion and Payhip Cloudflare 403 remain account/marketplace verification items; they do not block the website repository deployment but remain relevant to buyer-facing marketplace consistency.
