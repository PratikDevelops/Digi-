import RevealAnimation from '@/components/animation/RevealAnimation';
import ProjectCard from '@/components/projects/ProjectCard';
import LinkButton from '@/components/ui/button/LinkButton';
import gradientImage from '@public/images/ns-img-497.png';
import { getAllProjects } from '@/data/projects';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Projects | Digi InFusion',
  description: 'Selected e-commerce projects and digital work delivered by Digi InFusion.',
  alternates: { canonical: 'https://www.digiinfusion.com/projects' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digiinfusion.com/projects',
    siteName: 'Digi InFusion',
    title: 'Projects | Digi InFusion',
    description: 'Selected e-commerce projects and digital work delivered by Digi InFusion.',
  },
  twitter: {
    card: 'summary',
    title: 'Projects | Digi InFusion',
    description: 'Selected e-commerce projects and digital work delivered by Digi InFusion.',
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="bg-background-2">
      <section className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-secondary">Projects</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h1 className="mt-6 mb-5 max-w-[820px]">Selected digital work</h1>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="max-w-[680px] text-lg leading-relaxed text-muted-foreground">
              E-commerce projects built around clear product journeys, considered design and practical paths to purchase.
            </p>
          </RevealAnimation>
        </div>
      </section>

      <section className="pb-16 md:pb-20 lg:pb-[100px]">
        <div className="main-container">
          <div className="grid gap-12 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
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
                <h2 className="mb-4 text-accent">Have a project in mind?</h2>
                <p className="mb-7 max-w-[620px] text-primary-50">
                  Tell us about the digital requirement and the next step your business needs to take.
                </p>
                <LinkButton href="/contact-us?service=website-design-development" className="btn btn-md btn-accent hover:btn-primary">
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
