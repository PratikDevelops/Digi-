import { Metadata } from 'next';
import {
  SITE_NAME,
  TAGLINE,
  SUPPORTING_LINE,
  BRAND_PITCH,
  SITE_URL,
  PHONE,
  EMAIL,
  LOCATION,
  SOCIAL_LINKS,
  DEFAULT_OG_IMAGE,
  THEME_COLOR,
  SERVICE_AREA,
} from '@/lib/seo';

// Derived titles and descriptions (keep in sync with seo.ts)
const DEFAULT_TITLE = 'Digi InFusion | Digital Agency in Mumbai for Web & Apps';
const DEFAULT_DESCRIPTION = 'Digi InFusion is a Mumbai digital agency fusing creativity and technology. Web development, app development, SEO, ads and AI solutions. Get a free quote.';

export const DEFAULT_URL = SITE_URL;

// Build metadata - no "||" in titles, brand appears exactly once at end
export const defaultMetadata: Metadata = {
  metadataBase: new URL(DEFAULT_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    locale: 'en_IN',
    type: 'website',
    url: DEFAULT_URL,
    ...(DEFAULT_OG_IMAGE && {
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    }),
    ...(THEME_COLOR && {
      themeColor: THEME_COLOR,
    }),
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE ? { url: DEFAULT_OG_IMAGE, alt: SITE_NAME } : undefined].filter(
      (i) => i !== undefined,
    ),
  },
};

export const generateMetadata = (): Metadata => defaultMetadata;

// Export the config for use by page metadata
export {
  SITE_NAME,
  TAGLINE,
  SUPPORTING_LINE,
  BRAND_PITCH,
  SITE_URL,
  PHONE,
  EMAIL,
  LOCATION,
  SOCIAL_LINKS,
  DEFAULT_OG_IMAGE,
  THEME_COLOR,
  SERVICE_AREA,
};
