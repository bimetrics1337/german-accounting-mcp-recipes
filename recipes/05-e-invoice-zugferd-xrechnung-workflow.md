# Recipe 05: German E-Invoice Workflow (ZUGFeRD 2.5 & XRechnung 3.0)

- **Access Mode:** Read + Server-Enforced Preview before Finalizing
- **Standards:** EN 16931, ZUGFeRD 2.5 / Factur-X, XRechnung 3.0 (CII / UBL)

## German B2B E-Invoicing Mandate Timeline (§ 14 UStG)

| Effective Date | Statutory Rule |
|---|---|
| **Since 1 Jan 2025** | All German businesses must be able to **receive and GoBD-archive** structured EN 16931 e-invoices (including Kleinunternehmer). |
| **From 1 Jan 2027** | Businesses with **> 800,000 EUR** prior-year (2026) turnover must **issue** B2B e-invoices (paper/plain PDF no longer suffices). |
| **From 1 Jan 2028** | Mandatory B2B e-invoice **issuing** applies to all German businesses (except narrow statutory exemptions such as B2C, small amounts <= 250 EUR, and § 19 Kleinunternehmer issuing exemption). |

## Copy-Paste Prompt (Prepare E-Invoice Draft in bimetrics)

```text
Help me prepare a compliant German e-invoice draft in bimetrics for [CUSTOMER NAME].

1. Call `list_companies` and confirm the issuing entity.
2. Check whether the customer contact already exists (including VAT ID / Leitweg-ID for B2G if applicable).
3. Prepare the invoice draft with line items, net amounts, applicable German VAT rate (19%, 7%, 0% reverse charge, or § 19 UStG), and payment terms.
4. Show me the full server-side preview (recipient, line items, tax note, e-invoice format ZUGFeRD 2.5 or XRechnung 3.0) and wait for my explicit confirmation before finalizing or sending.
```

## Free Offline & Browser Validation Tools

- **Local offline XML inspector (this repo):** `node scripts/inspect-einvoice-xml.mjs examples/einvoice/sample-xrechnung-3.0-cii.xml`
- **Free browser EN 16931 / KoSIT / Mustang validator (DE):** [bimetrics.de/tools/e-rechnung-pruefen](https://bimetrics.de/tools/e-rechnung-pruefen)
- **English 2025 to 2028 Mandate Checker & Validator Guide:** [bimetrics.de/en/e-invoice-validator-germany](https://bimetrics.de/en/e-invoice-validator-germany)
- **Free ZUGFeRD & XRechnung Generator:** [bimetrics.de/e-rechnungsgenerator](https://bimetrics.de/e-rechnungsgenerator)
