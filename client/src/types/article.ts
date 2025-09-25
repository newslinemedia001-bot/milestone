export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: 'education' | 'events' | 'community' | 'achievements';
  featuredImage?: string;
  author: string;
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
}

export interface CreateArticleData {
  title: string;
  content: string;
  excerpt: string;
  category: 'education' | 'events' | 'community' | 'achievements';
  featuredImage?: string;
  author: string;
  published: boolean;
}
