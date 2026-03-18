import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation, createQueryKey } from '@modelence/react-query';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Mail,
  Phone,
  Trash2,
  Archive,
  Eye,
  AlertCircle,
} from 'lucide-react';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent } from '@/client/components/ui/Card';
import { Badge } from '@/client/components/ui/Badge';

type ContactMessage = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function AdminMessages() {
  const queryClient = useQueryClient();

  const { data: messages, isLoading } = useQuery({
    ...modelenceQuery<ContactMessage[]>('medical.getContactMessages', {}),
  });

  const { mutate: markRead } = useMutation({
    ...modelenceMutation('medical.markMessageRead'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getContactMessages', {}) });
    },
  });

  const { mutate: archiveMessage } = useMutation({
    ...modelenceMutation('medical.archiveMessage'),
    onSuccess: () => {
      toast.success('Message archived');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getContactMessages', {}) });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to archive message');
    },
  });

  const { mutate: deleteMessage } = useMutation({
    ...modelenceMutation('medical.deleteMessage'),
    onSuccess: () => {
      toast.success('Message deleted');
      queryClient.invalidateQueries({ queryKey: createQueryKey('medical.getContactMessages', {}) });
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to delete message');
    },
  });

  const handleMarkRead = (id: string) => {
    markRead({ id });
  };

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
          <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
          <p className="text-gray-600">View and manage contact form submissions</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">Loading...</div>
        ) : messages && messages.length > 0 ? (
          <div className="space-y-4">
            {messages.map((msg) => (
              <Card
                key={msg._id}
                className={msg.isRead ? 'opacity-75' : ''}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {msg.subject}
                        </h3>
                        {!msg.isRead && (
                          <Badge variant="default">New</Badge>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                        <span className="font-medium">{msg.name}</span>
                        <a
                          href={`mailto:${msg.email}`}
                          className="flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          <Mail className="h-4 w-4" />
                          {msg.email}
                        </a>
                        {msg.phone && (
                          <a
                            href={`tel:${msg.phone}`}
                            className="flex items-center gap-1 text-blue-600 hover:underline"
                          >
                            <Phone className="h-4 w-4" />
                            {msg.phone}
                          </a>
                        )}
                        <span className="text-gray-400">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      <p className="text-gray-700 whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {!msg.isRead && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMarkRead(msg._id)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Mark Read
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => archiveMessage({ id: msg._id })}
                      >
                        <Archive className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this message?')) {
                            deleteMessage({ id: msg._id });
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
              <p className="text-gray-600">No messages found</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
