import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { modelenceQuery } from '@modelence/react-query';
import {
  ArrowRight,
  Calendar,
  Award,
  Users,
  Clock,
  Star,
  CheckCircle,
  Stethoscope,
  GraduationCap,
  Building2,
  Scan,
  Heart,
  Bone,
  HeartPulse,
  Activity,
  Radiation,
} from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent } from '@/client/components/ui/Card';

// Icon mapping for services
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scan,
  Heart,
  Bone,
  HeartPulse,
  Activity,
  Radiation,
};

type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  icon: string;
};

type Testimonial = {
  _id: string;
  patientName: string;
  patientInitials: string;
  rating: number;
  content: string;
  condition?: string;
};

export default function HomePage() {
  const { data: services } = useQuery({
    ...modelenceQuery<Service[]>('medical.getServices'),
  });

  const { data: testimonials } = useQuery({
    ...modelenceQuery<Testimonial[]>('medical.getTestimonials', { featured: true }),
  });

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-medical-light" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiMwMDY2Y2MiIGZpbGwtb3BhY2l0eT0iLjAzIi8+PC9nPjwvc3ZnPg==')] opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text content */}
            <div className="slide-in-left">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Stethoscope className="h-4 w-4" />
                Nuclear Medicine Specialist
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Dr. Amardeep
                <span className="text-gradient-medical block">Chaudhary</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-xl">
                Providing advanced nuclear medicine and molecular imaging services
                with precision diagnostics and personalized patient care at
                Birat Medical College Teaching Hospital.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/appointment">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white pulse-medical">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline">
                    Our Services
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t">
                <div>
                  <div className="text-3xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">10K+</div>
                  <div className="text-sm text-gray-600">Patients Treated</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">98%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>

            {/* Image/Visual */}
            <div className="relative slide-in-right hidden lg:block">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Decorative circles */}
                <div className="absolute inset-0 rounded-full gradient-medical opacity-10 animate-pulse" />
                <div className="absolute inset-8 rounded-full bg-blue-100" />
                <div className="absolute inset-16 rounded-full bg-white shadow-xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full gradient-medical flex items-center justify-center text-white text-5xl font-bold">
                      AC
                    </div>
                    <p className="text-gray-600 text-sm">
                      Nuclear Medicine & Molecular Imaging
                    </p>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute top-10 right-0 bg-white rounded-lg shadow-lg p-3 animate-in stagger-1">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Verified</div>
                      <div className="text-xs text-gray-500">NMC Registered</div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-20 -left-4 bg-white rounded-lg shadow-lg p-3 animate-in stagger-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Building2 className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Birat Medical</div>
                      <div className="text-xs text-gray-500">Teaching Hospital</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <Card className="hover-lift">
                  <CardContent className="p-6 text-center">
                    <Award className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900">Board Certified</h3>
                    <p className="text-sm text-gray-600 mt-1">Nuclear Medicine</p>
                  </CardContent>
                </Card>
                <Card className="hover-lift">
                  <CardContent className="p-6 text-center">
                    <GraduationCap className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900">MD Specialist</h3>
                    <p className="text-sm text-gray-600 mt-1">Advanced Training</p>
                  </CardContent>
                </Card>
                <Card className="hover-lift">
                  <CardContent className="p-6 text-center">
                    <Users className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900">Patient Care</h3>
                    <p className="text-sm text-gray-600 mt-1">Personalized Approach</p>
                  </CardContent>
                </Card>
                <Card className="hover-lift">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900">Available</h3>
                    <p className="text-sm text-gray-600 mt-1">Sun-Fri: 9AM-5PM</p>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-blue-600 font-medium">About Dr. Chaudhary</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Dedicated to Excellence in Nuclear Medicine
              </h2>
              <p className="text-gray-600 mb-4">
                Dr. Amardeep Chaudhary is a highly skilled Nuclear Medicine and
                Molecular Imaging Specialist at Birat Medical College Teaching
                Hospital in Nepal. With over 15 years of experience, he specializes
                in advanced diagnostic imaging and therapeutic procedures.
              </p>
              <p className="text-gray-600 mb-6">
                His expertise includes PET-CT scanning, thyroid disorders treatment,
                cardiac imaging, and various radionuclide therapies. Dr. Chaudhary
                is committed to providing accurate diagnoses and compassionate care
                to every patient.
              </p>
              <Link to="/about">
                <Button variant="outline">
                  Learn More About Dr. Chaudhary
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-medium">Our Services</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Specialized Nuclear Medicine Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive range of nuclear medicine diagnostic and
              therapeutic services using state-of-the-art technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(services || []).slice(0, 6).map((service, index) => {
              const IconComponent = iconMap[service.icon] || Scan;
              return (
                <Link key={service._id} to={`/services/${service.slug}`}>
                  <Card className={`h-full hover-lift stagger-${index + 1}`}>
                    <CardContent className="p-6">
                      <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                        <IconComponent className="h-7 w-7 text-blue-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-3">
                        {service.shortDescription}
                      </p>
                      <div className="flex items-center text-blue-600 text-sm font-medium mt-4">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {(!services || services.length === 0) && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'PET-CT Scan', icon: Scan, desc: 'Advanced imaging for cancer diagnosis and staging' },
                { title: 'Thyroid Scan & Therapy', icon: Heart, desc: 'Comprehensive thyroid evaluation and treatment' },
                { title: 'Bone Scan', icon: Bone, desc: 'Detect bone abnormalities and metastatic disease' },
                { title: 'Cardiac Imaging', icon: HeartPulse, desc: 'Assess heart health and blood flow' },
                { title: 'Renal Scan', icon: Activity, desc: 'Evaluate kidney function and drainage' },
                { title: 'Radionuclide Therapy', icon: Radiation, desc: 'Targeted treatments for various conditions' },
              ].map((item, index) => (
                <Card key={item.title} className={`h-full hover-lift stagger-${index + 1}`}>
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                      <item.icon className="h-7 w-7 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                    <div className="flex items-center text-blue-600 text-sm font-medium mt-4">
                      Learn More
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" size="lg">
                View All Services
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 gradient-medical relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Need Expert Nuclear Medicine Consultation?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule an appointment with Dr. Chaudhary for comprehensive
            diagnostic imaging and treatment services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointment">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Calendar className="h-5 w-5 mr-2" />
                Book Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-medium">Testimonials</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Read testimonials from patients who have experienced our care and
              expertise in nuclear medicine.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(testimonials || []).slice(0, 3).map((testimonial, index) => (
              <Card key={testimonial._id} className={`hover-lift stagger-${index + 1}`}>
                <CardContent className="p-6">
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
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-sm">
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

            {(!testimonials || testimonials.length === 0) && (
              <>
                {[
                  { name: 'Ramesh K.', initials: 'RK', rating: 5, content: 'Dr. Chaudhary explained every step of my PET-CT scan clearly. The diagnosis was accurate and helped my oncologist plan the best treatment.', condition: 'Cancer Screening' },
                  { name: 'Sunita M.', initials: 'SM', rating: 5, content: "After years of thyroid problems, Dr. Chaudhary's radioiodine therapy changed my life. Professional, caring, and extremely knowledgeable.", condition: 'Thyroid Disorder' },
                  { name: 'Prakash T.', initials: 'PT', rating: 5, content: "The bone scan at Birat Medical College was quick and painless. Dr. Chaudhary's expertise helped identify issues that other tests had missed.", condition: 'Bone Assessment' },
                ].map((item, index) => (
                  <Card key={item.name} className={`hover-lift stagger-${index + 1}`}>
                    <CardContent className="p-6">
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < item.rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-600 mb-4">"{item.content}"</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-sm">
                          {item.initials}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{item.name}</div>
                          <div className="text-sm text-gray-500">{item.condition}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </div>

          <div className="text-center mt-10">
            <Link to="/testimonials">
              <Button variant="outline" size="lg">
                Read More Testimonials
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-600 font-medium">Location</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Visit Our Clinic
              </h2>
              <p className="text-gray-600 mb-6">
                Our nuclear medicine department is located at Birat Medical College
                Teaching Hospital, equipped with modern diagnostic and therapeutic
                facilities.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Birat Medical College Teaching Hospital
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Nuclear Medicine Department, Biratnagar, Nepal
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Working Hours</h3>
                    <p className="text-gray-600 text-sm">
                      Sunday - Friday: 9:00 AM - 5:00 PM
                    </p>
                    <p className="text-gray-500 text-sm">Saturday: Closed</p>
                  </div>
                </div>
              </div>
              <Link to="/contact" className="inline-block mt-6">
                <Button>
                  Get Directions
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="bg-gray-200 rounded-xl h-80 lg:h-96 overflow-hidden">
              {/* Google Maps placeholder - replace with actual embed */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3571.4987640566797!2d87.2649!3d26.4833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDI4JzU5LjkiTiA4N8KwMTUnNTMuNiJF!5e0!3m2!1sen!2snp!4v1620000000000!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
