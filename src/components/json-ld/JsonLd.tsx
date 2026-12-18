/* ========================
  JSON-LD Schema Component
  Reusable component for all schema types
  All schema data sourced from @/lib/seo.ts and page configs
  ======================== */

import React from 'react';

/**
 * Renders JSON-LD schema scripts in the document head
 * Usage: <JsonLd organization={...} service={...} faq={...} />
 * All props are optional - only render what is provided
 */

interface OrganizationSchema {
  name: string;
  description: string;
  slogan?: string;
  url: string;
  telephone?: string;
  email?: string;
  areaServed: string[];
  sameAs?: string[];
  knowsAbout?: string[];
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    addressCountry?: string;
    postalCode?: string;
  };
}

interface ServiceSchema {
  name: string;
  description: string;
  provider: {
    '@type': 'Organization';
    name: string;
    url?: string;
  };
  areaServed: string;
  serviceType: string;
  offers?: {
    '@type': 'PriceSpecification';
    price: string;
    priceCurrency: string;
  };
}

interface ArticleSchema {
  headline: string;
  description: string;
  author: {
    '@type': 'Organization';
    name: string;
    url: string;
  };
  publisher: {
    '@type': 'Organization';
    name: string;
  };
  url: string;
  mainEntityOfPage: string;
}

interface FaqItem {
  name: string;
  acceptedAnswer: {
    '@type': 'Answer';
    text: string;
  };
}

interface BreadcrumbItem {
  position: number;
  name: string;
  item: string;
}

interface JsonLdProps {
  organization?: OrganizationSchema;
  service?: ServiceSchema;
  article?: ArticleSchema;
  faq?: {
    mainEntity: FaqItem[];
  };
  breadcrumbs?: BreadcrumbItem[];
}

const serializeJsonLd = (value: object) => JSON.stringify(value).replace(/</g, '\\u003c');

export const JsonLd: React.FC<JsonLdProps> = ({
  organization,
  service,
  article,
  faq,
  breadcrumbs,
}) => {
  const scripts: React.ReactNode[] = [];

  // Organization schema
  if (organization) {
    scripts.push(
      <script
        key="organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            ...organization,
          }),
        }}
      />
    );
  }

  // Service schema
  if (service) {
    scripts.push(
      <script
        key="service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'Service',
            ...service,
          }),
        }}
      />
    );
  }

  if (article) {
    scripts.push(
      <script
        key="article"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            ...article,
          }),
        }}
      />
    );
  }

  // FAQ schema
  if (faq && faq.mainEntity && faq.mainEntity.length > 0) {
    scripts.push(
      <script
        key="faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.mainEntity.map((item) => ({
              '@type': 'Question',
              name: item.name,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.acceptedAnswer.text,
              },
            })),
          }),
        }}
      />
    );
  }

  // Breadcrumb schema
  if (breadcrumbs && breadcrumbs.length > 0) {
    scripts.push(
      <script
        key="breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbs.map((item) => ({
              '@type': 'ListItem',
              position: item.position,
              name: item.name,
              item: item.item,
            })),
          }),
        }}
      />
    );
  }

  return <>{scripts}</>;
};

JsonLd.displayName = 'JsonLd';

export default JsonLd;
export type {
  OrganizationSchema,
  ServiceSchema,
  ArticleSchema,
  FaqItem,
  BreadcrumbItem,
  JsonLdProps,
};