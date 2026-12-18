import ProcessOperation from '@/components/process/ProcessOperation';
import ProcessStep from '@/components/process/ProcessStep';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Approach | Digi InFusion',
  description: 'Digi InFusion follows discovery, strategic planning, agile execution and ongoing support for digital projects.',
  keywords: 'digital project process, website project process, discovery planning execution',
  authors: [{ name: 'Digi InFusion', url: 'https://www.digiinfusion.com/' }],
  creator: 'Digi InFusion',
  publisher: 'Digi InFusion',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digiinfusion.com/process',
    siteName: 'Digi InFusion',
    title: 'Our Approach | Digi InFusion',
    description: 'Discovery, strategic planning, agile execution and ongoing support.',
    images: [
      {
        url: 'https://www.digiinfusion.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Digi InFusion project approach',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Approach | Digi InFusion',
    description: 'Discovery, strategic planning, agile execution and ongoing support.',
    images: ['https://www.digiinfusion.com/images/og-image.png'],
  },
};

const page = () => {
  return (
    <main className="bg-background-3 ">
      <ProcessStep />
      <ProcessOperation />
    </main>
  );
};

export default page;
