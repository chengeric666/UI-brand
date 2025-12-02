'use client';

import { Article } from '@/types';
import FeaturedCard from './FeaturedCard';
import StandardCard from './StandardCard';

interface ArticleListProps {
  articles: Article[];
}

export default function ArticleList({ articles }: ArticleListProps) {
  // Separate featured and regular articles
  const featuredArticles = articles.filter((a) => a.isFeatured);
  const regularArticles = articles.filter((a) => !a.isFeatured);

  // Create layout pattern: Featured card, then 3 standard cards, repeat
  const renderArticles = () => {
    const elements: React.ReactNode[] = [];
    let featuredIndex = 0;
    let regularIndex = 0;

    while (featuredIndex < featuredArticles.length || regularIndex < regularArticles.length) {
      // Add featured card if available
      if (featuredIndex < featuredArticles.length) {
        elements.push(
          <div key={`featured-${featuredIndex}`} className="mb-6">
            <FeaturedCard article={featuredArticles[featuredIndex]} />
          </div>
        );
        featuredIndex++;
      }

      // Add 3 standard cards in a row
      const standardCardsToAdd = regularArticles.slice(regularIndex, regularIndex + 3);
      if (standardCardsToAdd.length > 0) {
        elements.push(
          <div
            key={`standard-row-${regularIndex}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6"
          >
            {standardCardsToAdd.map((article) => (
              <StandardCard key={article.id} article={article} />
            ))}
          </div>
        );
        regularIndex += 3;
      }
    }

    return elements;
  };

  return <div className="space-y-0">{renderArticles()}</div>;
}
