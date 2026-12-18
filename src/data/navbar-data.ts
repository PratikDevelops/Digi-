import { MobileMenuGroup } from '@/components/shared/mobile-menu/MobileMenu';
import { FooterOneData } from '@/interface';

export const serviceMenuItems = [
  { id: 'website', label: 'Website Design and Development', href: '/services/website-design-development' },
  { id: 'application', label: 'Mobile Application Development', href: '/services/mobile-app-development' },
  { id: 'uiux', label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { id: 'branding', label: 'Graphic Design and Branding', href: '/services/graphic-design-branding' },
  { id: 'seo', label: 'SEO', href: '/services/seo' },
  { id: 'social', label: 'Social Media Marketing', href: '/services/social-media-marketing' },
  { id: 'advertising', label: 'Paid Advertising', href: '/services/paid-advertising-performance-marketing' },
  { id: 'video', label: 'Video Production and Editing', href: '/services/video-production-editing' },
  { id: 'automation', label: 'Business Automation', href: '/services/business-automation' },
];

export const mobileMenuData: MobileMenuGroup[] = [
  { id: 'home', title: 'Home', submenu: [] },
  { id: 'about', title: 'About', submenu: [] },
  { id: 'services', title: 'Services', submenu: serviceMenuItems },
  { id: 'projects', title: 'Projects', submenu: [] },
  { id: 'contact', title: 'Contact', submenu: [] },
];

export const footerData: FooterOneData[] = [];
