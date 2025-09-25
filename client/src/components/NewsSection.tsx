import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArticleCard } from './ArticleCard';
import { useArticles } from '@/hooks/useArticles';
import { Article } from '@/types/article';

export function NewsSection() {
  const { articles, loading, fetchArticles } = useArticles();
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const categories = [
    { key: '', label: 'All News' },
    { key: 'education', label: 'Education' },
    { key: 'events', label: 'Events' },
    { key: 'community', label: 'Community' },
    { key: 'achievements', label: 'Achievements' },
  ];

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    fetchArticles(category || undefined);
  };

  const handleReadMore = (article: Article) => {
    // TODO: Navigate to full article view
    console.log('Reading article:', article.id);
  };

  if (loading) {
    return (
      <section id="news" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="news" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="news-title">
            Latest News
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="news-description">
            Stay updated with the latest news from Milestone Institute and educational insights
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <Button
              key={category.key}
              variant={selectedCategory === category.key ? 'default' : 'secondary'}
              size="sm"
              onClick={() => handleCategoryFilter(category.key)}
              data-testid={`filter-${category.key || 'all'}`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Articles Grid */}
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg" data-testid="no-articles">
              No articles found for the selected category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="articles-grid">
            {articles.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                onReadMore={handleReadMore}
                isLarge={index === 0}
              />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {articles.length > 0 && (
          <div className="text-center mt-12">
            <Button size="lg" data-testid="load-more-button">
              Load More Articles
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
