/**
 * Single source of truth for Vāya House branding and fictional showcase details.
 * All names, addresses, phone numbers, and .example emails are strictly fictional (RFC 2606 safe)
 * so this site is clean for commercial screenshots and client presentations with zero collisions.
 */
export const brandConfig = {
  name: 'VĀYA',
  legalName: 'Vāya House',
  tagline: 'Limestone sanctuary, wood-fired counter, and nocturnal listening bar.',
  eyebrow: 'Boutique Hotel · Fire Kitchen · Listening Bar',
  hoursLabel: '18 Suites · Open till 02:00',
  currencySymbol: '₹',
  locale: 'en-IN',
  copyrightYear: 2026,
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  address: {
    line1: '14 Solen Lane, Veran Harbour',
    line2: 'North Coast · Private Side Entry',
    note: 'Daily · Check-in 15:00 · Checkout 12:00',
  },
  hours: [
    { label: 'Courtyard & Morning', value: '07:00 – 11:00' },
    { label: 'Fire Kitchen', value: '19:00 – 22:30' },
    { label: 'Sunken Bar', value: '18:00 – 02:00' },
  ],
  contact: {
    email: 'concierge@vayahouse.example',
    phone: '+00 000 014 0200',
  },
  navLinks: [
    { label: 'Spaces', href: '#walkthrough' },
    { label: 'Compose', href: '#compose' },
    { label: 'Bar', href: '#listening' },
    { label: 'House', href: '#house' },
  ],
} as const;
