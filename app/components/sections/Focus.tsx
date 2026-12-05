import { focusAreas, hero } from '../../content';
import { Section } from '../Section';
import { T } from '../Text';

export function Focus() {
  return (
    <Section id="focus" index="02" title="What I work on">
      <p className="max-w-2xl text-lg leading-relaxed text-muted text-pretty">
        <T>{hero.intro}</T>
      </p>
      <ol className="mt-12 divide-y divide-line border-y border-line">
        {focusAreas.map((area, i) => (
          <li key={area.title} className="group grid gap-2 py-7 sm:grid-cols-[4rem_1fr] sm:gap-6">
            <span className="font-mono text-sm text-muted transition-colors group-hover:text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="font-serif text-2xl tracking-tight">{area.title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted text-pretty">
                <T>{area.description}</T>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
