import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import Providers from '@/components/layout/Providers';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://beautyconnect.in'),
  title: {
    default: 'BeautyConnect — Premium Beauty Industry Talent Platform',
    template: '%s | BeautyConnect',
  },
  description:
    "India's leading platform connecting beauty professionals with top salons & spas. Create your free profile, get discovered, and build the career you deserve.",
  keywords: [
    'beauty jobs india',
    'makeup artist jobs',
    'salon jobs',
    'beauty professionals',
    'hair stylist jobs',
    'nail technician jobs',
    'spa therapist jobs',
    'beauty talent platform',
    'salon hiring',
    'beauty career india',
  ],
  authors: [{ name: 'BeautyConnect' }],
  creator: 'BeautyConnect',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://beautyconnect.in',
    siteName: 'BeautyConnect',
    title: 'BeautyConnect — Premium Beauty Industry Talent Platform',
    description:
      "India's leading platform connecting beauty professionals with top salons & spas.",
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BeautyConnect',
    description: "India's #1 beauty talent platform",
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF7F4' },
    { media: '(prefers-color-scheme: dark)', color: '#0D0D0D' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} ${cormorant.variable} font-body antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
