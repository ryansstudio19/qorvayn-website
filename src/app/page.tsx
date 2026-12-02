import Link from 'next/link';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PAGE_SEO } from '@/data/seo';
import { FaqPageJsonLd, type FaqItem } from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { GlassCard } from '@/components/ui/glass-card';
import { Reveal } from '@/components/ui/reveal';
import { SITE, CORE_VALUES } from '@/data/site';
import { PRODUCTS } from '@/data/products';
import { LazyHeroScene as HeroScene, LazyEcosystemScene as EcosystemScene } from '@/components/three/lazy-scenes';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const metadata: Metadata = pageMetadata(PAGE_SEO.home);

const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is QORVAYN?',
    answer:
      'QORVAYN is an independent, remote-first technology company founded on 10 March 2026 in Bangladesh by Ryan Zannah alongside co-founder Siyami Muntaha Saba. QORVAYN builds intelligent digital products designed to make technology more useful, accessible, creative, and human-centered.',
  },
  {
    question: 'What products are part of the QORVAYN ecosystem?',
    answer:
      'The QORVAYN ecosystem currently includes five products: RYNEKA, an AI Operating System product vision; eSkypixx, an AI-powered visual and social platform vision for sky and nature photography; GoalWear, a football jersey and streetwear e-commerce brand; Orbyn, a private shared space in live beta for couples who live apart; and SnowVayn, a live winter streetwear and apparel store in Bangladesh. Additional products are in development.',
  },
  {
    question: 'What is Orbyn?',
    answer:
      'Orbyn is a private shared space by QORVAYN for two people in a relationship who live apart. Available as a free live beta web app at orbyn-drab.vercel.app, each space is limited to two adults and offers shared rooms for dual local times, daily questions, voice notes, private memories, sealed letters, live presence, and a side-by-side Live Photobooth with on-device background removal.',
  },
  {
    question: 'What is GoalWear?',
    answer:
      'GoalWear is QORVAYN’s football jersey and football streetwear e-commerce brand in Bangladesh. Available at goalwear.online, GoalWear features matchday player-edition and fan-edition club kits, national team jerseys, streetwear drops, and an interactive 3D kit visualizer for inspecting details before ordering.',
  },
  {
    question: 'What is QORVAYN’s mission?',
    answer:
      'QORVAYN’s mission is to build powerful, accessible, and human-centered technology that helps people think, create, work, and live better in the digital world. Guided by innovation, accessibility, privacy, craftsmanship, and long-term thinking, the company is working toward a cohesive global technology ecosystem.',
  },
  {
    question: 'How can visitors learn more or get started?',
    answer:
      'Visitors can explore all ecosystem products on the Products page, open Orbyn’s live beta or browse GoalWear and SnowVayn directly from their product pages, follow milestones in the public Changelog, or reach out to the team via the Contact page or by emailing theqorvayn@gmail.com.',
  },
];

export default function HomePage() {
  return (
    <>
      <FaqPageJsonLd items={HOME_FAQS} />
      {/* ── 1. CINEMATIC HERO SECTION ───────────────────────── */}
      <section className="relative min-h-[94vh] flex items-center overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-[#07090D] via-[#0B0F17] to-[#07090D] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,rgba(79,140,255,0.08)_0%,transparent_70%)] pointer-events-none" />

        <HeroScene />

        <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 hero-vignette pointer-events-none z-[5]" />

        <Container className="relative z-10 py-20 sm:py-28">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-7">
                <span className="w-6 h-[1px] bg-[#4F8CFF]" aria-hidden="true" />
                <span className="text-[11px] font-mono font-medium tracking-[0.2em] uppercase text-[#94A3B8]">
                  QORVAYN · TECHNOLOGY ECOSYSTEM
                </span>
              </div>
            </Reveal>

            <h1 className="font-display font-bold text-[#F8FAFC] text-4xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[1.03] tracking-[-0.035em] mb-7">
              Building a human-centered technology ecosystem.
            </h1>

            <Reveal delay={0.06}>
              <p className="text-[#94A3B8] text-lg sm:text-xl font-normal leading-relaxed max-w-2xl mb-10">
                {SITE.description}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <Button href="/products" variant="primary" size="lg">
                  <span>Explore our products</span>
                  <ArrowRight size={16} />
                </Button>
                <Button href="/about" variant="secondary" size="lg">
                  About QORVAYN
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex items-center gap-3 text-xs font-mono text-[#6B7280] tracking-wider uppercase">
                <span>Founded {SITE.founded}</span>
                <span className="text-white/20">·</span>
                <span>{SITE.country}</span>
                <span className="text-white/20">·</span>
                <span>{SITE.operations}</span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 2. ECOSYSTEM SECTION (WITH 3D TILT PRODUCT CARDS) ─── */}
      <section className="relative py-28 sm:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090D] via-[#0B0F17] to-[#07090D] pointer-events-none" />
        <EcosystemScene />

        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="01 / Products"
              title="One ecosystem. Distinct products."
              description="QORVAYN is growing into an ecosystem focused on intelligent software, creative digital experiences, and products designed around real human needs."
              className="mb-16 sm:mb-20"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8 card-perspective">
            {PRODUCTS.map((product, i) => (
              <GlassCard
                key={product.id}
                delay={i * 0.08}
                tilt={true}
                className={`flex flex-col h-full group ${
                  i < 3
                    ? 'lg:col-span-2'
                    : i === PRODUCTS.length - 1 && PRODUCTS.length % 2 === 1
                      ? 'md:col-span-2 lg:col-span-3'
                      : 'lg:col-span-3'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-[11px] font-mono font-medium tracking-[0.16em] uppercase px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.08]"
                    style={{ color: product.accent }}
                  >
                    {product.status}
                  </span>
                  <span className="text-xs text-[#6B7280] font-mono">0{i + 1}</span>
                </div>

                <h3 className="font-display font-bold text-[#F8FAFC] text-2xl sm:text-3xl mb-3 tracking-tight">
                  {product.name}
                </h3>

                <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed flex-1 mb-8">
                  {product.description}
                </p>

                <div className="pt-4 border-t border-white/[0.06]">
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-wider uppercase text-[#F8FAFC] hover:text-[#7DB0FF] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4F8CFF] rounded group-hover:translate-x-1 duration-200"
                  >
                    <span>Explore {product.name}</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 3. MISSION STATEMENT ────────────────────────────── */}
      <section className="py-28 sm:py-36 bg-[#0B0F17] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(79,140,255,0.05)_0%,transparent_70%)] pointer-events-none" />

        <Container size="md" className="relative z-10">
          <Reveal>
            <div className="text-center">
              <div className="inline-flex items-center gap-2.5 mb-6">
                <span className="w-4 h-[1px] bg-[#4F8CFF]/70" aria-hidden="true" />
                <span className="text-[11px] font-mono font-medium tracking-[0.18em] uppercase text-[#94A3B8]">
                  02 / Our Mission
                </span>
              </div>

              <h2 className="font-display font-semibold text-[#F8FAFC] text-3xl sm:text-5xl leading-[1.08] mb-7 tracking-[-0.03em]">
                Technology should work for people.
              </h2>

              <p className="text-[#94A3B8] text-lg sm:text-2xl font-normal leading-relaxed font-sans max-w-2xl mx-auto">
                &ldquo;{SITE.mission}&rdquo;
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 4. VALUES (ARCHITECTURAL HAIRLINE MATRIX) ───────── */}
      <section className="py-28 sm:py-36">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="03 / Core Values"
              title="Built with intention."
              description="The principles that guide every product decision, system architecture, and interface we create."
              className="mb-16 sm:mb-20"
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-white/[0.08] rounded-3xl overflow-hidden bg-[#0B0F17]/50 divide-y sm:divide-y-0 divide-white/[0.08]">
              {CORE_VALUES.map((value, i) => (
                <div
                  key={value.id}
                  className="p-8 sm:p-10 border-white/[0.08] sm:border-b sm:odd:border-r lg:odd:border-r-0 lg:[&:nth-child(3n+1)]:border-r lg:[&:nth-child(3n+2)]:border-r lg:[&:nth-child(n+4)]:border-b-0 hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-xs font-mono text-[#4F8CFF] block mb-5">
                    0{i + 1}
                  </span>
                  <h3 className="font-display font-semibold text-[#F8FAFC] text-xl mb-2.5 tracking-tight">
                    {value.title}
                  </h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 5. STORY ────────────────────────────────────────── */}
      <section className="py-28 sm:py-36 bg-[#0B0F17]">
        <Container size="md">
          <Reveal>
            <SectionHeading
              eyebrow="04 / Our Story"
              title="Starting with a simple ambition."
              align="left"
              className="mb-10"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-[#94A3B8] text-lg leading-relaxed mb-14">
              QORVAYN began on 10 March 2026 with a simple ambition: to build meaningful technology for the future. Founded by Ryan Zannah alongside co-founder Siyami Muntaha Saba, QORVAYN is growing into a technology ecosystem focused on intelligent software, creative digital experiences, and products designed around real human needs. QORVAYN currently follows a remote-first approach. While the team primarily works remotely, members occasionally meet in person at a private location to collaborate, plan, and work together.
            </p>
          </Reveal>

          {/* Two-point timeline */}
          <div className="border-l border-white/10 pl-8 flex flex-col gap-10">
            <Reveal delay={0.12}>
              <div className="relative">
                <div className="absolute -left-[2.35rem] top-1.5 w-3 h-3 rounded-full bg-[#4F8CFF] border-2 border-[#0B0F17]" />
                <span className="text-xs font-mono text-[#7DB0FF] tracking-wider uppercase mb-1.5 block">
                  10 March 2026
                </span>
                <h3 className="font-display font-semibold text-[#F8FAFC] text-xl mb-1">
                  QORVAYN founded
                </h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  Founded by Ryan Zannah alongside co-founder Siyami Muntaha Saba with a clear vision to build honest, human-centered technology.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="relative">
                <div className="absolute -left-[2.35rem] top-1.5 w-3 h-3 rounded-full bg-[#45D7FF] border-2 border-[#0B0F17]" />
                <span className="text-xs font-mono text-[#45D7FF] tracking-wider uppercase mb-1.5 block">
                  Today
                </span>
                <h3 className="font-display font-semibold text-[#F8FAFC] text-xl mb-1">
                  Building an expanding technology ecosystem
                </h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  Developing flagship digital tools across the{' '}
                  <Link href="/products/ryneka" className="text-[#7DB0FF] hover:underline underline-offset-4">
                    RYNEKA AI Operating System
                  </Link>
                  , the{' '}
                  <Link href="/products/skypics" className="text-[#7DB0FF] hover:underline underline-offset-4">
                    eSkypixx visual photography platform
                  </Link>
                  ,{' '}
                  <Link href="/products/goalwear" className="text-[#7DB0FF] hover:underline underline-offset-4">
                    GoalWear football jerseys and streetwear
                  </Link>
                  , and{' '}
                  <Link href="/products/orbyn" className="text-[#FB7185] hover:underline underline-offset-4">
                    Orbyn for couples apart
                  </Link>
                  , and{' '}
                  <Link href="/products/snowvayn" className="text-[#FCD34D] hover:underline underline-offset-4">
                    SnowVayn winter apparel
                  </Link>{' '}
                  with the{' '}
                  <Link href="/team" className="text-[#7DB0FF] hover:underline underline-offset-4">
                    QORVAYN founding and core team
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 6. FUTURE TEASER ────────────────────────────────── */}
      <section className="py-28 sm:py-36">
        <Container>
          <Reveal>
            <div className="glass-panel rounded-3xl p-10 sm:p-16 border border-white/[0.08] text-center bg-gradient-to-br from-[rgba(79,140,255,0.04)] via-transparent to-transparent relative overflow-hidden">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#94A3B8] mb-4 inline-block">
                05 / What&apos;s Next
              </span>
              <h2 className="font-display font-semibold text-[#F8FAFC] text-3xl sm:text-5xl mb-4 tracking-[-0.03em]">
                The ecosystem is still expanding.
              </h2>
              <p className="text-[#94A3B8] text-base sm:text-lg mb-8 max-w-xl mx-auto">
                More products are currently in development.
              </p>
              <Button href="/future" variant="secondary" size="md">
                <span>See what&apos;s next</span>
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 7. FREQUENTLY ASKED QUESTIONS ───────────────────── */}
      <section id="faq" aria-label="Frequently Asked Questions" className="py-24 sm:py-32 bg-[#090C12]">
        <Container size="md">
          <SectionHeading
            eyebrow="06 / FAQ"
            title="Frequently Asked Questions"
            description="Clear answers about QORVAYN, our product ecosystem, and how to explore what we are building."
            className="mb-14 sm:mb-16"
          />

          <div className="rounded-3xl border border-white/[0.08] bg-[#0B0F17]/70 divide-y divide-white/[0.08] overflow-hidden">
            {HOME_FAQS.map((faq, i) => (
              <div key={faq.question} className="p-6 sm:p-8 lg:p-9">
                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="text-xs font-mono text-[#4F8CFF] pt-1 shrink-0" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-[#F8FAFC] text-lg sm:text-xl leading-snug mb-2.5 tracking-tight">
                      {faq.question}
                    </h3>
                    <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <div className="section-divider" />

      {/* ── 8. FINAL CTA ────────────────────────────────────── */}
      <section className="py-28 sm:py-36 bg-[#0B0F17] relative">
        <Container size="md">
          <Reveal>
            <div className="text-center">
              <h2 className="font-display font-semibold text-[#F8FAFC] text-3xl sm:text-5xl lg:text-6xl mb-6 tracking-[-0.03em]">
                Build the future with us.
              </h2>
              <p className="text-[#94A3B8] text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
                Follow QORVAYN as we build intelligent, accessible, and human-centered technology.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  Get in touch
                </Button>
                <Button href="/products" variant="secondary" size="lg">
                  Explore products
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
