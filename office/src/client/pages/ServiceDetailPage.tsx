import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { modelenceQuery } from '@modelence/react-query';
import {
  ArrowRight,
  ArrowLeft,
  Calendar,
  CheckCircle,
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
import LoadingSpinner from '@/client/components/LoadingSpinner';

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
  fullDescription: string;
  icon: string;
  imageUrl?: string;
};

// Default service data for when database is empty
const defaultServiceData: Record<string, Omit<Service, '_id'>> = {
  'pet-ct-scan': {
    title: 'PET-CT Scan',
    slug: 'pet-ct-scan',
    shortDescription: 'Advanced imaging combining PET and CT technology for precise cancer diagnosis and staging.',
    fullDescription: `Positron Emission Tomography combined with Computed Tomography (PET-CT) is one of the most powerful diagnostic tools in modern medicine. This non-invasive imaging technique combines the functional information from PET with the anatomical detail from CT, providing comprehensive information about both the structure and metabolic activity of tissues.

Key Applications:
- Cancer Detection and Staging: PET-CT is highly effective in detecting various cancers and determining the extent of disease spread
- Treatment Monitoring: Evaluate how well tumors are responding to chemotherapy or radiation therapy
- Recurrence Detection: Identify if cancer has returned after treatment
- Cardiac Assessment: Evaluate heart muscle viability and blood flow

The Procedure:
A small amount of radioactive tracer (usually FDG) is injected into your bloodstream. After a waiting period to allow the tracer to distribute throughout your body, you will lie on a comfortable table that slides through the PET-CT scanner. The entire procedure typically takes 2-3 hours.

Preparation:
- Fast for 4-6 hours before the scan
- Avoid strenuous exercise 24 hours before
- Inform us about diabetes or blood sugar issues
- Wear comfortable, loose-fitting clothing`,
    icon: 'Scan',
  },
  'thyroid-scan-therapy': {
    title: 'Thyroid Scan & Therapy',
    slug: 'thyroid-scan-therapy',
    shortDescription: 'Comprehensive thyroid evaluation and radioiodine therapy for thyroid disorders.',
    fullDescription: `Our thyroid services encompass both diagnostic imaging and therapeutic treatments using radioactive iodine. These procedures are essential for evaluating and treating various thyroid conditions.

Thyroid Scan:
A thyroid scan uses a small amount of radioactive iodine to create images of your thyroid gland. This helps evaluate:
- Thyroid nodules and their function
- Causes of hyperthyroidism
- Thyroid cancer evaluation
- Post-surgical assessment

Radioiodine Therapy:
Radioiodine (I-131) therapy is a highly effective treatment for:
- Hyperthyroidism (overactive thyroid)
- Thyroid cancer after surgery
- Toxic nodular goiter

The Treatment Process:
1. Initial consultation and evaluation
2. Thyroid scan to assess gland function
3. Calculation of appropriate therapy dose
4. Administration of radioiodine capsule
5. Follow-up monitoring and care

Benefits:
- Non-surgical treatment option
- Highly effective with minimal side effects
- Outpatient procedure
- Long-lasting results`,
    icon: 'Heart',
  },
  'bone-scan': {
    title: 'Bone Scan',
    slug: 'bone-scan',
    shortDescription: 'Nuclear medicine imaging to detect bone abnormalities, infections, and metastatic disease.',
    fullDescription: `Bone scintigraphy (bone scan) is a nuclear medicine imaging technique that helps detect various bone abnormalities that may not be visible on regular X-rays. It provides valuable information for diagnosing and managing bone conditions.

Clinical Applications:
- Cancer Metastasis: Detect spread of cancer to bones
- Fractures: Identify stress fractures and occult fractures
- Infections: Diagnose osteomyelitis (bone infection)
- Arthritis: Evaluate joint inflammation
- Paget's Disease: Assess bone remodeling disorders
- Avascular Necrosis: Detect bone death due to poor blood supply

The Procedure:
A small amount of radioactive tracer (Tc-99m MDP) is injected into your vein. You will wait 2-4 hours for the tracer to be absorbed by your bones, then images are taken using a special gamma camera.

What to Expect:
- The injection feels like a regular blood test
- You can eat and drink normally
- Stay well hydrated after injection
- The scan itself takes about 45-60 minutes
- Results are typically available within 24-48 hours`,
    icon: 'Bone',
  },
  'cardiac-imaging': {
    title: 'Cardiac Imaging',
    slug: 'cardiac-imaging',
    shortDescription: 'Myocardial perfusion imaging to assess heart health and blood flow.',
    fullDescription: `Nuclear cardiac imaging, including myocardial perfusion imaging (MPI), is a non-invasive diagnostic tool that evaluates blood flow to the heart muscle. This information is crucial for diagnosing and managing coronary artery disease.

Types of Cardiac Nuclear Imaging:
- Stress-Rest Myocardial Perfusion Imaging
- Gated SPECT for heart function assessment
- Cardiac viability studies
- Cardiac amyloidosis imaging

Clinical Uses:
- Diagnose coronary artery disease
- Assess risk of heart attack
- Evaluate heart function after a heart attack
- Guide treatment decisions
- Monitor effectiveness of cardiac interventions

The Procedure:
The test typically involves two sets of images:
1. Stress images: Taken after exercise or pharmacological stress
2. Rest images: Taken while at rest

A radioactive tracer is injected during both phases, and images are captured using a special camera.

Preparation:
- No caffeine 24 hours before
- Certain medications may need to be stopped
- Wear comfortable walking shoes for exercise stress
- Fast for several hours before the test`,
    icon: 'HeartPulse',
  },
  'renal-scan': {
    title: 'Renal Scan',
    slug: 'renal-scan',
    shortDescription: 'Kidney function evaluation using advanced nuclear medicine techniques.',
    fullDescription: `Renal scintigraphy provides detailed functional information about your kidneys that cannot be obtained from other imaging tests. It evaluates kidney blood flow, function, and drainage.

Types of Renal Scans:
- DTPA Scan: Evaluates kidney blood flow and filtration
- MAG3 Scan: Assesses kidney function and drainage
- DMSA Scan: Provides detailed kidney structure and scarring

Clinical Applications:
- Evaluate kidney function in each kidney separately
- Detect urinary tract obstruction
- Assess kidney blood flow
- Evaluate renal transplant function
- Diagnose renovascular hypertension
- Monitor kidney disease progression

The Procedure:
A radioactive tracer specific to kidney function is injected intravenously. Images are then acquired over 20-40 minutes to observe how your kidneys handle the tracer.

What to Expect:
- The test is painless and non-invasive
- You should be well hydrated before the test
- Empty your bladder before the scan
- Results help guide treatment decisions
- Some tests may require a diuretic injection`,
    icon: 'Activity',
  },
  'radionuclide-therapy': {
    title: 'Radionuclide Therapy',
    slug: 'radionuclide-therapy',
    shortDescription: 'Targeted radioactive treatments for cancer and other conditions.',
    fullDescription: `Radionuclide therapy uses radioactive substances to treat various medical conditions. This targeted approach delivers radiation directly to diseased cells while minimizing damage to healthy tissue.

Treatment Applications:

1. Thyroid Cancer Treatment:
- Radioiodine (I-131) therapy after thyroidectomy
- Treatment of residual or metastatic thyroid cancer

2. Bone Pain Palliation:
- Samarium-153 or Strontium-89 for metastatic bone pain
- Significant pain relief in cancer patients

3. Neuroendocrine Tumors:
- MIBG therapy for certain tumors
- Peptide receptor radionuclide therapy (PRRT)

4. Liver Tumors:
- Selective internal radiation therapy (SIRT)
- Y-90 microspheres for liver metastases

Benefits of Radionuclide Therapy:
- Targeted treatment with minimal side effects
- Often performed as outpatient procedure
- Can reach tumors throughout the body
- May be used when other treatments fail
- Can be repeated if necessary

Safety and Follow-up:
Our team provides comprehensive care including:
- Pre-treatment evaluation and counseling
- Administration in a controlled environment
- Post-treatment monitoring
- Radiation safety guidance`,
    icon: 'Radiation',
  },
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: service, isLoading } = useQuery({
    ...modelenceQuery<Service | null>('medical.getServiceBySlug', { slug }),
    enabled: !!slug,
  });

  // Use default data if database returns null
  const displayService = service || (slug ? defaultServiceData[slug] : null);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </Layout>
    );
  }

  if (!displayService) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Service Not Found</h1>
            <Link to="/services">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Services
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const IconComponent = iconMap[displayService.icon] || Scan;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                <IconComponent className="h-10 w-10 text-blue-600" />
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                {displayService.title}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {displayService.shortDescription}
              </p>
              <Link to="/appointment">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Appointment
                </Button>
              </Link>
            </div>
            <div className="bg-blue-100 rounded-2xl aspect-video flex items-center justify-center">
              <IconComponent className="h-32 w-32 text-blue-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            {displayService.fullDescription.split('\n\n').map((paragraph, index) => {
              if (paragraph.includes(':') && !paragraph.includes('. ')) {
                // This is likely a heading
                const [title, ...rest] = paragraph.split(':');
                return (
                  <div key={index} className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                    {rest.length > 0 && (
                      <div className="space-y-2">
                        {rest.join(':').split('\n').filter(line => line.trim()).map((line, i) => (
                          <div key={i} className="flex items-start gap-2">
                            {line.startsWith('-') ? (
                              <>
                                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700">{line.replace('-', '').trim()}</span>
                              </>
                            ) : (
                              <p className="text-gray-700">{line}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <p key={index} className="text-gray-700 mb-4">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden">
            <CardContent className="p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                    Ready to Schedule Your {displayService.title}?
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Contact us today to schedule your appointment with Dr. Chaudhary.
                    We're here to provide you with expert care and accurate diagnoses.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-4">
                  <Link to="/appointment" className="w-full">
                    <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <Calendar className="h-5 w-5 mr-2" />
                      Book Appointment
                    </Button>
                  </Link>
                  <Link to="/contact" className="w-full">
                    <Button size="lg" variant="outline" className="w-full">
                      Contact Us
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
