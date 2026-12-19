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
    location: 'Boston, MA / Remote',
    roles: [
      { title: 'Senior Frontend Engineer', start: 'December 2025', end: 'Present' },
      { title: 'Software Engineer II', start: 'December 2024', end: 'December 2025' },
    ],
    summary: 'Building the frontend systems that let marketing teams experiment, personalize and ship in every language.',
    highlights: [
      'Built localization infrastructure that lets marketing teams ship in every language without manual hand-offs.',
      'Designed and led the agentic architecture that lets marketing teams use AI to plan, call tools and hand work back to people.',
      'Mentored junior engineers and interns, and drove cross-team standards for localization and agentic work.',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
  },
  {
    company: 'Cro Metrics',
    url: 'https://crometrics.com',
    roles: [{ title: 'Senior Frontend Engineer', start: 'March 2022', end: 'December 2024' }],
    summary:
      'Built A/B tests and personalization campaigns for clients in e-commerce and SaaS.',
    highlights: [
      'Shipped A/B tests and personalization campaigns for clients in e-commerce and SaaS.',
      'Built tooling that sped up test development.',
      'Mentored junior engineers and interns, and drove cross-team standards for A/B testing and personalization.',
    ],
    stack: ['JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
  },
];

export const projects: Project[] = [
  {
    name: 'Localization Infrastructure',
    context: 'Klaviyo',
    year: '2025',
    description:
      'Built localization infrastructure that lets marketing teams ship in every language without manual hand-offs.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
  },
  {
    name: 'Agentic Architecture',
    context: 'Klaviyo',
    year: '2025',
    description:
      'Designed and led the agentic architecture that lets marketing teams use AI to plan, call tools and hand work back to people.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
  },
  {
    name: 'Marketing Workflow Automation',
    context: 'Klaviyo',
    year: '2025',
    description:
      'Turning repetitive campaign, content and QA steps into reliable tooling so marketers spend their time on ideas instead of process.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
  },
  {
    name: 'Personalization',
    context: 'Klaviyo',
    year: '2025',
    description:
      'Delivering the right experience to the right audience, from segmentation and targeting logic to fast, flicker-free rendering.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
  },
  {
    name: 'Experimentation',
    context: 'Klaviyo',
    year: '2025',
    description:
      'A/B and multivariate testing infrastructure, client- and server-side, built so teams can ship a test in hours and trust the results.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Supabase', 'Vercel', 'Framer Motion', 'React Query', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router', 'React Hook Form', 'React Router'],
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
