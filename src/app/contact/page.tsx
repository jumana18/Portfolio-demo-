'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PageWrapper } from '@/components/PageWrapper';
import { Mail, PhoneCall, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, WhatsappIcon } from '@/components/SocialIcons';
import { MARKETER_NAME } from '@/data/portfolioData';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || 'Social Media Marketing';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brand: '',
    service: initialService,
    budget: '$1,000 - $2,500 / mo',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please complete your name, email, and message inquiry.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleName = MARKETER_NAME.toLowerCase().replace(/\s+/g, '');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
      
      {/* Contact Form */}
      <div className="lg:col-span-7">
        <div className="p-8 sm:p-10 rounded-3xl bg-zinc-900 border border-zinc-800 shadow-2xl space-y-6">
          {submitted ? (
            <div className="p-8 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-4 my-6">
              <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">Inquiry Received!</h2>
              <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-amber-400">{formData.name}</strong>. Your message regarding <strong className="text-white">{formData.brand || 'your brand'}</strong> has been received. I will review your details and respond within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    brand: '',
                    service: 'Social Media Marketing',
                    budget: '$1,000 - $2,500 / mo',
                    message: ''
                  });
                }}
                className="px-6 py-2.5 rounded-full bg-zinc-800 text-zinc-200 text-xs font-semibold hover:bg-zinc-700 transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold block">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold block">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="sarah@yourbrand.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>
              </div>

              {/* Brand & Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold block">
                    Business / Brand
                  </label>
                  <input
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    placeholder="e.g. Velora Apparel"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold block">
                    Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
                  >
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Content Strategy">Content Strategy</option>
                    <option value="Instagram Marketing">Instagram Marketing</option>
                    <option value="Meta Ads">Meta Ads</option>
                    <option value="Google Ads">Google Ads</option>
                    <option value="SEO Optimization">SEO Optimization</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="Analytics & Reporting">Analytics & Reporting</option>
                  </select>
                </div>
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold block">
                  Budget
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
                >
                  <option value="< $1,000 / mo">&lt; $1,000 / mo (Initial Launch)</option>
                  <option value="$1,000 - $2,500 / mo">$1,000 - $2,500 / mo (Standard Growth)</option>
                  <option value="$2,500 - $5,000 / mo">$2,500 - $5,000 / mo (Scale Campaigns)</option>
                  <option value="$5,000+ / mo">$5,000+ / mo (Full Package)</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-bold block">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your current brand goals, target audience, or campaign ideas..."
                  className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-amber-400 transition-colors resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-400 to-amber-500 hover:brightness-110 text-zinc-950 font-bold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Start a Conversation</span>
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Sidebar Channels */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-8 rounded-3xl bg-zinc-900/60 border border-zinc-800 space-y-6">
          <h2 className="text-xl font-bold text-white font-heading">
            Direct Contact Handles
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed font-sans">
            Primary communication handles for campaign inquiries and discovery calls.
          </p>

          <div className="space-y-4 pt-2">
            
            {/* Email Placeholder */}
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">Email Placeholder</span>
                <span className="text-xs font-bold text-zinc-200 font-mono">
                  hello@{handleName}.digital
                </span>
              </div>
            </div>

            {/* WhatsApp Placeholder */}
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <WhatsappIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">WhatsApp Placeholder</span>
                <span className="text-xs font-bold text-zinc-200 font-mono">
                  +1 (555) 019-2834
                </span>
              </div>
            </div>

            {/* Instagram Placeholder */}
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">Instagram Placeholder</span>
                <span className="text-xs font-bold text-zinc-200 font-mono">
                  @{handleName}.digital
                </span>
              </div>
            </div>

            {/* LinkedIn Placeholder */}
            <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-zinc-500 block">LinkedIn Placeholder</span>
                <span className="text-xs font-bold text-zinc-200 font-mono">
                  in/{handleName}-digital
                </span>
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-zinc-800 text-[11px] text-zinc-500 font-mono">
            <span className="text-amber-400 font-bold">Note:</span> All contact options shown above are customizable template handles.
          </div>
        </div>
      </div>

    </div>
  );
}

export default function ContactPage() {
  return (
    <PageWrapper>
      <div className="pt-32 pb-24 space-y-16">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs uppercase tracking-widest">
              Contact us
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
              Let's Build Something That Grows.
            </h1>
            <p className="text-zinc-300 text-lg leading-relaxed font-sans">
              Ready to establish a clearer digital presence, elevate your social content, or launch targeted campaigns? Submit your inquiry below.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="text-zinc-400 text-sm">Loading form...</div>}>
            <ContactFormInner />
          </Suspense>
        </section>
      </div>
    </PageWrapper>
  );
}
