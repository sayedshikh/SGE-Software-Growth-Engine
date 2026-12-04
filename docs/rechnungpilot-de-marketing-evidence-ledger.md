# RechnungPilot DE — Marketing-Evidence-Ledger

Stand: 04.12.2026  
Geltungsbereich: öffentliche Produktkommunikation und dokumentierte Engineering-Nachweise.  
Dieses Ledger trennt Produktziele, implementierte Arbeit und tatsächlich ausgeführte Prüfungen. Ein Eintrag mit Status „In Arbeit“ oder „Nicht verifiziert“ darf nicht als bestätigte Produkteigenschaft beworben werden.

## Claim-Ledger

| Marketingaussage | Beleg / Grundlage | Status | Zulässige Formulierung |
|---|---|---|---|
| RechnungPilot DE fokussiert Eingangsrechnungsmanagement und Accounts Payable | Festgelegter Produktumfang und Projektarchitektur | Verifiziert als Produktumfang | „Produktprojekt für Eingangsrechnungsmanagement und Accounts-Payable-Prozesse“ |
| Modular Monolith mit TypeScript, Node.js, PostgreSQL und Prisma | Dokumentierte Architekturentscheidung | Verifiziert als Architekturentscheidung; vollständige Produktionsimplementierung nicht dadurch bewiesen | „Die festgelegte Zielarchitektur basiert auf …“ |
| Self-Hosted-Betrieb | Produktprinzip und Zielbetriebsmodell; Installations- und Produktionsabnahme offen | In Arbeit | „Self-Hosted ist ein zentrales Entwicklungsziel“ |
| Lokale Datenkontrolle / Data Sovereignty | Produktprinzip; vollständige Datenfluss- und Sicherheitsabnahme offen | In Arbeit | „Entwickelt mit dem Ziel lokaler Datenkontrolle“ |
| Vollständiger Offline-Betrieb | Kein vollständiger Ende-zu-Ende-Abnahmenachweis im vorliegenden Ledger | Nicht verifiziert | Nicht als verfügbare Funktion behaupten |
| Perpetual License | Festgelegtes kommerzielles Zielmodell; Lizenzimplementierung und Vertragsbedingungen nicht als abgeschlossen nachgewiesen | In Arbeit | „Perpetual License ist das vorgesehene Lizenzmodell“ |
| Windows Native CI: MSVC-Build und effektive Named-Pipe-DACL-Prüfung | GitHub Actions Run 47428133095, Commit 5cc282ece4b47f853aef7fac456f3cfff46fdc7b; 11/11 Workflow-Schritte erfolgreich | Verifiziert, eng begrenzter Testumfang | „Ein nativer Adapter-Build und ein effektiver DACL-Smoke-Test wurden im Windows-CI erfolgreich ausgeführt“ |
| Windows Named-Pipe-Verbindung zwischen getrennten Prozessen | FU414-Testcode ergänzt; für den letzten Stand ist kein zugehöriger erfolgreicher Windows-CI-Lauf dokumentiert | In Arbeit / Pending | Nicht als bestanden bewerben |
| Produktive Windows-Dienstisolation und echte Service-SID | Im CI wurde eine synthetische SID verwendet; keine produktive Dienstinstallation nachgewiesen | Nicht verifiziert | Keine Sicherheitsgarantie oder Dienstisolation behaupten |
| Node-API-Integration und vollständiger Host-Witness-End-to-End-Betrieb | Kein fertiger Node-API-Addon-Build bzw. vollständiger Integrationsnachweis im isolierten CI-Harness | Nicht verifiziert | Nicht als integriert darstellen |
| GoBD-, XRechnung- oder EN-16931-Konformität | Keine unabhängige Konformitätsprüfung oder Zertifizierung im vorliegenden Nachweisstand | Nicht verifiziert | Keine Konformitätsbehauptung aufstellen |
| Produktionsreife oder kommerzielle Verfügbarkeit | Keine abgeschlossene Production Acceptance oder kommerzielle Freigabe dokumentiert | Nicht verifiziert | „Aktive Entwicklung und technische Validierung“ |

## Technische Nachweislinks

- Windows-CI-Lauf mit 11/11 Schritten: https://github.com/sayedshikh/rechnungpilot-de/actions/runs/47428133095
- Windows-CI-Workflow und weitere Läufe: https://github.com/sayedshikh/rechnungpilot-de/actions
- Produktrepository: https://github.com/sayedshikh/rechnungpilot-de
- Isolierter Windows-CI-Arbeitszweig: https://github.com/sayedshikh/rechnungpilot-de/tree/ci/windows-native-acceptance-harness-2026-12-04

## Freigaberegeln für Marketing

1. Nur Aussagen mit Status „Verifiziert“ dürfen als nachgewiesene Eigenschaft formuliert werden; der jeweilige Geltungsbereich muss genannt bleiben.
2. Architekturentscheidungen sind keine Implementierungs- oder Produktionsnachweise.
3. „In Arbeit“, „Pending“ und „Nicht verifiziert“ dürfen nicht in verkaufsfördernde Erfolgsbehauptungen umformuliert werden.
4. Keine Aussage zu Compliance, Sicherheit, Offline-Fähigkeit, Performance oder Produktionsreife ohne eigenständigen Nachweis.
5. Bei jeder neuen Produktfreigabe sind Claim, Beleg, Testlauf/Commit und zulässige Formulierung gemeinsam zu aktualisieren.

## Offene Nachweise

- FU414: tatsächlicher Windows-CI-Lauf für den unabhängigen Prozess-zu-Prozess-Pipe-Austausch.
- Windows-Identitäts- und Allow/Deny-Tests mit realen, kontrolliert provisionierten Sicherheitsidentitäten.
- Native Node-API-Implementierung und Host-Witness-End-to-End-Integration.
- Vollständige Installations-, Offline-, Backup-/Restore- und Produktionsabnahme.
- Unabhängige fachliche und rechtliche Prüfungen, bevor Compliance-Aussagen verwendet werden.

**Freigabestatus:** Dieses Ledger ist ein Transparenz- und Redaktionsartefakt. Es erteilt keine Produkt-, Sicherheits-, Compliance- oder kommerzielle Freigabe.
