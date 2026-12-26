# FCC Edition Capability Audit — Source Review

**Date:** 2026-12-26  
**Status:** Static source review; not a runtime acceptance test.  
**Purpose:** Establish which buyer-facing claims are supported by inspected source and which remain unverified.

## Repositories and evidence inspected

- [freelance-command-center](https://github.com/sayedshikh/freelance-command-center) — README, package manifest, server API, web UI, SQLite mobile database, PostgreSQL migrations, Android build workflow.
- [freelance-command-center-selfhosted](https://github.com/sayedshikh/freelance-command-center-selfhosted) — README only; repository tree currently exposed only README.md.
- SGE research context: [verification and claim-discipline notes](https://github.com/sayedshikh/SGE-Software-Growth-Engine/blob/main/docs/verification.md).

This audit does **not** inspect the actual Payhip Excel XLSX downloads, released APK binary, or the buyer's installed application. It does not claim that source code is identical to every currently sold binary. Static code presence is not proof of end-to-end correctness.

## Edition-by-edition evidence status

| Capability | Excel/XLSX | Android | Self-Hosted |
|---|---|---|---|
| Client records | Not inspected; XLSX artifact required | Confirmed in UI/data model | Confirmed in shared app source/data API |
| Project records and status | Not inspected | Confirmed | Confirmed |
| Tasks and due dates | Not inspected | Confirmed | Confirmed |
| Quotes | Not inspected | Confirmed | Confirmed |
| Invoice records/status | Not inspected | Confirmed | Confirmed |
| Income and expense records | Not inspected | Confirmed | Confirmed |
| Follow-up date, type, priority, status | Not inspected | Confirmed | Confirmed |
| Message templates | Not inspected | Confirmed | Confirmed |
| Time entries | Not inspected | Confirmed | Confirmed |
| Goals and dashboard summaries | Not inspected | Confirmed | Confirmed |
| Invoice PDF/document generation | Not verified | Not found in inspected source | Not found in inspected source |
| Invoice email sending/payment processing | Not verified | Not found in inspected source | Not found in inspected source |
| Automatic reminder delivery | Not verified | Not found in inspected source | Not found in inspected source |
| CSV/XLSX export | Not verified | No export workflow found in inspected UI/mobile DB | No export workflow found in inspected UI/server |
| Built-in backup/restore workflow | Not verified | No backup/restore workflow found in inspected UI/mobile DB | Not found in inspected app source; README tells operator to back up PostgreSQL regularly |
| Database encryption at rest | Not applicable to XLSX claim; file protection not audited | Mobile SQLite connection is explicitly created with `no-encryption` | PostgreSQL deployment encryption is environment/operator dependent; no application-level DB encryption claim established |

## Detailed findings

### Android and shared application source

The inspected `public/index.html` contains navigation and forms for Clients, Quotes, Invoices, Follow-ups, Message Templates, Goals & Analytics, Time Tracking, Projects, Tasks, Income, Expenses and Pricing Calculator.

The UI defines records for:
- Clients: name, email, phone, service, status, date added, notes.
- Projects: client, description, dates, price, payment status, project status, completion percentage and notes.
- Quotes: client, title, amount, status, issue date, validity, description and notes.
- Invoices: client, project, invoice number, title, amount, payment status, issue date, due date and notes.
- Follow-ups: client, project, type, date, priority, status and note.
- Time entries: project/client, description, work date, start/end, duration, billable flag and hourly rate.

The dashboard aggregates income, pending income, expenses, profit, active clients/projects, pending tasks, follow-ups due today and upcoming deadlines. The goals page shows target/progress and monthly paid/partial income trend. These are summaries of entered records; they are not proof of bank reconciliation or accounting-grade financial statements.

The server API provides authenticated CRUD for clients, projects, tasks, income, expenses, quotes, invoices, follow-ups, templates, goals and time entries. The dashboard endpoint computes summary figures. This establishes record management, not external payment collection, invoice delivery, or automatic client messaging.

### Export and backup

A targeted source search and review of the inspected UI, mobile database API, server routes and repository tree found no CSV/XLSX export, data download, built-in backup, or restore route/workflow. This is a scoped negative finding, not proof that no such function exists in any separate distribution or unpublished artifact.

The Self-Hosted README states that PostgreSQL should be backed up regularly. This is an operator responsibility/instruction; it does not document an in-app backup scheduler, backup file format, or tested restore procedure.

### Android local storage security

The mobile database setup creates the SQLite connection with the encryption mode string `no-encryption`. Do not advertise encrypted local database storage based on this source. This finding requires a security/product decision before making any stronger data-protection statement.

### Self-Hosted repository limitation

The separate `freelance-command-center-selfhosted` repository exposed only README.md in its current repository tree. The detailed implementation audit therefore relies on the source repository `freelance-command-center`, whose README identifies it as the Self-Hosted Edition and whose package/server/migrations describe Node.js, Express and PostgreSQL. Confirm that the currently sold ZIP matches this audited source commit before treating the audit as release-specific.

### Excel edition limitation

The actual Excel workbook and Starter Kit XLSX files were not available in the inspected GitHub source. No feature, formula, data-validation, dashboard, export, or protection claim about the paid Excel files is certified by this audit. Inspect the exact current Payhip downloads before publishing an Excel feature matrix.

## Buyer-facing claim rules after this audit

Safe, subject to release parity:
- “Track clients, projects, tasks, quotes, invoice records, income, expenses and follow-ups.”
- “Review dashboard summaries and monthly income trends.”
- “One-time FCC purchase” only where the current checkout terms confirm it.

Do not claim without further evidence:
- “Create and send professional invoices.”
- “Automatically chase overdue clients.”
- “Accept or process payments.”
- “Export all your data.”
- “Built-in backup and restore.”
- “Encrypted local database” for Android.
- “Accounting software” or tax/accounting compliance.
- Feature parity between the free Hatchable preview and any paid edition.

## Required verification before sales-page changes

1. Obtain and inspect the exact current Excel XLSX + Starter Kit files.
2. Confirm the current Android APK corresponds to the inspected source and test core workflows on a clean install.
3. Confirm the current Self-Hosted sales ZIP corresponds to the inspected source; run install, migration, CRUD, restart, backup and restore acceptance tests on a disposable test database.
4. Decide whether Android's unencrypted SQLite is acceptable for release; do not silently change encryption or migration behaviour without a data-safety plan.
5. If export or backup is added, design per-edition formats and restore validation first; do not promise support before tests pass.

## Decision

**No product code, prices, or public sales copy changed.** This is a documentation-only audit. The largest verified marketing strengths are the breadth of manual business-record tracking and follow-up organization. The most important unverified buyer-confidence areas are Excel artifact parity, export, backup/restore, invoice document delivery, and Android local-data protection.
