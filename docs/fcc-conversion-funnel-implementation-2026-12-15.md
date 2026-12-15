# FCC Conversion Funnel Implementation — 2026-12-15

## Objective
Improve the route from problem-solving content and free freelance tools to the correct Freelance Command Center edition, then to the seller listing, without implying that clicks are purchases or that the three editions share features or data.

## Funnel model
1. Problem-solving guide or free planning tool.
2. Context-relevant edition detail page and/or three-edition comparison.
3. Buyer guide and evidence notes where useful.
4. Marketplace seller page for the selected edition.

## Changes in this branch
- Updated `site/portfolio.html` with dated Gumroad price observations (14 Dec 2026) and the Payhip verification limitation; removed stale “previously recorded price” phrasing.
- Updated the mobile, spreadsheet and self-hosted problem-solving guides so their first prominent next step is the relevant edition detail page and comparison, with marketplace links secondary.
- Added a decision callout to the self-hosted guide that explains the buyer's Node.js/PostgreSQL and maintenance responsibilities before checkout.
- Added a relevant next step from the project profitability estimator to the three-edition comparison and buyer guide.
- Improved the hourly-rate calculator's next step so the Excel details and comparison precede seller links.
- Strengthened the free-tools hub's decision CTA and aligned tracking comparison, Excel-vs-app and self-hosted-vs-hosted copy with dated Gumroad observations.
- Added UTM tags to outbound marketplace links in portfolio, comparison, product detail pages, problem guides, tracking comparison and relevant calculator routes:
  - `utm_source=sge_site`
  - `utm_medium=referral`
  - `utm_campaign=fcc_conversion_funnel`
  - `utm_content` identifies the source page, edition and seller where applicable.
- Expanded the browser smoke workflow from seven to fourteen funnel pages across 360, 390, 430 and 1365 CSS-pixel widths.
- Updated the smoke test to compare seller destinations independent of query strings and verify the required UTM source/campaign values.
- Enabled static audit and browser smoke workflows on marketing branches.

## Attribution and analytics boundary
- UTM tags carry campaign context; they do not independently count site visits or clicks.
- A marketplace may strip or fail to report UTMs. Seller dashboards remain the source of truth for orders and revenue.
- No GA4 Measurement ID, analytics property, consent setup, Search Console verification or live event collection was available for this change. No traffic, click, lead, purchase or conversion metrics are claimed.
- Do not transmit calculator inputs, client data, form contents or personal identifiers to analytics.
- Next measurement gate: configure an owner-controlled analytics property/endpoint and privacy/consent settings, implement aggregate page and seller-outbound events, then verify collection before publishing performance numbers.

## Evidence references
- Source branch: `marketing/fcc-funnel-attribution-batch-1-2026-12-15`.
- Main baseline at branch creation: `15ceb058dbce04988bbc9461dec04ddd841b30ef`.
- Automated static audit and Playwright browser smoke are triggered by the branch updates; results must be recorded after completion.
- Existing live marketplace inspection from 15 Dec 2026 found Gumroad product pages reachable (HTTP 200) and Payhip blocked to the hosted runner (HTTP 403/Cloudflare, inconclusive). This does not establish current checkout success or delivery.
- No seller-account settings, product packages, payment settings or external marketplace content were changed.
