# 17-Digit VIN Decoder, Check-Digit Formula & Model Year Chart (1980–2039)

Every passenger vehicle and light truck sold in the United States since 1981 carries a standardized **17-character Vehicle Identification Number (VIN)** governed by **49 CFR Part 565**. The letters `I`, `O`, and `Q` are never used to avoid confusion with `1` and `0`.

- **Free Online VIN Decoder & NHTSA Recall Lookup:** [https://www.vincode.app/vin-decoder](https://www.vincode.app/vin-decoder) · [https://www.vincode.app/recall-check](https://www.vincode.app/recall-check)
- **Android VIN Scanner & Fee Calculator App:** [VIN Check & Decoder by VinCode (Google Play)](https://play.google.com/store/apps/details?id=app.vincode.calculator)

## VIN Character Positions (1–17)

| Position | Component | Meaning |
| --- | --- | --- |
| **1** | Country / region | Where the manufacturer is registered: 1, 4, 5 and 7 = United States, 2 = Canada, 3 = Mexico, J = Japan, K = South Korea, W = Germany. |
| **2–3** | Manufacturer | Positions 1–3 together form the World Manufacturer Identifier (WMI), assigned to one maker and vehicle type. |
| **4–8** | Vehicle descriptor | Manufacturer-coded details such as model line, body style, restraint system, engine and gross weight rating. |
| **9** | Check digit | A 0–9 or X calculated from the other 16 characters. It catches typos and many fake VINs. |
| **10** | Model year | A letter or number for the model year. The codes repeat every 30 years (see the table below). |
| **11** | Assembly plant | The factory that built the vehicle. Plant codes are defined by each manufacturer. |
| **12–17** | Serial number | The production sequence number that makes the VIN unique. |

## Where to Find the VIN on a Vehicle

1. Lower corner of the windshield on the driver’s side, readable from outside the car
2. Sticker or plate on the driver’s door jamb (open the door)
3. Title, registration card and insurance card
4. Engine bay, often on the firewall or the front of the frame on trucks
5. Seller’s listing or the dealer’s window sticker

> Always compare the windshield VIN against the driver's door-jamb sticker and the paper title before paying. Mismatches are a primary sign of [VIN cloning or tampering](https://www.vincode.app/stolen-car-vin-check).

## Model Year Chart (Position 10 — 1980 to 2039)

For passenger cars and light trucks, **Position 7** resolves the 30-year cycle: a **numeric** 7th character indicates **1980–2009**, while a **letter** in position 7 indicates **2010–2039**.

| Code | Early Cycle (Pos 7 = Digit) | Late Cycle (Pos 7 = Letter) |
| :---: | :---: | :---: |
| `A` | 1980 | 2010 |
| `B` | 1981 | 2011 |
| `C` | 1982 | 2012 |
| `D` | 1983 | 2013 |
| `E` | 1984 | 2014 |
| `F` | 1985 | 2015 |
| `G` | 1986 | 2016 |
| `H` | 1987 | 2017 |
| `J` | 1988 | 2018 |
| `K` | 1989 | 2019 |
| `L` | 1990 | 2020 |
| `M` | 1991 | 2021 |
| `N` | 1992 | 2022 |
| `P` | 1993 | 2023 |
| `R` | 1994 | 2024 |
| `S` | 1995 | 2025 |
| `T` | 1996 | 2026 |
| `V` | 1997 | 2027 |
| `W` | 1998 | 2028 |
| `X` | 1999 | 2029 |
| `Y` | 2000 | 2030 |
| `1` | 2001 | 2031 |
| `2` | 2002 | 2032 |
| `3` | 2003 | 2033 |
| `4` | 2004 | 2034 |
| `5` | 2005 | 2035 |
| `6` | 2006 | 2036 |
| `7` | 2007 | 2037 |
| `8` | 2008 | 2038 |
| `9` | 2009 | 2039 |

## Check Digit Validation (Position 9 — 49 CFR 565.15(c))

1. Transliterate letters: `A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, J=1, K=2, L=3, M=4, N=5, P=7, R=9, S=2, T=3, U=4, V=5, W=6, X=7, Y=8, Z=9`.
2. Multiply each of the 17 positions by weight `[8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2]`.
3. Sum the products and take `sum mod 11`. If the remainder is `10`, position 9 must be `X`; otherwise it must equal the digit `0–9`.

Run our zero-dependency validator locally:
```bash
node scripts/validate-vin.mjs 1FA6P8CF9H5300001
```

Interactive guide & year lookup: [https://www.vincode.app/vin-year-chart](https://www.vincode.app/vin-year-chart) · [https://www.vincode.app/where-is-the-vin-number](https://www.vincode.app/where-is-the-vin-number)
