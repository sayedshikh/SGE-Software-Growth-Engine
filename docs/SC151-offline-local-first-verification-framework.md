# SC151 — Offline & Local-First Verification Framework

**Status:** Acceptance framework drafted; no product is certified by this document.  
**Date:** 2026-12-04  
**Scope:** Portfolio-wide evidence requirements for local persistence, offline workflows, synchronization, conflict handling, backup/restore, updates and privacy.

## 1. Purpose and non-negotiable rule

This framework turns the general engineering guide into repeatable release-level acceptance evidence.

A product may be described only at the level demonstrated by its exact artifact, version, platform and test environment. A local database dependency, self-hosted deployment model, offline design goal, passing unit test or marketplace listing is not proof of complete offline capability or local-first data ownership.

This document defines test cases and evidence fields. It does not report that any test below has been executed or passed.

## 2. Evidence vocabulary

| Label | Meaning | Allowed use |
|---|---|---|
| Verified PASS | Test executed against an identified artifact/environment; expected result observed and evidence retained | Claim only the exact tested behavior and scope |
| Verified FAIL | Test executed and expected result not achieved | Record defect and block affected claim/release gate |
| Partial | Some steps or supported paths passed; others were not tested or failed | State the exact supported subset |
| Owner-reported | Owner supplied a statement or observation without reproducible test evidence | Attribute it; do not present as independent verification |
| Source-observed | Source/configuration inspected; runtime behavior not proven | Describe implementation evidence, not user-facing acceptance |
| Planned | Requirement or design intention only | Do not market as implemented |
| Not tested | No acceptable execution evidence | Do not infer pass or fail |
| Not applicable | Explicit rationale explains why the case does not apply to this edition | Keep rationale in the record |

A PASS record must include exact product/edition/version, artifact SHA-256, platform/device/OS, environment, test date/time, preconditions, numbered steps, expected result, observed result, logs/screenshots or machine-readable output, tester, limitations and linked defect IDs.

## 3. Release-level test matrix

### LF — Local persistence and lifecycle

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| LF-01 | Clean first launch | Install exact release into a clean supported environment; reach documented initial state without pre-existing user data | Artifact hash, environment, startup result |
| LF-02 | Local create/read | Create representative records, close/reopen app; records remain complete and readable | Record IDs and before/after counts |
| LF-03 | Local update/delete | Update/delete records; restart; resulting state matches documented behavior | Record assertions and logs |
| LF-04 | Process termination | Terminate app at controlled safe points around writes; no silent corruption or unreported loss | Reproduction steps, integrity checks |
| LF-05 | Storage failure | Exercise documented storage-full/write-failure handling; clear error and existing data protection | Error logs and data checks |
| LF-06 | App lifecycle | Background/resume, process recreation and supported device restart preserve documented state | Device matrix and lifecycle trace |

### OF — Offline core workflows

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| OF-01 | Cold offline launch | Disable network before clean launch; app opens into documented offline state | Network isolation method, startup trace |
| OF-02 | Offline reads | Read previously available records with network unavailable | Record IDs and observed values |
| OF-03 | Offline writes | Each documented offline write is saved locally, queued or explicitly blocked as specified | UI state, persistence and queue record |
| OF-04 | Workflow boundary | Every core workflow classified offline-supported, limited or online-required | Workflow inventory and outcomes |
| OF-05 | Offline exports | Claimed offline exports are complete and usable | Export hash and format validation |
| OF-06 | Offline error clarity | Online-only action fails clearly without implying success | UI capture and expected/observed result |

### SY — Synchronization and network recovery

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| SY-01 | Reconnect after queued writes | Offline edits reach intended destination exactly as specified | Queue state and local/server comparison |
| SY-02 | Pull remote changes | Remote changes appear locally according to documented policy | Source and resulting version IDs |
| SY-03 | Interrupted sync | Interrupted transfer retries without silent loss or duplicate logical operations | Attempt IDs, idempotency evidence |
| SY-04 | Repeated retry | Temporary failures and recovery follow bounded, observable retry behavior | Timestamped retry trace |
| SY-05 | Partial failure | Multi-item sync reports successful and failed items accurately | Per-item outcomes |
| SY-06 | Ordering/dependencies | Final state respects declared operation dependencies | Operation sequence and assertions |

### CR — Conflict resolution and concurrency

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| CR-01 | Same-record concurrent edit | Two disconnected sessions edit one record; documented policy is applied | Initial versions, edits, final state |
| CR-02 | Independent-field edit | Concurrent field changes follow documented merge/conflict policy | Field-level before/after |
| CR-03 | Delete vs update | Delete/update collision is explicit; no silent data loss | Conflict trace and final state |
| CR-04 | Duplicate submission | Repeated write/retry does not duplicate logical operation unless intended | Operation identity/idempotency evidence |
| CR-05 | User-mediated conflict | Both versions and consequences are visible and recoverable | UI capture and resolution record |

### BR — Backup, restore and portability

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| BR-01 | Backup creation | Backup output is complete and integrity-checked | Backup hash and manifest |
| BR-02 | Clean restore | Restore into clean supported environment; app and data usable | Restore logs and data comparison |
| BR-03 | Relationship integrity | Linked records, references, attachments and metadata survive restore | Referential checks |
| BR-04 | Interrupted restore | Recovery does not report false success or destroy only valid copy | Recovery steps and logs |
| BR-05 | Export portability | Export is usable without original hosted service where promised | Export specification and parse |
| BR-06 | Backup compatibility | Prior supported backup restores into current supported version | Source/target versions and result |

### UP — Upgrade, migration and rollback

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| UP-01 | In-place upgrade | Populated supported prior release upgrades without violating data/settings invariants | Both hashes and assertions |
| UP-02 | Interrupted upgrade | Controlled interruption follows documented recovery/rollback contract | Recovery trace and integrity |
| UP-03 | Schema migration | Only explicitly approved migrations run in disposable test environment | Migration IDs/hashes, approval, logs |
| UP-04 | Rollback compatibility | Documented rollback/forward-recovery behavior is verified | Exact procedure and resulting state |
| UP-05 | Offline update | Claimed offline update installs from local bundle and verifies authenticity/integrity | Bundle hash/signature and trace |

### SP — Security, privacy and data ownership

| ID | Test | Acceptance condition | Evidence |
|---|---|---|---|
| SP-01 | Data-flow inventory | Identify local data, outbound data, destinations and triggers | Versioned data-flow map |
| SP-02 | Credential handling | Secrets are not exposed in backups/exports/logs except where explicitly designed and protected | Redacted inspection |
| SP-03 | Local protection | Encryption/access-control claims verified on supported platforms; key ownership documented | Configuration and platform test |
| SP-04 | Device-loss scenario | Access to local artifacts after device loss is understood and protections verified | Threat-model test |
| SP-05 | Telemetry/network behavior | Observed network behavior matches privacy docs and user settings | Capture method, endpoints/categories, consent |
| SP-06 | Data deletion/retention | Deletion/retention/export behavior verified across local, backup and synced copies | Lifecycle trace and exceptions |

## 4. Product applicability and current evidence status

This planning register reflects reviewed project records. Not verified means evidence is missing from the reviewed material, not that a capability is absent.

| Product / edition | Known project context | First acceptance focus | Current status |
|---|---|---|---|
| Freelance Command Center Android | Historical Capacitor SQLite timeout and shared connection-readiness direction; repository inspection found SQLite/PostgreSQL inconsistency | Identify exact commercial APK/source branch and active adapter; LF, OF, then BR/UP | Blocked pending release identity and database-path reconciliation; no offline acceptance claimed |
| FCC Self-Hosted v1.0.1 | Separate repository README describes Node/Express/PostgreSQL; current artifact not inspected in this batch | Exact ZIP/hash, deployment identity; LF, BR, UP, SP; OF only for promised workflows | Not tested in this batch |
| FCC Excel Toolkit | Spreadsheet edition; workbook artifact not inspected in this batch | Formula/workflow integrity, compatibility, local file persistence and backup/export semantics | Not tested in this batch |
| RechnungPilot DE | German-first self-hosted direction; A23 CSV preview is documented as non-persistent (commitAllowed=false); recorded environment lacked PostgreSQL runtime acceptance | Controlled source/runtime identity; persistent workflows, install/update, backup/restore and integrity | Not verified; preview is not persistence evidence |
| SubAI Pro | Desktop subtitle workflow and local-first product direction; current release artifact not inspected here | Exact release identity; files/settings/history persistence, provider/offline boundaries and privacy/network behavior | Not tested in this batch |
| CleanSubtitle AI | PRD includes external AI providers; current runtime/data flow not inspected here | Separate local file handling from remote provider calls; network-loss behavior, temp-file retention and timestamp/ID integrity | Not tested in this batch |
| CRM & Automation Center Enterprise | Hatchable v22 recorded active; v23 draft and migrations 008–012 restricted | Approved runtime identity; tenant persistence, backup/restore, sync boundaries and migration safety | Not tested; v23/migrations remain NO-GO absent review/approval |
| SGE Starter | Research/discovery workflows and source/connector concepts; current build/network contracts not audited here | Distinguish local session state from persisted data; external-source calls, offline boundaries and evidence persistence | Not tested in this batch |

## 5. Product-specific test planning rules

1. Freeze product identity before testing: edition, version, artifact, SHA-256, source branch/commit, supported OS/runtime and configuration.
2. Convert actual product promises into testable workflows. Do not test or advertise a broad offline promise when only a narrow read-only subset is intended.
3. Separate local-only behavior from network/provider-dependent behavior. This is especially important for AI-provider integrations and hosted SaaS features.
4. Use disposable test data and isolated environments. Never test destructive recovery or migrations on production/customer databases.
5. Obtain explicit owner approval before tests that write to a live service, send external requests, change an account, incur cost or risk data loss.
6. Keep migration approval separate from offline testing. No migration/seed command is authorized by this framework.
7. Report each test as PASS, FAIL, PARTIAL, NOT TESTED or NOT APPLICABLE with traceable evidence.

## 6. Required evidence record template

- Test ID:
- Product / edition:
- Version:
- Artifact filename:
- SHA-256:
- Source commit / branch:
- Platform / device / OS:
- Runtime / database / plugin versions:
- Environment and network conditions:
- Test date/time and timezone:
- Tester:
- Preconditions:
- Steps:
- Expected result:
- Observed result:
- Status (PASS / FAIL / PARTIAL / NOT TESTED / N/A):
- Logs / screenshots / output references:
- Data integrity checks:
- Defect or follow-up ID:
- Limitations:
- Approved by (if approval required):

## 7. Release and marketing claim gates

A product may use a narrow offline claim only when the exact advertised workflow passes relevant OF tests on the supported release/platform. Synchronization claims additionally require SY and applicable CR tests. Backup/restore claims require BR-01 and BR-02 at minimum, plus relevant compatibility tests. A local-first claim requires evidence beyond local storage: data ownership, portability, dependency boundaries, control of local data and the documented role of remote services must be established.

Never use one successful test as blanket proof of all offline workflows. Never use source presence, dependency presence, design intent, a passing unit suite or seller listing as a substitute for release-level evidence.

## 8. Immediate next steps

1. Resolve FCC Android exact commercial release identity and SQLite/PostgreSQL mismatch in its separate authorized engineering track. No source edits until scope is confirmed.
2. Obtain exact current artifacts and hashes for each product, with owner approval where account downloads or sensitive access are involved.
3. Select one product and one release at a time; execute the smallest safe acceptance batch in a disposable environment.
4. Record failures and unknowns; do not hide them behind aggregate pass counts.
5. Update the product evidence matrix only with traceable results and keep lifecycle status unchanged until applicable gates pass.

**SC151 status:** framework created; no product test executed, no product readiness upgraded, no live data changed, no migration/seed run, no seller account changed, no external publication, merge or deployment performed.
