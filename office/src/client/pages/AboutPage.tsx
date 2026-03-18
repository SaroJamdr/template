import { Link } from 'react-router-dom';
import {
  Award,
  GraduationCap,
  Building2,
  Calendar,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Users,
  Target,
  Heart,
} from 'lucide-react';
import Layout from '@/client/components/Layout';
import { Button } from '@/client/components/ui/Button';
import { Card, CardContent } from '@/client/components/ui/Card';

const qualifications = [
  'MD in Nuclear Medicine',
  'MBBS from recognized medical institution',
  'Fellowship in Molecular Imaging',
  'Certified by Nepal Medical Council',
  'Member of Society of Nuclear Medicine',
];

const expertise = [
  'PET-CT Imaging & Interpretation',
  'Thyroid Disorders & Radioiodine Therapy',
  'Cardiac Nuclear Imaging',
  'Oncological Imaging',
  'Radionuclide Therapy',
  'Renal Scintigraphy',
];

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="slide-in-left">
              <span className="text-blue-600 font-medium">About</span>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
                Dr. Amardeep Chaudhary
              </h1>
              <p className="text-xl text-gray-600 mb-4">
                Nuclear Medicine & Molecular Imaging Specialist
              </p>
              <p className="text-gray-600 mb-6">
                Dr. Amardeep Chaudhary is a dedicated nuclear medicine specialist
                at Birat Medical College Teaching Hospital in Nepal. With extensive
                training and years of clinical experience, he provides comprehensive
                diagnostic and therapeutic nuclear medicine services to patients
                throughout the region.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/appointment">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline">
                    View Services
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="slide-in-right">
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-48 h-48 mx-auto mb-6 rounded-full gradient-medical flex items-center justify-center text-white text-6xl font-bold shadow-xl">
                        AC
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        Dr. Amardeep Chaudhary
                      </h3>
                      <p className="text-blue-600">MD, Nuclear Medicine</p>
                    </div>
                  </div>
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4 max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Birat Medical College</div>
                      <div className="text-sm text-gray-500">Teaching Hospital</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover-lift">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600">
                  To provide exceptional nuclear medicine services with cutting-edge
                  technology and compassionate care. We strive to deliver accurate
                  diagnoses that enable effective treatment planning, ultimately
                  improving patient outcomes and quality of life.
                </p>
              </CardContent>
            </Card>
            <Card className="hover-lift">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
                  <Heart className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600">
                  To be the leading center of excellence in nuclear medicine in
                  Nepal, recognized for innovation, expertise, and patient-centered
                  care. We aim to advance the field through continuous learning
                  and adoption of the latest technologies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Qualifications & Expertise */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-medium">Credentials</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
              Qualifications & Expertise
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Qualifications */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Education & Certifications</h3>
              </div>
              <div className="space-y-4">
                {qualifications.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Expertise */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Areas of Expertise</h3>
              </div>
              <div className="space-y-4">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 gradient-medical">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">15+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">10K+</div>
              <div className="text-blue-100">Patients Treated</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">20+</div>
              <div className="text-blue-100">Publications</div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">98%</div>
              <div className="text-blue-100">Patient Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Affiliations */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-medium">Affiliations</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">
              Professional Memberships
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Nepal Medical Council', icon: Building2 },
              { name: 'Society of Nuclear Medicine', icon: Users },
              { name: 'Asian Nuclear Medicine Board', icon: Award },
              { name: 'Medical Research Association', icon: BookOpen },
            ].map((org, index) => (
              <Card key={index} className="hover-lift text-center">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                    <org.icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{org.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Ready to Schedule Your Consultation?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Book an appointment with Dr. Chaudhary for expert nuclear medicine
            evaluation and care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointment">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Calendar className="h-5 w-5 mr-2" />
                Book Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Contact Us
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
