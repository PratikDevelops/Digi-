export type ServiceSlug =
  | 'website-design-development'
  | 'mobile-app-development'
  | 'ui-ux-design'
  | 'graphic-design-branding'
  | 'seo'
  | 'social-media-marketing'
  | 'paid-advertising-performance-marketing'
  | 'video-production-editing'
  | 'business-automation';

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  servicesDelivered: ServiceSlug[];
  cover: ProjectImage;
  featured: boolean;
  client?: string;
  year?: string;
  requirement?: string;
  problem?: string;
  solution?: string;
  highlights?: string[];
  technologies?: string[];
  liveUrl?: string;
  gallery?: ProjectImage[];
  outcomes?: string[];
  ourRole?: string;
}

export const projects: Project[] = [
  // --------------------------------------------------
  // ELDER MART
  // --------------------------------------------------
  {
    slug: 'elder-mart',
    title: 'Elder-Mart',
    industry: 'Skincare, Haircare and Wellness E-commerce',
    summary:
      'A Shopify-powered e-commerce platform for a skincare, haircare and wellness brand. Developed to showcase product collections, highlight featured products and bundles, and create a convenient online shopping experience.',
    servicesDelivered: ['website-design-development'],
    cover: {
      src: '/images/projects/elder-mart/cover.webp',
      alt: 'Elder-Mart e-commerce website homepage',
    },
    featured: true,
    client: 'Elder Mart',
    requirement:
      'Build a professional e-commerce website for a skincare, haircare and wellness brand where customers can explore products, discover curated collections, compare offerings and purchase products through a smooth online shopping experience.',
    problem:
      'The brand needed a structured digital storefront to present multiple product categories and make product discovery easier. It also needed an engaging way to communicate product benefits, showcase customer feedback and guide visitors towards purchasing the right products.',
    solution:
      'Developed a Shopify-based e-commerce storefront with organised product collections, featured product sections, bundle offers, shoppable content and responsive layouts. The website brings product discovery, brand information and shopping functionality together in one experience.',
    ourRole:
      'Digi InFusion worked on the Shopify website design and development, storefront customisation, product and collection presentation, responsive implementation and e-commerce user experience.',
    highlights: [
      'Shopify e-commerce website development',
      'Dedicated product collections for Skincare, Haircare, Vitality and Combos',
      'New arrivals and best-selling product sections',
      'Product bundles and promotional offers',
      'Shoppable video section with Watch & Buy functionality',
      'Key ingredients section to explain product benefits',
      'Customer reviews and testimonials presentation',
      'Frequently asked questions section',
      'Blog section for skincare and wellness guidance',
      'Online payment and cash-on-delivery options',
      'Marketplace links for additional product discovery',
      'Newsletter subscription functionality',
      'Customer support and contact options',
      'Responsive experience across desktop, tablet and mobile',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'Shopify Theme Customisation',
      'Shopify Product Management',
      'Shopify Collections',
      'E-commerce UI/UX',
    ],
    liveUrl: 'https://elder-mart.com/',
    gallery: [
      {
        src: '/images/projects/elder-mart/mobile.webp',
        alt: 'Elder-Mart mobile website experience',
      },
      {
        src: '/images/projects/elder-mart/collection.webp',
        alt: 'Elder-Mart product collection page',
      },
    ],
    outcomes: [
      'Established a dedicated online storefront for skincare, haircare and wellness products.',
      'Created organised product collections for easier browsing.',
      'Presented product benefits and ingredients through dedicated content sections.',
      'Combined promotional offers, customer reviews and product discovery in one platform.',
      'Delivered a responsive shopping experience across different devices.',
    ],
  },

  // --------------------------------------------------
  // BOGA BAGS
  // --------------------------------------------------
  {
    slug: 'boga-bags',
    title: 'Boga Bags',
    industry: 'Fashion, Handbags and Accessories E-commerce',
    summary:
      'A Shopify-powered fashion e-commerce website for a handbag brand, designed to showcase collections, highlight trending styles and provide customers with a convenient online shopping experience.',
    servicesDelivered: ['website-design-development'],
    cover: {
      src: '/images/projects/boga-bags/cover.webp',
      alt: 'Boga Bags e-commerce website homepage',
    },
    featured: true,
    client: 'Boga Bags',
    requirement:
      'Create an attractive online shopping platform for a handbag brand that showcases its product range, organises different handbag categories and makes it easy for customers to discover and purchase products.',
    problem:
      'The brand needed a professional digital storefront to present its handbag collections in an engaging way. Customers needed an easy way to explore different bag styles, discover trending products and access essential brand and store information.',
    solution:
      'Developed a Shopify-based e-commerce website with organised product categories, curated collections, promotional sections and product-focused layouts. The storefront combines fashion-oriented presentation with a straightforward shopping experience across devices.',
    ourRole:
      'Digi InFusion handled the Shopify website design and development, storefront customisation, product catalogue presentation, collection organisation and responsive implementation.',
    highlights: [
      'Shopify e-commerce website development',
      'Fashion-focused storefront design',
      'Shop by category navigation',
      'Handbags, backpacks, clutch bags, crossbody bags and frame bags collections',
      'Trending and best-selling product sections',
      'New arrivals and latest launches',
      'Curated collections and limited editions',
      'Celebrity-inspired styling and Get the Celebrity Look section',
      'Promotional banners and free-shipping offers',
      'Customer reviews and social proof sections',
      'Newsletter subscription functionality',
      'Store address and contact information',
      'Store directions for customers who want to visit in person',
      'Responsive layouts for mobile, tablet and desktop',
      'Organised product browsing and shopping experience',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'Shopify Theme Customisation',
      'Shopify Product Management',
      'Shopify Collections',
      'E-commerce UI/UX',
    ],
    liveUrl: 'https://bogabags.in/',
    gallery: [
      {
        src: '/images/projects/boga-bags/mobile.webp',
        alt: 'Boga Bags mobile website experience',
      },
      {
        src: '/images/projects/boga-bags/collection.webp',
        alt: 'Boga Bags handbag collection page',
      },
    ],
    outcomes: [
      'Created a dedicated e-commerce storefront for the handbag brand.',
      'Organised different handbag styles into accessible shopping categories.',
      'Improved product discovery through trending, bestseller and new-arrival sections.',
      'Connected online brand presentation with physical store information.',
      'Delivered a consistent shopping experience across desktop and mobile devices.',
    ],
  },

  // --------------------------------------------------
  // FG TRACKER
  // --------------------------------------------------
  {
    slug: 'fg-tracker',
    title: 'FG Tracker',
    industry: 'Mobile Applications, Communication and Location Tracking',
    summary:
      'A real-time communication and group tracking mobile application combining voice calls, video calls, push-to-talk walkie-talkie communication and live location sharing in one platform.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/fg-tracker/cover.webp',
      alt: 'FG Tracker mobile application preview',
    },
    featured: true,
    client: 'FG Tracker',
    requirement:
      'Develop a mobile application that combines real-time voice and video communication, walkie-talkie functionality and live group location tracking into one seamless platform. The application should allow trusted members to communicate instantly and coordinate their activities through location sharing.',
    problem:
      'Users often need separate applications for voice communication, video calls and location tracking. Switching between these platforms can make group coordination less convenient, especially during travel, outdoor activities and team operations.',
    solution:
      'Developed FG Tracker, a unified mobile communication and tracking application that enables users to make voice and video calls, communicate through push-to-talk conversations and track trusted group members in real time. The application also includes incoming call alerts designed to make communication more immediate and accessible.',
    ourRole:
      'Digi InFusion handled mobile application development using Flutter and Dart, application interface implementation, communication feature development, call notification functionality and live location tracking implementation.',
    highlights: [
      'Cross-platform mobile application development using Flutter',
      'Real-time one-to-one voice calling',
      'High-quality video calling functionality',
      'Push-to-talk walkie-talkie communication',
      'Instant voice communication without traditional calling workflows',
      'Live group location tracking',
      'Location sharing among trusted members',
      'Full-screen incoming call notifications',
      'Phone-dialer-style incoming call experience',
      'Instant call accept and decline functionality',
      'Push notifications for incoming calls',
      'Individual and group communication capabilities',
      'Location-based coordination for family and teams',
      'User-friendly mobile application interface',
      'Designed for group travel, coordination and safety use cases',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Firebase',
      'Firebase Cloud Messaging',
      'WebRTC',
      'WebSockets',
      'Node.js',
      'REST APIs',
      'Google Maps API',
    ],
    gallery: [
      {
        src: '/images/projects/fg-tracker/mobile.webp',
        alt: 'FG Tracker mobile application interface',
      },
      {
        src: '/images/projects/fg-tracker/tracking.webp',
        alt: 'FG Tracker live group location tracking interface',
      },
    ],
    outcomes: [
      'Combined voice, video and walkie-talkie communication in one mobile application.',
      'Enabled live location sharing for group coordination.',
      'Created an incoming call experience with prominent call notifications.',
      'Provided a unified platform for communication and location-based coordination.',
      'Delivered a Flutter-based mobile application experience.',
    ],
  },

  // --------------------------------------------------
  // ELMENTO
  // --------------------------------------------------
  {
    slug: 'elmento',
    title: 'Elmento',
    industry: 'Fashion, Clothing and Apparel E-commerce',
    summary:
      'A modern Shopify-powered clothing e-commerce store developed to showcase apparel collections, simplify product discovery and provide customers with a smooth online shopping experience.',
    servicesDelivered: ['website-design-development'],
    cover: {
      src: '/images/projects/elmento/cover.webp',
      alt: 'Elmento fashion e-commerce website homepage',
    },
    featured: true,
    client: 'Elmento',
    requirement:
      'Develop a complete online fashion store where customers can explore clothing collections, discover different styles, select products and sizes, and purchase apparel through a convenient e-commerce experience.',
    problem:
      'The brand needed a professional digital storefront to present its clothing range and make browsing different apparel categories easier. The shopping experience also needed to work smoothly across mobile, tablet and desktop devices while providing customers with essential shopping and order information.',
    solution:
      'Developed a Shopify-based fashion e-commerce platform with organised clothing collections, product-focused layouts, promotional sections and responsive storefront design. The website brings product discovery, shopping functionality, brand content and order tracking together in one customer experience.',
    ourRole:
      'Digi InFusion handled the Shopify website design and development, storefront customisation, product and collection presentation, responsive implementation and e-commerce experience development.',
    highlights: [
      'Shopify fashion e-commerce website development',
      'Modern clothing-focused storefront design',
      'Formal shirts, trousers and T-shirt product categories',
      'Organised product collections and catalogue structure',
      'Product listing and detailed product presentation',
      'Product browsing and category navigation',
      'Responsive layouts for desktop, tablet and mobile',
      'Shopping cart and checkout experience',
      'Customer account and login functionality',
      'Promotional banners and discount sections',
      'Blog and brand content sections',
      'Order tracking integration with Shiprocket',
      'Shipping and delivery information',
      'Privacy policy and return policy pages',
      'Customer-friendly shopping journey',
      'E-commerce storefront customisation',
    ],
    technologies: [
      'Shopify',
      'Shopify Liquid',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Responsive Web Design',
      'Shopify Theme Customisation',
      'Shopify Product Management',
      'Shopify Collections',
      'E-commerce UI/UX',
      'Shiprocket Integration',
    ],
    liveUrl: 'https://elmento.in/',
    gallery: [
      {
        src: '/images/projects/elmento/mobile.webp',
        alt: 'Elmento mobile shopping experience',
      },
      {
        src: '/images/projects/elmento/collection.webp',
        alt: 'Elmento clothing collections page',
      },
      {
        src: '/images/projects/elmento/product.webp',
        alt: 'Elmento clothing product page',
      },
    ],
    outcomes: [
      'Established a dedicated online storefront for the clothing brand.',
      'Presented apparel through organised product categories and collections.',
      'Created a responsive shopping experience across devices.',
      'Connected order tracking functionality with the customer shopping journey.',
      'Combined product discovery, brand content and e-commerce functionality in one platform.',
    ],
  },

  // --------------------------------------------------
  // KEEPER (MY GATE MAN)
  // --------------------------------------------------
  {
    slug: 'keeper-my-gate-man',
    title: 'Keeper (My Gate Man)',
    industry: 'PropTech, Smart Society and Security Management',
    summary:
      'A multi-role smart community management application designed to digitise gated apartment complexes and villa estates. The platform combines visitor management, QR guest passes, real-time security alerts, voice intercom, tenant management and a hyperlocal service marketplace.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/keeper/cover.webp',
      alt: 'Keeper smart society management mobile application',
    },
    featured: true,
    client: 'Keeper (My Gate Man)',
    requirement:
      'Develop a unified mobile application for gated communities, apartment complexes and villa estates to manage visitors, residents, security operations, maintenance billing and neighbourhood services.',
    problem:
      'Traditional residential management relies on manual visitor registers, disconnected communication channels and separate processes for tenant management, security and maintenance operations.',
    solution:
      'Developed a multi-role Flutter application combining smart visitor access, QR-based guest invitations, floating doorbell alerts, WebRTC/SIP voice communication, residential management, maintenance billing and an on-demand service marketplace.',
    ourRole:
      'Mobile application development using Flutter and Dart, feature implementation, native Android integration using Kotlin, real-time communication functionality, visitor management and backend API integration.',
    highlights: [
      'Multi-role application supporting 9 user roles',
      'Smart visitor and gate access management',
      'Live visitor photo capture and vehicle registration',
      'QR-based guest passes with WhatsApp sharing',
      'Floating doorbell alerts using Android overlay services',
      'Real-time two-way voice intercom using WebRTC/SIP',
      'Gate CCTV live streaming support',
      'Multi-flat and multi-tenant management',
      'Room-level and full-flat tenant assignment',
      'Villa owner and private watchman management',
      'Security guard operations and visitor tracking',
      'Maintenance billing and M-Pesa transaction tracking',
      'Building notices and targeted announcements',
      'Emergency contact and helpdesk functionality',
      'Offline visitor log queueing',
      'Hyperlocal home service marketplace',
      'Vendor KYC and business onboarding',
      'Service booking and scheduling management',
    ],
    technologies: [
      'Flutter',
      'Dart 3.x',
      'GetX',
      'Kotlin',
      'PHP 8.x',
      'MySQL 8.0',
      'Firebase Cloud Messaging',
      'WebRTC',
      'SIP',
      'STUN/TURN',
      'REST APIs',
      'Mobile Scanner',
      'GetStorage',
      'Android MethodChannel',
    ],
    outcomes: [
      'Combined residential security and community management into one application.',
      'Implemented multi-role access for residents, administrators, guards and service providers.',
      'Integrated QR-based visitor invitations and real-time communication.',
      'Created dedicated modules for apartment and villa management.',
      'Connected residential management with a hyperlocal service marketplace.',
    ],
  },

  // --------------------------------------------------
  // ONETWO9 PATIENT APP
  // --------------------------------------------------
  {
    slug: 'onetwo9-patient-app',
    title: 'OneTwo9 Patient App',
    industry: 'HealthTech, FemTech and Maternal Healthcare',
    summary:
      'A maternal healthcare mobile application connecting patients with specialised doctors for appointments, consultations and pregnancy care. The platform combines doctor discovery, video consultations, digital medical records and five dedicated pregnancy tracking tools.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/onetwo9-patient/cover.webp',
      alt: 'OneTwo9 maternal healthcare patient application',
    },
    featured: true,
    client: 'OneTwo9',
    requirement:
      'Build a maternal healthcare application that helps expecting mothers discover nearby doctors, book appointments, access medical consultations and manage pregnancy-related information through dedicated digital tools.',
    problem:
      'Patients need convenient access to specialised doctors, appointment management, medical records and pregnancy tracking tools in one accessible platform.',
    solution:
      'Developed a Flutter-based patient application with nearby doctor discovery, appointment scheduling, real-time chat, video consultations, digital prescriptions, medical document uploads and integrated pregnancy tracking tools.',
    ourRole:
      'Flutter mobile application development, Provider state management, patient-side feature implementation, appointment workflows, payment integration and API integration.',
    highlights: [
      'Secure patient registration and login',
      'Expected delivery date and language preferences',
      'Centralised patient dashboard',
      'Nearby specialised doctor discovery within 5 km',
      'Doctor profiles and clinic information',
      'Appointment scheduling and time-slot selection',
      'Upcoming, accepted and declined appointment management',
      'Real-time doctor chat',
      'Video consultation functionality',
      'Pregnancy memory album for photos and ultrasound images',
      'Pregnancy due date calculator',
      'Baby kick counter and daily journal',
      'Medication and pill reminders',
      'Pregnancy weight tracking with progress graph',
      'Contraction timer and journal',
      'Relaxation music and wellness shop',
      'Razorpay payment integration',
      'Digital prescriptions',
      'Medical report and PDF uploads',
      'Help and support functionality',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Provider',
      'Razorpay',
      'REST APIs',
      'Push Notifications',
      'Video Calling',
      'Medical Document Management',
    ],
    outcomes: [
      'Combined doctor discovery and maternal healthcare tools in one application.',
      'Enabled patients to book and manage doctor appointments.',
      'Integrated five dedicated pregnancy tracking tools.',
      'Provided digital access to prescriptions and uploaded medical documents.',
      'Integrated online payments for wellness content.',
    ],
  },

  // --------------------------------------------------
  // ONETWO9 DOCTOR APP
  // --------------------------------------------------
  {
    slug: 'onetwo9-doctor-app',
    title: 'OneTwo9 Doctor App',
    industry: 'HealthTech and Telemedicine',
    summary:
      'A companion healthcare provider application within the OneTwo9 maternal healthcare ecosystem. Designed to help doctors manage clinic profiles, patient appointments, video consultations, medical documents and digital prescriptions.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/onetwo9-doctor/cover.webp',
      alt: 'OneTwo9 doctor healthcare application',
    },
    featured: true,
    client: 'OneTwo9',
    requirement:
      'Provide healthcare professionals with a companion application to manage their clinic information, patient appointments and digital consultations within the OneTwo9 healthcare ecosystem.',
    problem:
      'Doctors need a convenient way to receive appointment requests, communicate with patients, review medical documents and provide digital prescriptions.',
    solution:
      'The documented doctor-side ecosystem includes appointment management, doctor profiles, clinic availability, video consultations, patient chat, medical document review and digital prescription functionality.',
    ourRole:
      'Doctor-side application project. Individual development responsibilities and implementation details require confirmation.',
    highlights: [
      'Doctor profile and clinic information',
      'Specialisation and experience details',
      'Clinic timings and available appointment slots',
      'Incoming patient appointment requests',
      'Appointment acceptance and rejection',
      'Appointment cancellation management',
      'Video consultations with patients',
      'Direct patient chat',
      'Review of uploaded blood test reports',
      'Ultrasound PDF document access',
      'Digital prescription generation',
      'Prescription sharing with the Patient App',
    ],
    technologies: [
      'Flutter - to be confirmed',
      'State Management - to be confirmed',
      'Video Calling SDK - to be confirmed',
      'Backend - to be confirmed',
      'Push Notifications - to be confirmed',
    ],
    outcomes: [
      'Documented doctor-side appointment management workflows.',
      'Connected doctor consultations with the patient healthcare experience.',
      'Supported medical document review and digital prescriptions.',
    ],
  },

  // --------------------------------------------------
  // PHARZO
  // --------------------------------------------------
  {
    slug: 'pharzo',
    title: 'Pharzo',
    industry: 'Healthcare and Pharmacy - To Be Confirmed',
    summary:
      'A Flutter-based mobile application project. The application archive confirms Flutter development, while its business requirements, features, backend architecture and complete functionality are pending technical review.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/pharzo/cover.webp',
      alt: 'Pharzo mobile application preview',
    },
    featured: false,
    client: 'Pharzo',
    requirement:
      'Project requirements and intended application functionality need to be confirmed from the original application build.',
    problem:
      'The original project documentation was not available for verification.',
    solution:
      'Flutter application source code is available for further inspection and documentation. Actual application features and implementation details must be confirmed before publishing a complete case study.',
    ourRole:
      'To be confirmed after reviewing the original Flutter project and development responsibilities.',
    highlights: [
      'Flutter-based mobile application',
      'Application modules to be identified',
      'User workflows to be documented',
      'Backend integrations to be verified',
      'Payment and notification features to be verified',
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Additional packages to be confirmed',
      'Backend to be confirmed',
      'Database to be confirmed',
    ],
  },

  // --------------------------------------------------
  // NOVAPOST24BY7
  // --------------------------------------------------
  {
    slug: 'novapost24by7',
    title: 'NovaPost24by7',
    industry: 'News, Media and Digital Publishing',
    summary:
      'A news and media mobile application project focused on the digital publishing domain. Detailed application features, technical architecture and implementation information require confirmation before publication.',
    servicesDelivered: ['mobile-app-development'],
    cover: {
      src: '/images/projects/novapost24by7/cover.webp',
      alt: 'NovaPost24by7 news application preview',
    },
    featured: false,
    client: 'NovaPost24by7',
    requirement:
      'Detailed project requirements and target audience information need to be confirmed.',
    problem:
      'The original project documentation was not available for verification.',
    solution:
      'The project is identified as a news and media application. Its actual publishing workflows, news categories, content delivery features and technical implementation need to be documented from the application build.',
    ourRole:
      'To be confirmed based on the actual development responsibilities.',
    highlights: [
      'News and media mobile application',
      'News feed functionality to be verified',
      'News categories to be confirmed',
      'Article management to be confirmed',
      'Push notification functionality to be verified',
      'Media and video features to be confirmed',
    ],
  },
];

// --------------------------------------------------
// PROJECT HELPER FUNCTIONS
// --------------------------------------------------

export const getAllProjects = () => projects;

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getFeaturedProjects = (limit = 3) =>
  projects.filter((project) => project.featured).slice(0, limit);

export const getRelatedProjects = (slug: string) =>
  projects.filter((project) => project.slug !== slug);
