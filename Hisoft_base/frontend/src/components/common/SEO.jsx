import React from 'react';
import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://hyperinfosoft.com';
const DEFAULT_IMAGE = `${BASE_URL}/logo.png`;

export default function SEO({ 
  title = "Hyper InfoSoft | Enterprise ERP, Cloud Solutions & Tech Academy", 
  description = "Hyper InfoSoft delivers enterprise-grade ERP, CRM, Cloud Infrastructure, and Industry-Recognized Tech Internships with ISO 9001:2015 verification.",
  keywords = "Hyper InfoSoft, Enterprise ERP India, Garment ERP, Pharma ERP, Cloud Solutions, Tech Internship, ISO 9001:2015, Custom Software",
  author = "Hyper InfoSoft",
  canonical = "",
  image = DEFAULT_IMAGE,
  type = "website",
  schema = null,
  noindex = false
}) {
  // Format title
  const formattedTitle = title.includes('Hyper') || title.includes('HiSoft') 
    ? title 
    : `${title} | Hyper InfoSoft`;

  // Compute canonical URL
  const canonicalUrl = canonical
    ? (canonical.startsWith('http') ? canonical : `${BASE_URL}${canonical.startsWith('/') ? canonical : `/${canonical}`}`)
    : (typeof window !== 'undefined' ? `${BASE_URL}${window.location.pathname}` : BASE_URL);

  // Compute image URL
  const ogImageUrl = image.startsWith('http') ? image : `${BASE_URL}${image.startsWith('/') ? image : `/${image}`}`;

  // Default Organization & Website Schema if no custom schema provided
  const baseOrganizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'Hyper InfoSoft',
    'alternateName': 'HiSoft Tech',
    'url': BASE_URL,
    'logo': `${BASE_URL}/logo.png`,
    'description': 'Enterprise Software, Custom ERP, and Industrial Technology Solutions & Training Academy in India.',
    'contactPoint': {
      '@type': 'ContactPoint',
      'telephone': '+91-9893077744',
      'contactType': 'customer service',
      'email': 'hyperinfosoft2012@gmail.com',
      'areaServed': 'IN',
      'availableLanguage': ['English', 'Hindi']
    },
    'sameAs': [
      'https://www.linkedin.com/company/hyper-infosoft',
      'https://github.com/hyperinfosoft'
    ]
  };

  const finalSchema = schema || baseOrganizationSchema;

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>{formattedTitle}</title>
      <meta name="title" content={formattedTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Robots Directive */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}

      {/* Geo / Regional Localization */}
      <meta name="geo.region" content="IN-MP" />
      <meta name="geo.placename" content="Indore" />
      <meta name="geo.position" content="22.7196;75.8577" />
      <meta name="ICBM" content="22.7196, 75.8577" />
      <meta name="language" content="English, Hindi" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content="Hyper InfoSoft" />
      <meta property="og:title" content={formattedTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={formattedTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:creator" content="@hyperinfosoft" />

      {/* Structured Data (JSON-LD) for Search Engines */}
      {finalSchema && (
        <script type="application/ld+json">
          {JSON.stringify(finalSchema)}
        </script>
      )}
    </Helmet>
  );
}
