import type { CreativeTextProps } from 'react-creative-text';

export type RealWorldCategory =
  | 'All'
  | 'Landing & Hero'
  | 'Marketing'
  | 'Media & Social'
  | 'Brand & Print'
  | 'UI & States';

export const REAL_WORLD_CATEGORIES: RealWorldCategory[] = [
  'All',
  'Landing & Hero',
  'Marketing',
  'Media & Social',
  'Brand & Print',
  'UI & States',
];

export interface RealWorldExample {
  id: string;
  title: string;
  category: Exclude<RealWorldCategory, 'All'>;
  subtitle: string;
  whySvg: string;
  filename: string;
  preferredBg?: 'dark' | 'light' | 'checker';
  text: string;
  props: Omit<CreativeTextProps, 'children'>;
  code: string;
}

export const REAL_WORLD_EXAMPLES: RealWorldExample[] = [
  {
    id: 'saas-hero',
    title: 'SaaS Product Hero',
    category: 'Landing & Hero',
    subtitle:
      'Crisp multi-line gradient headline inside a dark product landing frame.',
    whySvg:
      'Scales cleanly from mobile to 5K monitors with exact line breaks and zero CSS font-clip quirks.',
    filename: 'saas-hero-headline.tsx',
    preferredBg: 'dark',
    text: 'Ship faster.\nLook sharper.',
    props: {
      fontFamily: 'Poppins',
      fontWeight: 800,
      fontSize: 56,
      lineHeight: 1.08,
      textAlign: 'center',
      gradient: { colors: ['#ffffff', '#93c5fd', '#60a5fa'], angle: 120 },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function ProductHero() {
  return (
    <section className="rounded-2xl bg-[#0c0d12] px-8 py-14 text-center">
      <CreativeText
        fontFamily="Poppins"
        fontWeight={800}
        fontSize={56}
        lineHeight={1.08}
        gradient={{ colors: ['#ffffff', '#93c5fd', '#60a5fa'], angle: 120 }}
        strokeWidth={0}
        shadow={false}
      >
        {'Ship faster.\\nLook sharper.'}
      </CreativeText>
      <p className="mt-4 text-sm text-slate-400">
        Zero-config deployment pipeline for modern frontend teams.
      </p>
    </section>
  );
}`,
  },
  {
    id: 'keynote-launch',
    title: 'Product Launch Keynote',
    category: 'Landing & Hero',
    subtitle:
      'Apple-inspired hardware reveal card using metallic gradient typography.',
    whySvg:
      'Combines subtle vertical metallic stops and soft ambient sheen without loading heavy hero PNGs.',
    filename: 'keynote-card.tsx',
    preferredBg: 'dark',
    text: 'Studio Pro',
    props: {
      fontFamily: 'Playfair Display',
      fontWeight: 700,
      fontStyle: 'italic',
      fontSize: 66,
      gradient: {
        colors: ['#f8fafc', '#cbd5e1', '#94a3b8'],
        direction: 'vertical',
      },
      strokeWidth: 0,
      shadow: {
        offsetX: 0,
        offsetY: 10,
        blur: 24,
        color: '#000000',
        opacity: 0.5,
      },
      animation: 'shimmer',
      animationDuration: 3.5,
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function LaunchCard() {
  return (
    <div className="rounded-2xl bg-[#09090b] p-10 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
        Introducing
      </p>
      <CreativeText
        fontFamily="Playfair Display"
        fontWeight={700}
        fontStyle="italic"
        fontSize={66}
        gradient={{ colors: ['#f8fafc', '#cbd5e1', '#94a3b8'], direction: 'vertical' }}
        strokeWidth={0}
        shadow={{ offsetX: 0, offsetY: 10, blur: 24, color: '#000000', opacity: 0.5 }}
        animation="shimmer"
      >
        Studio Pro
      </CreativeText>
    </div>
  );
}`,
  },
  {
    id: 'changelog-release',
    title: "What's New Release Sheet",
    category: 'Landing & Hero',
    subtitle:
      'macOS-native release announcement modal showcasing a crisp gradient version numeral.',
    whySvg:
      'Renders display-grade release numbers at exact proportions inside frosted App Store or desktop update dialogs.',
    filename: 'whats-new-sheet.tsx',
    preferredBg: 'light',
    text: 'Version 3.0',
    props: {
      fontFamily: 'Poppins',
      fontWeight: 800,
      fontSize: 54,
      letterSpacing: '-1.5px',
      gradient: { colors: ['#0071e3', '#5e5ce6', '#bf5af2'], angle: 110 },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function WhatsNewSheet() {
  return (
    <div className="rounded-2xl border bg-white p-8 text-center shadow-xl">
      <p className="text-xs font-medium uppercase tracking-widest text-blue-600">
        Software Update
      </p>
      <CreativeText
        fontFamily="Poppins"
        fontWeight={800}
        fontSize={54}
        letterSpacing="-1.5px"
        gradient={{ colors: ['#0071e3', '#5e5ce6', '#bf5af2'], angle: 110 }}
        strokeWidth={0}
        shadow={false}
      >
        Version 3.0
      </CreativeText>
      <p className="mt-2 text-sm text-zinc-500">
        Faster rendering, native dark mode, and instant SVG exports.
      </p>
    </div>
  );
}`,
  },
  {
    id: 'og-share-card',
    title: 'Open Graph Share Card',
    category: 'Media & Social',
    subtitle:
      'Dynamic blog & docs link-preview card ready for SVG or 2× PNG export.',
    whySvg:
      'Generate consistent social banners client-side with downloadCreativeTextPng() or serializeSvg().',
    filename: 'og-card.tsx',
    preferredBg: 'dark',
    text: 'Zero-Runtime\nCSS Systems',
    props: {
      fontFamily: 'Poppins',
      fontWeight: 800,
      fontSize: 52,
      lineHeight: 1.12,
      textAlign: 'left',
      gradient: { colors: ['#38bdf8', '#818cf8', '#c084fc'], angle: 110 },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { useRef } from 'react';
import { CreativeText, downloadCreativeTextPng } from 'react-creative-text';

export function ShareCard({ title }: { title: string }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="aspect-[1200/630] rounded-xl bg-slate-950 p-8">
      <span className="text-xs font-medium text-sky-400">Engineering Blog</span>
      <CreativeText
        ref={ref}
        fontFamily="Poppins"
        fontWeight={800}
        fontSize={52}
        lineHeight={1.12}
        textAlign="left"
        gradient={{ colors: ['#38bdf8', '#818cf8', '#c084fc'], angle: 110 }}
        strokeWidth={0}
        shadow={false}
      >
        {title}
      </CreativeText>
      <button onClick={() => downloadCreativeTextPng(ref.current, { scale: 2 })}>
        Export PNG
      </button>
    </div>
  );
}`,
  },
  {
    id: 'youtube-thumbnail',
    title: 'Video Thumbnail Overlay',
    category: 'Media & Social',
    subtitle:
      'High-contrast outlined title designed for crisp readability over busy footage.',
    whySvg:
      'SVG paintOrder="stroke fill" renders razor-sharp outer strokes that CSS text-stroke cuts inward.',
    filename: 'thumbnail-title.tsx',
    preferredBg: 'dark',
    text: 'ZERO TO\nSHIPPED',
    props: {
      fontFamily: 'Anton',
      fontSize: 70,
      lineHeight: 1.02,
      textAlign: 'left',
      color: '#fde047',
      strokeColor: '#09090b',
      strokeWidth: 10,
      shadow: {
        offsetX: 5,
        offsetY: 6,
        blur: 0,
        color: '#09090b',
        opacity: 0.95,
      },
      rotation: -2,
      skew: { x: -4, y: 0 },
      animation: 'none',
    },
    code: `import { CreativeText } from 'react-creative-text';

export function ThumbnailOverlay() {
  return (
    <CreativeText
      fontFamily="Anton"
      fontSize={70}
      lineHeight={1.02}
      textAlign="left"
      color="#fde047"
      strokeColor="#09090b"
      strokeWidth={10}
      shadow={{ offsetX: 5, offsetY: 6, blur: 0, color: '#09090b', opacity: 0.95 }}
      rotation={-2}
      skew={{ x: -4, y: 0 }}
    >
      {'ZERO TO\\nSHIPPED'}
    </CreativeText>
  );
}`,
  },
  {
    id: 'podcast-cover',
    title: 'Podcast / Album Cover',
    category: 'Media & Social',
    subtitle:
      'Atmospheric audio card pairing dual-layer neon glow with live track UI.',
    whySvg:
      'Layered feDropShadow blur filters create true multi-radius bloom without clipping the card frame.',
    filename: 'podcast-cover.tsx',
    preferredBg: 'dark',
    text: 'MIDNIGHT\nSYNTH',
    props: {
      fontFamily: 'Righteous',
      fontSize: 54,
      lineHeight: 1.08,
      textAlign: 'center',
      color: '#ecfeff',
      strokeColor: '#06b6d4',
      strokeWidth: 2,
      shadow: [
        { offsetX: 0, offsetY: 0, blur: 6, color: '#22d3ee', opacity: 0.95 },
        { offsetX: 0, offsetY: 0, blur: 18, color: '#a855f7', opacity: 0.7 },
      ],
      animation: 'glow',
      animationDuration: 2.8,
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function PodcastCover() {
  return (
    <CreativeText
      fontFamily="Righteous"
      fontSize={54}
      lineHeight={1.08}
      color="#ecfeff"
      strokeColor="#06b6d4"
      strokeWidth={2}
      animation="glow"
      animationDuration={2.8}
      shadow={[
        { offsetX: 0, offsetY: 0, blur: 6, color: '#22d3ee', opacity: 0.95 },
        { offsetX: 0, offsetY: 0, blur: 18, color: '#a855f7', opacity: 0.7 },
      ]}
    >
      {'MIDNIGHT\\nSYNTH'}
    </CreativeText>
  );
}`,
  },
  {
    id: 'social-quote',
    title: 'Editorial Social Quote',
    category: 'Media & Social',
    subtitle:
      'High-impact serif pull-quote poster tailored for carousels and announcements.',
    whySvg:
      'Preserves optical serif proportions across Instagram, LinkedIn, and desktop embeds with instant PNG export.',
    filename: 'social-quote-card.tsx',
    preferredBg: 'dark',
    text: 'Details are\nthe product.',
    props: {
      fontFamily: 'Playfair Display',
      fontWeight: 700,
      fontStyle: 'italic',
      fontSize: 54,
      lineHeight: 1.12,
      textAlign: 'left',
      gradient: { colors: ['#fef3c7', '#fbbf24', '#f59e0b'], angle: 120 },
      strokeWidth: 0,
      shadow: {
        offsetX: 0,
        offsetY: 8,
        blur: 18,
        color: '#000000',
        opacity: 0.38,
      },
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function SocialQuoteCard() {
  return (
    <figure className="rounded-2xl bg-[#101815] p-8 text-left">
      <CreativeText
        fontFamily="Playfair Display"
        fontWeight={700}
        fontStyle="italic"
        fontSize={54}
        lineHeight={1.12}
        textAlign="left"
        gradient={{ colors: ['#fef3c7', '#fbbf24', '#f59e0b'], angle: 120 }}
        strokeWidth={0}
        shadow={{ offsetX: 0, offsetY: 8, blur: 18, color: '#000000', opacity: 0.38 }}
      >
        {'Details are\\nthe product.'}
      </CreativeText>
      <figcaption className="mt-4 text-xs uppercase tracking-widest text-emerald-300/80">
        Design Craft · Issue 04
      </figcaption>
    </figure>
  );
}`,
  },
  {
    id: 'conf-ticket',
    title: 'Conference Pass & Ticket',
    category: 'Marketing',
    subtitle:
      'Layered 3D extrusion emblem inside a realistic perforated event pass.',
    whySvg:
      'Stacked ShadowConfig[] filters produce clean hard 3D steps and expand the viewBox automatically.',
    filename: 'event-ticket.tsx',
    preferredBg: 'dark',
    text: "DEVCONF '27",
    props: {
      fontFamily: 'Anton',
      fontSize: 56,
      color: '#f8fafc',
      strokeColor: '#0f172a',
      strokeWidth: 2,
      rotation: -3,
      skew: { x: -5, y: 0 },
      shadow: [
        { offsetX: 2, offsetY: 2, blur: 0, color: '#3b82f6', opacity: 1 },
        { offsetX: 4, offsetY: 4, blur: 0, color: '#2563eb', opacity: 0.95 },
        { offsetX: 6, offsetY: 6, blur: 0, color: '#1d4ed8', opacity: 0.9 },
      ],
      animation: 'none',
    },
    code: `import { CreativeText } from 'react-creative-text';

export function EventTicket() {
  return (
    <CreativeText
      fontFamily="Anton"
      fontSize={56}
      color="#f8fafc"
      strokeColor="#0f172a"
      strokeWidth={2}
      rotation={-3}
      skew={{ x: -5, y: 0 }}
      shadow={[
        { offsetX: 2, offsetY: 2, blur: 0, color: '#3b82f6', opacity: 1 },
        { offsetX: 4, offsetY: 4, blur: 0, color: '#2563eb', opacity: 0.95 },
        { offsetX: 6, offsetY: 6, blur: 0, color: '#1d4ed8', opacity: 0.9 },
      ]}
    >
      {"DEVCONF '27"}
    </CreativeText>
  );
}`,
  },
  {
    id: 'promo-banner',
    title: 'Retail Promo Banner',
    category: 'Marketing',
    subtitle:
      'Seasonal storefront hero card with bold animated warm gradient text.',
    whySvg:
      'Draws attention gently via animated gradientTransform while honoring prefers-reduced-motion.',
    filename: 'promo-banner.tsx',
    preferredBg: 'dark',
    text: 'SUMMER\nDROP 27',
    props: {
      fontFamily: 'Bungee',
      fontSize: 54,
      lineHeight: 1.08,
      textAlign: 'left',
      gradient: {
        colors: ['#fb923c', '#f43f5e', '#fbbf24'],
        angle: 115,
        animated: true,
      },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function PromoBanner() {
  return (
    <CreativeText
      fontFamily="Bungee"
      fontSize={54}
      lineHeight={1.08}
      textAlign="left"
      gradient={{
        colors: ['#fb923c', '#f43f5e', '#fbbf24'],
        angle: 115,
        animated: true,
      }}
      strokeWidth={0}
      shadow={false}
    >
      {'SUMMER\\nDROP 27'}
    </CreativeText>
  );
}`,
  },
  {
    id: 'pricing-badge',
    title: 'Pro Tier Pricing Spotlight',
    category: 'Marketing',
    subtitle:
      'Highlighted subscription card pairing a bold gradient price mark with crisp plan perks.',
    whySvg:
      'Ensures tabular-like focal emphasis for pricing tiers without juggling brittle gradient-clip spans.',
    filename: 'pricing-pro-card.tsx',
    preferredBg: 'dark',
    text: 'PRO $29',
    props: {
      fontFamily: 'Poppins',
      fontWeight: 900,
      fontSize: 68,
      letterSpacing: '-1.5px',
      gradient: { colors: ['#60a5fa', '#a78bfa', '#f472b6'], angle: 95 },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function ProPricingCard() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d1018] p-7">
      <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
        Most Popular
      </span>
      <CreativeText
        fontFamily="Poppins"
        fontWeight={900}
        fontSize={58}
        letterSpacing="-1.5px"
        textAlign="left"
        gradient={{ colors: ['#60a5fa', '#a78bfa', '#f472b6'], angle: 95 }}
        strokeWidth={0}
        shadow={false}
      >
        PRO $29
      </CreativeText>
      <p className="mt-1 text-xs text-slate-400">
        Per seat / month · Unlimited vector exports
      </p>
    </div>
  );
}`,
  },
  {
    id: 'brand-wordmark',
    title: 'Exportable Brand Wordmark',
    category: 'Brand & Print',
    subtitle:
      'Minimal transparent vector logo ready for instant SVG copy or download.',
    whySvg:
      'Ref helpers export crisp standalone .svg files with accurate viewBox bounds and transparent background.',
    filename: 'brand-wordmark.tsx',
    preferredBg: 'checker',
    text: 'KINETIC.',
    props: {
      fontFamily: 'Poppins',
      fontWeight: 900,
      fontSize: 64,
      letterSpacing: '-2px',
      gradient: { colors: ['#0f172a', '#0071e3'], angle: 90 },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { useRef } from 'react';
import { CreativeText, downloadCreativeTextSvg } from 'react-creative-text';

export function WordmarkExporter() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <>
      <CreativeText
        ref={ref}
        fontFamily="Poppins"
        fontWeight={900}
        fontSize={64}
        letterSpacing="-2px"
        gradient={{ colors: ['#0f172a', '#0071e3'], angle: 90 }}
        strokeWidth={0}
        shadow={false}
      >
        KINETIC.
      </CreativeText>
      <button onClick={() => downloadCreativeTextSvg(ref.current, 'kinetic-logo.svg')}>
        Download SVG
      </button>
    </>
  );
}`,
  },
  {
    id: 'certificate-award',
    title: 'Award Certificate Header',
    category: 'Brand & Print',
    subtitle:
      'Formal italic serif typography framed inside a crisp light print layout.',
    whySvg:
      'Vector print output remains razor-sharp in PDFs, print dialogs, and high-DPI retina displays.',
    filename: 'certificate-header.tsx',
    preferredBg: 'light',
    text: 'Certificate\nof Excellence',
    props: {
      fontFamily: 'Playfair Display',
      fontWeight: 700,
      fontStyle: 'italic',
      fontSize: 48,
      lineHeight: 1.15,
      textAlign: 'center',
      gradient: {
        colors: ['#92400e', '#d97706', '#b45309'],
        direction: 'horizontal',
      },
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function CertificateHeader() {
  return (
    <CreativeText
      fontFamily="Playfair Display"
      fontWeight={700}
      fontStyle="italic"
      fontSize={48}
      lineHeight={1.15}
      gradient={{ colors: ['#92400e', '#d97706', '#b45309'], direction: 'horizontal' }}
      strokeWidth={0}
      shadow={false}
    >
      {'Certificate\\nof Excellence'}
    </CreativeText>
  );
}`,
  },
  {
    id: 'magazine-masthead',
    title: 'Magazine Cover Masthead',
    category: 'Brand & Print',
    subtitle:
      'High-fashion editorial nameplate with tight letter tracking on warm paper.',
    whySvg:
      'Edge-to-edge vector scaling keeps hairline serif stems identical across phones, tablets, and print.',
    filename: 'magazine-masthead.tsx',
    preferredBg: 'light',
    text: 'ATELIER',
    props: {
      fontFamily: 'Playfair Display',
      fontWeight: 800,
      fontSize: 68,
      letterSpacing: '6px',
      color: '#18181b',
      strokeWidth: 0,
      shadow: false,
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function MagazineMasthead() {
  return (
    <header className="border-b border-zinc-300 bg-[#f9f6f1] px-8 py-6 text-center">
      <CreativeText
        fontFamily="Playfair Display"
        fontWeight={800}
        fontSize={68}
        letterSpacing="6px"
        color="#18181b"
        strokeWidth={0}
        shadow={false}
      >
        ATELIER
      </CreativeText>
      <p className="mt-1 text-[10px] uppercase tracking-[0.35em] text-zinc-500">
        Architecture · Type · Objects · Vol. XII
      </p>
    </header>
  );
}`,
  },
  {
    id: 'error-404',
    title: '404 Status Illustration',
    category: 'UI & States',
    subtitle:
      'Lightweight vector numeral for empty states, maintenance, and error pages.',
    whySvg:
      'Replaces bulky SVG illustration assets with a single accessible, theme-aware component.',
    filename: 'not-found.tsx',
    preferredBg: 'light',
    text: '404',
    props: {
      fontFamily: 'Bungee',
      fontSize: 96,
      gradient: { type: 'radial', colors: ['#38bdf8', '#6366f1', '#1e1b4b'] },
      strokeColor: '#312e81',
      strokeWidth: 2,
      shadow: {
        offsetX: 0,
        offsetY: 8,
        blur: 12,
        color: '#6366f1',
        opacity: 0.35,
      },
      animation: 'float',
      animationDuration: 3.4,
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <CreativeText
        fontFamily="Bungee"
        fontSize={96}
        gradient={{ type: 'radial', colors: ['#38bdf8', '#6366f1', '#1e1b4b'] }}
        strokeColor="#312e81"
        strokeWidth={2}
        shadow={{ offsetX: 0, offsetY: 12, blur: 20, color: '#6366f1', opacity: 0.35 }}
        animation="float"
      >
        404
      </CreativeText>
      <p className="mt-2 text-sm text-muted-foreground">
        The page you requested could not be found.
      </p>
    </div>
  );
}`,
  },
  {
    id: 'dashboard-kpi',
    title: 'Milestone KPI Card',
    category: 'UI & States',
    subtitle:
      'Celebratory revenue or growth metric callout inside a sleek analytics widget.',
    whySvg:
      'Turns key numbers into unmistakable hero focal points with subtle emerald gradient glow.',
    filename: 'milestone-kpi.tsx',
    preferredBg: 'dark',
    text: '$1.4M',
    props: {
      fontFamily: 'Orbitron',
      fontWeight: 700,
      fontSize: 78,
      gradient: { colors: ['#6ee7b7', '#10b981', '#0ea5e9'], angle: 110 },
      strokeWidth: 0,
      shadow: {
        offsetX: 0,
        offsetY: 6,
        blur: 14,
        color: '#10b981',
        opacity: 0.35,
      },
      animation: 'none',
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function MilestoneKpiCard() {
  return (
    <div className="rounded-2xl border border-emerald-500/20 bg-[#07120e] p-7">
      <p className="text-xs font-medium text-emerald-300/80">
        Annual Recurring Revenue
      </p>
      <CreativeText
        fontFamily="Orbitron"
        fontWeight={700}
        fontSize={64}
        textAlign="left"
        gradient={{ colors: ['#6ee7b7', '#10b981', '#0ea5e9'], angle: 110 }}
        strokeWidth={0}
        shadow={{ offsetX: 0, offsetY: 6, blur: 18, color: '#10b981', opacity: 0.35 }}
      >
        $1.4M
      </CreativeText>
      <p className="mt-1 text-xs text-slate-400">+42.8% YoY · Q4 Milestone Hit</p>
    </div>
  );
}`,
  },
  {
    id: 'onboarding-welcome',
    title: 'macOS Welcome Splash',
    category: 'UI & States',
    subtitle:
      'Signature cursive greeting inspired by macOS Setup Assistant onboarding screens.',
    whySvg:
      'Animated cursive gradients feel fluid and tactile at every screen size with automatic reduced-motion fallback.',
    filename: 'onboarding-welcome.tsx',
    preferredBg: 'light',
    text: 'hello.',
    props: {
      fontFamily: 'Pacifico',
      fontSize: 88,
      gradient: {
        colors: ['#0055b3', '#6d28d9', '#be185d'],
        angle: 115,
        animated: true,
      },
      strokeWidth: 0,
      shadow: false,
      animation: 'fade',
      animationDuration: 1.4,
      rotation: 0,
      skew: { x: 0, y: 0 },
    },
    code: `import { CreativeText } from 'react-creative-text';

export function OnboardingWelcome() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-white py-12 text-center shadow-sm">
      <CreativeText
        fontFamily="Pacifico"
        fontSize={88}
        gradient={{
          colors: ['#0055b3', '#6d28d9', '#be185d'],
          angle: 115,
          animated: true,
        }}
        strokeWidth={0}
        shadow={false}
        animation="fade"
      >
        hello.
      </CreativeText>
      <p className="mt-3 text-sm text-zinc-500">
        Your workspace is ready. Let&apos;s customize your setup.
      </p>
    </div>
  );
}`,
  },
];
