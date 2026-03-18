import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Star,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent } from '@/client/components/ui/Card';
import { Badge } from '@/client/components/ui/Badge';

type Testimonial = {
  _id: string;
  patientName: string;
  patientInitials: string;
  rating: number;
  content: string;
  condition?: string;
  isApproved: boolean;
  isFeatured: boolean;
  createdAt: string;
};

export default function AdminTestimonials() {
  const queryClient = useQueryClient();

  const { data: testimonials, isLoading } = useQuery({
    ...modelenceQuery<Testimonial[]>('medical.getAllTestimonials'),
  });

  const { mutate: updateTestimonial } = useMutation({
    ...modelenceMutation('medical.updateTestimonial'),
    onSuccess: () => {
      toast.success('Testimonial updated');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllTestimonials') });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update testimonial');
    },
  });

  const { mutate: deleteTestimonial } = useMutation({
    ...modelenceMutation('medical.deleteTestimonial'),
    onSuccess: () => {
      toast.success('Testimonial deleted');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllTestimonials') });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete testimonial');
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link
              to="/admin"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-gray-600">Manage patient testimonials</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">Loading...</div>
        ) : testimonials && testimonials.length > 0 ? (
          <div className="space-y-4">
            {testimonials.map((testimonial) => (
              <Card key={testimonial._id}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                          {testimonial.patientInitials}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {testimonial.patientName}
                          </h3>
                          {testimonial.condition && (
                            <p className="text-sm text-gray-500">
                              {testimonial.condition}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Badge variant={testimonial.isApproved ? 'success' : 'warning'}>
                            {testimonial.isApproved ? 'Approved' : 'Pending'}
                          </Badge>
                          {testimonial.isFeatured && (
                            <Badge variant="default">
                              <Sparkles className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < testimonial.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>

                      <p className="text-gray-700">"{testimonial.content}"</p>

                      <p className="text-sm text-gray-400 mt-2">
                        Submitted: {new Date(testimonial.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {!testimonial.isApproved ? (
                        <Button
                          size="sm"
                          onClick={() =>
                            updateTestimonial({
                              id: testimonial._id,
                              isApproved: true,
                            })
                          }
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            updateTestimonial({
                              id: testimonial._id,
                              isApproved: false,
                            })
                          }
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Unapprove
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant={testimonial.isFeatured ? 'secondary' : 'outline'}
                        onClick={() =>
                          updateTestimonial({
                            id: testimonial._id,
                            isFeatured: !testimonial.isFeatured,
                          })
                        }
                      >
                        <Sparkles className="h-4 w-4 mr-1" />
                        {testimonial.isFeatured ? 'Unfeature' : 'Feature'}
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this testimonial?')) {
                            deleteTestimonial({ id: testimonial._id });
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <AlertCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-600">No testimonials found</p>
              <p className="text-sm text-gray-500 mt-2">
                Testimonials submitted by patients will appear here
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
