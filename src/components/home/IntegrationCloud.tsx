
import css3 from '@public/images/icons/css3.svg';
import figma from '@public/images/icons/figma.svg';
import google from '@public/images/icons/google.svg';
import html5 from '@public/images/icons/html5.svg';
import javascript from '@public/images/icons/javascript.svg';
import jquery from '@public/images/icons/jquery.svg';
import nextjs from '@public/images/icons/nextjs.svg';
import nodejs from '@public/images/icons/nodejs.svg';
import python from '@public/images/icons/python.svg';
import react from '@public/images/icons/react.svg';
import tailwind from '@public/images/icons/tailwind.svg';
import typescript from '@public/images/icons/typescript.svg';
import vercel from '@public/images/icons/vercel.svg';

import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const technologies = [
  { name: 'Next.js', icon: nextjs },
  { name: 'React', icon: react },
  { name: 'TypeScript', icon: typescript },
  { name: 'Python', icon: python },
  { name: 'Tailwind CSS', icon: tailwind },
  { name: 'HTML5', icon: html5 },
  { name: 'CSS3', icon: css3 },
  { name: 'Vercel', icon: vercel },
  { name: 'Node.js', icon: nodejs },
  { name: 'JavaScript', icon: javascript },
  { name: 'Google', icon: google },
  { name: 'jQuery', icon: jquery },
  { name: 'Figma', icon: figma },
];

const Integration = () => {
  return (
    <section className="pt-32 pb-20 sm:pt-36 md:pt-42 md:pb-28 lg:pb-44 xl:pt-[180px] xl:pb-[200px]">
      <RevealAnimation delay={0.1} offset={80}>
        <div className="relative z-10 mx-auto w-[95%] overflow-hidden rounded-4xl bg-white px-6 py-16 sm:px-10 md:min-h-[740px] md:px-[75px] md:py-[70px] 2xl:max-w-[1440px]">

          {/* Left floating technologies */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[32%] lg:block">
            <div className="absolute left-[18%] top-[13%] animate-[float_5s_ease-in-out_infinite]">
              <Image src={nextjs} alt="Next.js" width={68} height={68} />
            </div>

            <div className="absolute left-[48%] top-[25%] animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: '0.5s' }}>
              <Image src={react} alt="React" width={76} height={76} />
            </div>

            <div className="absolute left-[13%] top-[43%] animate-[float_5s_ease-in-out_infinite]" style={{ animationDelay: '1s' }}>
              <Image src={python} alt="Python" width={65} height={65} />
            </div>

            <div className="absolute left-[42%] top-[59%] animate-[float_7s_ease-in-out_infinite]">
              <Image src={html5} alt="HTML5" width={60} height={60} />
            </div>

            <div className="absolute left-[17%] top-[77%] animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: '1.5s' }}>
              <Image src={typescript} alt="TypeScript" width={66} height={66} />
            </div>

            <div className="absolute left-[65%] top-[82%] animate-[float_5s_ease-in-out_infinite]">
              <Image src={figma} alt="Figma" width={55} height={55} />
            </div>
          </div>

          {/* Right floating technologies */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[32%] lg:block">
            <div className="absolute right-[18%] top-[13%] animate-[float_6s_ease-in-out_infinite]">
              <Image src={vercel} alt="Vercel" width={66} height={66} />
            </div>

            <div className="absolute right-[48%] top-[27%] animate-[float_5s_ease-in-out_infinite]">
              <Image src={nodejs} alt="Node.js" width={68} height={68} />
            </div>

            <div className="absolute right-[13%] top-[44%] animate-[float_7s_ease-in-out_infinite]">
              <Image src={javascript} alt="JavaScript" width={65} height={65} />
            </div>

            <div className="absolute right-[43%] top-[60%] animate-[float_5s_ease-in-out_infinite]">
              <Image src={google} alt="Google" width={60} height={60} />
            </div>

            <div className="absolute right-[18%] top-[77%] animate-[float_6s_ease-in-out_infinite]">
              <Image src={tailwind} alt="Tailwind CSS" width={65} height={65} />
            </div>

            <div className="absolute right-[65%] top-[84%] animate-[float_5s_ease-in-out_infinite]">
              <Image src={jquery} alt="jQuery" width={55} height={55} />
            </div>

            <div className="absolute right-[4%] top-[60%] animate-[float_7s_ease-in-out_infinite]">
              <Image src={css3} alt="CSS3" width={50} height={50} />
            </div>
          </div>

          {/* Central content */}
          <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[520px] flex-col items-center justify-center text-center lg:min-h-[600px]">

            <RevealAnimation delay={0.2}>
              <span className="mb-6 inline-block text-sm font-semibold uppercase tracking-[0.2em] opacity-60">
                Technology & Innovation
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <h2 className="mb-5">
                Ideas powered by
                <br />
                the right technology.
              </h2>
            </RevealAnimation>

            <RevealAnimation delay={0.4}>
              <p className="mb-9 max-w-[430px]">
                We combine creativity, technology and strategic thinking
                to build digital experiences that work smarter, perform
                better and help businesses move forward.
              </p>
            </RevealAnimation>

            <RevealAnimation delay={0.5}>
              <LinkButton
                href="/contact-us"
                className="btn btn-secondary btn-md hover:btn-primary inline-block"
              >
                Let's Build Together
              </LinkButton>
            </RevealAnimation>

          </div>

          {/* Mobile floating technology icons */}
          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-7 px-3 lg:hidden">
            {technologies.map((technology, index) => (
              <RevealAnimation key={technology.name} delay={0.1 + (index % 5) * 0.08}>
                <div className="flex size-14 items-center justify-center">
                  <Image
                    src={technology.icon}
                    alt={technology.name}
                    width={42}
                    height={42}
                    className="size-full object-contain"
                  />
                </div>
              </RevealAnimation>
            ))}
          </div>

        </div>
      </RevealAnimation>
    </section>
  );
};

export default Integration;
