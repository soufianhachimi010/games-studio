/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Gamepad2, Mail, Check, ShieldCheck, Heart } from 'lucide-react';
import { AppRoute, GameCategory } from '../types';

interface FooterProps {
  setRoute: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ setRoute }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const categories: GameCategory[] = ['Action', 'Puzzle', 'Arcade', 'Racing', 'Strategy', '2-Player'];

  return (
    <footer className="w-full bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 transition-colors duration-300">
      
      {/* Newsletter Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 border-b border-gray-200/50 dark:border-gray-900">
        <div className="bg-gradient-brand dark:bg-gradient-brand-dark rounded-2xl sm:rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 glow-brand">
          <div className="max-w-md text-center md:text-left">
            <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight">
              Get Weekly Game Recommendations
            </h3>
            <p className="text-purple-100 text-xs sm:text-sm mt-1.5 leading-relaxed">
              No spam. Just our top 3 hand-curated browser game drops, guide releases, and speed-run strategies directly in your inbox.
            </p>
          </div>
          
          <form onSubmit={handleSubscribe} className="w-full max-w-sm">
            {subscribed ? (
              <div className="flex items-center gap-2 px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl text-xs sm:text-sm border border-white/20 animate-fade-in font-display font-medium">
                <Check className="w-5 h-5 text-green-300 shrink-0" />
                <span>Excellent! You have joined games.ai.studio weekly queue.</span>
              </div>
            ) : (
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    required
                    placeholder="Enter your gaming email..."
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-white/10 backdrop-blur-md text-white placeholder:text-white/60 text-xs sm:text-sm pl-9 pr-3 py-3 rounded-xl border border-white/20 focus:outline-hidden focus:ring-1 focus:ring-white focus:bg-white/15 transition-all"
                  />
                  <Mail className="w-4 h-4 text-white/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <button
                  type="submit"
                  className="px-4 sm:px-6 bg-white text-purple-700 hover:bg-purple-50 hover:scale-103 font-display font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer shadow-md"
                >
                  Join Queue
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Directory Links Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Col 1: Platform */}
        <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
          <div 
            onClick={() => setRoute({ type: 'home' })}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-1.5 bg-gradient-brand text-white rounded-lg shadow">
              <Gamepad2 className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-base text-gray-900 dark:text-white">
              games<span className="text-purple-600 dark:text-purple-400">.ai.studio</span>
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed max-w-xs">
            Democratizing high-performance browser gaming. Enjoy instant, fully secure HTML5-grade games with gorgeous layouts and speed-run leaderboards.
          </p>
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono">
            <ShieldCheck className="w-3.5 h-3.5" /> COPPA & GDPR Family Compliant
          </div>
        </div>

        {/* Col 2: Categories */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-semibold text-xs text-gray-900 dark:text-white uppercase tracking-wider">
            Game Genres
          </h4>
          <ul className="flex flex-col gap-2">
            {categories.map(cat => (
              <li key={cat}>
                <button
                  onClick={() => setRoute({ type: 'games', category: cat })}
                  className="text-left text-xs text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
                >
                  Play {cat} Games
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Comparisons & pSEO */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-semibold text-xs text-gray-900 dark:text-white uppercase tracking-wider">
            pSEO comparison guides
          </h4>
          <ul className="flex flex-col gap-2 text-xs">
            <li>
              <button
                onClick={() => setRoute({ type: 'compare', slug: 'tilematch-vs-2048' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                Tile Match vs 2048
              </button>
            </li>
            <li>
              <button
                onClick={() => setRoute({ type: 'compare', slug: 'flappy-vs-slope' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                Flappy Bird vs Slope Run
              </button>
            </li>
            <li>
              <button
                onClick={() => setRoute({ type: 'guide', slug: 'how-to-play-2048' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                2048 Original Play Guide
              </button>
            </li>
            <li>
              <button
                onClick={() => setRoute({ type: 'guide', slug: 'how-to-play-flappy' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                Flappy Bird Strategy Guide
              </button>
            </li>
            <li>
              <button
                onClick={() => setRoute({ type: 'guide', slug: 'how-to-play-subway-surfers' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                Subway Surfers Masterclass
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Trust Signals & Docs */}
        <div className="flex flex-col gap-3">
          <h4 className="font-display font-semibold text-xs text-gray-900 dark:text-white uppercase tracking-wider">
            Trust & Support
          </h4>
          <ul className="flex flex-col gap-2 text-xs">
            <li>
              <button
                onClick={() => setRoute({ type: 'about' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                Platform Mission & Contact
              </button>
            </li>
            <li>
              <button
                onClick={() => setRoute({ type: 'privacy' })}
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                Privacy, Terms & Cookies
              </button>
            </li>
            <li>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                robots.txt
              </a>
            </li>
            <li>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-left text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors"
              >
                sitemap.xml
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer legalities */}
      <div className="bg-white/45 dark:bg-gray-950 py-6 border-t border-gray-150 dark:border-gray-900 text-center transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-gray-400">
          <p>© 2026 games.ai.studio. All rights reserved. Built using standard HTML5 and modern web engines.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> on Google AI Studio hosting.
          </p>
        </div>
      </div>
    </footer>
  );
};
