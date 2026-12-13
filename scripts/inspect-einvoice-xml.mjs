#!/usr/bin/env node
/**
 * Zero-dependency offline German E-Invoice XML Inspector (CII & UBL).
 *
 * Detects syntax (UN/CEFACT CII vs. OASIS UBL), EN 16931 / ZUGFeRD / XRechnung profile,
 * invoice number, issue date, currency, buyer reference / Leitweg-ID, and totals.
 *
 * Note: Performs structural header inspection only. For full EN 16931 + KoSIT / Mustang
 * Schematron validation, use https://bimetrics.de/tools/e-rechnung-pruefen
 */

import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"

function firstTag(xml, pattern) {
  const match = xml.match(pattern)
  return match ? match[1].trim() : null
}

function classifyProfile(guidelineId) {
  if (!guidelineId) return "Unknown profile (missing Guideline / CustomizationID)"
  const lower = guidelineId.toLowerCase()
  if (lower.includes("xrechnung_3.0")) return "XRechnung 3.0 (German CIUS / EN 16931)"
  if (lower.includes("xrechnung_2")) return "XRechnung 2.x (legacy CIUS)"
  if (lower.includes("factur-x.eu") && lower.includes("extended")) return "ZUGFeRD / Factur-X EXTENDED"
  if (lower.includes("factur-x.eu") && lower.includes("basic")) return "ZUGFeRD / Factur-X BASIC"
  if (lower.includes("peppol") && lower.includes("billing:3.0")) return "Peppol BIS Billing 3.0 (EN 16931)"
  if (lower.includes("urn:cen.eu:en16931:2017")) return "ZUGFeRD 2.5 / Factur-X EN 16931 (COMFORT)"
  return `Custom / Other (${guidelineId})`
}

export function inspectGermanEinvoiceXml(rawXml) {
  const xml = String(rawXml ?? "").trim()
  if (!xml || !xml.includes("<")) {
    return { ok: false, error: "Input does not appear to be valid XML." }
  }

  const isCii = /CrossIndustryInvoice/i.test(xml)
  const isUbl = /<(?:[a-z0-9_-]+:)?(?:Invoice|CreditNote)\b/i.test(xml) && /urn:oasis:names:specification:ubl/i.test(xml)

  if (!isCii && !isUbl) {
    return {
      ok: false,
      error: "Unsupported XML root. Expected UN/CEFACT CrossIndustryInvoice (CII) or OASIS UBL Invoice/CreditNote.",
    }
  }

  if (isCii) {
    const guidelineId = firstTag(
      xml,
      /<(?:[a-z0-9_-]+:)?GuidelineSpecifiedDocumentContextParameter>[\s\S]*?<(?:[a-z0-9_-]+:)?ID>([^<]+)<\/(?:[a-z0-9_-]+:)?ID>/i,
    )
    const invoiceId = firstTag(
      xml,
      /<(?:[a-z0-9_-]+:)?ExchangedDocument>[\s\S]*?<(?:[a-z0-9_-]+:)?ID>([^<]+)<\/(?:[a-z0-9_-]+:)?ID>/i,
    )
    const issueDate = firstTag(
      xml,
      /<(?:[a-z0-9_-]+:)?IssueDateTime>[\s\S]*?<(?:[a-z0-9_-]+:)?DateTimeString[^>]*>([^<]+)<\/(?:[a-z0-9_-]+:)?DateTimeString>/i,
    )
    const buyerReference = firstTag(xml, /<(?:[a-z0-9_-]+:)?BuyerReference>([^<]+)<\/(?:[a-z0-9_-]+:)?BuyerReference>/i)
    const currency = firstTag(xml, /<(?:[a-z0-9_-]+:)?InvoiceCurrencyCode>([^<]+)<\/(?:[a-z0-9_-]+:)?InvoiceCurrencyCode>/i)
    const grandTotal = firstTag(xml, /<(?:[a-z0-9_-]+:)?GrandTotalAmount>([^<]+)<\/(?:[a-z0-9_-]+:)?GrandTotalAmount>/i)
    const taxTotal = firstTag(xml, /<(?:[a-z0-9_-]+:)?TaxTotalAmount[^>]*>([^<]+)<\/(?:[a-z0-9_-]+:)?TaxTotalAmount>/i)
    const sellerVatId = firstTag(
      xml,
      /<(?:[a-z0-9_-]+:)?SpecifiedTaxRegistration>[\s\S]*?<(?:[a-z0-9_-]+:)?ID[^>]*schemeID="VA"[^>]*>([^<]+)<\/(?:[a-z0-9_-]+:)?ID>/i,
    )

    return {
      ok: true,
      syntax: "UN/CEFACT CII",
      guidelineId,
      profile: classifyProfile(guidelineId),
      invoiceId,
      issueDate,
      buyerReference,
      hasLeitwegIdPattern: Boolean(buyerReference && /^\d{2,12}-[A-Za-z0-9]{1,30}-\d{2}$/.test(buyerReference)),
      currency,
      taxTotal,
      grandTotal,
      sellerVatId,
      fullValidationUrl: "https://bimetrics.de/tools/e-rechnung-pruefen",
    }
  }

  const guidelineId = firstTag(xml, /<(?:[a-z0-9_-]+:)?CustomizationID>([^<]+)<\/(?:[a-z0-9_-]+:)?CustomizationID>/i)
  const invoiceId = firstTag(xml, /<(?:[a-z0-9_-]+:)?ID>([^<]+)<\/(?:[a-z0-9_-]+:)?ID>/i)
  const issueDate = firstTag(xml, /<(?:[a-z0-9_-]+:)?IssueDate>([^<]+)<\/(?:[a-z0-9_-]+:)?IssueDate>/i)
  const buyerReference = firstTag(xml, /<(?:[a-z0-9_-]+:)?BuyerReference>([^<]+)<\/(?:[a-z0-9_-]+:)?BuyerReference>/i)
  const currency = firstTag(xml, /<(?:[a-z0-9_-]+:)?DocumentCurrencyCode>([^<]+)<\/(?:[a-z0-9_-]+:)?DocumentCurrencyCode>/i)
  const grandTotal = firstTag(xml, /<(?:[a-z0-9_-]+:)?PayableAmount[^>]*>([^<]+)<\/(?:[a-z0-9_-]+:)?PayableAmount>/i)
  const taxTotal = firstTag(xml, /<(?:[a-z0-9_-]+:)?TaxAmount[^>]*>([^<]+)<\/(?:[a-z0-9_-]+:)?TaxAmount>/i)

  return {
    ok: true,
    syntax: "OASIS UBL",
    guidelineId,
    profile: classifyProfile(guidelineId),
    invoiceId,
    issueDate,
    buyerReference,
    hasLeitwegIdPattern: Boolean(buyerReference && /^\d{2,12}-[A-Za-z0-9]{1,30}-\d{2}$/.test(buyerReference)),
    currency,
    taxTotal,
    grandTotal,
    sellerVatId: null,
    fullValidationUrl: "https://bimetrics.de/tools/e-rechnung-pruefen",
  }
}

const isCli = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href
if (isCli) {
  const filePath = process.argv[2]
  if (!filePath) {
    console.error("Usage: node scripts/inspect-einvoice-xml.mjs <path-to-xml>")
    process.exit(1)
  }
  const xml = readFileSync(resolve(filePath), "utf8")
  const result = inspectGermanEinvoiceXml(xml)
  console.log(JSON.stringify(result, null, 2))
  process.exit(result.ok ? 0 : 1)
}
