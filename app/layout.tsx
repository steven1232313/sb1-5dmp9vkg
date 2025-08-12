import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true
});

export const metadata: Metadata = {
  metadataBase: process.env.NODE_ENV === 'production' ? new URL('https://sharetea.ca') : null,
  title: {
    default: 'Sharetea | Premium Bubble Tea & Fresh Drinks in Surrey, BC',
    template: '%s | Sharetea'
  },
  description: 'Experience premium bubble tea and fresh drinks at Sharetea in Surrey, BC. Classic milk teas, fruit teas, and specialty drinks made with the finest ingredients.',
  keywords: [
    'bubble tea Surrey', 'boba tea BC', 'milk tea Surrey', 'Sharetea Canada', 'bubble tea shop',
    'fresh fruit tea', 'matcha drinks', 'Thai tea', 'wintermelon lemonade', 'premium tea',
    'tapioca pearls', 'fresh milk tea', 'Surrey bubble tea', 'BC tea shop'
  ],
  authors: [{ name: 'Sharetea' }],
  creator: 'Sharetea',
  publisher: 'Sharetea',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://sharetea.ca',
    siteName: 'Sharetea',
    title: 'Sharetea | Premium Bubble Tea & Fresh Drinks in Surrey, BC',
    description: 'Experience premium bubble tea and fresh drinks made with the finest ingredients and authentic recipes.',
    images: [
      {
        url: '/sharetealogo.png',
        width: 1200,
        height: 630,
        alt: 'Sharetea - Premium Bubble Tea',
        type: 'image/png'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sharetea | Premium Bubble Tea & Fresh Drinks in Surrey, BC',
    description: 'Experience premium bubble tea and fresh drinks made with the finest ingredients.',
    images: {
      url: '/sharetealogo.png',
      alt: 'Sharetea'
    }
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/sharetealogo.png', sizes: '32x32', type: 'image/png' },
      { url: '/sharetealogo.png', sizes: '16x16', type: 'image/png' }
    ],
    shortcut: '/sharetealogo.png',
    apple: [
      { url: '/sharetealogo.png', sizes: '180x180', type: 'image/png' }
    ],
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://sharetea.ca',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'restaurant',
  classification: 'Business'
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FoodEstablishment',
  name: 'Sharetea',
  url: 'https://sharetea.ca',
  logo: 'https://sharetea.ca/sharetealogo.png',
  telephone: '+1-604-498-6922',
  priceRange: '$4-$8',
  servesCuisine: ['Bubble Tea', 'Fresh Drinks', 'Smoothies', 'Tea'],
  acceptsReservations: true,
  hasMenu: 'https://shiny-kelpie-5edfe1.netlify.app/',
  location: {
    '@type': 'Place',
    name: 'Sharetea',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '13402 104 Ave #101',
      addressLocality: 'Surrey',
      addressRegion: 'BC',
      postalCode: 'V3T 1V6',
      addressCountry: 'CA'
    },
    telephone: '+1-604-498-6922',
    openingHours: [
      'Mo-Su 12:00-22:00'
    ]
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#FF6B35" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Dosa N Chutney" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#FF6B35" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://order.dosanchutney.ca" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}