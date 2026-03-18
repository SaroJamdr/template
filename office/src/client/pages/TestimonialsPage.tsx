import { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import toast from 'react-hot-toast';
import { Star, Send, CheckCircle, Quote } from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';
import { Input } from '@/client/components/ui/Input';
import { Label } from '@/client/components/ui/Label';
import { Textarea } from '@/client/components/ui/Textarea';
import { Card, CardContent } from '@/client/components/ui/Card';

type Testimonial = {
  _id: string;
  patientName: string;
  patientInitials: string;
  rating: number;
  content: string;
  condition?: string;
};

const defaultTestimonials: Testimonial[] = [
  {
    _id: '1',
    patientName: 'Ramesh K.',
    patientInitials: 'RK',
    rating: 5,
    content: 'Dr. Chaudhary explained every step of my PET-CT scan clearly. The diagnosis was accurate and helped my oncologist plan the best treatment. Highly recommended!',
    condition: 'Cancer Screening',
  },
  {
    _id: '2',
    patientName: 'Sunita M.',
    patientInitials: 'SM',
    rating: 5,
    content: "After years of thyroid problems, Dr. Chaudhary's radioiodine therapy changed my life. Professional, caring, and extremely knowledgeable.",
    condition: 'Thyroid Disorder',
  },
  {
    _id: '3',
    patientName: 'Prakash T.',
    patientInitials: 'PT',
    rating: 5,
    content: "The bone scan at Birat Medical College was quick and painless. Dr. Chaudhary's expertise helped identify issues that other tests had missed.",
    condition: 'Bone Assessment',
  },
  {
    _id: '4',
    patientName: 'Anita S.',
    patientInitials: 'AS',
    rating: 5,
    content: 'I was nervous about getting a cardiac scan, but Dr. Chaudhary and his team made me feel comfortable. The results were detailed and helped my cardiologist.',
    condition: 'Cardiac Evaluation',
  },
  {
    _id: '5',
    patientName: 'Bikash R.',
    patientInitials: 'BR',
    rating: 5,
    content: 'Excellent service and very professional. Dr. Chaudhary took time to explain everything and answered all my questions patiently.',
    condition: 'General Consultation',
  },
  {
    _id: '6',
    patientName: 'Kamala D.',
    patientInitials: 'KD',
    rating: 5,
    content: "My mother's treatment for thyroid cancer was handled with utmost care. We are grateful for Dr. Chaudhary's expertise and compassion.",
    condition: 'Thyroid Cancer Treatment',
  },
];

export default function TestimonialsPage() {
  const [rating, setRating] = useState(5);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const queryClient = useQueryClient();

  const { data: testimonials } = useQuery({
    ...modelenceQuery<Testimonial[]>('medical.getTestimonials', {}),
  });

  const { mutate: submitTestimonial, isPending } = useMutation({
    ...modelenceMutation('medical.submitTestimonial'),
    onSuccess: () => {
      setIsSubmitted(true);
      toast.success('Thank you for your testimonial!');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getTestimonials', {}) });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to submit testimonial');
    },
  });

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      submitTestimonial({
        patientName: formData.get('patientName') as string,
        rating,
        content: formData.get('content') as string,
        condition: formData.get('condition') as string,
      });
    },
    [submitTestimonial, rating]
  );

  const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : defaultTestimonials;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-medium">Patient Stories</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read what our patients have to say about their experience with Dr.
            Chaudhary and our nuclear medicine services.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayTestimonials.map((testimonial, index) => (
              <Card
                key={testimonial._id}
                className={`hover-lift stagger-${Math.min(index + 1, 6)}`}
              >
                <CardContent className="p-6">
                  <Quote className="h-8 w-8 text-blue-100 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < testimonial.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                      {testimonial.patientInitials}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {testimonial.patientName}
                      </div>
                      {testimonial.condition && (
                        <div className="text-sm text-gray-500">
                          {testimonial.condition}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Testimonial Form */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Share Your Experience
            </h2>
            <p className="text-gray-600">
              We'd love to hear about your experience with our services.
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Thank You!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Your testimonial has been submitted and will be reviewed
                    before being published.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Submit Another Testimonial
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="patientName">Your Name *</Label>
                    <Input
                      id="patientName"
                      name="patientName"
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="condition">Treatment/Service Received</Label>
                    <Input
                      id="condition"
                      name="condition"
                      type="text"
                      placeholder="e.g., Thyroid Scan, PET-CT"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>Your Rating *</Label>
                    <div className="flex gap-2 mt-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`h-8 w-8 ${
                              value <= rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="content">Your Testimonial *</Label>
                    <Textarea
                      id="content"
                      name="content"
                      required
                      placeholder="Share your experience with our services..."
                      className="mt-1"
                      rows={5}
                      minLength={20}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Minimum 20 characters
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={isPending}
                  >
                    {isPending ? (
                      'Submitting...'
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Testimonial
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
