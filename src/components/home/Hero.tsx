
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import GradientAnimation from './GradientAnimation';

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-[140px] pb-[80px] md:pt-[180px] md:pb-[110px] lg:pt-[210px]">
      <RevealAnimation delay={0.5} offset={0}>
        <figure className="absolute top-0 left-1/2 z-0 h-full w-full max-w-[1390px] -translate-x-1/2 opacity-30">
          <GradientAnimation />
        </figure>
      </RevealAnimation>

      <div className="main-container relative z-10">

        {/* Hero Content */}
        <div className="mx-auto max-w-[1000px] text-center">

          <RevealAnimation delay={0.1}>
            <span className="badge badge-secondary">
              Creative Technology · Strategy · Digital Growth
            </span>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <h1 className="mx-auto mt-8 max-w-[1000px] text-heading-3 leading-[1.08] md:text-heading-2 lg:text-heading-1">
              We Build Digital Experiences That Move Businesses Forward.
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <p className="mx-auto mt-6 max-w-[600px] text-lg text-muted-foreground">
              From powerful websites and applications to digital marketing,
              we combine creativity and technology to help ambitious brands grow.
            </p>
          </RevealAnimation>

          <RevealAnimation delay={0.4}>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <LinkButton href="/contact-us" className="btn btn-xl btn-primary">
                Start a project
              </LinkButton>

              <LinkButton href="/projects" className="btn btn-xl btn-white">
                Explore our work
              </LinkButton>
            </div>
          </RevealAnimation>

        </div>

        {/* Featured Project */}
        <RevealAnimation delay={0.5}>
          <div className="relative mx-auto mt-16 max-w-[1100px]">

            <div className="relative overflow-hidden rounded-[20px] border border-stroke-1 bg-background-1 shadow-2xl">

              {/* Browser Header */}
              <div className="flex items-center gap-3 border-b border-stroke-1 px-4 py-4 md:px-6">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-3 rounded-full bg-[#E66B45]" />
                  <span className="size-3 rounded-full bg-[#183B32]" />
                  <span className="size-3 rounded-full bg-[#96BAAB]" />
                </div>

                <div className="flex-1">
                  <div className="mx-auto max-w-[300px] rounded-md bg-background-3 px-3 py-2 text-center text-xs text-secondary">
                    elder-mart.com
                  </div>
                </div>
              </div>

              {/* Project Image */}
              <Image
                src="/images/projects/elder-mart/cover.webp"
                alt="Elder-Mart e-commerce project showcase"
                width={1600}
                height={1000}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 90vw"
                className="w-full object-cover"
              />

            </div>

            {/* Project Label */}
            <div className="mt-5 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-muted-foreground">
                  Featured Project
                </p>
                <h2 className="mt-1 text-xl">
                  Elder Mart
                </h2>
              </div>

              <p className="text-sm text-muted-foreground">
                E-commerce · Digital Experience
              </p>
            </div>

          </div>
        </RevealAnimation>

      </div>
    </section>
  );
};

export default Hero;
