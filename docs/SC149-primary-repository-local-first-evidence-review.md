# SC149 — Primary Repository Evidence Review: Local-First / Offline Claims

**Status:** Source inspection completed for the currently accessible repository files. No application code changed, no runtime tests executed, and no public article approved.
**Purpose:** Determine whether the evidence supports claims about local-first behavior, offline operation, persistence, data ownership and recovery.

## 1. RechnungPilot DE — repository evidence

Inspected the private repository `sayedshikh/rechnungpilot-de`, default branch `main`.

### README evidence
The current `README.md` identifies the repository as the private engineering workbench and states that the verified V175 evidence workbench is being prepared for a controlled source import; the repository currently contains only the bootstrap document. It lists German-first commercial edition, self-hosted operation and data sovereignty as engineering principles. It explicitly marks commercial readiness **NOT READY** and separates cryptographic publisher verification, runtime isolation, PostgreSQL validation and legal/compliance evidence into separate gates.

### Interpretation
- The repository README supports the existence of documented product principles and explicit readiness restrictions.
- It does **not** contain the source implementation or acceptance evidence needed to substantiate local persistence, offline startup, offline workflows, backup/restore, synchronization, update behavior or technical enforcement of data sovereignty.
- The prior SGE public story describing A23 CSV preview and test totals is a historical project summary, not a substitute for the current source repository or a fresh test run.
- No architecture or offline acceptance document was found at the inspected conventional paths (`docs/ARCHITECTURE.md`, `docs/architecture.md`, `docs/OFFLINE.md`, `docs/backup-restore.md`). This is limited to those exact paths; it is not a claim that no other records exist anywhere.

## 2. Freelance Command Center — repository evidence

Inspected the private repository `sayedshikh/freelance-command-center`, default branch `main`, including `README.md`, `package.json`, `db.js`, `server.js`, `auth.js`, `scripts/migrate.js`, `capacitor.config.json` and `.env.example`.

### Directly observed facts
- `package.json` includes Capacitor Android and Capacitor Community SQLite dependencies, as well as `pg`, `sqlite` and `sqlite3`.
- `capacitor.config.json` sets `webDir` to `dist-web`.
- The inspected `db.js` imports `sqlite3` and `sqlite`, opens a local file named `app_final.sqlite`, and implements a query adapter that translates numbered placeholders to SQLite placeholders.
- The inspected `server.js` imports this `db.js` adapter and uses it for application and authentication data operations.
- The inspected `auth.js` stores sessions through the same `db.query` adapter.
- The inspected `scripts/migrate.js` instead imports `pg`, creates a PostgreSQL pool from `DATABASE_URL`, and applies SQL migration files to PostgreSQL.
- The inspected `.env.example` describes a PostgreSQL `DATABASE_URL`.
- The inspected `README.md` describes the package as a Node.js + Express + PostgreSQL adaptation, says PostgreSQL 14+ is required, and documents PostgreSQL setup and backup.
- The `package.json` scripts include `migrate` and `seed`; no such commands were run in this review.

### Material source inconsistency requiring engineering resolution
The inspected README, `.env.example` and migration runner describe a PostgreSQL-backed self-hosted edition, while the inspected runtime `db.js` and its consumers use a local SQLite file. The migration runner targets PostgreSQL, but the application runtime module shown here opens SQLite. This is a source-level mismatch in the inspected files, not proof of which database path is active in every release or deployment.

Before any database, offline or self-hosted marketing claim is updated, the owner/engineering track must establish:
1. Which repository/branch/version is the intended commercial artifact.
2. Which database adapter is authoritative for that exact build.
3. Whether PostgreSQL migrations are compatible with the runtime schema and whether SQLite is an intended separate target.
4. Whether Android uses the native SQLite plugin or the Node SQLite adapter in the actual packaged build.
5. Which data directory is used, how it persists across updates/reinstalls, and how backups/restores work.
6. Whether the application requires a network connection for any workflow, authentication, license validation, update or external dependency.

Do not “fix” this mismatch by guessing or silently changing code. It is an engineering issue to be resolved in its own approved technical workflow.

### Offline evidence boundary
A local SQLite file in source is evidence of a configured local database path in that inspected module. It does not, by itself, prove that the complete application works offline, that the deployed app actually uses that module, that data survives all lifecycle events, or that backups are recoverable.

The presence of Capacitor dependencies and a webDir setting is not proof of a tested Android offline build.

## 3. Separate self-hosted repository

The repository `sayedshikh/freelance-command-center-selfhosted` README identifies a separate Node.js / Express / PostgreSQL edition, but its inspected README is only a short edition description. No architecture/offline/backup documents were found at the exact conventional paths checked in this review. Do not conflate this repository with the SQLite-backed files inspected in `freelance-command-center`.

## 4. Updated evidence matrix

| Claim | Evidence now available | Status |
|---|---|---|
| RechnungPilot DE is intended to be German-first and self-hosted | Current private README | Documented design principle |
| RechnungPilot DE is fully offline-capable | No source/runtime acceptance in current repository | Not verified |
| RechnungPilot DE backup/restore works | No current test evidence inspected | Not verified |
| FCC inspected runtime module opens local SQLite file | `db.js` source | Verified source fact for inspected file |
| FCC complete application works offline | No end-to-end offline test | Not verified |
| FCC Android uses native SQLite successfully | Dependencies/config only; no fresh device acceptance | Not verified |
| FCC self-hosted edition uses PostgreSQL | README/config/migration runner say PostgreSQL, but runtime adapter mismatch exists | Conflicting source evidence; resolve before claim |
| FCC data ownership / recoverability | No complete backup/restore or data-flow acceptance evidence inspected | Not verified |

## 5. Editorial decision

**Do not draft or publish a product-comparison article that claims either product is offline-ready.** The available primary sources reveal important limitations and a database-adapter inconsistency that must be resolved first.

A general educational article about the distinction between local-first, self-hosted and offline-capable software remains possible, but it must be framed as a neutral engineering guide and must not imply that the two products demonstrate complete offline acceptance.

## 6. Next technical evidence request

### RechnungPilot DE
Provide/locate the controlled source import and approved evidence workbench, then inspect architecture records and tests for offline workflows, PostgreSQL runtime validation, data storage, backup/restore and update/install behavior.

### Freelance Command Center
Resolve the SQLite/PostgreSQL source mismatch in the correct engineering branch and exact release target. Then obtain a fresh acceptance record covering Android build identity, database adapter, airplane-mode startup, create/read/update/delete, app restart, backup/restore, failure recovery and network re-enable.

## 7. Safety and scope
No source code was edited. No migration, seed, database write, build, install, device test, external request, deployment or merge was performed. The findings are source inspection only, not runtime acceptance.
