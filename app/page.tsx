import { Metadata } from 'next'
import { PageShell } from "@/components/page-shell";
import { HeroSearch } from "@/components/hero-search";
import { HowItWorks } from "@/components/how-it-works";
import { TrustSection } from "@/components/trust-section";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://registered.co.zw';

// Page-specific metadata
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL), // ADD THIS
  
  title: "Verify Company Registration in Zimbabwe | Free Business Verification",
  description: "Free Zimbabwe company verification. Check if any business is registered in Zimbabwe. Search by company name, registration number, or director. Instant results.",
  
  // Open Graph for homepage
  openGraph: {
    title: "Free Zimbabwe Company Verification | Registered.co.zw",
    description: "Verify any Zimbabwean company registration in seconds. Free search tool for businesses and consumers.",
    url: '/',
    type: 'website',
    images: [
      {
        url: '/og-home.png', // Now uses metadataBase
        width: 1200,
        height: 630,
        alt: 'Zimbabwe Company Verification Tool - Registered.co.zw',
      }
    ],
  },
  
  // Twitter for homepage
  twitter: {
    card: 'summary_large_image',
    title: "Free Zimbabwe Company Verification | Registered.co.zw",
    description: "Verify any Zimbabwean company registration in seconds. Free search tool.",
    images: ['/og-home.png'],
  },
  
  // Keywords specific to homepage
  keywords: [
    "free company verification Zimbabwe",
    "Zimbabwe business search free",
    "check company registration online",
    "verify Zimbabwe company free",
    "company search tool Zimbabwe",
    "business legitimacy check Zimbabwe",
    "Zimbabwe company directory",
    "corporate search Zimbabwe",
    "company registration check online",
    "Zimbabwe business verification service"
  ].join(', '),
  
  // Canonical URL
  alternates: {
    canonical: '/',
  },
};

// Structured data for homepage
const homepageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  'name': 'Zimbabwe Company Verification Homepage',
  'description': 'Free tool to verify company registration in Zimbabwe',
  'url': 'https://registered.co.zw',
  'mainEntity': {
    '@type': 'WebApplication',
    'name': 'Zimbabwe Company Verification Tool',
    'applicationCategory': 'BusinessApplication',
    'operatingSystem': 'Any',
    'description': 'Free online tool to verify company registration status in Zimbabwe',
    'featureList': [
      'Free company search',
      'Registration number lookup',
      'Company status verification',
      'Business information access'
    ],
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
      'availability': 'https://schema.org/InStock'
    },
    'audience': {
      '@type': 'Audience',
      'audienceType': 'Businesses, Investors, Consumers',
      'geographicArea': {
        '@type': 'Country',
        'name': 'Zimbabwe'
      }
    }
  }
};

// FAQ Schema for common questions
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': [
    {
      '@type': 'Question',
      'name': 'Is company verification free on Registered.co.zw?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Yes, basic company verification searches are completely free. You can check company registration status without any charges.'
      }
    },
    {
      '@type': 'Question',
      'name': 'How do I verify a Zimbabwean company?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'Simply enter the company name or registration number in our search tool. Our system will check against publicly available Zimbabwean company records.'
      }
    },
    {
      '@type': 'Question',
      'name': 'Is Registered.co.zw a government service?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'No, Registered.co.zw is an independent verification platform. We are not affiliated with the Government of Zimbabwe.'
      }
    },
    {
      '@type': 'Question',
      'name': 'What information can I verify about a company?',
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': 'You can verify company registration status, registration number, company type, registration date, and business status in Zimbabwe.'
      }
    }
  ]
};

export default function Page() {
  return (
    <>
      {/* Structured Data Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <PageShell>
        {/* Add schema markup to hero search */}
        <div itemScope itemType="https://schema.org/SearchAction">
          <meta itemProp="target" content="https://registered.co.zw/search?q={search_term}" />
          <meta itemProp="query-input" content="required name=search_term" />
        </div>
        
        <HeroSearch />
        <HowItWorks />
        <TrustSection />
        
        {/* Hidden accessibility content for SEO */}
        <div className="sr-only" aria-hidden="true">
          <h2>Zimbabwe Company Verification Service</h2>
          <p>Registered.co.zw provides free company verification services for Zimbabwean businesses. Our platform helps investors, consumers, and other businesses verify the legitimacy of companies operating in Zimbabwe.</p>
          <p>Search for companies like Econet Wireless Zimbabwe, Delta Corporation, Innscor Africa, and other registered businesses in Zimbabwe.</p>
          <h3>Why verify companies in Zimbabwe?</h3>
          <ul>
            <li>Protect against business fraud</li>
            <li>Verify potential business partners</li>
            <li>Check company registration status</li>
            <li>Access public company information</li>
            <li>Make informed business decisions</li>
          </ul>
          <p>Service available for Harare, Bulawayo, Mutare, Gweru, Masvingo, and all cities in Zimbabwe.</p>
        </div>
      </PageShell>
    </>
  );
}