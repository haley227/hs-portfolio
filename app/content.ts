/**
 * All of the site's copy lives in this file.
 *
 * Wrap a phrase in *asterisks* in the hero headline to set it in italic accent type.
 *
 * Any string that starts with "TODO" is a placeholder. On the site it renders
 * with a dashed amber outline so it is easy to spot; replace each one with real
 * content (or delete the entry) before deploying. Run `pnpm todos` to list them.
 */

export type Role = {
  title: string;
  start: string;
  end: string;
};

export type Job = {
  company: string;
  url?: string;
  location?: string;
  /** Most recent role first. More than one role shows the promotion path. */
  roles: Role[];
  summary?: string;
  highlights: string[];
  stack?: string[];
};

export type Project = {
  name: string;
  description: string;
  /** e.g. "Klaviyo", "Personal", "Open source" */
  context?: string;
  year?: string;
  tags: string[];
  href?: string;
};

export type FocusArea = {
  title: string;
  description: string;
};

export const site = {
  name: 'Haley Smith',
  title: 'Senior Frontend Engineer',
  company: 'Klaviyo',
  // Set NEXT_PUBLIC_SITE_URL to your custom domain once you have one. Used for metadata and the sitemap.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ?
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000'),
  location: 'TODO: City, State (or "Remote")',
  email: 'haleysmith227@gmail.com',
  github: 'https://github.com/haley227',
  linkedin: 'https://www.linkedin.com/in/haley-smith-7b996913a/',
  // Optional: drop a PDF at public/haley-smith-resume.pdf and set this to '/haley-smith-resume.pdf'.
  resume: '',
};

export const hero = {
  eyebrow: `${site.title} at ${site.company}`,
  headline:
    'I build the frontend systems that let marketing teams *experiment, personalize* and ship in *every language*.',
  previously: 'Software Engineer II, Klaviyo · Cro Metrics',
  intro:
    'My work sits where product engineering meets growth: localization automation, agentic architecture, marketing workflow automation, personalization and experimentation.',
};

export const about = {
  paragraphs: [
    `I'm a ${site.title.toLowerCase()} at ${site.company}, where I joined as a Software Engineer II and was promoted to senior after a year. Before that I was at Cro Metrics, an experimentation and conversion optimization agency.`,
    'TODO: A short paragraph in your own voice. What problems do you like owning? What do teammates come to you for? For example, the moment you realized automation could replace a manual process, or how you think about building tools that non-engineers rely on.',
    'TODO: Optional closing line. What you are looking for next, or what you do away from the keyboard.',
  ],
};

export const focusAreas: FocusArea[] = [
  {
    title: 'Localization automation',
    description:
      'Pipelines that take content from source to every locale without manual hand-offs, so new markets are a config change, not a project.',
  },
  {
    title: 'Agentic architecture',
    description:
      'Designing systems where LLM-powered agents plan, call tools and hand work back to people, with the guardrails and observability to trust them in production.',
  },
  {
    title: 'Marketing workflow automation',
    description:
      'Turning repetitive campaign, content and QA steps into reliable tooling so marketers spend their time on ideas instead of process.',
  },
  {
    title: 'Personalization',
    description:
      'Delivering the right experience to the right audience, from segmentation and targeting logic to fast, flicker-free rendering.',
  },
  {
    title: 'Experimentation',
    description:
      'A/B and multivariate testing infrastructure, client- and server-side, built so teams can ship a test in hours and trust the results.',
  },
];

export const experience: Job[] = [
  {
    company: 'Klaviyo',
    url: 'https://www.klaviyo.com',
    location: 'TODO: Boston, MA / Remote',
    roles: [
      { title: 'Senior Frontend Engineer', start: 'TODO: Mon YYYY', end: 'Present' },
      { title: 'Software Engineer II', start: 'TODO: Mon YYYY', end: 'TODO: Mon YYYY' },
    ],
    summary: 'TODO: One sentence on your team or product area at Klaviyo.',
    highlights: [
      'TODO: Your biggest win, ideally with a number. For example: "Built X, cutting Y from Z days to N hours."',
      'TODO: A system you designed or led, e.g. localization or agentic work.',
      'TODO: Scope and influence, e.g. mentoring, cross-team standards, a migration you drove.',
    ],
    stack: ['TypeScript', 'React', 'TODO: add the tools you use'],
  },
  {
    company: 'Cro Metrics',
    url: 'https://crometrics.com',
    roles: [{ title: 'TODO: Your title', start: 'Mar 2022', end: 'TODO: Mon YYYY' }],
    summary:
      'TODO: One sentence. For example: "Built A/B tests and personalization campaigns for clients in e-commerce and SaaS."',
    highlights: [
      'TODO: A highlight, e.g. how many experiments you shipped, or a notable client result.',
      'TODO: A second highlight, e.g. tooling you built that sped up test development.',
    ],
    stack: ['JavaScript', 'TODO: e.g. Optimizely, VWO, Google Optimize'],
  },
];

export const projects: Project[] = [
  {
    name: 'TODO: Project name',
    context: 'TODO: Klaviyo / Personal',
    year: 'TODO: YYYY',
    description:
      'TODO: Two sentences. What it is, what you did, and the result. Internal work is fine to describe at a high level.',
    tags: ['TODO: tech'],
  },
  {
    name: 'TODO: Project name',
    context: 'TODO: Klaviyo / Personal',
    year: 'TODO: YYYY',
    description: 'TODO: Two sentences. What it is, what you did, and the result.',
    tags: ['TODO: tech'],
  },
  {
    name: 'TODO: Project name',
    context: 'TODO: Personal / Open source',
    year: 'TODO: YYYY',
    description: 'TODO: Two sentences. Link a repo or live demo if you have one.',
    tags: ['TODO: tech'],
    href: 'https://github.com/haley227',
  },
];

export const contact = {
  heading: "Let's talk.",
  body: "I'm always happy to talk about experimentation, localization, or building with agents. The fastest way to reach me is email.",
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#focus', label: 'Focus' },
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#contact', label: 'Contact' },
];
