# Recipe 02: German VAT Return (UStVA) & ELSTER ERiC Pre-Check

- **Access Mode:** Read + Preview before write (`mcp:read`, `mcp:write`)
- **Official Public Skill:** [ustva-pruefen-und-vorbereiten.md](https://bimetrics.de/skills/ustva-pruefen-und-vorbereiten.md)

## Goal

Review ELSTER settings, inspect the German monthly or quarterly VAT return (`Umsatzsteuer-Voranmeldung`, UStVA) preview including Kz-83 impact, prepare the draft after explicit approval, and run server-side ELSTER ERiC validation.

## Public MCP Tools Used

- `list_companies`
- `get_elster_status`
- `resolve_elster_tax_number`
- `list_elster_tax_offices`
- `list_vat_returns`
- `preview_vat_return`
- `prepare_vat_return` (after explicit confirmation)
- `validate_vat_return` (server-side ERiC check)

## Copy-Paste Prompt

```text
Prepare a German UStVA pre-check in bimetrics for [PERIOD, e.g. Q1 2026 or 2026-04].

1. Call `list_companies` and confirm the target company.
2. Check ELSTER configuration via `get_elster_status` and list existing returns (`list_vat_returns`).
3. Run `preview_vat_return` for the target period and summarize:
   - Revenue lines (19%, 7%, EU B2B / reverse charge § 13b UStG)
   - Deductible input VAT (`Vorsteuer`)
   - Resulting payable or refund amount (Kz 83)
   - Open clarification items affecting Kz 83
4. Stop and wait for my explicit confirmation before calling `prepare_vat_return` or `validate_vat_return`.
```

## Boundaries

- MCP **never** transmits a UStVA directly to the German tax office (`Finanzamt`).
- Final ELSTER transmission happens explicitly in the bimetrics web app (with transfer ticket & PDF protocol where enabled) or via Mein ELSTER XML export.
- Informational technical workflow; does not constitute German tax advice (StBerG).
