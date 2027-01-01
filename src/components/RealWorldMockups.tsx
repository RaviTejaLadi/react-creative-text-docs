import React from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Play,
  QrCode,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Avatar, AvatarFallback, Badge } from 'kalki-ui';
import { CreativeText } from 'react-creative-text';
import type { RealWorldExample } from '@/constants/real-world-examples';

interface MockupProps {
  example: RealWorldExample;
  creativeRef?: React.RefObject<HTMLDivElement>;
}

const WindowDots = () => (
  <div className="flex items-center gap-1.5" aria-hidden="true">
    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
  </div>
);

export const RealWorldMockup: React.FC<MockupProps> = ({
  example,
  creativeRef,
}) => {
  switch (example.id) {
    case 'saas-hero':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden text-white"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(10,132,255,0.22), transparent 55%), linear-gradient(180deg, #0b0d14 0%, #111626 100%)',
          }}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-2">
            <WindowDots />
            <div className="hidden items-center gap-3 text-[10px] text-slate-400 sm:flex">
              <span>Product</span>
              <span>Pricing</span>
              <span>Docs</span>
            </div>
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white">
              Sign in
            </span>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-1.5 px-5 py-3 text-center">
            <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-[9.5px] font-medium text-sky-300">
              Public Beta 2.0
            </span>
            <div className="mockup-svg-fit mockup-svg-fit-center flex h-[78px] w-full shrink-0 items-center justify-center overflow-hidden sm:h-[96px]">
              <CreativeText ref={creativeRef} {...example.props} responsive>
                {example.text}
              </CreativeText>
            </div>
            <p className="relative z-10 max-w-[270px] text-[10.5px] leading-snug text-slate-400">
              Build, preview, and ship edge deployments in one workflow.
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="rounded-full bg-[#0a84ff] px-3 py-1 text-[10.5px] font-medium text-white">
                Start free
              </span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[10.5px] font-medium text-slate-200">
                Book demo
              </span>
            </div>
          </div>
        </div>
      );

    case 'keynote-launch':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center px-6 py-8 text-center text-white"
          style={{
            background:
              'radial-gradient(ellipse at 50% 35%, #27272a 0%, #09090b 75%)',
          }}
        >
          <span className="mb-1 text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-400">
            Introducing
          </span>
          <div className="mockup-svg-fit mockup-svg-fit-center flex h-[120px] w-full shrink-0 items-center justify-center overflow-hidden">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <p className="mt-1 text-xs font-medium text-zinc-400">
            Precision display engineering. Available Fall 2027.
          </p>
          <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-3 text-[10px] text-zinc-400">
            <span>6K Retina</span>
            <span>·</span>
            <span>120Hz ProMotion</span>
            <span>·</span>
            <span>1600 nits</span>
          </div>
        </div>
      );

    case 'changelog-release':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-4"
          style={{
            background:
              'linear-gradient(145deg, #eef2ff 0%, #f5f5f7 52%, #f0f9ff 100%)',
          }}
        >
          <div className="flex h-full w-full max-w-[390px] flex-col items-center justify-between rounded-xl border border-black/10 bg-white/95 px-5 py-4 text-center shadow-lg">
            <div className="flex w-full items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-[9.5px] font-semibold text-blue-600">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                Release Notes
              </span>
              <span className="font-mono text-[9.5px] text-zinc-400">
                macOS · Web
              </span>
            </div>
            <div className="mockup-svg-fit mockup-svg-fit-center flex h-[64px] w-full items-center justify-center overflow-hidden">
              <CreativeText ref={creativeRef} {...example.props} responsive>
                {example.text}
              </CreativeText>
            </div>
            <div className="grid w-full grid-cols-3 gap-1.5 text-left text-[9px] text-zinc-600">
              {[
                'Vector bounds',
                'Scoped motion',
                '2× PNG export',
              ].map((feat) => (
                <div
                  key={feat}
                  className="flex items-center justify-center gap-1 rounded-md bg-zinc-100 px-1.5 py-1"
                >
                  <Check
                    className="h-2.5 w-2.5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap font-medium">{feat}</span>
                </div>
              ))}
            </div>
            <span className="w-full rounded-lg bg-[#0071e3] py-1.5 text-[10.5px] font-semibold text-white">
              Continue
            </span>
          </div>
        </div>
      );

    case 'og-share-card':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-6 text-white"
          style={{
            background:
              'radial-gradient(circle at 85% 20%, rgba(99,102,241,0.28), transparent 48%), linear-gradient(135deg, #090d16 0%, #0f172a 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-sky-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">
              Engineering
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              1200 × 630 OG
            </span>
          </div>
          <div className="mockup-svg-fit my-auto flex h-[108px] w-full items-center justify-start py-1 sm:h-[128px]">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <div className="flex items-center gap-2">
              <Avatar size="sm" className="h-6 w-6">
                <AvatarFallback className="bg-gradient-to-br from-sky-400 to-indigo-500 text-[9px] font-bold text-white">
                  RL
                </AvatarFallback>
              </Avatar>
              <span className="text-[11px] font-medium text-slate-200">
                Ravi Teja · 6 min read
              </span>
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              kalki-ui.vercel.app
            </span>
          </div>
        </div>
      );

    case 'youtube-thumbnail':
      return (
        <div
          className="relative flex h-full w-full items-center justify-between overflow-hidden px-6 py-5 text-white"
          style={{
            background:
              'linear-gradient(125deg, #121215 0%, #1c1917 52%, #7f1d1d 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border-[18px] border-white/[0.06]"
            aria-hidden="true"
          />
          <div className="mockup-svg-fit relative z-10 flex h-[145px] w-[72%] items-center justify-start sm:h-[168px]">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 text-zinc-900 shadow-lg ring-4 ring-white/15">
            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
          </div>
          <span className="absolute bottom-3 right-3 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
            14:28
          </span>
          <span className="absolute left-5 top-3 rounded bg-red-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Episode 12
          </span>
        </div>
      );

    case 'podcast-cover':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-5 text-white"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, rgba(34,211,238,0.22), transparent 50%), radial-gradient(circle at 80% 80%, rgba(168,85,247,0.28), transparent 52%), #07080d',
          }}
        >
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span className="uppercase tracking-[0.18em] text-cyan-300">
              Original Series
            </span>
            <span className="font-mono">EP. 42</span>
          </div>
          <div className="mockup-svg-fit mockup-svg-fit-center my-auto flex h-[112px] w-full shrink-0 items-center justify-center overflow-hidden">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="space-y-1.5">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
              <div className="h-full w-3/5 rounded-full bg-cyan-400" />
            </div>
            <div className="flex items-center justify-between font-mono text-[9px] text-slate-400">
              <span>24:12</span>
              <span>Midnight Synth Radio</span>
              <span>38:40</span>
            </div>
          </div>
        </div>
      );

    case 'social-quote':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-6 text-white"
          style={{
            background:
              'radial-gradient(circle at 90% 15%, rgba(251,191,36,0.16), transparent 45%), linear-gradient(150deg, #0b1612 0%, #10201a 55%, #070e0c 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-serif text-3xl leading-none text-amber-300/70">
              “
            </span>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
              Design Craft
            </span>
          </div>
          <div className="mockup-svg-fit my-auto flex h-[108px] w-full items-center justify-start">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[10px] text-emerald-200/70">
            <span className="uppercase tracking-[0.18em]">Issue 04 · 2027</span>
            <span className="font-mono">@kalki_ui</span>
          </div>
        </div>
      );

    case 'conf-ticket':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-5"
          style={{
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          }}
        >
          <div className="flex w-full max-w-[380px] overflow-hidden rounded-xl border border-white/15 bg-[#111827] shadow-2xl">
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span className="font-semibold uppercase tracking-widest text-sky-400">
                  VIP Pass
                </span>
                <span className="font-mono">OCT 14–16</span>
              </div>
              <div className="mockup-svg-fit my-2 flex max-h-[82px] w-full items-center justify-start">
                <CreativeText ref={creativeRef} {...example.props} responsive>
                  {example.text}
                </CreativeText>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-300">
                <span>San Francisco, CA</span>
                <span className="font-mono text-slate-400">SEAT A-14</span>
              </div>
            </div>
            <div className="flex w-16 flex-col items-center justify-center gap-1 border-l border-dashed border-white/20 bg-white/[0.04] p-2 text-slate-300">
              <QrCode className="h-9 w-9 opacity-85" aria-hidden="true" />
              <span className="font-mono text-[8px] tracking-wider text-slate-400">
                #2049
              </span>
            </div>
          </div>
        </div>
      );

    case 'promo-banner':
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden p-6 text-white"
          style={{
            background:
              'linear-gradient(135deg, #1c1917 0%, #292524 65%, #441d0f 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
              <ShoppingBag className="h-3 w-3" aria-hidden="true" />
              Up to 40% off
            </span>
            <span className="text-[10px] text-stone-400">Limited Edition</span>
          </div>
          <div className="mockup-svg-fit my-auto flex max-h-[118px] w-full items-center justify-start">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-stone-300">
              Outerwear &amp; studio essentials
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-stone-900">
              Shop now
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>
      );

    case 'pricing-badge':
      return (
        <div
          className="dark flex h-full w-full items-center justify-center p-4"
          style={{
            background:
              'radial-gradient(circle at 80% 18%, rgba(167,139,250,0.22), transparent 52%), #080a10',
          }}
        >
          <div className="flex h-full w-full max-w-[380px] flex-col justify-between rounded-xl border border-white/15 bg-[#10131d]/95 p-4 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <Badge variant="primary" pill size="sm" className="text-[9.5px]">
                Most Popular
              </Badge>
              <span className="font-mono text-[10px] text-slate-400">
                billed monthly
              </span>
            </div>
            <div className="mockup-svg-fit my-0.5 flex h-[86px] w-full items-center justify-start">
              <CreativeText ref={creativeRef} {...example.props} responsive>
                {example.text}
              </CreativeText>
            </div>
            <ul className="space-y-1 text-[10px] text-slate-300">
              <li className="flex items-center gap-1.5">
                <Check
                  className="h-3 w-3 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                Unlimited embedded SVG &amp; 2× PNG exports
              </li>
              <li className="flex items-center gap-1.5">
                <Check
                  className="h-3 w-3 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                Team preset library &amp; custom Google Fonts
              </li>
            </ul>
            <span className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#0a84ff] py-1.5 text-[10.5px] font-semibold text-white">
              Upgrade to Pro
            </span>
          </div>
        </div>
      );

    case 'brand-wordmark':
      return (
        <div className="stage-checker relative flex h-full w-full flex-col items-center justify-center bg-[#f8f9fb] p-6">
          <span className="absolute left-3 top-3 rounded bg-black/[0.06] px-2 py-0.5 font-mono text-[9px] font-medium text-slate-600">
            transparent.svg
          </span>
          <div className="mockup-svg-fit mockup-svg-fit-center flex h-[100px] w-full shrink-0 items-center justify-center overflow-hidden">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <span className="mt-2 font-mono text-[10px] text-slate-500">
            Vector wordmark · infinite crispness at any DPI
          </span>
        </div>
      );

    case 'certificate-award':
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#f5f3ee] p-5 text-[#1c1917]">
          <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-[#d6c7a1] bg-[#fffdf8] px-5 py-4 text-center shadow-sm">
            <Award className="mb-1 h-5 w-5 text-amber-600" aria-hidden="true" />
            <div className="mockup-svg-fit mockup-svg-fit-center flex h-[92px] w-full shrink-0 items-center justify-center overflow-hidden">
              <CreativeText ref={creativeRef} {...example.props} responsive>
                {example.text}
              </CreativeText>
            </div>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-stone-500">
              Awarded to
            </p>
            <p className="mt-0.5 text-sm font-semibold text-stone-800">
              Design Systems Team
            </p>
            <div className="mt-2 h-px w-24 bg-[#d6c7a1]" aria-hidden="true" />
          </div>
        </div>
      );

    case 'magazine-masthead':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#f7f3eb] p-5 text-[#18181b]">
          <div className="flex items-center justify-between border-b border-zinc-900/20 pb-1.5 text-[9px] font-medium uppercase tracking-[0.22em] text-zinc-600">
            <span>Vol. XII · Autumn</span>
            <span>Paris · Tokyo</span>
          </div>
          <div className="mockup-svg-fit mockup-svg-fit-center my-auto flex h-[86px] w-full items-center justify-center">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="flex items-end justify-between border-t border-zinc-900/20 pt-2.5">
            <div className="space-y-0.5 text-left">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-900">
                The Geometry of Type
              </p>
              <p className="text-[9.5px] text-zinc-500">
                Variable optics, SVG precision &amp; print craft
              </p>
            </div>
            <span className="font-mono text-[10px] font-semibold text-zinc-700">
              £14
            </span>
          </div>
        </div>
      );

    case 'dashboard-kpi':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-5 text-white"
          style={{
            background:
              'radial-gradient(circle at 20% 80%, rgba(16,185,129,0.22), transparent 55%), linear-gradient(145deg, #06130f 0%, #091815 100%)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-300/85">
              Annual Recurring Revenue
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              <TrendingUp className="h-3 w-3" aria-hidden="true" />
              +42.8%
            </span>
          </div>
          <div className="mockup-svg-fit my-auto flex h-[116px] w-full items-center justify-start">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <div className="flex items-end gap-1.5" aria-hidden="true">
            {[28, 36, 44, 38, 56, 62, 74, 88, 96].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/25 to-emerald-400/85"
                style={{ height: `${h * 0.42}px` }}
              />
            ))}
          </div>
        </div>
      );

    case 'onboarding-welcome':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
          style={{
            background:
              'radial-gradient(ellipse at 50% 25%, rgba(0,113,227,0.08), transparent 65%), linear-gradient(180deg, #ffffff 0%, #f2f2f7 100%)',
          }}
        >
          <div className="mockup-svg-fit mockup-svg-fit-center flex h-[106px] w-full shrink-0 items-center justify-center overflow-hidden">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <p className="mt-2 text-xs font-medium text-zinc-600">
            Your creative workspace is ready to go.
          </p>
          <span className="mt-3.5 inline-flex items-center gap-1 rounded-full bg-[#0071e3] px-4 py-1 text-[10.5px] font-medium text-white shadow-sm">
            Get Started
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      );

    case 'error-404':
    default:
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 p-6 text-center dark:from-[#16171d] dark:to-[#101116]">
          <div className="mockup-svg-fit mockup-svg-fit-center flex h-[136px] w-full shrink-0 items-center justify-center overflow-hidden">
            <CreativeText ref={creativeRef} {...example.props} responsive>
              {example.text}
            </CreativeText>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Page not found
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            The route you requested doesn&apos;t exist or moved.
          </p>
          <span className="mt-3 rounded-full bg-[#0071e3] px-3.5 py-1 text-[11px] font-medium text-white">
            Back to Home
          </span>
        </div>
      );
  }
};
