export interface ServiceData {
  slug: string;
  title: string;
  seoTitle: string;
  h1: string;
  shortTitle: string;
  intro: string;
  included: { title: string; items: string[] }[];
  principles: string[];
  whoFor: string[];
  related: string[];
  contactValue: string;
  metaDescription: string;
  businessMeaning: string;
  ctaHeading: string;
  ctaDescription: string;
}

export const servicesData: ServiceData[] = [
  {
    slug: 'website-design-development',
    shortTitle: 'Website Design',
    title: 'Website Design and Development',
    seoTitle: 'Web Development Company in Mumbai | Digi InFusion Agency',
    h1: 'Web Development Company in Mumbai',
    intro: 'Professional, functional and responsive websites that support business goals, rather than being attractive but ineffective.',
    businessMeaning: 'An outdated or difficult website can make a capable business appear inconsistent. This service gives prospects a clear, usable route from first visit to enquiry, purchase or action.',
    ctaHeading: 'Build a website that supports the business',
    ctaDescription: 'We will first understand the audience, content and actions that matter, then recommend the right website scope.',
    included: [
      { title: 'Website types', items: ['Corporate and company profile websites', 'Small business and professional service websites', 'Startups and personal brand websites', 'E-commerce stores, product pages and collections', 'Landing pages for campaigns, products and lead generation'] },
      { title: 'Development and improvement', items: ['Custom design and frontend development', 'Backend integrations and database-connected sites', 'API and third-party integrations', 'CMS-based development and administration', 'Redesign, UI improvements, performance and maintenance'] },
    ],
    principles: ['User experience and clear navigation', 'Responsive and mobile-first usability', 'Loading performance and accessibility', 'Visual consistency and clear calls to action', 'Security-conscious and maintainable implementation', 'Search engine fundamentals'],
    whoFor: ['Startups and personal brands', 'Small and medium-sized businesses', 'E-commerce businesses', 'Professional service providers', 'Established companies'],
    related: ['ui-ux-design', 'graphic-design-branding', 'seo'],
    contactValue: 'website',
    metaDescription: 'Web development company in Mumbai for responsive business websites, e-commerce stores and Shopify builds planned around your customers, goals and future needs.',
  },
  {
    slug: 'mobile-app-development',
    shortTitle: 'Mobile & Apps',
    title: 'Mobile Application Development',
    seoTitle: 'App Development Company in Mumbai | Digi InFusion Agency',
    h1: 'App Development Company in Mumbai',
    intro: 'Functional mobile and digital applications that turn ideas, requirements and operational needs into practical customer or business tools.',
    businessMeaning: 'When a customer journey or internal process has moved beyond spreadsheets and disconnected tools, a purpose-built application can organise the work and make it easier to manage.',
    ctaHeading: 'Turn an application requirement into a clear plan',
    ctaDescription: 'Share the users, operational needs and intended outcomes. We will recommend an appropriate application approach after requirements are understood.',
    included: [
      { title: 'Platforms', items: ['Android applications', 'iOS applications', 'Cross-platform applications', 'Web applications and customer portals', 'Custom browser and internal business applications'] },
      { title: 'Product and interface design', items: ['Mobile UI/UX and user flows', 'Wireframes and prototypes', 'Design systems', 'Interface improvements', 'Custom inventory, customer and operational tools'] },
    ],
    principles: ['Requirements guide the platform decision', 'Consistent experiences across supported devices', 'Clear user flows and predictable navigation', 'Maintainable architecture and secure implementation', 'The appropriate technology is selected after requirements are established'],
    whoFor: ['Startups', 'Businesses with operational needs', 'Customer-facing product organisations', 'E-commerce businesses', 'Companies requiring internal tools'],
    related: ['ui-ux-design', 'business-automation', 'website-design-development'],
    contactValue: 'application',
    metaDescription: 'App development company in Mumbai for mobile, cross-platform and web applications shaped around customer journeys and practical business requirements.',
  },
  {
    slug: 'ui-ux-design',
    shortTitle: 'UI/UX',
    title: 'UI/UX Design',
    seoTitle: 'UI/UX Design Services in Mumbai | Digi InFusion Agency',
    h1: 'UI/UX Design Services in Mumbai',
    intro: 'Intentional interface and experience design that makes websites and applications understandable, usable and consistent.',
    businessMeaning: 'Confusing journeys, inconsistent screens and unclear navigation create avoidable friction. Better interface decisions help users understand where they are and what to do next.',
    ctaHeading: 'Improve the way users move through your product',
    ctaDescription: 'Tell us where the current experience becomes difficult, and we will map a focused design scope around real user needs.',
    included: [
      { title: 'Experience design', items: ['UX research and user journeys', 'Information architecture', 'Wireframes and prototyping', 'Website and mobile app interface design'] },
      { title: 'Interface systems', items: ['Visual consistency audits', 'Interface redesign', 'Usability improvements', 'Design systems and component libraries', 'Responsive interface design'] },
    ],
    principles: ['User needs guide decisions', 'Easy-to-understand interfaces', 'Intentional visual hierarchy', 'Predictable navigation and consistent components', 'Accessibility and mobile and desktop considered together', 'Decoration must not hurt usability'],
    whoFor: ['Startups', 'Established businesses', 'E-commerce businesses', 'Application and software owners', 'Organisations redesigning existing interfaces'],
    related: ['website-design-development', 'mobile-app-development', 'graphic-design-branding'],
    contactValue: 'uiux',
    metaDescription: 'UI/UX design for websites and applications, including user journeys, wireframes, prototypes and responsive interface systems tailored to business needs.',
  },
  {
    slug: 'graphic-design-branding',
    shortTitle: 'Branding',
    title: 'Graphic Design and Branding',
    seoTitle: 'Graphic Design Agency in Mumbai | Digi InFusion Services',
    h1: 'Graphic Design Agency in Mumbai',
    intro: 'Brand identity and visual communication that expresses an audience, position and message clearly rather than functioning as decoration alone.',
    businessMeaning: 'An unclear or inconsistent identity makes it harder for customers to recognise a business and understand what it stands for. A practical identity system creates consistency across every touchpoint.',
    ctaHeading: 'Give your brand a clear, consistent identity',
    ctaDescription: 'Share the business, audience and message you need to communicate. We can define a brand and communication scope around them.',
    included: [
      { title: 'Brand identity', items: ['Logo design', 'Identity systems', 'Colour and typography selection', 'Brand guidelines', 'Brand applications'] },
      { title: 'Business and marketing design', items: ['Social creatives and campaign graphics', 'Advertising graphics and banners', 'Company profiles and presentations', 'Brochures, flyers and stationery', 'Website graphics, product graphics and email assets'] },
    ],
    principles: ['Design communicates brand identity and position', 'Message and audience guide visual decisions', 'Consistent applications across print and digital', 'Systems should remain usable beyond a single campaign'],
    whoFor: ['Startups needing identity', 'Personal brands', 'Small and established businesses', 'E-commerce and retail brands', 'Professional service providers'],
    related: ['ui-ux-design', 'social-media-marketing', 'video-production-editing'],
    contactValue: 'branding',
    metaDescription: 'A graphic design agency in Mumbai for logo design, brand identity, business materials and consistent digital and social media creatives for your business.',
  },
  {
    slug: 'seo',
    shortTitle: 'SEO',
    title: 'Search Engine Optimization',
    seoTitle: 'SEO Services in Mumbai | Digi InFusion Digital Agency',
    h1: 'SEO Services in Mumbai',
    intro: 'Ongoing technical and content optimisation that improves search quality, crawlability and relevance. Results depend on many factors and are not guaranteed.',
    businessMeaning: 'Weak organic visibility often comes from several small issues: technical barriers, unclear pages, mismatched search intent or thin content. SEO addresses these foundations without promising a fixed outcome.',
    ctaHeading: 'Start with a practical SEO review',
    ctaDescription: 'Tell us which pages or services need attention. We will discuss an evidence-led scope without ranking or traffic promises.',
    included: [
      { title: 'Technical SEO', items: ['Technical and crawlability audits', 'Indexing checks', 'Site structure and sitemaps', 'Robots.txt review', 'Core Web Vitals and technical error review'] },
      { title: 'On-page and research', items: ['Titles, descriptions and heading optimisation', 'Content and internal linking', 'Image and URL optimisation', 'Search intent alignment', 'Keyword and competitor research'] },
      { title: 'Authority and local visibility', items: ['Relevant backlink strategies', 'Authority and digital PR opportunities', 'Link profile analysis', 'Local business profile optimisation', 'Local keywords and location pages'] },
    ],
    principles: ['Search intent guides content decisions', 'Useful content and technical quality matter together', 'No ranking or traffic guarantees', 'SEO is a continuous process'],
    whoFor: ['Businesses with weak organic visibility', 'Local service providers', 'E-commerce businesses', 'Established companies with existing websites', 'Brands publishing useful content'],
    related: ['website-design-development', 'paid-advertising-performance-marketing', 'social-media-marketing'],
    contactValue: 'seo',
    metaDescription: 'SEO services in Mumbai covering technical, on-page and local optimisation, search intent and content foundations, with no ranking or traffic guarantees.',
  },
  {
    slug: 'social-media-marketing',
    shortTitle: 'Social Media',
    title: 'Social Media Marketing',
    seoTitle: 'Social Media Marketing Agency in Mumbai | Digi InFusion',
    h1: 'Social Media Marketing Agency in Mumbai',
    intro: 'Strategic social media communication aligned with business goals, brand identity and the needs of each selected platform.',
    businessMeaning: 'Posting without a clear audience or objective makes it difficult to build recognition or move people to action. A consistent content direction gives every post a purpose.',
    ctaHeading: 'Plan social communication around your business',
    ctaDescription: 'Describe the platforms and customer groups that matter. We will shape a social plan around practical goals and available capacity.',
    included: [
      { title: 'Strategy and management', items: ['Platform and audience selection', 'Content pillars and calendars', 'Campaign planning', 'Account and profile management', 'Scheduling and community coordination'] },
      { title: 'Content and review', items: ['Static posts and carousels', 'Reels and short-form video', 'Stories and brand-focused content', 'Educational and promotional content', 'Engagement and campaign analysis'] },
    ],
    principles: ['Platform selection follows audience and objectives', 'Content supports brand identity', 'Performance is reviewed regularly', 'Recommendations are based on real engagement and campaign data'],
    whoFor: ['Consumer and retail brands', 'Personal brands', 'Small businesses', 'Established companies', 'Businesses launching campaigns or new services'],
    related: ['graphic-design-branding', 'video-production-editing', 'paid-advertising-performance-marketing'],
    contactValue: 'social',
    metaDescription: 'A social media marketing agency in Mumbai for platform strategy, content planning, creative production and performance reviews aligned with your business goals.',
  },
  {
    slug: 'paid-advertising-performance-marketing',
    shortTitle: 'Paid Ads',
    title: 'Paid Advertising and Performance Marketing',
    seoTitle: 'Google Ads and Meta Ads Agency in Mumbai | Digi InFusion',
    h1: 'Google Ads and Meta Ads Agency in Mumbai',
    intro: 'Data-aware paid campaign planning across selected platforms, with clear objectives, relevant audiences and honest reporting.',
    businessMeaning: 'Paid campaigns can become expensive when objectives, audiences and conversion events are unclear. A defined plan helps the team make decisions from real campaign data.',
    ctaHeading: 'Plan an advertising campaign with clear objectives',
    ctaDescription: 'Share the offer, audience and action you want to improve. We will define tracking and reporting before campaign execution.',
    included: [
      { title: 'Platforms and campaigns', items: ['Meta, Facebook and Instagram advertising', 'Google Search and Display advertising', 'YouTube advertising', 'Campaign strategy and audience targeting', 'Lead generation campaigns'] },
      { title: 'Delivery and optimisation', items: ['Ad creative development', 'Conversion event and tracking setup', 'Campaign optimisation', 'Spend review', 'Performance reporting'] },
    ],
    principles: ['Set objectives before media spend', 'Define relevant audiences and conversion events', 'Use relevant, intentional creatives', 'Track and optimise on real data', 'No guaranteed leads or revenue'],
    whoFor: ['Businesses launching offers', 'E-commerce brands', 'Lead-generation businesses', 'Established companies improving campaigns', 'Brands coordinating advertising and social content'],
    related: ['social-media-marketing', 'seo', 'website-design-development'],
    contactValue: 'advertising',
    metaDescription: 'A Google Ads and Meta Ads agency in Mumbai for campaign planning, audience targeting, conversion tracking, creative and clear performance reporting.',
  },
  {
    slug: 'video-production-editing',
    shortTitle: 'Video',
    title: 'Video Production and Editing',
    seoTitle: 'Video Editing & Motion Graphics in Mumbai | Digi InFusion',
    h1: 'Video Editing and Motion Graphics in Mumbai',
    intro: 'Purposeful brand, promotional, product, corporate and social media video shaped around platform, audience and intended outcome.',
    businessMeaning: 'Some messages are easier to understand through demonstration, explanation or human presence. Video can make an offer, process or brand easier to communicate when the format fits the audience.',
    ctaHeading: 'Develop video around a clear message',
    ctaDescription: 'Tell us who the video is for and where it will be used. We will plan the message and format before production.',
    included: [
      { title: 'Production', items: ['Brand and promotional videos', 'Product and corporate videos', 'Marketing video content', 'Instagram Reels and short-form video', 'Video advertisements'] },
      { title: 'Post-production', items: ['Video editing', 'Motion graphics', 'Platform-specific edits', 'Message and pacing refinement', 'Marketing-ready delivery'] },
    ],
    principles: ['Platform and audience guide format', 'Message and intended outcome stay clear', 'Editing supports communication rather than decoration', 'Short-form and long-form content receive different treatment'],
    whoFor: ['Brands building visual identity', 'E-commerce businesses', 'Professional services', 'Social media-led businesses', 'Companies producing corporate or promotional content'],
    related: ['graphic-design-branding', 'social-media-marketing', 'paid-advertising-performance-marketing'],
    contactValue: 'video',
    metaDescription: 'Video editing and motion graphics services in Mumbai for brand, promotional, product and social media videos tailored to platform, message and audience.',
  },
  {
    slug: 'business-automation',
    shortTitle: 'Automation',
    title: 'Business Automation',
    seoTitle: 'AI Agent Development Company in Mumbai | Digi InFusion',
    h1: 'AI Agent Development Company in Mumbai',
    intro: 'Secure, maintainable automation that connects workflows, removes repetitive tasks and gives information a clearer path through the business.',
    businessMeaning: 'Repeated manual handling, disconnected systems and delayed notifications waste time and create avoidable errors. Practical automation starts with a specific process and a clear operational benefit.',
    ctaHeading: 'Identify a repetitive process worth improving',
    ctaDescription: 'Describe the manual steps, connected tools and result you need. We will assess whether automation provides practical and maintainable value.',
    included: [
      { title: 'Workflow automation', items: ['Lead collection and management', 'Form-to-CRM workflows', 'Customer and internal notifications', 'Task assignment', 'Reporting and data processing'] },
      { title: 'Integration and optimisation', items: ['API and third-party integrations', 'Data synchronisation', 'Custom workflows', 'AI-assisted workflows', 'Internal process optimisation'] },
    ],
    principles: ['Evaluate real business value before implementation', 'Consider security and reliability', 'Plan for maintenance and failure states', 'Only automate repetitive work with a clear benefit'],
    whoFor: ['Businesses with manual processes', 'Teams with disconnected systems', 'Organisations managing repeated leads or tasks', 'Companies requiring reporting workflows', 'Businesses seeking practical AI-assisted operations'],
    related: ['mobile-app-development', 'website-design-development', 'paid-advertising-performance-marketing'],
    contactValue: 'automation',
    metaDescription: 'An AI agent development company in Mumbai for practical business automation, connected workflows and AI-assisted processes shaped around your needs.',
  },
];

export const getServiceBySlug = (slug: string) =>
  servicesData.find((service) => service.slug === slug);
