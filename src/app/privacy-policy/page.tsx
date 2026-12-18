import { EMAIL, SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Digi InFusion',
  description: 'Learn how Digi InFusion handles project enquiries and analytics preferences on this website.',
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  robots: { index: true, follow: true },
};

const PrivacyPolicy = () => (
  <main className="bg-background-2">
    <section className="pt-[150px] pb-20 md:pt-[180px] lg:pt-[200px]">
      <div className="main-container max-w-[900px]">
        <span className="badge badge-secondary mb-5">Draft for review</span>
        <h1 className="mb-6 text-heading-2 md:text-heading-1">Privacy Policy</h1>
        <p className="mb-10 text-muted-foreground">Last updated: 16 December 2026</p>

        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-heading-5">Who we are</h2>
            <p>Digi InFusion is a Mumbai-based digital agency. For privacy questions, contact us at {EMAIL}.</p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">Information you provide</h2>
            <p>
              When you submit a project enquiry, the form sends your name, email address, phone number if supplied,
              selected service and message so we can respond. The form is delivered by our email provider, Resend.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">Analytics and your choice</h2>
            <p>
              Google Analytics is loaded only after you accept analytics in the consent banner, and only when the
              website has a valid measurement ID configured. If you reject, the Google Analytics script is not loaded.
              Your choice is saved in this browser&apos;s local storage as <code>cookie-consent</code>; clearing site
              storage removes that saved preference. When enabled, analytics may record page views and selected
              interaction events, but not the contents of enquiry forms.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">How information is used</h2>
            <p>
              Enquiry details are used to review and respond to your request. Analytics, when consented to, helps us
              understand website usage. We do not use the enquiry form to subscribe you to marketing messages.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">External services and links</h2>
            <p>
              Enquiry delivery uses Resend. If analytics is accepted and configured, Google Analytics processes
              analytics data under its own terms. This website may also link to third-party websites whose privacy
              practices Digi InFusion does not control.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-heading-5">Requests and policy review</h2>
            <p>
              To ask about or request correction or deletion of information you submitted, contact {EMAIL}. This
              policy is a draft and should be reviewed against the agency&apos;s retention practices and applicable
              legal requirements before publication.
            </p>
          </section>
        </div>
      </div>
    </section>
  </main>
);

export default PrivacyPolicy;
