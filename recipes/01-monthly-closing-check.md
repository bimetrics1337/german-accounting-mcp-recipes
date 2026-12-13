# Recipe 01: Monthly Closing Pre-Check (Read-Only)

- **Access Mode:** Read-only (`mcp:read`)
- **Built-in Server Prompt:** `monatsabschluss_vorbereiten`
- **Official Public Skill:** [monatsabschluss-pruefen.md](https://bimetrics.de/skills/monatsabschluss-pruefen.md)

## Goal

Audit a target month in bimetrics before handing data over to a German tax advisor (`Steuerberater`) via DATEV EXTF. This workflow never modifies data.

## Public MCP Tools Used

- `list_companies`
- `get_company_context`
- `get_export_check`
- `search_transactions`
- `get_open_tasks`
- `list_cash_books`

## Copy-Paste Prompt (Claude, ChatGPT, Cursor, Antigravity)

```text
Run a strictly read-only monthly closing pre-check in bimetrics for [MONTH / YEAR].

1. Call `list_companies` first and confirm which company to audit (if multiple companies are connected, ask me before continuing).
2. Inspect company context (`get_company_context`), DATEV export readiness (`get_export_check`), unmatched bank transactions (`search_transactions`), open tasks (`get_open_tasks`), and open cash books (`list_cash_books`).
3. Output a structured closing checklist grouped by:
   - Missing receipts & unmatched bank transactions (amount, counterparty, date)
   - Open bookkeeping tasks / clarification items
   - Open cash book periods (if cash books are used)
   - DATEV EXTF readiness summary
4. Do NOT modify or finalize any record.
```

## Boundaries

- Read-only review; does not start or download DATEV EXTF exports.
- Does not replace final review or annual financial statements (`Jahresabschluss`) by a German tax advisor.
