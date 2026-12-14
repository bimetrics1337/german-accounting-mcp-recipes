# German Accounting MCP Recipes & E-Invoice Examples (bimetrics)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-bimetrics1337-german-accounting-mcp-recipes-73e4dcc8/badge.svg)](https://www.tensorblock.co/mcp/servers/github-bimetrics1337-german-accounting-mcp-recipes-73e4dcc8)


[![MCP Remote](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%7C%20OAuth%202.1-111827)](https://bimetrics.de/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Open workflow recipes, prompt playbooks, client configs, and offline EN 16931 e-invoice examples (ZUGFeRD 2.5 / Factur-X & XRechnung 3.0) for automating German GoBD bookkeeping with AI agents via the official hosted **bimetrics MCP Server** (`https://app.bimetrics.de/mcp`).

> **Scope note:** This repository contains only public documentation, workflow prompts, synthetic example XMLs, and a standalone offline XML inspector. It contains no customer data, no credentials, and no tax or legal advice (StBerG/RDG).

---

## Quick Overview: bimetrics Remote MCP Server

- **Endpoint (Streamable HTTP):** `https://app.bimetrics.de/mcp`
- **Authentication:** OAuth 2.1 Authorization Code + PKCE (S256) with CIMD (`mcp:read`, `mcp:write`, `offline_access`), scoped per company, revocable at any time
- **Server Card:** [`https://bimetrics.de/.well-known/mcp/server-card.json`](https://bimetrics.de/.well-known/mcp/server-card.json)
- **Live Tool Catalog:** [`https://bimetrics.de/mcp-catalog.json`](https://bimetrics.de/mcp-catalog.json) (MCP release `2026-12-09`, 309 to 311 live tools + 4 built-in server prompts)
- **Public Agent Skills Library:** [`https://bimetrics.de/skills`](https://bimetrics.de/skills) ([JSON index](https://bimetrics.de/skills/index.json))
- **Pricing & Trial:** Included in paid plans starting at 9 EUR/month net (7-day free trial with daily limits; no auto-renewal). See [bimetrics.de/preise](https://bimetrics.de/preise) or [English overview](https://bimetrics.de/en/ai-accounting-germany).

### Built-in Safety Boundaries (Server-Enforced)

bimetrics enforces strict preview gates and hard boundaries directly on the server:

1. **Preview before commit:** Finalizing invoices, cancellations, invoice corrections, offers, order confirmations, dunning letters, email sends, receipt deletions, monthly cash book closings, and DATEV export starts require a fresh server-side preview first.
2. **No money movement:** MCP tools never trigger SEPA bank transfers or payments.
3. **No automatic tax-office filing:** MCP can preview, prepare, and validate German UStVA drafts via server-side ELSTER ERiC, but never transmits directly to the Finanzamt (submission remains explicit in the web app or Mein ELSTER).
4. **No payroll (`Lohnabrechnung`) or TSE POS:** Summarized payroll journal lists from external payroll software can be reconciled; individual employee payroll runs are outside scope.
5. **No automatic dispatch to tax advisors:** DATEV EXTF exports are downloaded explicitly by the user inside the web app.

---

## Connect in 30 Seconds

### Claude Code

```bash
claude mcp add --transport http bimetrics https://app.bimetrics.de/mcp
```

### Standard `mcp.json` (Cursor, VS Code, compatible clients)

```json
{
  "mcpServers": {
    "bimetrics": {
      "url": "https://app.bimetrics.de/mcp"
    }
  }
}
```

### Official Client Extensions & Directories

- **Claude:** Official Claude Directory (`https://claude.ai/directory/bimetrics`)
- **ChatGPT:** Official ChatGPT App Directory (with interactive invoice widget)
- **Cursor:** [`bimetrics1337/cursor-plugin`](https://github.com/bimetrics1337/cursor-plugin)
- **Google Antigravity:** [`bimetrics1337/antigravity-plugin`](https://github.com/bimetrics1337/antigravity-plugin)
- **Google Gemini CLI:** [`bimetrics1337/gemini-cli-extension`](https://github.com/bimetrics1337/gemini-cli-extension)
- **REST API & OpenAPI:** [bimetrics.de/buchhaltungssoftware-api](https://bimetrics.de/buchhaltungssoftware-api) & [developer.bimetrics.de/mcp](https://developer.bimetrics.de/mcp)

---

## Workflow Recipes (`recipes/`)

All recipes use the public bimetrics MCP tools and align with the published [Agent Skills](https://bimetrics.de/skills):

| # | Recipe | Mode | Use Case |
|---|---|---|---|
| 01 | [Monthly Closing Pre-Check](./recipes/01-monthly-closing-check.md) | Read-only | Audit missing receipts, unmatched bank lines, open cash books, and DATEV readiness before handoff |
| 02 | [UStVA & ELSTER ERiC Pre-Check](./recipes/02-ustva-elster-precheck.md) | Read + Preview | Check ELSTER status, preview Kz-83 impact, prepare draft, and run server-side ERiC validation |
| 03 | [Missing Receipts & Bank Reconciliation](./recipes/03-missing-receipts-bank-matching.md) | Read + Preview | Match unmatched bank transactions against receipts/inbox and draft supplier receipt requests |
| 04 | [Holding & Multi-Entity Weekly Report](./recipes/04-holding-multi-company-weekly-report.md) | Read-only | Cross-company liquidity, open receivables (OPOS), overdue invoices, and open tasks per legal entity |
| 05 | [E-Invoice (ZUGFeRD 2.5 & XRechnung 3.0)](./recipes/05-e-invoice-zugferd-xrechnung-workflow.md) | Read + Preview | Prepare compliant EN 16931 e-invoices and handle the 2025 to 2028 German B2B mandate |
| 06 | [Foreign-Currency SaaS & DATEV Handoff](./recipes/06-saas-reverse-charge-datev-handoff.md) | Read + Preview | Handle Stripe, AWS, OpenAI, and Wise receipts (§ 13b UStG reverse charge, FX) and prepare DATEV EXTF |

---

## Offline German E-Invoice Examples & Inspector (`examples/einvoice/`)

This repository includes two 100% synthetic EN 16931 UN/CEFACT CII XML samples (using fictitious companies and test identifiers only) plus a zero-dependency Node.js inspector script:

```bash
node scripts/inspect-einvoice-xml.mjs examples/einvoice/sample-xrechnung-3.0-cii.xml
node scripts/inspect-einvoice-xml.mjs examples/einvoice/sample-zugferd-2.5-en16931-cii.xml
```

Run the self-test suite:

```bash
npm test
```

For full technical EN 16931 + KoSIT / Mustang validation (including PDF/A-3 attachment checks, PDF-vs.-XML cross-checks, and BMF error classifications), use the free browser validator:

- **German:** [bimetrics.de/tools/e-rechnung-pruefen](https://bimetrics.de/tools/e-rechnung-pruefen)
- **English (2025 to 2028 Mandate Checker & Validator Guide):** [bimetrics.de/en/e-invoice-validator-germany](https://bimetrics.de/en/e-invoice-validator-germany)

---

## English & German Documentation Links

- [AI Accounting Software in Germany (English)](https://bimetrics.de/en/ai-accounting-germany)
- [GmbH & UG Accounting in Germany (English)](https://bimetrics.de/en/gmbh-accounting-germany)
- [Freelancer & Kleinunternehmer Accounting (English)](https://bimetrics.de/en/freelancer-accounting-germany)
- [MCP & App Parity Explorer (German)](https://bimetrics.de/mcp#paritaets-matrix)
- [DATEV & MCP Guide (German)](https://bimetrics.de/datev-mcp)
- [Public Procedural Documentation / Verfahrensbeschreibung (German)](https://bimetrics.de/rechtliches/verfahrensbeschreibung)
- [Machine-readable facts: `llms.txt`](https://bimetrics.de/llms.txt) & [`llms-full.txt`](https://bimetrics.de/llms-full.txt)

---

## Kurzübersicht (Deutsch)

Dieses öffentliche Repository sammelt praxisnahe **MCP-Workflow-Rezepte** (Monatsabschluss, UStVA/ERiC-Vorprüfung, Beleg- & Bankabgleich, Holding-Wochenreport, E-Rechnung, SaaS/Reverse-Charge & DATEV-EXTF-Vorbereitung) sowie **synthetische ZUGFeRD-2.5- und XRechnung-3.0-Beispiel-XMLs** inklusive lokalem Node.js-Inspektor für den gehosteten bimetrics MCP-Server (`https://app.bimetrics.de/mcp`).

---

## Trademarks & Legal Notice

DATEV is a registered trademark of DATEV eG. Claude is a trademark of Anthropic. ChatGPT is a trademark of OpenAI. Microsoft and Azure are trademarks of the Microsoft group of companies. Named brands belong to their respective owners; no official partnership exists. All accounting and tax workflow examples are general technical information and do not constitute tax or legal advice under German law (StBerG/RDG).

Licensed under the [MIT License](./LICENSE).
