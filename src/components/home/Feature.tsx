import feature1 from '@public/images/ns-img-175.png';
import feature2 from '@public/images/ns-img-176.png';
import feature3 from '@public/images/ns-img-177.png';
import feature4 from '@public/images/ns-img-178.png';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';

const Feature = () => {
  return (
    <section className="bg-white pt-16 pb-16 md:pt-20 md:pb-20 lg:pt-[90px] lg:pb-[90px] xl:pt-[100px] xl:pb-[100px] ">
      <div className="main-container">
        <div className="mx-auto mb-10 max-w-[750px] space-y-5 text-center md:mb-[70px]">
          <RevealAnimation delay={0.2}>
            <span className="badge badge-green">Our Approach</span>
          </RevealAnimation>
          <div>
            <RevealAnimation delay={0.3}>
              <h2 className="mb-3">Connected thinking across every digital discipline.</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="text-muted-foreground mx-auto max-w-[600px]">
                Digi InFusion brings design, development, marketing and technology together through a coordinated approach shaped around each business requirement.
              </p>
            </RevealAnimation>
          </div>
        </div>
        {/* feature Items */}
        <div className="mb-10 grid grid-cols-12 gap-8 xl:mb-18">
          <RevealAnimation delay={0.5} className="col-span-12 md:col-span-6 lg:col-span-8">
            <div className="bg-background-3  space-y-6 rounded-[20px] p-8">
              <div className="space-y-2">
                <h3 className="text-heading-5 max-sm:text-heading-6">Websites with a purpose.</h3>
                <p className="max-w-[450px]">
                  Professional, responsive websites that support business goals, with clear navigation, considered design and maintainable implementation.
                </p>
              </div>
              <figure className="w-full">
                <Image
                  src={feature1}
                  alt="Website design and development"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="block w-full rounded-2xl object-cover "
                />
              </figure>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.6} className="col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-background-3  space-y-6 rounded-[20px] p-8 h-full">
              <div className="space-y-2">
                <h3 className="text-heading-5 max-sm:text-heading-6">Applications that support real work.</h3>
                <p className="max-w-[220px]">Mobile and web applications designed around operational needs, customer journeys and practical workflows.</p>
              </div>
              <figure className="w-full">
                <Image
                  src={feature2}
                  alt="AI integration and agent development"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="block w-full rounded-2xl object-cover "
                />
              </figure>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.7} className="col-span-12 md:col-span-6 lg:col-span-4">
            <div className="bg-background-3  space-y-6 rounded-[20px] p-8 h-full">
              <div className="space-y-2">
                <h3 className="text-heading-5 max-sm:text-heading-6">Clear, accessible experiences.</h3>
                <p>UI/UX design that balances user needs, visual hierarchy, consistency and responsive usability.</p>
              </div>
              <figure className="w-full">
                <Image
                  src={feature3}
                  alt="User interface and experience design"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="block w-full rounded-2xl object-cover "
                />
              </figure>
            </div>
          </RevealAnimation>
          <RevealAnimation delay={0.8} className="col-span-12 md:col-span-6 lg:col-span-8">
            <div className="bg-background-3  space-y-6 rounded-[20px] p-8">
              <div className="max-w-[285px] space-y-2">
                <h3 className="text-heading-5 max-sm:text-heading-6">Brand communication that stays consistent.</h3>
                <p className="max-w-[311px]">
                  Graphic design and brand systems that communicate identity, audience and message across business, marketing and digital applications.
                </p>
              </div>
              <figure className="w-full">
                <Image
                  src={feature4}
                  alt="Brand identity and graphic design"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="block h-full w-full rounded-2xl object-cover "
                />
              </figure>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Feature;
