import { EMAIL, SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use | Digi InFusion',
  description: 'Review the draft terms for using the Digi InFusion website and making a project enquiry.',
  alternates: { canonical: `${SITE_URL}/terms` },
  robots: { index: true, follow: true },
};

const Terms = () => (
  <main className="bg-background-2">
    <section className="pt-[150px] pb-20 md:pt-[180px] lg:pt-[200px]">
      <div className="main-container max-w-[900px]">
        <span className="badge badge-secondary mb-5">Draft for review</span>
        <h1 className="mb-6 text-heading-2 md:text-heading-1">Terms of Use</h1>
        <p className="mb-10 text-muted-foreground">Last updated: 16 December 2026</p>

        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-heading-5">Website information</h2>
            <p>
              This website provides general information about Digi InFusion and its services. Details, scope,
              timelines, fees and responsibilities for any engagement must be agreed separately in writing.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">Enquiries and project work</h2>
            <p>
              Sending an enquiry does not create a service agreement. Work begins only after the parties agree on
              the applicable scope and terms. Results depend on the project, implementation and other factors; no
              specific business or marketing result is promised by this website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">Website use and third-party links</h2>
            <p>
              Do not misuse this website or attempt to disrupt its operation. Links to other websites are provided
              for convenience; their content and terms are managed by those third parties.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">Questions and review</h2>
            <p>
              For questions about these draft terms, contact {EMAIL}. This page should be reviewed for the agency&apos;s
              intended contracting, intellectual property and liability terms before publication.
            </p>
          </section>
        </div>
      </div>
    </section>
  </main>
);

export default Terms;
