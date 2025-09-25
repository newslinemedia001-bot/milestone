import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArticleEditor } from './ArticleEditor';
import { useAuth } from '@/hooks/useAuth';
import { useArticles } from '@/hooks/useArticles';
import { 
  Shield, 
  X, 
  Newspaper, 
  BarChart, 
  Settings, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2,
  User
} from 'lucide-react';
import { Article } from '@/types/article';
import { useToast } from '@/hooks/use-toast';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [currentView, setCurrentView] = useState<'login' | 'articles' | 'editor'>('login');
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  
  const { user, login, logout, isAuthenticated } = useAuth();
  const { articles, fetchAllArticles, createArticle, updateArticle, deleteArticle } = useArticles();
  const { toast } = useToast();

  useEffect(() => {
    if (isAuthenticated) {
      setCurrentView('articles');
      fetchAllArticles();
    }
  }, [isAuthenticated, fetchAllArticles]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoginLoading(true);
      await login(loginData.email, loginData.password);
      setCurrentView('articles');
      fetchAllArticles();
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Invalid email or password",
        variant: "destructive",
      });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setCurrentView('login');
      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout",
        variant: "destructive",
      });
    }
  };

  const handleSaveArticle = async (articleData: any) => {
    try {
      if (editingArticle) {
        await updateArticle(editingArticle.id, articleData);
      } else {
        await createArticle(articleData);
      }
      setCurrentView('articles');
      setEditingArticle(null);
      fetchAllArticles();
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteArticle(id);
        fetchAllArticles();
        toast({
          title: "Success",
          description: "Article deleted successfully",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to delete article",
          variant: "destructive",
        });
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="admin-panel">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-6xl h-[90vh] flex overflow-hidden">
        {/* Sidebar */}
        {isAuthenticated && (
          <div className="w-64 bg-muted border-r border-border p-6">
            <div className="flex items-center space-x-2 mb-8">
              <Shield className="text-primary text-xl" />
              <h2 className="text-xl font-bold text-card-foreground">Admin Panel</h2>
            </div>
            
            <nav className="space-y-2">
              <Button
                variant={currentView === 'articles' ? 'default' : 'ghost'}
                className="w-full justify-start"
                onClick={() => setCurrentView('articles')}
                data-testid="nav-articles"
              >
                <Newspaper className="h-4 w-4 mr-2" />
                Articles
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                data-testid="nav-analytics"
              >
                <BarChart className="h-4 w-4 mr-2" />
                Analytics
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                data-testid="nav-settings"
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </nav>
            
            <div className="mt-8 pt-8 border-t border-border">
              <Button
                variant="ghost"
                className="w-full justify-start text-destructive hover:bg-destructive/10"
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="border-b border-border p-6 bg-background">
            <div className="flex items-center justify-between">
              <div>
                {!isAuthenticated ? (
                  <>
                    <h3 className="text-2xl font-bold text-foreground">Admin Login</h3>
                    <p className="text-muted-foreground">Sign in to manage articles and content</p>
                  </>
                ) : currentView === 'articles' ? (
                  <>
                    <h3 className="text-2xl font-bold text-foreground">Article Management</h3>
                    <p className="text-muted-foreground">Manage Milestone Radio articles and content</p>
                  </>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold text-foreground">Article Editor</h3>
                    <p className="text-muted-foreground">Create or edit article content</p>
                  </>
                )}
              </div>
              <div className="flex items-center space-x-4">
                {isAuthenticated && currentView === 'articles' && (
                  <Button
                    onClick={() => {
                      setEditingArticle(null);
                      setCurrentView('editor');
                    }}
                    data-testid="button-new-article"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Article
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  data-testid="button-close-admin"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 admin-scroll overflow-y-auto">
            {!isAuthenticated ? (
              /* Login Form */
              <div className="max-w-md mx-auto mt-16">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-center">Sign In</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="admin@milestoneinstitute.ac.ke"
                          value={loginData.email}
                          onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                          required
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <Label htmlFor="password">Password</Label>
                        <Input
                          id="password"
                          type="password"
                          placeholder="••••••••"
                          value={loginData.password}
                          onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                          required
                          data-testid="input-password"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        className="w-full" 
                        disabled={loginLoading}
                        data-testid="button-login"
                      >
                        {loginLoading ? 'Signing in...' : 'Sign In'}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            ) : currentView === 'articles' ? (
              /* Articles List */
              <div className="space-y-4" data-testid="articles-list">
                {articles.map((article) => (
                  <div 
                    key={article.id} 
                    className="bg-background border border-border rounded-lg p-4 hover:border-primary/50 transition-colors"
                    data-testid={`admin-article-${article.id}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {article.category}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {article.createdAt.toLocaleDateString()}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            article.published 
                              ? 'bg-chart-2/10 text-chart-2' 
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            {article.published ? 'Published' : 'Draft'}
                          </span>
                        </div>
                        <h4 className="text-lg font-semibold text-foreground mb-1">
                          {article.title}
                        </h4>
                        <p className="text-muted-foreground text-sm line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingArticle(article);
                            setCurrentView('editor');
                          }}
                          data-testid={`button-edit-${article.id}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteArticle(article.id)}
                          data-testid={`button-delete-${article.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {articles.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No articles found. Create your first article!</p>
                  </div>
                )}
              </div>
            ) : (
              /* Article Editor */
              <ArticleEditor
                article={editingArticle || undefined}
                onSave={handleSaveArticle}
                onCancel={() => setCurrentView('articles')}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
