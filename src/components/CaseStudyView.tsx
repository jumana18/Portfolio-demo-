'use client';

import React from 'react';
import Link from 'next/link';
import type { CaseStudyData } from '@/types/portfolio';
import {
  ArrowLeft,
  ArrowUpRight,
  Target,
  Users,
  Compass,
  Layers,
  Sparkles,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Video,
  Lightbulb
} from 'lucide-react';

interface CaseStudyViewProps {
  caseStudy: CaseStudyData;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({ caseStudy }) => {
  return (
    <div className="pt-32 pb-24 space-y-16 text-left">
      
      {/* Top Back Link & Badge */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-400 hover:text-amber-300 transition-colors uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back To Blog & Insights</span>
        </Link>

        {/* Title & Banner */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono font-extrabold text-xs tracking-wider uppercase">
              {caseStudy.badge}
            </span>
            <span className="text-xs font-mono text-zinc-400">
              {caseStudy.category}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            {caseStudy.title}
          </h1>

          <p className="text-zinc-400 font-mono text-xs sm:text-sm">
            {caseStudy.clientName}
          </p>

          <p className="text-zinc-300 text-lg leading-relaxed font-sans max-w-3xl">
            {caseStudy.shortDescription}
          </p>
        </div>

        {/* Main Banner Visual */}
        <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-950">
          <img
            src={caseStudy.image}
            alt={caseStudy.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-zinc-950/90 border border-zinc-700 text-amber-400 font-mono text-xs font-bold">
            CONCEPT BLUEPRINT
          </div>
        </div>
      </section>

      {/* Mandatory Disclaimer Alert Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold uppercase tracking-wider block mb-0.5">Transparent Demo Case Study Notice</strong>
            This case study is a concept marketing strategy created to illustrate copywriting, visual direction, target audience positioning, and measurement frameworks for prospective clients.
          </div>
        </div>
      </section>

      {/* Section 1: Overview & Brand & Challenge */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Brand Concept</span>
            <p className="text-xs text-zinc-300 leading-relaxed">{caseStudy.brand}</p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Market Challenge</span>
            <p className="text-xs text-zinc-300 leading-relaxed">{caseStudy.challenge}</p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Primary Objective</span>
            <p className="text-xs text-zinc-300 leading-relaxed">{caseStudy.objective}</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 space-y-2">
          <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-2">
            <Users className="w-4 h-4" /> Target Audience Profile
          </span>
          <p className="text-sm text-zinc-300 leading-relaxed">{caseStudy.targetAudience}</p>
        </div>
      </section>

      {/* Section 2: Strategy & Content Plan */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-bold text-white font-heading">Marketing & Content Strategy</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Core Strategy Steps</span>
            <ul className="space-y-2.5">
              {caseStudy.strategy.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Content Pillars</span>
            <ul className="space-y-2.5">
              {caseStudy.contentStrategy.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
          <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Social Media Publishing Plan</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {caseStudy.socialMediaPlan.map((plan, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 font-mono">
                {plan}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Sample Instagram Posts & Reel Concepts */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-bold text-white font-heading">Creative Copy & Video Concepts</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Sample Posts */}
          <div className="space-y-4">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block">Sample Instagram Posts</span>
            {caseStudy.sampleInstagramPosts.map((post, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">{post.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-300">{post.type}</span>
                </div>
                <p className="text-xs text-zinc-300 font-sans italic">"{post.caption}"</p>
              </div>
            ))}
          </div>

          {/* Reel Concepts */}
          <div className="space-y-4">
            <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest block flex items-center gap-2">
              <Video className="w-4 h-4 text-pink-400" /> Short-Form Reel Concepts
            </span>
            {caseStudy.reelConcepts.map((reel, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-2 text-xs text-zinc-300">
                <p><strong className="text-amber-400 font-mono">Hook:</strong> "{reel.hook}"</p>
                <p><strong className="text-zinc-400 font-mono">Visual Direction:</strong> {reel.visual}</p>
                <p><strong className="text-zinc-400 font-mono">Audio / Voiceover:</strong> {reel.audio}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 4: Meta Ad Concepts */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-bold text-white font-heading">Meta Paid Ad Concepts</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudy.metaAdConcepts.map((ad, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                {ad.format}
              </span>
              <h3 className="text-base font-bold text-white">{ad.headline}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">"{ad.body}"</p>
              <div className="pt-2 text-right">
                <span className="inline-block text-xs font-bold text-zinc-950 bg-amber-400 px-3 py-1 rounded-md">
                  CTA: {ad.cta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: KPI Framework & Sample Dashboard */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-bold text-white font-heading">Measurement Framework & Sample Dashboard</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {caseStudy.kpiFramework.map((kpi, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white">{kpi.metric}</span>
                <span className="text-[11px] font-mono text-amber-300 font-bold px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                  {kpi.sampleTarget}
                </span>
              </div>
              <p className="text-xs text-zinc-400">{kpi.explanation}</p>
            </div>
          ))}
        </div>

        {/* Sample Dashboard Box */}
        <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <span className="text-xs font-mono font-bold text-amber-400">{caseStudy.sampleDashboard.headline}</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">SAMPLE REPORTING DASHBOARD</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {caseStudy.sampleDashboard.metrics.map((m, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">{m.name}</span>
                <p className="text-base font-extrabold text-white font-mono">{m.value}</p>
                <span className="text-[10px] text-amber-400 font-mono">{m.trend}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Key Learnings */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
          <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-2">
            <Lightbulb className="w-4 h-4" /> Strategic Takeaways & Learnings
          </span>
          <div className="space-y-2">
            {caseStudy.learnings.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-800 flex justify-between items-center">
          <Link
            href="/blog"
            className="text-xs font-bold text-zinc-400 hover:text-white flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back To Blog
          </Link>

          <Link
            href="/contact"
            className="px-6 py-2.5 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs hover:bg-amber-300 transition-colors flex items-center gap-2"
          >
            <span>Inquire About A Campaign</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
};
