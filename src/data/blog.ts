/**
 * Central blog post data store.
 * Every published article is automatically statically generated at `/blog/[slug]`
 * and included in `/sitemap.xml`.
 */

export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** ISO 8601 date string, e.g. '2026-12-06' */
  datePublished: string;
  /** ISO 8601 date string, e.g. '2026-12-06' */
  dateModified?: string;
  author: {
    name: string;
    role: string;
  };
  category: string;
  readingTime: string;
  sections: BlogPostSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'building-qorvayn-five-products-from-bangladesh',
    title: 'Building QORVAYN: Five Products, One Remote-First Team in Bangladesh',
    description:
      'Why we started QORVAYN on 10 March 2026 in Bangladesh, how our remote-first team collaborates, and what we have shipped across software and commerce.',
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    author: {
      name: 'Ryan Zannah',
      role: 'Founder & CEO',
    },
    category: 'Company',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Why we started on 10 March 2026',
        paragraphs: [
          'When we founded QORVAYN on 10 March 2026 in Bangladesh, we did not want to build a throwaway agency or a single short-term project. The goal from day one was to build an independent technology company capable of shipping thoughtful digital products across different parts of everyday life.',
          'Most early-stage tech sites try to look larger than they are by inventing fake user counts, stock office photos, and generic slogans. We chose the opposite rule: stay completely honest about our stage, ship real work in public, and let each product earn trust on its own merits.',
        ],
      },
      {
        heading: 'How our remote-first team works',
        paragraphs: [
          'QORVAYN operates remote-first without a dedicated physical office. Our leadership and core team collaborate online across design, product architecture, software development, and business operations, meeting in person occasionally at a private location when deep planning calls for a shared room.',
          'Working this way keeps our focus on output rather than overhead. Decisions move directly between founder, design, engineering, and operations so ideas can go from architecture notes to live URLs without bureaucracy.',
        ],
      },
      {
        heading: 'What is live today vs. what is still taking shape',
        paragraphs: [
          'Right now, our ecosystem spans five distinct products at clear, honest stages. On the live commerce side, GoalWear brings matchday football jerseys and streetwear with an interactive 3D kit visualizer, while SnowVayn delivers small-batch winter hoodies, heritage half-zips, sweatshirts, and waffle henleys across all 64 districts in Bangladesh with real fabric photography and a 3D Studio rail.',
          'On the software side, Orbyn is live in free beta as a private shared space for two people in a long-distance relationship, complete with nine shared rooms and a live side-by-side Photobooth. Alongside those live launches, we continue shaping our longer-horizon product visions: RYNEKA, an AI Operating System for organizing digital life, and eSkypixx, an AI-powered visual platform built around nature and sky photography.',
        ],
      },
      {
        heading: 'Building for the long term',
        paragraphs: [
          'Every product inside QORVAYN teaches us something practical that improves the next one. Shipping real Bangladeshi checkout flows, bilingual English and Bangla interfaces, strict row-level database security, and fast 3D web experiences builds real engineering discipline.',
          'We are still early in our journey, and every milestone is documented openly in our public changelog. Whether you are testing Orbyn, browsing SnowVayn or GoalWear, or following RYNEKA and eSkypixx, thank you for watching us build step by step.',
        ],
      },
    ],
  },
  {
    slug: 'inside-snowvayn-and-orbyn-shipping-real-craft',
    title: 'Inside SnowVayn and Orbyn: Why Real Craft Beats Templates',
    description:
      'How we engineered SnowVayn’s real-photo winter storefront and Orbyn’s private couple sanctuary without cutting corners on trust, privacy, or local UX.',
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    author: {
      name: 'Ryan Zannah',
      role: 'Founder & CEO',
    },
    category: 'Product & Engineering',
    readingTime: '5 min read',
    sections: [
      {
        heading: 'People immediately notice when a product was rushed',
        paragraphs: [
          'Today anyone can spin up a generic website in ten minutes using cookie-cutter templates. Visitors can feel the difference immediately: vague copy, heavy neon gradients, fake reviews, and broken details on mobile.',
          'When we built SnowVayn and Orbyn inside QORVAYN, we treated every small detail as a trust signal. If a customer in Bangladesh is paying delivery charges via bKash or a couple is trusting an app with private memories, shortcuts destroy trust on the first visit.',
        ],
      },
      {
        heading: 'SnowVayn: radical visual honesty in online apparel',
        paragraphs: [
          'Online clothing buyers hesitate for two simple reasons: they do not trust edited studio photos, and they are afraid of ordering the wrong size. On snowvayn.shop, we built around both fears directly.',
          'Every product page pairs clean studio views with unretouched real fabric close-ups and flat-lay garment photos so buyers can inspect the actual fleece before ordering. We added full inch measurement charts, an interactive size recommender, real per-size stock counts, bilingual English and Bangla support, and an interactive 3D Studio rail. Just as importantly, we never seeded a single fake star rating; reviews are strictly restricted to signed-in verified buyers.',
        ],
      },
      {
        heading: 'Orbyn: designing for two people instead of a public feed',
        paragraphs: [
          'Long-distance couples usually stitch their relationship together across noisy chat threads, video calls, and cluttered photo albums. Orbyn was built to give two adults one quiet, private place of their own.',
          'Every architectural choice reinforces that calm boundary: each space holds strictly two people enforced by database row-level security, invite links work once and expire after 14 days, and our Live Photobooth runs background cut-out directly on each phone so partners can stand side by side in one shared scene without uploading raw camera frames to third-party servers. There are no public feeds, no ads, and no streak guilt.',
        ],
      },
      {
        heading: 'What carries over across QORVAYN',
        paragraphs: [
          'Whether we are building a local winter apparel storefront or an intimate web app for couples across time zones, the underlying standard is identical: honest copy, clean typography, strong privacy defaults, and interfaces that respect the person using them.',
          'That same standard is what guides RYNEKA, eSkypixx, GoalWear, and every future product we ship from QORVAYN.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
