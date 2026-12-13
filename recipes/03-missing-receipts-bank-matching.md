# Recipe 03: Missing Receipts & Bank Reconciliation

- **Access Mode:** Read + Preview before write
- **Built-in Server Prompt:** `fehlende_belege_finden` / `zahlungseingaenge_abgleichen`
- **Official Public Skill:** [fehlende-belege-finden.md](https://bimetrics.de/skills/fehlende-belege-finden.md)

## Goal

Identify bank transactions without a matching invoice or receipt, check the receipt inbox for unprocessed files, review match suggestions, and optionally preview supplier receipt request emails before sending.

## Public MCP Tools Used

- `list_companies`
- `search_transactions`
- `search_documents`
- `search_inbox_mails`
- `get_match_suggestions`
- `preview_receipt_request_mail` (server-enforced preview gate)

## Copy-Paste Prompt

```text
Find missing receipts for unmatched bank transactions in bimetrics for [DATE RANGE].

1. Call `list_companies` and select the target company.
2. Search unmatched bank transactions (`search_transactions`), open receipts (`search_documents`), and receipt inbox messages (`search_inbox_mails`).
3. Fetch candidate matches with `get_match_suggestions` and present a table sorted by highest amount first:
   - Booking date, counterparty, amount, currency
   - Likely match already in inbox/documents vs. genuinely missing receipt
4. For genuinely missing supplier invoices, ask which ones I want to request and show `preview_receipt_request_mail` before any email is sent.
```

## Boundaries

- No email is ever sent without a fresh server-side preview.
- No SEPA payment or bank transfer can be initiated through MCP.
