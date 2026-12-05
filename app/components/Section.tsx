import type { ReactNode } from 'react';

type Props = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
};

/** A numbered section: label column on the left, content on the right. */
export function Section({ id, index, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="grid gap-10 border-t border-line py-20 sm:py-28 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">{index}</p>
          <h2 id={`${id}-title`} className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}
