import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().min(1, "Please enter your Admin ID or email."),
  password: z.string().min(4, "Password must be at least 4 characters."),
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().min(2).max(140),
  currentPassword: z.string().optional(),
  newPassword: z
    .string()
    .min(4, "New password must be at least 4 characters.")
    .optional()
    .or(z.literal("")),
});

export const imageItemSchema = z.object({
  url: z.string().trim().min(1),
  publicId: z.string().trim().optional().default(""),
  alt: z.string().trim().max(200).optional().default(""),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(120),
  nameNe: z.string().trim().max(160).optional().default(""),
  slug: z.string().trim().max(140).optional(),
  description: z.string().trim().max(600).optional().default(""),
  descriptionNe: z.string().trim().max(800).optional().default(""),
  image: z.string().trim().optional().default(""),
  order: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  nameNe: z.string().trim().max(200).optional().default(""),
  slug: z.string().trim().max(180).optional(),
  category: z.string().trim().min(1, "Category is required."),
  shortDescription: z.string().trim().max(400).optional().default(""),
  shortDescriptionNe: z.string().trim().max(500).optional().default(""),
  description: z.string().trim().max(5000).optional().default(""),
  descriptionNe: z.string().trim().max(6000).optional().default(""),
  images: z.array(imageItemSchema).default([]),
  specifications: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(100),
        value: z.string().trim().min(1).max(200),
      })
    )
    .default([]),
  colors: z.array(z.string().trim().min(1).max(60)).default([]),
  materials: z.array(z.string().trim().min(1).max(100)).default([]),
  dimensions: z.string().trim().max(300).optional().default(""),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  seoTitle: z.string().trim().max(160).optional().default(""),
  seoDescription: z.string().trim().max(320).optional().default(""),
});

export const serviceSchema = z.object({
  name: z.string().trim().min(2).max(140),
  nameNe: z.string().trim().max(180).optional().default(""),
  slug: z.string().trim().max(160).optional(),
  shortDescription: z.string().trim().max(400).optional().default(""),
  shortDescriptionNe: z.string().trim().max(500).optional().default(""),
  description: z.string().trim().max(4000).optional().default(""),
  descriptionNe: z.string().trim().max(5000).optional().default(""),
  image: z.string().trim().optional().default(""),
  features: z.array(z.string().trim().min(1).max(200)).default([]),
  order: z.coerce.number().int().min(0).default(0),
  published: z.boolean().default(true),
});

export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Office",
  "Glass Installation",
  "Aluminium Windows",
  "Aluminium Doors",
  "Custom Fabrication",
] as const;

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(180),
  titleNe: z.string().trim().max(220).optional().default(""),
  slug: z.string().trim().max(200).optional(),
  category: z.enum(PROJECT_CATEGORIES),
  description: z.string().trim().max(5000).optional().default(""),
  descriptionNe: z.string().trim().max(6000).optional().default(""),
  location: z.string().trim().max(200).optional().default(""),
  completionDate: z.string().trim().optional().default(""),
  coverImage: z.string().trim().optional().default(""),
  coverImagePublicId: z.string().trim().optional().default(""),
  galleryImages: z.array(imageItemSchema).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
});

export const galleryItemSchema = z.object({
  title: z.string().trim().min(1).max(160),
  titleNe: z.string().trim().max(200).optional().default(""),
  category: z.string().trim().min(1).max(100),
  imageUrl: z.string().trim().min(1, "Image URL is required."),
  publicId: z.string().trim().optional().default(""),
  caption: z.string().trim().max(300).optional().default(""),
  order: z.coerce.number().int().min(0).default(0),
  published: z.boolean().default(true),
});

export const QUOTATION_STATUSES = [
  "New",
  "Under Review",
  "Site Measurement Required",
  "Quotation Prepared",
  "Sent to Customer",
  "Approved",
  "Rejected",
  "Completed",
] as const;

export type QuotationStatus = (typeof QUOTATION_STATUSES)[number];

export const quotationCreateSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  projectLocation: z.string().trim().min(2, "Project location is required.").max(200),
  serviceCategory: z.string().trim().min(1, "Please select a service category.").max(140),
  productName: z.string().trim().max(180).optional().default(""),
  productId: z.string().trim().optional().default(""),
  width: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : Number(v)),
    z.number().positive("Width must be greater than 0.").optional()
  ),
  height: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : Number(v)),
    z.number().positive("Height must be greater than 0.").optional()
  ),
  quantity: z.coerce.number().int().min(1).max(10000).default(1),
  unit: z.enum(["ft", "in", "m", "cm", "mm"]).default("ft"),
  description: z.string().trim().max(3000).optional().default(""),
  referenceImageUrl: z.string().trim().optional().default(""),
  referenceImagePublicId: z.string().trim().optional().default(""),
  preferredContact: z.enum(["Phone", "WhatsApp", "Email"]).default("WhatsApp"),
});

export const quotationUpdateSchema = z.object({
  status: z.enum(QUOTATION_STATUSES).optional(),
  internalNotes: z.string().trim().max(4000).optional(),
  estimatedUnitPrice: z.coerce.number().min(0).optional(),
  estimatedTotal: z.coerce.number().min(0).optional(),
  lineItems: z
    .array(
      z.object({
        description: z.string().trim().min(1).max(240),
        dimensions: z.string().trim().max(100).optional().default(""),
        quantity: z.coerce.number().min(1),
        unitPrice: z.coerce.number().min(0),
      })
    )
    .optional(),
  terms: z.string().trim().max(2500).optional(),
  historyNote: z.string().trim().max(400).optional(),
});

export const inquiryCreateSchema = z.object({
  name: z.string().trim().min(2, "Full name is required.").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").max(30),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(2, "Subject is required.").max(180),
  message: z.string().trim().min(5, "Message must be at least 5 characters.").max(3000),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(["New", "Read", "Replied", "Archived"]),
  internalNotes: z.string().trim().max(2000).optional(),
});

export const testimonialSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  roleOrLocation: z.string().trim().max(140).optional().default(""),
  quote: z.string().trim().min(10).max(1000),
  quoteNe: z.string().trim().max(1200).optional().default(""),
  projectType: z.string().trim().max(120).optional().default(""),
  approved: z.boolean().default(false),
  order: z.coerce.number().int().min(0).default(0),
});

export const settingsSchema = z.object({
  businessName: z.string().trim().min(2).max(140).optional(),
  tagline: z.string().trim().max(220).optional(),
  logoUrl: z.string().trim().optional(),
  logoPublicId: z.string().trim().optional(),
  address: z.string().trim().max(300).optional(),
  city: z.string().trim().max(120).optional(),
  phone: z.string().trim().max(200).optional(),
  whatsappNumber: z.string().trim().max(40).optional(),
  email: z.string().trim().email().optional().or(z.literal("")),
  googleMapsUrl: z.string().trim().max(800).optional(),
  // Google only offers the map as a whole <iframe> snippet, so accept that as well as the bare link.
  googleMapsEmbedUrl: z
    .string()
    .trim()
    .max(2000)
    .transform((value) => value.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i)?.[1] ?? value)
    .optional(),
  businessHours: z.string().trim().max(300).optional(),
  facebookUrl: z.string().trim().max(400).optional(),
  instagramUrl: z.string().trim().max(400).optional(),
  tiktokUrl: z.string().trim().max(400).optional(),
  youtubeUrl: z.string().trim().max(400).optional(),
  websiteDescription: z.string().trim().max(600).optional(),
  footerContent: z.string().trim().max(600).optional(),
  heroEyebrow: z.string().trim().max(140).optional(),
  heroHeadline: z.string().trim().max(200).optional(),
  heroHeadlineNe: z.string().trim().max(260).optional(),
  heroHeadlineHighlight: z.string().trim().max(120).optional(),
  heroHeadlineHighlightNe: z.string().trim().max(160).optional(),
  heroSubtext: z.string().trim().max(400).optional(),
  heroSubtextNe: z.string().trim().max(500).optional(),
  heroImageUrl: z.string().trim().optional(),
  heroSlides: z
    .array(
      z.object({
        image: z.string().trim().min(1),
        eyebrow: z.string().trim().max(160).optional().default(""),
        headline: z.string().trim().min(1).max(200),
        headlineNe: z.string().trim().max(240).optional().default(""),
        highlight: z.string().trim().max(120).optional().default(""),
        highlightNe: z.string().trim().max(160).optional().default(""),
        subtext: z.string().trim().max(400).optional().default(""),
        subtextNe: z.string().trim().max(500).optional().default(""),
      })
    )
    .optional(),
  heroTrustItems: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        titleNe: z.string().trim().max(100).optional().default(""),
      })
    )
    .optional(),
  aboutTitle: z.string().trim().max(180).optional(),
  aboutTitleNe: z.string().trim().max(220).optional(),
  aboutBody: z.string().trim().max(4000).optional(),
  aboutBodyNe: z.string().trim().max(5000).optional(),
  aboutImageUrl: z.string().trim().optional(),
  aboutBadgeValue: z.string().trim().max(40).optional(),
  aboutBadgeLabel: z.string().trim().max(100).optional(),
  aboutHighlights: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        titleNe: z.string().trim().max(100).optional().default(""),
      })
    )
    .optional(),
  leaders: z
    .array(
      z.object({
        name: z.string().trim().min(1, "Every team profile needs an English name.").max(120),
        nameNe: z.string().trim().max(160).optional().default(""),
        role: z.string().trim().max(140).optional().default(""),
        roleNe: z.string().trim().max(180).optional().default(""),
        bio: z.string().trim().max(2000).optional().default(""),
        bioNe: z.string().trim().max(2500).optional().default(""),
        expertise: z
          .array(
            z.object({
              title: z.string().trim().min(1, "Every area of expertise needs an English label.").max(80),
              titleNe: z.string().trim().max(100).optional().default(""),
            })
          )
          .optional()
          .default([]),
        phone: z.string().trim().max(40).optional().default(""),
        whatsapp: z.string().trim().max(40).optional().default(""),
        image: z.string().trim().optional().default(""),
        businessContact: z.boolean().optional().default(true),
      })
    )
    .optional(),
  workingProcess: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        titleNe: z.string().trim().max(100).optional().default(""),
        subtitle: z.string().trim().max(120).optional().default(""),
        subtitleNe: z.string().trim().max(160).optional().default(""),
      })
    )
    .optional(),
  ctaTitle: z.string().trim().max(120).optional(),
  ctaTitleNe: z.string().trim().max(160).optional(),
  ctaHighlight: z.string().trim().max(120).optional(),
  ctaHighlightNe: z.string().trim().max(160).optional(),
  ctaSubtitle: z.string().trim().max(300).optional(),
  ctaSubtitleNe: z.string().trim().max(360).optional(),
  whyChooseUs: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(120),
        titleNe: z.string().trim().max(160).optional().default(""),
        description: z.string().trim().min(1).max(400),
        descriptionNe: z.string().trim().max(500).optional().default(""),
      })
    )
    .optional(),
  seoTitle: z.string().trim().max(160).optional(),
  seoDescription: z.string().trim().max(320).optional(),
  seoKeywords: z.string().trim().max(500).optional(),
  ogImageUrl: z.string().trim().optional(),
  quotationTerms: z.string().trim().max(2500).optional(),
});
