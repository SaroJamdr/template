import { useState, useCallback } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { modelenceQuery, modelenceMutation } from '@modelence/react-query';
import toast from 'react-hot-toast';
import {
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';
import { Input } from '@/client/components/ui/Input';
import { Label } from '@/client/components/ui/Label';
import { Textarea } from '@/client/components/ui/Textarea';
import { Select } from '@/client/components/ui/Select';
import { Card, CardContent } from '@/client/components/ui/Card';

type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  icon: string;
};

const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
];

export default function AppointmentPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const { data: services } = useQuery({
    ...modelenceQuery<Service[]>('medical.getServices'),
  });

  const { mutate: bookAppointment, isPending } = useMutation({
    ...modelenceMutation('medical.bookAppointment'),
    onSuccess: () => {
      setIsSubmitted(true);
      toast.success('Appointment request submitted successfully!');
    },
    onError: (error: Error) => {
      toast.error(error.message || 'Failed to book appointment');
    },
  });

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const service = services?.find((s) => s._id === selectedService);

      bookAppointment({
        patientName: formData.get('patientName') as string,
        patientEmail: formData.get('patientEmail') as string,
        patientPhone: formData.get('patientPhone') as string,
        preferredDate: formData.get('preferredDate') as string,
        preferredTime: formData.get('preferredTime') as string,
        serviceId: selectedService || undefined,
        serviceName: service?.title || (formData.get('serviceName') as string) || undefined,
        message: formData.get('message') as string,
      });
    },
    [bookAppointment, services, selectedService]
  );

  // Get minimum date (tomorrow)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-medium">Schedule a Visit</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Book an Appointment
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule your consultation with Dr. Amardeep Chaudhary. Fill out the
            form below and we'll confirm your appointment shortly.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {isSubmitted ? (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Appointment Request Submitted!
                </h2>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Thank you for booking an appointment. We will review your request
                  and contact you shortly to confirm the date and time.
                </p>
                <div className="bg-blue-50 rounded-xl p-6 mb-8 max-w-md mx-auto text-left">
                  <h3 className="font-semibold text-gray-900 mb-3">What's Next?</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>You'll receive a confirmation email</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>Our team will call to confirm the appointment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <span>Bring any relevant medical documents</span>
                    </li>
                  </ul>
                </div>
                <Button onClick={() => setIsSubmitted(false)} variant="outline">
                  Book Another Appointment
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <User className="h-5 w-5 text-blue-600" />
                      Personal Information
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <Label htmlFor="patientName">Full Name *</Label>
                        <Input
                          id="patientName"
                          name="patientName"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="patientEmail">Email Address *</Label>
                        <div className="relative mt-1">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="patientEmail"
                            name="patientEmail"
                            type="email"
                            required
                            placeholder="your@email.com"
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="patientPhone">Phone Number *</Label>
                        <div className="relative mt-1">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            id="patientPhone"
                            name="patientPhone"
                            type="tel"
                            required
                            placeholder="+977-XXX-XXXXXXX"
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      Appointment Details
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="preferredDate">Preferred Date *</Label>
                        <Input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          required
                          min={minDateStr}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="preferredTime">Preferred Time *</Label>
                        <Select
                          id="preferredTime"
                          name="preferredTime"
                          required
                          className="mt-1"
                        >
                          <option value="">Select a time slot</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="sm:col-span-2">
                        <Label htmlFor="service">Service Required</Label>
                        {services && services.length > 0 ? (
                          <Select
                            id="service"
                            value={selectedService}
                            onChange={(e) => setSelectedService(e.target.value)}
                            className="mt-1"
                          >
                            <option value="">Select a service (optional)</option>
                            {services.map((service) => (
                              <option key={service._id} value={service._id}>
                                {service.title}
                              </option>
                            ))}
                          </Select>
                        ) : (
                          <Select
                            id="serviceName"
                            name="serviceName"
                            className="mt-1"
                          >
                            <option value="">Select a service (optional)</option>
                            <option value="PET-CT Scan">PET-CT Scan</option>
                            <option value="Thyroid Scan & Therapy">Thyroid Scan & Therapy</option>
                            <option value="Bone Scan">Bone Scan</option>
                            <option value="Cardiac Imaging">Cardiac Imaging</option>
                            <option value="Renal Scan">Renal Scan</option>
                            <option value="Radionuclide Therapy">Radionuclide Therapy</option>
                            <option value="General Consultation">General Consultation</option>
                          </Select>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      Additional Information
                    </h3>
                    <div>
                      <Label htmlFor="message">
                        Message / Reason for Visit (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Please describe your symptoms, reason for visit, or any questions you have..."
                        className="mt-1"
                        rows={4}
                      />
                    </div>
                  </div>

                  {/* Important Notes */}
                  <div className="bg-blue-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Important Information
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Appointments are subject to availability. We will contact
                          you to confirm your booking.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Please arrive 15 minutes before your scheduled time.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>
                          Bring all relevant medical reports and prescriptions.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <ArrowRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                        <span>
                          For cancellations, please contact us at least 24 hours in
                          advance.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={isPending}
                  >
                    {isPending ? (
                      'Submitting...'
                    ) : (
                      <>
                        <Calendar className="h-5 w-5 mr-2" />
                        Request Appointment
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Need Immediate Assistance?
          </h2>
          <p className="text-gray-600 mb-6">
            For urgent matters or questions about your appointment, please contact
            us directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+977-XXX-XXXXXXX"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Phone className="h-5 w-5 text-blue-600" />
              <span>+977-XXX-XXXXXXX</span>
            </a>
            <a
              href="mailto:contact@drchaudhary.com.np"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Mail className="h-5 w-5 text-blue-600" />
              <span>contact@drchaudhary.com.np</span>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
