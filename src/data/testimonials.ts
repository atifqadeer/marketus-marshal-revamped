export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sarah-t',
    name: 'Sarah T.',
    role: 'E-commerce Business Owner',
    quote:
      "Marketus Marshal has been instrumental in improving our website's search engine rankings. Their SEO expertise has driven more traffic to our site, resulting in a significant increase in leads and sales. Highly recommend their services!",
    image: '/assets/testimonials/sarah-t.jpg',
  },
  {
    id: 'natalia-picco',
    name: 'Natalia Picco',
    role: 'Tech Startup Founder',
    quote:
      'Working with Marketus Marshal for our PPC campaigns has been a game-changer. Their targeted approach and meticulous attention to detail have maximized our ad spend, delivering outstanding ROI. We’re thrilled with the results!',
    image: '/assets/testimonials/natalia-picco.jpg',
  },
  {
    id: 'taha-bin-jasim',
    name: 'Taha Bin Jasim',
    role: 'Restaurant Owner',
    quote:
      'The team at Marketus Marshal transformed our social media presence. Their innovative strategies and engaging content have boosted our follower count and engagement rates. We’ve seen a remarkable improvement in brand awareness and customer interaction.',
    image: '/assets/testimonials/taha-bin-jasim.jpg',
  },
  {
    id: 'hanan-kanwal',
    name: 'Hanan Kanwal',
    role: 'Corporate Training Manager',
    quote:
      "We needed professional voice-over work for our training videos, and Marketus Marshal delivered beyond our expectations. The quality and clarity of their recordings have added a polished, professional touch to our materials. We're extremely satisfied!",
    image: '/assets/testimonials/hanan-kanwal.jpg',
  },
  {
    id: 'aneeldeep',
    name: 'Aneeldeep',
    role: 'Tech Startup Founder',
    quote:
      'Marketus Marshal’s content marketing services have been exceptional. They created compelling blog posts, articles, and infographics that resonate with our audience. Their content strategy has significantly improved our online visibility and customer engagement.',
    image: '/assets/testimonials/aneeldeep.jpg',
  },
];
