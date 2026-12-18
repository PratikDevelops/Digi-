export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'planning-a-business-website',
    title: 'Planning a Business Website: A Practical Brief',
    description: 'Questions to answer before planning a business website, from its audience and content to the actions visitors should take.',
    keyword: 'business website planning',
    sections: [
      {
        heading: 'Start with the business purpose',
        paragraphs: [
          'Write down what the website needs to help the business do. Examples include explaining a service, receiving enquiries, presenting a portfolio or supporting online purchases.',
          'Choose one primary action for each important page. A clear purpose makes it easier to decide what content belongs there.',
        ],
      },
      {
        heading: 'Describe the audience and their questions',
        paragraphs: [
          'List the audiences the website needs to serve and the questions they are likely to bring. Use real customer conversations and approved business information rather than assumptions.',
          'Organise pages around those questions so visitors can understand the offer and find a relevant next step.',
        ],
      },
      {
        heading: 'Gather content and requirements',
        paragraphs: [
          'Collect approved copy, brand assets, product or service details, contact information and any required integrations. Note content that still needs to be written or approved.',
          'Record practical requirements such as supported languages, content editing needs, accessibility expectations and who will review the work.',
        ],
      },
    ],
  },
  {
    slug: 'website-or-mobile-app',
    title: 'Website or Mobile App: Questions to Guide Your Choice',
    description: 'A practical way to compare a website, web application and mobile app by looking at user needs, tasks and usage context.',
    keyword: 'website or mobile app',
    sections: [
      {
        heading: 'Begin with the user task',
        paragraphs: [
          'Describe the task a person needs to complete and the information or tools they need along the way. Avoid choosing a platform before the task is clear.',
          'If the experience mainly explains a business or helps people find and contact it, a website may be an appropriate starting point.',
        ],
      },
      {
        heading: 'Consider how and where it will be used',
        paragraphs: [
          'Map when users need the experience, which devices they use and whether they need access to device features. These details help define the product requirements.',
          'A web application can support interactive tasks in a browser. A mobile application may be useful when the use case depends on repeated mobile access or specific device capabilities.',
        ],
      },
      {
        heading: 'Test the core workflow before expanding scope',
        paragraphs: [
          'Sketch the smallest complete user journey and review it with the people who will use or operate it. This helps expose missing requirements early.',
          'Use those findings to compare platform options, integrations, maintenance needs and delivery scope before committing to a build.',
        ],
      },
    ],
  },
  {
    slug: 'search-friendly-website-structure',
    title: 'Building a Search-Friendly Website Structure',
    description: 'Foundational website structure practices that help visitors and search engines understand pages and their relationships.',
    keyword: 'search-friendly website structure',
    sections: [
      {
        heading: 'Give each page a clear purpose',
        paragraphs: [
          'A page should answer a distinct audience need. Group related information together and avoid creating multiple pages that repeat the same content without a clear reason.',
          'Use descriptive page titles and headings that accurately explain what each page contains.',
        ],
      },
      {
        heading: 'Make important pages easy to reach',
        paragraphs: [
          'Use straightforward navigation and relevant internal links so visitors can move between related topics. Important pages should not depend on a search engine result to be found.',
          'Keep link labels meaningful and make sure each link leads to the page its wording describes.',
        ],
      },
      {
        heading: 'Keep technical foundations in view',
        paragraphs: [
          'Check that pages can be crawled, canonical URLs are consistent and a sitemap lists the pages intended for discovery.',
          'Review the structure as the website changes. Remove or redirect outdated pages thoughtfully and avoid publishing thin or unfinished material.',
        ],
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
