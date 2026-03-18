import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { modelenceQuery } from '@modelence/react-query';
import { Calendar, ArrowRight, Tag } from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent } from '@/client/components/ui/Card';
import { Badge } from '@/client/components/ui/Badge';

type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: string;
  category: string;
  tags: string[];
  publishedAt: string;
};

const defaultPosts: BlogPost[] = [
  {
    _id: '1',
    title: 'Understanding PET-CT Scans: What Patients Need to Know',
    slug: 'understanding-pet-ct-scans',
    excerpt: 'Learn about PET-CT scans, how they work, what to expect during the procedure, and how they help in diagnosing various conditions including cancer.',
    category: 'Diagnostic Imaging',
    tags: ['PET-CT', 'Cancer', 'Diagnosis'],
    publishedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    title: 'Thyroid Disorders: Early Signs and Treatment Options',
    slug: 'thyroid-disorders-early-signs',
    excerpt: 'Thyroid disorders affect millions of people. Learn about the early signs to watch for and the various treatment options available, including radioiodine therapy.',
    category: 'Thyroid Health',
    tags: ['Thyroid', 'Treatment', 'Health Tips'],
    publishedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    title: 'Nuclear Medicine: Safe and Effective Diagnostic Tool',
    slug: 'nuclear-medicine-safety',
    excerpt: 'Many patients have concerns about radiation exposure during nuclear medicine procedures. This article addresses common concerns and explains safety measures.',
    category: 'Patient Education',
    tags: ['Safety', 'Nuclear Medicine', 'FAQ'],
    publishedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    title: 'Preparing for Your Bone Scan: A Complete Guide',
    slug: 'preparing-for-bone-scan',
    excerpt: 'A comprehensive guide on how to prepare for your bone scan, what to expect during the procedure, and understanding your results.',
    category: 'Patient Guides',
    tags: ['Bone Scan', 'Preparation', 'Guide'],
    publishedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    title: 'Heart Health: When Do You Need Cardiac Imaging?',
    slug: 'when-need-cardiac-imaging',
    excerpt: 'Understanding when cardiac nuclear imaging is recommended and how it helps diagnose heart conditions. Learn about symptoms that warrant testing.',
    category: 'Cardiac Health',
    tags: ['Heart', 'Cardiac', 'Prevention'],
    publishedAt: new Date().toISOString(),
  },
  {
    _id: '6',
    title: 'Advances in Nuclear Medicine: What\'s New in 2024',
    slug: 'advances-nuclear-medicine-2024',
    excerpt: 'Explore the latest advances in nuclear medicine technology and treatments, including new tracers and therapeutic options.',
    category: 'Medical Advances',
    tags: ['Technology', 'Research', 'Innovation'],
    publishedAt: new Date().toISOString(),
  },
];

export default function BlogPage() {
  const { data: posts } = useQuery({
    ...modelenceQuery<BlogPost[]>('medical.getBlogPosts', {}),
  });

  const displayPosts = posts && posts.length > 0 ? posts : defaultPosts;

  const categories = [...new Set(displayPosts.map((p) => p.category))];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-medium">Health Resources</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Blog & Health Articles
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed about nuclear medicine, health tips, and the latest
            advances in diagnostic imaging and treatments.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-gray-600">Categories:</span>
            <Button variant="secondary" size="sm" className="rounded-full">
              All Posts
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant="ghost"
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayPosts.map((post, index) => (
              <Link
                key={post._id}
                to={`/blog/${post.slug}`}
                className={`block stagger-${Math.min(index + 1, 6)}`}
              >
                <Card className="h-full hover-lift overflow-hidden group">
                  {/* Cover Image or Placeholder */}
                  {post.coverImage ? (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          (e.target as HTMLImageElement).parentElement!.innerHTML = `
                            <div class="w-full h-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                              <div class="text-blue-300 text-6xl font-bold">${post.title[0]}</div>
                            </div>
                          `;
                        }}
                      />
                    </div>
                  ) : (
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
                      <div className="text-blue-300 text-6xl font-bold">
                        {post.title[0]}
                      </div>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {post.tags.slice(0, 2).join(', ')}
                        </span>
                      </div>
                      <span className="text-blue-600 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        Read More
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {displayPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">
                No blog posts available yet. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
            Stay Updated
          </h2>
          <p className="text-gray-600 mb-6">
            Subscribe to receive the latest health articles and updates from Dr.
            Chaudhary.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
