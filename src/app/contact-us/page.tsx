import ContactInfo from '@/components/contact-page/ContactInfo';
import { JsonLd } from '@/components/json-ld/JsonLd';
import { SITE_URL } from '@/lib/seo';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Digi InFusion | Digital Agency in Mumbai',
  description: 'Contact Digi InFusion in Mumbai about website development, applications, design, marketing, video and business automation.',
  keywords: 'contact digital agency Mumbai, website project enquiry, application development enquiry',
  alternates: { canonical: `${SITE_URL}/contact-us` },
  authors: [{ name: 'Digi InFusion', url: 'https://www.digiinfusion.com/' }],
  creator: 'Digi InFusion',
  publisher: 'Digi InFusion',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digiinfusion.com/contact-us',
    siteName: 'Digi InFusion',
    title: 'Contact Digi InFusion',
    description: 'Contact Digi InFusion in Mumbai.',
    images: [
      {
        url: 'https://www.digiinfusion.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Digi InFusion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Digi InFusion',
    description: 'Contact Digi InFusion in Mumbai.',
    images: ['https://www.digiinfusion.com/images/og-image.png'],
  },
};

const ContactUs = async ({ searchParams }: { searchParams: Promise<{ service?: string }> }) => {
  const params = await searchParams;
  return (
    <main className="bg-background-3 ">
      <JsonLd
        breadcrumbs={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'Contact', item: `${SITE_URL}/contact-us` },
        ]}
      />
      <ContactInfo initialService={params.service} />
    </main>
  );
};

export default ContactUs;
