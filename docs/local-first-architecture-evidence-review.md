# SC148 — Local-First / Offline Architecture Evidence Review

**Status:** Research brief only. No public article drafted or published in this batch.
**Target editorial question:** What can software teams honestly claim about local-first design, offline operation, data ownership and reliability?
**Primary search intent:** informational / architecture; readers comparing local-first and offline-first approaches.

## Editorial thesis to validate

“Local-first” is an architectural and product-design commitment about where data and work are handled; “offline-capable” is a behavior that must be demonstrated for specific workflows and failure conditions. Neither label alone proves full offline readiness, data sovereignty, backup recoverability, or commercial-grade reliability.

This is a proposed framing, not a claim that either project has passed a complete local-first acceptance suite.

## Evidence inspected on the review branch

### RechnungPilot DE

1. `site/rechnungpilot-de.html`
   - Identifies RechnungPilot DE as German-first, self-hosted accounts-payable / incoming-invoice management.
   - States active development and that commercial readiness is not verified.
   - This is a concise public project profile, not a complete architecture specification.

2. `site/rechnungpilot-a23-preview-contract.html`
   - Records German SSR pages for Kunden and Lieferanten.
   - Records a CSV preview API described as non-persistent and a preview contract with `commitAllowed=false`.
   - Records prior project test totals: full regression 907/907, master-data regression 171/171, MJS syntax 247/247, Bash syntax 1/1 and ZIP integrity PASS.
   - Explicitly records that PostgreSQL server, Docker/Podman and Prisma CLI were unavailable in that environment; database runtime acceptance and migrations were not performed.
   - These are historical project records, not fresh tests in this batch.

3. `site/engineering-problem-series.html`
   - Describes the RechnungPilot DE series as shaped by local-first, self-hosted, offline and evidence-first constraints.
   - Lists data sovereignty, modular monolith, preview/persistence separation and offline installation/trust as story topics.
   - The hub itself warns that each detailed episode needs source chronology checked before publication.
   - A series outline is not proof of implementation or runtime behavior.

### Freelance Command Center

1. `site/fcc-sqlite-timeout-investigation.html`
   - Records a reported “SQLite native echo timed out after 4 seconds” symptom.
   - Records work around a shared `connectionPromise` in the MobileDB initialization path.
   - Explains why callers should await a shared readiness result.
   - Explicitly states no fresh dated Android-device test, proven root cause, verified before/after reproduction or production-readiness claim is available in the article evidence.
   - The code snippet is illustrative, not exact product source.

2. `site/fcc-android-white-screen-debugging.html`
   - Records historical repository interventions across WebView HTML structure, relative asset paths, startup diagnostics, MobileDB startup/module loading and login routing.
   - Explicitly avoids claiming one proven root cause for every blank-screen occurrence or current Android-device acceptance.

3. `site/freelance-command-center.html`
   - Describes spreadsheet, mobile and self-hosted editions.
   - States current checkout and package status are not verified.

## Evidence classification

| Topic | Current support | Classification | What it does not prove |
|---|---|---|---|
| RechnungPilot is self-hosted / German-first | Project profile | Documented project scope | Complete offline workflow or production acceptance |
| RechnungPilot local-first / data sovereignty | Series and project direction | Documented design direction | Technical enforcement, threat model, or data residency guarantees |
| CSV preview is non-persistent | A23 contract record with `commitAllowed=false` | Recorded implementation contract | Database commit behavior end-to-end or all import paths |
| RechnungPilot offline installation | Series topic / recorded verification-contract direction | Candidate topic; needs primary artifacts | Successful clean offline installation or update |
| FCC native SQLite integration | SQLite case study | Historical engineering record | Full offline operation or current Android acceptance |
| FCC shared initialization promise | SQLite case study | Recorded implementation direction | Complete lifecycle, retry and concurrency correctness |
| FCC standalone/self-hosted editions | Product profile | Product edition scope | Current package integrity, installation or operational readiness |

## Critical evidence gaps before a publishable technical article

### RechnungPilot DE
- Approved primary architecture decision record describing local-first boundaries and data ownership.
- Exact supported workflows intended to work without network access.
- Evidence for startup, read/write, restart, synchronization (if any), conflict handling and recovery behavior.
- Offline installation/update procedure and clean-environment acceptance output.
- Backup/restore and data export acceptance evidence.
- Security/privacy model, encryption/key ownership and threat-model boundaries, approved for public discussion.
- Source-level or test-level evidence for preview isolation and persistence boundaries beyond the summary page.
- Explicit statement of any server, license-validation or update dependencies that remain online-only.

### Freelance Command Center
- Current approved architecture description for browser/mobile/standalone editions.
- Fresh device acceptance covering airplane mode, cold start, CRUD, restart persistence, backup/restore and network re-enable.
- SQLite plugin/platform versions and exact tested Android/device environment.
- Failure/recovery evidence for initialization rejection, app resume, concurrent callers and connection recreation.
- Clear distinction between local persistence, self-hosted deployment and fully offline use.
- Privacy/data-flow evidence before making “no telemetry” or data ownership claims on this article.

## Recommended article structure (not yet drafted)

1. Direct definition: local-first vs offline-capable vs self-hosted.
2. Why the terms are often conflated.
3. A practical capability matrix: local read/write, offline startup, persistence after restart, sync/conflicts, backup/restore, update/license dependencies.
4. What RechnungPilot DE's recorded direction and preview contract demonstrate — and what remains unverified.
5. What FCC's SQLite/Android engineering records demonstrate — and what remains unverified.
6. Reliability questions and a reusable acceptance checklist.
7. Reader takeaways and links to the two project profiles and existing engineering stories.
8. Transparent evidence and limitation notes.

## SEO brief

- Working title: **Local-First vs Offline-First Software: What the Terms Actually Prove**
- Suggested slug: `local-first-vs-offline-first-software.html`
- Primary query: local-first vs offline-first software
- Secondary questions:
  - What does local-first software mean?
  - Is self-hosted software automatically offline?
  - How do you test an app's offline capabilities?
  - What should an offline-first acceptance checklist include?
- Search intent: informational / architecture decision support.
- Differentiator: practical evidence matrix and honest implementation boundaries drawn from two real project histories.
- CTA: read the related engineering records / project profiles; no sales CTA until relevant product readiness is verified.
- Structured data: TechArticle only after a complete article exists and visible metadata matches the schema.
- External references: add authoritative sources on local-first principles, offline-first application design, browser/native storage and data synchronization only after a dedicated source check. Do not invent citations.

## Decision

**Do not publish the article yet.** The available public branch records support a useful comparison of documented intent and partial engineering contracts, but not broad claims of end-to-end offline readiness or production-grade data sovereignty. Obtain approved primary project evidence for the gaps above, then draft the article with explicit evidence labels.

## Scope and safety

No application source, product runtime, seller listing, account, migration, integration, or external service was changed or exercised. No live network tests, deployment, merge, or publication occurred.
