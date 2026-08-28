'use client';

import React from 'react';
import Link from 'next/link';
import { PageWrapper } from '@/components/PageWrapper';
import { DEDICATED_SERVICES } from '@/data/portfolioData';
import {
  Share2,
  FileText,
  Target,
  Search,
  TrendingUp,
  BarChart3,
  Palette,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { InstagramIcon } from '@/components/SocialIcons';

export default function ServicesPage() {
  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Share2': return Share2;
      case 'FileText': return FileText;
      case 'Instagram': return InstagramIcon;
      case 'Target': return Target;
      case 'Search': return Search;
      case 'TrendingUp': return TrendingUp;
      case 'Palette': return Palette;
      case 'BarChart3': return BarChart3;
      default: return Share2;
    }
  };

  return (
    <PageWrapper>
      <div className="pt-32 pb-24 space-y-16">
        
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
              Service Capabilities
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
              Dedicated Marketing Services
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed font-sans">
              Strategic digital marketing solutions designed to build brand presence, engage target audiences, and deliver measurable growth.
            </p>
          </div>
        </section>

        {/* 8 Detailed Service Blocks */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DEDICATED_SERVICES.map((service) => {
              const IconComp = getServiceIcon(service.iconName);
              return (
                <div
                  key={service.slug}
                  className="p-8 sm:p-10 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-500/50 transition-all text-left space-y-6 flex flex-col justify-between shadow-xl"
                >
                  <div className="space-y-6">
                    {/* Top Bar: Number & Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-extrabold font-mono text-amber-400">
                        {service.number}
                      </span>
                      <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                        {service.tag}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-400 shrink-0">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl font-bold text-white font-heading">{service.title}</h2>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans">
                      {service.description}
                    </p>

                    {/* What Is Included */}
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
                        What is included:
                      </h3>
                      <div className="space-y-2">
                        {service.whatIsIncluded.map((item) => (
                          <div key={item} className="flex items-start gap-2.5 text-xs text-zinc-300">
                            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Ideal For */}
                    <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-1">
                      <span className="text-[10px] font-mono uppercase text-zinc-400 font-bold block">Ideal for:</span>
                      <p className="text-xs text-zinc-300 font-sans leading-relaxed">{service.idealFor}</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <div className="pt-6 border-t border-zinc-800">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-amber-400 text-zinc-200 hover:text-zinc-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 group"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Footer Banner */}
        <section className="max-w-5xl mx-auto px-4 text-center">
          <div className="p-10 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
              Need a custom service bundle for your brand?
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto">
              We can combine social media management, creative content production, and paid ad campaigns into a tailored monthly package.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs shadow-lg hover:bg-amber-300 transition-colors"
              >
                <span>Get a Custom Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
