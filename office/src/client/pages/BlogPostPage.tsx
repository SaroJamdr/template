import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { modelenceQuery } from '@modelence/react-query';
import { Calendar, ArrowLeft, Tag, Share2, User } from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';
import { Badge } from '@/client/components/ui/Badge';
import { Card, CardContent } from '@/client/components/ui/Card';
import LoadingSpinner from '@/client/components/LoadingSpinner';

type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  images?: string[];
  category: string;
  tags: string[];
  publishedAt: string;
};

// Default blog post content
const defaultPosts: Record<string, BlogPost> = {
  'understanding-pet-ct-scans': {
    _id: '1',
    title: 'Understanding PET-CT Scans: What Patients Need to Know',
    slug: 'understanding-pet-ct-scans',
    excerpt: 'Learn about PET-CT scans, how they work, what to expect during the procedure, and how they help in diagnosing various conditions including cancer.',
    content: `Positron Emission Tomography combined with Computed Tomography (PET-CT) is one of the most powerful diagnostic tools in modern medicine. This comprehensive guide will help you understand what to expect and how this technology benefits patient care.

## What is a PET-CT Scan?

A PET-CT scan combines two imaging technologies:
- **PET (Positron Emission Tomography)**: Shows how your tissues and organs are functioning
- **CT (Computed Tomography)**: Provides detailed anatomical images

Together, they create a complete picture of both the structure and metabolic activity of your body.

## Why is PET-CT Performed?

PET-CT scans are commonly used for:

1. **Cancer Detection and Staging**: Identifying the location and extent of tumors
2. **Treatment Monitoring**: Evaluating how well cancer is responding to treatment
3. **Recurrence Detection**: Checking if cancer has returned after treatment
4. **Cardiac Assessment**: Evaluating heart function and viability
5. **Neurological Conditions**: Assessing brain disorders

## What to Expect During the Procedure

### Before the Scan
- Fast for 4-6 hours before your appointment
- Avoid strenuous exercise for 24 hours before
- Inform your doctor about any medications, especially if you have diabetes
- Wear comfortable, loose-fitting clothing

### During the Scan
1. A small amount of radioactive tracer (usually FDG) is injected
2. You'll rest quietly for 45-60 minutes while the tracer distributes
3. You'll lie on a table that slowly moves through the scanner
4. The actual scanning takes about 20-30 minutes

### After the Scan
- You can resume normal activities immediately
- Drink plenty of water to help flush the tracer from your body
- Results are typically available within 24-48 hours

## Is PET-CT Safe?

PET-CT scans are very safe. The amount of radiation exposure is minimal and similar to other common medical imaging procedures. The benefits of accurate diagnosis far outweigh the minimal risks.

## Conclusion

PET-CT scanning is a valuable diagnostic tool that provides comprehensive information for accurate diagnosis and treatment planning. If you have questions about whether a PET-CT scan is right for you, consult with Dr. Chaudhary for personalized advice.`,
    category: 'Diagnostic Imaging',
    tags: ['PET-CT', 'Cancer', 'Diagnosis'],
    publishedAt: new Date().toISOString(),
  },
  'thyroid-disorders-early-signs': {
    _id: '2',
    title: 'Thyroid Disorders: Early Signs and Treatment Options',
    slug: 'thyroid-disorders-early-signs',
    excerpt: 'Thyroid disorders affect millions of people. Learn about the early signs to watch for and the various treatment options available, including radioiodine therapy.',
    content: `The thyroid gland plays a crucial role in regulating your body's metabolism. Understanding thyroid disorders and recognizing their early signs can lead to better outcomes.

## Understanding Your Thyroid

The thyroid is a butterfly-shaped gland in your neck that produces hormones controlling:
- Metabolism
- Heart rate
- Body temperature
- Energy levels
- Weight

## Common Thyroid Disorders

### Hyperthyroidism (Overactive Thyroid)
When your thyroid produces too much hormone, you may experience:
- Rapid heartbeat
- Weight loss despite normal appetite
- Anxiety and irritability
- Trembling hands
- Heat intolerance
- Increased sweating

### Hypothyroidism (Underactive Thyroid)
When your thyroid doesn't produce enough hormone:
- Fatigue
- Weight gain
- Cold sensitivity
- Dry skin
- Depression
- Constipation

### Thyroid Nodules
Lumps in the thyroid that may be:
- Benign (non-cancerous)
- Cancerous (requiring further treatment)

## Diagnosis

Nuclear medicine plays a key role in thyroid diagnosis:
- **Thyroid Scan**: Uses radioactive iodine to visualize thyroid function
- **Thyroid Uptake Test**: Measures how much iodine your thyroid absorbs
- **Blood Tests**: Check thyroid hormone levels

## Treatment Options

### Radioiodine Therapy
A highly effective treatment for:
- Hyperthyroidism
- Thyroid cancer (after surgery)
- Toxic nodular goiter

The treatment involves taking a capsule containing radioactive iodine, which is absorbed by the thyroid and destroys overactive cells.

### Medication
- Antithyroid drugs for hyperthyroidism
- Thyroid hormone replacement for hypothyroidism

### Surgery
May be needed for:
- Large nodules
- Thyroid cancer
- Severe hyperthyroidism

## When to See a Doctor

Seek medical attention if you notice:
- A lump in your neck
- Unexplained weight changes
- Persistent fatigue
- Heart palpitations
- Difficulty swallowing

Early detection and treatment of thyroid disorders can significantly improve quality of life.`,
    category: 'Thyroid Health',
    tags: ['Thyroid', 'Treatment', 'Health Tips'],
    publishedAt: new Date().toISOString(),
  },
};

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: post, isLoading } = useQuery({
    ...modelenceQuery<BlogPost | null>('medical.getBlogPostBySlug', { slug }),
    enabled: !!slug,
  });

  const displayPost = post || (slug ? defaultPosts[slug] : null);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (!displayPost) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Article Not Found
            </h1>
            <Link to="/blog">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>

          <Badge variant="secondary" className="mb-4">
            {displayPost.category}
          </Badge>

          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {displayPost.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Dr. Amardeep Chaudhary</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>
                {new Date(displayPost.publishedAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      {displayPost.coverImage && (
        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <img
              src={displayPost.coverImage}
              alt={displayPost.title}
              className="w-full h-64 lg:h-96 object-cover rounded-xl shadow-lg -mt-8"
            />
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            {displayPost.content.split('\n\n').map((block, index) => {
              // Handle images: ![alt](url)
              const imageMatch = block.match(/!\[([^\]]*)\]\(([^)]+)\)/);
              if (imageMatch) {
                const [, alt, src] = imageMatch;
                return (
                  <figure key={index} className="my-8">
                    <img
                      src={src}
                      alt={alt || 'Blog image'}
                      className="w-full rounded-lg shadow-md"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    {alt && (
                      <figcaption className="text-center text-sm text-gray-500 mt-2">
                        {alt}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                    {block.replace('## ', '')}
                  </h2>
                );
              }
              if (block.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                    {block.replace('### ', '')}
                  </h3>
                );
              }
              if (block.startsWith('- ') || block.startsWith('1. ')) {
                const items = block.split('\n').filter(line => line.trim());
                const isOrdered = block.startsWith('1. ');
                const ListTag = isOrdered ? 'ol' : 'ul';
                return (
                  <ListTag key={index} className={`my-4 ${isOrdered ? 'list-decimal' : 'list-disc'} list-inside space-y-2`}>
                    {items.map((item, i) => (
                      <li key={i} className="text-gray-700">
                        {item.replace(/^[-\d.]+\s*\*\*([^*]+)\*\*:?\s*/, (_, bold) => `${bold}: `).replace(/^[-\d.]+\s*/, '')}
                      </li>
                    ))}
                  </ListTag>
                );
              }
              return (
                <p key={index} className="text-gray-700 my-4">
                  {block}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex items-center gap-3">
              <Tag className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">Tags:</span>
              <div className="flex flex-wrap gap-2">
                {displayPost.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Share */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-sm text-gray-600">Share this article:</span>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </section>

      {/* Author Card */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full gradient-medical flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  AC
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Dr. Amardeep Chaudhary
                  </h3>
                  <p className="text-sm text-blue-600 mb-2">
                    Nuclear Medicine Specialist
                  </p>
                  <p className="text-sm text-gray-600">
                    Dr. Chaudhary is a board-certified nuclear medicine specialist
                    at Birat Medical College Teaching Hospital, Nepal. He is
                    passionate about patient education and advancing nuclear
                    medicine practice.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
