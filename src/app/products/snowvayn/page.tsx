import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { PAGE_SEO } from '@/data/seo';
import {
  BreadcrumbListJsonLd,
  SnowvaynBrandJsonLd,
  FaqPageJsonLd,
  type FaqItem,
} from '@/components/seo/json-ld';
import { Container } from '@/components/ui/container';
import { GlassCard } from '@/components/ui/glass-card';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { ProductScene } from '@/components/three/product-scene';
import { ShaderBackground } from '@/components/canvas/shader-background';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Snowflake,
  Camera,
  Box,
  Languages,
  ShieldCheck,
  Compass,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = pageMetadata(PAGE_SEO.snowvayn);

const SNOWVAYN_STORE_URL = 'https://snowvayn.shop';
const SNOWVAYN_STUDIO_URL = 'https://snowvayn.shop/studio';

const WINTER_LINES = [
  {
    number: '01',
    title: 'Hoodies',
    description:
      'Heavyweight winter hoodies in small-batch drops, pairing brushed fleece warmth with structured everyday streetwear silhouettes.',
  },
  {
    number: '02',
    title: 'Heritage Half-Zips',
    description:
      'Clean stand-collar half-zip pullovers built for cold mornings and clean layering across casual and campus wear.',
  },
  {
    number: '03',
    title: 'Sweatshirts',
    description:
      'Versatile crewneck sweatshirts designed around comfort, balanced proportions, and crisp graphic or minimalist finishes.',
  },
  {
    number: '04',
    title: 'Waffle Henleys',
    description:
      'Textured thermal waffle henleys engineered for lightweight standalone wear or effortless layering under hoodies and half-zips.',
  },
];

const CRAFT_PILLARS = [
  {
    icon: Camera,
    title: 'Unretouched "Real" Fabric Photos',
    desc: 'Every product page pairs clean studio views with unretouched real fabric close-ups and flat-lay garment photos so buyers see the exact fleece texture before ordering.',
  },
  {
    icon: Box,
    title: 'SnowVayn Studio 3D Rail',
    desc: 'An interactive 3D garment rail at snowvayn.shop/studio lets visitors walk through the winter collection spatially before picking a piece.',
  },
  {
    icon: Languages,
    title: 'Native English & বাংলা Experience',
    desc: 'Built from the ground up for Bangladesh with full English and বাংলা storefront localization—down to product notes, sizing guides, and checkout steps.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Local Ordering & Sizing',
    desc: 'Exact per-size inventory counts, full inch measurement charts, 3-day unused size exchange policy, Cash on Delivery across all 64 districts, and order tracking.',
  },
];

const SNOWVAYN_FAQS: FaqItem[] = [
  {
    question: 'What is SnowVayn and where can I shop?',
    answer:
      'SnowVayn is QORVAYN’s winter streetwear and fleece apparel brand in Bangladesh. You can browse the live small-batch catalog, inspect real fabric photos, walk the 3D Studio rail, and place orders directly at snowvayn.shop.',
  },
  {
    question: 'What winter apparel lines does SnowVayn carry?',
    answer:
      'SnowVayn focuses on four core winter lines: Hoodies, Heritage Half-Zips, Sweatshirts, and Waffle Henleys—available in limited piece-level drops with full inch size charts for every style.',
  },
  {
    question: 'What is SnowVayn Studio?',
    answer:
      'SnowVayn Studio (snowvayn.shop/studio) is an interactive 3D rail experience built into the storefront so visitors can visually browse the winter drop in 3D space alongside studio cutouts and unretouched real garment photos.',
  },
  {
    question: 'How does delivery and payment work on SnowVayn?',
    answer:
      'SnowVayn delivers across all 64 districts in Bangladesh with Cash on Delivery for the garment balance and mobile payment verification (bKash, Nagad, Rocket, or Upay) for the delivery charge, plus local pickup in Kushtia.',
  },
  {
    question: 'Is the SnowVayn storefront available in Bengali?',
    answer:
      'Yes. SnowVayn supports seamless switching between English and বাংলা across the storefront, sizing tables, and checkout experience.',
  },
];

export default function SnowvaynPage() {
  return (
    <div className="relative min-h-screen bg-[#07090D] text-[#CBD5E1] selection:bg-[#F5B82E]/30 selection:text-[#FFFFFF] overflow-hidden">
      <BreadcrumbListJsonLd
        items={[
          { name: 'Products', path: '/products' },
          { name: 'SnowVayn', path: '/products/snowvayn' },
        ]}
      />
      <SnowvaynBrandJsonLd />
      <FaqPageJsonLd items={SNOWVAYN_FAQS} />

      {/* ── 01. HERO SECTION ─────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-28 pb-20 border-b border-white/[0.08]">
        <ShaderBackground preset="grid" intensity={0.45} className="opacity-35" />
        <ProductScene variant="snowvayn" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,184,46,0.10)_0%,rgba(7,9,13,0.96)_75%)] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-4xl py-12">
          <Reveal>
            <div className="flex items-center justify-center mb-8">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#94A3B8] hover:text-white transition-colors px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]"
              >
                <ArrowLeft size={13} />
                <span>QORVAYN Ecosystem</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#F5B82E]" aria-hidden="true" />
              <span className="text-[11px] font-mono font-medium tracking-[0.2em] uppercase text-[#FCD34D]">
                LIVE STORE · WINTER APPAREL ECOSYSTEM
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-display font-bold text-5xl sm:text-7xl lg:text-8xl tracking-[-0.035em] text-[#F8FAFC] leading-[1.03] mb-6">
              SnowVayn
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-display text-xl sm:text-3xl text-[#FEF3C7] font-medium tracking-tight max-w-2xl mx-auto mb-6">
              Cold outside. Calm inside.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              A small-batch winter streetwear and apparel brand in Bangladesh by QORVAYN—featuring hoodies, heritage half-zips, sweatshirts, waffle henleys, real fabric photography, and the interactive SnowVayn Studio 3D rail.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={SNOWVAYN_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold tracking-wider uppercase bg-[#F5B82E] text-[#07090D] hover:bg-[#FCD34D] transition-all"
              >
                <span>Visit snowvayn.shop</span>
                <ExternalLink size={16} />
              </a>
              <a
                href={SNOWVAYN_STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold tracking-wider uppercase bg-white/[0.04] border border-white/15 text-[#F8FAFC] hover:bg-white/[0.08] hover:border-white/25 transition-all"
              >
                <span>Open 3D Studio</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── 02. BRAND OVERVIEW & SNAPSHOT ────────────────────── */}
      <section className="py-24 sm:py-32 border-b border-white/[0.06] bg-[#090C12]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2.5 mb-5">
                  <span className="w-4 h-[1px] bg-[#F5B82E]" aria-hidden="true" />
                  <span className="text-[11px] font-mono font-medium tracking-[0.18em] uppercase text-[#94A3B8]">
                    01 / Brand Overview
                  </span>
                </div>
                <h2 className="font-display font-semibold text-3xl sm:text-5xl text-[#F8FAFC] tracking-[-0.03em] leading-[1.08] mb-6">
                  Small-batch winter wear built with radical visual honesty.
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="space-y-5 text-[#94A3B8] text-base sm:text-lg leading-relaxed">
                  <p>
                    Online apparel shopping often hides behind heavy filters and vague sizing. <strong className="text-[#F8FAFC] font-semibold">SnowVayn</strong> takes the opposite approach: pairing clean editorial presentation with unretouched real fabric close-ups, exact per-size inventory counts, and full inch measurement charts.
                  </p>
                  <p>
                    Rooted in Bangladesh and operated under QORVAYN, the storefront combines modern web engineering—including a 3D interactive garment rail and seamless English &amp; বাংলা switching—with transparent local Cash on Delivery across all 64 districts.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="rounded-3xl p-8 sm:p-10 bg-[#0B0F17]/90 border border-white/10">
                  <div className="flex items-center gap-3 mb-6">
                    <Snowflake size={18} className="text-[#F5B82E]" />
                    <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase text-[#FCD34D]">
                      Brand Snapshot
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.08] text-sm">
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Brand</span>
                      <span className="text-[#F8FAFC] font-semibold">SnowVayn</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Parent Company</span>
                      <span className="text-[#F8FAFC] font-medium">QORVAYN</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Storefront</span>
                      <span className="text-[#FCD34D] font-medium">snowvayn.shop</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Languages</span>
                      <span className="text-[#F8FAFC] font-medium">English &amp; বাংলা</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Delivery Coverage</span>
                      <span className="text-[#F8FAFC] font-medium">All 64 Districts (BD)</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Status</span>
                      <span className="text-[#F5B82E] font-mono text-xs uppercase font-bold">Live Store</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <a
                      href={SNOWVAYN_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F5B82E]/15 border border-[#F5B82E]/30 text-[#FEF3C7] hover:bg-[#F5B82E] hover:text-[#07090D] text-xs font-mono uppercase tracking-wider font-semibold transition-all"
                    >
                      <span>Shop Live Winter Drop</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 03. FOUR WINTER LINES (HAIRLINE MATRIX) ──────────── */}
      <section id="lines" className="py-24 sm:py-32 border-b border-white/[0.06] scroll-mt-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="02 / The Winter Drop"
              title="Four focused winter lines."
              description="Curated small-batch apparel designed to layer cleanly through cold winter days and nights."
              className="mb-16"
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="grid grid-cols-1 sm:grid-cols-2 border border-white/[0.08] rounded-3xl overflow-hidden bg-[#0B0F17]/50 divide-y sm:divide-y-0 divide-white/[0.08]">
              {WINTER_LINES.map((line) => (
                <div
                  key={line.number}
                  className="p-8 sm:p-10 border-white/[0.08] sm:border-b sm:odd:border-r sm:[&:nth-child(n+3)]:border-b-0 hover:bg-white/[0.02] transition-colors"
                >
                  <span className="text-xs font-mono text-[#F5B82E] block mb-4">
                    {line.number}
                  </span>
                  <h3 className="font-display font-semibold text-[#F8FAFC] text-2xl mb-2.5 tracking-tight">
                    {line.title}
                  </h3>
                  <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed">
                    {line.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── 04. STOREFRONT CRAFTSMANSHIP ─────────────────────── */}
      <section className="py-24 sm:py-32 bg-[#090C12] border-b border-white/[0.06]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="03 / Digital Commerce Craft"
              title="Built for trust from first look to doorstep."
              description="Every storefront detail—from real fabric close-ups to 3D browsing and clear local checkout—removes guesswork for buyers."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {CRAFT_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <GlassCard key={pillar.title} delay={i * 0.06} className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F5B82E]/10 border border-[#F5B82E]/25 flex items-center justify-center text-[#F5B82E] shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-xl text-[#F8FAFC] mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#94A3B8] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-10 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex items-start sm:items-center gap-3 text-xs text-[#94A3B8]">
              <CheckCircle2 size={18} className="text-[#F5B82E] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="text-[#F8FAFC]">Direct Storefront Notice:</strong> All live stock counts, inch size charts, combo savings, and order tracking are handled directly at{' '}
                <a
                  href={SNOWVAYN_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FCD34D] hover:underline underline-offset-4"
                >
                  snowvayn.shop
                </a>
                .
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── 05. FAQ SECTION ──────────────────────────────────── */}
      <section id="faq" aria-label="Frequently Asked Questions" className="py-24 sm:py-32 border-b border-white/[0.06]">
        <Container size="md">
          <SectionHeading
            eyebrow="04 / FAQ"
            title="Frequently Asked Questions"
            description="Key details on SnowVayn’s winter apparel lines, 3D Studio rail, bilingual storefront, and Bangladesh delivery."
            className="mb-14"
          />

          <div className="rounded-3xl border border-white/[0.08] bg-[#0B0F17]/70 divide-y divide-white/[0.08] overflow-hidden">
            {SNOWVAYN_FAQS.map((faq, i) => (
              <div key={faq.question} className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="text-xs font-mono text-[#F5B82E] pt-1 shrink-0" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-lg sm:text-xl text-[#F8FAFC] mb-2.5 tracking-tight">
                      {faq.question}
                    </h3>
                    <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 06. FINAL CTA & ECOSYSTEM LINKS ──────────────────── */}
      <section className="py-24 sm:py-32 bg-[#090C12]">
        <Container size="md" className="text-center">
          <Reveal>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl text-[#F8FAFC] tracking-[-0.03em] mb-4">
              Explore the winter drop.
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Visit snowvayn.shop to browse available winter pieces, inspect real fabric photos, or walk the 3D Studio rail.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
              <a
                href={SNOWVAYN_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold tracking-wider uppercase bg-[#F5B82E] text-[#07090D] hover:bg-[#FCD34D] transition-all"
              >
                <span>Open snowvayn.shop</span>
                <ExternalLink size={16} />
              </a>
              <Button href="/products" variant="secondary" size="lg">
                <Compass size={16} />
                <span>All QORVAYN Products</span>
              </Button>
            </div>

            <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#94A3B8]">
              <Link href="/products/ryneka" className="hover:text-white transition-colors">
                RYNEKA AI Operating System →
              </Link>
              <Link href="/products/skypics" className="hover:text-white transition-colors">
                eSkypixx Visual Platform →
              </Link>
              <Link href="/products/goalwear" className="hover:text-white transition-colors">
                GoalWear Football Streetwear →
              </Link>
              <Link href="/products/orbyn" className="hover:text-white transition-colors">
                Orbyn for Couples Apart →
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
