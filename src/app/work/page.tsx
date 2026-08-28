'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DETAILED_CASE_STUDIES } from '@/data/portfolioData';
import { ArrowUpRight, AlertCircle, Sparkles } from 'lucide-react';

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filterOptions = ['All', 'Social Media', 'Paid Ads', 'Local Marketing'];

  const filteredProjects = DETAILED_CASE_STUDIES.filter((p) => {
    if (activeFilter === 'All') return true;
    return p.category.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <div className="pt-32 pb-24 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
              Concept Portfolio
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
              Selected Demo Campaigns
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed font-sans">
              Concept marketing strategies and campaign blueprints designed to showcase copywriting, visual direction, and growth frameworks.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 bg-zinc-900/80 p-1.5 rounded-full border border-zinc-800 self-start md:self-auto">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === filter
                    ? 'bg-amber-400 text-zinc-950 font-bold shadow-md'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Disclaimer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center gap-3 text-xs text-zinc-400 text-left">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="text-zinc-200 uppercase font-mono">Notice:</strong> All project case studies below are fictional sample campaigns created to demonstrate strategy, creative execution, and measurement frameworks for prospective clients.
          </span>
        </div>
      </section>

      {/* 3 Project Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.slug}
              className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl overflow-hidden hover:border-amber-500/50 transition-all text-left flex flex-col justify-between group shadow-xl"
            >
              {/* Visual Banner */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                
                {/* PROMINENT DEMO BADGE */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-zinc-950/90 border border-amber-500/50 text-amber-300 font-mono text-[11px] font-bold shadow-lg flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-mono text-zinc-400 block">{project.category}</span>
                  <h2 className="text-2xl font-bold text-white group-hover:text-amber-300 transition-colors font-heading">
                    {project.title}
                  </h2>
                  <p className="text-xs font-mono text-amber-400">{project.clientName}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed pt-1 line-clamp-3">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-6 border-t border-zinc-800">
                  <Link
                    href={`/work/${project.slug}`}
                    className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
