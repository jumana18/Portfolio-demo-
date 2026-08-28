'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PageWrapper } from '@/components/PageWrapper';
import { motion } from 'framer-motion';
import { ArrowUpRight, AlertCircle, Clock } from 'lucide-react';

interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  badge: 'DEMO ARTICLE' | 'DEMO CASE STUDY';
  summary: string;
  image: string;
  linkHref: string;
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const articles: BlogArticle[] = [
    {
      slug: 'velora-luxury-fashion-strategy',
      title: 'How Minimalist Fashion Brands Build Authority on Instagram',
      category: 'Content Strategy',
      readTime: '4 min read',
      date: 'Aug 2026',
      badge: 'DEMO CASE STUDY',
      summary: 'A deep-dive concept breakdown into how high-fashion labels curate 3x3 editorial grid matrices and high-save capsule styling carousels.',
      image: '/images/velora.jpg',
      linkHref: '/work/velora'
    },
    {
      slug: 'brew-bean-local-cafe-marketing',
      title: 'Local Cafe Marketing: Driving Foot Traffic With Geo-Targeted Stories',
      category: 'Local Marketing',
      readTime: '5 min read',
      date: 'Aug 2026',
      badge: 'DEMO CASE STUDY',
      summary: 'Exploring how neighborhood coffee roasters leverage time-sensitive morning story blasts and local Google Business optimization.',
      image: '/images/brew.jpg',
      linkHref: '/work/brew-and-bean'
    },
    {
      slug: 'fitcore-meta-lead-gen-funnel',
      title: 'Building a High-Converting Meta Lead Funnel for Fitness Brands',
      category: 'Paid Ads',
      readTime: '6 min read',
      date: 'Aug 2026',
      badge: 'DEMO CASE STUDY',
      summary: 'Analyzing how instructional workout form Reels combined with native Meta Instant Lead Forms achieve efficient customer acquisition costs.',
      image: '/images/fitcore.jpg',
      linkHref: '/work/fitcore'
    },
    {
      slug: '5-content-pillars-2026',
      title: 'The 5 Core Content Pillars Every Modern Brand Needs in 2026',
      category: 'Social Strategy',
      readTime: '3 min read',
      date: 'Aug 2026',
      badge: 'DEMO ARTICLE',
      summary: 'Why random posting fails and how structuring Awareness, Authority, and Action content buckets builds predictable growth.',
      image: '/images/hero.jpg',
      linkHref: '/content'
    }
  ];

  const categories = ['All', 'Content Strategy', 'Local Marketing', 'Paid Ads', 'Social Strategy'];

  const filteredArticles = articles.filter((a) => {
    if (activeCategory === 'All') return true;
    return a.category === activeCategory;
  });

  return (
    <PageWrapper>
      <div className="pt-32 pb-24 space-y-16 text-left">
        
        {/* Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
                Marketing Insights & Blog
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
                Digital Marketing Articles
              </h1>
              <p className="text-zinc-300 text-base sm:text-lg leading-relaxed font-sans">
                Strategy teardowns, sample campaign breakdowns, and practical digital growth concepts for modern brands.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 bg-zinc-900/80 p-1.5 rounded-full border border-zinc-800 self-start md:self-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-amber-400 text-zinc-950 font-bold shadow-md'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Disclaimer Notice Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center gap-3 text-xs text-zinc-400">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-zinc-200 uppercase font-mono">Notice:</strong> All articles and case studies published here are concept marketing teardowns and sample strategy guides.
            </span>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredArticles.map((article, idx) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 hover:border-amber-500/50 hover:bg-zinc-900/90 transition-all text-left space-y-6 flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                      {article.badge}
                    </span>
                    <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        {article.readTime}
                      </span>
                      <span>•</span>
                      <span>{article.date}</span>
                    </div>
                  </div>

                  {/* Thumbnail Image */}
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Title & Summary */}
                  <div>
                    <span className="text-xs font-mono text-amber-400 block mb-1">
                      #{article.category}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors font-heading">
                      {article.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed font-sans">
                      {article.summary}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="pt-4 border-t border-zinc-800">
                  <Link
                    href={article.linkHref}
                    className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-amber-400 text-zinc-200 hover:text-zinc-950 font-bold text-xs transition-colors flex items-center justify-center gap-2 group"
                  >
                    <span>Read Article & Strategy</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>

              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
