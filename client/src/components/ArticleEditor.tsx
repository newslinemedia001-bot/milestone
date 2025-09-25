import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RichTextEditor } from '@/components/ui/rich-text-editor';
import { CloudUpload } from 'lucide-react';
import { uploadToCloudinary } from '@/lib/cloudinary';
import { Article, CreateArticleData } from '@/types/article';
import { useToast } from '@/hooks/use-toast';

interface ArticleEditorProps {
  article?: Article;
  onSave: (data: CreateArticleData) => Promise<void>;
  onCancel: () => void;
}

export function ArticleEditor({ article, onSave, onCancel }: ArticleEditorProps) {
  const [formData, setFormData] = useState<CreateArticleData>({
    title: article?.title || '',
    content: article?.content || '',
    excerpt: article?.excerpt || '',
    category: article?.category || 'education',
    featuredImage: article?.featuredImage || '',
    author: article?.author || 'Admin Team',
    published: article?.published || false,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleInputChange = (field: keyof CreateArticleData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (file: File) => {
    try {
      setUploading(true);
      const result = await uploadToCloudinary(file);
      setFormData(prev => ({ ...prev, featuredImage: result.secure_url }));
      toast({
        title: "Success",
        description: "Image uploaded successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to upload image",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Error",
          description: "File size must be less than 5MB",
          variant: "destructive",
        });
        return;
      }
      handleImageUpload(file);
    }
  };

  const handleSubmit = async (published: boolean) => {
    if (!formData.title || !formData.content) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    try {
      setSaving(true);
      await onSave({ ...formData, published });
      toast({
        title: "Success",
        description: published ? "Article published successfully" : "Article saved as draft",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save article",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-card rounded-xl p-8 shadow-lg border border-border/20" data-testid="article-editor">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-primary mb-2">
          {article ? 'Edit Article' : 'Create New Article'}
        </h3>
        <p className="text-muted-foreground">
          {article ? 'Update your article content and settings below.' : 'Fill in the details below to create a new article for Milestone Radio.'}
        </p>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold text-primary">Article Title *</Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter an engaging article title..."
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="h-12 text-lg"
              data-testid="input-title"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category" className="text-sm font-semibold text-primary">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) => handleInputChange('category', value)}
            >
              <SelectTrigger className="h-12" data-testid="select-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="education">📚 Education</SelectItem>
                <SelectItem value="events">🎉 Events</SelectItem>
                <SelectItem value="community">🤝 Community</SelectItem>
                <SelectItem value="achievements">🏆 Achievements</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="author" className="text-sm font-semibold text-primary">Author</Label>
          <Input
            id="author"
            type="text"
            placeholder="Author name..."
            value={formData.author}
            onChange={(e) => handleInputChange('author', e.target.value)}
            className="h-12"
            data-testid="input-author"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt" className="text-sm font-semibold text-primary">Article Excerpt</Label>
          <Input
            id="excerpt"
            type="text"
            placeholder="Brief description of the article..."
            value={formData.excerpt}
            onChange={(e) => handleInputChange('excerpt', e.target.value)}
            className="h-12"
            data-testid="input-excerpt"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-primary">Featured Image</Label>
          <div 
            className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            data-testid="image-upload-area"
          >
            {uploading ? (
              <div className="animate-spin">
                <CloudUpload className="text-muted-foreground text-3xl mb-4 mx-auto" />
              </div>
            ) : (
              <CloudUpload className="text-muted-foreground text-3xl mb-4 mx-auto" />
            )}
            <p className="text-muted-foreground mb-2">
              Drag & drop an image here, or <span className="text-primary hover:underline">browse</span>
            </p>
            <p className="text-sm text-muted-foreground">Supports JPG, PNG up to 5MB</p>
            {formData.featuredImage && (
              <div className="mt-4">
                <img 
                  src={formData.featuredImage} 
                  alt="Featured" 
                  className="max-w-xs mx-auto rounded-lg"
                  data-testid="featured-image-preview"
                />
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileSelect}
              data-testid="file-input"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-semibold text-primary">Article Content *</Label>
          <RichTextEditor
            value={formData.content}
            onChange={(value) => handleInputChange('content', value)}
            placeholder="Start writing your article..."
          />
        </div>

        <div className="flex justify-between pt-4">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            data-testid="button-cancel"
          >
            Cancel
          </Button>
          <div className="space-x-3">
            <Button 
              type="button" 
              variant="outline"
              onClick={() => handleSubmit(false)}
              disabled={saving}
              data-testid="button-save-draft"
            >
              Save as Draft
            </Button>
            <Button 
              type="button"
              onClick={() => handleSubmit(true)}
              disabled={saving}
              data-testid="button-publish"
            >
              {saving ? 'Publishing...' : 'Publish Article'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
