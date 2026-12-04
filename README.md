# VinCode Open VIN, WMI, State Title & Auction Fee Reference

Open, citation-backed vehicle identification data, **Model Context Protocol (MCP)** documentation, 49 CFR 565 VIN validation code, and 2026 Copart/IAAI buyer fee schedules maintained by **[VinCode](https://www.vincode.app)**.

- **Web App (Free VIN Decoder, Recall Check & Reports):** [https://www.vincode.app](https://www.vincode.app)
- **Android App (21 Languages — VIN Check, Decoder & Auction Calculator):** [Google Play Store](https://play.google.com/store/apps/details?id=app.vincode.calculator)
- **Public MCP Server Endpoint:** `POST https://www.vincode.app/mcp`
- **Static Reference Site (GitHub Pages):** [https://alik472.github.io/vincode-vin-reference/](https://alik472.github.io/vincode-vin-reference/)

## What's Included in This Repository

| Resource | Description | Link |
| --- | --- | --- |
| **Public MCP Server Docs** | Connect Claude, ChatGPT, or custom agents to 5 read-only VIN & auction fee tools | [`docs/mcp-server.md`](docs/mcp-server.md) |
| **17-Digit VIN & Year Chart** | 49 CFR 565 positions, 1980–2039 model year codes, and check-digit math | [`docs/vin-year-chart-and-check-digit.md`](docs/vin-year-chart-and-check-digit.md) |
| **Verified NHTSA WMI Dataset** | 195 WMI codes across 35 makes verified against NHTSA vPIC | [`docs/wmi-reference.md`](docs/wmi-reference.md) · [`data/wmi-all.json`](data/wmi-all.json) |
| **2026 Copart & IAAI Fee Tables** | Verified 5 November 2026 buyer/bid/fixed fees + 9-country import duty rules | [`docs/copart-iaai-fees-2026.md`](docs/copart-iaai-fees-2026.md) |
| **32-State DMV & Salvage Guide** | Free official state lookups, salvage thresholds, and inspection rules | [`docs/state-vin-checks.md`](docs/state-vin-checks.md) |
| **Standalone VIN Validator CLI** | Zero-dependency Node.js 49 CFR 565.15(c) check-digit validator | [`scripts/validate-vin.mjs`](scripts/validate-vin.mjs) |
| **Downloadable PDF Reference Guides** | Print-ready checklists and charts with clickable links | [`pdfs/`](pdfs/) |

## Free Official Tools vs. Paid Vehicle History Reports

When checking a used car before buying:
1. **Factory Specs & Build Data (Free):** Decode any 17-character VIN instantly at [vincode.app/vin-decoder](https://www.vincode.app/vin-decoder) or via NHTSA vPIC.
2. **Open Safety Recalls (Free):** Look up active manufacturer recalls by VIN at [vincode.app/recall-check](https://www.vincode.app/recall-check).
3. **Theft & Total-Loss Salvage Check (Free):** Use the official NICB VINCheck (up to 5 lookups/day) — see [vincode.app/nicb-vin-check](https://www.vincode.app/nicb-vin-check).
4. **Auction & Import Landed Cost (Free):** Estimate total out-the-door cost before bidding at [Copart Fees Calculator](https://www.vincode.app/copart-fees-calculator), [IAAI Fees Calculator](https://www.vincode.app/iaai-fees-calculator), and [Import Car from USA](https://www.vincode.app/import-car-from-usa).
5. **Full Vehicle History Report (Paid):** For multi-state title brands, accident/damage records, odometer readings, auction history, and ownership records, inspect a [VinCode Sample Report](https://www.vincode.app/sample-report) — **$9.99** for 1 report, **$19.99** for 3 ($6.66/report), or **$29.99** for 5 ($6.00/report).

> **Used-car marketplace safety note:** Never pay for a vehicle history report through an unfamiliar link sent by a stranger messaging you on Facebook Marketplace or classifieds. Always run your own check independently through official databases or a provider you chose yourself.

## Quick CLI Usage

```bash
node scripts/validate-vin.mjs 1FA6P8CF9H5300001
```

## License

Data summaries and reference scripts are published for educational and developer use. Official fee schedules and state statutory rules change periodically—always verify final amounts with the auction house or state titling agency before transacting.
