import { site } from '../../content';

export function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <a href="#top" className="link-underline">
        Back to top ↑
      </a>
    </footer>
  );
}
