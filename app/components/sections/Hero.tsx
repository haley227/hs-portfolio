import { hero, site } from '../../content';
import { ArrowRight, GitHub, LinkedIn } from '../icons';
import { Emphasis, T } from '../Text';

export function Hero() {
  return (
    <section className="pb-20 pt-36 sm:pb-28 sm:pt-48">
      <p className="eyebrow rise flex items-center gap-3">
        <span className="relative flex h-2 w-2" aria-hidden>
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        {hero.eyebrow}
      </p>

      <h1 className="rise mt-8 font-serif text-6xl font-light leading-[0.95] tracking-[-0.03em] sm:text-8xl lg:text-[9rem]" style={{ '--i': 1 } as React.CSSProperties}>
        {site.name}
      </h1>

      <p className="rise mt-10 max-w-3xl font-serif text-2xl leading-snug text-ink/90 text-balance sm:text-[2.1rem]" style={{ '--i': 2 } as React.CSSProperties}>
        <Emphasis>{hero.headline}</Emphasis>
      </p>

      <div className="rise mt-12 flex flex-wrap items-center gap-3" style={{ '--i': 3 } as React.CSSProperties}>
        <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent">
          Get in touch
          <span className="transition-transform group-hover:translate-x-0.5">
            <ArrowRight />
          </span>
        </a>
        <a href="#experience" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-ink">
          See experience
        </a>
        <div className="ml-1 flex items-center gap-1">
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink">
            <GitHub />
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink">
            <LinkedIn />
          </a>
        </div>
      </div>

      <dl className="rise mt-20 grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-3" style={{ '--i': 4 } as React.CSSProperties}>
        <div>
          <dt className="eyebrow">Currently</dt>
          <dd className="mt-2">
            {site.title}, {site.company}
          </dd>
        </div>
        <div>
          <dt className="eyebrow">Based in</dt>
          <dd className="mt-2">
            <T>{site.location}</T>
          </dd>
        </div>
        <div>
          <dt className="eyebrow">Previously</dt>
          <dd className="mt-2">
            <T>{hero.previously}</T>
          </dd>
        </div>
      </dl>
    </section>
  );
}
