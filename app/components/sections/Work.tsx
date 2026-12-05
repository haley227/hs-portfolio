import { projects, site } from '../../content';
import { ArrowUpRight } from '../icons';
import { Section } from '../Section';
import { T } from '../Text';

export function Work() {
  if (projects.length === 0) return null;

  return (
    <Section id="work" index="04" title="Selected work">
      <ul className="divide-y divide-line border-y border-line">
        {projects.map((project, i) => {
          const body = (
            <>
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-serif text-2xl tracking-tight transition-colors group-hover:text-accent">
                  <T>{project.name}</T>
                </h3>
                {project.href && (
                  <span className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                    <ArrowUpRight />
                  </span>
                )}
              </div>
              <p className="mt-1 font-mono text-xs text-muted">
                {project.context && <T>{project.context}</T>}
                {project.context && project.year && ' · '}
                {project.year && <T>{project.year}</T>}
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted text-pretty">
                <T>{project.description}</T>
              </p>
              {project.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted" aria-label="Built with">
                  {project.tags.map((t) => (
                    <li key={t}>
                      <T>{t}</T>
                    </li>
                  ))}
                </ul>
              )}
            </>
          );

          return (
            <li key={`${project.name}-${i}`}>
              {project.href ?
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="group -mx-4 block rounded-lg px-4 py-8 transition-colors hover:bg-surface">
                  {body}
                </a>
              : <div className="group py-8">{body}</div>}
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-sm text-muted">
        More on{' '}
        <a href={site.github} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
          GitHub
        </a>
        .
      </p>
    </Section>
  );
}
