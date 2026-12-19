export type Kind = 'websites' | 'bots' | 'apps' | 'automation';

export const kinds: { id: Kind; label: string }[] = [
  { id: 'websites', label: 'Websites' },
  { id: 'bots', label: 'Bots' },
  { id: 'apps', label: 'Apps' },
  { id: 'automation', label: 'Automation' },
];

export interface Project {
  slug: string;
  title: string;
  meta: string;
  year: string;
  kinds: Kind[];
  image?: string;
  /** Short words shown on tiles without a screenshot */
  glyph?: string;
  href?: string;
  external?: boolean;
  status?: string;
}

/** Ordered: strongest first. Case studies live at /work/<slug>/ */
export const projects: Project[] = [
  {
    slug: 'nettide',
    title: 'NetTide',
    meta: 'Android app on Google Play',
    year: '2025–2026',
    kinds: ['apps'],
    image: '/img/nettide-countries.webp',
    href: '/work/nettide/',
  },
  {
    slug: 'pingwatch',
    title: 'PingWatch',
    meta: 'Website monitoring service',
    year: '2026',
    kinds: ['websites', 'automation'],
    image: '/img/pingwatch.webp',
    href: '/work/pingwatch/',
  },
  {
    slug: 'but',
    title: 'Būt',
    meta: 'Demo site for a café in Baloži',
    year: '2026',
    kinds: ['websites'],
    image: '/img/but.webp',
  },
  {
    slug: 'janitis',
    title: 'Jānītis',
    meta: 'Demo site for a pizzeria',
    year: '2026',
    kinds: ['websites'],
    image: '/img/janis.webp',
  },
  {
    slug: 'floimpex',
    title: 'Floimpex',
    meta: 'Demo site for a flower shop in Riga',
    year: '2026',
    kinds: ['websites'],
    image: '/img/floimpex.webp',
  },
  {
    slug: 'halal',
    title: 'Halal recipes',
    meta: 'Demo recipe site with filters',
    year: '2026',
    kinds: ['websites'],
    image: '/img/halal.webp',
  },
];

export const homeProjects = ['nettide', 'pingwatch', 'but', 'janitis', 'floimpex', 'halal'];
