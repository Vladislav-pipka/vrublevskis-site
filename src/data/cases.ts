export interface CaseStudy {
  slug: string;
  title: string;
  tag: string;
  summary: string;
  visual: 'phones' | 'monitor' | 'shop' | 'bots';
  meta: { label: string; value: string }[];
  link?: { label: string; href: string };
  problem: string;
  built: string[];
  tricky?: { title: string; text: string };
  gallery?: { src: string; alt: string; w: number; h: number }[];
  stack: string[];
  note?: string;
  next: string;
}

export const cases: CaseStudy[] = [
  {
    slug: 'nettide',
    title: 'NetTide',
    tag: 'Android app · Google Play',
    summary: "An Android app that blocks mobile data on expensive networks, so roaming doesn't end with a surprise bill.",
    visual: 'phones',
    meta: [
      { label: 'Year', value: '2025–2026' },
      { label: 'Type', value: 'Android app' },
      { label: 'My role', value: 'All of it: idea, design, code, publishing' },
      { label: 'Status', value: 'Live on Google Play' },
    ],
    link: { label: 'Open on Google Play', href: 'https://play.google.com/store/apps/details?id=com.nettide.app' },
    problem:
      'At sea or abroad, a phone can quietly connect to a maritime or foreign network, and a few minutes of background data can cost a lot. People forget to turn data off by hand, and apps keep using it in the background.',
    built: [
      'Networks grouped by country and operator, each with a price per MB you can edit',
      'Automatic blocking of any network above a price you set',
      'A "Disable all" switch for when you just want to be safe',
      'A schedule, for example blocking data every night from 23:00 to 09:00',
      'Everything runs on the phone: a local VPN "blackhole" stops traffic, and nothing goes to a server',
      'Interface in 10 languages',
    ],
    tricky: {
      title: 'The tricky part',
      text: 'The interface is Flutter, and it talks to native Android code in Kotlin through a MethodChannel. On Android 15 the app crashed right after asking for VPN permission. The cause was the foreground service settings, and after I fixed them the app runs on both old and new Android versions.',
    },
    gallery: [
      { src: '/img/nettide-countries.webp', alt: 'Countries list with search', w: 496, h: 960 },
      { src: '/img/nettide-operators.webp', alt: 'Operators in Latvia with price per MB', w: 447, h: 960 },
      { src: '/img/nettide-threshold.webp', alt: 'Block networks above a chosen price', w: 494, h: 959 },
      { src: '/img/nettide-disable-all.webp', alt: 'Disable all operators dialog', w: 502, h: 959 },
      { src: '/img/nettide-schedule.webp', alt: 'Schedule settings', w: 510, h: 960 },
      { src: '/img/nettide-languages.webp', alt: 'Language selection', w: 537, h: 960 },
    ],
    stack: ['Flutter', 'Dart', 'Kotlin', 'Android VpnService', 'Google Play Billing'],
    next: 'pingwatch',
  },
  {
    slug: 'pingwatch',
    title: 'PingWatch',
    tag: 'Web service · pingwatch.org',
    summary: 'A website monitoring service that tells you the moment your site goes down, and why.',
    visual: 'monitor',
    meta: [
      { label: 'Year', value: '2026' },
      { label: 'Type', value: 'Online service (SaaS)' },
      { label: 'My role', value: 'All of it: product, code, launch, marketing' },
      { label: 'Status', value: 'Live, with real users' },
    ],
    link: { label: 'Visit pingwatch.org', href: 'https://pingwatch.org' },
    problem:
      'Small websites go down more often than their owners expect, and owners often hear about it from unhappy customers. Big monitoring tools are complicated or need a server of their own.',
    built: [
      'Checks each website or API every 5 minutes, day and night',
      'Sends an alert to Telegram, Discord, Slack or email with the reason, such as a timeout or a server error',
      'Sends a second message when the site is back, with how long it was down',
      'Takes about 2 minutes to set up, with no credit card',
      'Free and paid plans, with Stripe payments and a customer portal',
      'Guide pages that bring in visitors from Google',
    ],
    gallery: [{ src: '/img/pingwatch.webp', alt: 'PingWatch home page', w: 1200, h: 750 }],
    stack: ['JavaScript', 'HTML & CSS', 'Supabase (PostgreSQL)', 'Netlify Functions', 'Stripe', 'Telegram Bot API'],
    next: 'marketplace',
  },
  {
    slug: 'marketplace',
    title: 'Marketplace',
    tag: 'Web app · Django + Flutter',
    summary: 'An online store where products and services share one catalog, with a cart, wishlist, orders and accounts.',
    visual: 'shop',
    meta: [
      { label: 'Year', value: '2025–2026' },
      { label: 'Type', value: 'Online store' },
      { label: 'My role', value: 'Back end, API, front end, setup' },
      { label: 'Status', value: 'Working build, still improving' },
    ],
    problem:
      'Plenty of small businesses sell both goods and services, like a shop that also does repairs. Most simple store templates only handle products, so the services end up somewhere else.',
    built: [
      'One catalog for products and services, with a single cart for both',
      'Wishlist, orders, delivery addresses and user accounts',
      'A REST API on Django REST Framework that the front end talks to',
      'A front end built with Flutter Web',
      'A Docker setup that starts the whole project with one command',
    ],
    tricky: {
      title: 'Bugs I fixed',
      text: 'The cart total stayed at 0 when the quantity was 2, a login error broke sign-in, and user avatars returned 404. For each one I traced the data from the front end through the API to the database.',
    },
    stack: ['Python', 'Django', 'Django REST Framework', 'Flutter Web', 'Docker', 'Nginx'],
    next: 'telegram-bots',
  },
  {
    slug: 'telegram-bots',
    title: 'Telegram bots',
    tag: '15+ bots since 2022',
    summary: 'From simple first bots to site monitoring and a shop inside Telegram. Bots are where I started, and I still build them.',
    visual: 'bots',
    meta: [
      { label: 'Years', value: '2022–2026' },
      { label: 'Type', value: 'Telegram bots & mini apps' },
      { label: 'My role', value: 'Everything' },
      { label: 'Status', value: 'Some still run, some were experiments' },
    ],
    problem:
      "A bot can answer customers at night, take bookings and orders, send reminders or keep an eye on something for you. Your customers don't need to install anything, because they already have Telegram.",
    built: [
      'A site monitoring bot that reports problems (it later grew into PingWatch)',
      'News bots that post fresh updates to a chat',
      'A quiz bot and an exam practice bot with questions and scoring',
      'AI chat assistants that answer messages',
      'A shop inside Telegram with a catalog, cart and order confirmation (Telegram Mini App and bot)',
      'Bots that send market-data alerts',
      'My first bots: guess the number, jokes and a random number generator',
    ],
    stack: ['Python', 'aiogram', 'Telegram Bot API', 'Telegram Mini Apps', 'JavaScript'],
    next: 'nettide',
  },
];
