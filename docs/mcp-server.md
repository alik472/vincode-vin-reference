# VinCode Public MCP Server Documentation

VinCode exposes a free, stateless, read-only **Model Context Protocol (MCP)** server at:

```text
POST https://www.vincode.app/mcp
```

> Always use the `www` host (`https://www.vincode.app/mcp`). The apex domain returns a `301` redirect, which most MCP clients do not follow on `POST` requests.

No API key, account, or session cookie is required.

## Available Read-Only Tools

| Tool | Purpose | Key Arguments | Interactive Web Tool |
| --- | --- | --- | --- |
| `calculate_copart_fees` | Exact Copart standard buyer fees (clean & non-clean titles, secured/unsecured payment, pre-bid/live-bid) | `bid_usd`, `title_type`, `payment_method?`, `bid_type?` | [Copart Fees Calculator](https://www.vincode.app/copart-fees-calculator) |
| `calculate_iaa_fees` | Exact IAAI standard non-licensed buyer fees (buyer, bid, service $105, title $20) | `bid_usd`, `bid_type?` | [IAAI Fees Calculator](https://www.vincode.app/iaai-fees-calculator) |
| `estimate_import_cost` | Full landed-cost estimate from US auction yard to port + customs duty, excise & VAT | `auction`, `bid_usd`, `destination`, `model_year?`, `fuel?`, `engine_litres?`, `yard_region?` | [Import Car from USA Calculator](https://www.vincode.app/import-car-from-usa) |
| `list_import_destinations` | Lists all 9 supported export countries, ports, typical ocean shipping, transit days & tax rules | *(none)* | [Import Destinations](https://www.vincode.app/import-car-from-usa) |
| `decode_vin` | Offline 49 CFR 565 VIN structure, check-digit validation, model year & NHTSA vPIC-verified WMI lookup | `vin` | [Free VIN Decoder](https://www.vincode.app/vin-decoder) |

## Quick `curl` Example (JSON-RPC 2.0)

```bash
curl -sS -X POST https://www.vincode.app/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "calculate_copart_fees",
      "arguments": {
        "bid_usd": 5000,
        "title_type": "non_clean",
        "payment_method": "secured",
        "bid_type": "live_bid"
      }
    }
  }'
```

## Supported Import Destinations

- **UAE** (Jebel Ali, Dubai, typical ocean ~$1,300, 30–40 days): 5% customs duty on the CIF value (car, fees and shipping), then 5% VAT on the value plus duty. — [Calculator](https://www.vincode.app/import-car-from-usa/uae)
- **UK** (Southampton, typical ocean ~$1,500, 20–30 days): 10% import duty on the CIF value, then 20% VAT on the value plus duty. — [Calculator](https://www.vincode.app/import-car-from-usa/uk)
- **Germany** (Bremerhaven, typical ocean ~$1,300, 20–30 days): 10% EU import duty on the CIF value, then 19% German VAT on the value plus duty. — [Calculator](https://www.vincode.app/import-car-from-usa/germany)
- **Netherlands** (Rotterdam, typical ocean ~$1,300, 20–30 days): 10% EU import duty on the CIF value, then 21% Dutch VAT on the value plus duty. — [Calculator](https://www.vincode.app/import-car-from-usa/netherlands)
- **Poland** (Gdańsk or Bremerhaven, typical ocean ~$1,400, 25–35 days): 10% EU import duty, excise of 3.1% (engines up to 2.0 L) or 18.6% (larger engines), then 23% VAT on the total. — [Calculator](https://www.vincode.app/import-car-from-usa/poland)
- **Lithuania** (Klaipėda, typical ocean ~$1,300, 25–35 days): 10% EU import duty on the CIF value, then 21% Lithuanian VAT on the value plus duty. — [Calculator](https://www.vincode.app/import-car-from-usa/lithuania)
- **Ukraine** (Klaipėda or Gdynia, then by road, typical ocean ~$1,500, 30–45 days): 10% duty, excise of €50 per litre of engine (petrol up to 3.0 L; €100 above) or €75 (diesel up to 3.5 L; €150 above) multiplied by the age coefficient, then 20% VAT. Electric cars: no duty, €1 per kWh excise, 20% VAT. — [Calculator](https://www.vincode.app/import-car-from-usa/ukraine)
- **Georgia** (Poti, typical ocean ~$1,400, 30–40 days): Excise from 2 April 2026: GEL 1.5 per cm³ of engine for cars up to 6 years old and GEL 4.5 per cm³ for older cars (left-hand drive; hybrids pay 40%). Customs processing and other charges are extra. — [Calculator](https://www.vincode.app/import-car-from-usa/georgia)
- **Canada** (by road (no ocean shipping), typical ocean ~$0, 5–10 days): No duty on cars built in the US, Canada or Mexico (CUSMA); 6.1% duty on others. 5% GST on the value plus duty; provincial tax is charged when you register. — [Calculator](https://www.vincode.app/import-car-from-usa/canada)

## Rate Limits & Transport Notes

- Stateless `StreamableHTTPServerTransport` (`Content-Type: application/json`, 32 KB max body).
- Default fair-use limits: 300 requests / 15 min, 5,000 requests / day per IP.
- Fee schedule last verified: **5 November 2026**.
