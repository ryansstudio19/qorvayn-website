export interface ChangelogEntry {
  id: string;
  version: string;
  date: string;
  badge: string;
  title: string;
  description: string;
  category: 'Milestone' | 'Architecture' | 'Ecosystem' | 'Foundation';
  categoryColor: string;
  highlights: string[];
}

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: 'snowvayn-winter-storefront-launch',
    version: 'v1.4.0',
    date: '2 December 2026',
    badge: 'Latest Release',
    title: 'SnowVayn Live Store — Winter Streetwear & 3D Studio Rail',
    description:
      'Added SnowVayn (snowvayn.shop) to the QORVAYN product ecosystem: a small-batch winter streetwear and apparel brand in Bangladesh featuring four winter lines, unretouched real fabric photos, bilingual EN / বাংলা support, and an interactive 3D Studio rail.',
    category: 'Ecosystem',
    categoryColor: '#F5B82E',
    highlights: [
      'Launched SnowVayn live storefront (snowvayn.shop) across Hoodies, Heritage Half-Zips, Sweatshirts, and Waffle Henleys',
      'Built SnowVayn Studio (snowvayn.shop/studio) interactive 3D garment rail alongside real unretouched fabric photography',
      'Delivered native English & বাংলা localization, inch measurement charts, and nationwide Cash on Delivery across all 64 districts in Bangladesh',
      'Added dedicated /products/snowvayn ecosystem page with custom 3D faceted winter visual, Brand JSON-LD, and FAQ structured data',
    ],
  },
  {
    id: 'orbyn-live-beta-launch',
    version: 'v1.3.0',
    date: '12 November 2026',
    badge: 'Product Launch',
    title: 'Orbyn Live Beta — Private Shared Space for Couples Apart',
    description:
      'Introduced Orbyn into the QORVAYN product ecosystem: a private, installable web app for two people in a long-distance relationship, featuring real-time room presence, nine shared rooms, and a live side-by-side Photobooth.',
    category: 'Ecosystem',
    categoryColor: '#F43F5E',
    highlights: [
      'Launched Orbyn Live Beta (orbyn-drab.vercel.app) with strict two-person row-level security and single-use 14-day invite links',
      'Engineered Live Photobooth with on-device MediaPipe background removal placing both partners side by side in shared scenes',
      'Built 26 optical filters, 16 synced effects, synced countdowns, and a custom photo strip designer',
      'Created nine dedicated couple rooms: Sanctuary (Same-Moon card & dual local clocks), Daily Question, Live Presence/Touch/Heartbeat, Whispers, Memories, Sealed Love Letters, Roadmap, Date Lounge (with AI planner), and Shared Songs',
      'Added full Orbyn product architecture page (/products/orbyn) with custom 3D dual-sphere orbital visual and FAQ structured data',
    ],
  },
  {
    id: 'seo-infrastructure-optimization',
    version: 'v1.2.0',
    date: '24 September 2026',
    badge: 'Infrastructure',
    title: 'Production Infrastructure & Search Knowledge Architecture',
    description:
      'Engineered enterprise-grade performance and indexing optimizations. Configured official Schema.org Knowledge Graph structured data, zero-overhead client rendering, and high-performance WebGL state management.',
    category: 'Architecture',
    categoryColor: '#4F8CFF',
    highlights: [
      'Deployed Schema.org Organization & WebSite structured graph metadata for instant Google Knowledge Graph recognition',
      'Configured sub-second Largest Contentful Paint (LCP) with direct server-side render pipeline',
      'Implemented dynamic client code-splitting for 3D Three.js canvas components, dropping initial page JS bundle to 158 kB',
      'Integrated dedicated multi-resolution favicon architecture (/favicon.ico, apple-touch-icon, and icon.png)',
      'Optimized ambient backdrop GPU utilization with pointer-device detection and zero React re-renders',
      'Attained 100% WCAG AAA accessible color contrast across all UI surfaces and typography',
    ],
  },
  {
    id: 'flagship-product-architecture',
    version: 'v1.1.0',
    date: '18 September 2026',
    badge: 'Product Engine',
    title: 'Tri-Product Ecosystem Architecture & Spatial Concepts',
    description:
      'Detailed the core product paradigms for QORVAYN flagship offerings: RYNEKA AI Operating System, eSkypixx Visual & Social Platform, and GoalWear Football & Streetwear Commerce.',
    category: 'Ecosystem',
    categoryColor: '#45D7FF',
    highlights: [
      'Published architectural specifications for RYNEKA AI Operating System & Modular Workspace',
      'Designed eSkypixx AI-powered nature and sky photography creative platform framework',
      'Outlined GoalWear football jersey and streetwear e-commerce experience with interactive 3D kit inspection',
      'Implemented 3D spatial interactive perspective cards with depth parallax',
      'Standardized design system typography using Space Grotesk and Inter',
    ],
  },
  {
    id: 'official-web-launch',
    version: 'v1.0.0',
    date: '15 September 2026',
    badge: 'Major Milestone',
    title: 'Official QORVAYN Digital Touchpoint Launch',
    description:
      'Public debut of the official QORVAYN web platform at qorvayn.tech, establishing our digital presence, brand identity, and long-term mission.',
    category: 'Milestone',
    categoryColor: '#6EE7B7',
    highlights: [
      'Live deployment of https://qorvayn.tech on Next.js 15 App Router architecture',
      'Implemented procedural WebGL orbital filament shader background with custom fragment calculations',
      'Introduced comprehensive company manifesto, principles, and remote-first culture documentation',
      'Integrated high-fidelity contact portal and automated direct messaging pipeline',
      'Built verified sitemap.xml and robots.txt routes covering all ecosystem destinations',
    ],
  },
  {
    id: 'foundation-founding',
    version: 'v0.1.0',
    date: '10 March 2026',
    badge: 'Genesis',
    title: 'Founding of QORVAYN',
    description:
      'QORVAYN was officially founded on 10 March 2026 by Ryan Zannah alongside co-founder Siyami Muntaha Saba in Bangladesh with a simple ambition: to build meaningful, human-centered technology for the future.',
    category: 'Foundation',
    categoryColor: '#A78BFA',
    highlights: [
      'Founded on 10 March 2026 as a remote-first technology company rooted in Bangladesh',
      'Formulated foundational company ethos: Human-Centered Design, Craftsmanship, Privacy, and Long-Term Thinking',
      'Initiated R&D roadmap for intelligent software and creative digital experiences',
    ],
  },
];
