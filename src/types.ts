/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GameCategory = 'Action' | 'Puzzle' | 'Arcade' | 'Racing' | 'Strategy' | '2-Player';

export interface Game {
  id: string;
  slug: string;
  title: string;
  category: GameCategory;
  rating: number;
  playCount: string;
  thumbnail: string;
  description: string;
  controls: string;
  hasRealGame?: 'flappy' | 'tilematch' | '2048' | 'snake' | 'iframe';
  iframeUrl?: string;
  benefitsSlug?: string;
  comparisonSlug?: string;
  guideSlug?: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string[]; // split by paragraphs for rich rendering
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  date: string;
  readTime: string;
  thumbnail: string;
  isFeatured?: boolean;
  factCheckedBy?: string;
}

export interface Comment {
  id: string;
  username: string;
  rating: number;
  date: string;
  text: string;
}

export interface Comparison {
  slug: string;
  gameAName: string;
  gameASlug: string;
  gameBName: string;
  gameBSlug: string;
  description: string;
  prosA: string[];
  consA: string[];
  prosB: string[];
  consB: string[];
  verdict: string;
}

export interface CognitiveBenefit {
  slug: string;
  category: GameCategory;
  title: string;
  intro: string;
  benefits: {
    title: string;
    description: string;
  }[];
  faq: {
    question: string;
    answer: string;
  }[];
}

export interface PlayGuide {
  slug: string;
  gameTitle: string;
  gameSlug: string;
  intro: string;
  controlsDiagram: {
    key: string;
    action: string;
  }[];
  steps: string[];
  cheats: string[];
}

export type AppRoute =
  | { type: 'home' }
  | { type: 'games'; category?: GameCategory; search?: string }
  | { type: 'game'; slug: string }
  | { type: 'news' }
  | { type: 'article'; slug: string }
  | { type: 'about' }
  | { type: 'privacy' }
  | { type: 'faq' }
  | { type: 'benefit'; slug: string }
  | { type: 'compare'; slug: string }
  | { type: 'guide'; slug: string };
