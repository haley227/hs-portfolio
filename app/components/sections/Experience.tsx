import { experience } from '../../content';
import { ArrowUpRight } from '../icons';
import { Section } from '../Section';
import { T } from '../Text';

export function Experience() {
  return (
    <Section id="experience" index="03" title="Experience">
      <ol className="space-y-16">
        {experience.map((job) => (
          <li key={job.company}>
            <article>
              <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-serif text-3xl tracking-tight">
                  {job.url ?
                    <a href={job.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-baseline gap-1.5 hover:text-accent">
                      {job.company}
                      <span className="text-muted opacity-0 transition-opacity group-hover:opacity-100">
                        <ArrowUpRight />
                      </span>
                    </a>
                  : job.company}
                </h3>
                {job.location && (
                  <p className="text-sm text-muted">
                    <T>{job.location}</T>
                  </p>
                )}
              </header>

              {/* Roles, newest first. A line connects them to show progression. */}
              <ol className="relative mt-5 space-y-3 pl-6">
                {job.roles.length > 1 && <span className="absolute bottom-2 left-[3px] top-2 w-px bg-line" aria-hidden />}
                {job.roles.map((role, i) => (
                  <li key={role.title} className="relative flex flex-wrap items-baseline justify-between gap-x-6">
                    <span
                      className={`absolute -left-6 top-[0.55em] h-[7px] w-[7px] rounded-full ${i === 0 ? 'bg-accent' : 'border border-muted bg-paper'}`}
                      aria-hidden
                    />
                    <span className={i === 0 ? 'font-medium' : 'text-muted'}>
                      <T>{role.title}</T>
                      {i === 0 && job.roles.length > 1 && (
                        <span className="ml-2 rounded-full bg-accent/10 px-2 py-0.5 align-middle font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                          Promoted
                        </span>
                      )}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      <T>{role.start}</T> – <T>{role.end}</T>
                    </span>
                  </li>
                ))}
              </ol>

              {job.summary && (
                <p className="mt-6 max-w-2xl leading-relaxed text-pretty">
                  <T>{job.summary}</T>
                </p>
              )}

              {job.highlights.length > 0 && (
                <ul className="mt-5 max-w-2xl space-y-3">
                  {job.highlights.map((h) => (
                    <li key={h} className="relative pl-5 leading-relaxed text-muted text-pretty before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-muted">
                      <T>{h}</T>
                    </li>
                  ))}
                </ul>
              )}

              {job.stack && job.stack.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
                  {job.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                      <T>{s}</T>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
