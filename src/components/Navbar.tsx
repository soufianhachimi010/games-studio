/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Gamepad2, Search, Menu, X, ChevronDown, Sparkles, HelpCircle } from 'lucide-react';
import { AppRoute, GameCategory } from '../types';

interface NavbarProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentRoute, 
  setRoute, 
  darkMode, 
  setDarkMode 
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      setRoute({ type: 'games', search: searchVal.trim() });
      setMobileMenuOpen(false);
    }
  };

  const categories: GameCategory[] = ['Action', 'Puzzle', 'Arcade', 'Racing', 'Strategy', '2-Player'];

  // Sync state for routes that have search
  useEffect(() => {
    if (currentRoute.type === 'games' && currentRoute.search) {
      setSearchVal(currentRoute.search);
    } else {
      setSearchVal('');
    }
  }, [currentRoute]);

  const isRouteActive = (routeType: AppRoute['type']) => {
    return currentRoute.type === routeType;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-gray-950/95 border-b border-gray-100 dark:border-gray-900 shadow-xs backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => { setRoute({ type: 'home' }); setMobileMenuOpen(false); }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-2 bg-gradient-brand text-white rounded-xl shadow-md transform group-hover:scale-105 transition-transform duration-200">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white tracking-tight">
              games<span className="text-purple-600 dark:text-purple-400">.ai.studio</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-3">
            <button
              onClick={() => setRoute({ type: 'home' })}
              className={`px-3 py-2 text-sm font-display font-medium rounded-lg transition-colors ${
                isRouteActive('home')
                  ? 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              Home
            </button>

            {/* Category Dropdown */}
            <div className="relative">
              <button
                onClick={() => setCatDropdownOpen(!catDropdownOpen)}
                onBlur={() => setTimeout(() => setCatDropdownOpen(false), 200)}
                className={`px-3 py-2 text-sm font-display font-medium rounded-lg transition-colors flex items-center gap-1 ${
                  isRouteActive('games')
                    ? 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
                }`}
              >
                Categories
                <ChevronDown className={`w-4 h-4 transition-transform ${catDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {catDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-xl py-1.5 z-50 animate-fade-in">
                  <button
                    onClick={() => setRoute({ type: 'games' })}
                    className="w-full text-left px-4 py-2 text-xs font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                  >
                    All Genres
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setRoute({ type: 'games', category: cat })}
                      className="w-full text-left px-4 py-2 text-xs font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/30 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    >
                      {cat} Games
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setRoute({ type: 'news' })}
              className={`px-3 py-2 text-sm font-display font-medium rounded-lg transition-colors ${
                isRouteActive('news') || isRouteActive('article')
                  ? 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              Gaming News
            </button>

            {/* Cognitive Benefits Link */}
            <button
              onClick={() => setRoute({ type: 'benefit', slug: 'benefits-puzzle-games' })}
              className={`px-3 py-2 text-sm font-display font-medium rounded-lg transition-colors flex items-center gap-1 ${
                isRouteActive('benefit')
                  ? 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
              Brain Power
            </button>

            <button
              onClick={() => setRoute({ type: 'faq' })}
              className={`px-3 py-2 text-sm font-display font-medium rounded-lg transition-colors flex items-center gap-1 ${
                isRouteActive('faq')
                  ? 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-950/20'
                  : 'text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              FAQ
            </button>
          </nav>

          {/* Search bar & Dark Mode */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 md:flex-initial justify-end">
            <form onSubmit={handleSearchSubmit} className="relative hidden sm:block max-w-[200px] lg:max-w-[260px] w-full">
              <input
                type="text"
                placeholder="Search free games..."
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-900 text-gray-950 dark:text-white pl-9 pr-3 py-1.5 text-xs font-sans rounded-xl border border-gray-100 dark:border-gray-800 focus:outline-hidden focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-gray-400"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </form>

            {/* Dark Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
              title={darkMode ? 'Switch to Eye-Safe Light Mode' : 'Switch to Space Indigo Dark Mode'}
            >
              {darkMode ? (
                // Sun Icon
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41zm-12.37 12.37c-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06c.39-.38.39-1.02 0-1.41z"/></svg>
              ) : (
                // Moon Icon
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24"><path d="M12.3 22c5.02 0 9.1-4.08 9.1-9.1 0-2.31-.86-4.42-2.28-6.03-.37-.42-.99-.28-1.17.26-.95 2.8-3.56 4.82-6.65 4.82-2.6 0-4.88-1.42-6.11-3.53-.28-.48-.94-.48-1.22.01C2.73 10.33 2 12.08 2 13.9 2 18.36 6.14 22 12.3 22z"/></svg>
              )}
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900 px-4 pt-2 pb-6 flex flex-col gap-3 animate-fade-in">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search free games..."
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-900 text-gray-950 dark:text-white pl-9 pr-3 py-2 text-xs font-sans rounded-xl border border-gray-100 dark:border-gray-800 focus:outline-hidden"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </form>

          {/* Nav Links */}
          <div className="flex flex-col gap-1 mt-2">
            <button
              onClick={() => { setRoute({ type: 'home' }); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 text-sm font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:text-purple-600 rounded-lg"
            >
              Home Page
            </button>
            <button
              onClick={() => { setRoute({ type: 'games' }); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 text-sm font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:text-purple-600 rounded-lg"
            >
              All Web Games
            </button>
            
            {/* Category Listing in Mobile Menu */}
            <div className="pl-3 border-l border-purple-100 dark:border-purple-950 flex flex-col gap-1 mt-1 mb-1">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setRoute({ type: 'games', category: cat }); setMobileMenuOpen(false); }}
                  className="text-left px-3 py-1.5 text-xs font-display font-medium text-gray-500 dark:text-gray-400 hover:text-purple-600"
                >
                  {cat} Games
                </button>
              ))}
            </div>

            <button
              onClick={() => { setRoute({ type: 'news' }); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 text-sm font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:text-purple-600 rounded-lg"
            >
              Gaming News & Guides
            </button>
            <button
              onClick={() => { setRoute({ type: 'benefit', slug: 'benefits-puzzle-games' }); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 text-sm font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:text-purple-600 rounded-lg flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
              Cognitive Benefits (pSEO)
            </button>
            <button
              onClick={() => { setRoute({ type: 'faq' }); setMobileMenuOpen(false); }}
              className="text-left px-3 py-2 text-sm font-display font-medium text-gray-700 dark:text-gray-200 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:text-purple-600 rounded-lg flex items-center gap-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Help & FAQ
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
