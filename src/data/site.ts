export const agencyName = 'In Motion Digital';

export const contact = {
  name: 'Matthew Denton',
  email: 'matt@inmotiondigital.agency',
  whatsappDisplay: '+27 60 802 6755',
  whatsappNumber: '27608026755',
  city: 'Cape Town',
  region: 'Western Cape',
  country: 'ZA',
  countryName: 'South Africa',
};

/* ---------- Tracking ----------
   Paste the IDs in and redeploy. Each tag only loads once its ID is filled in.
   GA_ID: the Google tag ID from Google Analytics (Admin > Data streams > View tag instructions),
   either a 'GTM-' container tag or a 'G-' measurement ID.
   META_PIXEL_ID: the number from Meta Events Manager, e.g. '123456789012345'. */
export const GA_ID = 'GTM-M8Z9Q44C';
export const META_PIXEL_ID = '1028847063594072';

/* ---------- Social profiles ----------
   Add full profile URLs. They show in the footer and tell Google these accounts are yours. */
export const socials: { label: string; url: string }[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/in_motion_digital/' },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595615517635' },
  // { label: 'LinkedIn', url: 'https://www.linkedin.com/company/...' },
];

/* Form submissions also land in the CRM as leads (Supabase function "imd-lead-intake", new CRM). */
export const CRM_INTAKE = 'https://qnabommmawrfnpiekcqz.supabase.co/functions/v1/imd-lead-intake';
/* Free growth audit bookings on /book: free times, booking, cancelling (Supabase function "imd-booking", new CRM). */
export const BOOKING_API = 'https://qnabommmawrfnpiekcqz.supabase.co/functions/v1/imd-booking';

export const wa = (text = "Hi In Motion Digital, I'd like to chat about a project for my business.") =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const projectMsg =
  "Hi In Motion Digital, I'd like a quote.\n\nBusiness name:\nWhat I need:\nWebsite or Instagram:";

/* ---------- What we build ---------- */
export type Service = { slug: string; icon: string; title: string; line: string; items: string[] };

export const services: Service[] = [
  { slug: 'websites', icon: 'browser', title: 'Custom websites', line: 'Hand-coded around your brand, fast on every phone, and built with one job: turning visitors into enquiries.', items: ['Designed around your brand', 'Fast on every device', 'Easy for you to update'] },
  { slug: 'booking', icon: 'calendar', title: 'Booking systems', line: 'Customers pick a service and a time on your own site, day or night, without a phone call or a back-and-forth.', items: ['Your services and prices', 'Live availability', 'Automatic confirmations'] },
  { slug: 'crm', icon: 'users', title: 'CRMs', line: 'Every lead, customer and conversation in one place, with follow-up reminders so no enquiry goes cold.', items: ['Drag-and-drop pipeline', 'Follow-up reminders', 'Logins for your team'] },
  { slug: 'seo', icon: 'search', title: 'SEO', line: 'Help customers find your business in Google Search and Maps.', items: ['Technical audit and fixes', 'Service page optimisation', 'Local search and reporting'] },
  { slug: 'ads', icon: 'target', title: 'Meta ads', line: 'Facebook and Instagram campaigns judged on enquiries, bookings and sales. Never on likes.', items: ['Strategy and setup', 'Pixel and tracking', 'Monthly results report'] },
  { slug: 'social', icon: 'spark', title: 'Social media management', line: 'Content planned, written and published for you, so your channels stay active and on-brand every week.', items: ['Monthly content plan', 'Posts and captions', 'Scheduling and publishing'] },
];
export const extraServices = ['Back offices and dashboards', 'Online stores', 'Logos and branding', 'Ad creative and UGC'];

export const takeoverPackages = [
  { id: 'full', name: 'Full Digital Takeover', shortName: 'Full Takeover', price: '$1,500', description: 'All six services, including SEO. We build and run them together.' },
  { id: 'custom', name: 'Custom Digital Takeover', shortName: 'Custom Takeover', price: '$750', description: 'Choose any three of the six services. SEO can be one of your three.' },
];
export const takeoverTerms = 'Three-month minimum, then month to month with 30 days\u2019 notice. Leaving before three months carries an early exit fee of one month\u2019s package fee. Your ad budget is paid directly to Meta and is not included in the package price.';
export const ownershipTerms = 'Your domain, content, customer data and ad accounts are always in your name. After your first three months, the website and systems we built are yours outright, with no transfer fee.';
export const oneOffNote = 'Just need a website? One-off builds start from $1,500.';

/* ---------- How a project runs ---------- */
export const process = [
  { t: 'Discovery call', d: 'A short call about your business, what is holding it back and what success looks like for you.' },
  { t: 'Scope in writing', d: 'You get the scope, price and timeline in writing before any work begins. No surprises.' },
  { t: 'Build', d: 'We design and build it, and you see progress throughout. Two rounds of revisions are included.' },
  { t: 'Launch and grow', d: 'We launch, train your team, then keep improving it, supporting it and running your ads.' },
];

/* ---------- Clients ---------- */
export type Client = { name: string; industry: string; logo: string; bg: string; wide?: boolean; mark?: string; fallback?: string; url?: string };
export const clients: Client[] = [
  { name: 'TNT Fitness', industry: 'Fitness', logo: '/clients/tnt.webp', bg: '#121110', wide: true },
  { name: 'Party Starters', industry: 'Events and party hire', logo: '/clients/party-starters.webp', bg: '#ffffff', url: 'https://www.partystarters.co.za' },
  { name: 'Nautical Aerial & Fitness', industry: 'Fitness', logo: '/clients/nautical.webp', bg: '#2a4560', url: 'https://www.nafts.co.za' },
  { name: 'Adamant Aesthetics', industry: 'Skin and laser clinic', logo: '/clients/adamant.webp', bg: '#faf6f2', wide: true, url: 'https://www.adamantaesthetics.co.za' },
  { name: 'Harlan', industry: 'Jewellery', logo: '/clients/harlan.webp', bg: '#fbf7f2', wide: true },
  { name: 'My Au Pairs', industry: 'Childcare agency', logo: '/clients/my-au-pairs.svg', bg: '#eef3f7', mark: 'My Au Pairs' },
  { name: 'Creative Pearls', industry: 'Handmade jewellery', logo: '/clients/creative-pearls.webp', bg: '#ffffff', url: 'https://creativepearls.co.za' },
];

/* ---------- Numbers (keep these real) ----------
   roas: fill in value once total client ad spend is confirmed (client sales / ad spend).
   A stat with value 0 is hidden. */
export const stats: { value: number; decimals?: number; prefix: string; suffix: string; label: string; note?: string }[] = [
  { value: 0, decimals: 1, prefix: '', suffix: 'x', label: 'Average return on client ad spend' },
  { value: 100, prefix: '', suffix: '%', label: 'Custom-coded. Zero templates.' },
  { value: 4, prefix: '2–', suffix: '', label: 'Weeks from deposit to a live website' },
  { value: 24, prefix: '<', suffix: 'h', label: 'To your written plan and quote' },
];

/* ---------- Work ---------- */
export type Shot = { src: string; alt: string; kind: 'phone' | 'post' | 'desktop'; caption: string };
export type Result = { value: string; label: string };

/* A client's own review. Only add real reviews, in the client's words; trim, never reword. */
export type VideoReview = {
  name: string;
  role: string;
  business: string;
  projectSlug?: string;
  video: string;
  poster: string;
  captions: string;
  width: number;
  height: number;
  /** ISO date the client recorded or sent it. */
  date: string;
  duration: string; // ISO 8601, e.g. PT1M55S
  quote: string;
  transcript: string;
};

export const videoReviews: VideoReview[] = [
  {
    name: 'Kerry-Ann',
    role: 'Owner',
    business: 'Adamant Aesthetics',
    projectSlug: 'adamant-aesthetics',
    video: '/reviews/adamant-review.mp4',
    poster: '/reviews/adamant-review-poster.jpg',
    captions: '/reviews/adamant-review.vtt',
    width: 478,
    height: 850,
    date: '2026-12-06',
    duration: 'PT1M55S',
    quote:
      'Matt just blew me away because he was so kind and on it and consistent. It was a breath of fresh air to deal with a service provider who is genuine. He was accommodating. He was professional. I can highly, highly recommend him.',
    transcript:
      'OK, just a quick shout out between clients. So Matt Denton from In Motion Digital redid my business\'s website and integrated an online booking system. So basically, I just wanted to give my website and the business a facelift, if you want to call it that, and make it easier for clients to get onto the booking site, find exactly what it is they need, what they\'re looking for, and just make it seamless for them in terms of booking. And Matt just blew me away because he was so kind and on it and consistent. And yeah, he was just very human. And this year, I\'ve been through, like I have been scammed in business, like it\'s been a rough year. And it was so nice and refreshing. It was a breath of fresh air to deal with someone in a service industry or deal with a service provider who is genuine, genuine kind. He was accommodating. He was professional. So I can highly, highly recommend him. And I\'m loving my new website, my booking system. So yeah, if you guys need a referral for a web developer, then let me know. I\'m happy to vouch for Matt. And I\'ll share his details as well, along with this reel because also times are tough. We\'re, you know, the economy is, we\'re struggling here. So if we can support some small businesses, like that\'s changing our lives, you know, as opposed to supporting the big corporations. And yes, maybe AI can do some of the stuff, but it all ends up looking the same, doesn\'t it? So, okay, that\'s a really long shout out. Hey Matt, good job. Five stars.',
  },
];

/* Written reviews, cleaned of filler words only. Never change what the client meant. */
export type TextReview = { name: string; role: string; business: string; projectSlug?: string; initials: string; photo?: string; paragraphs: string[] };

export const textReviews: TextReview[] = [
  {
    name: 'Riana Smith',
    role: 'Owner',
    business: 'Creative Pearls',
    projectSlug: 'creative-pearls',
    initials: 'RS',
    photo: '/reviews/riana.webp',
    paragraphs: [
      'I can really recommend Matt. He is excellent at what he does and takes pride in his work.',
      'Since he took over my website, things have really changed, and I get a lot of compliments from my old and existing clients.',
      "I'm not tech savvy, so anything I ask him, he can sort out. Matt spends time on your website. He is in constant contact with you, suggesting things to change and try. And my sales have increased since he took over.",
      "He's very nice to work with. I hope you make use of him.",
    ],
  },
  {
    /* Written feedback sent on WhatsApp, 19 Dec 2026, with permission to share and name the clinic. Trimmed only. */
    name: 'Kerry-Ann',
    role: 'Owner',
    business: 'Adamant Aesthetics',
    projectSlug: 'adamant-aesthetics',
    initials: 'KA',
    paragraphs: [
      'I think the new system makes a big difference in accessibility. Clients can now Google the clinic, find the website and book directly without having to first contact me on WhatsApp and wait for a response.',
      "It's a much smoother, more convenient process for both the client and myself. It removes a barrier to booking and makes the clinic accessible 24/7.",
      "Messages coming in after hours or over weekends could easily get missed or delayed. There's always the possibility that someone would simply book elsewhere rather than wait for a response.",
      'The automated reminder emails are definitely a useful feature. They make the process more professional and help keep appointments front of mind.',
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  tag: 'Our own brand' | 'Client' | 'Ongoing client' | 'New client';
  year: string;
  summary: string;
  lesson: string;
  services: string[];
  url?: string;
  urlLabel?: string;
  tone: 'harlan' | 'pearls' | 'tnt' | 'nafts' | 'party' | 'adamant' | 'aupairs';
  shots: Shot[];
  /* Leave empty until real numbers are in. Nothing renders while it is empty. */
  results: Result[];
  brief: string;
  built: { title: string; body: string }[];
  facts: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    slug: 'harlan',
    name: 'Harlan',
    kind: 'Jewellery gift brand',
    tag: 'Our own brand',
    year: '2026',
    summary:
      'Our in-house brand. A guided build-your-box experience where the customer picks three pieces, a box, a note and a delivery date. We run the site, the offer and the Meta ads with our own budget.',
    lesson: 'Every ad tactic we recommend has been tested on our own budget first.',
    services: ['Shopify', 'Guided booking flow', 'Meta ads', 'Creative'],
    tone: 'harlan',
    shots: [
      { src: '/work/harlan-shop.webp', alt: 'Harlan shop on a phone: product cards for the Layered Necklace Set, Triple Knot Bracelet and resin necklaces, each with its price and an Add to Cart button', kind: 'phone', caption: 'Large photos, clear prices and one button per piece, so buying takes a single tap.' },
      { src: '/work/harlan-reviews.webp', alt: 'Harlan reviews section on a phone: "Loved across South Africa", rated 4.9 from 24 reviews, with verified buyer reviews', kind: 'phone', caption: 'Verified reviews up front. A 4.9 rating does the convincing before the customer has to ask.' },
    ],
    results: [],
    brief:
      'A gift is a considered purchase from a brand the buyer has never heard of. Harlan had to feel personal and trustworthy from the first screen, and turn ad traffic into a finished gift box in a few taps.',
    built: [
      { title: 'A guided flow instead of a catalogue', body: 'Pick three pieces, choose the box, add a note, choose delivery speed and a date. Each step asks one question, so nobody gets stuck choosing.' },
      { title: 'Organised around the customer\'s reason', body: 'Birthday, anniversary, for Mom, just because. Visitors start from their own situation, not a product list.' },
      { title: 'Ads on our own budget', body: 'Meta campaigns, creative and offers tested with our own money and measured on purchases, not reach.' },
    ],
    facts: [
      { label: 'Platform', value: 'Shopify' },
      { label: 'Flow', value: '6 guided steps' },
      { label: 'Traffic', value: 'Meta ads' },
      { label: 'Run by', value: 'In Motion Digital' },
    ],
  },
  {
    slug: 'party-starters',
    name: 'Party Starters',
    kind: 'Party and event hire',
    tag: 'Client',
    year: '2026',
    summary:
      'A custom website and full back office for a party hire company. Customers build a party list and request a quote, and the team runs services, prices, photos and quote requests from their own admin portal.',
    lesson: 'A website the owner runs herself, with every quote landing on her phone.',
    services: ['Custom website', 'Back office', 'Quote system', 'Google reviews', 'SEO'],
    url: 'https://www.partystarters.co.za',
    urlLabel: 'partystarters.co.za',
    tone: 'party',
    shots: [
      { src: '/work/ps-home.webp', alt: 'Party Starters homepage on a phone: "Making every EVENT unforgettable" in rainbow letters above a pink party setup', kind: 'phone', caption: 'Bright, branded and unmistakably theirs, with every service one tap away.' },
      { src: '/work/ps-myparty.webp', alt: 'My Party quote list on a phone with two items, an estimated total and a Request my quote button', kind: 'phone', caption: 'My Party: customers build a list, see an estimate and request a quote. No checkout.' },
      { src: '/work/ps-services.webp', alt: 'Party Starters services section with cards for jumping castles and slush machines and their starting prices', kind: 'phone', caption: 'Every service with its own photos, options and prices, all editable from the back office.' },
      { src: '/work/ps-reviews.webp', alt: 'Party Starters Google reviews section showing a 5.0 rating and customer reviews', kind: 'phone', caption: 'Google reviews pulled in automatically, so new ones appear without lifting a finger.' },
    ],
    results: [],
    brief:
      'Party Starters had a WordPress site that was hard to find on Google and hard to update. They wanted to vet every booking before confirming it, show off their setups, and change photos and prices themselves without calling a developer.',
    built: [
      { title: 'A quote list instead of a checkout', body: 'Customers add castles, slush, popcorn, gelato and more to "My Party", choose flavours and options, and see an estimated total. Their request goes to the owner by email and WhatsApp so she can check availability before anything is booked.' },
      { title: 'Their own back office', body: 'A private admin portal with its own login. From one place the team handles quote requests, keeps a client list, edits services, prices, packages and flavours, uploads photos, and updates the homepage announcement and Our Story page. Changes show on the live site straight away.' },
      { title: 'Google reviews that update themselves', body: 'New Google reviews appear on the site automatically, with the option to hide any they would rather not feature.' },
      { title: 'Built to be found', body: 'A page for every service with proper search data, and every old WordPress link redirected to its new page, so nothing they had built up on Google was lost.' },
    ],
    facts: [
      { label: 'Platform', value: 'Custom build' },
      { label: 'Back office', value: '8 admin sections' },
      { label: 'Bookings', value: 'Quote requests' },
      { label: 'Reviews', value: 'Auto from Google' },
    ],
  },
  {
    slug: 'adamant-aesthetics',
    name: 'Adamant Aesthetics',
    kind: 'Skin and laser clinic',
    tag: 'Client',
    year: '2026',
    summary:
      'A full rebuild for a skin and laser clinic, with online booking built in. Clients choose their treatment and a time, the slot is held straight away, and the owner confirms personally. She runs bookings, treatments, prices and her before and after gallery from her own back office.',
    lesson: 'Real prices, real results and booking in a few taps.',
    services: ['Custom website', 'Online booking', 'Back office', 'SEO'],
    url: 'https://www.adamantaesthetics.co.za',
    urlLabel: 'adamantaesthetics.co.za',
    tone: 'adamant',
    shots: [
      { src: '/work/ad-home.webp', alt: 'Adamant Aesthetics homepage on a phone: "Skin that feels truly cared for." with Book an appointment and See prices buttons', kind: 'phone', caption: 'A calm, premium first impression with booking and prices one tap away.' },
      { src: '/work/ad-book.webp', alt: 'Adamant Aesthetics booking page on a phone with three steps: treatment, day and time, your details', kind: 'phone', caption: 'Online booking in three steps. The slot is held straight away and confirmed by the owner.' },
      { src: '/work/ad-treatments.webp', alt: 'Adamant Aesthetics treatments section showing treatment cards with prices', kind: 'phone', caption: '11 treatments with real prices, durations and what each one treats.' },
      { src: '/work/ad-results.webp', alt: 'Adamant Aesthetics before and after section showing chemical peel results', kind: 'phone', caption: 'Before and after results, managed by the clinic from the back office.' },
    ],
    results: [],
    brief:
      'Kerry-Ann runs her clinic on her own. Most clients found her on Google, messaged her on WhatsApp, and were then sent to a separate booking link, so there was an extra step before anyone could book. Messages after hours and over weekends could be missed, and her old site did little to build trust. She wanted a site that shows her work and prices honestly, takes bookings while she is with a client, and lets her stay in control of her diary.',
    built: [
      { title: 'Online booking, built in', body: 'Clients pick their treatments, a free day and time, and add their details. The slot is held straight away and Kerry-Ann confirms each booking personally by email. Payment happens at the clinic.' },
      { title: 'Her own back office', body: 'A private admin area with its own login, where she manages bookings, treatments and prices, opening hours and time off, the before and after gallery, reviews and the text on the site.' },
      { title: 'Prices and advice up front', body: 'Every treatment has its own card with its price, duration and what it treats, so clients arrive informed and ready to book.' },
      { title: 'Proof that sells', body: 'Before and after results and client reviews sit right on the homepage, with WhatsApp a tap away on every page.' },
    ],
    facts: [
      { label: 'Platform', value: 'Custom build' },
      { label: 'Booking', value: 'Online, owner-confirmed' },
      { label: 'Treatments', value: '11 with prices' },
      { label: 'Back office', value: 'Owner-managed' },
    ],
  },
  {
    slug: 'my-au-pairs',
    name: 'My Au Pairs & Nannies',
    kind: 'Childcare agency',
    tag: 'Client',
    year: '2026',
    summary:
      'A platform that connects families with verified au pairs and nannies. Caregivers create profiles, every check is shown with the date it was completed, and families browse for free and buy a Search Pass when they are ready to make contact.',
    lesson: 'Trust you can see, and a business model built in.',
    services: ['Web app', 'Accounts and profiles', 'Online payments', 'Back office'],
        tone: 'aupairs',
    shots: [
      { src: '/work/map-home.webp', alt: 'My Au Pairs and Nannies homepage on a phone: "Exceptional childcare starts with exceptional people."', kind: 'phone', caption: 'A clear promise for families, with separate paths for au pairs and nannies.' },
      { src: '/work/map-verified.webp', alt: 'Verified badge section listing ID verified, First Aid certificate, background cleared and references confirmed', kind: 'phone', caption: 'One Verified badge, with every check listed and dated on each profile.' },
      { src: '/work/map-pricing.webp', alt: 'My Au Pairs pricing page: browse for free, Search Pass 30 days for R495 once-off', kind: 'phone', caption: 'Browse free, then pay once for a Search Pass to see contact details.' },
      { src: '/work/map-search.webp', alt: 'Section for families with cards for finding an au pair or a nanny', kind: 'phone', caption: 'Families choose au pair or nanny and search with confidence.' },
    ],
    results: [],
    brief:
      'Steph wanted families to trust the caregivers they find, and to run the agency without a pile of admin. That meant real profiles, checks families could see for themselves, and a way to earn from the platform from day one, on a small budget.',
    built: [
      { title: 'Profiles with dated checks', body: 'Each nanny and au pair profile shows exactly what has been checked: ID, First Aid, background and references, each with the date it was completed.' },
      { title: 'Accounts for families and caregivers', body: 'Caregivers sign up and build their profile. Families create a free account to browse every profile and its checklist.' },
      { title: 'A paid Search Pass', body: 'Families pay once, online, to unlock phone numbers and email addresses for 30 days. It never renews automatically.' },
      { title: 'A back office for the owner', body: 'Steph reviews caregivers and their checks before profiles go live, and manages the platform from her own admin area.' },
    ],
    facts: [
      { label: 'Platform', value: 'Custom web app' },
      { label: 'Accounts', value: 'Families and caregivers' },
      { label: 'Payments', value: 'Search Pass, online' },
      { label: 'Checks', value: 'Dated on every profile' },
    ],
  },
  {
    slug: 'creative-pearls',
    name: 'Creative Pearls',
    kind: 'Handmade pearl jewellery',
    tag: 'Ongoing client',
    year: '2026',
    summary:
      'Twenty years of handmade pearl jewellery from one maker\'s studio. We refreshed the site and brand pieces and run their Meta ads.',
    lesson: 'Beauty-led, product-first ads that sell without the owner on camera.',
    services: ['Shopify', 'Brand', 'Meta ads'],
    url: 'https://creativepearls.co.za',
    urlLabel: 'creativepearls.co.za',
    tone: 'pearls',
    shots: [
      { src: '/work/pearls-hero.webp', alt: 'Creative Pearls homepage on a phone: a baroque pearl necklace and the headline "Freshwater pearls. Made to be noticed."', kind: 'phone', caption: 'One striking piece and one line. The pearls do the selling from the first screen.' },
      { src: '/work/pearls-newin.webp', alt: 'Creative Pearls "Just landed" section on a phone with pearl earrings and necklaces, prices and sold-out labels', kind: 'phone', caption: 'New pieces up front, with prices and stock on every card so shoppers know what is left.' },
      { src: '/work/pearls-maker.webp', alt: 'Creative Pearls "Meet the maker" section on a phone: Riana at her pearl stand, with "20 years. One pair of hands."', kind: 'phone', caption: 'The maker front and centre. Twenty years of craft, and the person who answers your WhatsApp.' },
    ],
    results: [],
    brief:
      'The product is beautiful and the reputation is real, but the site and the ads needed to carry that story to people who had never met the maker. The creative also had to work without the owner on camera.',
    built: [
      { title: 'Pages that tell the story', body: 'Leading with "20 years, one pair of hands" and the fact that every piece is finished in her own studio.' },
      { title: 'Brand pieces', body: 'A cleaned-up logo and packaging stickers, so an order looks as considered as the jewellery inside it.' },
      { title: 'Meta ads without a face on camera', body: 'Product-led creative: close-ups, hands, packaging and the maker\'s story told in text.' },
    ],
    facts: [
      { label: 'Platform', value: 'Shopify' },
      { label: 'Scope', value: 'Site, brand, ads' },
      { label: 'Status', value: 'Ongoing' },
    ],
  },
  {
    slug: 'tnt-fitness',
    name: 'TNT Fitness',
    kind: 'Boxing, strength and self-defence',
    tag: 'Client',
    year: '2026',
    summary:
      'A full rebuild for a training studio. Real members, real results and real coaches, built to turn a scroll into a booked first session.',
    lesson: 'Proof from real clients, and booking one tap away on every screen.',
    services: ['Website', 'Copywriting'],
    tone: 'tnt',
    shots: [
      { src: '/work/tnt-home.webp', alt: 'TNT Fitness homepage on a phone: members boxing outdoors, headline "You won\'t leave the same." and a booking button', kind: 'phone', caption: 'Real members, one line that sticks, and booking one tap away.' },
      { src: '/work/tnt-fight.webp', alt: 'TNT Fitness section with photo cards for each type of class', kind: 'phone', caption: 'Every offer shown with photos of the real group, not stock.' },
      { src: '/work/tnt-schedule.webp', alt: 'TNT Fitness weekly schedule with today highlighted', kind: 'phone', caption: 'The week at a glance, with today highlighted on its own.' },
    ],
    results: [],
    brief:
      "The studio's strongest selling points were its people: members with real results and coaches who know them by name. None of that came through on the old site. The new one had to show it and still get people booking in one tap.",
    built: [
      { title: 'Real people from the first second', body: 'The hero is members training at dusk, with one line: "You won\'t leave the same." Times and the first-session price sit right under it.' },
      { title: 'A results board', body: 'Before-and-after results from nine members next to reviews in their own words. Proof beats promises.' },
      { title: 'Practitioners up front', body: 'The coaches are introduced by name, with their experience, so a nervous first-timer knows who will look after them.' },
      { title: 'Booking everywhere', body: 'A sticky booking bar on every screen, plus a direct message button to the owner.' },
    ],
    facts: [
      { label: 'Look', value: 'Dark, photo-led' },
      { label: 'Booking', value: 'One tap' },
      { label: 'Year', value: '2026' },
    ],
  },
  {
    slug: 'nafts',
    name: 'Nautical Aerial & Fitness',
    kind: 'Aerial and fitness studio',
    tag: 'Client',
    year: '2026',
    summary:
      'An editorial site built around real photography, with a specialty for every kind of client, so a serious studio stops looking like a hobby class.',
    lesson: 'Every visitor sees herself in the list before she sees a price.',
    services: ['Website'],
    url: 'https://www.nafts.co.za/',
    urlLabel: 'nafts.co.za',
    tone: 'nafts',
    shots: [
      { src: '/work/nafts-home.webp', alt: 'Nautical Aerial & Fitness homepage on a phone with a black and white studio photo and a booking button', kind: 'phone', caption: 'Real studio photography and booking one tap away.' },
      { src: '/work/nafts-specialties.webp', alt: 'Specialties section listing youth, active ageing, pre and post-natal, mobility and rehab support', kind: 'phone', caption: 'Specialties. Each kind of client finds herself before she finds a price.' },
      { src: '/work/nafts-contact.webp', alt: 'Contact and booking section with a map and studio hours', kind: 'phone', caption: 'Map, hours and booking, always in reach.' },
    ],
    results: [],
    brief:
      'The studio needed to show real credentials and premium positioning, and speak to more than young, flexible people: older clients, pre and post-natal clients and rehab patients too.',
    built: [
      { title: 'Real photos, not stock', body: 'Black-and-white studio photography on deep navy, so the work speaks for itself.' },
      { title: 'Specialties up front', body: 'Active ageing, pre and post-natal, mobility and rehab support listed plainly, so every kind of client sees herself first.' },
      { title: 'Simple pricing', body: 'Clear cards with one marked best value, and every button leads to a booking.' },
    ],
    facts: [
      { label: 'Look', value: 'Editorial' },
      { label: 'Booking', value: 'WhatsApp' },
      { label: 'Year', value: '2026' },
    ],
  },
];

export const faqs = [
  {
    q: 'Do you specialise in one industry?',
    a: 'No. We work with service businesses, clinics, retailers, event companies, agencies and more. If you have customers to win and admin to simplify, we can help.',
  },
  {
    q: 'Why custom-built instead of a template?',
    a: 'Templates make you bend your business to fit them, and they look like everyone else. We build around how you actually work, so it does exactly what you need, loads fast and looks like your brand, not a theme.',
  },
  {
    q: 'What does it cost?',
    a: 'Full Digital Takeover includes all six services for $1,500 a month. Custom Digital Takeover lets you choose three, including SEO if you want it, for $750 a month. One-off websites start from $1,500.',
  },
  {
    q: 'Is there a contract or minimum term?',
    a: takeoverTerms,
  },
  {
    q: 'Who owns the website?',
    a: ownershipTerms + ' One-off builds are yours outright once paid.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most websites go live two to four weeks after we have your content. Systems like CRMs and back offices depend on what they need to do, and your timeline is in your proposal.',
  },
  {
    q: 'Where is your team based?',
    a: 'We work remotely with businesses in the United States, the United Kingdom and South Africa. Calls are booked in your time zone, and you always have a direct line to the founder.',
  },
];
