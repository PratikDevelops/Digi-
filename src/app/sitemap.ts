import { MetadataRoute } from 'next';
import { getAllProjects } from '@/data/projects';
import { servicesData } from '@/data/services-data';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Array<{ path: string; priority: number }> = [
    { path: '/', priority: 1 },
    { path: '/about', priority: 0.8 },
    { path: '/services', priority: 0.9 },
    { path: '/process', priority: 0.7 },
    { path: '/faq', priority: 0.6 },
    { path: '/contact-us', priority: 0.8 },
    { path: '/privacy-policy', priority: 0.3 },
    { path: '/terms', priority: 0.3 },
    { path: '/projects', priority: 0.8 },
    ...servicesData.map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.9,
    })),
    ...getAllProjects().map((project) => ({
      path: `/projects/${project.slug}`,
      priority: 0.8,
    })),
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority,
  }));
}
