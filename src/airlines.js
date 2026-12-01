/** Common IATA airline codes → full name (East Africa focus + major carriers). */
export const AIRLINES = {
  '4Z': 'Airlink',
  '5H': 'Coastal Aviation',
  AF: 'Air France',
  B4: 'ZanAir',
  BA: 'British Airways',
  DT: 'TAAG Angola',
  EK: 'Emirates',
  ET: 'Ethiopian Airlines',
  EY: 'Etihad Airways',
  FN: 'fastjet',
  FZ: 'flydubai',
  G9: 'Air Arabia',
  HR: 'Hahn Air',
  KQ: 'Kenya Airways',
  KL: 'KLM',
  LH: 'Lufthansa',
  LX: 'SWISS',
  MS: 'EgyptAir',
  PW: 'Precision Air',
  QR: 'Qatar Airways',
  SA: 'South African Airways',
  TC: 'Air Tanzania',
  TK: 'Turkish Airlines',
  TM: 'LAM Mozambique',
  UA: 'United Airlines',
  UI: 'Auric Air',
  VS: 'Virgin Atlantic',
  WB: 'RwandAir',
  WY: 'Oman Air',
  XU: 'African Express'
}

export function airlineNameFromCode(code) {
  if (!code) return ''
  const key = String(code).trim().toUpperCase()
  return AIRLINES[key] || ''
}

/** Pull IATA prefix from a flight number like "KQ 480" or "KQ480". */
export function airlineCodeFromFlight(flightCode) {
  if (!flightCode) return ''
  const raw = String(flightCode).trim().toUpperCase()
  const space = raw.indexOf(' ')
  if (space > 0) return raw.slice(0, space)
  const match = raw.match(/^[A-Z0-9]{2,3}(?=\d)/)
  return match ? match[0] : ''
}
