'use client';

import React from 'react';
import Link from 'next/link';
import { PageWrapper } from '@/components/PageWrapper';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Target,
  Compass,
  CheckCircle2,
  Share2,
  FileText,
  BarChart3,
  Search,
  MessageSquare
} from 'lucide-react';
import { MARKETER_NAME, DEDICATED_SERVICES, DETAILED_CASE_STUDIES, PROCESS_STEPS_7 } from '@/data/portfolioData';

export default function HomePage() {
  const previewServices = DEDICATED_SERVICES.slice(0, 3);
  const previewWork = DETAILED_CASE_STUDIES;
  const previewProcess = PROCESS_STEPS_7.slice(0, 4);

  return (
    <PageWrapper>
      <div className="space-y-24 pt-32 pb-20">
        
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-16 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Headline */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 shadow-md backdrop-blur-md"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-zinc-300">
                    Available for New Projects
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] font-heading"
                >
                  Turning Ideas Into{' '}
                  <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent underline decoration-amber-500/30 underline-offset-8">
                    Digital Growth.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed font-normal"
                >
                  I help brands build a stronger digital presence through strategic content, social media marketing, paid campaigns and creative digital experiences.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="pt-2 flex flex-wrap items-center gap-4"
                >
                  <Link
                    href="/blog"
                    className="px-7 py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all active:scale-95 flex items-center gap-2 group"
                  >
                    <span>View Case Studies & Blog</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/contact"
                    className="px-7 py-3.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-200 font-semibold text-sm border border-zinc-700/80 shadow-md transition-all active:scale-95 flex items-center gap-2 hover:border-amber-400/50"
                  >
                    <MessageSquare className="w-4 h-4 text-amber-400" />
                    <span>Let's Talk</span>
                  </Link>
                </motion.div>
              </div>

              {/* Right Visual Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl p-3 bg-gradient-to-b from-zinc-800/80 to-zinc-950 border border-zinc-700/60 shadow-2xl overflow-hidden">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900">
                    <img
                      src="/images/hero.jpg"
                      alt="Digital marketing analytics dashboard visual"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-zinc-800 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase font-mono tracking-widest text-amber-400">Growth Blueprint</p>
                        <p className="text-xs font-semibold text-zinc-100">Strategic Content & Ad Campaigns</p>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[11px] font-mono font-bold">
                        CONCEPT
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SHORT INTRODUCTION & APPROACH PREVIEW */}
        <section className="py-16 bg-zinc-950/60 border-y border-zinc-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 space-y-4 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
                  Marketing Approach
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
                  Strategy meets creative execution.
                </h2>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  Effective digital marketing requires a balance of audience research, aesthetic visual storytelling, and data-informed campaign iteration. My goal is to build clear growth systems for ambitious brands.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 font-mono uppercase tracking-wider group"
                  >
                    <span>Read About Us Story</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-amber-400">01 — STRATEGY</span>
                  <h3 className="text-base font-bold text-white">Targeted Funnels</h3>
                  <p className="text-xs text-zinc-400">Structured brand messaging aligned with customer intent.</p>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-amber-400">02 — CONTENT</span>
                  <h3 className="text-base font-bold text-white">High-Save Visuals</h3>
                  <p className="text-xs text-zinc-400">Editorial grid layouts, educational carousels, and Reels.</p>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-amber-400">03 — CAMPAIGNS</span>
                  <h3 className="text-base font-bold text-white">Paid Acquisition</h3>
                  <p className="text-xs text-zinc-400">Meta & Google search campaigns engineered for leads.</p>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-left space-y-2">
                  <span className="text-xs font-mono font-bold text-amber-400">04 — ANALYTICS</span>
                  <h3 className="text-base font-bold text-white">Data Insights</h3>
                  <p className="text-xs text-zinc-400">Transparent reporting on reach, CTR, CPL, and ROAS models.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICES PREVIEW */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest mb-2">
                  What I Offer
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
                  Core Services
                </h2>
              </div>

              <Link
                href="/services"
                className="px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-amber-400 hover:bg-zinc-800 transition-colors flex items-center gap-2 self-start sm:self-auto"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewServices.map((service) => (
                <div
                  key={service.slug}
                  className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-500/40 transition-all text-left space-y-4 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-amber-400 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                      SERVICE {service.number}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-4 mb-2">{service.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800/80">
                    <Link
                      href="/services"
                      className="text-xs font-semibold text-amber-400 hover:underline flex items-center justify-between"
                    >
                      <span>Read Deliverables</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* FEATURED WORK & BLOG PREVIEW */}
        <section className="py-16 bg-zinc-950/60 border-y border-zinc-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest mb-2">
                  Blog & Case Studies
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
                  Featured Insights
                </h2>
              </div>

              <Link
                href="/blog"
                className="px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-amber-400 hover:bg-zinc-800 transition-colors flex items-center gap-2 self-start sm:self-auto"
              >
                <span>View Blog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {previewWork.map((project) => (
                <div
                  key={project.slug}
                  className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl overflow-hidden hover:border-amber-500/40 transition-all text-left flex flex-col justify-between group"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-zinc-950/90 border border-amber-500/50 text-amber-300 font-mono text-[10px] font-bold">
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-mono text-zinc-400">{project.clientName}</span>
                      <h3 className="text-2xl font-bold text-white group-hover:text-amber-300 transition-colors font-heading mt-1">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-2 line-clamp-2">{project.shortDescription}</p>
                    </div>

                    <div className="pt-4 border-t border-zinc-800">
                      <Link
                        href={`/work/${project.slug}`}
                        className="text-xs font-bold text-amber-400 flex items-center justify-between hover:underline"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="py-16 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <div className="p-12 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-6 shadow-2xl">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading">
                Ready to grow your digital presence?
              </h2>
              <p className="text-zinc-300 text-base max-w-xl mx-auto font-sans">
                Let's build a clear marketing strategy that turns online attention into business growth.
              </p>
              <div className="pt-4 flex justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-full bg-amber-400 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:bg-amber-300 transition-colors flex items-center gap-2"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
