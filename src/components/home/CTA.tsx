
import gradient5 from '@public/images/ns-img-497.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import SharedCTA from '../shared/cta/CTA';

const AboutCTA = () => {
  return (
    <section className="py-[50px] md:py-20 lg:py-[100px]">
      <div className="mx-auto px-5 lg:max-w-[980px] xl:max-w-[1260px]">
        <RevealAnimation delay={0.1}>
          <div className="bg-secondary relative isolate overflow-hidden rounded-[24px] px-6 md:px-10 xl:px-20">

            {/* Background gradient */}
            <div className="pointer-events-none absolute -right-32 -top-40 z-0 h-[500px] w-[500px] opacity-40 blur-[2px]">
              <Image
                src={gradient5}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="pointer-events-none absolute -bottom-64 -left-40 z-0 h-[500px] w-[500px] opacity-30 blur-[3px]">
              <Image
                src={gradient5}
                alt=""
                aria-hidden="true"
                className="h-full w-full rotate-180 object-cover"
              />
            </div>

            {/* Subtle overlay */}
            <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-transparent via-transparent to-black/10" />

            <SharedCTA
              className="relative z-10 py-16 md:py-24 lg:py-28"
              ctaHeading="Let's build something extraordinary together."
              ctaBtnText="Start a Project"
              badgeText="Your Next Big Move"
              badgeClass="badge badge-blur text-accent"
              description="Have an idea, a challenge, or a vision for your business? Let's turn it into a powerful digital experience with Digi InFusion."
              headingClass="text-accent max-w-[750px]"
              descriptionClass="text-primary-50"
              listTextClass="text-primary-50"
              inputFieldClass="text-accent placeholder:text-primary-50 border-accent"
            />
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default AboutCTA;
