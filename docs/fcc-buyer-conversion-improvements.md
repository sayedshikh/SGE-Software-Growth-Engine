# FCC Buyer Conversion Improvements — Isolated Branch

- Base: main at 240bfcc9a3e53eb2c2b89e8b2592e0caecda3430
- Branch: fcc-buyer-conversion-improvements
- Scope: website copy/navigation only; no marketplace edits, product package edits, pricing changes, deployments, or merge.
- Home hero: free web preview is primary; edition comparison is secondary.
- Added dedicated FCC buyer FAQ with explicit unknowns around updates, data export, backup/restore, support, refunds and storage.
- Clarified Excel is a spreadsheet workbook, not a standalone mobile/web app.
- Updated comparison page price snapshot date to 18 Dec 2026 using seller-provided figures ($9.99 / $19.99 / $29); checkout remains authoritative.
- Preserved edition separation and trial-versus-download distinction.
- Not yet verified: rendered mobile/desktop appearance, live seller checkout prices, product package behavior, or CI/deployment.
- Release status: review candidate only; not merged or published.
- Follow-up audit: replaced the remaining visible “Compare FCC editions” navigation label on `site/portfolio.html` with “Compare Freelance Command Center editions”; verified the updated file on this branch. No marketplace, product-package, pricing, deployment or merge changes.
- Marketplace/trial verification pass: all six Payhip/Gumroad destination URLs and the Hatchable URL are present in the relevant buyer pages, but automated browsing could not retrieve those endpoints in this pass; link availability, live prices, checkout, package contents and trial operation remain unverified. Checked referenced local portfolio guide/page files exist on this branch. Aligned the Portfolio page's three displayed seller-provided price snapshots to 18 Dec 2026 and clarified that 14 Dec was the earlier Gumroad inspection date, not a live checkout check.
