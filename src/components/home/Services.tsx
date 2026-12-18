
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const Services = () => {
  return (
    <section className="relative overflow-hidden bg-bg bg-cover bg-top bg-no-repeat py-20 md:py-24 lg:py-28">
      <div className="main-container">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-[750px] space-y-5 text-center">

          <RevealAnimation delay={0.2}>
            <span className="badge badge-green">
              What We Do
            </span>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <h2 className="text-heading-3 md:text-heading-2">
              Everything your brand needs to grow digitally.
            </h2>
          </RevealAnimation>

          <RevealAnimation delay={0.4}>
            <p className="mx-auto max-w-[600px] text-muted-foreground">
              From the first idea to the final experience, we bring strategy,
              creativity and technology together to build meaningful digital
              solutions.
            </p>
          </RevealAnimation>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">

          {/* Service 01 */}
          <RevealAnimation delay={0.3} className="lg:col-span-7">
            <Link
              href="/services/website-design-development"
              className="group block h-full focus-visible:outline-3 focus-visible:outline-ring"
            >
              <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[20px] bg-white p-7 transition-all duration-300 hover:shadow-xl sm:p-10">

                <div className="flex items-start justify-between">
                  <span className="text-sm text-muted-foreground">01 / 04</span>
                  <span className="ns-shape-8 text-[48px] text-secondary transition-transform duration-300 group-hover:rotate-12" />
                </div>

                <div className="mt-12 space-y-4">
                  <h3 className="text-heading-5 transition-colors duration-300 group-hover:text-primary-500 sm:text-heading-4">
                    Website Design & Development
                  </h3>

                  <p className="max-w-[450px] text-muted-foreground">
                    High-performance websites, e-commerce stores and digital
                    experiences designed to turn visitors into customers.
                  </p>

                  <span className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-secondary transition-all duration-300 group-hover:gap-4">
                    Explore service <span>↗</span>
                  </span>
                </div>

              </div>
            </Link>
          </RevealAnimation>

          {/* Service 02 */}
          <RevealAnimation delay={0.4} className="lg:col-span-5">
            <Link
              href="/services/mobile-app-development"
              className="group block h-full focus-visible:outline-3 focus-visible:outline-ring"
            >
              <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[20px] bg-white p-7 transition-all duration-300 hover:shadow-xl sm:p-10">

                <div className="flex items-start justify-between">
                  <span className="text-sm text-muted-foreground">02 / 04</span>
                  <span className="ns-shape-35 text-[48px] text-secondary transition-transform duration-300 group-hover:rotate-12" />
                </div>

                <div className="mt-12 space-y-4">
                  <h3 className="text-heading-5 transition-colors duration-300 group-hover:text-primary-500 sm:text-heading-4">
                    Application Development
                  </h3>

                  <p className="text-muted-foreground">
                    Custom web applications, mobile apps, portals and business
                    software built around your needs.
                  </p>

                  <span className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-secondary transition-all duration-300 group-hover:gap-4">
                    Explore service <span>↗</span>
                  </span>
                </div>

              </div>
            </Link>
          </RevealAnimation>

          {/* Service 03 */}
          <RevealAnimation delay={0.5} className="lg:col-span-5">
            <Link
              href="/services/ui-ux-design"
              className="group block h-full focus-visible:outline-3 focus-visible:outline-ring"
            >
              <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[20px] bg-white p-7 transition-all duration-300 hover:shadow-xl sm:p-10">

                <div className="flex items-start justify-between">
                  <span className="text-sm text-muted-foreground">03 / 04</span>
                  <span className="ns-shape-41 text-[48px] text-secondary transition-transform duration-300 group-hover:rotate-12" />
                </div>

                <div className="mt-12 space-y-4">
                  <h3 className="text-heading-5 transition-colors duration-300 group-hover:text-primary-500 sm:text-heading-4">
                    UI/UX Design & Branding
                  </h3>

                  <p className="text-muted-foreground">
                    Memorable brand identities, intuitive interfaces and
                    creative designs that connect with your audience.
                  </p>

                  <span className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-secondary transition-all duration-300 group-hover:gap-4">
                    Explore service <span>↗</span>
                  </span>
                </div>

              </div>
            </Link>
          </RevealAnimation>

          {/* Service 04 */}
          <RevealAnimation delay={0.6} className="lg:col-span-7">
            <Link
              href="/services/seo"
              className="group block h-full focus-visible:outline-3 focus-visible:outline-ring"
            >
              <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[20px] bg-white p-7 transition-all duration-300 hover:shadow-xl sm:p-10">

                <div className="flex items-start justify-between">
                  <span className="text-sm text-muted-foreground">04 / 04</span>
                  <span className="ns-shape-19 text-[48px] text-secondary transition-transform duration-300 group-hover:rotate-12" />
                </div>

                <div className="mt-12 space-y-4">
                  <h3 className="text-heading-5 transition-colors duration-300 group-hover:text-primary-500 sm:text-heading-4">
                    Digital Marketing & Growth
                  </h3>

                  <p className="max-w-[450px] text-muted-foreground">
                    SEO, paid advertising, social media management and video
                    content that help brands reach and engage more customers.
                  </p>

                  <span className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-secondary transition-all duration-300 group-hover:gap-4">
                    Explore service <span>↗</span>
                  </span>
                </div>

              </div>
            </Link>
          </RevealAnimation>

        </div>

        {/* Bottom CTA */}
        <RevealAnimation delay={0.7}>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-stroke-1 pt-8 sm:flex-row">

            <p className="text-muted-foreground">
              Looking for something specific? We have more ways to help.
            </p>

            <LinkButton
              href="/services"
              className="btn btn-secondary hover:btn-primary btn-md w-full sm:w-auto"
            >
              Explore all services
            </LinkButton>

          </div>
        </RevealAnimation>

      </div>
    </section>
  );
};

export default Services;
