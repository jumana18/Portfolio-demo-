'use client';

import React, { useState } from 'react';
import { CREATIVE_GALLERY_ITEMS, MARKETER_NAME } from '@/data/portfolioData';
import type { CreativeContentItem } from '@/types/portfolio';
import { Heart, Bookmark, Share2, Eye, X, AlertCircle } from 'lucide-react';
import { InstagramIcon } from '@/components/SocialIcons';

export default function ContentPage() {
  const [selectedItem, setSelectedItem] = useState<CreativeContentItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filterCategories = ['All', 'Instagram', 'Reels', 'Carousel', 'Stories', 'Ads'];

  const filteredItems = CREATIVE_GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.category === activeFilter;
  });

  return (
    <div className="pt-32 pb-24 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
              Visual Execution
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
              Content & Creative Showcase
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed font-sans">
              Sample social media post layouts, Reel covers, educational carousels, and Meta ad visuals demonstrating copy structure and design aesthetics.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-2 bg-zinc-900/80 p-1.5 rounded-full border border-zinc-800 self-start md:self-auto">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === cat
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

      {/* Notice Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800 flex items-center gap-3 text-xs text-zinc-400 text-left">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="text-zinc-200 uppercase font-mono">Notice:</strong> All creatives below are clearly labeled demo assets created to demonstrate copywriting, visual layout, and engagement tactics.
          </span>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative bg-zinc-900/80 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl hover:border-amber-500/50 transition-all duration-300 cursor-pointer flex flex-col justify-between text-left"
            >
              {/* Instagram Card Header */}
              <div className="p-4 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-900/90">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-purple-600 p-[1.5px]">
                    <div className="w-full h-full bg-zinc-900 rounded-full flex items-center justify-center text-[10px] font-bold text-white">
                      {MARKETER_NAME.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-zinc-200 block leading-tight">
                      @{MARKETER_NAME.toLowerCase().replace(/\s+/g, '')}.digital
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {item.typeLabel}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <InstagramIcon className="w-4 h-4 text-pink-400" />
                  <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-300 font-mono text-[10px] border border-amber-500/20 font-bold">
                    {item.badge}
                  </span>
                </div>
              </div>

              {/* Image Preview */}
              <div className="relative aspect-square bg-zinc-950 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 backdrop-blur-xs">
                  <div className="px-4 py-2 rounded-full bg-amber-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 shadow-lg">
                    <Eye className="w-4 h-4" />
                    <span>View Creative Spec</span>
                  </div>
                </div>
              </div>

              {/* Footer Specs & Caption */}
              <div className="p-4 space-y-3 bg-zinc-900/90">
                <div className="flex items-center justify-between text-zinc-400">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-xs text-zinc-300">
                      <Heart className="w-4 h-4 text-red-400 fill-red-400/20" />
                      {item.metrics.likes}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-300">
                      <Share2 className="w-4 h-4 text-amber-400" />
                      {item.metrics.shares}
                    </span>
                  </div>
                  <Bookmark className="w-4 h-4 text-zinc-400" />
                </div>

                <div>
                  <span className="text-xs font-bold text-white mr-1.5">{item.title}</span>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed font-sans mt-0.5">
                    {item.caption}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl space-y-4 p-6 text-left max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-xs font-bold border border-amber-500/20">
                {selectedItem.badge}
              </span>
              <span className="text-xs text-zinc-400 font-mono">{selectedItem.typeLabel}</span>
            </div>

            <h2 className="text-2xl font-bold text-white font-heading">{selectedItem.title}</h2>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950">
              <img src={selectedItem.image} alt={selectedItem.title} className="w-full h-full object-cover" />
            </div>

            <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
              <span className="text-xs font-mono text-amber-400 font-bold uppercase">Sample Creative Caption</span>
              <p className="text-xs text-zinc-300 leading-relaxed font-sans">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
