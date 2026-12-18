'use client';

import { CheckIcon } from '@/icons';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';

interface PricingFeature {
  id: string;
  text: string;
  isActive: boolean;
}

interface PricingCard {
  id: string;
  title: string;
  description: string;
  isFeatured: boolean;
  features: PricingFeature[];
}

const pricingData: PricingCard[] = [
  {
    id: 'mvp-build',
    title: 'Discovery',
    description: 'Understand the business, audience, requirements and practical outcome.',
    isFeatured: false,
    features: [
      { id: 'lean-scope', text: 'Requirements and challenges', isActive: true },
      { id: 'nextjs-build', text: 'Next.js & TypeScript Build', isActive: true },
      { id: 'auth-billing', text: 'Business requirements and budget', isActive: true },
      { id: 'ux-design', text: 'Dashboard UI/UX Design', isActive: true },
    ],
  },
  {
    id: 'ai-platform',
    title: 'Strategic Planning',
    description: 'Define the recommended services, scope, milestones and approach.',
    isFeatured: true,
    features: [
      { id: 'ai-impl', text: 'Solution and technical approach', isActive: true },
      { id: 'rag-build', text: 'Vector DB & RAG Pipelines', isActive: true },
      { id: 'workflow-eng', text: 'AI-Native Feature Engineering', isActive: true },
      { id: 'tech-strat', text: 'Cost Engineering & Eval Suites', isActive: true },
    ],
  },
  {
    id: 'scale-engineering',
    title: 'Execution and Support',
    description: 'Deliver the agreed work, review progress and support ongoing improvements.',
    isFeatured: false,
    features: [
      { id: 'architecture', text: 'Agile implementation and testing', isActive: true },
      { id: 'sso-auth', text: 'SSO & Multi-Tenant Auth', isActive: true },
      { id: 'analytics', text: 'Real-Time Analytics Dashboards', isActive: true },
      { id: 'performance', text: 'Performance & Migration', isActive: true },
    ],
  },
];

const Pricing = () => {
  return (
    <section className="relative overflow-hidden py-24 xl:py-[200px]">
      <div className="main-container space-y-[70px]">
        <div className="flex flex-col items-center text-center">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-yellow-v2 mb-5">Project Engagement</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2 className="mx-auto mb-8 max-w-[750px]">Start with a clear, practical plan.</h2>
          </RevealAnimation>
          <p className="mx-auto max-w-[872px]">
            Every engagement is shaped around the client's actual requirements. Scope, deliverables, milestones and pricing are discussed clearly before execution begins.
          </p>
        </div>
        <div className="relative">
          <div className="flex items-stretch gap-8 max-lg:flex-col">
            {pricingData.map((card, index) => (
              <RevealAnimation key={card.id} delay={0.4 + index * 0.2} className="flex flex-1">
                <div
                  className={cn(
                    'flex flex-col flex-1 rounded-[20px] max-lg:w-full',
                    card.isFeatured
                      ? "bg-[url('/images/ns-img-25.png')] bg-cover bg-center bg-no-repeat p-2.5"
                      : 'bg-background-3  w-full p-8',
                  )}>
                  <div className={cn('flex flex-col flex-1 justify-between', card.isFeatured && 'rounded-xl bg-white p-8 ')}>
                    <div>
                      <h3 className={cn('text-heading-5 font-normal', card.isFeatured ? 'mb-2.5' : 'mb-2')}>
                        {card.title}
                      </h3>
                      <p className="mb-6 max-w-[280px]">{card.description}</p>
                      
                      <ul className="relative list-none space-y-2.5 mb-8">
                        {card.features.map((feature) => (
                          <li key={feature.id} className="flex items-center gap-2.5">
                            <span className={cn('size-5 rounded-full flex items-center justify-center', feature.isActive ? 'bg-secondary ' : ' bg-white')}>
                              <CheckIcon className={cn(feature.isActive ? ' fill-white' : 'fill-secondary/60 ')} />
                            </span>
                            <span className={cn('text-tagline-1 font-normal', feature.isActive ? 'text-secondary ' : 'text-muted-foreground')}>
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/contact-us"
                      className={cn(
                        'btn btn-md block w-full text-center first-letter:uppercase before:content-none mt-auto',
                        card.isFeatured
                          ? 'btn-secondary  hover:btn-primary'
                          : 'btn-white  hover:btn-secondary ',
                      )}>
                      Discuss a Project
                    </Link>
                  </div>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
