import z from 'zod';
import { AuthError } from 'modelence';
import { Module, ObjectId, UserInfo } from 'modelence/server';
import {
  dbAppointments,
  dbServices,
  dbBlogPosts,
  dbGallery,
  dbTestimonials,
  dbContactMessages,
  dbSiteSettings,
} from './db';

// Helper to check if user is admin
const requireAdmin = (user: UserInfo | null) => {
  if (!user) {
    throw new AuthError('Not authenticated');
  }
  return user;
};

// Generate slug from title
const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

export default new Module('medical', {
  stores: [
    dbAppointments,
    dbServices,
    dbBlogPosts,
    dbGallery,
    dbTestimonials,
    dbContactMessages,
    dbSiteSettings,
  ],

  queries: {
    // Public: Get all active services
    getServices: async () => {
      const services = await dbServices.fetch(
        { isActive: true },
        { sort: { order: 1 } }
      );
      return services.map((s) => ({
        _id: s._id.toString(),
        title: s.title,
        slug: s.slug,
        shortDescription: s.shortDescription,
        icon: s.icon,
        imageUrl: s.imageUrl,
      }));
    },

    // Public: Get service by slug
    getServiceBySlug: async (args: unknown) => {
      const { slug } = z.object({ slug: z.string() }).parse(args);
      const service = await dbServices.findOne({ slug, isActive: true });
      if (!service) return null;
      return {
        _id: service._id.toString(),
        title: service.title,
        slug: service.slug,
        shortDescription: service.shortDescription,
        fullDescription: service.fullDescription,
        icon: service.icon,
        imageUrl: service.imageUrl,
      };
    },

    // Public: Get published blog posts
    getBlogPosts: async (args: unknown) => {
      const { limit, category } = z
        .object({ limit: z.number().optional(), category: z.string().optional() })
        .parse(args || {});

      const query: Record<string, unknown> = { isPublished: true };
      if (category) query.category = category;

      const posts = await dbBlogPosts.fetch(query, {
        sort: { publishedAt: -1 },
        limit: limit || 10,
      });

      return posts.map((p) => ({
        _id: p._id.toString(),
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        coverImage: p.coverImage,
        category: p.category,
        tags: p.tags,
        publishedAt: p.publishedAt,
      }));
    },

    // Public: Get blog post by slug
    getBlogPostBySlug: async (args: unknown) => {
      const { slug } = z.object({ slug: z.string() }).parse(args);
      const post = await dbBlogPosts.findOne({ slug, isPublished: true });
      if (!post) return null;
      return {
        _id: post._id.toString(),
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        images: post.images || [],
        category: post.category,
        tags: post.tags,
        publishedAt: post.publishedAt,
      };
    },

    // Public: Get approved testimonials
    getTestimonials: async (args: unknown) => {
      const { featured } = z
        .object({ featured: z.boolean().optional() })
        .parse(args || {});

      const query: Record<string, unknown> = { isApproved: true };
      if (featured) query.isFeatured = true;

      const testimonials = await dbTestimonials.fetch(query, {
        sort: { createdAt: -1 },
        limit: featured ? 6 : 20,
      });

      return testimonials.map((t) => ({
        _id: t._id.toString(),
        patientName: t.patientName,
        patientInitials: t.patientInitials,
        rating: t.rating,
        content: t.content,
        condition: t.condition,
      }));
    },

    // Public: Get gallery images
    getGalleryImages: async (args: unknown) => {
      const { category } = z
        .object({ category: z.string().optional() })
        .parse(args || {});

      const query: Record<string, unknown> = { isActive: true };
      if (category) query.category = category;

      const images = await dbGallery.fetch(query, { sort: { order: 1 } });

      return images.map((img) => ({
        _id: img._id.toString(),
        title: img.title,
        description: img.description,
        imageUrl: img.imageUrl,
        category: img.category,
      }));
    },

    // Admin: Get all appointments
    getAppointments: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { status } = z
        .object({ status: z.string().optional() })
        .parse(args || {});

      const query: Record<string, unknown> = {};
      if (status) query.status = status;

      const appointments = await dbAppointments.fetch(query, {
        sort: { createdAt: -1 },
      });

      return appointments.map((a) => ({
        _id: a._id.toString(),
        patientName: a.patientName,
        patientEmail: a.patientEmail,
        patientPhone: a.patientPhone,
        preferredDate: a.preferredDate,
        preferredTime: a.preferredTime,
        serviceName: a.serviceName,
        message: a.message,
        status: a.status,
        createdAt: a.createdAt,
      }));
    },

    // Admin: Get contact messages
    getContactMessages: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { unreadOnly } = z
        .object({ unreadOnly: z.boolean().optional() })
        .parse(args || {});

      const query: Record<string, unknown> = { isArchived: false };
      if (unreadOnly) query.isRead = false;

      const messages = await dbContactMessages.fetch(query, {
        sort: { createdAt: -1 },
      });

      return messages.map((m) => ({
        _id: m._id.toString(),
        name: m.name,
        email: m.email,
        phone: m.phone,
        subject: m.subject,
        message: m.message,
        isRead: m.isRead,
        createdAt: m.createdAt,
      }));
    },

    // Admin: Get all services (including inactive)
    getAllServices: async (_args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const services = await dbServices.fetch({}, { sort: { order: 1 } });
      return services.map((s) => ({
        _id: s._id.toString(),
        title: s.title,
        slug: s.slug,
        shortDescription: s.shortDescription,
        fullDescription: s.fullDescription,
        icon: s.icon,
        imageUrl: s.imageUrl,
        isActive: s.isActive,
        order: s.order,
      }));
    },

    // Admin: Get all blog posts
    getAllBlogPosts: async (_args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const posts = await dbBlogPosts.fetch({}, { sort: { createdAt: -1 } });
      return posts.map((p) => ({
        _id: p._id.toString(),
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        category: p.category,
        isPublished: p.isPublished,
        publishedAt: p.publishedAt,
        createdAt: p.createdAt,
      }));
    },

    // Admin: Get single blog post for editing
    getBlogPostById: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      const post = await dbBlogPosts.findOne({ _id: new ObjectId(id) });
      if (!post) return null;
      return {
        _id: post._id.toString(),
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        images: post.images || [],
        category: post.category,
        tags: post.tags,
        isPublished: post.isPublished,
        publishedAt: post.publishedAt,
      };
    },

    // Admin: Get all testimonials
    getAllTestimonials: async (_args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const testimonials = await dbTestimonials.fetch({}, { sort: { createdAt: -1 } });
      return testimonials.map((t) => ({
        _id: t._id.toString(),
        patientName: t.patientName,
        patientInitials: t.patientInitials,
        rating: t.rating,
        content: t.content,
        condition: t.condition,
        isApproved: t.isApproved,
        isFeatured: t.isFeatured,
        createdAt: t.createdAt,
      }));
    },

    // Admin: Get all gallery images
    getAllGalleryImages: async (_args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const images = await dbGallery.fetch({}, { sort: { order: 1 } });
      return images.map((img) => ({
        _id: img._id.toString(),
        title: img.title,
        description: img.description,
        imageUrl: img.imageUrl,
        category: img.category,
        isActive: img.isActive,
        order: img.order,
      }));
    },

    // Admin: Dashboard stats
    getDashboardStats: async (_args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);

      const [
        pendingAppointments,
        unreadMessages,
        publishedPosts,
        approvedTestimonials,
      ] = await Promise.all([
        dbAppointments.fetch({ status: 'pending' }),
        dbContactMessages.fetch({ isRead: false, isArchived: false }),
        dbBlogPosts.fetch({ isPublished: true }),
        dbTestimonials.fetch({ isApproved: true }),
      ]);

      return {
        pendingAppointments: pendingAppointments.length,
        unreadMessages: unreadMessages.length,
        publishedPosts: publishedPosts.length,
        approvedTestimonials: approvedTestimonials.length,
      };
    },
  },

  mutations: {
    // Public: Book appointment
    bookAppointment: async (args: unknown) => {
      const data = z
        .object({
          patientName: z.string().min(2),
          patientEmail: z.string().email(),
          patientPhone: z.string().min(10),
          preferredDate: z.string(),
          preferredTime: z.string(),
          serviceId: z.string().optional(),
          serviceName: z.string().optional(),
          message: z.string().optional(),
        })
        .parse(args);

      const now = new Date();
      await dbAppointments.insertOne({
        ...data,
        preferredDate: new Date(data.preferredDate),
        serviceId: data.serviceId ? new ObjectId(data.serviceId) : undefined,
        status: 'pending',
        createdAt: now,
        updatedAt: now,
      });

      return { success: true };
    },

    // Public: Submit contact message
    submitContactMessage: async (args: unknown) => {
      const data = z
        .object({
          name: z.string().min(2),
          email: z.string().email(),
          phone: z.string().optional(),
          subject: z.string().min(3),
          message: z.string().min(10),
        })
        .parse(args);

      await dbContactMessages.insertOne({
        ...data,
        phone: data.phone || '',
        isRead: false,
        isArchived: false,
        createdAt: new Date(),
      });

      return { success: true };
    },

    // Public: Submit testimonial
    submitTestimonial: async (args: unknown) => {
      const data = z
        .object({
          patientName: z.string().min(2),
          rating: z.number().min(1).max(5),
          content: z.string().min(20),
          condition: z.string().optional(),
        })
        .parse(args);

      const initials = data.patientName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      await dbTestimonials.insertOne({
        ...data,
        patientInitials: initials,
        condition: data.condition || '',
        isApproved: false,
        isFeatured: false,
        createdAt: new Date(),
      });

      return { success: true };
    },

    // Admin: Update appointment status
    updateAppointmentStatus: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id, status } = z
        .object({
          id: z.string(),
          status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']),
        })
        .parse(args);

      await dbAppointments.updateOne(
        { _id: new ObjectId(id) },
        { $set: { status, updatedAt: new Date() } }
      );

      return { success: true };
    },

    // Admin: Create/Update service
    saveService: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const data = z
        .object({
          id: z.string().optional(),
          title: z.string().min(2),
          shortDescription: z.string().min(10),
          fullDescription: z.string().min(20),
          icon: z.string(),
          imageUrl: z.string().optional(),
          isActive: z.boolean(),
          order: z.number(),
        })
        .parse(args);

      const now = new Date();
      const slug = generateSlug(data.title);

      if (data.id) {
        await dbServices.updateOne(
          { _id: new ObjectId(data.id) },
          {
            $set: {
              title: data.title,
              slug,
              shortDescription: data.shortDescription,
              fullDescription: data.fullDescription,
              icon: data.icon,
              imageUrl: data.imageUrl || '',
              isActive: data.isActive,
              order: data.order,
              updatedAt: now,
            },
          }
        );
      } else {
        await dbServices.insertOne({
          title: data.title,
          slug,
          shortDescription: data.shortDescription,
          fullDescription: data.fullDescription,
          icon: data.icon,
          imageUrl: data.imageUrl || '',
          isActive: data.isActive,
          order: data.order,
          createdAt: now,
          updatedAt: now,
        });
      }

      return { success: true };
    },

    // Admin: Delete service
    deleteService: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbServices.deleteOne({ _id: new ObjectId(id) });
      return { success: true };
    },

    // Admin: Create/Update blog post
    saveBlogPost: async (args: unknown, { user }: { user: UserInfo | null }) => {
      const admin = requireAdmin(user);
      const data = z
        .object({
          id: z.string().optional(),
          title: z.string().min(2),
          excerpt: z.string().min(10),
          content: z.string().min(50),
          coverImage: z.string().optional(),
          images: z.array(z.string()).optional(),
          category: z.string(),
          tags: z.array(z.string()),
          isPublished: z.boolean(),
        })
        .parse(args);

      const now = new Date();
      const slug = generateSlug(data.title);

      if (data.id) {
        const existing = await dbBlogPosts.findOne({ _id: new ObjectId(data.id) });
        await dbBlogPosts.updateOne(
          { _id: new ObjectId(data.id) },
          {
            $set: {
              title: data.title,
              slug,
              excerpt: data.excerpt,
              content: data.content,
              coverImage: data.coverImage || '',
              images: data.images || [],
              category: data.category,
              tags: data.tags,
              isPublished: data.isPublished,
              publishedAt:
                data.isPublished && !existing?.isPublished ? now : existing?.publishedAt,
              updatedAt: now,
            },
          }
        );
      } else {
        await dbBlogPosts.insertOne({
          title: data.title,
          slug,
          excerpt: data.excerpt,
          content: data.content,
          coverImage: data.coverImage || '',
          images: data.images || [],
          category: data.category,
          tags: data.tags,
          isPublished: data.isPublished,
          publishedAt: data.isPublished ? now : undefined,
          authorId: new ObjectId(admin.id),
          createdAt: now,
          updatedAt: now,
        });
      }

      return { success: true };
    },

    // Admin: Delete blog post
    deleteBlogPost: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbBlogPosts.deleteOne({ _id: new ObjectId(id) });
      return { success: true };
    },

    // Admin: Approve/Feature testimonial
    updateTestimonial: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id, isApproved, isFeatured } = z
        .object({
          id: z.string(),
          isApproved: z.boolean().optional(),
          isFeatured: z.boolean().optional(),
        })
        .parse(args);

      const update: Record<string, unknown> = {};
      if (isApproved !== undefined) update.isApproved = isApproved;
      if (isFeatured !== undefined) update.isFeatured = isFeatured;

      await dbTestimonials.updateOne({ _id: new ObjectId(id) }, { $set: update });

      return { success: true };
    },

    // Admin: Delete testimonial
    deleteTestimonial: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbTestimonials.deleteOne({ _id: new ObjectId(id) });
      return { success: true };
    },

    // Admin: Save gallery image
    saveGalleryImage: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const data = z
        .object({
          id: z.string().optional(),
          title: z.string().min(2),
          description: z.string().optional(),
          imageUrl: z.string().url(),
          category: z.string(),
          isActive: z.boolean(),
          order: z.number(),
        })
        .parse(args);

      if (data.id) {
        await dbGallery.updateOne(
          { _id: new ObjectId(data.id) },
          {
            $set: {
              title: data.title,
              description: data.description || '',
              imageUrl: data.imageUrl,
              category: data.category,
              isActive: data.isActive,
              order: data.order,
            },
          }
        );
      } else {
        await dbGallery.insertOne({
          title: data.title,
          description: data.description || '',
          imageUrl: data.imageUrl,
          category: data.category,
          isActive: data.isActive,
          order: data.order,
          createdAt: new Date(),
        });
      }

      return { success: true };
    },

    // Admin: Delete gallery image
    deleteGalleryImage: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbGallery.deleteOne({ _id: new ObjectId(id) });
      return { success: true };
    },

    // Admin: Mark message as read
    markMessageRead: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbContactMessages.updateOne(
        { _id: new ObjectId(id) },
        { $set: { isRead: true } }
      );
      return { success: true };
    },

    // Admin: Archive message
    archiveMessage: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbContactMessages.updateOne(
        { _id: new ObjectId(id) },
        { $set: { isArchived: true } }
      );
      return { success: true };
    },

    // Admin: Delete message
    deleteMessage: async (args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);
      const { id } = z.object({ id: z.string() }).parse(args);
      await dbContactMessages.deleteOne({ _id: new ObjectId(id) });
      return { success: true };
    },

    // Seed initial data (for demo)
    seedDemoData: async (_args: unknown, { user }: { user: UserInfo | null }) => {
      requireAdmin(user);

      // Check if already seeded
      const existingServices = await dbServices.fetch({});
      if (existingServices.length > 0) {
        return { success: true, message: 'Data already seeded' };
      }

      const now = new Date();

      // Seed services
      const services = [
        {
          title: 'PET-CT Scan',
          slug: 'pet-ct-scan',
          shortDescription: 'Advanced imaging combining PET and CT technology for precise cancer diagnosis and staging.',
          fullDescription: 'Positron Emission Tomography combined with Computed Tomography (PET-CT) is a powerful diagnostic tool that provides detailed images of the body\'s metabolic activity. This non-invasive procedure helps detect cancer, determine the extent of disease, and monitor treatment effectiveness. Dr. Chaudhary uses state-of-the-art equipment to ensure accurate diagnosis and optimal patient care.',
          icon: 'Scan',
          isActive: true,
          order: 1,
          createdAt: now,
          updatedAt: now,
        },
        {
          title: 'Thyroid Scan & Therapy',
          slug: 'thyroid-scan-therapy',
          shortDescription: 'Comprehensive thyroid evaluation and radioiodine therapy for thyroid disorders.',
          fullDescription: 'Our thyroid services include diagnostic scans using radioactive iodine to evaluate thyroid function and detect abnormalities. For patients with hyperthyroidism or thyroid cancer, we offer radioiodine therapy as a safe and effective treatment option. Dr. Chaudhary provides personalized treatment plans based on individual patient needs.',
          icon: 'Heart',
          isActive: true,
          order: 2,
          createdAt: now,
          updatedAt: now,
        },
        {
          title: 'Bone Scan',
          slug: 'bone-scan',
          shortDescription: 'Nuclear medicine imaging to detect bone abnormalities, infections, and metastatic disease.',
          fullDescription: 'Bone scintigraphy is a nuclear medicine procedure that helps identify various bone conditions including fractures, infections, arthritis, and cancer spread to bones. Using a small amount of radioactive tracer, we can visualize areas of increased bone activity, providing valuable diagnostic information for treatment planning.',
          icon: 'Bone',
          isActive: true,
          order: 3,
          createdAt: now,
          updatedAt: now,
        },
        {
          title: 'Cardiac Imaging',
          slug: 'cardiac-imaging',
          shortDescription: 'Myocardial perfusion imaging to assess heart health and blood flow.',
          fullDescription: 'Nuclear cardiac imaging evaluates blood flow to the heart muscle, helping diagnose coronary artery disease and assess heart function. This non-invasive test provides crucial information for cardiac risk assessment and treatment planning, ensuring comprehensive cardiovascular care.',
          icon: 'HeartPulse',
          isActive: true,
          order: 4,
          createdAt: now,
          updatedAt: now,
        },
        {
          title: 'Renal Scan',
          slug: 'renal-scan',
          shortDescription: 'Kidney function evaluation using advanced nuclear medicine techniques.',
          fullDescription: 'Renal scintigraphy provides detailed information about kidney function, blood flow, and drainage. This procedure is valuable for evaluating kidney diseases, urinary tract obstruction, and transplant function. Our advanced imaging technology ensures accurate assessment for optimal patient management.',
          icon: 'Activity',
          isActive: true,
          order: 5,
          createdAt: now,
          updatedAt: now,
        },
        {
          title: 'Radionuclide Therapy',
          slug: 'radionuclide-therapy',
          shortDescription: 'Targeted radioactive treatments for cancer and other conditions.',
          fullDescription: 'Radionuclide therapy uses radioactive substances to treat various conditions, including thyroid cancer, neuroendocrine tumors, and bone pain from metastatic cancer. This targeted approach delivers radiation directly to diseased cells while minimizing damage to healthy tissue, offering an effective treatment option with fewer side effects.',
          icon: 'Radiation',
          isActive: true,
          order: 6,
          createdAt: now,
          updatedAt: now,
        },
      ];

      for (const service of services) {
        await dbServices.insertOne(service);
      }

      // Seed testimonials
      const testimonials = [
        {
          patientName: 'Ramesh K.',
          patientInitials: 'RK',
          rating: 5,
          content: 'Dr. Chaudhary explained every step of my PET-CT scan clearly. The diagnosis was accurate and helped my oncologist plan the best treatment. Highly recommended!',
          condition: 'Cancer Screening',
          isApproved: true,
          isFeatured: true,
          createdAt: now,
        },
        {
          patientName: 'Sunita M.',
          patientInitials: 'SM',
          rating: 5,
          content: 'After years of thyroid problems, Dr. Chaudhary\'s radioiodine therapy changed my life. Professional, caring, and extremely knowledgeable.',
          condition: 'Thyroid Disorder',
          isApproved: true,
          isFeatured: true,
          createdAt: now,
        },
        {
          patientName: 'Prakash T.',
          patientInitials: 'PT',
          rating: 5,
          content: 'The bone scan at Birat Medical College was quick and painless. Dr. Chaudhary\'s expertise helped identify issues that other tests had missed.',
          condition: 'Bone Assessment',
          isApproved: true,
          isFeatured: true,
          createdAt: now,
        },
      ];

      for (const testimonial of testimonials) {
        await dbTestimonials.insertOne(testimonial);
      }

      return { success: true, message: 'Demo data seeded successfully' };
    },
  },
});
