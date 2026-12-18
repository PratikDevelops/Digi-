import RevealAnimation from '@/components/animation/RevealAnimation';
import { blogPosts } from '@/data/blogs/posts';
import { SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Editorial Drafts | Digi InFusion',
  description: 'Unpublished Digi InFusion editorial drafts about websites, applications and search-friendly structure.',
  alternates: { canonical: `${SITE_URL}/blog` },
  robots: { index: false, follow: true },
};

export default function BlogDraftsPage() {
  return (
    <main className="bg-background-2">
      <section className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container">
          <div className="mb-12 max-w-[760px]">
            <span className="badge badge-secondary mb-5">Editorial drafts</span>
            <h1 className="mb-5 text-heading-2 md:text-heading-1">Articles in preparation</h1>
            <p className="text-lg text-muted-foreground">
              These unpublished drafts are for editorial review and are not included in the sitemap or site navigation.
            </p>
          </div>
          <div className="divide-y divide-stroke-1 border-y border-stroke-1">
            {blogPosts.map((post, index) => (
              <RevealAnimation key={post.slug} delay={0.1 + index * 0.1}>
                <article className="py-6 md:py-8">
                  <span className="mb-3 inline-block text-tagline-2 text-muted-foreground">Draft</span>
                  <h2 className="mb-3 text-heading-5">
                    <Link
                      className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
                      href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="max-w-[720px] text-muted-foreground">{post.description}</p>
                </article>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
