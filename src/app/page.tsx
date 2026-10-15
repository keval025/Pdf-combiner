import { Converter } from '@/components/Converter';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">JPG to PDF</h1>
        <p className="mt-3 text-slate-600">
          Combine images into a single PDF. Everything happens in your browser — your files are
          never uploaded.
        </p>
      </header>
      <Converter />
    </main>
  );
}
