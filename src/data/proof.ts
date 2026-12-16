/* ---------- Case study stats ----------
   Source: the "proof/case-study-stats.md" doc in the In Motion Digital project (16 Dec 2026).
   Rules from that doc:
   - Clinic: keep the client unnamed until the owner says yes ("Skin and laser clinic"). No location or currency, so it reads for any market.
   - Pearl jewellery brand: always anonymous, and say plainly it's e-commerce, not a clinic.
   - Show "Results from one client; yours will vary." wherever results appear. */

export const resultsNote = 'Results from one client; yours will vary.';

export const clinicCase = {
  label: 'Skin and laser clinic',
  built: 'Website, booking system and back office',
  window: 'First 5 weeks after launch, no ads running',
  headline: { value: '2 in 3', text: 'bookings now come in online, without a single call or message.' },
  afterHours: { value: '1 in 3', text: 'online bookings came in while the clinic was closed: evenings, early mornings and weekends.' },
  rows: [
    { label: 'Booked while the clinic was closed', value: '1 in 3' },
    { label: 'Online bookings a week', value: '7 → 14' },
    { label: 'New clients who booked online', value: '6 of 6' },
    { label: 'Online bookings in the first 5 weeks', value: '47' },
  ],
  clinicRows: [
    { label: 'Bookings made online', value: '2 in 3' },
    { label: 'Online bookings a week', value: '7 → 14' },
    { label: 'New clients who booked online', value: '6 of 6' },
    { label: 'Client reviews on the new site', value: '148' },
    { label: 'Earliest and latest booking', value: '5am · 11pm' },
  ],
  quote: 'It was a breath of fresh air to deal with a service provider who is genuine.',
  quoteBy: 'Clinic owner',
};

export const pearlCase = {
  label: 'Pearl jewellery brand · Online store',
  built: 'Store rebuild, ad creative and Meta ads',
  headline: { value: '+308%', text: 'monthly revenue in about 11 weeks' },
  rows: [
    { label: 'Average order value', value: '+70%' },
    { label: 'Conversion rate', value: '+155%' },
    { label: 'Return on ad spend', value: '2x' },
    { label: 'Best month vs. entire online history', value: '+14%' },
  ],
};
