import Faq from '@/components/home/Faq';
import { JsonLd } from '@/components/json-ld/JsonLd';
import faqData from '@/data/json/faq/faq.json';
import { SITE_URL } from '@/lib/seo';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQs: Web, App & Digital Marketing in Mumbai | Digi InFusion',
  description: 'Frequently asked questions about Digi InFusion services in Mumbai. Project process, pricing, AI agents and more. Get answers today.',
  keywords: 'digital agency FAQ, website development questions, project process, Mumbai',
  alternates: { canonical: `${SITE_URL}/faq` },
  authors: [{ name: 'Digi InFusion', url: 'https://www.digiinfusion.com/' }],
  creator: 'Digi InFusion',
  publisher: 'Digi InFusion',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digiinfusion.com/faq',
    siteName: 'Digi InFusion',
    title: 'FAQs: Web, App & Digital Marketing in Mumbai | Digi InFusion',
    description: 'Frequently asked questions about Digi InFusion services in Mumbai. Project process, pricing, AI agents and more. Get answers today.',
    images: [
      {
        url: 'https://www.digiinfusion.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Digi InFusion FAQs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQs: Web, App & Digital Marketing in Mumbai | Digi InFusion',
    description: 'Frequently asked questions about Digi InFusion services in Mumbai. Project process, pricing, AI agents and more. Get answers today.',
    images: ['https://www.digiinfusion.com/images/og-image.png'],
  },
};

const FAQ = () => {
  return (
    <main className="bg-background-3 ">
      <JsonLd
        faq={{
          mainEntity: faqData.map((item) => ({
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }}
        breadcrumbs={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'FAQ', item: `${SITE_URL}/faq` },
        ]}
      />
      <Faq />
    </main>
  );
};

export default FAQ;
