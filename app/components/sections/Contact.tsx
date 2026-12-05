import { contact, site } from '../../content';
import { ArrowUpRight, GitHub, LinkedIn, Mail } from '../icons';

const links = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail },
  { label: 'LinkedIn', value: 'in/haley-smith', href: site.linkedin, Icon: LinkedIn },
  { label: 'GitHub', value: '@haley227', href: site.github, Icon: GitHub },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-24 sm:py-36">
      <p className="eyebrow">05 — Contact</p>
      <h2 id="contact-title" className="mt-6 font-serif text-6xl font-light tracking-[-0.03em] sm:text-8xl">
        {contact.heading}
      </h2>
      <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted text-pretty">{contact.body}</p>
      <a
        href={`mailto:${site.email}`}
        className="mt-10 inline-block break-all font-serif text-2xl italic text-accent underline decoration-accent/40 decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-accent sm:text-4xl"
      >
        {site.email}
      </a>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {links.map(({ label, value, href, Icon }) => (
          <li key={label} className="bg-paper">
            <a
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex h-full items-center justify-between gap-4 p-6 transition-colors hover:bg-surface"
            >
              <span className="flex items-center gap-3">
                <span className="text-muted group-hover:text-accent">
                  <Icon />
                </span>
                <span>
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="block font-mono text-xs text-muted">{value}</span>
                </span>
              </span>
              <span className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
