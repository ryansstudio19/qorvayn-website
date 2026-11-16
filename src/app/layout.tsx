import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { AmbientBackground } from '@/components/ui/ambient-background';
import { baseMetadata } from '@/lib/metadata';
import { siteJsonLd } from '@/lib/schema';
import { JsonLd } from '@/components/seo/json-ld';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const sansFont = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <JsonLd data={siteJsonLd} />
      </head>
      <body className="bg-[#07090D] text-[#F5F7FA] min-h-screen flex flex-col font-sans antialiased selection:bg-[#4F8CFF]/30 relative">
        <AmbientBackground />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
