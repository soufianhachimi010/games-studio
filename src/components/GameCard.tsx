/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Star, Gamepad, Eye } from 'lucide-react';
import { Game, GameCategory } from '../types';

interface GameCardProps {
  game: Game;
  onPlayClick: () => void;
}

export const GameCard: React.FC<GameCardProps> = ({ game, onPlayClick }) => {
  // Map genre tag colors to separate categories
  const getCategoryColor = (cat: GameCategory) => {
    switch (cat) {
      case 'Action': return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
      case 'Puzzle': return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
      case 'Arcade': return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20';
      case 'Racing': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
      case 'Strategy': return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20';
      case '2-Player': return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      default: return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  return (
    <div 
      className="group relative bg-white dark:bg-gray-900 rounded-2xl border border-gray-150/80 dark:border-gray-800 shadow-xs hover:shadow-xl dark:hover:shadow-purple-950/20 overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full"
      style={{ willChange: 'transform' }}
    >
      {/* Visual Thumbnail */}
      <div className="relative aspect-[16/10] bg-gray-100 dark:bg-gray-950 overflow-hidden">
        <img
          src={game.thumbnail}
          alt={`Thumbnail of the HTML5 free online game ${game.title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform group-hover:scale-106 transition-transform duration-500"
        />
        
        {/* Playcount Badge overlay */}
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium text-white flex items-center gap-1 border border-white/10">
          <Eye className="w-3 h-3 text-purple-300" />
          <span>{game.playCount} Plays</span>
        </div>

        {/* Floating Play Icon Overlay */}
        <div 
          onClick={onPlayClick}
          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
        >
          <div className="p-4 bg-purple-600 text-white rounded-full scale-75 group-hover:scale-100 transition-all duration-350 shadow-lg glow-brand">
            <Gamepad className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>

      {/* Info details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className={`px-2 py-0.5 text-[10px] font-display font-semibold rounded-md border ${getCategoryColor(game.category)}`}>
              {game.category}
            </span>
            <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-gray-600 dark:text-gray-300">
              <Star className="w-3.5 h-3.5 fill-green-400 text-green-400 shrink-0" />
              <span>{game.rating.toFixed(1)}</span>
            </div>
          </div>

          <h3 
            onClick={onPlayClick}
            className="font-display font-bold text-sm sm:text-base text-gray-900 dark:text-white leading-snug hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer"
          >
            {game.title}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
        </div>

        <button
          onClick={onPlayClick}
          className="w-full py-2 bg-gray-50 hover:bg-gradient-brand dark:bg-gray-850 dark:hover:bg-gradient-brand text-gray-900 dark:text-gray-200 hover:text-white dark:hover:text-white font-display font-semibold text-xs rounded-xl border border-gray-100 dark:border-gray-800 hover:border-transparent transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
        >
          <Gamepad className="w-3.5 h-3.5" />
          Play Game
        </button>
      </div>
    </div>
  );
};
