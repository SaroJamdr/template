import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import { useSession, logout } from 'modelence/client';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  LogOut,
  FileText,
  Eye,
  EyeOff,
  Image,
  X,
  Save,
  Globe,
  Send,
} from 'lucide-react';
import { Button } from '@/client/components/ui/Button';
import { Input } from '@/client/components/ui/Input';
import { Label } from '@/client/components/ui/Label';
import { Textarea } from '@/client/components/ui/Textarea';
import { Card, CardContent } from '@/client/components/ui/Card';
import { Badge } from '@/client/components/ui/Badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/client/components/ui/Dialog';

type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  coverImage?: string;
  images?: string[];
  category: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: string;
  createdAt: string;
};

type BlogPostForm = {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  images: string[];
  category: string;
  tags: string;
  isPublished: boolean;
};

const defaultCategories = [
  'Diagnostic Imaging',
  'Thyroid Health',
  'Patient Education',
  'Patient Guides',
  'Cardiac Health',
  'Medical Advances',
];

const emptyForm: BlogPostForm = {
  title: '',
  excerpt: '',
  content: '',
  coverImage: '',
  images: [],
  category: '',
  tags: '',
  isPublished: false,
};

export default function AdminBlog() {
  useSession();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [formData, setFormData] = useState<BlogPostForm>(emptyForm);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [isFormLoaded, setIsFormLoaded] = useState(false);

  // Get all posts for the list
  const { data: posts, isLoading } = useQuery({
    ...modelenceQuery<BlogPost[]>('medical.getAllBlogPosts'),
  });

  // Get single post details when editing
  const { data: postDetails, isLoading: isLoadingDetails } = useQuery({
    ...modelenceQuery<BlogPost>('medical.getBlogPostById', { id: editingPostId }),
    enabled: !!editingPostId && isDialogOpen,
  });

  // Load post details into form when editing
  useEffect(() => {
    if (postDetails && editingPostId && isDialogOpen && !isFormLoaded) {
      setFormData({
        title: postDetails.title,
        excerpt: postDetails.excerpt,
        content: postDetails.content || '',
        coverImage: postDetails.coverImage || '',
        images: postDetails.images || [],
        category: postDetails.category,
        tags: postDetails.tags.join(', '),
        isPublished: postDetails.isPublished,
      });
      setIsFormLoaded(true);
    }
  }, [postDetails, editingPostId, isDialogOpen, isFormLoaded]);

  const { mutate: savePost, isPending: isSaving } = useMutation({
    ...modelenceMutation('medical.saveBlogPost'),
    onSuccess: () => {
      toast.success(editingPostId ? 'Blog post updated!' : 'Blog post created!');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllBlogPosts') });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getDashboardStats') });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getBlogPosts', {}) });
      closeDialog();
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to save post');
    },
  });

  const { mutate: deletePost } = useMutation({
    ...modelenceMutation('medical.deleteBlogPost'),
    onSuccess: () => {
      toast.success('Blog post deleted');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllBlogPosts') });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getDashboardStats') });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getBlogPosts', {}) });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete post');
    },
  });

  // Quick publish/unpublish mutation
  const { mutate: togglePublish, isPending: isTogglingPublish } = useMutation({
    ...modelenceMutation('medical.saveBlogPost'),
    onSuccess: (_, variables) => {
      const action = (variables as { isPublished: boolean }).isPublished ? 'published' : 'unpublished';
      toast.success(`Blog post ${action}!`);
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllBlogPosts') });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getDashboardStats') });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getBlogPosts', {}) });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update post');
    },
  });

  const openNewDialog = () => {
    setEditingPostId(null);
    setFormData(emptyForm);
    setNewImageUrl('');
    setIsFormLoaded(false);
    setIsDialogOpen(true);
  };

  const openEditDialog = (post: BlogPost) => {
    setEditingPostId(post._id);
    // Set initial values from list data while we load full content
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: '', // Will be loaded from postDetails
      coverImage: post.coverImage || '',
      images: [],
      category: post.category,
      tags: post.tags.join(', '),
      isPublished: post.isPublished,
    });
    setNewImageUrl('');
    setIsFormLoaded(false);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setEditingPostId(null);
    setFormData(emptyForm);
    setIsFormLoaded(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.excerpt || !formData.content || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    savePost({
      id: editingPostId || undefined,
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      coverImage: formData.coverImage || undefined,
      images: formData.images.length > 0 ? formData.images : undefined,
      category: formData.category,
      tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      isPublished: formData.isPublished,
    });
  };

  const handleQuickPublish = (post: BlogPost, publish: boolean) => {
    // We need to fetch full post details first to update it
    togglePublish({
      id: post._id,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content || 'Content pending...', // Placeholder if not loaded
      category: post.category,
      tags: post.tags,
      isPublished: publish,
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      deletePost({ id });
    }
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  const addImage = () => {
    if (newImageUrl && newImageUrl.startsWith('http')) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, newImageUrl],
      }));
      setNewImageUrl('');
    } else {
      toast.error('Please enter a valid image URL');
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const insertImageInContent = (url: string) => {
    const imageMarkdown = `\n\n![Image](${url})\n\n`;
    setFormData((prev) => ({
      ...prev,
      content: prev.content + imageMarkdown,
    }));
    toast.success('Image inserted into content');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link
                to="/admin"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden sm:inline">Back to Dashboard</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Blog Posts</h1>
            <p className="text-gray-600">Create and manage your blog articles</p>
          </div>
          <Button onClick={openNewDialog}>
            <Plus className="h-4 w-4 mr-2" />
            New Blog Post
          </Button>
        </div>

        {/* Posts List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading posts...</p>
          </div>
        ) : posts && posts.length > 0 ? (
          <div className="grid gap-4">
            {posts.map((post) => (
              <Card key={post._id}>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      {post.coverImage ? (
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FileText className="h-8 w-8 text-gray-400" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {post.title}
                          </h3>
                          <Badge variant={post.isPublished ? 'default' : 'secondary'}>
                            {post.isPublished ? 'Published' : 'Draft'}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{post.category}</span>
                          <span>
                            {post.publishedAt
                              ? `Published ${new Date(post.publishedAt).toLocaleDateString()}`
                              : `Created ${new Date(post.createdAt).toLocaleDateString()}`}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                      {/* Quick Publish/Unpublish Button */}
                      {post.isPublished ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleQuickPublish(post, false)}
                          disabled={isTogglingPublish}
                          title="Unpublish post"
                        >
                          <EyeOff className="h-4 w-4 mr-1" />
                          <span className="hidden sm:inline">Unpublish</span>
                        </Button>
                      ) : (
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleQuickPublish(post, true)}
                          disabled={isTogglingPublish}
                          title="Publish post"
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Send className="h-4 w-4 mr-1" />
                          <span className="hidden sm:inline">Publish</span>
                        </Button>
                      )}
                      {/* View Published Post */}
                      {post.isPublished && (
                        <Link to={`/blog/${post.slug}`} target="_blank">
                          <Button variant="ghost" size="sm" title="View post">
                            <Globe className="h-4 w-4" />
                          </Button>
                        </Link>
                      )}
                      {/* Edit Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(post)}
                        title="Edit post"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {/* Delete Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(post._id)}
                        title="Delete post"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No blog posts yet
              </h3>
              <p className="text-gray-600 mb-4">
                Create your first blog post to share with your readers.
              </p>
              <Button onClick={openNewDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Create First Post
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingPostId ? 'Edit Blog Post' : 'Create New Blog Post'}
            </DialogTitle>
          </DialogHeader>

          {/* Loading state for edit mode */}
          {editingPostId && isLoadingDetails && !isFormLoaded ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading post content...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="Enter post title"
                />
              </div>

              {/* Excerpt */}
              <div>
                <Label htmlFor="excerpt">Excerpt / Summary *</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="Brief summary of the post (shown in listings)"
                  rows={2}
                />
              </div>

              {/* Cover Image */}
              <div>
                <Label htmlFor="coverImage">Cover Image URL</Label>
                <Input
                  id="coverImage"
                  value={formData.coverImage}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, coverImage: e.target.value }))
                  }
                  placeholder="https://example.com/image.jpg"
                />
                {formData.coverImage && (
                  <div className="mt-2">
                    <img
                      src={formData.coverImage}
                      alt="Cover preview"
                      className="max-w-xs h-32 object-cover rounded-lg"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Category */}
              <div>
                <Label htmlFor="category">Category *</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, category: e.target.value }))
                  }
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  {defaultCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div>
                <Label htmlFor="tags">Tags (comma separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, tags: e.target.value }))
                  }
                  placeholder="e.g., Health, Tips, Cancer"
                />
              </div>

              {/* Content Images */}
              <div>
                <Label>Content Images</Label>
                <p className="text-sm text-gray-500 mb-2">
                  Add image URLs to include in your post. Click "Insert" to add them to the content.
                </p>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  <Button type="button" variant="outline" onClick={addImage}>
                    <Image className="h-4 w-4 mr-2" />
                    Add
                  </Button>
                </div>
                {formData.images.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                    {formData.images.map((img, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={img}
                          alt={`Image ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🖼️</text></svg>';
                          }}
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded-lg flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() => insertImageInContent(img)}
                          >
                            Insert
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Content */}
              <div>
                <Label htmlFor="content">Content * (Markdown supported)</Label>
                <p className="text-sm text-gray-500 mb-2">
                  Use ## for headings, - for lists, **bold**, and ![alt](url) for images
                </p>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, content: e.target.value }))
                  }
                  placeholder="Write your blog post content here...

## Section Heading

Your content goes here. Use **bold** for emphasis.

- List item 1
- List item 2

![Image description](https://example.com/image.jpg)"
                  rows={15}
                  className="font-mono text-sm"
                />
              </div>

              {/* Published Toggle */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, isPublished: e.target.checked }))
                  }
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <Label htmlFor="isPublished" className="cursor-pointer flex-1">
                  {formData.isPublished ? (
                    <div>
                      <span className="flex items-center gap-2 font-medium text-green-700">
                        <Eye className="h-4 w-4" />
                        Published
                      </span>
                      <span className="text-sm text-gray-500">
                        This post is visible to the public
                      </span>
                    </div>
                  ) : (
                    <div>
                      <span className="flex items-center gap-2 font-medium text-gray-700">
                        <EyeOff className="h-4 w-4" />
                        Draft
                      </span>
                      <span className="text-sm text-gray-500">
                        Only you can see this post
                      </span>
                    </div>
                  )}
                </Label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm text-gray-500">
                  {editingPostId ? 'Editing existing post' : 'Creating new post'}
                </div>
                <div className="flex items-center gap-3">
                  <Button type="button" variant="outline" onClick={closeDialog}>
                    Cancel
                  </Button>
                  {!formData.isPublished && (
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isSaving}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, isPublished: false }));
                        // Trigger form submit
                        const form = document.querySelector('form');
                        if (form) form.requestSubmit();
                      }}
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Draft
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={isSaving}
                    className={formData.isPublished ? 'bg-green-600 hover:bg-green-700' : ''}
                  >
                    {formData.isPublished ? (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        {isSaving ? 'Publishing...' : editingPostId ? 'Update & Publish' : 'Publish Post'}
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4 mr-2" />
                        {isSaving ? 'Saving...' : editingPostId ? 'Update Post' : 'Create Post'}
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
