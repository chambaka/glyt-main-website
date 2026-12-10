/** Common international dial codes. Default for GoLyt corridor: Tanzania. */
export const DEFAULT_DIAL_ISO = 'TZ'

export const DIAL_CODES = [
  { iso: 'TZ', name: 'Tanzania', dial: '+255' },
  { iso: 'KE', name: 'Kenya', dial: '+254' },
  { iso: 'UG', name: 'Uganda', dial: '+256' },
  { iso: 'RW', name: 'Rwanda', dial: '+250' },
  { iso: 'BI', name: 'Burundi', dial: '+257' },
  { iso: 'ZM', name: 'Zambia', dial: '+260' },
  { iso: 'MW', name: 'Malawi', dial: '+265' },
  { iso: 'MZ', name: 'Mozambique', dial: '+258' },
  { iso: 'ZA', name: 'South Africa', dial: '+27' },
  { iso: 'NG', name: 'Nigeria', dial: '+234' },
  { iso: 'GH', name: 'Ghana', dial: '+233' },
  { iso: 'ET', name: 'Ethiopia', dial: '+251' },
  { iso: 'AE', name: 'United Arab Emirates', dial: '+971' },
  { iso: 'SA', name: 'Saudi Arabia', dial: '+966' },
  { iso: 'IN', name: 'India', dial: '+91' },
  { iso: 'CN', name: 'China', dial: '+86' },
  { iso: 'JP', name: 'Japan', dial: '+81' },
  { iso: 'KR', name: 'South Korea', dial: '+82' },
  { iso: 'SG', name: 'Singapore', dial: '+65' },
  { iso: 'MY', name: 'Malaysia', dial: '+60' },
  { iso: 'TH', name: 'Thailand', dial: '+66' },
  { iso: 'ID', name: 'Indonesia', dial: '+62' },
  { iso: 'AU', name: 'Australia', dial: '+61' },
  { iso: 'NZ', name: 'New Zealand', dial: '+64' },
  { iso: 'GB', name: 'United Kingdom', dial: '+44' },
  { iso: 'IE', name: 'Ireland', dial: '+353' },
  { iso: 'DE', name: 'Germany', dial: '+49' },
  { iso: 'FR', name: 'France', dial: '+33' },
  { iso: 'IT', name: 'Italy', dial: '+39' },
  { iso: 'ES', name: 'Spain', dial: '+34' },
  { iso: 'NL', name: 'Netherlands', dial: '+31' },
  { iso: 'BE', name: 'Belgium', dial: '+32' },
  { iso: 'CH', name: 'Switzerland', dial: '+41' },
  { iso: 'AT', name: 'Austria', dial: '+43' },
  { iso: 'SE', name: 'Sweden', dial: '+46' },
  { iso: 'NO', name: 'Norway', dial: '+47' },
  { iso: 'DK', name: 'Denmark', dial: '+45' },
  { iso: 'FI', name: 'Finland', dial: '+358' },
  { iso: 'PL', name: 'Poland', dial: '+48' },
  { iso: 'PT', name: 'Portugal', dial: '+351' },
  { iso: 'GR', name: 'Greece', dial: '+30' },
  { iso: 'TR', name: 'Türkiye', dial: '+90' },
  { iso: 'US', name: 'United States', dial: '+1' },
  { iso: 'CA', name: 'Canada', dial: '+1' },
  { iso: 'MX', name: 'Mexico', dial: '+52' },
  { iso: 'BR', name: 'Brazil', dial: '+55' },
  { iso: 'AR', name: 'Argentina', dial: '+54' },
  { iso: 'CL', name: 'Chile', dial: '+56' },
  { iso: 'CO', name: 'Colombia', dial: '+57' },
  { iso: 'EG', name: 'Egypt', dial: '+20' },
  { iso: 'MA', name: 'Morocco', dial: '+212' }
]

export const DIAL_CODE_OPTIONS = DIAL_CODES.map((row) => ({
  ...row,
  label: `${row.dial} · ${row.name}`,
  value: row.iso
}))

export function dialCodeByIso(iso) {
  return DIAL_CODES.find((row) => row.iso === iso) || DIAL_CODES.find((row) => row.iso === DEFAULT_DIAL_ISO)
}

export function formatInternationalPhone(iso, nationalNumber) {
  const dial = dialCodeByIso(iso)?.dial || '+255'
  const local = String(nationalNumber || '').replace(/\D/g, '').replace(/^0+/, '')
  if (!local) return ''
  return `${dial} ${local}`
}
