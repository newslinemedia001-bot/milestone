import { Article } from '@/types/article';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onReadMore?: (article: Article) => void;
  isLarge?: boolean;
}

export function ArticleCard({ article, onReadMore, isLarge = false }: ArticleCardProps) {
  const categoryColors = {
    education: 'bg-primary/10 text-primary',
    events: 'bg-chart-4/10 text-chart-4',
    community: 'bg-chart-1/10 text-chart-1',
    achievements: 'bg-chart-2/10 text-chart-2',
  };

  return (
    <div 
      className={`bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow ${
        isLarge ? 'lg:col-span-2' : ''
      }`}
      data-testid={`article-card-${article.id}`}
    >
      {article.featuredImage && (
        <img 
          src={article.featuredImage} 
          alt={article.title}
          className={`w-full object-cover ${isLarge ? 'h-48 lg:h-64' : 'h-48'}`}
          data-testid="article-image"
        />
      )}
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <span 
            className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[article.category]}`}
            data-testid="article-category"
          >
            {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
          </span>
          <span className="text-sm text-muted-foreground" data-testid="article-date">
            {article.createdAt.toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric' 
            })}
          </span>
        </div>
        <h3 
          className={`font-bold text-card-foreground mb-3 hover:text-primary transition-colors cursor-pointer ${
            isLarge ? 'text-xl' : 'text-lg'
          }`}
          onClick={() => onReadMore?.(article)}
          data-testid="article-title"
        >
          {article.title}
        </h3>
        <p 
          className={`text-muted-foreground mb-4 line-clamp-3 ${isLarge ? '' : 'text-sm'}`}
          data-testid="article-excerpt"
        >
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <User className="text-muted-foreground text-sm" />
            </div>
            <span className="text-sm font-medium" data-testid="article-author">
              {article.author}
            </span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onReadMore?.(article)}
            data-testid="read-more-button"
          >
            Read More
          </Button>
        </div>
      </div>
    </div>
  );
}
