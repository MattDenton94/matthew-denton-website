/* Service landing pages: /services/<slug>. One page per service, each aimed at one search term.
   Keep every claim here true. Related work only lists projects that actually used the service. */

export type ServicePage = {
  slug: string;
  /** Matches the slug in `services` (site.ts) so the home page cards can link here. */
  key: string;
  icon: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lede: string;
  intro: string[];
  included: { title: string; body: string }[];
  forWho: string[];
  steps: { t: string; d: string }[];
  related: string[];
  price: { headline: string; body: string };
  faqs: { q: string; a: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'web-design',
    key: 'websites',
    icon: 'browser',
    name: 'Web design',
    metaTitle: 'Custom Web Design and Development | In Motion Digital',
    metaDescription:
      'Custom-coded websites for service businesses, clinics, studios and brands. Fast on every phone, built around your brand and designed to turn visitors into enquiries.',
    h1: 'Custom web design that turns visitors into enquiries.',
    lede: 'Hand-coded websites built around your brand and your customers, fast on every phone, with a clear next step on every page.',
    intro: [
      'Most small business websites look fine and do nothing. They load slowly on a phone, bury the contact details and leave visitors guessing what to do next. A website should be your hardest-working salesperson, not a digital business card.',
      'We design and code every site from scratch. No page builders and no recycled templates, so your site looks like your business, loads fast and does exactly what you need it to do. Then we make sure people can find it, with the search engine basics done properly from day one.',
    ],
    included: [
      { title: 'Design around your brand', body: 'Layouts, colours and type chosen for your business and your customers, not picked from a theme library.' },
      { title: 'Built for phones first', body: 'Most of your visitors arrive on a phone. Every page is designed and tested on small screens before anything else.' },
      { title: 'Fast loading', body: 'Lean, hand-written code and optimised images, so pages open quickly even on a slow mobile connection.' },
      { title: 'Search engine foundations', body: 'Page titles, descriptions, structured data, a sitemap and clean headings, so Google understands what you do and where you do it.' },
      { title: 'Enquiry and booking paths', body: 'Clear calls to action, contact forms, WhatsApp buttons or online booking, depending on how your customers like to reach you.' },
      { title: 'Easy to keep current', body: 'Where you need it, an admin area to update services, prices, photos and content yourself without calling a developer.' },
    ],
    forWho: [
      'Service businesses that get most of their work from enquiries and bookings',
      'Clinics, salons, gyms and studios that need to look as professional online as they are in person',
      'Brands outgrowing a template site or a page builder that has become slow and hard to change',
      'Businesses with no website yet that want to start with one built properly',
    ],
    steps: [
      { t: 'Discovery call', d: 'We talk about your business, your customers and what the website needs to achieve.' },
      { t: 'Plan and quote', d: 'You get the pages, features, price and timeline in writing before any work begins.' },
      { t: 'Design and build', d: 'We design and code the site and share progress as we go. Two rounds of revisions are included.' },
      { t: 'Launch', d: 'We connect your domain, set up search engine basics and show you how everything works.' },
    ],
    related: ['party-starters', 'adamant-aesthetics', 'tnt-fitness', 'nafts'],
    price: {
      headline: 'One-off website builds start from $1,500.',
      body: 'The exact price depends on the number of pages and features, and you get a fixed quote in writing first. A website is also included in both Digital Takeover packages.',
    },
    faqs: [
      { q: 'How long does a website take?', a: 'Most websites go live two to four weeks after we have your content. Larger builds with booking systems or back offices take longer, and the timeline is in your proposal.' },
      { q: 'Do you use WordPress or a template?', a: 'No. Every site is custom-coded, which keeps it fast and lets it work exactly the way your business does. For online stores we also build on Shopify.' },
      { q: 'Will my website show up on Google?', a: 'Every site launches with the technical foundations Google looks for: titles and descriptions, structured data, a sitemap, fast loading and mobile-friendly pages. Ranking for competitive searches also takes content and links over time, and we can help with that too.' },
      { q: 'Can I update the website myself?', a: 'Yes, where it makes sense. We can build a simple admin area so you can change services, prices, photos and text without touching code.' },
      { q: 'Who owns the website?', a: 'You do. Your domain and content are always in your name, and a one-off build is yours outright once it is paid.' },
    ],
  },
  {
    slug: 'booking-systems',
    key: 'booking',
    icon: 'calendar',
    name: 'Booking systems',
    metaTitle: 'Custom Online Booking Systems for Businesses | In Motion Digital',
    metaDescription:
      'Online booking built into your own website. Customers choose a service and a time, you get confirmations and reminders, and no booking gets lost in WhatsApp.',
    h1: 'Online booking systems built around how your business works.',
    lede: 'Customers pick a service and a time on your own website, day or night, without a phone call or a back-and-forth.',
    intro: [
      'If every booking starts with "Do you have anything on Thursday?" in your WhatsApp, you are losing hours each week and losing customers who do not want to wait for a reply. People book where booking is easy.',
      'We build booking systems directly into your website, set up around your services, prices, staff and rules. Customers book in a few taps, you see every appointment in one place, and confirmations go out automatically. No monthly fees to a booking platform and no sending customers off to someone else’s page.',
    ],
    included: [
      { title: 'Your services and prices', body: 'Every treatment, class or session listed with its own duration, price and description.' },
      { title: 'Live availability', body: 'Customers only see times that are actually free, based on your hours, your staff and the bookings already made.' },
      { title: 'Automatic confirmations', body: 'Booking confirmations go out straight away, so customers know their slot is held.' },
      { title: 'Your approval, if you want it', body: 'Hold a slot instantly and confirm it yourself, or let bookings confirm automatically. You choose.' },
      { title: 'A back office you control', body: 'See, move and cancel bookings, block out time and update services and prices from your own login.' },
      { title: 'On your own website', body: 'Booking happens on your site with your branding, not on a third-party page that shows your customers other businesses.' },
    ],
    forWho: [
      'Clinics, salons and spas that take appointments for different treatments',
      'Gyms, studios and coaches who run classes, sessions or consultations',
      'Service businesses that schedule site visits, quotes or call-outs',
      'Anyone tired of managing bookings through WhatsApp, phone calls and a paper diary',
    ],
    steps: [
      { t: 'Map how you book', d: 'We go through your services, staff, hours and the rules you already follow.' },
      { t: 'Plan and quote', d: 'You get the features, price and timeline in writing before we start.' },
      { t: 'Build and test', d: 'We build the booking flow and back office, then test them with you using real scenarios.' },
      { t: 'Go live and train', d: 'Booking goes live on your site and we show you and your team how to run it.' },
    ],
    related: ['adamant-aesthetics', 'harlan', 'party-starters'],
    price: {
      headline: 'Priced per project, with a fixed quote in writing.',
      body: 'Booking systems are usually built alongside a website. They are included in the Full Digital Takeover, and you can pick one as part of the Custom Digital Takeover.',
    },
    faqs: [
      { q: 'Why not just use a booking app?', a: 'Booking apps charge monthly fees, send customers to their own page and make you fit their rules. A custom system lives on your website, works the way you work and has no per-booking fees to us.' },
      { q: 'Can customers book and pay online?', a: 'Yes. We can add online payments or deposits where your business needs them, or keep payment in person.' },
      { q: 'Can I approve bookings before they are confirmed?', a: 'Yes. Some clients prefer to confirm every booking personally, so the slot is held and the owner confirms it. Others let bookings confirm automatically.' },
      { q: 'Does it work for more than one staff member?', a: 'Yes. Availability can be set per staff member, per room or per service, depending on how your business runs.' },
      { q: 'Can I add a booking system to my existing website?', a: 'Often, yes. It depends on how your current site is built. If it cannot be added cleanly, we will tell you on the discovery call.' },
    ],
  },
  {
    slug: 'crm-development',
    key: 'crm',
    icon: 'users',
    name: 'CRM development',
    metaTitle: 'Custom CRM and Back Office Development | In Motion Digital',
    metaDescription:
      'A custom CRM that puts every lead, customer and conversation in one place, with follow-up reminders and logins for your team. Built around how your business works.',
    h1: 'A custom CRM so no enquiry goes cold.',
    lede: 'Every lead, customer and conversation in one place, with follow-up reminders so nothing slips through the cracks.',
    intro: [
      'Leads come in from your website, Instagram, Facebook, WhatsApp and phone calls. When they live in five different places, some never get a reply and most never get a follow-up. That is money already paid for in ads and effort, walking away.',
      'We build CRMs and back offices around the way your business already works. Enquiries land in one pipeline, your team can see who needs a call today, and you can finally answer simple questions like where your best customers come from. Off-the-shelf CRMs are built for everyone. Yours is built for you.',
    ],
    included: [
      { title: 'One place for every lead', body: 'Website forms, ad leads and manual entries flow into a single pipeline, so nothing sits unanswered in an inbox.' },
      { title: 'Drag-and-drop pipeline', body: 'Move each lead from new to booked to won, with the stages your business actually uses.' },
      { title: 'Follow-up reminders', body: 'Set the next step on every lead and get reminded when it is due, so warm enquiries stay warm.' },
      { title: 'Customer history', body: 'Notes, quotes, bookings and conversations saved against each customer, so anyone on your team can pick up where someone else left off.' },
      { title: 'Logins for your team', body: 'Separate logins for staff, with access to what they need and nothing they do not.' },
      { title: 'Back office tools', body: 'Manage services, prices, quotes, photos and content from the same place, where your business needs it.' },
    ],
    forWho: [
      'Businesses getting leads from ads and social media but losing track of who to follow up',
      'Teams sharing one WhatsApp number, one inbox or one spreadsheet',
      'Owners who want to see where enquiries come from and which ones turn into customers',
      'Businesses that have tried an off-the-shelf CRM and found it too complicated or too generic',
    ],
    steps: [
      { t: 'Walk through your process', d: 'We map how a lead becomes a customer in your business today, step by step.' },
      { t: 'Plan and quote', d: 'You get the pipeline stages, features, price and timeline in writing.' },
      { t: 'Build', d: 'We build the CRM, connect your website and ad lead forms, and test it with your real workflow.' },
      { t: 'Launch and train', d: 'Your team gets logins and a walkthrough, and we stay on hand while everyone settles in.' },
    ],
    related: ['party-starters', 'my-au-pairs', 'adamant-aesthetics'],
    price: {
      headline: 'Priced per project, with a fixed quote in writing.',
      body: 'A CRM is included in the Full Digital Takeover, and you can pick one as part of the Custom Digital Takeover. Standalone builds are quoted once we understand your process.',
    },
    faqs: [
      { q: 'Why build a custom CRM instead of using HubSpot or a spreadsheet?', a: 'Spreadsheets break as soon as more than one person uses them, and large CRMs are packed with features you will never use and priced per seat. A custom CRM does exactly what your business needs and nothing else, so your team actually uses it.' },
      { q: 'Can leads from my Facebook and Instagram ads go straight into the CRM?', a: 'Yes. Leads from your website forms and Meta lead forms can be sent straight into your pipeline as they come in.' },
      { q: 'Is my customer data safe?', a: 'Your CRM is protected by logins, and your customer data belongs to you. It stays in your name and we never use it for anything else.' },
      { q: 'Can it grow with my business?', a: 'Yes. Because it is built for you, we can add stages, reports, team members or new tools as your business changes.' },
    ],
  },
  {
    slug: 'meta-ads',
    key: 'ads',
    icon: 'target',
    name: 'Meta ads management',
    metaTitle: 'Facebook and Instagram Ads Management | In Motion Digital',
    metaDescription:
      'Meta ads management for small businesses. Facebook and Instagram campaigns set up, tracked and run for enquiries, bookings and sales, with a monthly results report.',
    h1: 'Facebook and Instagram ads judged on bookings, not likes.',
    lede: 'Meta ad campaigns planned, set up and run for you, measured on enquiries, bookings and sales.',
    intro: [
      'Boosting posts and hoping for the best is the most expensive way to advertise. Without proper tracking you cannot tell which ads bring customers and which ones just collect likes, so the budget slowly disappears.',
      'We set up your Meta ads properly from the start: the ad account, the Pixel, conversion tracking and campaigns aimed at real results. Then we run them, test new creative and cut what is not working. Every tactic we recommend has been tested on our own budget first, on brands we own and run ourselves.',
    ],
    included: [
      { title: 'Strategy', body: 'Who to target, what to offer and where the ads should send people, planned around your goals and budget.' },
      { title: 'Account and Pixel setup', body: 'Business Manager, ad account, Meta Pixel and conversion tracking set up correctly, so results can be measured.' },
      { title: 'Ad copy and creative', body: 'Headlines, copy, images and short videos written and designed to stop the scroll and get the click.' },
      { title: 'Lead forms and landing pages', body: 'Ads send people somewhere built to convert, whether that is a Meta lead form or a page on your website.' },
      { title: 'Ongoing optimisation', body: 'We watch the numbers, test new ads and move budget towards what is bringing in customers.' },
      { title: 'Monthly results report', body: 'A clear report on spend, leads, cost per lead and what we are changing next. No vanity metrics.' },
    ],
    forWho: [
      'Local businesses that want a steady flow of enquiries and bookings',
      'Online stores selling to customers on Facebook and Instagram',
      'Businesses that have boosted posts before and could not tell if it worked',
      'Owners who would rather run their business than learn Ads Manager',
    ],
    steps: [
      { t: 'Strategy call', d: 'We look at your offer, your customers, your budget and what has or has not worked before.' },
      { t: 'Setup', d: 'We set up or fix your ad account, Pixel, tracking and lead capture.' },
      { t: 'Launch', d: 'Your first campaigns go live with several ad variations to test against each other.' },
      { t: 'Optimise and report', d: 'We keep improving the campaigns and send you a results report every month.' },
    ],
    related: ['harlan', 'creative-pearls'],
    price: {
      headline: 'Ad management is included in both Digital Takeover packages.',
      body: 'Your ad budget is paid directly to Meta and is never included in our fee, so you always see exactly what is spent. Ad management can also be quoted on its own.',
    },
    faqs: [
      { q: 'How much should I spend on ads?', a: 'It depends on your business, your area and how much a customer is worth to you. We will recommend a starting budget on the discovery call, and you can scale up once the numbers make sense.' },
      { q: 'Is my ad budget included in your fee?', a: 'No. Your ad budget is paid directly to Meta from your own account, so you always see exactly what was spent. Our fee covers setting up and running the campaigns.' },
      { q: 'How soon will I see results?', a: 'Campaigns usually start bringing in leads within the first few weeks. The first month is also about testing, so results tend to improve as we learn which ads work best.' },
      { q: 'Do I own the ad account?', a: 'Yes. Your ad account, Pixel and audience data are always in your name. If we ever stop working together, everything stays with you.' },
      { q: 'Do you make the ad creative?', a: 'Yes. We write the copy and make the images and short videos, and we can use your own photos and videos too.' },
    ],
  },
  {
    slug: 'social-media-management',
    key: 'social',
    icon: 'spark',
    name: 'Social media management',
    metaTitle: 'Social Media Management for Small Businesses | In Motion Digital',
    metaDescription:
      'Social media management for small businesses. Monthly content plans, posts and captions written for you, scheduled and published so your Instagram and Facebook stay active.',
    h1: 'Social media management that keeps your brand showing up.',
    lede: 'Content planned, written and published for you, so your Instagram and Facebook stay active and on-brand every week.',
    intro: [
      'Customers check your Instagram before they book. If the last post is from three months ago, they wonder if you are still open. But posting consistently while running a business is hard, and it is usually the first thing to slip.',
      'We take it off your plate. Each month we plan your content, write the captions, design the posts and publish them on schedule. Your channels stay active, your brand stays consistent, and your social media works with your website and ads instead of on its own.',
    ],
    included: [
      { title: 'Monthly content plan', body: 'A calendar of posts planned around your offers, seasons and what your customers care about.' },
      { title: 'Posts and captions', body: 'Designed posts and written captions in your brand’s look and voice.' },
      { title: 'Scheduling and publishing', body: 'Everything scheduled and published on Instagram and Facebook, so you never have to remember to post.' },
      { title: 'Profile set up properly', body: 'Bio, highlights, links and contact buttons set up so profile visitors know what to do next.' },
      { title: 'Works with your ads', body: 'Content that supports your Meta ads and sends people to your website or booking page.' },
      { title: 'Approval before posting', body: 'You see the month’s content before it goes out and can ask for changes.' },
    ],
    forWho: [
      'Owners who know they should post more but never have the time',
      'Businesses whose Instagram looks inactive or inconsistent',
      'Brands running ads that need their profile to look active when people click through',
      'Anyone who wants a consistent look and voice across every channel',
    ],
    steps: [
      { t: 'Brand and goals', d: 'We learn your brand, your customers and what you want your social media to achieve.' },
      { t: 'Content plan', d: 'We plan the month’s posts and share them with you for approval.' },
      { t: 'Create and publish', d: 'We design, write and schedule everything, then publish it on time.' },
      { t: 'Review', d: 'Each month we look at what performed best and plan the next month around it.' },
    ],
    related: [],
    price: {
      headline: 'Included in both Digital Takeover packages.',
      body: 'Social media management is part of the Full Digital Takeover, and you can pick it as one of three services in the Custom Digital Takeover. It can also be quoted on its own.',
    },
    faqs: [
      { q: 'Which platforms do you manage?', a: 'We focus on Instagram and Facebook, where most of our clients’ customers are. Other platforms can be discussed on the discovery call.' },
      { q: 'Do I get to approve posts?', a: 'Yes. You see the content before it is published and can ask for changes.' },
      { q: 'Can you use my own photos and videos?', a: 'Yes, and we encourage it. Real photos of your business, team and customers usually perform best. We can also create graphics and short videos.' },
      { q: 'Do you reply to comments and messages?', a: 'Our focus is planning, creating and publishing content. Replies to customer messages usually stay with you, because you know your customers best. We can talk about other arrangements if you need them.' },
    ],
  },
];

export const servicePageByKey = (key: string) => servicePages.find((s) => s.key === key);
