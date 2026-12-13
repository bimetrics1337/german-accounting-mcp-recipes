import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { inspectGermanEinvoiceXml } from "../scripts/inspect-einvoice-xml.mjs"

test("inspects synthetic XRechnung 3.0 CII sample cleanly", () => {
  const xml = readFileSync(new URL("../examples/einvoice/sample-xrechnung-3.0-cii.xml", import.meta.url), "utf8")
  const res = inspectGermanEinvoiceXml(xml)
  assert.equal(res.ok, true)
  assert.equal(res.syntax, "UN/CEFACT CII")
  assert.equal(res.profile, "XRechnung 3.0 (German CIUS / EN 16931)")
  assert.equal(res.invoiceId, "XR-SAMPLE-2026-0001")
  assert.equal(res.hasLeitwegIdPattern, true)
  assert.equal(res.currency, "EUR")
  assert.equal(res.grandTotal, "2380.00")
})

test("inspects synthetic ZUGFeRD 2.5 EN 16931 CII sample cleanly", () => {
  const xml = readFileSync(new URL("../examples/einvoice/sample-zugferd-2.5-en16931-cii.xml", import.meta.url), "utf8")
  const res = inspectGermanEinvoiceXml(xml)
  assert.equal(res.ok, true)
  assert.equal(res.syntax, "UN/CEFACT CII")
  assert.equal(res.profile, "ZUGFeRD 2.5 / Factur-X EN 16931 (COMFORT)")
  assert.equal(res.invoiceId, "ZF-SAMPLE-2026-0042")
  assert.equal(res.hasLeitwegIdPattern, false)
  assert.equal(res.currency, "EUR")
  assert.equal(res.grandTotal, "5950.00")
})

test("rejects non-invoice XML safely", () => {
  const res = inspectGermanEinvoiceXml("<html><body>Not an invoice</body></html>")
  assert.equal(res.ok, false)
})
