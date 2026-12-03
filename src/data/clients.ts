export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}

export const CLIENT_LOGOS: ClientLogo[] = [
  {id: 'montano-continental', name: 'Montano Continental', logo: '/assets/clients/montano-continental.png'},
  {id: 'tranzcript', name: 'Tranzcript', logo: '/assets/clients/tranzcript.png'},
  {id: 'umt-ias', name: 'UMT Institute of Aviation Studies', logo: '/assets/clients/umt-ias.png'},
  {id: 'clicknget', name: 'ClickNGet', logo: '/assets/clients/clicknget.png'},
  {id: 'fbr', name: 'FBR', logo: '/assets/clients/fbr.png'},
  {id: 'fincorp', name: 'Fincorp', logo: '/assets/clients/fincorp.png'},
  {id: 'ibstec', name: 'Ibstec', logo: '/assets/clients/ibstec.png'},
  {id: 'mike-ecommerce', name: 'Mike Ecommerce', logo: '/assets/clients/mike-ecommerce.png'},
  {id: 'cinematic-marshal', name: 'Cinematic Marshal', logo: '/assets/clients/cinematic-marshal.png'},
  {id: 'aviation-sports-club', name: 'Aviation Sports Club', logo: '/assets/clients/aviation-sports-club.png'},
  {id: 'aviation-literary-forum', name: 'Aviation Literary Forum', logo: '/assets/clients/aviation-literary-forum.png'},
  {id: 'aviation-club', name: 'Aviation Club', logo: '/assets/clients/aviation-club.png'},
  {id: 'arab-online', name: 'Arab Online', logo: '/assets/clients/arab-online.png'},
  {id: 'partner-15', name: 'Client Partner', logo: '/assets/clients/client-15.png'},
  {id: 'partner-16', name: 'Client Partner', logo: '/assets/clients/client-16.png'},
  {id: 'partner-17', name: 'Client Partner', logo: '/assets/clients/client-17.png'},
  {id: 'partner-18', name: 'Client Partner', logo: '/assets/clients/client-18.png'},
  {id: 'partner-19', name: 'Client Partner', logo: '/assets/clients/client-19.png'},
  {id: 'partner-20', name: 'Client Partner', logo: '/assets/clients/client-20.png'},
  {id: 'partner-21', name: 'Client Partner', logo: '/assets/clients/client-21.png'},
];

export interface FeaturedWorkItem {
  id: string;
  client: string;
  clientLogo: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  serviceSlug: string;
}

export const FEATURED_WORK: FeaturedWorkItem[] = [
  {
    id: 'work-montano',
    client: 'Montano Continental',
    clientLogo: '/assets/clients/montano-continental.png',
    category: 'Web Solutions · Brand Identity',
    title: 'Hospitality & Continental Digital Presence',
    summary:
      'Custom web architecture and digital identity designed to align seamlessly with the brand’s hospitality and continental presence.',
    image: '/src/assets/images/work_montano_web_1796310762637.jpg',
    serviceSlug: 'web-solutions',
  },
  {
    id: 'work-clicknget',
    client: 'ClickNGet',
    clientLogo: '/assets/clients/clicknget.png',
    category: 'Digital Product Solutions · PPC',
    title: 'E-Commerce Conversion & Performance Growth',
    summary:
      'Smart digital assets paired with strategic PPC targeting to streamline customer journeys and capture high-intent traffic.',
    image: '/src/assets/images/work_clicknget_commerce_1796310763466.jpg',
    serviceSlug: 'digital-product-solutions',
  },
  {
    id: 'work-fincorp',
    client: 'Fincorp',
    clientLogo: '/assets/clients/fincorp.png',
    category: 'Strategic Marketing Planning · SEO',
    title: 'Corporate Positioning & Search Authority',
    summary:
      'Data-driven market research, competitive analysis, and search positioning built to distinguish Fincorp in a crowded sector.',
    image: '/src/assets/images/work_fincorp_strategy_1796310762770.jpg',
    serviceSlug: 'strategic-marketing-planning',
  },
  {
    id: 'work-cinematic',
    client: 'Cinematic Marshal',
    clientLogo: '/assets/clients/cinematic-marshal.png',
    category: 'Content Creation · Social & AR Media',
    title: 'Brand Storytelling & Interactive Media',
    summary:
      'Visual storytelling, social media campaigns, and interactive Snapchat lens experiences crafted for memorable audience engagement.',
    image: '/src/assets/images/work_cinematic_media_1796310765203.jpg',
    serviceSlug: 'content-creation',
  },
];
