import { nav, site } from '../content';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 sm:px-10">
        <a href="#top" className="font-serif text-xl italic tracking-tight" aria-label={`${site.name}, back to top`}>
          {site.name.split(' ').map((n) => n[0]).join('')}
          <span className="text-accent">.</span>
        </a>
        <nav aria-label="Sections" className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink sm:hidden">
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
