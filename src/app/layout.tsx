import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { config } from '@/lib/config';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: 'JPG to PDF — Convert images to PDF in your browser',
  description:
    'Combine JPG and PNG images into a single PDF. Files are processed on your device and never uploaded.',
  openGraph: {
    title: 'JPG to PDF',
    description: 'Combine JPG and PNG images into a single PDF, privately in your browser.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
