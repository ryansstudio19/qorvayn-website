import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { pageMetadata } from '@/lib/metadata';
import { PAGE_SEO } from '@/data/seo';
import {
  BreadcrumbListJsonLd,
  SoftwareApplicationJsonLd,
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
  Heart,
  Camera,
  Sparkles,
  Lock,
  Clock,
  Moon,
  Mic,
  Image as ImageIcon,
  Mail,
  Compass,
  CalendarHeart,
  Music,
  ShieldCheck,
  Smartphone,
  Activity,
  CheckCircle2,
} from 'lucide-react';

export const metadata: Metadata = pageMetadata(PAGE_SEO.orbyn);

const ORBYN_BETA_URL = 'https://orbyn-drab.vercel.app';

const SANCTUARY_ROOMS = [
  {
    icon: Moon,
    tag: 'Room 01 · Sanctuary',
    title: 'Home Room & Same-Moon Card',
    desc: 'Displays both partners’ local times and physical distance, tonight’s shared moon phase, mood/energy/sleep check-ins, quick pings, and anniversary & reunion countdowns.',
  },
  {
    icon: Sparkles,
    tag: 'Room 02 · Daily Ritual',
    title: 'Daily Question & Reveal',
    desc: 'One of 150+ thoughtful questions each day. Your answer remains sealed until your partner answers too, building a gentle daily connection across time zones.',
  },
  {
    icon: Activity,
    tag: 'Room 03 · Live',
    title: 'Presence, Touch Pad & Heartbeat',
    desc: 'See which room your partner is currently in. A touch on your pad appears live on their screen, or send a real-time heartbeat—ephemeral and never stored.',
  },
  {
    icon: Camera,
    tag: 'Room 04 · Signature Feature',
    title: 'Live Side-by-Side Photobooth',
    desc: 'On-device AI background cut-out places both partners side by side inside one shared scene with a synced countdown, 26 filters, 16 effects, and a custom photo strip designer.',
  },
  {
    icon: Mic,
    tag: 'Room 05 · Whispers',
    title: 'Private Voice Notes',
    desc: 'Record and leave warm voice notes for your partner to wake up to when you live hours apart across different sleep schedules.',
  },
  {
    icon: ImageIcon,
    tag: 'Room 06 · Memories',
    title: 'Shared Private Album',
    desc: 'A dedicated photo and video vault for the two of you, stored in private cloud storage and accessed only via short-lived encrypted links.',
  },
  {
    icon: Mail,
    tag: 'Room 07 · Love Notes',
    title: 'Notes & Time-Sealed Letters',
    desc: 'Write everyday notes or compose sealed letters locked until a future date you choose—such as an anniversary, birthday, or reunion day.',
  },
  {
    icon: CalendarHeart,
    tag: 'Room 08 · Date Lounge',
    title: 'Date Plans & AI Date Planner',
    desc: 'Plan virtual or reunion dates together, with optional AI suggestions tailored to both of your cities, local times, mood, duration, and budget.',
  },
  {
    icon: Music,
    tag: 'Room 09 · Roadmap & Songs',
    title: 'Shared Bucket List & Playlist',
    desc: 'Keep a shared bucket list of future milestones and curate a joint soundtrack from YouTube, Spotify, Apple Music, or SoundCloud.',
  },
];

const PAIRING_FLOW = [
  {
    step: '01',
    title: 'Sign Up',
    desc: 'Create an account via email, magic link, or Google with breach-checked password security.',
  },
  {
    step: '02',
    title: 'Set Up the Space',
    desc: 'Enter both names, both cities, and your relationship story to initialize your private two-person space.',
  },
  {
    step: '03',
    title: 'Share Invite Link',
    desc: 'Send a single-use invite link to your partner that works once and automatically expires after 14 days.',
  },
  {
    step: '04',
    title: 'Partner Joins',
    desc: 'Both partners land inside their shared Sanctuary—locked exclusively to the two of you.',
  },
];

const PHOTOBOOTH_FLOW = [
  {
    step: '01',
    title: 'Open the Booth',
    desc: 'Peer-to-peer live camera streams bring both partners together in real time.',
  },
  {
    step: '02',
    title: 'Pick the Look',
    desc: 'Choose a shared scene (Cosy, Romantic, Night, Travel, Dreamy, Moving video, or your own photo) plus 26 filters & 16 synced effects.',
  },
  {
    step: '03',
    title: 'Shoot Together',
    desc: 'On-device cut-out places both of you side by side in the same scene as a synced countdown captures each frame.',
  },
  {
    step: '04',
    title: 'Design & Save Strip',
    desc: 'Customize your finished photo strip and download or share it—while raw booth frames are never stored.',
  },
];

const PRIVACY_PILLARS = [
  {
    icon: Lock,
    title: 'Strictly Two People Per Space',
    desc: 'Every Orbyn space holds exactly two adults (18+). Row-level security policies verify membership on every single read and write.',
  },
  {
    icon: Smartphone,
    title: 'On-Device Background Cut-Out',
    desc: 'Photobooth background removal runs locally on each phone using MediaPipe—raw camera frames are never sent to an external server for cut-out.',
  },
  {
    icon: ShieldCheck,
    title: 'Ephemeral Live Moments',
    desc: 'Touches, heartbeats, and room presence pass directly between screens and are never stored. Live booth video is peer-to-peer and never recorded.',
  },
  {
    icon: Clock,
    title: 'Zero Ad Trackers or AI Training',
    desc: 'No public feeds, no streak guilt, no ad trackers, no selling personal data, and zero AI training on your private relationship content.',
  },
];

const ORBYN_FAQS: FaqItem[] = [
  {
    question: 'What is Orbyn and where can I try it?',
    answer:
      'Orbyn is a private shared digital space built by QORVAYN for two people in a relationship who live apart. The web app is currently available in free live beta at orbyn-drab.vercel.app and can be installed directly to your phone or computer home screen.',
  },
  {
    question: 'How does the Orbyn Live Photobooth work when a couple is in two different cities?',
    answer:
      'When both partners open the Photobooth, on-device background removal cuts each partner out of their own room directly on their phone and places both people side by side inside one shared scene—such as Cosy, Romantic, Night, Travel, Dreamy, or a custom photo—complete with a synced countdown, 26 filters, 16 effects, and a photo strip designer.',
  },
  {
    question: 'How does Orbyn protect a couple’s privacy?',
    answer:
      'Each Orbyn space is locked to exactly two members with database row-level security. Invite links work only once and expire after 14 days. Photos, videos, and voice notes are kept in private storage accessed only via short-lived links, live booth video goes peer-to-peer without being recorded, and Orbyn never sells data or trains AI on private content.',
  },
  {
    question: 'How does Orbyn help couples across different time zones?',
    answer:
      'Orbyn always displays both partners’ local times, weather/moon context, and distance in the Sanctuary home room. Asynchronous features like the Daily Question, Whispers voice notes, Love Notes, and sealed letters wait gently for your partner to wake up without demanding an instant reply or creating streak guilt.',
  },
  {
    question: 'Is Orbyn free to use?',
    answer:
      'Yes, Orbyn is free to use in live beta, covering all core rooms including Sanctuary, Whispers, Memories, Love Notes, Roadmap, Date Lounge, Daily Questions, Live Presence, and Photobooth photo strips. An optional Orbyn Plus tier for couples is planned for public launch.',
  },
];

export default function OrbynPage() {
  return (
    <div className="relative min-h-screen bg-[#07090D] text-[#CBD5E1] selection:bg-[#F43F5E]/30 selection:text-[#FFFFFF] overflow-hidden">
      <BreadcrumbListJsonLd
        items={[
          { name: 'Products', path: '/products' },
          { name: 'Orbyn', path: '/products/orbyn' },
        ]}
      />
      <SoftwareApplicationJsonLd
        name="Orbyn"
        path="/products/orbyn"
        applicationCategory="LifestyleApplication"
        description={PAGE_SEO.orbyn.description}
      />
      <FaqPageJsonLd items={ORBYN_FAQS} />

      {/* ── 01. HERO SECTION ─────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 border-b border-white/[0.08]">
        <ShaderBackground preset="aurora" intensity={0.45} className="opacity-35" />
        <ProductScene variant="orbyn" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,63,94,0.12)_0%,rgba(7,9,13,0.95)_75%)] pointer-events-none" />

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

          {/* Official Orbyn Emblem Badge */}
          <Reveal delay={0.04}>
            <div className="flex flex-col items-center justify-center mb-7">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl overflow-hidden border border-[#F43F5E]/30 shadow-[0_0_40px_rgba(244,63,94,0.28)] mb-5 bg-[#3B0A14]">
                <Image
                  src="/orbyn-logo.jpg"
                  alt="Orbyn official logo"
                  fill
                  sizes="96px"
                  priority
                  className="object-cover"
                />
              </div>
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#FB7185] text-xs font-mono uppercase tracking-[0.2em]">
                <span className="w-2 h-2 rounded-full bg-[#F43F5E] animate-pulse" />
                <span>LIVE BETA · PRIVATE COUPLE SANCTUARY</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-[1.03] mb-6">
              Orbyn
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="font-display text-xl sm:text-3xl text-[#FFE4E6] font-medium tracking-tight max-w-2xl mx-auto mb-6">
              A private shared space for two people in a relationship who live apart.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              One calm, private sanctuary per couple—with rooms for being present together across time zones, daily questions, voice notes, shared memories, and a live Photobooth that places both partners side by side in one scene.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={ORBYN_BETA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold tracking-wider uppercase bg-[#F43F5E] text-white hover:bg-[#FB7185] transition-all shadow-[0_0_30px_rgba(244,63,94,0.45)]"
              >
                <span>Open Live Beta</span>
                <ExternalLink size={16} />
              </a>
              <Button href="#sanctuary-rooms" variant="secondary" size="lg">
                <span>Explore Rooms &amp; Features</span>
                <ArrowRight size={16} />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── 02. THE PROBLEM & OPPORTUNITY ────────────────────── */}
      <section id="overview" className="py-24 sm:py-32 border-b border-white/[0.06] bg-[#090C12]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FB7185] block mb-4">
                  01 / Why Orbyn Exists
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
                  Chat apps send messages. Orbyn gives two people a place to share.
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="space-y-5 text-[#94A3B8] text-base sm:text-lg leading-relaxed">
                  <p>
                    Long-distance couples keep their relationship alive across chat threads, video calls, camera rolls, and shared notes—yet none of those feels like a quiet home the two of them actually share.
                  </p>
                  <p>
                    Time zones make the distance feel heavier: one partner is asleep while the other wants to talk, and small everyday moments get lost in scrolling chat history.
                  </p>
                  <p>
                    <strong className="text-white font-semibold">Orbyn</strong> bridges that gap by combining a private two-person sanctuary, gentle time-zone awareness, real-time touch and presence, and a live side-by-side Photobooth in one installable web app.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <GlassCard hover={false} className="p-8 sm:p-10 border-[#F43F5E]/20 bg-[#0B0F17]/90">
                  <div className="flex items-center gap-3 mb-6">
                    <Heart size={20} className="text-[#F43F5E]" />
                    <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FB7185]">
                      Product Snapshot
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.08] text-sm">
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Product</span>
                      <span className="text-white font-semibold">Orbyn</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Parent Company</span>
                      <span className="text-white font-medium">QORVAYN</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Product Lead</span>
                      <span className="text-white font-medium">Ryan Zannah</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Capacity</span>
                      <span className="text-[#FFE4E6] font-medium">Strictly 2 Adults / Space</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Platform</span>
                      <span className="text-white font-medium">Installable Web App (PWA)</span>
                    </div>
                    <div className="py-3.5 flex items-center justify-between">
                      <span className="text-[#6B7280] font-mono text-xs uppercase">Current Stage</span>
                      <span className="text-[#FB7185] font-mono text-xs uppercase font-bold">Live Beta (Free)</span>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <a
                      href={ORBYN_BETA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 text-[#FFE4E6] hover:bg-[#F43F5E] hover:text-white text-xs font-mono uppercase tracking-wider transition-all"
                    >
                      <span>Visit orbyn-drab.vercel.app</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 03. SIGNATURE FEATURE: THE LIVE PHOTOBOOTH ───────── */}
      <section className="py-24 sm:py-32 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.07)_0%,transparent_70%)] pointer-events-none" />
        <Container className="relative z-10">
          <Reveal>
            <SectionHeading
              eyebrow="02 / Signature Experience"
              title="The Live Side-by-Side Photobooth."
              description="Even when thousands of kilometers apart, Orbyn’s Photobooth cuts both partners out of their own rooms on their phones and places them side by side inside one shared scene—live."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14">
            <GlassCard delay={0.05} className="p-8 border-[#F43F5E]/20">
              <div className="w-11 h-11 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 flex items-center justify-center text-[#FB7185] mb-5">
                <Camera size={20} />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                On-Device Cut-Out in Shared Scenes
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Real-time MediaPipe segmentation runs directly on each partner&apos;s device and composites both people into one backdrop: <strong className="text-white">Cosy, Romantic, Night, Travel, Dreamy, Moving Video</strong>, or a custom photo of your own place.
              </p>
            </GlassCard>

            <GlassCard delay={0.1} className="p-8 border-[#F43F5E]/20">
              <div className="w-11 h-11 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 flex items-center justify-center text-[#FB7185] mb-5">
                <Sparkles size={20} />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                26 Filters &amp; 16 Synced Effects
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Pick from 26 optical filters and layer up to 3 atmospheric effects at once—kept in live sync across both phones before the countdown triggers.
              </p>
            </GlassCard>

            <GlassCard delay={0.15} className="p-8 border-[#F43F5E]/20">
              <div className="w-11 h-11 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 flex items-center justify-center text-[#FB7185] mb-5">
                <ImageIcon size={20} />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">
                Custom Photo Strip Designer
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Capture a multi-frame strip together with a synced countdown, style the strip frame, and save or share the keepsake while raw camera frames are automatically discarded.
              </p>
            </GlassCard>
          </div>
        </Container>
      </section>

      {/* ── 04. NINE ROOMS & FEATURES ────────────────────────── */}
      <section id="sanctuary-rooms" className="py-24 sm:py-32 bg-[#090C12] border-b border-white/[0.06] scroll-mt-20">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="03 / Inside the Space"
              title="Nine rooms built for two people."
              description="Every room in Orbyn is designed around a real moment in a long-distance relationship—from waking up hours apart to counting down to the next reunion."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {SANCTUARY_ROOMS.map((room, i) => {
              const Icon = room.icon;
              return (
                <GlassCard key={room.title} delay={i * 0.05} className="p-7 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#FB7185]">
                        {room.tag}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/25 flex items-center justify-center text-[#FB7185]">
                        <Icon size={18} />
                      </div>
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">
                      {room.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {room.desc}
                    </p>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── 05. CORE USER FLOWS (PAIRING & PHOTOBOOTH) ──────── */}
      <section className="py-24 sm:py-32 border-b border-white/[0.06]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="04 / How Orbyn Works"
              title="Simple pairing once. Shared moments every day."
              description="One partner sets up the space and invites the other with a single link; once both partners join, every room unlocks."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Pairing Flow */}
            <Reveal delay={0.06}>
              <div className="rounded-3xl p-8 sm:p-10 bg-[#0B0F17] border border-white/10 h-full">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FB7185] block mb-2">
                  Flow A · Once Per Couple
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-8">
                  4-Step Private Pairing
                </h3>
                <div className="space-y-6">
                  {PAIRING_FLOW.map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <span className="w-9 h-9 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 text-[#FB7185] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="font-display font-bold text-white text-base mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#94A3B8] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Photobooth Flow */}
            <Reveal delay={0.12}>
              <div className="rounded-3xl p-8 sm:p-10 bg-[#0B0F17] border border-white/10 h-full">
                <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FB7185] block mb-2">
                  Flow B · Any Time Both Are Online
                </span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-8">
                  4-Step Live Photobooth
                </h3>
                <div className="space-y-6">
                  {PHOTOBOOTH_FLOW.map((item) => (
                    <div key={item.step} className="flex items-start gap-4">
                      <span className="w-9 h-9 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 text-[#FB7185] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="font-display font-bold text-white text-base mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-[#94A3B8] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 06. PRIVACY & SECURITY ARCHITECTURE ──────────────── */}
      <section className="py-24 sm:py-32 bg-[#090C12] border-b border-white/[0.06]">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="05 / Privacy by Design"
              title="Built for two people—and nobody else."
              description="Every architectural layer in Orbyn is engineered so a couple’s conversations, photos, and live moments stay strictly between the two of them."
              className="mb-16"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {PRIVACY_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <GlassCard key={pillar.title} delay={i * 0.06} className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#F43F5E]/15 border border-[#F43F5E]/30 flex items-center justify-center text-[#FB7185] shrink-0">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-xl text-white mb-2">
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
            <div className="mt-10 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-[#F43F5E] shrink-0" />
                <span>
                  <strong className="text-white">Current Stage Transparency:</strong> Orbyn is live in free beta at{' '}
                  <a
                    href={ORBYN_BETA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FB7185] hover:underline underline-offset-4"
                  >
                    orbyn-drab.vercel.app
                  </a>{' '}
                  as an installable web app (PWA), with two-phone real-world couple testing underway ahead of public launch and Orbyn Plus.
                </span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── 07. FAQ SECTION ──────────────────────────────────── */}
      <section className="py-24 sm:py-32 border-b border-white/[0.06]">
        <Container size="md">
          <Reveal>
            <SectionHeading
              eyebrow="06 / Questions & Answers"
              title="Common questions about Orbyn."
              description="Key details on Orbyn’s private couple sanctuary, Live Photobooth, privacy architecture, and live beta access."
              className="mb-14"
            />
          </Reveal>

          <div className="space-y-4">
            {ORBYN_FAQS.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 0.05}>
                <div className="rounded-2xl p-6 sm:p-8 bg-[#0B0F17] border border-white/[0.08]">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 08. FINAL CTA & ECOSYSTEM LINKS ──────────────────── */}
      <section className="py-24 sm:py-32 bg-[#090C12]">
        <Container size="md" className="text-center">
          <Reveal>
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#F43F5E]/30 mx-auto mb-6 relative">
              <Image src="/orbyn-logo.jpg" alt="Orbyn" fill sizes="64px" className="object-cover" />
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
              Share one place, even when apart.
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Try Orbyn in live beta or explore the rest of the human-centered digital ecosystem being built at QORVAYN.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
              <a
                href={ORBYN_BETA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-semibold tracking-wider uppercase bg-[#F43F5E] text-white hover:bg-[#FB7185] transition-all shadow-[0_0_30px_rgba(244,63,94,0.45)]"
              >
                <span>Launch Orbyn Live Beta</span>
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
              <Link href="/products/snowvayn" className="hover:text-white transition-colors">
                SnowVayn Winter Apparel →
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
