import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  Save,
  X,
} from 'lucide-react';
import { Button } from '@/client/components/ui/Button';
import { Input } from '@/client/components/ui/Input';
import { Label } from '@/client/components/ui/Label';
import { Textarea } from '@/client/components/ui/Textarea';
import { Select } from '@/client/components/ui/Select';
import { Card, CardContent } from '@/client/components/ui/Card';
import { Badge } from '@/client/components/ui/Badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/client/components/ui/Dialog';

type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  imageUrl?: string;
  isActive: boolean;
  order: number;
};

const iconOptions = [
  'Scan',
  'Heart',
  'Bone',
  'HeartPulse',
  'Activity',
  'Radiation',
];

export default function AdminServices() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const queryClient = useQueryClient();

  const { data: services, isLoading } = useQuery({
    ...modelenceQuery<Service[]>('medical.getAllServices'),
  });

  const { mutate: saveService, isPending: isSaving } = useMutation({
    ...modelenceMutation('medical.saveService'),
    onSuccess: () => {
      toast.success(editingService ? 'Service updated' : 'Service created');
      setIsDialogOpen(false);
      setEditingService(null);
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllServices') });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to save service');
    },
  });

  const { mutate: deleteService } = useMutation({
    ...modelenceMutation('medical.deleteService'),
    onSuccess: () => {
      toast.success('Service deleted');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAllServices') });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete service');
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    saveService({
      id: editingService?._id,
      title: formData.get('title') as string,
      shortDescription: formData.get('shortDescription') as string,
      fullDescription: formData.get('fullDescription') as string,
      icon: formData.get('icon') as string,
      imageUrl: formData.get('imageUrl') as string,
      isActive: formData.get('isActive') === 'true',
      order: parseInt(formData.get('order') as string) || 0,
    });
  };

  const openCreateDialog = () => {
    setEditingService(null);
    setIsDialogOpen(true);
  };

  const openEditDialog = (service: Service) => {
    setEditingService(service);
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/admin"
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </Link>
            <Button onClick={openCreateDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Add Service
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Services</h1>
          <p className="text-gray-600">Manage your medical services</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">Loading...</div>
        ) : services && services.length > 0 ? (
          <div className="space-y-4">
            {services.map((service) => (
              <Card key={service._id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {service.title}
                        </h3>
                        <Badge variant={service.isActive ? 'success' : 'secondary'}>
                          {service.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                        <span className="text-sm text-gray-500">
                          Order: {service.order}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(service)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this service?')) {
                            deleteService({ id: service._id });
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
              <p className="text-gray-600 mb-4">No services found</p>
              <Button onClick={openCreateDialog}>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Service
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingService ? 'Edit Service' : 'Add New Service'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                required
                defaultValue={editingService?.title}
                placeholder="e.g., PET-CT Scan"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="shortDescription">Short Description *</Label>
              <Textarea
                id="shortDescription"
                name="shortDescription"
                required
                defaultValue={editingService?.shortDescription}
                placeholder="Brief description for listings..."
                className="mt-1"
                rows={2}
              />
            </div>

            <div>
              <Label htmlFor="fullDescription">Full Description *</Label>
              <Textarea
                id="fullDescription"
                name="fullDescription"
                required
                defaultValue={editingService?.fullDescription}
                placeholder="Detailed description for service page..."
                className="mt-1"
                rows={6}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="icon">Icon *</Label>
                <Select
                  id="icon"
                  name="icon"
                  required
                  defaultValue={editingService?.icon || 'Scan'}
                  className="mt-1"
                >
                  {iconOptions.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <Label htmlFor="order">Display Order</Label>
                <Input
                  id="order"
                  name="order"
                  type="number"
                  defaultValue={editingService?.order || 0}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="imageUrl">Image URL (optional)</Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                type="url"
                defaultValue={editingService?.imageUrl}
                placeholder="https://example.com/image.jpg"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="isActive">Status</Label>
              <Select
                id="isActive"
                name="isActive"
                defaultValue={editingService?.isActive?.toString() || 'true'}
                className="mt-1"
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </Select>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button type="submit" disabled={isSaving}>
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save Service'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
