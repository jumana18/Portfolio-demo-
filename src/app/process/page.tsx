'use client';

import React from 'react';
import Link from 'next/link';
import { PROCESS_STEPS_7 } from '@/data/portfolioData';
import {
  Compass,
  Search,
  Target,
  Palette,
  Rocket,
  BarChart3,
  RefreshCw,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function ProcessPage() {
  const getStepIcon = (name: string) => {
    switch (name) {
      case 'Compass': return Compass;
      case 'Search': return Search;
      case 'Target': return Target;
      case 'Palette': return Palette;
      case 'Rocket': return Rocket;
      case 'BarChart3': return BarChart3;
      case 'RefreshCw': return RefreshCw;
      default: return Compass;
    }
  };

  return (
    <div className="pt-32 pb-24 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
            7-Step Growth System
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            Marketing Process
          </h1>
          <p className="text-zinc-300 text-lg leading-relaxed font-sans">
            A structured, repeatable methodology designed to move from brand discovery to creative execution and continuous campaign optimization.
          </p>
        </div>
      </section>

      {/* Vertical Timeline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Central Vertical Timeline Line */}
        <div className="absolute left-8 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-amber-400 via-amber-500/40 to-zinc-800 -translate-x-1/2 hidden sm:block" />

        <div className="space-y-12 relative z-10">
          {PROCESS_STEPS_7.map((step, idx) => {
            const IconComp = getStepIcon(step.iconName);
            const isEven = idx % 2 === 0;

            return (
              <div
                key={step.number}
                className={`flex flex-col sm:flex-row items-center gap-8 ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Card */}
                <div className="w-full sm:w-[calc(50%-2rem)] text-left">
                  <div className="p-8 rounded-3xl bg-zinc-900/80 border border-zinc-800 shadow-xl space-y-4 hover:border-amber-500/50 transition-all">
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono font-extrabold text-zinc-950 bg-amber-400 px-3 py-1 rounded-lg">
                        {step.number}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">{step.subtitle}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h2 className="text-2xl font-bold text-white font-heading">{step.title}</h2>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                      {step.explanation}
                    </p>

                    <div className="pt-3 border-t border-zinc-800/80 space-y-2">
                      <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest block">
                        Deliverables:
                      </span>
                      <div className="space-y-1.5">
                        {step.deliverables.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Central Step Node Indicator */}
                <div className="w-12 h-12 rounded-full bg-zinc-950 border-2 border-amber-400 flex items-center justify-center text-amber-400 font-mono font-bold text-xs shadow-lg shrink-0 z-20">
                  {step.number}
                </div>

                {/* Empty Spacer */}
                <div className="w-full sm:w-[calc(50%-2rem)] hidden sm:block" />

              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="max-w-4xl mx-auto px-4 text-center pt-8">
        <div className="p-10 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
          <h2 className="text-2xl font-bold text-white font-heading">Ready to run this process for your brand?</h2>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Book an initial discovery conversation to map out your 7-step digital marketing roadmap.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs shadow-md hover:bg-amber-300 transition-colors"
            >
              <span>Start Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
