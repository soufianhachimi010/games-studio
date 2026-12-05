/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { AppRoute, Game, NewsArticle } from '../types';
import { gamesData } from '../data/gamesData';
import { newsData } from '../data/newsData';
import { cognitiveBenefits, comparisons, playGuides } from '../data/seoData';

interface SEOHeadProps {
  route: AppRoute;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ route }) => {
  useEffect(() => {
    let title = 'Free Online Games – Play 1000+ HTML5 Games | games.ai.studio';
    let description = 'Play the best free online HTML5 games instantly in your browser with no download required. Enjoy puzzles, arcade, racing, and 2-player action.';
    let canonical = 'https://games.ai.studio/';
    let jsonLd: any = null;

    // Determine values based on current route
    switch (route.type) {
      case 'home':
        title = 'Free Online Games – Play 1000+ HTML5 Games | games.ai.studio';
        description = 'Play the best free online HTML5 games instantly in your browser with no download required. Access action, puzzles, arcade, racing, and 2-player mode.';
        canonical = 'https://games.ai.studio/';
        
        // WebSite and Organization Schema
        jsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': 'https://games.ai.studio/#website',
              'url': 'https://games.ai.studio/',
              'name': 'Free Online Games & News',
              'description': 'Play the best free online HTML5 games instantly in your browser.',
              'potentialAction': {
                '@type': 'SearchAction',
                'target': 'https://games.ai.studio/#/games?search={search_term_string}',
                'query-input': 'required name=search_term_string'
              }
            },
            {
              '@type': 'Organization',
              '@id': 'https://games.ai.studio/#organization',
              'name': 'Free Online Games & News',
              'url': 'https://games.ai.studio/',
              'logo': 'https://games.ai.studio/logo.png',
              'sameAs': [
                'https://twitter.com/games_ai_studio',
                'https://github.com/games-ai-studio'
              ]
            }
          ]
        };
        break;

      case 'games':
        const catText = route.category ? `${route.category} Games` : 'All Games';
        title = `Play ${catText} – Free Online Games Library | games.ai.studio`;
        description = `Browse, filter, and search through our extensive collection of free online ${catText.toLowerCase()}. Sort by ratings or playcounts and start playing.`;
        canonical = `https://games.ai.studio/#/games${route.category ? `?category=${route.category}` : ''}`;
        
        // ItemList Schema
        const filteredGames = route.category 
          ? gamesData.filter(g => g.category === route.category)
          : gamesData;

        jsonLd = {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          'name': `${catText} Library`,
          'description': `A list of premium ${catText.toLowerCase()} available for instant browser play.`,
          'itemListElement': filteredGames.slice(0, 10).map((g, index) => ({
            '@type': 'ListItem',
            'position': index + 1,
            'url': `https://games.ai.studio/#/game/${g.slug}`
          }))
        };
        break;

      case 'game':
        const game = gamesData.find(g => g.slug === route.slug);
        if (game) {
          title = `Play ${game.title} Free Online – No Download | games.ai.studio`;
          description = `${game.description.substring(0, 140)}... Read step-by-step controls and pro tips.`;
          canonical = `https://games.ai.studio/#/game/${game.slug}`;

          // VideoGame Schema
          jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'VideoGame',
            'name': game.title,
            'description': game.description,
            'genre': game.category,
            'playMode': 'SinglePlayer',
            'applicationCategory': 'Game',
            'operatingSystem': 'Any',
            'aggregateRating': {
              '@type': 'AggregateRating',
              'ratingValue': game.rating,
              'bestRating': '5',
              'ratingCount': game.playCount.replace('M', '000000').replace('K', '000')
            }
          };
        }
        break;

      case 'news':
        title = 'Gaming News & Expert Browser Guides | games.ai.studio';
        description = 'Read premium guides, industry analyses, independent developer interviews, and browser esports news at games.ai.studio.';
        canonical = 'https://games.ai.studio/#/news';
        break;

      case 'article':
        const article = newsData.find(a => a.slug === route.slug);
        if (article) {
          title = `${article.title} | games.ai.studio`;
          description = article.summary.substring(0, 150);
          canonical = `https://games.ai.studio/#/news/${article.slug}`;

          // NewsArticle and Author Schema
          jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            'headline': article.title,
            'description': article.summary,
            'image': article.thumbnail,
            'datePublished': '2026-07-10T12:00:00+00:00',
            'dateModified': '2026-07-13T12:00:00+00:00',
            'author': {
              '@type': 'Person',
              'name': article.author.name,
              'jobTitle': article.author.role,
              'description': article.author.bio
            },
            'publisher': {
              '@type': 'Organization',
              'name': 'Free Online Games & News',
              'url': 'https://games.ai.studio/'
            }
          };
        }
        break;

      case 'benefit':
        const benefit = cognitiveBenefits.find(b => b.slug === route.slug);
        if (benefit) {
          title = `${benefit.title} – Scientific Brain Training | games.ai.studio`;
          description = benefit.intro.substring(0, 150);
          canonical = `https://games.ai.studio/#/benefits/${benefit.slug}`;

          // FAQPage Schema
          jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': benefit.faq.map(f => ({
              '@type': 'Question',
              'name': f.question,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': f.answer
              }
            }))
          };
        }
        break;

      case 'compare':
        const comp = comparisons.find(c => c.slug === route.slug);
        if (comp) {
          title = `Compare: ${comp.gameAName} vs ${comp.gameBName} | games.ai.studio`;
          description = comp.description.substring(0, 150);
          canonical = `https://games.ai.studio/#/compare/${comp.slug}`;
        }
        break;

      case 'guide':
        const guide = playGuides.find(g => g.slug === route.slug);
        if (guide) {
          title = `How to Play ${guide.gameTitle}: Pro Strategy Guide | games.ai.studio`;
          description = guide.intro.substring(0, 150);
          canonical = `https://games.ai.studio/#/guide/${guide.slug}`;

          // HowTo Schema
          jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            'name': `How to Play ${guide.gameTitle}`,
            'description': guide.intro,
            'step': guide.steps.map((step, index) => ({
              '@type': 'HowToStep',
              'position': index + 1,
              'text': step
            }))
          };
        }
        break;

      case 'about':
        title = 'About Our Platform & Editorial Standards | games.ai.studio';
        description = 'Learn about our mission to democratize premium browser-based HTML5 games and our rigorous E-E-A-T editorial standards.';
        canonical = 'https://games.ai.studio/#/about';
        break;

      case 'privacy':
        title = 'Privacy Policy & Terms of Service | games.ai.studio';
        description = 'Review the user privacy policies, GDPR compliance statements, and cookies configurations for games.ai.studio.';
        canonical = 'https://games.ai.studio/#/privacy';
        break;

      case 'faq':
        title = 'Frequently Asked Questions – Browser Gaming Help | games.ai.studio';
        description = 'Find direct answers to common questions about high-performance HTML5 browser engines, PWA desktop overlays, and safe play.';
        canonical = 'https://games.ai.studio/#/faq';
        break;
    }

    // Apply values to standard tags
    document.title = title;

    // Apply Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Apply Open Graph title & desc
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

    // Canonical link
    let linkCan = document.querySelector('link[rel="canonical"]');
    if (!linkCan) {
      linkCan = document.createElement('link');
      linkCan.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCan);
    }
    linkCan.setAttribute('href', canonical);

    // Open Graph Canonical
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonical);

    // Inject/Update Schema JSON-LD Script
    let schemaScript = document.getElementById('seo-schema-jsonld') as HTMLScriptElement;
    if (schemaScript) {
      if (jsonLd) {
        schemaScript.text = JSON.stringify(jsonLd);
      } else {
        schemaScript.remove();
      }
    } else if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'seo-schema-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

  }, [route]);

  return null;
};
