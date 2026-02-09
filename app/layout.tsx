import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  preload: true,
});

// Zimbabwe-specific business details
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://registered.co.zw';
const SITE_NAME = 'Registered.co.zw';
const SITE_DESCRIPTION = 'Independent company verification platform for Zimbabwe. Check company registration status, verify business legitimacy, and access reliable business information.';
const COMPANY_NAME = 'Registered.co.zw';
const TWITTER_HANDLE = '@RegisteredZW';

export const metadata: Metadata = {
  // FIX: Add metadataBase for absolute URLs
  metadataBase: new URL(SITE_URL),
  
  // Basic metadata
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Zimbabwe company verification",
    "company registration Zimbabwe",
    "verify Zimbabwe business",
    "company search Zimbabwe",
    "business verification Zimbabwe",
    "Zimbabwe companies directory",
    "company records Zimbabwe",
    "Zimbabwe business search",
    "company legitimacy check Zimbabwe",
    "corporate verification Zimbabwe"
  ].join(', '),
  
  // Authors and publishers
  authors: [{ name: COMPANY_NAME }],
  publisher: COMPANY_NAME,
  
  // Open Graph for Facebook, LinkedIn, etc.
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: SITE_NAME,
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`
    },
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png', // Relative path - metadataBase makes it absolute
        width: 1200,
        height: 630,
        alt: 'Registered.co.zw - Zimbabwe Company Verification Platform',
      }
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`
    },
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'], // Relative path
    creator: TWITTER_HANDLE,
    site: TWITTER_HANDLE,
  },
  
  // Robots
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
  
  // Canonical
  alternates: {
    canonical: '/',
  },
  
  // Verification (add your codes later)
  // verification: {
  //   google: 'your-google-verification-code',
  //   yandex: 'your-yandex-verification-code',
  //   bing: 'your-bing-verification-code',
  // },
  
  // Other metadata
  category: 'Business Services',
  classification: 'Business Verification Service',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  
  // Icons
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
  },
  
  // Manifest for PWA
  manifest: '/manifest.json',
  
  // Apple web app
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'default',
  },
  
  // Viewport settings are handled separately
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
  colorScheme: 'light dark',
};

// Structured Data for Zimbabwe Business Verification Service
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': SITE_NAME,
  'url': SITE_URL,
  'description': SITE_DESCRIPTION,
  'publisher': {
    '@type': 'Organization',
    'name': COMPANY_NAME,
    'url': SITE_URL,
    'logo': {
      '@type': 'ImageObject',
      'url': `${SITE_URL}/logo.png`,
      'width': 600,
      'height': 60
    }
  },
  'areaServed': {
    '@type': 'Country',
    'name': 'Zimbabwe'
  },
  'serviceType': 'Business Verification Service',
  'provider': {
    '@type': 'Organization',
    'name': COMPANY_NAME,
    'address': {
      '@type': 'PostalAddress',
      'addressCountry': 'Zimbabwe'
    }
  },
  'potentialAction': {
    '@type': 'SearchAction',
    'target': `${SITE_URL}/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.className}>
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* Preload critical resources */}
        <link
          rel="preload"
          href="/_next/static/css/app/layout.css"
          as="style"
        />
        
        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        
        {/* Geo and language tags */}
        <meta name="geo.region" content="ZW" />
        <meta name="geo.placename" content="Zimbabwe" />
        <meta name="geo.position" content="-19.015438;29.154857" />
        <meta name="ICBM" content="-19.015438, 29.154857" />
        <meta name="language" content="en-ZW" />
        
        {/* Copyright */}
        <meta name="copyright" content={`Copyright © ${new Date().getFullYear()} ${COMPANY_NAME}`} />
        
        {/* Distribution - Zimbabwe focus */}
        <meta name="distribution" content="Zimbabwe" />
        <meta name="coverage" content="Zimbabwe" />
        
        {/* Important: Clear disclaimer */}
        <meta name="disclaimer" content="Independent verification service. We are not affiliated with the Government of Zimbabwe or any official registry. Information is based on publicly available data." />
        
        {/* Mobile specific */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Additional meta for Zimbabwe businesses */}
        <meta name="target" content="Zimbabwe businesses, investors, consumers" />
        <meta name="audience" content="Businesses, Investors, Consumers in Zimbabwe" />
      </head>
      <body className={`${inter.className} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}