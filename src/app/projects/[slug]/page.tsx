import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';
import { getAllProjects, getProjectBySlug } from '@/data/projects';
import { getServiceTitle } from '@/data/service-titles';
import gradientImage from '@public/images/ns-img-497.png';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {};
  }

  const url = `https://www.digiinfusion.com/projects/${project.slug}`;
  return {
    title: `${project.title} | Projects | Digi InFusion`,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: 'Digi InFusion',
      title: `${project.title} | Digi InFusion`,
      description: project.summary,
      images: [
        {
          url: `https://www.digiinfusion.com${project.cover.src}`,
          width: 1600,
          height: 1000,
          alt: project.cover.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Digi InFusion`,
      description: project.summary,
      images: [`https://www.digiinfusion.com${project.cover.src}`],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const previousProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `https://www.digiinfusion.com/projects/${project.slug}`,
    image: `https://www.digiinfusion.com${project.cover.src}`,
    creator: {
      '@type': 'Organization',
      name: 'Digi InFusion',
      url: 'https://www.digiinfusion.com/',
    },
  };

  return (
    <main className="bg-background-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <Link
              href="/projects"
              className="mb-8 inline-block text-tagline-2 text-muted-foreground underline underline-offset-4 hover:text-secondary">
              Projects
            </Link>
          </RevealAnimation>
          <div className="max-w-[820px]">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-secondary">Project</span>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <h1 className="mt-6 mb-5">{project.title}</h1>
            </RevealAnimation>
            <RevealAnimation delay={0.4}>
              <p className="max-w-[680px] text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.5}>
            <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-stroke-3 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="mb-2 text-tagline-2 text-muted-foreground">Industry</dt>
                <dd className="text-secondary">{project.industry}</dd>
              </div>
              {project.year && (
                <div>
                  <dt className="mb-2 text-tagline-2 text-muted-foreground">Year</dt>
                  <dd className="text-secondary">{project.year}</dd>
                </div>
              )}
              {project.ourRole && (
                <div>
                  <dt className="mb-2 text-tagline-2 text-muted-foreground">Our role</dt>
                  <dd className="text-secondary">{project.ourRole}</dd>
                </div>
              )}
              {project.client && (
                <div>
                  <dt className="mb-2 text-tagline-2 text-muted-foreground">Client</dt>
                  <dd className="text-secondary">{project.client}</dd>
                </div>
              )}
              <div>
                <dt className="mb-2 text-tagline-2 text-muted-foreground">Services</dt>
                <dd className="space-y-1">
                  {project.servicesDelivered.map((slug) => (
                    <Link
                      key={slug}
                      href={`/services/${slug}`}
                      className="block text-secondary underline decoration-primary-500/40 underline-offset-4 hover:text-primary-500">
                      {getServiceTitle(slug)}
                    </Link>
                  ))}
                </dd>
              </div>
            </dl>
          </RevealAnimation>

          {project.liveUrl && (
            <RevealAnimation delay={0.6}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-11 items-center text-secondary underline decoration-ember-text underline-offset-4 hover:text-primary-500">
                Visit live site
              </a>
            </RevealAnimation>
          )}
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation>
            <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-background-3">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={1600}
                height={1000}
                priority
                sizes="(max-width: 768px) 100vw, 1260px"
                className="h-full w-full object-cover"
              />
            </div>
          </RevealAnimation>
        </div>
      </section>

      {project.requirement && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            <div className="grid gap-8 border-t border-stroke-1 pt-10 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">The requirement</h2>
              <p className="max-w-[720px] text-lg leading-relaxed text-secondary">{project.requirement}</p>
            </div>
          </div>
        </section>
      )}

      {project.problem && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            <div className="grid gap-8 border-t border-stroke-1 pt-10 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">The challenge</h2>
              <p className="max-w-[720px] text-lg leading-relaxed text-secondary">{project.problem}</p>
            </div>
          </div>
        </section>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="bg-background-3 py-16 md:py-20 lg:py-[100px]">
          <div className="main-container">
            <RevealAnimation>
              <div>
                <h2 className="mb-10">What the website includes</h2>
                <ul className="grid gap-x-10 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="border-b border-stroke-3 py-4 text-secondary">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealAnimation>
          </div>
        </section>
      )}

      {project.solution && (
        <section className="py-16 md:py-20 lg:py-[100px]">
          <div className="main-container">
            <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">Our solution</h2>
              <div className="max-w-[720px]">
                <p className="mb-6 text-lg leading-relaxed text-secondary">{project.solution}</p>
                <ul className="flex flex-wrap gap-x-5 gap-y-3">
                  {project.servicesDelivered.map((serviceSlug) => (
                    <li key={serviceSlug}>
                      <Link
                        href={`/services/${serviceSlug}`}
                        className="text-secondary underline decoration-primary-500/40 underline-offset-4 hover:text-primary-500">
                        {getServiceTitle(serviceSlug)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {project.gallery && project.gallery.length > 0 && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            <RevealAnimation>
              <div className="grid items-start gap-6 md:grid-cols-[1fr_1.6fr]">
                {project.gallery.map((image, index) => (
                  <div
                    key={image.src}
                    className={index === 0
                      ? 'mx-auto aspect-[4/7] w-full max-w-[360px] overflow-hidden rounded-[20px] bg-background-3'
                      : 'aspect-[16/10] overflow-hidden rounded-[20px] bg-background-3'}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={index === 0 ? 800 : 1600}
                      height={index === 0 ? 1400 : 1000}
                      sizes={index === 0 ? '(max-width: 768px) 100vw, 360px' : '(max-width: 768px) 100vw, 800px'}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </RevealAnimation>
          </div>
        </section>
      )}

      {project.technologies && project.technologies.length > 0 && (
        <section className="pb-16 md:pb-20 lg:pb-[100px]">
          <div className="main-container">
            <div className="grid gap-8 border-t border-stroke-1 pt-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 md:text-heading-4">Technologies</h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {project.technologies.map((technology) => (
                  <li key={technology} className="text-secondary underline decoration-primary-500/40 underline-offset-4">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {project.outcomes && project.outcomes.length > 0 && (
        <section className="bg-secondary py-16 text-accent md:py-20 lg:py-[100px]">
          <div className="main-container">
            <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:gap-[100px]">
              <h2 className="text-heading-5 text-accent md:text-heading-4">Outcomes</h2>
              <ul className="divide-y divide-primary-50/30">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="py-4 text-primary-50">{outcome}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-20 lg:py-[100px]">
        <div className="main-container">
          <nav aria-label="Project navigation" className="grid border-y border-stroke-3 md:grid-cols-2">
            <Link
              href={`/projects/${previousProject.slug}`}
              className="border-b border-stroke-3 py-6 text-secondary md:border-r md:border-b-0 md:pr-8">
              <span className="mb-2 block text-tagline-2 text-muted-foreground">Previous project</span>
              <span className="text-heading-6">← {previousProject.title}</span>
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="py-6 text-right text-secondary md:pl-8">
              <span className="mb-2 block text-tagline-2 text-muted-foreground">Next project</span>
              <span className="text-heading-6">{nextProject.title} →</span>
            </Link>
          </nav>
        </div>
      </section>

      <section className="px-5 pb-16 md:pb-20 lg:pb-[100px]">
        <div className="mx-auto max-w-[1260px]">
          <RevealAnimation>
            <div className="relative overflow-hidden rounded-[20px] bg-secondary px-6 py-12 md:px-10 lg:px-16 lg:py-[70px]">
              <div className="pointer-events-none absolute -bottom-52 left-7 -z-0 h-[600px] w-[600px] -translate-x-1/2 rotate-[120deg] opacity-50">
                <Image src={gradientImage} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="relative z-10 max-w-[720px]">
                <span className="badge badge-blur mb-5 text-primary-50">Start a project</span>
                <h2 className="mb-4 text-accent">Want something similar for your business?</h2>
                <p className="mb-7 max-w-[620px] text-primary-50">
                  Tell us about the product, audience and buying journey you want to improve.
                </p>
                <LinkButton
                  href="/contact-us?service=website-design-development"
                  className="btn btn-md btn-accent hover:btn-primary">
                  Start a project
                </LinkButton>
              </div>
            </div>
          </RevealAnimation>
        </div>
      </section>
    </main>
  );
}
