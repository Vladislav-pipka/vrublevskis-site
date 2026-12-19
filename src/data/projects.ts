export interface Chapter {
  slug: string;
  title: string;
  kind: string;
  year: string;
  text: string;
  image: string;
  alt: string;
  /** Glow colour for the pinned stage, taken from the project's own palette */
  glow: string;
  href?: string;
  external?: boolean;
  linkLabel?: string;
}

export const chapters: Chapter[] = [
  {
    slug: 'nettide',
    title: 'NetTide',
    kind: 'Android app',
    year: '2025–2026',
    text: "Blocks mobile data on expensive networks, so a trip at sea doesn't end with a huge phone bill. Live on Google Play, in 10 languages.",
    image: '/img/nettide-scene.webp',
    alt: 'Three NetTide screens: operators in Latvia, the country list and the price limit dialog',
    glow: '#1f4f9a',
    href: '/work/nettide/',
    linkLabel: 'Read the case',
  },
  {
    slug: 'pingwatch',
    title: 'PingWatch',
    kind: 'Web service',
    year: '2026',
    text: 'Watches websites around the clock and messages the owner the moment one goes down, with the reason.',
    image: '/img/pingwatch.webp',
    alt: 'PingWatch home page: know instantly why your site went down',
    glow: '#167a72',
    href: '/work/pingwatch/',
    linkLabel: 'Read the case',
  },
  {
    slug: 'but',
    title: 'Būt',
    kind: 'Demo website',
    year: '2026',
    text: 'A site for a cosy café in Baloži, with the menu, reviews, directions and a button to book a table. In Latvian.',
    image: '/img/but.webp',
    alt: 'Būt café website: a warm dining room with hanging lamps',
    glow: '#a8641f',
  },
  {
    slug: 'janitis',
    title: 'Jānītis',
    kind: 'Demo website',
    year: '2026',
    text: 'A site for an American-style pizzeria, with a dark and warm look.',
    image: '/img/janis.webp',
    alt: 'Jānītis pizzeria website with a dark red hero',
    glow: '#9a2420',
  },
  {
    slug: 'floimpex',
    title: 'Floimpex',
    kind: 'Demo website',
    year: '2026',
    text: 'A flower shop site for Riga with a catalogue, reviews and an order button.',
    image: '/img/floimpex.webp',
    alt: 'Floimpex flower shop website with a wine-red hero',
    glow: '#a3304e',
  },
  {
    slug: 'halal',
    title: 'Halal recipes',
    kind: 'Demo website',
    year: '2026',
    text: 'A recipe site where you filter dishes by type and see the cooking time and servings before you open a recipe.',
    image: '/img/halal.webp',
    alt: 'Halal recipes website with category filters and recipe cards',
    glow: '#2f7a4c',
  },
];
