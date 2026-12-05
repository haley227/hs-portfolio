import { about } from '../../content';
import { Section } from '../Section';
import { T } from '../Text';

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-pretty sm:text-xl">
        {about.paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? '' : 'text-muted'}>
            <T>{p}</T>
          </p>
        ))}
      </div>
    </Section>
  );
}
