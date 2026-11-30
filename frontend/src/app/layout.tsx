import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import type { Metadata } from 'next';
import { MotionProvider, MotionRootProvider } from '@/components/animations/MotionProvider';
import { Footer } from '@/components/footer';
import { Header } from '@/components/layout/Header';
import { publicEnv } from '@/lib/env';
import { buildOrganizationJsonLd } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: {
    default: `${publicEnv.agencyName} | Independent Claim Investigation Agency`,
    template: `%s | ${publicEnv.agencyName}`,
  },
  description:
    'Independent insurance claim investigation and verification agency delivering medical, hospital, motor, death, and field verification services.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    siteName: publicEnv.agencyName,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:font-heading focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <MotionRootProvider>
          <Header />
          <main id="main-content" className="flex-1">
            <MotionProvider>{children}</MotionProvider>
          </main>
          <Footer />
        </MotionRootProvider>
      </body>
    </html>
  );
}
