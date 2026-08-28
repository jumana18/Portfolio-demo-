import React from 'react';
import Link from 'next/link';
import { MARKETER_NAME } from '@/data/portfolioData';
import { InstagramIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'Home', href: '/' },
    { name: 'About us', href: '/about' },
    { name: 'services', href: '/services' },
    { name: 'Blog', href: '/blog' },
    { name: 'contact us', href: '/contact' },
  ];

  return (
    <footer className="bg-[#0b0b0d] border-t border-zinc-800/80 pt-16 pb-12 relative overflow-hidden text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          
          {/* Brand Logo & Statement */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-zinc-950 font-extrabold text-sm">
                {MARKETER_NAME.charAt(0)}
              </div>
              <span className="text-lg font-extrabold text-white tracking-tight uppercase font-heading">
                {MARKETER_NAME}
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed font-sans">
              Minimal digital marketing, strategy & creative growth.
            </p>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-amber-400 font-semibold">
                Freelance Digital Marketing Portfolio
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold">
              Pages
            </h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs font-medium text-zinc-300 hover:text-amber-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Connect Icons */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold">
              Social Handles
            </h4>
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
                title="Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-amber-400 hover:border-amber-500/40 transition-all"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <p>© 2026 {MARKETER_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-3 text-[11px]">
            <span>Minimal Next.js Portfolio</span>
            <span>•</span>
            <span className="text-amber-400">Fully Animated</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
