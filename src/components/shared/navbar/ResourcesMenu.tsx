'use client';
import { cn } from '@/utils/cn';
import ResourcesMenuLink from './ResourcesMenuLink';

type ResourceLink = {
  title: string;
  description?: string;
  href: string;
};

type ResourceSection = {
  title: string;
  links: ResourceLink[];
};

const resourceSections: ResourceSection[] = [
  {
    title: 'Services',
    links: [
      {
        title: 'Website Development',
        description: 'Responsive websites built around clear business goals.',
        href: '/services/website-design-development',
      },
      {
        title: 'Application Development',
        description: 'Mobile and web applications shaped around real requirements.',
        href: '/services/mobile-app-development',
      },
      {
        title: 'UI/UX Design',
        description: 'Accessible interfaces built around user needs.',
        href: '/services/ui-ux-design',
      },
    ],
  },
  {
    title: 'Creative and Growth',
    links: [
      {
        title: 'Graphic Design and Branding',
        description: 'Identity and creative systems for consistent communication.',
        href: '/services/graphic-design-branding',
      },
      {
        title: 'SEO',
        description: 'Technical, on-page and local search optimisation.',
        href: '/services/seo',
      },
      {
        title: 'Social Media Marketing',
        description: 'Strategy, content and performance review.',
        href: '/services/social-media-marketing',
      },
    ],
  },
  {
    title: 'Marketing and Automation',
    links: [
      {
        title: 'Paid Advertising',
        description: 'Campaign planning, creatives, tracking and reporting.',
        href: '/services/paid-advertising-performance-marketing',
      },
      {
        title: 'Video Production',
        description: 'Brand, promotional and short-form video.',
        href: '/services/video-production-editing',
      },
      {
        title: 'Business Automation',
        href: '/services/business-automation',
      },
    ],
  },
];

const ResourcesMenu = ({
  menuDropdownId,
  setMenuDropdownId,
}: {
  menuDropdownId: string | null;
  setMenuDropdownId: (id: string | null) => void;
}) => {
  const handleClose = () => setMenuDropdownId(null);
  return (
    <div>
      <div
        className={cn(
          'dropdown-menu-bridge pointer-events-none fixed top-full left-1/2 z-40 h-3 w-full -translate-x-1/2 bg-transparent opacity-0 lg:w-[1290px]',
          menuDropdownId === 'resources-mega-menu'
            ? '!pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0',
        )}
      />
      <div
        id="resources-mega-menu"
        className={cn(
          'dropdown-menu  border-stroke-1  pointer-events-none fixed top-full left-1/2 z-50 mt-2 w-full -translate-x-1/2 rounded-[20px] border bg-white p-6 opacity-0 transition-all duration-300 lg:w-[1290px]',
          menuDropdownId === 'resources-mega-menu'
            ? '!pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2.5 opacity-0',
        )}>
        <div className="grid grid-cols-12 items-start gap-y-6 md:gap-x-12">
          {resourceSections.map((section) => (
            <div
              key={section.title}
              className="col-span-4">
              <p className="text-tagline-2 text-muted-foreground p-3 font-medium">{section.title}</p>
              <ul>
                {section.links.map((link) => (
                  <ResourcesMenuLink key={link.title} {...link} onClose={handleClose} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

ResourcesMenu.displayName = 'ResourcesMenu';
export default ResourcesMenu;
