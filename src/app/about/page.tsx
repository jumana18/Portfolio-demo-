'use client';

import React from 'react';
import Link from 'next/link';
import { PageWrapper } from '@/components/PageWrapper';
import { Lightbulb, Search, Calendar, BarChart2, RefreshCw, CheckCircle2, ArrowRight } from 'lucide-react';
import { MARKETER_NAME } from '@/data/portfolioData';

export default function AboutPage() {
  const pillars = [
    { title: 'Creative Thinking', desc: 'Developing visual assets and copy angles that command attention.', icon: Lightbulb },
    { title: 'Audience Research', desc: 'Studying customer behavior and search intent to position messaging.', icon: Search },
    { title: 'Content Planning', desc: 'Building structured publishing calendars around business growth.', icon: Calendar },
    { title: 'Performance Tracking', desc: 'Monitoring reach, CTR, leads, and conversion metrics.', icon: BarChart2 },
    { title: 'Continuous Optimization', desc: 'Testing creative variations and reallocating ad budgets.', icon: RefreshCw },
  ];

  const strengths = [
    'Data-Informed Campaign Frameworks',
    'Aesthetic Social Media Grid Layouts',
    'Short-Form Video Scripting (Reels / TikTok)',
    'High-Intent Search Campaign Structuring',
    'Clear & Transparent Performance Dashboards'
  ];

  return (
    <PageWrapper>
      <div className="pt-32 pb-24 space-y-20">
        
        {/* Page Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
              About Us
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
              Strategy meets creativity.
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed font-sans">
              I help brands establish clarity, build engaging social media content, and execute structured digital campaigns that turn online attention into business growth.
            </p>
          </div>
        </section>

        {/* Main Intro & Profile Visual */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Profile Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl p-3 bg-gradient-to-b from-zinc-800 to-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900 flex flex-col justify-end p-8 text-left">
                  <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-zinc-900 to-amber-950/30" />
                  <div className="absolute top-8 right-8 w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-amber-400 font-mono text-2xl font-extrabold shadow-xl">
                    {MARKETER_NAME.charAt(0)}
                  </div>

                  <div className="relative z-10 space-y-2">
                    <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono text-[11px] font-bold">
                      FREELANCE DIGITAL MARKETER
                    </span>
                    <h2 className="text-2xl font-bold text-white font-heading">{MARKETER_NAME}</h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Dedicated to helping modern brands map out strategic digital campaigns, organic social content, and clear growth tracking.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Narrative */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                Digital Marketing Approach
              </h2>
              <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed font-sans">
                <p>
                  In today's fast-moving online landscape, posting without strategy creates noisy distraction. True marketing impact requires a clear blend of deep audience empathy, strategic content pillars, and disciplined performance testing.
                </p>
                <p>
                  Whether designing a concept brand campaign for an artisanal cafe, structuring styling carousels for a modern fashion label, or setting up intent-driven lead acquisition campaigns, my approach is focused on clarity and tangible quality.
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-3">
                <h3 className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest">
                  Core Competencies & Strengths
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {strengths.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-xs text-zinc-200 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Strategic Foundation Pillars */}
        <section className="py-16 bg-zinc-950/60 border-y border-zinc-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest mb-2">
                Methodology
              </div>
              <h2 className="text-3xl font-extrabold text-white font-heading">5 Pillars of My Marketing Philosophy</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Work With Me */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
              Value Proposition
            </div>
            <h2 className="text-3xl font-extrabold text-white font-heading">Why Work With Me</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-3">
              <h3 className="text-xl font-bold text-white">Creative + Strategic Focus</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                I combine aesthetic visual content creation with clear digital marketing objective frameworks to ensure every post serves a purpose.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-3">
              <h3 className="text-xl font-bold text-white">Data-Informed Decision Making</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Decisions are guided by actual performance metrics — engagement rates, cost per lead, click-through rates, and conversion models.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-3">
              <h3 className="text-xl font-bold text-white">Consistent Execution</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Sustainable digital growth requires reliable publishing cadences, cohesive messaging, and prompt audience interaction.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-3">
              <h3 className="text-xl font-bold text-white">Growth-Oriented Campaigns</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Whether building organic community trust or executing paid lead acquisition, campaigns are built for measurable impact.
              </p>
            </div>
          </div>

          <div className="pt-8 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-amber-400 text-zinc-950 font-bold text-sm shadow-xl hover:bg-amber-300 transition-colors"
            >
              <span>Let's Build Something Great</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
