/**
 * Site-wide settings. Edit here to change your name, headline, links or nav.
 * Contact email is stored in parts and assembled in the browser so simple
 * scrapers do not pick it up from the HTML.
 */
export const site = {
  name: 'Caesar Phan',
  title: 'Caesar Phan | Senior BI Analyst',
  headline: 'Senior BI Analyst. Analytics That Move Revenue.',
  /** Words of the headline shown with the gradient accent (must be the tail of `headline`). */
  headlineAccent: 'Analytics That Move Revenue.',
  intro:
    'I turn complex data into decisions that grow revenue and cut cost, with trusted data and stakeholders aligned along the way. I build dashboards and reports that non-technical teams can use, and I lead the projects and analysts behind them.',
  description:
    'Portfolio of Caesar Phan: Tableau dashboards, Python + Claude dashboards, analytics impact stories, and analytics leadership.',
  location: 'Irvine, CA',
  emailParts: { user: 'you', domain: 'example.com' },
  links: {
    linkedin: 'https://www.linkedin.com/in/caesarphan',
    // Deprecated GitHub until GitHub V2 (caesarphann) has public work to show.
    github: 'https://github.com/caesarphan',
    tableau: 'https://public.tableau.com/app/profile/caesar7162',
  },
  resume: '/resume.pdf',
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/dashboards/', label: 'Dashboards' },
  { href: '/case-studies/', label: 'Impact stories' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

/** Heading above the scorecards on the home page. */
export const highlightsHeading = 'Key accomplishments';

/** Headline results shown on the home page. Keep to 3 or 4. */
export const highlights = [
  { value: '+60%', label: 'revenue from a QPS optimization prototype' },
  { value: '+20%', label: 'overall revenue after rollout across cohorts' },
  { value: '15%', label: 'Google Cloud cost reduction' },
] as const;

/** Label shown on dashboard cards, filters and project pages for each project `type`. */
export const typeLabels = {
  tableau: 'Tableau',
  'ai-built': 'Python + Claude',
} as const;

export const themeLabels: Record<string, string> = {
  leadership: 'Leadership',
  analytics: 'Analytics',
  'data-engineering': 'Data engineering',
  ai: 'AI and LLMs',
};
