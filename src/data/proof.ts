/* ---------- Case study stats ----------
   Source: the "proof/case-study-stats.md" doc in the In Motion Digital project (16 Dec 2026).
   Rules from that doc:
   - Clinic: Adamant Aesthetics. Kerry-Ann agreed in writing on WhatsApp (19 Dec 2026) to share her results and feedback and to name the clinic. No location or currency, so it reads for any market.
   - E-commerce case: always anonymous; never link results to a named project.
   - Show "Results from one client; yours will vary." wherever results appear. */

export const resultsNote = 'Results from one client; yours will vary.';

export const clinicCase = {
  label: 'Adamant Aesthetics · Skin and laser clinic',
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
  quoteBy: 'Kerry-Ann, owner of Adamant Aesthetics',
  /* Her written feedback, 19 Dec 2026, trimmed only. */
  clinicQuote: 'It removes a barrier to booking and makes the clinic accessible 24/7.',
};

export const ecommerceCase = {
  label: 'Anonymous client · E-commerce',
  headline: { value: '+635%', text: 'total sales growth over 12 weeks.' },
  rows: [
    { label: 'Overall Meta purchase ROAS', value: '4.2x' },
    { label: 'Best campaign purchase ROAS', value: '6.39x' },
    { label: 'Order growth', value: '+490%' },
    { label: 'Conversion rate growth', value: '+304%' },
    { label: 'Average order value growth', value: '+34%' },
  ],
  note: 'Sources: Shopify Analytics and Meta Ads Manager, 23 Sep–15 Dec 2026. Shopify growth vs. preceding 84 days; seasonality may affect results. Meta purchase ROAS is attributed revenue per ad spend (7-day click, 1-day view or engagement); overall ROAS is spend-weighted and rounded. Client identity withheld.',
};
