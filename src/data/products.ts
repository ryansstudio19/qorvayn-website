export type ProductId = 'ryneka' | 'skypics' | 'goalwear' | 'orbyn' | 'snowvayn';

export interface ConceptCard {
  title: string;
  description: string;
}

export interface Product {
  id: ProductId;
  name: string;
  tagline: string;
  description: string;
  href: string;
  accent: string;
  accentLight: string;
  status: string;
  conceptCards: ConceptCard[];
  principles: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'ryneka',
    name: 'RYNEKA',
    tagline: 'An AI Operating System',
    description:
      'An AI Operating System designed to help people think, create, automate, and manage their digital lives.',
    href: '/products/ryneka',
    accent: '#4F8CFF',
    accentLight: '#7DB0FF',
    status: 'Product vision',
    conceptCards: [
      {
        title: 'Think',
        description:
          'A product vision centered on helping people organize and extend their thinking with intelligent assistance.',
      },
      {
        title: 'Create',
        description:
          'Exploring tools that help people create, write, design, and build with the support of intelligent systems.',
      },
      {
        title: 'Manage',
        description:
          'A concept direction for automating and managing digital workflows, tasks, and information in one place.',
      },
    ],
    principles: ['privacy', 'accessibility', 'craftsmanship'],
  },
  {
    id: 'skypics',
    name: 'eSkypixx',
    tagline: 'An AI-powered visual platform',
    description:
      'An AI-powered visual and social platform focused on nature, sky, photography, and creative experiences.',
    href: '/products/skypics',
    accent: '#45D7FF',
    accentLight: '#7EEAFF',
    status: 'Product vision',
    conceptCards: [
      {
        title: 'Explore',
        description:
          'A concept for discovering visual stories from sky, nature, and photography communities worldwide.',
      },
      {
        title: 'Create',
        description:
          'Exploring AI-assisted tools for visual expression, editing, and creative storytelling.',
      },
      {
        title: 'Share',
        description:
          'A platform vision for connecting visual creators and sharing experiences with the world.',
      },
    ],
    principles: ['accessibility', 'privacy', 'craftsmanship'],
  },
  {
    id: 'goalwear',
    name: 'GoalWear',
    tagline: 'Built for matchday. Worn everywhere.',
    description:
      'A football jersey and football streetwear e-commerce brand featuring matchday player-edition drops, classic club kits, and street culture.',
    href: '/products/goalwear',
    accent: '#00FF66',
    accentLight: '#66FFAA',
    status: 'Brand ecosystem',
    conceptCards: [
      {
        title: 'Football Fashion',
        description:
          'A concept direction for premium football-inspired clothing and lifestyle products.',
      },
      {
        title: 'Streetwear Expression',
        description:
          'Exploring the intersection of street culture and football aesthetics in a digital-first format.',
      },
      {
        title: 'Digital Shopping',
        description:
          'A product direction focused on clean, modern e-commerce experiences.',
      },
    ],
    principles: ['craftsmanship', 'accessibility', 'human-centered'],
  },
  {
    id: 'orbyn',
    name: 'Orbyn',
    tagline: 'A private shared space for two people apart.',
    description:
      'A private shared space for couples in long-distance relationships, featuring live presence, shared rooms, memories, and a live side-by-side Photobooth.',
    href: '/products/orbyn',
    accent: '#F43F5E',
    accentLight: '#FB7185',
    status: 'Live beta',
    conceptCards: [
      {
        title: 'Shared Sanctuary',
        description:
          'One private space per couple with both local times, Same-Moon card, daily questions, Whispers voice notes, and sealed love letters.',
      },
      {
        title: 'Live Photobooth',
        description:
          'On-device background cut-out that places both partners side by side in one shared scene with synced countdowns, filters, and photo strips.',
      },
      {
        title: 'Together Across Time Zones',
        description:
          'Real-time room presence, touch pad, and heartbeats alongside calm asynchronous moments that wait gently across time zones.',
      },
    ],
    principles: ['privacy', 'human-centered', 'craftsmanship'],
  },
  {
    id: 'snowvayn',
    name: 'SnowVayn',
    tagline: 'Cold outside. Calm inside.',
    description:
      'A small-batch winter streetwear and apparel brand in Bangladesh offering hoodies, heritage half-zips, sweatshirts, waffle henleys, real fabric photography, and a 3D Studio rail.',
    href: '/products/snowvayn',
    accent: '#F5B82E',
    accentLight: '#FCD34D',
    status: 'Live store',
    conceptCards: [
      {
        title: 'Four Winter Lines',
        description:
          'Small-batch drops across Hoodies, Heritage Half-Zips, Sweatshirts, and Waffle Henleys with clear inch sizing and per-size inventory.',
      },
      {
        title: 'SnowVayn Studio 3D',
        description:
          'An interactive 3D garment rail allowing shoppers to walk the winter drop visually alongside unretouched real fabric close-up photos.',
      },
      {
        title: 'Bilingual Local Commerce',
        description:
          'Built for Bangladesh in English and বাংলা with transparent Cash on Delivery across all 64 districts, mobile payments, and order tracking.',
      },
    ],
    principles: ['craftsmanship', 'accessibility', 'human-centered'],
  },
];
