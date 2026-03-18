import { Store, schema } from 'modelence/server';

// Appointments store
export const dbAppointments = new Store('appointments', {
  schema: {
    patientName: schema.string(),
    patientEmail: schema.string(),
    patientPhone: schema.string(),
    preferredDate: schema.date(),
    preferredTime: schema.string(),
    serviceId: schema.objectId().optional(),
    serviceName: schema.string().optional(),
    message: schema.string().optional(),
    status: schema.string(), // pending, confirmed, completed, cancelled
    createdAt: schema.date(),
    updatedAt: schema.date(),
  },
  indexes: [
    { key: { status: 1 } },
    { key: { preferredDate: 1 } },
    { key: { createdAt: -1 } },
  ],
});

// Services store
export const dbServices = new Store('services', {
  schema: {
    title: schema.string(),
    slug: schema.string(),
    shortDescription: schema.string(),
    fullDescription: schema.string(),
    icon: schema.string(), // Lucide icon name
    imageUrl: schema.string().optional(),
    isActive: schema.boolean(),
    order: schema.number(),
    createdAt: schema.date(),
    updatedAt: schema.date(),
  },
  indexes: [
    { key: { slug: 1 }, unique: true },
    { key: { isActive: 1, order: 1 } },
  ],
});

// Blog posts store
export const dbBlogPosts = new Store('blogPosts', {
  schema: {
    title: schema.string(),
    slug: schema.string(),
    excerpt: schema.string(),
    content: schema.string(),
    coverImage: schema.string().optional(),
    images: schema.array(schema.string()).optional(),
    category: schema.string(),
    tags: schema.array(schema.string()),
    isPublished: schema.boolean(),
    publishedAt: schema.date().optional(),
    authorId: schema.userId(),
    createdAt: schema.date(),
    updatedAt: schema.date(),
  },
  indexes: [
    { key: { slug: 1 }, unique: true },
    { key: { isPublished: 1, publishedAt: -1 } },
    { key: { category: 1 } },
  ],
});

// Gallery store
export const dbGallery = new Store('gallery', {
  schema: {
    title: schema.string(),
    description: schema.string().optional(),
    imageUrl: schema.string(),
    category: schema.string(), // clinic, equipment, events, certificates
    isActive: schema.boolean(),
    order: schema.number(),
    createdAt: schema.date(),
  },
  indexes: [
    { key: { isActive: 1, order: 1 } },
    { key: { category: 1 } },
  ],
});

// Testimonials store
export const dbTestimonials = new Store('testimonials', {
  schema: {
    patientName: schema.string(),
    patientInitials: schema.string(),
    rating: schema.number(),
    content: schema.string(),
    condition: schema.string().optional(),
    isApproved: schema.boolean(),
    isFeatured: schema.boolean(),
    createdAt: schema.date(),
  },
  indexes: [
    { key: { isApproved: 1, isFeatured: -1 } },
    { key: { createdAt: -1 } },
  ],
});

// Contact messages store
export const dbContactMessages = new Store('contactMessages', {
  schema: {
    name: schema.string(),
    email: schema.string(),
    phone: schema.string().optional(),
    subject: schema.string(),
    message: schema.string(),
    isRead: schema.boolean(),
    isArchived: schema.boolean(),
    createdAt: schema.date(),
  },
  indexes: [
    { key: { isRead: 1, createdAt: -1 } },
    { key: { isArchived: 1 } },
  ],
});

// Site settings store
export const dbSiteSettings = new Store('siteSettings', {
  schema: {
    key: schema.string(),
    value: schema.string(),
    updatedAt: schema.date(),
  },
  indexes: [
    { key: { key: 1 }, unique: true },
  ],
});
