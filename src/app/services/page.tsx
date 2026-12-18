import CTA from '@/components/shared/cta/CTA';
import { JsonLd } from '@/components/json-ld/JsonLd';
import { SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import RevealAnimation from '@/components/animation/RevealAnimation';
import { servicesData } from '@/data/services-data';

export const metadata: Metadata = {
  title: 'Web, App & Marketing Services in Mumbai | Digi InFusion',
  description: 'Digi InFusion offers web, app and marketing services in Mumbai. App development, SEO, Google Ads, Meta Ads, Shopify and more.',
  keywords: 'digital agency services, web development services Mumbai, app development services Mumbai, SEO services Mumbai, social media marketing Mumbai',
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}/services`,
    siteName: 'Digi InFusion',
    title: 'Web, App & Marketing Services in Mumbai | Digi InFusion',
    description: 'Digi InFusion offers web, app and marketing services in Mumbai. App development, SEO, Google Ads, Meta Ads, Shopify and more.',
  },
  twitter: {
    card: 'summary',
    title: 'Web, App & Marketing Services in Mumbai | Digi InFusion',
    description: 'Digi InFusion offers web, app and marketing services in Mumbai. App development, SEO, Google Ads, Meta Ads, Shopify and more.',
  },
};

const coreServices = servicesData.map((service) => ({
  slug: service.slug,
  title: service.title,
  description: service.intro,
  badge: service.shortTitle,
  icon: 'ns-shape-8',
}));

const supportServices = [
  { slug: 'maintenance', title: 'Maintenance', description: 'Updates, bug fixes and practical improvements.' },
  { slug: 'technical-support', title: 'Technical Support', description: 'Help for agreed ongoing work and platform issues.' },
  { slug: 'performance', title: 'Performance Reviews', description: 'Regular review of technical quality and digital performance.' },
  { slug: 'consultation', title: 'Continued Consultation', description: 'Additional features and strategic guidance where agreed.' },
];

const Page = () => {
  return (
    <main className="bg-background-2 ">
      <JsonLd
        breadcrumbs={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'Services', item: `${SITE_URL}/services` },
        ]}
      />
      {/* Hero */}
      <section className="pt-[150px] pb-[80px] md:pt-[180px] lg:pt-[200px]">
        <div className="main-container">
          <div className="mx-auto max-w-[800px] text-center">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-secondary">Digital Services</span>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <h1 className="mt-6 mb-4 text-heading-2 md:text-heading-1">
                Creativity, strategy and technology.<br className="hidden md:block" />
                <span className="text-primary-500">One connected approach.</span>
              </h1>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[600px] text-lg text-[#6b7280] ">
                Practical digital services for businesses establishing, improving and growing their presence.
              </p>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="pb-[80px] lg:pb-[120px]">
        <div className="main-container">
          <RevealAnimation delay={0.2}>
            <h2 className="text-center mb-12">Core Services</h2>
          </RevealAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <RevealAnimation key={service.slug} delay={0.3 + index * 0.1}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block h-full focus-visible:outline-3 focus-visible:outline-ring">
                  <div id={service.slug} className="h-full scroll-mt-32 rounded-[20px] bg-white  p-8 transition-all duration-300 hover:shadow-xl border border-transparent hover:border-primary-500/20">
                    <span className="badge badge-cyan mb-4">{service.badge}</span>
                    <div className="mb-4">
                      <span className={`${service.icon} text-secondary  text-[48px]`} />
                    </div>
                    <h3 className="text-heading-6 mb-3 group-hover:text-primary-500 transition-colors">{service.title}</h3>
                    <p className="text-[#6b7280] ">{service.description}</p>
                  </div>
                </Link>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="pb-[80px] lg:pb-[120px] bg-white ">
        <div className="main-container py-[80px]">
          <RevealAnimation delay={0.2}>
            <div className="text-center mb-12">
              <span className="badge badge-cyan mb-4">Ongoing Support</span>
              <h2>Managed Services & Support</h2>
            </div>
          </RevealAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportServices.map((service, index) => (
              <RevealAnimation key={service.slug} delay={0.3 + index * 0.1}>
                <Link href="/contact-us" className="group block">
                  <div className="rounded-[16px] bg-background-2  p-6 transition-all duration-300 hover:shadow-lg">
                    <h4 className="text-heading-6 mb-2 group-hover:text-primary-500 transition-colors">{service.title}</h4>
                    <p className="text-sm text-[#6b7280] ">{service.description}</p>
                  </div>
                </Link>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[80px] lg:py-[100px]">
        <div className="main-container">
          <CTA
            className="py-[50px] md:py-20"
            badgeText="Start Your Project"
            badgeClass="badge badge-cyan"
            ctaHeading="Ready to discuss your digital requirements?"
            description="Tell us what your business needs. We will recommend only the services that address the actual scope."
            ctaBtnText="Get in Touch"
            btnClass="hover:btn-secondary "
          />
        </div>
      </section>
    </main>
  );
};

export default Page;

