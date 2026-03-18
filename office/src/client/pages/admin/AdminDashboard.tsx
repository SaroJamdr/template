import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import { useSession, logout } from 'modelence/client';
import toast from 'react-hot-toast';
import {
  Calendar,
  FileText,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  Image,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/client/components/ui/Card';

type DashboardStats = {
  pendingAppointments: number;
  unreadMessages: number;
  publishedPosts: number;
  approvedTestimonials: number;
};

type Appointment = {
  _id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  preferredDate: string;
  preferredTime: string;
  serviceName?: string;
  status: string;
  createdAt: string;
};

export default function AdminDashboard() {
  useSession(); // Check that user is authenticated
  const queryClient = useQueryClient();

  const { data: stats } = useQuery({
    ...modelenceQuery<DashboardStats>('medical.getDashboardStats'),
  });

  const { data: recentAppointments } = useQuery({
    ...modelenceQuery<Appointment[]>('medical.getAppointments', { status: 'pending' }),
  });

  const { mutate: seedData, isPending: isSeeding } = useMutation({
    ...modelenceMutation('medical.seedDemoData'),
    onSuccess: () => {
      toast.success('Demo data seeded successfully!');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getDashboardStats') });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to seed data');
    },
  });

  const { mutate: updateStatus } = useMutation({
    ...modelenceMutation('medical.updateAppointmentStatus'),
    onSuccess: () => {
      toast.success('Appointment status updated');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getAppointments', {}) });
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getDashboardStats') });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to update status');
    },
  });

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-medical flex items-center justify-center text-white font-bold">
                  AC
                </div>
                <div className="hidden sm:block">
                  <div className="font-semibold text-gray-900">Admin Dashboard</div>
                  <div className="text-xs text-gray-500">Dr. Amardeep Chaudhary</div>
                </div>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden sm:block">
                Welcome, Admin
              </span>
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
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's an overview of your website.</p>
          </div>
          <Button onClick={() => seedData({})} disabled={isSeeding}>
            <Sparkles className="h-4 w-4 mr-2" />
            {isSeeding ? 'Seeding...' : 'Seed Demo Data'}
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.pendingAppointments || 0}
                  </p>
                  <p className="text-sm text-gray-600">Pending Appointments</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.unreadMessages || 0}
                  </p>
                  <p className="text-sm text-gray-600">Unread Messages</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.publishedPosts || 0}
                  </p>
                  <p className="text-sm text-gray-600">Published Posts</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Star className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {stats?.approvedTestimonials || 0}
                  </p>
                  <p className="text-sm text-gray-600">Testimonials</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link to="/admin/appointments">
            <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Appointments</h3>
                  <p className="text-sm text-gray-600">Manage bookings</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/messages">
            <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <MessageSquare className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Messages</h3>
                  <p className="text-sm text-gray-600">Contact inquiries</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/blog">
            <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <FileText className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Blog Posts</h3>
                  <p className="text-sm text-gray-600">Manage articles</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/services">
            <Card className="hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <Settings className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Services</h3>
                  <p className="text-sm text-gray-600">Manage offerings</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Appointments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Pending Appointments</span>
                <Link to="/admin/appointments">
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recentAppointments && recentAppointments.length > 0 ? (
                <div className="space-y-4">
                  {recentAppointments.slice(0, 5).map((apt) => (
                    <div
                      key={apt._id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {apt.patientName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(apt.preferredDate).toLocaleDateString()} at{' '}
                            {apt.preferredTime}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            updateStatus({ id: apt._id, status: 'confirmed' })
                          }
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No pending appointments</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Link to="/admin/blog/new">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    New Blog Post
                  </Button>
                </Link>
                <Link to="/admin/services/new">
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Add Service
                  </Button>
                </Link>
                <Link to="/admin/testimonials">
                  <Button variant="outline" className="w-full justify-start">
                    <Star className="h-4 w-4 mr-2" />
                    Testimonials
                  </Button>
                </Link>
                <Link to="/admin/gallery">
                  <Button variant="outline" className="w-full justify-start">
                    <Image className="h-4 w-4 mr-2" />
                    Gallery
                  </Button>
                </Link>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900">Getting Started</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Click "Seed Demo Data" above to populate your website with
                      sample services and testimonials. You can then customize
                      them from the admin panels.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            <Link to="/" className="text-blue-600 hover:underline">
              View Website
            </Link>
            {' | '}
            Admin Dashboard for Dr. Amardeep Chaudhary's Medical Website
          </p>
        </div>
      </div>
    </div>
  );
}
