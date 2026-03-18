import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { modelenceQuery } from '@modelence/react-query';
import { X, ZoomIn } from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';

type GalleryImage = {
  _id: string;
  title: string;
  description?: string;
  imageUrl: string;
  category: string;
};

const categories = ['All', 'Clinic', 'Equipment', 'Events', 'Certificates'];

// Default gallery images with placeholder data
const defaultImages: GalleryImage[] = [
  {
    _id: '1',
    title: 'Nuclear Medicine Department',
    description: 'Our state-of-the-art nuclear medicine facility',
    imageUrl: '',
    category: 'clinic',
  },
  {
    _id: '2',
    title: 'PET-CT Scanner',
    description: 'Advanced PET-CT imaging equipment',
    imageUrl: '',
    category: 'equipment',
  },
  {
    _id: '3',
    title: 'Gamma Camera',
    description: 'Modern gamma camera for diagnostic imaging',
    imageUrl: '',
    category: 'equipment',
  },
  {
    _id: '4',
    title: 'Medical Conference 2023',
    description: 'Dr. Chaudhary presenting at national conference',
    imageUrl: '',
    category: 'events',
  },
  {
    _id: '5',
    title: 'Patient Care Area',
    description: 'Comfortable waiting and consultation area',
    imageUrl: '',
    category: 'clinic',
  },
  {
    _id: '6',
    title: 'Board Certification',
    description: 'Nuclear Medicine Board Certification',
    imageUrl: '',
    category: 'certificates',
  },
  {
    _id: '7',
    title: 'Thyroid Imaging Room',
    description: 'Dedicated room for thyroid procedures',
    imageUrl: '',
    category: 'clinic',
  },
  {
    _id: '8',
    title: 'Medical Workshop',
    description: 'Training workshop for medical professionals',
    imageUrl: '',
    category: 'events',
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const { data: images } = useQuery({
    ...modelenceQuery<GalleryImage[]>('medical.getGalleryImages', {}),
  });

  const displayImages = images && images.length > 0 ? images : defaultImages;

  const filteredImages =
    selectedCategory === 'All'
      ? displayImages
      : displayImages.filter(
          (img) => img.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-medium">Visual Tour</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Photo Gallery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take a visual tour of our facilities, equipment, and team. See the
            modern technology and comfortable environment we provide for our
            patients.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : ''
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <button
                key={image._id}
                onClick={() => setSelectedImage(image)}
                className={`group relative aspect-square rounded-xl overflow-hidden bg-gray-100 hover-lift stagger-${Math.min(
                  index + 1,
                  6
                )}`}
              >
                {image.imageUrl ? (
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50">
                    <span className="text-4xl font-bold text-blue-200">
                      {image.title[0]}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-sm font-medium truncate">
                    {image.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">
                No images found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 animate-in fade-in-0"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 text-white hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-8 w-8" />
          </button>

          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gray-100">
                {selectedImage.imageUrl ? (
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50">
                    <span className="text-8xl font-bold text-blue-200">
                      {selectedImage.title[0]}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {selectedImage.title}
                </h3>
                {selectedImage.description && (
                  <p className="text-gray-600">{selectedImage.description}</p>
                )}
                <p className="text-sm text-blue-600 mt-2 capitalize">
                  Category: {selectedImage.category}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
