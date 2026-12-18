import integrationImage1 from '@public/images/ns-img-179.png';
import integrationImage2 from '@public/images/ns-img-180.png';
import integrationImage3 from '@public/images/ns-img-181.png';
import integrationImage4 from '@public/images/ns-img-182.png';
import gradient9 from '@public/images/ns-img-501.png';
import gradient32 from '@public/images/ns-img-520.png';
import gradient33 from '@public/images/ns-img-521.png';
import gradient34 from '@public/images/ns-img-522.png';
import Image from 'next/image';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import StackCardItem from '../ui/stack-card/StackCardItem';
import StackCardWrapper from '../ui/stack-card/StackCardWrapper';

const Integration = () => {
  return (
    <section className="pt-16 pb-16 md:pt-20 md:pb-20 lg:pt-[90px] lg:pb-[90px] xl:pt-[150px] xl:pb-[250px]">
      <div className="bg-background-2 ">
        <div className="main-container">
          <div className="flex flex-col items-start gap-x-[140px] gap-y-24 lg:flex-row">
            <div className="mx-auto w-full max-w-[520px] text-center lg:sticky lg:top-28 lg:mx-0 lg:max-w-full lg:flex-1 lg:text-left">
              <RevealAnimation delay={0.2}>
                <span className="badge badge-green mb-5">Our Process</span>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <h2 className="mb-3 max-w-[529px]">Expert digital delivery from concept to launch.</h2>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <p className="mb-7 lg:max-w-[620px]">
                  Our structured approach ensures your web application or platform is built for speed, security, and long-term commercial success in an AI-driven market.
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.5}>
                <div>
                  <LinkButton
                    href="/process"
                    rel="noopener noreferrer"
                    className="btn btn-secondary hover:btn-primary  btn-md mx-auto w-[85%] md:w-auto">
                    Start Your Journey
                  </LinkButton>
                </div>
              </RevealAnimation>
            </div>
            <StackCardWrapper
              topOffset="15vh"
              gap="24px"
              initDelay={100}
              className="mx-auto w-full max-w-full sm:max-w-[60%] md:max-w-[50%] lg:mx-0 lg:max-w-full lg:flex-1">
              {/* Case Item 1*/}
              <StackCardItem>
                <div className="max-w-full max-sm:min-h-[433px] lg:max-w-[483px]">
                  <div className="relative z-[10] overflow-hidden rounded-[20px] p-2.5">
                    {/* gradient border img  */}
                    <figure className="pointer-events-none absolute top-[-66%] left-[-52%] z-[-1] w-[600px] rotate-[-41deg] select-none md:top-[-99%] md:left-[-103%] md:w-[900px] xl:w-[1050px]">
                      <Image src={gradient32} alt="gradient-border" className="h-full w-full object-cover" />
                    </figure>
                    <figure className=" space-y-6 rounded-xl bg-white p-8">
                      <figcaption className="space-y-2">
                        <h3 className="text-heading-5">Strategic Discovery &amp; Planning.</h3>
                        <p className="max-w-[250px]">
                          We define your commercial objectives first, ensuring every technical decision serves your specific business goals and ROI.
                        </p>
                      </figcaption>
                      <figure className="w-full max-w-[385px]">
                        <Image
                          src={integrationImage1}
                          alt="case icon"
                          className="w-full md:max-h-[300px] md:min-h-[300px]"
                        />
                      </figure>
                    </figure>
                  </div>
                </div>
              </StackCardItem>

              {/*Case Item 2*/}
              <StackCardItem>
                <div className="max-w-full max-sm:min-h-[433px] lg:max-w-[483px]">
                  <div className="relative z-[10] overflow-hidden rounded-[20px] p-2.5">
                    {/* gradient border img  */}
                    <figure className="pointer-events-none absolute top-[-76%] left-[-62%] z-[-1] w-[600px] rotate-[-41deg] select-none md:top-[-111%] md:left-[-103%] md:w-[900px] xl:w-[1050px]">
                      <Image src={gradient33} alt="gradient-border" className="h-full w-full object-cover" />
                    </figure>
                    <figure className=" space-y-6 rounded-xl bg-white p-8">
                      <figcaption className="space-y-2">
                        <h3 className="text-heading-5">Bespoke UI/UX Design.</h3>
                        <p className="max-w-[250px]">Crafting high-converting, mobile-first interfaces that embody your brand’s authority and deliver seamless user experiences.</p>
                      </figcaption>
                      <div className="w-full max-w-[400px] overflow-hidden rounded-2xl">
                        <Image
                          src={integrationImage2}
                          alt="case icon"
                          className="w-full md:max-h-[300px] md:min-h-[300px] "
                        />
                      </div>
                    </figure>
                  </div>
                </div>
              </StackCardItem>

              {/*Case Item 3*/}
              <StackCardItem>
                <div className="max-w-full max-sm:min-h-[433px] lg:max-w-[483px]">
                  <div className="relative z-[10] overflow-hidden rounded-[20px] p-2.5">
                    {/* gradient border img  */}
                    <figure className="pointer-events-none absolute top-[-75%] left-[-65%] z-[-1] w-[600px] rotate-[-41deg] select-none md:top-[-111%] md:left-[-103%] md:w-[900px] xl:w-[1050px]">
                      <Image src={gradient34} alt="gradient-border" className="h-full w-full object-cover" />
                    </figure>
                    <figure className=" space-y-6 rounded-xl bg-white p-8">
                      <figcaption className="space-y-2">
                        <h3 className="text-heading-5">Development &amp; AI Integration.</h3>
                        <p className="max-w-[250px]">Engineering robust platforms with custom CMS capabilities and intelligent automation to future-proof your digital infrastructure.</p>
                      </figcaption>
                      <div className="w-full max-w-[400px] overflow-hidden rounded-2xl">
                        <Image
                          src={integrationImage3}
                          alt="case icon"
                          className="w-full md:max-h-[300px] md:min-h-[300px] "
                        />
                      </div>
                    </figure>
                  </div>
                </div>
              </StackCardItem>

              {/*Case Item 4*/}
              <StackCardItem>
                <div className="max-w-full max-sm:min-h-[433px] lg:max-w-[483px]">
                  <div className="relative z-[10] overflow-hidden rounded-[20px] p-2.5">
                    {/* gradient border img  */}
                    <figure className="pointer-events-none absolute top-[-66%] left-[-30%] z-[-1] w-[600px] rotate-[245deg] select-none max-[376px]:left-[-40%] md:top-[-97%] md:left-[-60%] md:w-[900px] lg:left-[-48%] xl:w-[1050px]">
                      <Image src={gradient9} alt="gradient-border" className="h-full w-full object-cover" />
                    </figure>
                    <figure className=" space-y-6 rounded-xl bg-white p-8">
                      <figcaption className="space-y-2">
                        <h3 className="text-heading-5">Optimisation &amp; Continuous Growth.</h3>
                        <p className="max-w-[250px]">
                          Beyond the launch, we provide proactive support and SEO-driven updates to keep your agency platform ranking and performing.
                        </p>
                      </figcaption>
                      <div className="w-full max-w-[400px] overflow-hidden rounded-2xl">
                        <Link href="/process">
                          <Image
                            src={integrationImage4}
                            alt="case icon"
                            className="w-full rounded-xl md:max-h-[300px] md:min-h-[300px] "
                          />
                        </Link>
                      </div>
                    </figure>
                  </div>
                </div>
              </StackCardItem>
            </StackCardWrapper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integration;
