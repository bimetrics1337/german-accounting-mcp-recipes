# Recipe 06: Foreign-Currency SaaS (§ 13b UStG) & DATEV EXTF Handoff

- **Access Mode:** Read + Preview before write
- **Target Audience:** AI-native startups, GmbH/UG founders, software agencies, and expat companies using Stripe, AWS, OpenAI, Anthropic, Wise, or international SaaS tools in Germany

## Goal

Audit incoming foreign-currency SaaS invoices (USD/GBP/CHF) for German reverse-charge VAT (§ 13b UStG) and FX differences, verify consistent booking against SKR03/SKR04 accounts, and run a pre-export check before downloading the DATEV EXTF package for your German `Steuerberater`.

## Copy-Paste Prompt

```text
Audit our foreign-currency and international SaaS receipts in bimetrics for [MONTH / YEAR] and check DATEV EXTF readiness.

1. Call `list_companies` and inspect company accounting context (`get_company_context`, chart of accounts SKR03 or SKR04).
2. Search receipts (`search_documents`) from foreign SaaS/cloud vendors (e.g., AWS, OpenAI, Anthropic, Stripe, GitHub, Vercel) in the target period.
3. Flag any receipt that:
   - Missing reverse-charge (§ 13b UStG) classification for EU/non-EU B2B software services
   - Has an unmatched foreign-currency bank/card transaction or open FX difference
   - Lacks a clean PDF/e-invoice document attachment
4. Run `get_export_check` to list any remaining blockers before I trigger and download the DATEV EXTF export (`Buchungsstapel` + receipt images) inside the bimetrics web app.
5. Do not finalize bookings or start an export without showing a preview and getting my explicit approval.
```

## Boundaries & Trademarks

- The MCP assistant never downloads the DATEV EXTF archive directly; you download it explicitly in the bimetrics web app under **Settings > Exports** and send it to your tax advisor.
- DATEV is a registered trademark of DATEV eG; bimetrics is an independent software provider with standard DATEV EXTF export support and no official DATEV partnership.
- Always confirm edge-case cross-border tax treatment with your German `Steuerberater`.
