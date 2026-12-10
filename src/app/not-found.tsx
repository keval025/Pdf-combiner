import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent-dark">Error 404</p>
      <h1 className="mt-3 text-4xl font-bold text-walnut-deep sm:text-5xl">This board has been cut short.</h1>
      <p className="mt-4 text-lg text-muted">We couldn&apos;t find the page you&apos;re looking for. It may have moved or never existed.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/portfolio" className="btn btn-dark">See our work</Link>
      </div>
    </section>
  );
}
