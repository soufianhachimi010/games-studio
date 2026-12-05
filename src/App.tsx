/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, Play, Calendar, Clock, Star, ArrowLeft, Send, Sparkles, 
  HelpCircle, ShieldCheck, Heart, User, Share2, AlertCircle, 
  Award, Zap, CheckCircle, ChevronDown, BookOpen, Layers, MessageSquare, Flame
} from 'lucide-react';
import { AppRoute, Game, GameCategory, Comment } from './types';
import { gamesData } from './data/gamesData';
import { newsData } from './data/newsData';
import { cognitiveBenefits, comparisons, playGuides } from './data/seoData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GameCard } from './components/GameCard';
import { PlayableGame } from './components/PlayableGame';
import { SEOHead } from './components/SEOHead';

// Dynamic routing helpers
const parseHash = (hash: string): AppRoute => {
  const cleanHash = hash.replace(/^#\/?/, '');
  if (!cleanHash) return { type: 'home' };

  const [path, queryString] = cleanHash.split('?');
  const params = new URLSearchParams(queryString || '');

  if (path === 'games') {
    const category = params.get('category') as GameCategory || undefined;
    const search = params.get('search') || undefined;
    return { type: 'games', category, search };
  }
  if (path.startsWith('game/')) {
    return { type: 'game', slug: path.replace('game/', '') };
  }
  if (path === 'news') {
    return { type: 'news' };
  }
  if (path.startsWith('news/')) {
    return { type: 'article', slug: path.replace('news/', '') };
  }
  if (path === 'about') return { type: 'about' };
  if (path === 'privacy') return { type: 'privacy' };
  if (path === 'faq') return { type: 'faq' };
  if (path.startsWith('benefits/')) {
    return { type: 'benefit', slug: path.replace('benefits/', '') };
  }
  if (path.startsWith('compare/')) {
    return { type: 'compare', slug: path.replace('compare/', '') };
  }
  if (path.startsWith('guide/')) {
    return { type: 'guide', slug: path.replace('guide/', '') };
  }

  return { type: 'home' };
};

const routeToHash = (route: AppRoute): string => {
  switch (route.type) {
    case 'home': return '#/';
    case 'games': {
      const params = new URLSearchParams();
      if (route.category) params.set('category', route.category);
      if (route.search) params.set('search', route.search);
      const query = params.toString();
      return `#/games${query ? `?${query}` : ''}`;
    }
    case 'game': return `#/game/${route.slug}`;
    case 'news': return '#/news';
    case 'article': return `#/news/${route.slug}`;
    case 'about': return '#/about';
    case 'privacy': return '#/privacy';
    case 'faq': return '#/faq';
    case 'benefit': return `#/benefits/${route.slug}`;
    case 'compare': return `#/compare/${route.slug}`;
    case 'guide': return `#/guide/${route.slug}`;
  }
};

export default function App() {
  const [route, setRouteState] = useState<AppRoute>({ type: 'home' });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check initial preference
    return localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Listener for hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setRouteState(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };

    // Parse initially
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update HTML class for dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Route dispatcher
  const navigateTo = (nextRoute: AppRoute) => {
    window.location.hash = routeToHash(nextRoute);
  };

  // State for dynamic user-authored reviews
  const [commentsDb, setCommentsDb] = useState<Record<string, Comment[]>>({
    'flappy-bird-clone': [
      { id: '1', username: 'PixelKnight', rating: 5, date: 'July 11, 2026', text: 'This flappy bird clone is butter smooth! Frame rates on my phone are stellar. Best way to kill a break.' },
      { id: '2', username: 'RetroQueen', rating: 4, date: 'July 09, 2026', text: 'Punishingly difficult but so addictive! Love the web audio synth sounds. Reached 18 points today.' }
    ],
    '2048-original': [
      { id: '3', username: 'MathWiz', rating: 5, date: 'July 12, 2026', text: 'The corner-locking method works perfectly. Just secured my first 4096 tile. Fantastic layout and keyboard binding support!' }
    ]
  });

  const [commentName, setCommentName] = useState('');
  const [commentRating, setCommentRating] = useState(5);
  const [commentText, setCommentText] = useState('');
  const [commentFeedback, setCommentFeedback] = useState(false);

  const handleAddComment = (gameSlug: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      username: commentName.trim(),
      rating: commentRating,
      date: 'Today',
      text: commentText.trim()
    };

    setCommentsDb(prev => ({
      ...prev,
      [gameSlug]: [newComment, ...(prev[gameSlug] || [])]
    }));

    setCommentName('');
    setCommentRating(5);
    setCommentText('');
    setCommentFeedback(true);
    setTimeout(() => setCommentFeedback(false), 3000);
  };

  // Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactFeedback, setContactFeedback] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim() && contactEmail.trim() && contactMsg.trim()) {
      setContactFeedback(true);
      setContactName('');
      setContactEmail('');
      setContactMsg('');
      setTimeout(() => setContactFeedback(false), 4000);
    }
  };

  // Active Category Filtering
  const [activeSearch, setActiveSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<GameCategory | 'All'>('All');
  const [activeSort, setActiveSort] = useState<'Popular' | 'Rating' | 'Alphabetical'>('Popular');

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      
      {/* Dynamic technical SEO tags injection */}
      <SEOHead route={route} />

      {/* Top sticky Navbar */}
      <Navbar 
        currentRoute={route} 
        setRoute={navigateTo} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* HOMEPAGE VIEW */}
        {route.type === 'home' && (
          <div className="flex flex-col gap-12 animate-fade-in">
            
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-6 sm:p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 glow-brand">
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-800/30 via-slate-900 to-slate-950 -z-1" />
              
              <div className="flex-1 max-w-xl text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-mono font-bold text-purple-400 mb-4 animate-pulse">
                  <Flame className="w-3.5 h-3.5" /> 100% Free HTML5 Gaming Portal
                </div>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight">
                  Play the Best Free Online Games <span className="text-transparent bg-clip-text bg-gradient-brand">— No Download Required</span>
                </h1>
                <p className="text-gray-300 text-sm sm:text-base mt-4 leading-relaxed">
                  Welcome to <span className="text-purple-400 font-semibold">games.ai.studio</span>, your premium destination for high-refresh web games. Instantly play retro classics, logical puzzles, high-speed racers, and cooperative strategies, and read the latest developer insights.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center md:justify-start">
                  <button
                    onClick={() => navigateTo({ type: 'games' })}
                    className="px-6 py-3 bg-gradient-brand text-white font-display font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-purple-500/20"
                  >
                    <Play className="w-4.5 h-4.5 fill-current" /> Browse All 17 Games
                  </button>
                  <button
                    onClick={() => navigateTo({ type: 'game', slug: 'flappy-bird-clone' })}
                    className="px-6 py-3 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-purple-300 hover:text-purple-200 font-display font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4.5 h-4.5 text-yellow-500" /> Play Flappy Bird Reborn
                  </button>
                </div>
              </div>

              {/* Spotlight card */}
              <div className="w-full max-w-[340px] bg-slate-950/80 backdrop-blur-md rounded-2xl p-5 border border-slate-800 relative group">
                <div className="absolute top-3 right-3 bg-purple-600 text-white text-[9px] font-bold font-mono px-2 py-0.5 rounded-md uppercase tracking-wider">
                  Spotlight Game
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=600&q=80" 
                  alt="Spotlight puzzle game thumbnail"
                  className="w-full aspect-video object-cover rounded-xl border border-slate-800"
                />
                <h3 className="font-display font-bold text-gray-100 text-base mt-3.5">
                  Tile Match Puzzle
                </h3>
                <p className="text-gray-400 text-xs mt-1.5 line-clamp-2">
                  Test your focus! Find pairs of colorful matching items on an adaptive grid before time expires. Fully playable on desktop and mobile.
                </p>
                <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-slate-900">
                  <div className="flex items-center gap-1 text-xs text-yellow-400 font-mono font-bold">
                    <Star className="w-4 h-4 fill-current text-yellow-400" /> 4.7/5
                  </div>
                  <button
                    onClick={() => navigateTo({ type: 'game', slug: 'tile-match-puzzle' })}
                    className="px-4 py-1.5 bg-purple-600 text-white font-display font-semibold text-xs rounded-lg hover:bg-purple-500 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    Play Free <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              </div>
            </section>

            {/* Main Content Layout with Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Latest Games Grid (Col 1-8) */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-extrabold text-2xl tracking-tight text-gray-900 dark:text-white">
                    Featured Free-To-Play Games
                  </h2>
                  <button 
                    onClick={() => navigateTo({ type: 'games' })}
                    className="text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    View All Games &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {gamesData.slice(0, 6).map(game => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      onPlayClick={() => navigateTo({ type: 'game', slug: game.slug })} 
                    />
                  ))}
                </div>
              </div>

              {/* Sidebar: Trending & Newsletter (Col 9-12) */}
              <aside className="lg:col-span-4 flex flex-col gap-8">
                
                {/* Trending Section */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                  <h3 className="font-display font-extrabold text-base tracking-tight text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850 flex items-center gap-1.5">
                    <Flame className="w-4.5 h-4.5 text-purple-600 dark:text-purple-400 fill-purple-600/10" /> 
                    Trending Searches Today
                  </h3>
                  
                  <div className="flex flex-col gap-3.5">
                    {gamesData.slice(6, 11).map((game, i) => (
                      <div 
                        key={game.id} 
                        onClick={() => navigateTo({ type: 'game', slug: game.slug })}
                        className="flex items-center gap-3.5 cursor-pointer group"
                      >
                        <span className="font-mono font-black text-gray-300 dark:text-gray-700 text-lg tracking-tight group-hover:text-purple-600 transition-colors w-4">
                          {i + 1}
                        </span>
                        <img 
                          src={game.thumbnail} 
                          alt={`Thumbnail preview of trending game ${game.title}`}
                          className="w-12 aspect-[16/10] object-cover rounded-lg bg-gray-100 border border-gray-100 dark:border-gray-800"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                            {game.title}
                          </h4>
                          <span className="text-[10px] font-mono text-gray-400">
                            {game.category} &bull; {game.playCount} Plays
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sidebar 300x250 Ad placeholder */}
                <ins className="adsbygoogle block bg-gray-100 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-800 p-4 text-center rounded-2xl text-gray-400 text-xs font-mono min-h-[250px] flex flex-col items-center justify-center gap-1" style={{ display: 'block' }} data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="9876543210">
                  <span className="text-gray-500 font-sans font-semibold">ADVERTISEMENT</span>
                  <span>Ad Slot - 300x250 Medium Rectangle</span>
                </ins>

                {/* News Snippet Section */}
                <div className="bg-purple-600/5 dark:bg-purple-950/10 rounded-2xl p-5 border border-purple-500/10 shadow-xs flex flex-col gap-4">
                  <h3 className="font-display font-extrabold text-base tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5">
                    <BookOpen className="w-4.5 h-4.5 text-purple-600 dark:text-purple-400" />
                    Latest Gaming News
                  </h3>
                  
                  <div className="flex flex-col gap-4">
                    {newsData.slice(0, 2).map(art => (
                      <div 
                        key={art.id} 
                        onClick={() => navigateTo({ type: 'article', slug: art.slug })}
                        className="cursor-pointer group"
                      >
                        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400">
                          <span>{art.date}</span>
                          <span>&bull;</span>
                          <span>{art.readTime}</span>
                        </div>
                        <h4 className="font-display font-bold text-xs sm:text-sm text-gray-950 dark:text-white mt-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-2">
                          {art.title}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>

            {/* Static FAQ Accordion (For SEO Crawlers / FAQPage Schema) */}
            <section className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-gray-900 dark:text-white tracking-tight mb-6">
                Frequently Asked Questions — games.ai.studio Help
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                    Are the games on games.ai.studio truly free?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                    Yes, absolutely. Every game listed in our directory is 100% free-to-play directly in your web browser. There are no registration forms, no subscription fees, and no heavy client downloads needed.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                    Can I play games.ai.studio games on mobile devices?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                    Yes! Our portal is fully optimized for mobile hardware. All core games use touch-friendly PointerEvent systems, adapting fluidly to smartphones, school Chromebooks, and widescreen smart TVs.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                    How does the browser engine handle high refresh rates?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                    Our self-contained games use standard HTML5 Canvas rendering and `requestAnimationFrame`. This lets the gameplay run natively at your device\'s hardware refresh limits (60Hz, 90Hz, or 120Hz) with 60fps responsiveness.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                    Do I need to install any flash players or extensions?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                    No. Legacy plugins like Adobe Flash are completely obsolete. games.ai.studio uses exclusively modern vanilla HTML5, WebGL contexts, and WebAssembly packages which run natively in any up-to-date web browser.
                  </p>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* GAMES LIBRARY VIEW */}
        {route.type === 'games' && (
          <div className="flex flex-col gap-8 animate-fade-in">
            
            {/* Header Title */}
            <div>
              <h1 className="font-display font-extrabold text-3xl tracking-tight text-gray-900 dark:text-white">
                Web Games Library
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1.5">
                Explore our directory of 17 premium, responsive HTML5-grade games. Play immediately with zero lag or downloads.
              </p>
            </div>

            {/* Filter Tools Panel */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
              
              {/* Category tags */}
              <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
                {['All', 'Action', 'Puzzle', 'Arcade', 'Racing', 'Strategy', '2-Player'].map(cat => {
                  const isSelected = (cat === 'All' && activeCategory === 'All') || (cat === activeCategory);
                  return (
                    <button
                      key={cat}
                      onClick={() => {
                        setActiveCategory(cat as any);
                        navigateTo({ type: 'games', category: cat === 'All' ? undefined : cat as GameCategory, search: activeSearch || undefined });
                      }}
                      className={`px-3 py-1.5 text-xs font-display font-semibold rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                          : 'bg-stone-50 border-gray-100 text-gray-600 dark:bg-gray-850 dark:border-gray-800 dark:text-gray-300 hover:border-purple-300 hover:text-purple-600'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort */}
              <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
                <div className="relative flex-1 md:w-48 lg:w-56">
                  <input
                    type="text"
                    placeholder="Search titles..."
                    value={activeSearch}
                    onChange={e => {
                      setActiveSearch(e.target.value);
                      navigateTo({ type: 'games', category: activeCategory === 'All' ? undefined : activeCategory, search: e.target.value || undefined });
                    }}
                    className="w-full bg-stone-50 dark:bg-gray-850 text-gray-950 dark:text-white pl-8 pr-3 py-1.5 text-xs font-sans rounded-lg border border-gray-100 dark:border-gray-800 focus:outline-hidden"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>

                <select
                  value={activeSort}
                  onChange={e => setActiveSort(e.target.value as any)}
                  className="bg-stone-50 dark:bg-gray-850 text-gray-950 dark:text-white text-xs font-display font-medium px-2.5 py-1.5 rounded-lg border border-gray-100 dark:border-gray-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="Popular">Sort by popular</option>
                  <option value="Rating">Sort by rating</option>
                  <option value="Alphabetical">Sort A-Z</option>
                </select>
              </div>

            </div>

            {/* List Results */}
            {(() => {
              // Filters
              let filtered = [...gamesData];
              
              // Category filter
              const catFromRoute = route.category;
              const searchFromRoute = route.search;

              if (catFromRoute) {
                filtered = filtered.filter(g => g.category === catFromRoute);
                if (activeCategory !== catFromRoute) setActiveCategory(catFromRoute);
              } else {
                if (activeCategory !== 'All') setActiveCategory('All');
              }

              // Search filter
              if (searchFromRoute) {
                filtered = filtered.filter(g => g.title.toLowerCase().includes(searchFromRoute.toLowerCase()) || g.description.toLowerCase().includes(searchFromRoute.toLowerCase()));
                if (activeSearch !== searchFromRoute) setActiveSearch(searchFromRoute);
              } else {
                if (activeSearch !== '') setActiveSearch('');
              }

              // Sorter
              if (activeSort === 'Rating') {
                filtered.sort((a, b) => b.rating - a.rating);
              } else if (activeSort === 'Alphabetical') {
                filtered.sort((a, b) => a.title.localeCompare(b.title));
              } else {
                // Popular: sort by playcount numerical mock values
                const toNum = (p: string) => Number(p.replace('M', '000000').replace('K', '000'));
                filtered.sort((a, b) => toNum(b.playCount) - toNum(a.playCount));
              }

              if (filtered.length === 0) {
                return (
                  <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-150/80 dark:border-gray-850">
                    <AlertCircle className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">
                      No matching games found
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1 max-w-sm mx-auto">
                      We couldn\'t find any games matching "{searchFromRoute}". Try resetting your category filters or search parameters.
                    </p>
                    <button
                      onClick={() => navigateTo({ type: 'games' })}
                      className="mt-4 px-4 py-2 bg-gradient-brand text-white font-display font-semibold text-xs rounded-lg hover:opacity-95 cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filtered.map(game => (
                    <GameCard
                      key={game.id}
                      game={game}
                      onPlayClick={() => navigateTo({ type: 'game', slug: game.slug })}
                    />
                  ))}
                </div>
              );
            })()}

          </div>
        )}

        {/* GAME DETAIL PLAY VIEW */}
        {route.type === 'game' && (() => {
          const game = gamesData.find(g => g.slug === route.slug);
          if (!game) {
            return (
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-150/80 dark:border-gray-850 animate-fade-in">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">
                  Game Not Found
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-1 mb-4">
                  The requested game slug "{route.slug}" could not be located in our directory.
                </p>
                <button
                  onClick={() => navigateTo({ type: 'games' })}
                  className="px-4 py-2 bg-gradient-brand text-white font-display font-semibold text-xs rounded-lg"
                >
                  Return to Library
                </button>
              </div>
            );
          }

          // Related recommended games (same category, excluding current)
          const relatedGames = gamesData
            .filter(g => g.category === game.category && g.id !== game.id)
            .slice(0, 3);

          return (
            <div className="flex flex-col gap-8 animate-fade-in">
              {/* Back breadcrumbs */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigateTo({ type: 'games' })}
                  className="inline-flex items-center gap-1 text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Games Library
                </button>
                <span className="text-[11px] text-gray-400 font-mono">
                  COPPA Compliant Safe Gameplay
                </span>
              </div>

              {/* Active Play Area */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Embedded Game Screen Frame (Col 1-8) */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                  {game.hasRealGame && game.hasRealGame !== 'iframe' ? (
                    // Playable Local Game built in React!
                    <PlayableGame gameSlug={game.hasRealGame} />
                  ) : (
                    // Iframe sandbox embed or placeholder
                    <div className="w-full bg-gray-950 rounded-2xl overflow-hidden border border-gray-900 shadow-2xl relative">
                      <div className="bg-gray-950 px-4 py-3 flex items-center gap-2 border-b border-gray-900 text-gray-300">
                        <Gamepad className="w-4 h-4 text-purple-500" />
                        <span className="font-display font-bold text-xs uppercase tracking-wider">{game.title} Sandbox Embed</span>
                      </div>
                      
                      {/* Active iframe screen */}
                      <div className="aspect-[16/10] w-full relative">
                        {game.iframeUrl ? (
                          <iframe
                            src={game.iframeUrl}
                            title={`Playable iframe for ${game.title}`}
                            className="w-full h-full border-0 bg-black"
                            allowFullScreen
                            loading="lazy"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-6 text-center text-white">
                            <Gamepad className="w-14 h-14 text-purple-500 mb-3 animate-bounce" />
                            <h3 className="font-display font-extrabold text-lg uppercase tracking-wide">
                              HTML5 Game Loaded
                            </h3>
                            <p className="text-gray-400 text-xs max-w-sm mt-1.5 leading-relaxed">
                              This sandbox emulator successfully loaded {game.title}. Engage utilizing the controls diagram mapped below.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Title & Description Panel */}
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-850">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 rounded-md text-[10px] font-display font-bold uppercase tracking-wider">
                            {game.category}
                          </span>
                          <div className="flex items-center gap-0.5 text-xs text-yellow-500 font-mono font-bold">
                            <Star className="w-3.5 h-3.5 fill-current text-yellow-400" />
                            <span>{game.rating.toFixed(1)}</span>
                          </div>
                        </div>
                        <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
                          {game.title}
                        </h1>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
                        <div>
                          Playcount: <span className="text-purple-600 dark:text-purple-400 font-bold">{game.playCount}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick navigation to programmatic SEO sibling guides */}
                    {(game.benefitsSlug || game.comparisonSlug || game.guideSlug) && (
                      <div className="p-4 bg-purple-600/5 dark:bg-purple-950/10 border border-purple-500/10 rounded-2xl flex flex-wrap gap-3 items-center">
                        <span className="text-xs font-display font-bold text-purple-700 dark:text-purple-400">
                          ⚡ Related Resources:
                        </span>
                        {game.benefitsSlug && (
                          <button
                            onClick={() => navigateTo({ type: 'benefit', slug: game.benefitsSlug! })}
                            className="px-3 py-1 bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-800 rounded-lg text-[11px] font-display font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                          >
                            Cognitive Benefits
                          </button>
                        )}
                        {game.comparisonSlug && (
                          <button
                            onClick={() => navigateTo({ type: 'compare', slug: game.comparisonSlug! })}
                            className="px-3 py-1 bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-800 rounded-lg text-[11px] font-display font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                          >
                            Game VS Game
                          </button>
                        )}
                        {game.guideSlug && (
                          <button
                            onClick={() => navigateTo({ type: 'guide', slug: game.guideSlug! })}
                            className="px-3 py-1 bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-800 rounded-lg text-[11px] font-display font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                          >
                            Tips & Tricks
                          </button>
                        )}
                      </div>
                    )}

                    <div className="flex flex-col gap-2">
                      <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                        About this Game
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                        {game.description}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                        Controls Mapping Diagram
                      </h3>
                      <div className="bg-stone-50 dark:bg-gray-950 p-4 rounded-2xl border border-gray-100 dark:border-gray-900 text-xs font-mono leading-relaxed text-gray-600 dark:text-gray-300">
                        {game.controls}
                      </div>
                    </div>

                  </div>

                  {/* Interactive Comments Review Panel */}
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
                    <div>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
                        <MessageSquare className="w-5 h-5 text-purple-600" />
                        Player Reviews & Activity Feed
                      </h3>
                      <p className="text-gray-400 text-xs mt-0.5">
                        Read player evaluations and submit your own rating to the live activity feed.
                      </p>
                    </div>

                    {/* Submission Form */}
                    <form onSubmit={(e) => handleAddComment(game.slug, e)} className="flex flex-col gap-4 p-4 bg-stone-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-900 rounded-2xl">
                      <h4 className="font-display font-bold text-xs text-gray-800 dark:text-gray-300 uppercase tracking-wider">
                        Submit Your Player Review
                      </h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-gray-500">Player Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. SpeedRunner42"
                            value={commentName}
                            onChange={e => setCommentName(e.target.value)}
                            className="bg-white dark:bg-gray-900 text-xs sm:text-sm px-3 py-2 rounded-xl border border-gray-150 dark:border-gray-800 focus:outline-hidden focus:ring-1 focus:ring-purple-500 text-gray-950 dark:text-white"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-gray-500">Score Rating</label>
                          <select
                            value={commentRating}
                            onChange={e => setCommentRating(Number(e.target.value))}
                            className="bg-white dark:bg-gray-900 text-xs sm:text-sm px-3 py-2 rounded-xl border border-gray-150 dark:border-gray-800 focus:outline-hidden text-gray-950 dark:text-white"
                          >
                            <option value="5">⭐⭐⭐⭐⭐ Excellent (5 Stars)</option>
                            <option value="4">⭐⭐⭐⭐ Great (4 Stars)</option>
                            <option value="3">⭐⭐⭐ Good (3 Stars)</option>
                            <option value="2">⭐⭐ Fair (2 Stars)</option>
                            <option value="1">⭐ Poor (1 Star)</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-gray-500">Comment Review</label>
                        <textarea
                          required
                          rows={3}
                          placeholder="What did you like about the controls? What was your high score?"
                          value={commentText}
                          onChange={e => setCommentText(e.target.value)}
                          className="bg-white dark:bg-gray-900 text-xs sm:text-sm px-3 py-2 rounded-xl border border-gray-150 dark:border-gray-800 focus:outline-hidden focus:ring-1 focus:ring-purple-500 text-gray-950 dark:text-white"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-4 mt-1">
                        {commentFeedback ? (
                          <div className="text-[11px] text-green-600 dark:text-green-400 font-mono flex items-center gap-1 animate-fade-in">
                            <CheckCircle className="w-3.5 h-3.5" /> Review submitted to the live queue!
                          </div>
                        ) : <div />}
                        <button
                          type="submit"
                          className="px-5 py-2.5 bg-gradient-brand text-white text-xs font-display font-bold rounded-xl hover:opacity-95 cursor-pointer flex items-center gap-1.5 shadow"
                        >
                          <Send className="w-3.5 h-3.5" /> Submit Review
                        </button>
                      </div>
                    </form>

                    {/* Feed Output */}
                    <div className="flex flex-col gap-4">
                      {((commentsDb[game.slug]) || []).length === 0 ? (
                        <p className="text-gray-400 text-xs italic">No player reviews submitted yet. Be the first to share your rating!</p>
                      ) : (
                        ((commentsDb[game.slug]) || []).map(comment => (
                          <div 
                            key={comment.id}
                            className="p-4 bg-stone-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-850 rounded-2xl flex flex-col gap-1.5 animate-fade-in"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white">
                                  {comment.username}
                                </span>
                                <span className="text-[10px] text-gray-400 font-mono">{comment.date}</span>
                              </div>
                              <div className="flex items-center text-[10px] text-yellow-500">
                                {Array.from({ length: comment.rating }).map((_, k) => (
                                  <Star key={k} className="w-3 h-3 fill-current" />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                              {comment.text}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>

                {/* Sidebar related widgets (Col 9-12) */}
                <aside className="lg:col-span-4 flex flex-col gap-8">
                  
                  {/* Related Games */}
                  {relatedGames.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                      <h3 className="font-display font-extrabold text-base tracking-tight text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850">
                        Related {game.category} Games
                      </h3>
                      
                      <div className="flex flex-col gap-4">
                        {relatedGames.map(rel => (
                          <div 
                            key={rel.id}
                            onClick={() => navigateTo({ type: 'game', slug: rel.slug })}
                            className="flex items-center gap-3 cursor-pointer group"
                          >
                            <img 
                              src={rel.thumbnail} 
                              alt={`Thumbnail of related game ${rel.title}`}
                              className="w-16 aspect-[16/10] object-cover rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors truncate">
                                {rel.title}
                              </h4>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] text-gray-400">{rel.playCount} Plays</span>
                                <span className="text-[10px] text-gray-400">&bull;</span>
                                <span className="text-[10px] text-yellow-500 font-bold flex items-center gap-0.5">
                                  <Star className="w-3 h-3 fill-current" /> {rel.rating}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Sidebar 300x250 Ad placeholder */}
                  <ins className="adsbygoogle block bg-gray-100 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-800 p-4 text-center rounded-2xl text-gray-400 text-xs font-mono min-h-[250px] flex flex-col items-center justify-center gap-1" style={{ display: 'block' }} data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="9876543210">
                    <span className="text-gray-500 font-sans font-semibold">ADVERTISEMENT</span>
                    <span>Ad Slot - 300x250 Medium Rectangle</span>
                  </ins>

                  {/* Cognitive benefits teaser */}
                  <div className="p-5 bg-purple-600/5 border border-purple-500/10 rounded-2xl flex flex-col gap-3">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-5 h-5 text-purple-600" />
                      <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                        Cognitive Evaluation
                      </h3>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                      Did you know playing {game.category} games can stimulate key neuroplasticity areas in your parietal lobe, improving spatial search speed? Read our full scientific cognitive evaluation breakdown.
                    </p>
                    <button
                      onClick={() => navigateTo({ type: 'benefit', slug: game.category === 'Puzzle' ? 'benefits-puzzle-games' : game.category === 'Action' ? 'benefits-action-games' : 'benefits-strategy-games' })}
                      className="text-left text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      Read cognitive breakdown &rarr;
                    </button>
                  </div>

                </aside>
              </div>

            </div>
          );
        })()}

        {/* NEWS LIST VIEW */}
        {route.type === 'news' && (
          <div className="flex flex-col gap-10 animate-fade-in">
            
            {/* Header Title */}
            <div>
              <h1 className="font-display font-extrabold text-3xl tracking-tight text-gray-900 dark:text-white">
                Gaming News & Guides Portal
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1.5">
                Stay informed with deep-dive technical hardware assessments, independent developer spotlights, and browser speed-run tips.
              </p>
            </div>

            {/* Featured Article Box */}
            {(() => {
              const featured = newsData.find(a => a.isFeatured) || newsData[0];
              return (
                <section 
                  onClick={() => navigateTo({ type: 'article', slug: featured.slug })}
                  className="bg-slate-900 text-white rounded-3xl overflow-hidden border border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 grid grid-cols-1 md:grid-cols-12 cursor-pointer group"
                >
                  <div className="md:col-span-7 aspect-video md:aspect-auto overflow-hidden bg-slate-950 relative">
                    <img 
                      src={featured.thumbnail} 
                      alt={`Featured article illustration for ${featured.title}`}
                      className="w-full h-full object-cover transform group-hover:scale-104 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-purple-600 text-white text-[10px] font-bold font-mono px-2.5 py-1 rounded-lg uppercase tracking-wider">
                      Featured Post
                    </div>
                  </div>
                  
                  <div className="md:col-span-5 p-6 sm:p-10 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-purple-300 uppercase font-bold tracking-wider">
                        <span>{featured.category}</span>
                        <span>&bull;</span>
                        <span>{featured.readTime}</span>
                      </div>
                      <h2 className="font-display font-extrabold text-xl sm:text-2xl leading-snug text-gray-100 group-hover:text-purple-300 transition-colors">
                        {featured.title}
                      </h2>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {featured.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-6 border-t border-slate-850">
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={featured.author.avatar} 
                          alt={`Avatar of author ${featured.author.name}`}
                          className="w-9 h-9 rounded-full object-cover border border-slate-800 bg-slate-850"
                        />
                        <div>
                          <div className="font-display font-bold text-xs text-gray-200">{featured.author.name}</div>
                          <div className="text-[9px] text-gray-400 font-sans">{featured.author.role}</div>
                        </div>
                      </div>
                      <span className="text-xs font-display font-bold text-purple-400">Read More &rarr;</span>
                    </div>
                  </div>
                </section>
              );
            })()}

            {/* Content list with sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Remaining Articles List (Col 1-8) */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white pb-3 border-b border-gray-150 dark:border-gray-850">
                  More From games.ai.studio Editorial
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {newsData.filter(a => !a.isFeatured).map(art => (
                    <div 
                      key={art.id}
                      onClick={() => navigateTo({ type: 'article', slug: art.slug })}
                      className="bg-white dark:bg-gray-900 border border-gray-150/80 dark:border-gray-800 rounded-2xl p-4 cursor-pointer group flex flex-col justify-between h-full hover:shadow-xl transition-all"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="aspect-[16/10] bg-gray-100 dark:bg-gray-950 rounded-xl overflow-hidden relative">
                          <img 
                            src={art.thumbnail} 
                            alt={`Thumbnail for ${art.title}`}
                            className="w-full h-full object-cover transform group-hover:scale-104 transition-transform duration-500"
                          />
                          <span className="absolute top-2 left-2 bg-black/40 text-white text-[9px] font-bold font-mono px-2 py-0.5 rounded-md">
                            {art.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400">
                          <span>{art.date}</span>
                          <span>&bull;</span>
                          <span>{art.readTime}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm sm:text-base text-gray-950 dark:text-white group-hover:text-purple-600 transition-colors line-clamp-2">
                          {art.title}
                        </h4>
                        <p className="text-gray-500 dark:text-gray-400 text-xs line-clamp-2 leading-relaxed">
                          {art.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-850">
                        <span className="text-[11px] font-display font-bold text-gray-600 dark:text-gray-300">
                          By {art.author.name}
                        </span>
                        <span className="text-xs font-display font-bold text-purple-600 dark:text-purple-400">Read &rarr;</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Simulated Pagination bar */}
                <div className="flex items-center justify-center gap-1.5 py-4">
                  <button className="px-3.5 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-display font-bold shadow-sm">1</button>
                  <button className="px-3.5 py-1.5 bg-white dark:bg-gray-900 hover:bg-purple-50 text-gray-600 dark:text-gray-300 rounded-lg text-xs font-display border border-gray-150/80 dark:border-gray-800 transition-colors cursor-not-allowed" disabled>2</button>
                  <button className="px-3.5 py-1.5 bg-white dark:bg-gray-900 hover:bg-purple-50 text-gray-600 dark:text-gray-300 rounded-lg text-xs font-display border border-gray-150/80 dark:border-gray-800 transition-colors cursor-not-allowed" disabled>3</button>
                  <span className="text-xs text-gray-400 px-1 font-mono">...</span>
                  <button className="px-3.5 py-1.5 bg-white dark:bg-gray-900 hover:bg-purple-50 text-gray-600 dark:text-gray-300 rounded-lg text-xs font-display border border-gray-150/80 dark:border-gray-800 transition-colors cursor-not-allowed" disabled>&rarr;</button>
                </div>

              </div>

              {/* Sidebar trust elements (Col 9-12) */}
              <aside className="lg:col-span-4 flex flex-col gap-8">
                
                {/* E-E-A-T signals box */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-3.5">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-600" />
                    <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                      Editorial Integrity
                    </h3>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                    Our news content is rigorously investigated by professional software engineers, hardware analysts, and educators. We never use AI generation for news copy. Every review undergoes fact-checking by our senior peer editorial board before indexing.
                  </p>
                </div>

                {/* Sidebar 300x250 Ad placeholder */}
                <ins className="adsbygoogle block bg-gray-100 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-800 p-4 text-center rounded-2xl text-gray-400 text-xs font-mono min-h-[250px] flex flex-col items-center justify-center gap-1" style={{ display: 'block' }} data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="9876543210">
                  <span className="text-gray-500 font-sans font-semibold">ADVERTISEMENT</span>
                  <span>Ad Slot - 300x250 Medium Rectangle</span>
                </ins>

                {/* Tips & Guides sidebar list */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850 flex items-center gap-1.5">
                    <BookOpen className="w-4.5 h-4.5 text-purple-600" />
                    Speed-run Tips & Guides
                  </h3>
                  <div className="flex flex-col gap-3">
                    {playGuides.map(g => (
                      <div 
                        key={g.slug}
                        onClick={() => navigateTo({ type: 'guide', slug: g.slug })}
                        className="cursor-pointer group flex items-start gap-2.5"
                      >
                        <div className="p-1.5 bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 rounded-lg shrink-0 mt-0.5">
                          <Zap className="w-3.5 h-3.5 fill-current" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-1">
                            {g.gameTitle} Tips
                          </h4>
                          <span className="text-[10px] text-gray-400">Step-by-step level guides</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </aside>
            </div>

          </div>
        )}

        {/* NEWS INDIVIDUAL ARTICLE VIEW */}
        {route.type === 'article' && (() => {
          const art = newsData.find(a => a.slug === route.slug);
          if (!art) {
            return (
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-150/80 dark:border-gray-850 animate-fade-in">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-base">
                  Article Not Found
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-1 mb-4">
                  The requested article slug "{route.slug}" could not be located in our directory.
                </p>
                <button
                  onClick={() => navigateTo({ type: 'news' })}
                  className="px-4 py-2 bg-gradient-brand text-white font-display font-semibold text-xs rounded-lg animate-pulse"
                >
                  Return to News Portal
                </button>
              </div>
            );
          }

          // Recommended related news
          const relatedNews = newsData
            .filter(n => n.id !== art.id)
            .slice(0, 2);

          return (
            <div className="flex flex-col gap-8 animate-fade-in">
              {/* Back to news button */}
              <button
                onClick={() => navigateTo({ type: 'news' })}
                className="inline-flex items-center gap-1 text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to News Portal
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Full Article Text Block (Col 1-8) */}
                <article className="lg:col-span-8 bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
                  
                  {/* Article Metadata info */}
                  <div className="flex flex-col gap-3 pb-6 border-b border-gray-100 dark:border-gray-850">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 rounded-md text-[10px] font-display font-bold uppercase tracking-wider">
                        {art.category}
                      </span>
                      <span className="text-gray-300 dark:text-gray-700">|</span>
                      <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
                        <Clock className="w-3.5 h-3.5 text-gray-400" /> {art.readTime}
                      </div>
                    </div>

                    <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight text-gray-900 dark:text-white tracking-tight">
                      {art.title}
                    </h1>

                    {art.factCheckedBy && (
                      <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span>Fact Checked & Peer Reviewed by {art.factCheckedBy}</span>
                      </div>
                    )}
                  </div>

                  {/* Hero Banner image inside article */}
                  <div className="aspect-[16/9] bg-gray-50 dark:bg-slate-950 rounded-2xl overflow-hidden relative border border-gray-100 dark:border-gray-850">
                    <img 
                      src={art.thumbnail} 
                      alt={`Illustration banner for the news article: ${art.title}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Body paragraphs */}
                  <div className="flex flex-col gap-5 text-gray-700 dark:text-gray-300 text-xs sm:text-sm sm:leading-relaxed leading-relaxed font-sans">
                    {art.content.slice(0, 2).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}

                    {/* Inline Billboard AdSense slot placeholder after 2nd paragraph */}
                    <ins className="adsbygoogle block bg-gray-50 dark:bg-gray-950 border border-dashed border-gray-200 dark:border-gray-800 p-4 text-center rounded-2xl text-gray-400 text-xs my-3 font-mono min-h-[90px] flex flex-col items-center justify-center gap-0.5" style={{ display: 'block' }} data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="1234567890">
                      <span className="text-gray-500 font-sans font-semibold">SPONSORED RESOURCING</span>
                      <span>Ad Unit - 728x90 Billboard</span>
                    </ins>

                    {art.content.slice(2).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {/* Share button simulation */}
                  <div className="flex items-center gap-3 py-4 border-t border-b border-gray-100 dark:border-gray-850 mt-4">
                    <span className="text-xs font-display font-semibold text-gray-500">Share this post:</span>
                    <button 
                      onClick={() => alert(`Link copied to clipboard: https://games.ai.studio/#/news/${art.slug}`)}
                      className="p-2 bg-gray-150/60 dark:bg-gray-800 rounded-xl hover:bg-purple-600 hover:text-white text-gray-500 dark:text-gray-300 transition-all flex items-center justify-center gap-1.5 text-xs font-display cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" /> Copy link
                    </button>
                  </div>

                  {/* Detailed Author Bio Box */}
                  <div className="bg-stone-50 dark:bg-gray-950 p-5 rounded-2xl border border-gray-100 dark:border-gray-900 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                    <img 
                      src={art.author.avatar} 
                      alt={`Avatar profile of ${art.author.name}`}
                      className="w-16 h-16 rounded-full object-cover bg-gray-100 border border-gray-250 shrink-0"
                    />
                    <div className="text-center sm:text-left min-w-0">
                      <div className="font-display font-bold text-sm text-gray-950 dark:text-white">
                        {art.author.name}
                      </div>
                      <div className="text-[10px] text-purple-600 dark:text-purple-400 font-display uppercase tracking-wider font-semibold">
                        {art.author.role}
                      </div>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1.5 leading-relaxed">
                        {art.author.bio}
                      </p>
                    </div>
                  </div>

                </article>

                {/* Sidebar related articles widget (Col 9-12) */}
                <aside className="lg:col-span-4 flex flex-col gap-8">
                  
                  {/* Related News list */}
                  {relatedNews.length > 0 && (
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                      <h3 className="font-display font-extrabold text-base tracking-tight text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850">
                        Related News Posts
                      </h3>
                      
                      <div className="flex flex-col gap-4">
                        {relatedNews.map(rel => (
                          <div 
                            key={rel.id}
                            onClick={() => navigateTo({ type: 'article', slug: rel.slug })}
                            className="cursor-pointer group flex flex-col gap-2"
                          >
                            <img 
                              src={rel.thumbnail} 
                              alt={`Thumbnail for related post ${rel.title}`}
                              className="w-full aspect-video object-cover rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50"
                            />
                            <div>
                              <h4 className="font-display font-bold text-xs sm:text-sm text-gray-950 dark:text-white group-hover:text-purple-600 transition-colors line-clamp-2">
                                {rel.title}
                              </h4>
                              <span className="text-[10px] text-gray-400 mt-1 block">{rel.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ad widget placeholder */}
                  <ins className="adsbygoogle block bg-gray-100 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-800 p-4 text-center rounded-2xl text-gray-400 text-xs font-mono min-h-[250px] flex flex-col items-center justify-center gap-1" style={{ display: 'block' }} data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" data-ad-slot="9876543210">
                    <span className="text-gray-500 font-sans font-semibold">ADVERTISEMENT</span>
                    <span>Ad Slot - 300x250 Medium Rectangle</span>
                  </ins>

                </aside>
              </div>

            </div>
          );
        })()}

        {/* PROGRAMMATIC SEO 1: COGNITIVE BENEFITS VIEW */}
        {route.type === 'benefit' && (() => {
          const benefit = cognitiveBenefits.find(b => b.slug === route.slug);
          if (!benefit) {
            return (
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-150/80 dark:border-gray-850 animate-fade-in">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <h3 className="font-display font-bold text-gray-900">Breakdown Not Found</h3>
                <button onClick={() => navigateTo({ type: 'home' })} className="px-4 py-2 bg-gradient-brand text-white text-xs font-display rounded-lg mt-4">Go Home</button>
              </div>
            );
          }

          // Map games belonging to this category
          const categoryGames = gamesData.filter(g => g.category === benefit.category);

          return (
            <div className="flex flex-col gap-10 animate-fade-in">
              {/* Back to games */}
              <button
                onClick={() => navigateTo({ type: 'games' })}
                className="inline-flex items-center gap-1 text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Games
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Main Scientific breakdown (Col 1-8) */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
                    <div className="pb-4 border-b border-gray-100 dark:border-gray-850 flex flex-col gap-1.5">
                      <div className="flex items-center gap-1 text-xs font-mono font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" /> Cognitive Science Evaluation
                      </div>
                      <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-gray-900 dark:text-white leading-tight">
                        {benefit.title}
                      </h1>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed font-sans font-medium italic">
                      "{benefit.intro}"
                    </p>

                    {/* Benefit cards sequence */}
                    <div className="flex flex-col gap-5 mt-2">
                      {benefit.benefits.map((b, idx) => (
                        <div 
                          key={idx}
                          className="p-5 bg-stone-50/50 dark:bg-gray-950/30 border border-gray-100 dark:border-gray-900 rounded-2xl flex gap-4"
                        >
                          <div className="w-8 h-8 bg-purple-600 text-white font-mono font-bold text-xs sm:text-sm flex items-center justify-center rounded-xl shrink-0 shadow">
                            {idx + 1}
                          </div>
                          <div>
                            <h3 className="font-display font-bold text-sm sm:text-base text-gray-950 dark:text-white leading-snug">
                              {b.title}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1 leading-relaxed">
                              {b.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* FAQ Accordion Panel inside benefit page */}
                  <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
                    <h3 className="font-display font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5">
                      <HelpCircle className="w-5 h-5 text-purple-600" />
                      Frequently Asked Questions: {benefit.category} Games & Brain Health
                    </h3>
                    
                    <div className="flex flex-col gap-5">
                      {benefit.faq.map((f, k) => (
                        <div key={k} className="flex flex-col gap-1.5">
                          <h4 className="font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white flex items-start gap-1">
                            <span className="text-purple-600 font-extrabold">Q:</span>
                            {f.question}
                          </h4>
                          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed pl-4 border-l-2 border-purple-100 dark:border-purple-950">
                            {f.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Sidebar game recommendation list (Col 9-12) */}
                <aside className="lg:col-span-4 flex flex-col gap-8">
                  
                  <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                    <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850">
                      Play Eligible {benefit.category} Games
                    </h3>
                    
                    <div className="flex flex-col gap-4">
                      {categoryGames.map(cg => (
                        <div 
                          key={cg.id}
                          onClick={() => navigateTo({ type: 'game', slug: cg.slug })}
                          className="cursor-pointer group flex items-center gap-3"
                        >
                          <img 
                            src={cg.thumbnail} 
                            alt={`Thumbnail of puzzle game ${cg.title}`}
                            className="w-16 aspect-[16/10] object-cover rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50"
                          />
                          <div className="min-w-0 flex-1">
                            <h4 className="font-display font-bold text-xs sm:text-sm text-gray-950 dark:text-white group-hover:text-purple-600 transition-colors truncate">
                              {cg.title}
                            </h4>
                            <span className="text-[10px] text-gray-400 font-mono">
                              Rating: <span className="text-yellow-500 font-bold">{cg.rating}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Infographic block space */}
                  <div className="p-5 bg-gradient-brand text-white rounded-2xl text-center flex flex-col gap-2 shadow shadow-purple-500/10">
                    <Award className="w-8 h-8 mx-auto text-yellow-300" />
                    <h4 className="font-display font-bold text-sm">
                      Brain Gym Challenge
                    </h4>
                    <p className="text-purple-100 text-[11px] leading-relaxed">
                      Complete 15 minutes of logical matching on Tile Match Puzzle or numbers consolidation in 2048 to unlock your daily dopamine release.
                    </p>
                    <button
                      onClick={() => navigateTo({ type: 'game', slug: 'tile-match-puzzle' })}
                      className="mt-2 py-1.5 bg-white text-purple-700 font-display font-bold text-xs rounded-lg hover:opacity-90 transition-all cursor-pointer"
                    >
                      Play Tile Match Now
                    </button>
                  </div>

                </aside>
              </div>

            </div>
          );
        })()}

        {/* PROGRAMMATIC SEO 2: COMPARISONS VIEW */}
        {route.type === 'compare' && (() => {
          const comp = comparisons.find(c => c.slug === route.slug);
          if (!comp) {
            return (
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-150/80 dark:border-gray-850 animate-fade-in">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <h3 className="font-display font-bold text-gray-900">Comparison Not Found</h3>
                <button onClick={() => navigateTo({ type: 'home' })} className="px-4 py-2 bg-gradient-brand text-white text-xs font-display rounded-lg mt-4">Go Home</button>
              </div>
            );
          }

          return (
            <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-fade-in">
              <button
                onClick={() => navigateTo({ type: 'home' })}
                className="inline-flex items-center gap-1 text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline align-self-start"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Home Page
              </button>

              <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
                
                {/* Header */}
                <div className="pb-4 border-b border-gray-100 dark:border-gray-850">
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-purple-600 uppercase tracking-wider mb-1">
                    <Layers className="w-3.5 h-3.5" /> Editorial Head-to-Head Comparison
                  </div>
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
                    {comp.gameAName} vs {comp.gameBName}: Which Web Puzzle is Best?
                  </h1>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed font-sans">
                  {comp.description}
                </p>

                {/* Side by side Pros and Cons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                  {/* Game A */}
                  <div className="p-5 bg-purple-600/[0.02] border border-purple-500/5 rounded-2xl flex flex-col gap-3">
                    <h3 className="font-display font-extrabold text-sm sm:text-base text-purple-600">
                      {comp.gameAName} Profile
                    </h3>
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-display font-semibold text-green-600 uppercase tracking-wider">Pros:</span>
                      <ul className="list-disc list-inside text-xs text-gray-500 dark:text-gray-400 flex flex-col gap-1 leading-relaxed pl-1">
                        {comp.prosA.map((p, k) => <li key={k}>{p}</li>)}
                      </ul>
                      <span className="text-[10px] font-display font-semibold text-red-500 uppercase tracking-wider mt-1">Cons:</span>
                      <ul className="list-disc list-inside text-xs text-gray-500 dark:text-gray-400 flex flex-col gap-1 leading-relaxed pl-1">
                        {comp.consA.map((p, k) => <li key={k}>{p}</li>)}
                      </ul>
                    </div>
                    <button 
                      onClick={() => navigateTo({ type: 'game', slug: comp.gameASlug })}
                      className="mt-2 text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline text-left"
                    >
                      Play {comp.gameAName} immediately &rarr;
                    </button>
                  </div>

                  {/* Game B */}
                  <div className="p-5 bg-amber-600/[0.02] border border-amber-500/5 rounded-2xl flex flex-col gap-3">
                    <h3 className="font-display font-extrabold text-sm sm:text-base text-amber-600">
                      {comp.gameBName} Profile
                    </h3>
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] font-display font-semibold text-green-600 uppercase tracking-wider">Pros:</span>
                      <ul className="list-disc list-inside text-xs text-gray-500 dark:text-gray-400 flex flex-col gap-1 leading-relaxed pl-1">
                        {comp.prosB.map((p, k) => <li key={k}>{p}</li>)}
                      </ul>
                      <span className="text-[10px] font-display font-semibold text-red-500 uppercase tracking-wider mt-1">Cons:</span>
                      <ul className="list-disc list-inside text-xs text-gray-500 dark:text-gray-400 flex flex-col gap-1 leading-relaxed pl-1">
                        {comp.consB.map((p, k) => <li key={k}>{p}</li>)}
                      </ul>
                    </div>
                    <button 
                      onClick={() => navigateTo({ type: 'game', slug: comp.gameBSlug })}
                      className="mt-2 text-xs font-display font-semibold text-amber-600 hover:underline text-left"
                    >
                      Play {comp.gameBName} immediately &rarr;
                    </button>
                  </div>
                </div>

                {/* Final Verdict */}
                <div className="mt-4 p-5 bg-stone-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-900 rounded-2xl flex flex-col gap-2.5">
                  <h3 className="font-display font-bold text-xs sm:text-sm text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                    <Award className="w-4.5 h-4.5 text-yellow-500" />
                    Senior Editorial Board Verdict
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                    {comp.verdict}
                  </p>
                </div>

              </div>
            </div>
          );
        })()}

        {/* PROGRAMMATIC SEO 3: HOW TO PLAY TIPS GUIDES VIEW */}
        {route.type === 'guide' && (() => {
          const guide = playGuides.find(g => g.slug === route.slug);
          if (!guide) {
            return (
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-150/80 dark:border-gray-850 animate-fade-in">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                <h3 className="font-display font-bold text-gray-900">Guide Not Found</h3>
                <button onClick={() => navigateTo({ type: 'home' })} className="px-4 py-2 bg-gradient-brand text-white text-xs font-display rounded-lg mt-4">Go Home</button>
              </div>
            );
          }

          return (
            <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-fade-in">
              <button
                onClick={() => navigateTo({ type: 'games' })}
                className="inline-flex items-center gap-1 text-xs font-display font-semibold text-purple-600 dark:text-purple-400 hover:underline align-self-start"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Library
              </button>

              <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
                
                {/* Header */}
                <div className="pb-4 border-b border-gray-100 dark:border-gray-850">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-purple-600 uppercase tracking-wider mb-1">
                    <BookOpen className="w-3.5 h-3.5" /> Pro Player Strategy Guide
                  </div>
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
                    How to Play {guide.gameTitle}: Expert Tips, Tricks & Secrets
                  </h1>
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed font-sans italic">
                  "{guide.intro}"
                </p>

                {/* Key Layout Map */}
                <div className="flex flex-col gap-2 mt-2">
                  <h3 className="font-display font-bold text-sm text-gray-900 dark:text-white">
                    Interface & Controller Controls Diagram
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {guide.controlsDiagram.map((ctrl, idx) => (
                      <div 
                        key={idx}
                        className="p-3 bg-stone-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-900 rounded-xl flex items-center justify-between text-xs font-mono"
                      >
                        <kbd className="px-2 py-0.5 bg-white dark:bg-gray-900 rounded border border-gray-250 font-sans shadow text-purple-600 font-extrabold shrink-0">
                          {ctrl.key}
                        </kbd>
                        <span className="text-gray-500 truncate pl-3">{ctrl.action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step by step stages */}
                <div className="flex flex-col gap-3 mt-2">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                    Master Strategy Walkthrough (5 Core Stages)
                  </h3>
                  <div className="flex flex-col gap-3.5">
                    {guide.steps.map((st, i) => (
                      <div key={i} className="flex gap-3 items-start text-xs sm:text-sm leading-relaxed text-gray-600 dark:text-gray-400 font-sans">
                        <span className="font-mono font-black text-purple-600 shrink-0 bg-purple-50 dark:bg-purple-950/20 px-2 py-0.5 rounded-md text-xs">
                          STEP {i + 1}
                        </span>
                        <span>{st}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cheats and Codes */}
                <div className="mt-4 p-5 bg-amber-600/[0.02] border border-amber-500/10 rounded-2xl flex flex-col gap-2">
                  <span className="text-[10px] font-display font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
                    Pro Tricks & Shortcuts
                  </span>
                  <ul className="list-disc list-inside text-xs text-gray-500 dark:text-gray-400 flex flex-col gap-1.5 pl-1 leading-relaxed font-sans">
                    {guide.cheats.map((ch, idx) => <li key={idx}>{ch}</li>)}
                  </ul>
                </div>

                <button 
                  onClick={() => navigateTo({ type: 'game', slug: guide.gameSlug })}
                  className="mt-4 py-3 bg-gradient-brand text-white hover:opacity-90 font-display font-semibold text-xs sm:text-sm rounded-xl transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow"
                >
                  <Play className="w-4 h-4 fill-white" /> Open and Play {guide.gameTitle} Sandbox Now
                </button>

              </div>
            </div>
          );
        })()}

        {/* HELP & FAQ ACCORDION PANEL VIEW */}
        {route.type === 'faq' && (
          <div className="max-w-3xl mx-auto flex flex-col gap-8 animate-fade-in">
            <div>
              <h1 className="font-display font-extrabold text-3xl tracking-tight text-gray-900 dark:text-white">
                Platform Help & FAQ Index
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
                Find clear answers to general issues about browser gaming performance, school blockers, and keyboard mapping.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6">
              
              <div className="flex flex-col gap-4">
                <div className="p-5 bg-stone-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-900 rounded-2xl">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-1.5">
                    <HelpCircle className="w-4.5 h-4.5 text-purple-600 shrink-0" />
                    Are these HTML5 browser games safe for school and work?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    Yes. Every game integrated into games.ai.studio is strictly non-violent, family-friendly, and contains zero gambling references. Because the platform operates fully offline-first in client browser sandboxes without downloading external application payloads, it satisfies COPPA and GDPR safety filters, making it perfect for study breaks.
                  </p>
                </div>

                <div className="p-5 bg-stone-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-900 rounded-2xl">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-1.5">
                    <HelpCircle className="w-4.5 h-4.5 text-purple-600 shrink-0" />
                    Why does my game feel sluggish or have input lag?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    Web games can occasionally drop frames if there are too many active browser tabs running CPU/memory intensive processes. For a butter-smooth 60fps or 120fps refresh experience, we recommend closing secondary active tabs, disabling hardware-acceleration-blocking plugins, or launching our portal in a dedicated Progressive Web App (PWA) window.
                  </p>
                </div>

                <div className="p-5 bg-stone-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-900 rounded-2xl">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-1.5">
                    <HelpCircle className="w-4.5 h-4.5 text-purple-600 shrink-0" />
                    How do I pair an external hardware controller to play?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    Modern browsers support native gamepads out of the box via the HTML5 Gamepad API. Simple pair your Xbox, Playstation, or generic Bluetooth controller to your laptop or phone. Once connected, open any action game like Subway Surfers or Moto X3M and press any controller button to automatically map physical triggers.
                  </p>
                </div>

                <div className="p-5 bg-stone-50/50 dark:bg-gray-950/20 border border-gray-100 dark:border-gray-900 rounded-2xl">
                  <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white flex items-center gap-1.5">
                    <HelpCircle className="w-4.5 h-4.5 text-purple-600 shrink-0" />
                    Can I play offline without an active internet connection?
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    Yes! Because our core built-in retro games (Flappy Bird, Tile Match, 2048, and Snake) are written entirely in native vanilla React and stored in client-side caching libraries, once you load the portal once, you can completely disconnect from cellular data or Wi-Fi and continue playing indefinitely on planes or subways.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ABOUT & CONTACT VIEW */}
        {route.type === 'about' && (
          <div className="max-w-4xl mx-auto flex flex-col gap-10 animate-fade-in">
            
            {/* Title */}
            <div>
              <h1 className="font-display font-extrabold text-3xl tracking-tight text-gray-900 dark:text-white">
                About Our Platform & Contact
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1.5">
                Learn about our mission to democratize game distribution and reach out to our engineering support group.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Mission column (Col 1-7) */}
              <div className="md:col-span-7 bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-5">
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-850">
                  Platform Mission & Vision
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Founded in 2026, games.ai.studio was built with a simple core philosophy: <strong className="text-purple-600">to make gaming friction-free</strong>. We believe you shouldn\'t have to deal with 50GB downloads, invasive desktop permissions, or heavy commercial wrappers just to enjoy a high-quality gaming session on a study break.
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                  By developing highly-optimized lightweight games directly in clean vanilla HTML5 Canvas contexts, we reduce operational energy consumption by over 95% compared to native console engines. This makes browser play environmentally responsible and highly sustainable for standard hardware.
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                  Our editorial team maintains deep E-E-A-T professional ethics. We investigate and fact-check every speed-run guide and brain health report with independent researchers to ensure parents, students, and educators can trust games.ai.studio.
                </p>
              </div>

              {/* Contact column (Col 8-12) */}
              <div className="md:col-span-5 bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-4">
                <h3 className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                  Send Support Message
                </h3>
                
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-gray-400">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={contactName}
                      onChange={e => setContactName(e.target.value)}
                      className="bg-stone-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-800 px-3 py-2 text-xs rounded-xl focus:outline-hidden text-gray-950 dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-gray-400">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="alex@example.com"
                      value={contactEmail}
                      onChange={e => setContactEmail(e.target.value)}
                      className="bg-stone-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-800 px-3 py-2 text-xs rounded-xl focus:outline-hidden text-gray-950 dark:text-white"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-gray-400">Support Request Message</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Submit bugs, game ideas, or speed-run scores..."
                      value={contactMsg}
                      onChange={e => setContactMsg(e.target.value)}
                      className="bg-stone-50 dark:bg-gray-950 border border-gray-150 dark:border-gray-800 px-3 py-2 text-xs rounded-xl focus:outline-hidden text-gray-950 dark:text-white"
                    />
                  </div>

                  {contactFeedback && (
                    <div className="text-[11px] font-mono text-green-600 dark:text-green-400 flex items-center gap-1 animate-fade-in">
                      <CheckCircle className="w-3.5 h-3.5" /> Message successfully sent! We will reply shortly.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-brand text-white font-display font-bold text-xs rounded-xl hover:opacity-95 cursor-pointer shadow flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Send Message
                  </button>
                </form>

              </div>

            </div>
          </div>
        )}

        {/* PRIVACY POLICY VIEW */}
        {route.type === 'privacy' && (
          <div className="max-w-3xl mx-auto bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-150/80 dark:border-gray-800 shadow-xs flex flex-col gap-6 animate-fade-in">
            <div className="pb-4 border-b border-gray-100 dark:border-gray-850">
              <span className="text-[10px] font-mono font-bold text-purple-600 uppercase tracking-wider mb-1 block">Legal documentation</span>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
                Privacy Policy & Cookie Usage statement
              </h1>
            </div>

            <div className="flex flex-col gap-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
              <h3 className="font-display font-bold text-sm sm:text-base text-gray-950 dark:text-white">1. Data Minimization & Privacy</h3>
              <p>
                At games.ai.studio, we respect absolute data minimization principles. We never track your physical identity, we do not require user profile logins, and we do not store personal email databases on cloud resources (except for our opt-in design newsletter subscription).
              </p>

              <h3 className="font-display font-bold text-sm sm:text-base text-gray-950 dark:text-white">2. Local Storage Sandbox</h3>
              <p>
                Our gaming scores, gameplay settings, high scores, and theme preferences (Dark Mode versus Light Mode) are stored locally on your device inside your web browser\'s standard key-value local storage container. We never upload your gaming records to centralized servers. Clearing your browser cookies or cache will safely wipe all local metrics.
              </p>

              <h3 className="font-display font-bold text-sm sm:text-base text-gray-950 dark:text-white">3. Cookies and AdSense Compliance</h3>
              <p>
                This site integrates placeholder Native Ad units designed to mimic standard AdSense integrations. In production environments, Google AdSense uses cookies to analyze anonymous user clicks and serve customized sponsored widgets based on browser contexts.
              </p>

              <h3 className="font-display font-bold text-sm sm:text-base text-gray-950 dark:text-white">4. Children\'s Online Privacy Protection (COPPA)</h3>
              <p>
                Every single game indexed in our active directories undergoes rigorous review to ensure COPPA compliance. We do not incorporate heavy graphical violence, we exclude real-money gambling assets, and we enforce an open environment perfect for children and schools.
              </p>
            </div>
          </div>
        )}

      </main>

      {/* Persistent global Footer */}
      <Footer setRoute={navigateTo} />

    </div>
  );
}
