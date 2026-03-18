import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { modelenceQuery } from '@modelence/react-query';
import {
  ArrowRight,
  Calendar,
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

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Scan,
  Heart,
  Bone,
  HeartPulse,
  Activity,
  Radiation,
};

const defaultServices = [
  {
    title: 'PET-CT Scan',
    slug: 'pet-ct-scan',
    shortDescription: 'Advanced imaging combining PET and CT technology for precise cancer diagnosis, staging, and treatment monitoring.',
    icon: 'Scan',
  },
  {
    title: 'Thyroid Scan & Therapy',
    slug: 'thyroid-scan-therapy',
    shortDescription: 'Comprehensive thyroid evaluation using radioactive iodine for diagnosis and treatment of thyroid disorders.',
    icon: 'Heart',
  },
  {
    title: 'Bone Scan',
    slug: 'bone-scan',
    shortDescription: 'Nuclear medicine imaging to detect bone abnormalities, infections, fractures, and metastatic disease.',
    icon: 'Bone',
  },
  {
    title: 'Cardiac Imaging',
    slug: 'cardiac-imaging',
    shortDescription: 'Myocardial perfusion imaging to assess heart health, blood flow, and diagnose coronary artery disease.',
    icon: 'HeartPulse',
  },
  {
    title: 'Renal Scan',
    slug: 'renal-scan',
    shortDescription: 'Kidney function evaluation using advanced nuclear medicine techniques to assess blood flow and drainage.',
    icon: 'Activity',
  },
  {
    title: 'Radionuclide Therapy',
    slug: 'radionuclide-therapy',
    shortDescription: 'Targeted radioactive treatments for cancer, thyroid conditions, and bone pain from metastatic disease.',
    icon: 'Radiation',
  },
];

type Service = {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  icon: string;
};

export default function ServicesPage() {
  const { data: services } = useQuery({
    ...modelenceQuery<Service[]>('medical.getServices'),
  });

  const displayServices = services && services.length > 0 ? services : defaultServices;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-blue-600 font-medium">Our Services</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Nuclear Medicine Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive nuclear medicine diagnostic and therapeutic
            services using state-of-the-art technology to provide accurate
            diagnoses and effective treatments.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayServices.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Scan;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className={`block stagger-${Math.min(index + 1, 6)}`}
                >
                  <Card className="h-full hover-lift group">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                        <IconComponent className="h-8 w-8 text-blue-600 group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {service.shortDescription}
                      </p>
                      <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-medium">Why Choose Us</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Excellence in Nuclear Medicine
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Advanced Technology', desc: 'State-of-the-art imaging equipment for accurate diagnoses' },
              { title: 'Expert Interpretation', desc: 'Board-certified specialist with extensive experience' },
              { title: 'Patient Comfort', desc: 'Comfortable environment with personalized care' },
              { title: 'Quick Results', desc: 'Timely reports for effective treatment planning' },
            ].map((item, index) => (
              <Card key={index} className="text-center hover-lift">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full gradient-medical text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 gradient-medical">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Need a Nuclear Medicine Consultation?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule an appointment with Dr. Chaudhary for expert evaluation
            and personalized treatment recommendations.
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
    </Layout>
  );
}
