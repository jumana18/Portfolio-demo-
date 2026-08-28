'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { KPI_EXPLANATIONS } from '@/data/portfolioData';
import { Activity, BarChart3, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';

export default function ResultsPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'funnel'>('overview');

  return (
    <div className="pt-32 pb-24 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
            Analytics Framework
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            How I Measure Growth
          </h1>
          <p className="text-zinc-300 text-lg leading-relaxed font-sans">
            Effective digital marketing decisions require transparent metric tracking. Below is an educational breakdown of key campaign metrics and sample reporting dashboards.
          </p>
        </div>
      </section>

      {/* Honest Transparency Notice Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center gap-3 text-xs text-zinc-400 text-left">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="text-zinc-200 uppercase font-mono">Transparency Notice:</strong> As a beginner digital marketer building my portfolio, the metrics and dashboard layouts below demonstrate sample reporting frameworks and KPI measurement models used for client reporting.
          </span>
        </div>
      </section>

      {/* 2-Column Grid: Metric Explanations + Interactive Sample Dashboard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 8 Metric Cards */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <h2 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold mb-2">
              Digital Marketing KPI Dictionary
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KPI_EXPLANATIONS.map((kpi) => (
                <div
                  key={kpi.name}
                  className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white font-heading">{kpi.name}</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20">
                      {kpi.abbreviation}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{kpi.definition}</p>
                  <div className="pt-1 text-[11px] font-mono text-zinc-400 border-t border-zinc-800/60 mt-2">
                    <strong className="text-amber-400">Application:</strong> {kpi.howUsed}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Sample Reporting Dashboard Visual */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                <Activity className="w-4 h-4" /> Reporting Interface Prototype
              </h2>
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-zinc-800 text-amber-300 border border-zinc-700 font-bold">
                SAMPLE REPORTING DASHBOARD
              </span>
            </div>

            <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 shadow-2xl space-y-6">
              
              {/* Top Controls */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-xs font-mono text-zinc-400 font-bold ml-2">Campaign Analytics Studio</span>
                </div>

                <div className="flex items-center gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-800">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-3 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors ${
                      activeTab === 'overview' ? 'bg-amber-400 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('funnel')}
                    className={`px-3 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors ${
                      activeTab === 'funnel' ? 'bg-amber-400 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Funnel
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Total Reach</span>
                      <p className="text-lg font-extrabold text-white font-mono">48.5K</p>
                      <span className="text-[10px] text-amber-400 font-mono">+18% Target</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Avg. CTR</span>
                      <p className="text-lg font-extrabold text-amber-400 font-mono">2.85%</p>
                      <span className="text-[10px] text-amber-400 font-mono">Ad Model</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Leads</span>
                      <p className="text-lg font-extrabold text-white font-mono">64</p>
                      <span className="text-[10px] text-zinc-400 font-mono">Qualified</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Target ROAS</span>
                      <p className="text-lg font-extrabold text-amber-400 font-mono">3.8x</p>
                      <span className="text-[10px] text-amber-400 font-mono">Model Target</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span>Monthly Impression Trajectory Model</span>
                      <span className="text-amber-400">Sample Campaign Data</span>
                    </div>

                    <div className="h-32 flex items-end gap-3 pt-4 px-2 border-b border-zinc-800 pb-2">
                      {[32, 48, 62, 55, 78, 92, 105, 120].map((h, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-md transition-all duration-300"
                            style={{ height: `${h}%` }}
                          />
                          <span className="text-[9px] font-mono text-zinc-500">M{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <span className="text-xs font-mono text-amber-400 font-bold">Acquisition Funnel Stages</span>
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs">
                      <span className="text-zinc-300 font-mono">1. Impression Views</span>
                      <span className="font-mono text-white font-bold">100,000 Views</span>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs ml-3">
                      <span className="text-zinc-300 font-mono">2. Link Clicks (2.85% CTR)</span>
                      <span className="font-mono text-amber-400 font-bold">2,850 Clicks</span>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs ml-6">
                      <span className="text-zinc-300 font-mono">3. Form Submissions</span>
                      <span className="font-mono text-white font-bold">350 Leads</span>
                    </div>
                    <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs ml-9 border-amber-500/40">
                      <span className="text-amber-300 font-mono font-bold">4. Client Conversions</span>
                      <span className="font-mono text-amber-400 font-bold">42 Clients</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3 rounded-xl bg-zinc-950 text-[11px] text-zinc-400 leading-relaxed font-mono">
                <strong className="text-amber-400 uppercase">Sample Note:</strong> This reporting layout illustrates how campaign metrics are organized in client monthly reporting calls.
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CTA Footer */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="p-10 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
          <h2 className="text-2xl font-bold text-white font-heading">Want transparent reporting for your brand campaigns?</h2>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Let's structure a custom reporting framework tailored to your business goals.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs hover:bg-amber-300 transition-colors"
            >
              <span>Discuss Campaign Reporting</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
