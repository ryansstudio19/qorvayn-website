import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PAGE_SEO } from '@/data/seo';
import { BreadcrumbListJsonLd } from '@/components/seo/json-ld';
import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { PageHero } from '@/components/ui/page-hero';
import { Button } from '@/components/ui/button';
import { TeamCard } from '@/components/sections/team-card';
import { TEAM } from '@/data/team';
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Layers,
  Sparkles,
  Palette,
  ShoppingBag,
  Compass,
} from 'lucide-react';

export const metadata: Metadata = pageMetadata(PAGE_SEO.about);

const WHAT_WE_DO_AREAS = [
  {
    number: '01',
    title: 'Intelligent Software',
    description:
      'Exploring AI-powered software and tools that help people think, create, organize, and work more effectively.',
    icon: Cpu,
    accent: '#4F8CFF',
  },
  {
    number: '02',
    title: 'Digital Experiences',
    description:
      'Designing intuitive digital products that balance functionality, usability, and thoughtful visual design.',
    icon: Sparkles,
    accent: '#38BDF8',
  },
  {
    number: '03',
    title: 'Creative Platforms',
    description:
      'Exploring new ways for people to discover, share, and interact with digital content.',
    icon: Palette,
    accent: '#818CF8',
  },
  {
    number: '04',
    title: 'Digital Commerce',
    description:
      'Building modern online shopping experiences that connect products, customers, and communities.',
    icon: ShoppingBag,
    accent: '#34D399',
  },
  {
    number: '05',
    title: 'Product Innovation',
    description:
      'Researching, planning, and developing new ideas that grow into products within the QORVAYN ecosystem.',
    icon: Compass,
    accent: '#F472B6',
  },
];

const ECOSYSTEM_PRODUCTS = [
  {
    id: 'ryneka',
    name: 'RYNEKA',
    tagline: 'The Future Thinks With You.',
    status: 'Product Vision',
    description:
      'RYNEKA is an AI Operating System concept designed to help users think, create, automate, and manage their digital lives through intelligent, modular, and privacy-first technology.',
    href: '/products/ryneka',
    accent: '#4F8CFF',
  },
  {
    id: 'skypics',
    name: 'eSkypixx',
    tagline: 'Nature, Sky & Creative Expression',
    status: 'Platform Vision',
    description:
      'eSkypixx is an envisioned AI-powered visual and social platform focused on nature, sky photography, creative expression, and intelligent visual discovery.',
    href: '/products/skypics',
    accent: '#38BDF8',
  },
  {
    id: 'goalwear',
    name: 'GoalWear',
    tagline: 'Built for matchday. Worn everywhere.',
    status: 'Brand Ecosystem',
    description:
      'A football jersey and football streetwear e-commerce brand featuring matchday player-edition drops, classic club kits, and street culture.',
    href: '/products/goalwear',
    accent: '#34D399',
  },
  {
    id: 'orbyn',
    name: 'Orbyn',
    tagline: 'A private shared space for two people apart.',
    status: 'Live Beta',
    description:
      'Orbyn is a private shared space for couples in long-distance relationships, featuring live presence, nine shared rooms, memories, and an on-device side-by-side Live Photobooth.',
    href: '/products/orbyn',
    accent: '#F43F5E',
  },
  {
    id: 'snowvayn',
    name: 'SnowVayn',
    tagline: 'Cold outside. Calm inside.',
    status: 'Live Store',
    description:
      'SnowVayn is a small-batch winter streetwear and apparel brand in Bangladesh featuring hoodies, heritage half-zips, sweatshirts, waffle henleys, unretouched real fabric photography, and a 3D Studio rail.',
    href: '/products/snowvayn',
    accent: '#F5B82E',
  },
];

const CORE_VALUES_LIST = [
  {
    number: '01',
    title: 'Innovation',
    description: 'We challenge conventional approaches and build what comes next.',
  },
  {
    number: '02',
    title: 'Human-Centered Technology',
    description: 'Technology should serve people, not complicate their lives.',
  },
  {
    number: '03',
    title: 'Accessibility',
    description: 'Powerful technology should be available to more people.',
  },
  {
    number: '04',
    title: 'Privacy',
    description: 'People should have control over their data and digital lives.',
  },
  {
    number: '05',
    title: 'Craftsmanship',
    description: 'We care about the details behind every product we create.',
  },
  {
    number: '06',
    title: 'Long-Term Thinking',
    description: 'We build for the future, not just for the moment.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand',
    description: 'Begin with the people, needs, and challenges a product is intended to serve.',
  },
  {
    step: '02',
    title: 'Explore',
    description: 'Research ideas, technologies, and approaches before committing to a direction.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create experiences that balance usability, visual quality, and functionality.',
  },
  {
    step: '04',
    title: 'Build',
    description: 'Develop, test, learn, and refine products step by step.',
  },
  {
    step: '05',
    title: 'Improve',
    description: 'Treat every release and experiment as an opportunity to make the product better.',
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbListJsonLd items={[{ name: 'About', path: '/about' }]} />
      {/* ── SECTION 01: ABOUT HERO ───────────────────────── */}
      <PageHero
        eyebrow="ABOUT QORVAYN"
        title="Building What Comes Next."
        description="QORVAYN is a technology company building intelligent digital products designed to make technology more useful, accessible, creative, and human-centered."
        shaderPreset="aurora"
      >
        <div className="flex flex-col gap-8">
          <div className="pt-2 border-t border-white/10 max-w-xl">
            <p className="text-sm font-mono tracking-wide text-[#7DB0FF] uppercase">
              Rooted in technology. Driven by ideas. Built with purpose.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button href="#ecosystem" variant="primary" size="lg">
              <span>Explore Our Ecosystem</span>
              <ArrowRight size={16} />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              <span>Get in Touch</span>
            </Button>
          </div>
        </div>
      </PageHero>

      {/* ── SECTION 02: WHO WE ARE ───────────────────────── */}
      <section className="py-24 sm:py-32 border-t border-white/5 bg-[#07090D]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 mb-5">
                  <span className="w-4 h-[1px] bg-[#4F8CFF]/70" aria-hidden="true" />
                  <span className="text-[11px] font-mono font-medium tracking-[0.18em] uppercase text-[#94A3B8]">
                    01 / Who We Are
                  </span>
                </div>
                <h2 className="font-display font-semibold text-[#F8FAFC] text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-[-0.03em] mb-8">
                  A company built around possibility.
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="space-y-6 text-[#94A3B8] text-base sm:text-lg leading-relaxed">
                  <p>
                    QORVAYN is an independent technology company founded in Bangladesh on 10 March 2026 by Ryan Zannah alongside co-founder Siyami Muntaha Saba.
                  </p>
                  <p>
                    We are building a growing ecosystem of digital products across intelligent software, creative platforms, and digital commerce.
                  </p>
                  <p>
                    Our work brings together technology, product thinking, design, and business operations to turn ideas into useful digital experiences.
                  </p>
                  <p>
                    QORVAYN is being built with a long-term perspective: creating products with distinct purposes while connecting them through a shared commitment to thoughtful design, accessibility, and human-centered technology.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="rounded-3xl p-7 sm:p-9 bg-[#0B0F17]/90 border border-white/10 relative overflow-hidden">
                  <span className="text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-[#7DB0FF] block mb-6">
                    Company Factsheet
                  </span>

                  <div className="divide-y divide-white/[0.08] text-sm">
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Entity</span>
                      <span className="text-[#F5F7FA] font-medium">QORVAYN</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Founder &amp; CEO</span>
                      <span className="text-[#F5F7FA] font-medium">Ryan Zannah</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between gap-4">
                      <span className="text-[#6B7280] font-mono text-xs uppercase shrink-0">Co-Founder</span>
                      <span className="text-[#F5F7FA] font-medium text-right text-xs sm:text-sm">Siyami Muntaha Saba</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Founded</span>
                      <span className="text-[#F5F7FA] font-medium">10 March 2026</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Country</span>
                      <span className="text-[#F5F7FA] font-medium">Bangladesh</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Operating Model</span>
                      <span className="text-[#7DB0FF] font-medium">Remote-first</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Core Verticals</span>
                      <span className="text-[#F5F7FA] font-medium text-right text-xs">Software · Media · Commerce</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── SECTION 03 & 04: MISSION & VISION ────────────── */}
      <section className="py-24 sm:py-32 bg-[#0B0F17] border-y border-white/5">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="02 / Mission & Vision"
              title="Mission & Vision"
              description="The purpose that guides our work today and the future we are building toward."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            <Reveal delay={0.06}>
              <div className="rounded-3xl p-8 sm:p-12 bg-[#07090D]/80 border border-white/10 relative overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#4F8CFF] block mb-6">
                    Our Mission
                  </span>

                  <blockquote className="font-display font-semibold text-[#F8FAFC] text-2xl sm:text-3xl leading-snug mb-6">
                    &ldquo;To build powerful, accessible, and human-centered technology that helps people think, create, work, and live better in the digital world.&rdquo;
                  </blockquote>

                  <p className="text-[#94A3B8] text-base leading-relaxed">
                    We aim to make technology more useful and approachable by developing products that combine intelligent functionality with thoughtful design.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-3xl p-8 sm:p-12 bg-[#07090D]/80 border border-white/10 relative overflow-hidden flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-mono tracking-[0.2em] uppercase text-[#38BDF8] block mb-6">
                    Our Vision
                  </span>

                  <blockquote className="font-display font-semibold text-[#F8FAFC] text-2xl sm:text-3xl leading-snug mb-6">
                    &ldquo;To build a global technology ecosystem where intelligent software, creative tools, and digital experiences work together to empower people and shape the future.&rdquo;
                  </blockquote>

                  <p className="text-[#94A3B8] text-base leading-relaxed">
                    We envision a future where technology works alongside people, expands their possibilities, and helps them accomplish more.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── SECTION 05: WHAT WE DO ───────────────────────── */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="03 / What We Do"
              title="Areas of Focus"
              description="QORVAYN develops and explores digital products across five core areas."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {WHAT_WE_DO_AREAS.map((area, i) => {
              const Icon = area.icon;
              return (
                <Reveal key={area.number} delay={i * 0.06}>
                  <div className="rounded-2xl p-7 sm:p-8 bg-[#0B0F17]/60 border border-white/[0.08] hover:border-white/20 transition-all duration-300 h-full group">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-mono text-[#6B7280]">
                        {area.number}
                      </span>
                      <Icon size={18} style={{ color: area.accent }} />
                    </div>

                    <h3 className="font-display font-semibold text-[#F8FAFC] text-xl mb-3">
                      {area.title}
                    </h3>

                    <p className="text-[#94A3B8] text-sm leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── SECTION 06: OUR ECOSYSTEM ────────────────────── */}
      <section id="ecosystem" className="py-24 sm:py-32 bg-[#0B0F17] border-y border-white/5 scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="04 / Ecosystem"
              title="Different products. One shared vision."
              description="QORVAYN brings together digital products with distinct purposes and audiences, connected by a shared commitment to useful, thoughtful technology."
              className="mb-16"
            />
          </Reveal>

          <div className="flex flex-col gap-8 lg:gap-10">
            {ECOSYSTEM_PRODUCTS.map((product, i) => (
              <Reveal key={product.id} delay={i * 0.08}>
                <div className="rounded-3xl p-8 sm:p-12 bg-[#07090D] border border-white/10 hover:border-white/20 transition-all duration-500 relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 group">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span
                        className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase px-3 py-1 rounded bg-white/5 border border-white/10"
                        style={{ color: product.accent }}
                      >
                        {product.status}
                      </span>
                      <span className="text-xs font-mono text-[#6B7280]">
                        0{i + 1} · {product.tagline}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[#F8FAFC] text-3xl sm:text-4xl mb-4 tracking-tight">
                      {product.name}
                    </h3>

                    <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed mb-8">
                      {product.description}
                    </p>

                    <Button
                      href={product.href}
                      variant="primary"
                      size="md"
                    >
                      <span>Explore {product.name}</span>
                      <ChevronRight size={16} />
                    </Button>
                  </div>

                  <div className="w-full lg:w-72 h-44 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col items-center justify-center relative overflow-hidden flex-shrink-0">
                    <div
                      className="absolute inset-0 opacity-15 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${product.accent}, transparent 70%)`,
                      }}
                    />
                    <Layers size={32} className="text-[#94A3B8]/60 mb-2" />
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#94A3B8]">
                      {product.name}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SECTION 07: OUR CORE VALUES (ARCHITECTURAL GRID) ── */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="05 / Core Values"
              title="What guides us."
              description="The principles behind the products we build and the decisions we make."
              className="mb-16"
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-white/[0.08] rounded-3xl overflow-hidden bg-[#0B0F17]/50 divide-y sm:divide-y-0 divide-white/[0.08]">
              {CORE_VALUES_LIST.map((val) => (
                <div
                  key={val.number}
                  className="p-8 sm:p-10 border-white/[0.08] sm:border-b sm:odd:border-r lg:odd:border-r-0 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+2)]:border-r lg:[&:nth-child(n+4)]:border-b-0 hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-xs font-mono text-[#4F8CFF] block mb-5">
                    {val.number}
                  </span>
                  <h3 className="font-display font-semibold text-[#F8FAFC] text-xl mb-2.5 tracking-tight">
                    {val.title}
                  </h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── SECTION 08: OUR STORY ────────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#0B0F17] border-y border-white/5">
        <Container size="md">
          <Reveal>
            <SectionHeading
              eyebrow="06 / Our Story"
              title="Where it started."
              description="An idea with a long-term vision."
              className="mb-14"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-3xl p-8 sm:p-12 bg-[#07090D] border border-white/10 relative overflow-hidden space-y-6 text-[#94A3B8] text-base sm:text-lg leading-relaxed">
              <p>
                QORVAYN began on 10 March 2026 with a simple ambition: to build meaningful technology for the future.
              </p>
              <p>
                Founded by Ryan Zannah alongside co-founder Siyami Muntaha Saba, QORVAYN is growing into a technology ecosystem focused on intelligent software, creative digital experiences, and products designed around real human needs.
              </p>
              <p>
                QORVAYN currently follows a remote-first approach. While the team primarily works remotely, members occasionally meet in person at a private location to collaborate, plan, and work together.
              </p>
              <p>
                Today, the ecosystem takes shape through projects spanning AI-powered software like the{' '}
                <Link href="/products/ryneka" className="text-[#7DB0FF] hover:underline underline-offset-4">
                  RYNEKA AI Operating System
                </Link>
                , creative platforms like the{' '}
                <Link href="/products/skypics" className="text-[#7DB0FF] hover:underline underline-offset-4">
                  eSkypixx sky and nature photography platform
                </Link>
                , digital commerce through{' '}
                <Link href="/products/goalwear" className="text-[#7DB0FF] hover:underline underline-offset-4">
                  GoalWear football jerseys and streetwear
                </Link>{' '}
                and{' '}
                <Link href="/products/snowvayn" className="text-[#FCD34D] hover:underline underline-offset-4">
                  SnowVayn winter apparel
                </Link>
                , and private human connection through{' '}
                <Link href="/products/orbyn" className="text-[#FB7185] hover:underline underline-offset-4">
                  Orbyn for couples apart
                </Link>
                , with every milestone documented in our{' '}
                <Link href="/changelog" className="text-[#7DB0FF] hover:underline underline-offset-4">
                  public product changelog
                </Link>{' '}
                toward the{' '}
                <Link href="/future" className="text-[#7DB0FF] hover:underline underline-offset-4">
                  long-term future vision of QORVAYN
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── SECTION 09: THE PEOPLE BEHIND QORVAYN ────────── */}
      <section className="py-24 sm:py-32">
        <Container>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="w-4 h-[1px] bg-[#4F8CFF]/70" aria-hidden="true" />
                  <span className="text-[11px] font-mono font-medium tracking-[0.18em] uppercase text-[#94A3B8]">
                    07 / Team
                  </span>
                </div>
                <h2 className="font-display font-semibold text-[#F8FAFC] text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em]">
                  The people behind QORVAYN.
                </h2>
                <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mt-3">
                  QORVAYN is built through collaboration across product development, design, business, and operations.
                </p>
              </div>

              <Button href="/team" variant="secondary" size="md">
                <span>View Full Team Directory</span>
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((member, i) => (
              <TeamCard
                key={member.id}
                member={member}
                delay={i * 0.06}
                compact={true}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* ── SECTION 10: HOW WE WORK ──────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#0B0F17] border-y border-white/5">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="08 / How We Work"
              title="Thoughtful by design. Built step by step."
              description="We believe meaningful digital products are built through exploration, collaboration, and continuous improvement."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {PROCESS_STEPS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.06}>
                <div className="rounded-2xl p-6 bg-[#07090D] border border-white/[0.08] h-full">
                  <span className="text-xs font-mono text-[#4F8CFF] block mb-4">
                    {p.step}
                  </span>

                  <h3 className="font-display font-semibold text-[#F8FAFC] text-lg mb-2">
                    {p.title}
                  </h3>

                  <p className="text-[#94A3B8] text-xs leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── SECTION 11: FINAL CTA ────────────────────────── */}
      <section className="py-20 sm:py-28 bg-[#07090D]">
        <Container size="md">
          <Reveal>
            <div className="text-center">
              <h2 className="font-display font-semibold text-[#F8FAFC] text-3xl sm:text-5xl tracking-[-0.03em] mb-4">
                Discover what we’re building.
              </h2>

              <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                Explore the products, ideas, and experiences taking shape across the QORVAYN ecosystem.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button href="/products" variant="primary" size="lg">
                  <span>Explore Our Products</span>
                  <ArrowRight size={16} />
                </Button>
                <Button href="/contact" variant="secondary" size="lg">
                  <span>Get in Touch</span>
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
