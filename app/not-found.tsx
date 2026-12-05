import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-page flex-col justify-center px-6 sm:px-10">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-serif text-6xl font-light tracking-tight sm:text-8xl">Nothing here.</h1>
      <p className="mt-6 text-lg text-muted">That page doesn&apos;t exist, or it moved when the site was redesigned.</p>
      <Link href="/" className="link-underline mt-10 w-fit text-lg">
        ← Back to the homepage
      </Link>
    </main>
  );
}
