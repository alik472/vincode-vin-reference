#!/usr/bin/env node
// Standalone 49 CFR 565.15(c) VIN Check-Digit Validator & Model Year Decoder
// Full interactive VIN Decoder & NHTSA Recall Check: https://www.vincode.app/vin-decoder

const WEIGHTS = [8, 7, 6, 5, 4, 3, 2, 10, 0, 9, 8, 7, 6, 5, 4, 3, 2];
const VALUES = { A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9 };
const YEAR_CODES = 'ABCDEFGHJKLMNPRSTVWXY123456789';

export function validateVin(raw) {
  const vin = String(raw || '').trim().toUpperCase();
  if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin)) {
    return { valid: false, error: 'VIN must be 17 characters (A-Z, 0-9, excluding I, O, Q).' };
  }
  const sum = [...vin].reduce((s, ch, i) => s + (/\d/.test(ch) ? Number(ch) : VALUES[ch]) * WEIGHTS[i], 0);
  const expected = sum % 11 === 10 ? 'X' : String(sum % 11);
  const yi = YEAR_CODES.indexOf(vin[9]);
  const pos7IsDigit = /\d/.test(vin[6]);
  return {
    vin,
    valid_check_digit: vin[8] === expected,
    expected_check_digit: expected,
    wmi: vin.slice(0, 3),
    vds: vin.slice(3, 8),
    model_year_candidates: yi >= 0 ? [1980 + yi, 2010 + yi] : [],
    likely_model_year: yi >= 0 ? (pos7IsDigit ? 1980 + yi : 2010 + yi) : null,
    plant_code: vin[10],
    serial: vin.slice(11),
    full_decode_url: 'https://www.vincode.app/vin-decoder',
  };
}

if (process.argv[2]) {
  console.log(JSON.stringify(validateVin(process.argv[2]), null, 2));
} else {
  console.log('Usage: node scripts/validate-vin.mjs <17-CHAR-VIN>');
}
