# Recipe 04: Holding & Multi-Company Weekly Report (Read-Only)

- **Access Mode:** Read-only (`mcp:read`)
- **Official Public Skill:** [holding-multi-firma-wochenreport.md](https://bimetrics.de/skills/holding-multi-firma-wochenreport.md)

## Goal

Generate a single weekly executive digest across multiple German entities (for example Holding GmbH + operating GmbH/UG) inside one bimetrics account without switching tabs manually.

## Copy-Paste Prompt

```text
Create a read-only weekly executive finance report across all connected companies in bimetrics.

1. Call `list_companies` to enumerate every authorized legal entity in this OAuth session.
2. For each company separately, inspect:
   - Current bank balances & recent inflows/outflows
   - Open receivables (OPOS) and overdue customer invoices
   - Open payables and unmatched bank transactions
   - Open bookkeeping tasks
3. Present one concise section per legal entity (never mix balances across companies) plus a short "Top 3 Actions This Week" list.
4. Keep the entire run strictly read-only.
```

## Relevant Resources

- [GmbH & UG Accounting in Germany (English)](https://bimetrics.de/en/gmbh-accounting-germany)
- [Multi-Accounting Overview (German)](https://bimetrics.de/funktionen/multi-accounting)
