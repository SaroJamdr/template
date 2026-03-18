import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Calendar,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent } from '@/client/components/ui/Card';
import { Badge } from '@/client/components/ui/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/client/components/ui/Tabs';
import { useState } from 'react';

type Appointment = {
  _id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  preferredDate: string;
  preferredTime: string;
  serviceName?: string;
  message?: string;
  status: string;
  createdAt: string;
};

const statusConfig = {
  pending: { label: 'Pending', variant: 'warning' as const, icon: Clock },
  confirmed: { label: 'Confirmed', variant: 'success' as const, icon: CheckCircle },
  completed: { label: 'Completed', variant: 'default' as const, icon: CheckCircle },
  cancelled: { label: 'Cancelled', variant: 'destructive' as const, icon: XCircle },
};

export default function AdminAppointments() {
  const [activeTab, setActiveTab] = useState('pending');
  const queryClient = useQueryClient();

  const { data: appointments, isLoading } = useQuery({
    ...modelenceQuery<Appointment[]>('medical.getAppointments', {}),
  });

  const { mutate: updateStatus } = useMutation({
    ...modelenceMutation('medical.updateAppointmentStatus'),
    onSuccess: () => {
      toast.success('Appointment status updated');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAppointments', {}) });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update status');
    },
  });

  const filteredAppointments = appointments?.filter(
    (apt) => activeTab === 'all' || apt.status === activeTab
  );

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
          <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600">Manage patient appointment requests</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {isLoading ? (
              <div className="text-center py-12">Loading...</div>
            ) : filteredAppointments && filteredAppointments.length > 0 ? (
              <div className="space-y-4">
                {filteredAppointments.map((apt) => {
                  const config = statusConfig[apt.status as keyof typeof statusConfig] || statusConfig.pending;
                  const StatusIcon = config.icon;

                  return (
                    <Card key={apt._id}>
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {apt.patientName}
                              </h3>
                              <Badge variant={config.variant}>
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {config.label}
                              </Badge>
                            </div>

                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                <span>
                                  {new Date(apt.preferredDate).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Clock className="h-4 w-4 text-gray-400" />
                                <span>{apt.preferredTime}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Mail className="h-4 w-4 text-gray-400" />
                                <span>{apt.patientEmail}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Phone className="h-4 w-4 text-gray-400" />
                                <span>{apt.patientPhone}</span>
                              </div>
                            </div>

                            {apt.serviceName && (
                              <p className="mt-2 text-sm text-gray-600">
                                <strong>Service:</strong> {apt.serviceName}
                              </p>
                            )}

                            {apt.message && (
                              <p className="mt-2 text-sm text-gray-600">
                                <strong>Message:</strong> {apt.message}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {apt.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() =>
                                    updateStatus({ id: apt._id, status: 'confirmed' })
                                  }
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Confirm
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() =>
                                    updateStatus({ id: apt._id, status: 'cancelled' })
                                  }
                                >
                                  <XCircle className="h-4 w-4 mr-1" />
                                  Cancel
                                </Button>
                              </>
                            )}
                            {apt.status === 'confirmed' && (
                              <Button
                                size="sm"
                                onClick={() =>
                                  updateStatus({ id: apt._id, status: 'completed' })
                                }
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Mark Complete
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <AlertCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-600">No appointments found</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
