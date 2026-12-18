import RevealAnimation from '@/components/animation/RevealAnimation';
import { JsonLd } from '@/components/json-ld/JsonLd';
import { blogPosts, getBlogPostBySlug } from '@/data/blogs/posts';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {};
  }

  const url = `${SITE_URL}/blog/${post.slug}`;
  const title = `${post.title} | ${SITE_NAME}`;
  return {
    title,
    description: post.description,
    keywords: post.keyword,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE_NAME,
      title,
      description: post.description,
    },
  };
}

export default async function BlogDraftPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return (
    <main className="bg-background-2">
      <JsonLd
        article={{
          headline: post.title,
          description: post.description,
          author: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
          publisher: { '@type': 'Organization', name: SITE_NAME },
          url,
          mainEntityOfPage: url,
        }}
      />
      <article className="pt-[150px] pb-16 md:pt-[180px] md:pb-20 lg:pt-[200px] lg:pb-[100px]">
        <div className="main-container max-w-[900px]">
          <span className="badge badge-secondary mb-5">Unpublished draft</span>
          <h1 className="mb-6 text-heading-2 md:text-heading-1">{post.title}</h1>
          <p className="mb-12 max-w-[720px] text-lg text-muted-foreground">{post.description}</p>
          <div className="space-y-10">
            {post.sections.map((section, index) => (
              <RevealAnimation key={section.heading} delay={0.1 + index * 0.1}>
                <section className="border-t border-stroke-1 pt-6">
                  <h2 className="mb-4 text-heading-5">{section.heading}</h2>
                  <div className="space-y-4 text-muted-foreground">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
