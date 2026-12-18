import { ServiceSlug } from './projects';

const serviceTitles: Record<ServiceSlug, string> = {
  'website-design-development': 'Website Design and Development',
  'mobile-app-development': 'Mobile Application Development',
  'ui-ux-design': 'UI/UX Design',
  'graphic-design-branding': 'Graphic Design and Branding',
  seo: 'SEO',
  'social-media-marketing': 'Social Media Marketing',
  'paid-advertising-performance-marketing': 'Paid Advertising',
  'video-production-editing': 'Video Production',
  'business-automation': 'Business Automation',
};

export const getServiceTitle = (slug: ServiceSlug) => serviceTitles[slug];
