
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const VidgetSection = () => {
  return (
    <section className="relative overflow-hidden bg-secondary py-20 md:py-28 xl:py-[130px]">
      <div className="main-container">
        <div className="grid grid-cols-12 items-center gap-10 lg:gap-8">

          {/* Left Content */}
          <div className="col-span-12 lg:col-span-6">
            <RevealAnimation delay={0.1}>
              <span className="badge badge-yellow-v2">
                How We Work
              </span>
            </RevealAnimation>

            <RevealAnimation delay={0.2}>
              <h2 className="mt-7 max-w-[620px] text-accent">
                Better connections.
                <span className="block text-white">
                  Bigger possibilities.
                </span>
              </h2>
            </RevealAnimation>

            <RevealAnimation delay={0.3}>
              <p className="mt-7 max-w-[450px] text-lg leading-relaxed text-primary-50/75">
                We connect strategy, creativity and technology to turn
                your business goals into digital experiences that matter.
              </p>
            </RevealAnimation>

            <RevealAnimation delay={0.4}>
              <div className="mt-9 flex flex-wrap gap-4">
                <LinkButton
                  href="/process"
                  className="btn btn-md btn-accent hover:btn-primary"
                >
                  Explore Our Approach
                </LinkButton>

                <LinkButton
                  href="/contact-us"
                  className="btn btn-md btn-transparent border border-accent text-accent hover:btn-accent"
                >
                  Let's Talk
                </LinkButton>
              </div>
            </RevealAnimation>

            {/* Small Supporting Detail */}
            <RevealAnimation delay={0.5}>
              <div className="mt-14 flex items-center gap-4 border-t border-white/15 pt-6">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <p className="text-sm tracking-wide text-primary-50/60">
                  One team. Every digital touchpoint.
                </p>
              </div>
            </RevealAnimation>
          </div>

          {/* Right Visual */}
          <div className="col-span-12 lg:col-span-6">
            <RevealAnimation delay={0.3}>
              <div className="relative mx-auto aspect-square w-full max-w-[540px]">

                {/* Background Glow */}
                <div className="absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[85px]" />

                <svg
                  viewBox="0 0 500 500"
                  className="relative z-10 h-full w-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Outer Rings */}
                  <circle
                    cx="250"
                    cy="250"
                    r="205"
                    stroke="white"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                    strokeDasharray="4 9"
                  />

                  <circle
                    cx="250"
                    cy="250"
                    r="150"
                    stroke="white"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                  />

                  {/* Connecting Lines */}
                  <path
                    d="M250 70V170M430 250H330M250 430V330M70 250H170"
                    stroke="white"
                    strokeOpacity="0.3"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                  />

                  <path
                    d="M123 123L190 190M377 123L310 190M377 377L310 310M123 377L190 310"
                    stroke="white"
                    strokeOpacity="0.15"
                    strokeWidth="1"
                  />

                  {/* Center */}
                  <circle cx="250" cy="250" r="76" fill="#FCD34D" />
                  <circle
                    cx="250"
                    cy="250"
                    r="88"
                    stroke="#FCD34D"
                    strokeOpacity="0.3"
                  />

                  <text
                    x="250"
                    y="246"
                    textAnchor="middle"
                    fill="#183B32"
                    fontSize="21"
                    fontWeight="800"
                    letterSpacing="1"
                  >
                    DIGI
                  </text>

                  <text
                    x="250"
                    y="270"
                    textAnchor="middle"
                    fill="#183B32"
                    fontSize="13"
                    fontWeight="700"
                    letterSpacing="2"
                  >
                    INFUSION
                  </text>

                  {/* Strategy */}
                  <circle cx="250" cy="70" r="42" fill="#FCD34D" />
                  <g
                    transform="translate(230 50)"
                    stroke="#183B32"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="17" cy="17" r="11" />
                    <path d="m25 25 8 8M17 11v12M11 17h12" />
                  </g>

                  {/* Development */}
                  <circle cx="430" cy="250" r="42" fill="#60A5FA" />
                  <g
                    transform="translate(410 230)"
                    stroke="#183B32"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m13 9-10 11 10 11M27 9l10 11-10 11M24 4l-11 34" />
                  </g>

                  {/* Marketing */}
                  <circle cx="250" cy="430" r="42" fill="#34D399" />
                  <g
                    transform="translate(230 410)"
                    stroke="#183B32"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 17h8l20-10v26L12 23H4zM12 25l5 12h8l-6-15" />
                  </g>

                  {/* Design */}
                  <circle cx="70" cy="250" r="42" fill="#F472B6" />
                  <g
                    transform="translate(50 230)"
                    stroke="#183B32"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m28 4 8 8-21 21-11 3 3-11zM23 9l8 8" />
                  </g>

                  {/* Decorative Dots */}
                  <circle cx="123" cy="123" r="5" fill="#FCD34D" />
                  <circle cx="377" cy="123" r="5" fill="#34D399" />
                  <circle cx="377" cy="377" r="5" fill="#F472B6" />
                  <circle cx="123" cy="377" r="5" fill="#60A5FA" />
                </svg>

                {/* Floating Label */}
                <div className="absolute right-0 top-[12%] rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wider text-white/70 backdrop-blur-md">
                  CONNECTED THINKING
                </div>

                <div className="absolute bottom-[8%] left-0 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-wider text-white/70 backdrop-blur-md">
                  DIGITAL POSSIBILITIES
                </div>
              </div>
            </RevealAnimation>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VidgetSection;
