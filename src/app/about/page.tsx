import AboutCTA from '@/components/about/CTA';
import AboutHero from '@/components/about/AboutHero';
import { JsonLd } from '@/components/json-ld/JsonLd';
import { SITE_URL } from '@/lib/seo';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Digi InFusion | Creative Tech Agency in Mumbai',
  description: 'Learn how Digi InFusion combines creativity, strategy and technology to support business digital presence in Mumbai.',
  keywords: 'digital agency Mumbai, creative technology agency, about Digi InFusion',
  alternates: { canonical: `${SITE_URL}/about` },
  authors: [{ name: 'Digi InFusion', url: 'https://www.digiinfusion.com/' }],
  creator: 'Digi InFusion',
  publisher: 'Digi InFusion',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digiinfusion.com/about',
    siteName: 'Digi InFusion',
    title: 'About Digi InFusion',
    images: [
      {
        url: 'https://www.digiinfusion.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Digi InFusion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Digi InFusion',
    description: 'Creativity and technology working together.',
    images: ['https://www.digiinfusion.com/images/og-image.png'],
  },
};

const page = () => {
  return (
    <main className="bg-background-3 ">
      <JsonLd
        breadcrumbs={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'About', item: `${SITE_URL}/about` },
        ]}
      />
      <AboutHero />
      <AboutCTA />
    </main>
  );
};

export default page;
